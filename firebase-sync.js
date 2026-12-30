// Mandatory Google Sign-In gate + continuous cross-device Firestore progress sync.
// Initializes Firebase immediately so signed-in sessions unlock fast on reload.

const FB_VER = "11.6.1";
const FB_BASE = `https://www.gstatic.com/firebasejs/${FB_VER}`;
const CONFIG_URL = "./firebase-applet-config.json?v=54";
const SYNC_META_KEY = "jee2027_sync_meta_v1";
const AUTH_UID_KEY = "jee2027_auth_uid_v1";
const ADMIN_EMAIL = "chawhanpiyush5979@gmail.com";
const ADMIN_SEEN_KEY = "jee2027_admin_seen_uids_v1";
const MAX_JSON_CHARS = 790000; // safely below 800,000 firestore.rules limit

export const SYNC_SLOTS = [
  { slot: "studio", key: "jee2027_open_studio_v1" },
  { slot: "vaultErrors", key: "jee2027.vaultErrors" },
  { slot: "vaultAnswers", key: "jee2027.vaultAnswers" },
  { slot: "vaultMastered", key: "jee2027.vaultMastered" },
  { slot: "vaultBankAns", key: "jee2027.vaultBankAns" },
  { slot: "vaultBankErr", key: "jee2027.vaultBankErr" },
  { slot: "vaultPapers", key: "jee2027.vaultPapers" },
  { slot: "daily129", key: "jee2027_daily129_answers_v2" },
];

const KEY_TO_SLOT = new Map(SYNC_SLOTS.map((s) => [s.key, s.slot]));
const SLOT_TO_KEY = new Map(SYNC_SLOTS.map((s) => [s.slot, s.key]));

const OperationType = {
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
  LIST: "list",
  GET: "get",
  WRITE: "write",
};

let fb = null; // loaded Firebase modules + instances
let initPromise = null;
let unsubSnapshot = null;
let unsubAdminUsers = null;
let adminUsers = [];
let adminNewUids = new Set();
let adminFirstSnapDone = false;
let currentUser = null;
let dirtySlots = new Set();
let knownCloudSlots = new Set();
let pushTimer = null;
let retryTimer = null;
let retryAttempt = 0;
let lastPullAt = 0;
let reconciling = false;
let suppressLocalMark = false;
let syncState = {
  status: "signed_out", // signed_out | loading | syncing | synced | offline | error
  message: "",
  lastSyncAt: 0,
  user: null,
  fallbackUrl: "",
  fallbackMsg: "",
};

function readMeta() {
  try {
    const m = JSON.parse(localStorage.getItem(SYNC_META_KEY) || "null");
    if (m && typeof m === "object") {
      return {
        lastTs: m.lastTs && typeof m.lastTs === "object" ? m.lastTs : {},
        lastSyncAt: Number(m.lastSyncAt) || 0,
      };
    }
  } catch {}
  return { lastTs: {}, lastSyncAt: 0 };
}

function writeMeta(meta) {
  try {
    localStorage.setItem(SYNC_META_KEY, JSON.stringify(meta));
  } catch {}
}

function setStatus(patch) {
  syncState = { ...syncState, ...patch };
  updateSyncUI();
  window.dispatchEvent(new CustomEvent("jee-sync-status", { detail: { ...syncState } }));
}

function handleFirestoreError(error, operationType, path) {
  const u = fb?.auth?.currentUser || currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid || null,
      email: u?.email || null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId || null,
      providerInfo: (u?.providerData || []).map((p) => ({
        providerId: p.providerId || null,
        email: p.email || null,
      })),
    },
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  return errInfo;
}

function getStandaloneUrl() {
  const u = new URL(window.location.href);
  if (u.hostname === "127.0.0.1") u.hostname = "localhost";
  return u.toString();
}

function isEmbeddedFrame() {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function isMeaningfulJson(slot, raw) {
  if (!raw || typeof raw !== "string") return false;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return false;
    if (slot === "studio") {
      return (
        Object.keys(parsed.status || {}).length > 0 ||
        Object.keys(parsed.notes || {}).length > 0 ||
        (Array.isArray(parsed.bookmarks) && parsed.bookmarks.length > 0) ||
        (Array.isArray(parsed.mockLogs) && parsed.mockLogs.length > 0) ||
        (Array.isArray(parsed.mistakes) && parsed.mistakes.length > 0) ||
        (Array.isArray(parsed.studyLogs) && parsed.studyLogs.length > 0) ||
        Object.keys(parsed.pyqAttempts || {}).length > 0 ||
        Object.keys(parsed.pyqBookmarks || {}).length > 0 ||
        (Array.isArray(parsed.customTests) && parsed.customTests.length > 0) ||
        (Array.isArray(parsed.flashcards) && parsed.flashcards.length > 0) ||
        Object.keys(parsed.cardSR || {}).length > 0 ||
        Number(parsed.sessionsToday?.count || 0) > 0
      );
    }
    return Object.keys(parsed).length > 0;
  } catch {
    return false;
  }
}

function progressScore(slot, raw) {
  if (!raw || typeof raw !== "string") return 0;
  try {
    const p = JSON.parse(raw);
    if (!p || typeof p !== "object") return 0;
    if (slot === "studio") {
      return (
        Object.keys(p.status || {}).length * 3 +
        Object.keys(p.notes || {}).length * 4 +
        (Array.isArray(p.bookmarks) ? p.bookmarks.length * 2 : 0) +
        (Array.isArray(p.mockLogs) ? p.mockLogs.length * 10 : 0) +
        (Array.isArray(p.mistakes) ? p.mistakes.length * 3 : 0) +
        (Array.isArray(p.studyLogs) ? p.studyLogs.length * 2 : 0) +
        Object.keys(p.pyqAttempts || {}).length +
        Object.keys(p.pyqBookmarks || {}).length +
        (Array.isArray(p.customTests) ? p.customTests.length * 6 : 0) +
        Object.keys(p.cardSR || {}).length * 2
      );
    }
    if (slot === "daily129") {
      let total = 0;
      for (const v of Object.values(p)) {
        if (v && typeof v === "object") total += Object.keys(v).length;
      }
      return total;
    }
    return Object.keys(p).length;
  } catch {
    return 0;
  }
}

function formatSyncTime(ts) {
  if (!ts) return "Not synced yet";
  const d = new Date(ts);
  const diff = Math.max(0, Date.now() - ts);
  if (diff < 60_000) return "Just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function shortEmail(email) {
  if (!email) return "Signed in";
  const at = email.indexOf("@");
  return at > 0 ? email.slice(0, at) : email;
}

function escapeAttr(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

function updateAuthGateUI() {
  const html = document.documentElement;
  const u = syncState.user;
  const checking = syncState.status === "loading" && !u && !syncState.message && !syncState.fallbackUrl;
  const mode = u ? "signed_in" : (checking ? "checking" : "signed_out");
  html.setAttribute("data-auth", mode);
  const shell = document.querySelector(".app-shell");
  if (shell) shell.setAttribute("aria-hidden", u ? "false" : "true");

  const btn = document.getElementById("authGateSignInBtn");
  const label = document.getElementById("authGateBtnLabel");
  if (btn && label) {
    const busy = syncState.status === "loading";
    btn.disabled = busy;
    label.textContent = busy ? "Opening Google Sign-In…" : "Continue with Google";
  }

  const msgEl = document.getElementById("authGateMsg");
  if (msgEl) {
    if (syncState.message && !u) {
      msgEl.style.display = "block";
      msgEl.textContent = syncState.message;
    } else {
      msgEl.style.display = "none";
      msgEl.textContent = "";
    }
  }

  const retryBtn = document.getElementById("authGateRetryBtn");
  if (retryBtn) {
    const showRetry = !u && (syncState.status === "error" || syncState.status === "offline");
    retryBtn.style.display = showRetry ? "inline-flex" : "none";
  }

  const fbEl = document.getElementById("authGateFallback");
  if (fbEl) {
    if (!u && syncState.fallbackUrl) {
      fbEl.style.display = "flex";
      fbEl.innerHTML = `<span>${escapeAttr(syncState.fallbackMsg || "Popup blocked or restricted inside this embedded frame.")}</span><a class="btn-subtle" href="${escapeAttr(syncState.fallbackUrl)}" target="_blank" rel="noopener noreferrer">Open in Browser to Sign In</a>`;
    } else {
      fbEl.style.display = "none";
      fbEl.innerHTML = "";
    }
  }
}

function isCurrentAdmin(u = currentUser || syncState.user) {
  return Boolean(
    u &&
    u.email &&
    String(u.email).toLowerCase() === ADMIN_EMAIL &&
    (u.emailVerified === undefined ? true : Boolean(u.emailVerified))
  );
}

function formatIST(val) {
  if (!val) return "—";
  let ms = 0;
  if (typeof val?.toMillis === "function") ms = val.toMillis();
  else if (typeof val === "number") ms = val;
  else if (typeof val === "string") ms = Date.parse(val) || 0;
  if (!ms) return "—";
  try {
    return new Date(ms).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    }) + " IST";
  } catch {
    return new Date(ms).toLocaleString();
  }
}

function tsMillis(val) {
  if (!val) return 0;
  if (typeof val?.toMillis === "function") return val.toMillis();
  if (typeof val === "number") return val;
  if (typeof val === "string") return Date.parse(val) || 0;
  return 0;
}

function readSeenUids() {
  try {
    const arr = JSON.parse(localStorage.getItem(ADMIN_SEEN_KEY) || "null");
    if (Array.isArray(arr)) return new Set(arr.map(String));
  } catch {}
  return null;
}

function saveSeenUids(set) {
  try {
    localStorage.setItem(ADMIN_SEEN_KEY, JSON.stringify(Array.from(set)));
  } catch {}
}

function updateAdminNavBadge() {
  const navSaved = document.getElementById("navSaved");
  if (!navSaved) return;
  navSaved.classList.toggle("has-new-user", isCurrentAdmin() && adminNewUids.size > 0);
}

export function renderAdminUsersCard(hostEl) {
  const host = hostEl || document.getElementById("adminUsersCard");
  if (!host) return;
  if (!isCurrentAdmin()) {
    host.style.display = "none";
    host.innerHTML = "";
    return;
  }
  host.style.display = "flex";
  const newCount = adminNewUids.size;
  const rows = adminUsers.map((u) => {
    const isNew = adminNewUids.has(u.uid);
    const name = u.displayName || shortEmail(u.email);
    const avatar = u.photoURL && /^https:\/\//.test(u.photoURL)
      ? `<img src="${escapeAttr(u.photoURL)}" alt="" class="admin-user-avatar" referrerpolicy="no-referrer" />`
      : `<div class="admin-user-avatar admin-user-avatar-fb">${escapeAttr((name || "U")[0].toUpperCase())}</div>`;
    return `
      <div class="admin-user-row${isNew ? " is-new" : ""}">
        <div class="admin-user-main">
          ${avatar}
          <div>
            <div class="admin-user-name">
              <span>${escapeAttr(name)}</span>
              ${isNew ? `<span class="admin-new-badge">NEW</span>` : ""}
            </div>
            <div class="admin-user-email">${escapeAttr(u.email || "")}</div>
          </div>
        </div>
        <div class="admin-user-times tabular">
          <span>Joined: ${escapeAttr(formatIST(u.createdAt))}</span>
          <span>Last active: ${escapeAttr(formatIST(u.updatedAt))}</span>
        </div>
      </div>
    `;
  }).join("");

  host.innerHTML = `
    <div class="admin-head">
      <div class="admin-title-row">
        <h2 class="admin-title">Signed-In Users (Admin)</h2>
        <span class="sync-pill ok tabular">${adminUsers.length} total</span>
        ${newCount > 0 ? `<span class="admin-new-badge">${newCount} NEW</span>` : ""}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${newCount > 0 ? `<button class="btn-subtle" id="adminMarkSeenBtn" type="button">Mark all seen</button>` : ""}
        <button class="btn-subtle" id="adminRefreshUsersBtn" type="button">Refresh</button>
      </div>
    </div>
    <div class="admin-sub">Visible only to <strong>${ADMIN_EMAIL}</strong>. Live toast alerts fire automatically whenever a new Google account signs in.</div>
    <div class="admin-users-list">
      ${rows || `<div class="empty-state">${adminFirstSnapDone ? "No users recorded yet." : "Loading signed-in users…"}</div>`}
    </div>
  `;
  host.querySelector("#adminMarkSeenBtn")?.addEventListener("click", () => {
    saveSeenUids(new Set(adminUsers.map((u) => u.uid)));
    adminNewUids.clear();
    updateAdminNavBadge();
    renderAdminUsersCard(host);
  });
  host.querySelector("#adminRefreshUsersBtn")?.addEventListener("click", () => {
    refreshAdminUsers();
  });
}

function updateSyncUI() {
  updateAuthGateUI();
  updateAdminNavBadge();
  const btn = document.getElementById("authTopBtn");
  if (btn) {
    const u = syncState.user;
    if (u) {
      const label = u.displayName ? u.displayName.split(" ")[0] : shortEmail(u.email);
      const dotClass =
        syncState.status === "syncing" ? "sync-dot syncing" :
        syncState.status === "error" || syncState.status === "offline" ? "sync-dot warn" :
        "sync-dot ok";
      const avatar = u.photoURL
        ? `<img src="${escapeAttr(u.photoURL)}" alt="" class="auth-avatar" referrerpolicy="no-referrer" />`
        : `<span class="auth-avatar auth-avatar-fallback">${escapeAttr((label || "U")[0].toUpperCase())}</span>`;
      btn.classList.add("signed-in");
      btn.title = `${u.email || "Google account"} · Auto-sync ON · ${syncState.status === "synced" ? "Synced " + formatSyncTime(syncState.lastSyncAt) : syncState.message || syncState.status}`;
      btn.innerHTML = `${avatar}<span class="auth-btn-label">${escapeAttr(label)}</span><span class="${dotClass}" aria-hidden="true"></span>`;
    } else {
      btn.classList.remove("signed-in");
      btn.title = "Sign in with Google to use JEE 2027 Study Studio";
      btn.innerHTML = `
        <svg class="auth-google-icon" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.49 12.27c0-.82-.07-1.64-.22-2.43H12v4.61h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.79Z"/>
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.3v3.1A12 12 0 0 0 12 24Z"/>
          <path fill="#FBBC05" d="M5.29 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l3.99-3.1Z"/>
          <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.19 15.23 0 12 0A12 12 0 0 0 1.3 6.6l3.99 3.1C6.23 6.87 8.88 4.76 12 4.76Z"/>
        </svg>
        <span class="auth-btn-label">${syncState.status === "loading" ? "Loading…" : "Sign in"}</span>
      `;
    }
  }

  const card = document.getElementById("cloudSyncCard");
  if (card) renderCloudSyncCard(card);
  const adminCard = document.getElementById("adminUsersCard");
  if (adminCard) renderAdminUsersCard(adminCard);
}

export function renderCloudSyncCard(hostEl) {
  const host = hostEl || document.getElementById("cloudSyncCard");
  if (!host) return;
  const u = syncState.user;
  const fallbackHtml = syncState.fallbackUrl
    ? `<div class="sync-fallback-box">
         <span>${escapeAttr(syncState.fallbackMsg || "Popup blocked or restricted inside this embedded frame.")}</span>
         <a class="btn-subtle" href="${escapeAttr(syncState.fallbackUrl)}" target="_blank" rel="noopener noreferrer">Open in Browser to Sign In</a>
       </div>`
    : "";

  if (u) {
    const statusLabel =
      syncState.status === "syncing" ? "Auto-syncing…" :
      syncState.status === "offline" ? "Offline — will auto-sync" :
      syncState.status === "error" ? (syncState.message || "Retrying auto-sync…") :
      `Auto-sync ON · ${formatSyncTime(syncState.lastSyncAt)}`;
    const badgeClass =
      syncState.status === "syncing" ? "sync-pill syncing" :
      syncState.status === "offline" || syncState.status === "error" ? "sync-pill warn" :
      "sync-pill ok";
    const avatar = u.photoURL
      ? `<img src="${escapeAttr(u.photoURL)}" alt="" class="sync-card-avatar" referrerpolicy="no-referrer" />`
      : `<div class="sync-card-avatar sync-card-avatar-fallback">${escapeAttr((u.displayName || u.email || "U")[0].toUpperCase())}</div>`;

    host.innerHTML = `
      <div class="sync-card-row">
        <div class="sync-card-user">
          ${avatar}
          <div>
            <div class="sync-card-name">${escapeAttr(u.displayName || shortEmail(u.email))}</div>
            <div class="sync-card-email">${escapeAttr(u.email || "")}</div>
          </div>
        </div>
        <span class="${badgeClass}">${escapeAttr(statusLabel)}</span>
      </div>
      <div class="sync-card-meta">
        Auto-sync runs continuously on save, tab focus, iPad/phone wake, reconnect, and live updates — keeping chapter status, notes, bookmarks, mock logs, mistakes, flashcards, custom tests, Vault Chemistry, and Daily 129 in sync across all devices.
      </div>
      <div class="sync-card-actions">
        <button class="btn-primary" id="syncNowBtn" type="button">Sync Now</button>
        <button class="btn-subtle" id="signOutBtn" type="button">Sign Out</button>
      </div>
      ${fallbackHtml}
    `;
    host.querySelector("#syncNowBtn")?.addEventListener("click", () => syncNow());
    host.querySelector("#signOutBtn")?.addEventListener("click", () => signOutUser());
  } else {
    host.innerHTML = `
      <div class="sync-card-row">
        <div>
          <div class="sync-card-name">Google Sign-In Required</div>
          <div class="sync-card-email">Sign in with Gmail to use the app and keep all progress auto-synced across Chrome, phone &amp; iPad.</div>
        </div>
        <span class="sync-pill warn">Signed out</span>
      </div>
      <div class="sync-card-meta">
        Your chapters, notes, mock scores, mistakes, Vault Chemistry, and Daily 129 sync privately under your Google account.
      </div>
      <div class="sync-card-actions">
        <button class="btn-primary auth-google-cta" id="cardGoogleSignInBtn" type="button">
          <span class="auth-google-badge" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.49 12.27c0-.82-.07-1.64-.22-2.43H12v4.61h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.79Z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.94H1.3v3.1A12 12 0 0 0 12 24Z"/>
              <path fill="#FBBC05" d="M5.29 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l3.99-3.1Z"/>
              <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.19 15.23 0 12 0A12 12 0 0 0 1.3 6.6l3.99 3.1C6.23 6.87 8.88 4.76 12 4.76Z"/>
            </svg>
          </span>
          <span>Continue with Google</span>
        </button>
      </div>
      ${syncState.message ? `<div class="sync-err-note">${escapeAttr(syncState.message)}</div>` : ""}
      ${fallbackHtml}
    `;
    host.querySelector("#cardGoogleSignInBtn")?.addEventListener("click", () => signIn());
  }
}

async function ensureFirebase() {
  if (fb) return fb;
  if (initPromise) return initPromise;
  initPromise = (async () => {
    const resp = await fetch(CONFIG_URL, { cache: "no-cache" });
    if (!resp.ok) throw new Error("Could not load firebase-applet-config.json");
    const cfg = await resp.json();
    if (!cfg.projectId || !cfg.firestoreDatabaseId) {
      throw new Error("Incomplete Firebase configuration");
    }

    const [appMod, authMod, fsMod] = await Promise.all([
      import(`${FB_BASE}/firebase-app.js`),
      import(`${FB_BASE}/firebase-auth.js`),
      import(`${FB_BASE}/firebase-firestore.js`),
    ]);

    const app = appMod.initializeApp(cfg);
    const auth = authMod.getAuth(app);
    const db = fsMod.getFirestore(app, cfg.firestoreDatabaseId);
    const provider = new authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    fb = { app, auth, db, provider, authMod, fsMod };

    authMod.onAuthStateChanged(auth, async (user) => {
      if (unsubSnapshot) {
        try { unsubSnapshot(); } catch {}
        unsubSnapshot = null;
      }
      if (unsubAdminUsers) {
        try { unsubAdminUsers(); } catch {}
        unsubAdminUsers = null;
      }
      adminUsers = [];
      adminNewUids.clear();
      adminFirstSnapDone = false;
      currentUser = user || null;
      knownCloudSlots.clear();

      if (!user) {
        try { localStorage.removeItem(AUTH_UID_KEY); } catch {}
        setStatus({
          status: "signed_out",
          user: null,
          message: "",
          lastSyncAt: readMeta().lastSyncAt,
        });
        return;
      }

      try { localStorage.setItem(AUTH_UID_KEY, user.uid); } catch {}
      setStatus({
        status: "syncing",
        user: {
          uid: user.uid,
          email: user.email || "",
          emailVerified: Boolean(user.emailVerified),
          displayName: user.displayName || "",
          photoURL: user.photoURL || "",
        },
        message: "",
        fallbackUrl: "",
        fallbackMsg: "",
      });

      try {
        await upsertProfile(user);
        await pullAndReconcile(user);
        attachRealtimeListener(user);
        if (isCurrentAdmin(user)) attachAdminUsersListener(user);
      } catch (err) {
        const offline = !navigator.onLine || /offline|network/i.test(String(err?.message || ""));
        setStatus({
          status: offline ? "offline" : "error",
          message: offline ? "Offline — will sync when online" : "Sync failed — tap Sync Now",
        });
      }
    });

    return fb;
  })().catch((err) => {
    initPromise = null;
    throw err;
  });
  return initPromise;
}

async function upsertProfile(user) {
  const { db, fsMod } = fb;
  const ref = fsMod.doc(db, "users", user.uid);
  const path = `users/${user.uid}`;
  const displayName = String(user.displayName || "").slice(0, 120);
  const photoURL = String(user.photoURL || "").slice(0, 2048);
  const safePhoto = (photoURL === "" || /^https:\/\//.test(photoURL)) ? photoURL : "";
  try {
    const snap = await fsMod.getDoc(ref);
    if (!snap.exists()) {
      await fsMod.setDoc(ref, {
        uid: user.uid,
        email: String(user.email || ""),
        displayName,
        photoURL: safePhoto,
        createdAt: fsMod.serverTimestamp(),
        updatedAt: fsMod.serverTimestamp(),
      });
    } else {
      await fsMod.updateDoc(ref, {
        displayName,
        photoURL: safePhoto,
        updatedAt: fsMod.serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
    throw err;
  }
}

async function writeSlotDoc(uid, slot, rawJson, clientTs) {
  if (typeof rawJson !== "string" || rawJson.length < 2) return false;
  const byteLen = typeof TextEncoder !== "undefined" ? new TextEncoder().encode(rawJson).length : rawJson.length * 2;
  if (rawJson.length > MAX_JSON_CHARS || byteLen > MAX_JSON_CHARS) {
    console.warn(`[Sync] Skipping slot "${slot}" (${byteLen} bytes exceeds Firestore limit)`);
    return false;
  }
  const safeTs = Math.floor(Number(clientTs) || Date.now());
  const { db, fsMod } = fb;
  const ref = fsMod.doc(db, "users", uid, "sync", slot);
  const path = `users/${uid}/sync/${slot}`;
  try {
    if (knownCloudSlots.has(slot)) {
      await fsMod.updateDoc(ref, {
        json: rawJson,
        clientTs: safeTs,
        updatedAt: fsMod.serverTimestamp(),
      });
    } else {
      const existing = await fsMod.getDoc(ref);
      if (existing.exists()) {
        knownCloudSlots.add(slot);
        await fsMod.updateDoc(ref, {
          json: rawJson,
          clientTs: safeTs,
          updatedAt: fsMod.serverTimestamp(),
        });
      } else {
        await fsMod.setDoc(ref, {
          uid,
          slot,
          json: rawJson,
          clientTs: safeTs,
          createdAt: fsMod.serverTimestamp(),
          updatedAt: fsMod.serverTimestamp(),
        });
        knownCloudSlots.add(slot);
      }
    }
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
    throw err;
  }
}

function applyCloudSlotToLocal(slot, jsonStr, cloudTs) {
  const key = SLOT_TO_KEY.get(slot);
  if (!key || typeof jsonStr !== "string") return false;
  const current = localStorage.getItem(key);
  if (current === jsonStr) {
    const meta = readMeta();
    meta.lastTs[slot] = Math.max(Number(meta.lastTs[slot] || 0), Number(cloudTs || 0));
    writeMeta(meta);
    return false;
  }
  suppressLocalMark = true;
  try {
    localStorage.setItem(key, jsonStr);
  } finally {
    suppressLocalMark = false;
  }
  const meta = readMeta();
  meta.lastTs[slot] = Number(cloudTs) || Date.now();
  writeMeta(meta);
  return true;
}

async function pullAndReconcile(user) {
  const { db, fsMod } = fb;
  const colRef = fsMod.collection(db, "users", user.uid, "sync");
  const path = `users/${user.uid}/sync`;
  let snap;
  try {
    snap = await fsMod.getDocs(colRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
    throw err;
  }

  const cloudMap = new Map();
  snap.forEach((d) => {
    knownCloudSlots.add(d.id);
    cloudMap.set(d.id, d.data());
  });

  const meta = readMeta();
  const appliedSlots = [];
  const toPush = [];

  for (const { slot, key } of SYNC_SLOTS) {
    const localRaw = localStorage.getItem(key);
    const localHas = isMeaningfulJson(slot, localRaw);
    const localTs = Number(meta.lastTs[slot] || 0);
    const cloud = cloudMap.get(slot);

    if (cloud && typeof cloud.json === "string") {
      const cloudTs = Number(cloud.clientTs || 0);
      const cloudHas = isMeaningfulJson(slot, cloud.json);

      if (!localHas && cloudHas) {
        if (applyCloudSlotToLocal(slot, cloud.json, cloudTs)) appliedSlots.push(slot);
      } else if (localTs > 0 && cloudTs > localTs) {
        if (applyCloudSlotToLocal(slot, cloud.json, cloudTs)) appliedSlots.push(slot);
      } else if (localTs === 0 && cloudHas && localHas) {
        // First time signing in on a device that also has offline progress:
        // keep whichever has more recorded progress to avoid wiping real history.
        if (progressScore(slot, cloud.json) >= progressScore(slot, localRaw)) {
          if (applyCloudSlotToLocal(slot, cloud.json, cloudTs)) appliedSlots.push(slot);
        } else {
          toPush.push({ slot, raw: localRaw, ts: Date.now() });
        }
      } else if (localHas && localTs > cloudTs) {
        toPush.push({ slot, raw: localRaw, ts: localTs });
      }
    } else if (localHas) {
      toPush.push({ slot, raw: localRaw, ts: localTs || Date.now() });
    }
  }

  for (const item of toPush) {
    await writeSlotDoc(user.uid, item.slot, item.raw, item.ts);
    const m = readMeta();
    m.lastTs[item.slot] = item.ts;
    writeMeta(m);
    dirtySlots.delete(item.slot);
  }

  const now = Date.now();
  lastPullAt = now;
  const finalMeta = readMeta();
  finalMeta.lastSyncAt = now;
  writeMeta(finalMeta);

  if (appliedSlots.length > 0) {
    window.dispatchEvent(new CustomEvent("jee-sync-applied", { detail: { slots: appliedSlots } }));
  }

  setStatus({
    status: "synced",
    lastSyncAt: now,
    message: appliedSlots.length ? `Restored ${appliedSlots.length} item${appliedSlots.length === 1 ? "" : "s"}` : "",
  });
}

function attachRealtimeListener(user) {
  const { db, fsMod } = fb;
  const colRef = fsMod.collection(db, "users", user.uid, "sync");
  const path = `users/${user.uid}/sync`;
  unsubSnapshot = fsMod.onSnapshot(
    colRef,
    (snap) => {
      if (snap.metadata.hasPendingWrites) return;
      const meta = readMeta();
      const appliedSlots = [];
      snap.docChanges().forEach((chg) => {
        if (chg.type !== "added" && chg.type !== "modified") return;
        const slot = chg.doc.id;
        knownCloudSlots.add(slot);
        if (dirtySlots.has(slot)) return;
        const data = chg.doc.data();
        const cloudTs = Number(data?.clientTs || 0);
        const localTs = Number(meta.lastTs[slot] || 0);
        if (typeof data?.json === "string" && cloudTs > localTs) {
          if (applyCloudSlotToLocal(slot, data.json, cloudTs)) {
            appliedSlots.push(slot);
          }
        }
      });
      if (appliedSlots.length > 0) {
        const now = Date.now();
        lastPullAt = now;
        const m = readMeta();
        m.lastSyncAt = now;
        writeMeta(m);
        setStatus({ status: "synced", lastSyncAt: now, message: "" });
        window.dispatchEvent(new CustomEvent("jee-sync-applied", { detail: { slots: appliedSlots } }));
      }
    },
    (err) => {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  );
}

function handleAdminUsersSnapshot(snap) {
  const list = [];
  snap.forEach((d) => {
    const data = d.data() || {};
    list.push({
      uid: d.id,
      email: data.email || "",
      displayName: data.displayName || "",
      photoURL: data.photoURL || "",
      createdAt: data.createdAt || null,
      updatedAt: data.updatedAt || null,
    });
  });
  list.sort((a, b) => tsMillis(b.createdAt) - tsMillis(a.createdAt));

  const seen = readSeenUids();
  const newlyFound = [];
  if (seen === null) {
    // First visit on this device: mark only current admin as seen so any other signed-in user shows as NEW!
    const initSeen = new Set([currentUser?.uid].filter(Boolean));
    for (const u of list) {
      if (!initSeen.has(u.uid)) {
        adminNewUids.add(u.uid);
        newlyFound.push(u);
      }
    }
    saveSeenUids(initSeen);
  } else {
    for (const u of list) {
      if (!seen.has(u.uid) && !adminNewUids.has(u.uid)) {
        adminNewUids.add(u.uid);
        newlyFound.push(u);
      }
    }
  }

  adminUsers = list;
  adminFirstSnapDone = true;
  updateAdminNavBadge();
  const host = document.getElementById("adminUsersCard");
  if (host) renderAdminUsersCard(host);

  if (newlyFound.length > 0 && typeof window.jeeToast === "function") {
    if (newlyFound.length === 1) {
      const u = newlyFound[0];
      window.jeeToast(`New user signed in: ${u.displayName || u.email} (${u.email})`);
    } else {
      window.jeeToast(`${newlyFound.length} new users signed in — open Saved to view`);
    }
  }
}

function attachAdminUsersListener(user) {
  if (!isCurrentAdmin(user) || !fb) return;
  if (unsubAdminUsers) {
    try { unsubAdminUsers(); } catch {}
    unsubAdminUsers = null;
  }
  const { db, fsMod } = fb;
  const colRef = fsMod.collection(db, "users");
  unsubAdminUsers = fsMod.onSnapshot(
    colRef,
    (snap) => handleAdminUsersSnapshot(snap),
    (err) => {
      handleFirestoreError(err, OperationType.LIST, "users");
    }
  );
}

async function refreshAdminUsers() {
  if (!isCurrentAdmin() || !fb) return;
  const { db, fsMod } = fb;
  try {
    const snap = await fsMod.getDocs(fsMod.collection(db, "users"));
    handleAdminUsersSnapshot(snap);
    if (typeof window.jeeToast === "function") window.jeeToast("User list refreshed");
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, "users");
  }
}

function scheduleRetry() {
  clearTimeout(retryTimer);
  const delays = [8000, 20000, 45000];
  const delay = delays[Math.min(retryAttempt, delays.length - 1)];
  retryAttempt += 1;
  retryTimer = setTimeout(() => {
    if (currentUser && navigator.onLine && dirtySlots.size > 0) {
      flushDirty();
    }
  }, delay);
}

export async function flushDirty() {
  if (!fb || !currentUser || dirtySlots.size === 0) return;
  if (!navigator.onLine) {
    setStatus({ status: "offline", message: "Offline — will auto-sync" });
    return;
  }
  const slots = Array.from(dirtySlots);
  dirtySlots.clear();
  setStatus({ status: "syncing", message: "" });
  const meta = readMeta();
  try {
    for (const slot of slots) {
      const key = SLOT_TO_KEY.get(slot);
      if (!key) continue;
      const raw = localStorage.getItem(key);
      if (raw == null) continue;
      const ts = Number(meta.lastTs[slot] || Date.now());
      await writeSlotDoc(currentUser.uid, slot, raw, ts);
    }
    retryAttempt = 0;
    clearTimeout(retryTimer);
    const now = Date.now();
    const m = readMeta();
    m.lastSyncAt = now;
    writeMeta(m);
    setStatus({ status: "synced", lastSyncAt: now, message: "" });
  } catch {
    slots.forEach((s) => dirtySlots.add(s));
    const offline = !navigator.onLine;
    setStatus({
      status: offline ? "offline" : "error",
      message: offline ? "Offline — will auto-sync" : "Retrying auto-sync…",
    });
    if (!offline) scheduleRetry();
  }
}

export function markDirty(storageKey) {
  if (suppressLocalMark) return;
  const slot = KEY_TO_SLOT.get(storageKey);
  if (!slot) return;
  const meta = readMeta();
  meta.lastTs[slot] = Date.now();
  writeMeta(meta);
  dirtySlots.add(slot);
  if (!currentUser) return;
  clearTimeout(pushTimer);
  setStatus({ status: "syncing", message: "" });
  pushTimer = setTimeout(() => { flushDirty(); }, 800);
}

export async function syncNow() {
  if (!currentUser) {
    await signIn();
    return;
  }
  if (reconciling) return;
  reconciling = true;
  setStatus({ status: "syncing", message: "" });
  try {
    await ensureFirebase();
    await flushDirty();
    await pullAndReconcile(currentUser);
  } catch {
    setStatus({
      status: navigator.onLine ? "error" : "offline",
      message: navigator.onLine ? "Sync failed — will retry" : "Offline — will auto-sync",
    });
  } finally {
    reconciling = false;
  }
}

async function autoReconcileIfDue(minGapMs = 8000) {
  if (!currentUser || !navigator.onLine || reconciling) return;
  if (dirtySlots.size > 0) {
    await flushDirty();
  }
  if (Date.now() - lastPullAt < minGapMs) return;
  reconciling = true;
  try {
    await ensureFirebase();
    await pullAndReconcile(currentUser);
  } catch {
    // stay quiet during background auto-sync blips
  } finally {
    reconciling = false;
  }
}

export async function signIn() {
  if (window.location.hostname === "127.0.0.1") {
    const standalone = getStandaloneUrl();
    window.location.replace(standalone);
    return;
  }
  const standaloneUrl = getStandaloneUrl();
  if (isEmbeddedFrame()) {
    setStatus({
      fallbackUrl: standaloneUrl,
      fallbackMsg: "Google Sign-In requires a standalone browser tab.",
      message: "Open in browser to complete Google Sign-In.",
    });
    if (typeof window.jeeToast === "function") {
      window.jeeToast("Open in a browser tab to sign in with Google");
    }
    window.dispatchEvent(new CustomEvent("jee-open-saved-sync"));
    return;
  }

  setStatus({ status: "loading", message: "", fallbackUrl: "", fallbackMsg: "" });
  try {
    const { auth, authMod, provider } = await ensureFirebase();
    await authMod.signInWithPopup(auth, provider);
  } catch (err) {
    const code = String(err?.code || "");
    if (
      code === "auth/popup-blocked" ||
      code === "auth/popup-closed-by-user" ||
      code === "auth/cancelled-popup-request" ||
      code === "auth/unauthorized-domain"
    ) {
      setStatus({
        status: "signed_out",
        message:
          code === "auth/unauthorized-domain"
            ? "This domain is not authorized yet — wait ~60s or open the live site."
            : "Popup closed or blocked — tap below to open in browser.",
        fallbackUrl: standaloneUrl,
        fallbackMsg: "Allow popups or open this page directly in Chrome/Safari:",
      });
      window.dispatchEvent(new CustomEvent("jee-open-saved-sync"));
    } else {
      setStatus({
        status: "error",
        message: navigator.onLine ? `Sign-in failed (${code || "network"})` : "You are offline — try signing in online.",
      });
    }
    console.warn("[Sync] Sign-in error:", err);
  }
}

export async function signOutUser() {
  try {
    clearTimeout(pushTimer);
    clearTimeout(retryTimer);
    if (fb && currentUser && dirtySlots.size > 0 && navigator.onLine) {
      await flushDirty();
    }
    if (fb) await fb.authMod.signOut(fb.auth);
    try { localStorage.removeItem(AUTH_UID_KEY); } catch {}
    if (unsubAdminUsers) {
      try { unsubAdminUsers(); } catch {}
      unsubAdminUsers = null;
    }
    adminUsers = [];
    adminNewUids.clear();
    adminFirstSnapDone = false;
    currentUser = null;
    dirtySlots.clear();
    knownCloudSlots.clear();
    retryAttempt = 0;
    lastPullAt = 0;
    setStatus({ status: "signed_out", user: null, message: "", fallbackUrl: "", fallbackMsg: "" });
    if (typeof window.jeeToast === "function") window.jeeToast("Signed out — sign in with Google to continue");
  } catch (err) {
    console.warn("[Sync] Sign-out error:", err);
  }
}

export function getStatus() {
  return { ...syncState };
}

function startAuthCheck() {
  const hasCached = (() => {
    try { return Boolean(localStorage.getItem(AUTH_UID_KEY)); } catch { return false; }
  })();
  if (!navigator.onLine) {
    setStatus({
      status: "offline",
      message: hasCached
        ? "You appear offline — reconnect to verify your Google session, then tap Retry."
        : "Connect to the internet once to sign in with Google.",
    });
    return;
  }
  if (hasCached) {
    setStatus({ status: "loading", message: "", fallbackUrl: "", fallbackMsg: "" });
  }
  ensureFirebase().catch(() => {
    setStatus({
      status: "error",
      message: navigator.onLine
        ? "Could not reach Google Sign-In. Check your connection and tap Retry."
        : "You appear offline — reconnect to sign in with Google.",
    });
  });
}

export function initSync() {
  document.getElementById("authGateSignInBtn")?.addEventListener("click", () => signIn());
  document.getElementById("authGateRetryBtn")?.addEventListener("click", () => startAuthCheck());
  document.getElementById("authGateThemeBtn")?.addEventListener("click", () => {
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.click();
    } else {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", cur === "dark" ? "light" : "dark");
    }
  });

  updateSyncUI();
  window.addEventListener("storage", (e) => {
    if (e.key === AUTH_UID_KEY && !e.newValue && currentUser) {
      // Signed out in another tab
      currentUser = null;
      setStatus({ status: "signed_out", user: null, message: "" });
      return;
    }
    if (e.key && KEY_TO_SLOT.has(e.key)) {
      markDirty(e.key);
    }
  });
  window.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      if (currentUser && dirtySlots.size > 0) flushDirty();
    } else if (document.visibilityState === "visible") {
      autoReconcileIfDue(8000);
    }
  });
  window.addEventListener("pagehide", () => {
    if (currentUser && dirtySlots.size > 0) flushDirty();
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) autoReconcileIfDue(2000);
  });
  window.addEventListener("focus", () => {
    autoReconcileIfDue(10000);
  });
  window.addEventListener("online", () => {
    if (currentUser) syncNow();
    else startAuthCheck();
  });
  // Silent heartbeat catches dropped WebSockets on mobile/iPad Safari.
  setInterval(() => {
    if (document.visibilityState === "visible" && navigator.onLine && currentUser) {
      autoReconcileIfDue(55000);
    }
  }, 60000);
  // Start auth check right away so returning users unlock quickly.
  startAuthCheck();
}

window.jeeCloudSync = {
  signIn,
  signOut: signOutUser,
  syncNow,
  markDirty,
  flushDirty,
  getStatus,
  renderCloudSyncCard,
  renderAdminUsersCard,
  updateSyncUI,
};

initSync();
