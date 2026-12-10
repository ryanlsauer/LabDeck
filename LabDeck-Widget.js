// LabDeck study calendar: a Scriptable widget for iPhone.
// Shows this month the way LabDeck's Progress page does: green on days you met your
// daily review goal, violet when you studied but fell short, and an outline on today.
// It reads your synced data from your LabDeck account, so turn on LabDeck sign-in first.
// Setup steps are in WIDGET.md.

// ---- 1. Paste these two values from your labdeck-config.js ----
const CONFIG = {
  apiKey: "",      // firebase.apiKey, starts with AIza
  projectId: "",   // firebase.projectId
  // ---- optional ----
  siteUrl: "",     // your LabDeck address, e.g. "https://yourname.github.io/labdeck/" (tapping the widget opens it)
};

// Nothing below needs changing.
const K_RT = "labdeck.refreshToken", K_UID = "labdeck.uid";
const CACHE = FileManager.local().joinPath(FileManager.local().documentsDirectory(), "labdeck-widget-cache.json");
const DAY = 86400000;
const C = {
  bg: Color.dynamic(new Color("#FFFFFF"), new Color("#1C1B22")),
  ink: Color.dynamic(new Color("#1B1A22"), new Color("#F2F1F7")),
  ink2: Color.dynamic(new Color("#6B6878"), new Color("#A7A4B5")),
  empty: Color.dynamic(new Color("#E9E6F0"), new Color("#2E2C38")),
  l1: Color.dynamic(new Color("#D1C9F2"), new Color("#3B345C")),
  l2: Color.dynamic(new Color("#A090E4"), new Color("#5C4F9B")),
  goal: new Color("#34C759"),
  freeze: Color.dynamic(new Color("#BDE3F7"), new Color("#24465A")),
  today: Color.dynamic(new Color("#3B2A99"), new Color("#C9BDFF")),
  future: Color.dynamic(new Color("#F3F1F7"), new Color("#24222C")),
};

// ---------- data: same rules as the Progress page ----------
const pad = n => String(n).padStart(2, "0");
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function level(n, goal) { return !n ? 0 : n < goal / 3 ? 1 : n < goal ? 2 : 3; }
function monthCells(now, history, goal, freezes) {
  const first = new Date(now.getFullYear(), now.getMonth(), 1, 12);
  const lead = (first.getDay() + 6) % 7;               // weeks start on Monday, like LabDeck
  const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const today = dayKey(now), cells = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= days; d++) {
    const k = dayKey(new Date(now.getFullYear(), now.getMonth(), d, 12)), n = history[k] || 0;
    cells.push({ d, k, n, today: k === today, future: k > today, lv: level(n, goal), frozen: !n && freezes.has(k) });
  }
  while (cells.length % 7) cells.push(null);
  return cells;
}
function streak(now, history, freezes) {
  let t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12).getTime(), n = 0;
  if (!history[dayKey(new Date(t))]) t -= DAY;
  for (let i = 0; i < 4000; i++) { const k = dayKey(new Date(t)); if (history[k] > 0) n++; else if (!freezes.has(k)) break; t -= DAY; }
  return n;
}

// ---------- Firebase (your own account, read-only) ----------
function req(url, method, body, form) {
  const r = new Request(url); r.method = method || "GET"; r.timeoutInterval = 20;
  r.headers = { "Content-Type": form ? "application/x-www-form-urlencoded" : "application/json" };
  if (CONFIG.siteUrl) r.headers.Referer = CONFIG.siteUrl;
  if (body) r.body = form ? body : JSON.stringify(body);
  return r;
}
async function signIn(email, password) {
  const j = await req(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${CONFIG.apiKey}`, "POST", { email, password, returnSecureToken: true }).loadJSON();
  if (!j.refreshToken) throw new Error(j.error && j.error.message === "INVALID_LOGIN_CREDENTIALS" ? "That email and password don’t match." : "Sign-in failed: " + ((j.error && j.error.message) || "unknown error"));
  Keychain.set(K_RT, j.refreshToken); Keychain.set(K_UID, j.localId);
}
async function idToken() {
  if (!Keychain.contains(K_RT)) throw new Error("SIGNIN");
  const j = await req(`https://securetoken.googleapis.com/v1/token?key=${CONFIG.apiKey}`, "POST", `grant_type=refresh_token&refresh_token=${encodeURIComponent(Keychain.get(K_RT))}`, true).loadJSON();
  if (!j.id_token) { if (j.error) { Keychain.remove(K_RT); throw new Error("SIGNIN"); } throw new Error("offline"); }
  if (j.refresh_token) Keychain.set(K_RT, j.refresh_token);
  return { token: j.id_token, uid: j.user_id || Keychain.get(K_UID) };
}
async function getDoc(path, token) {
  const r = req(`https://firestore.googleapis.com/v1/projects/${CONFIG.projectId}/databases/(default)/documents/${path}`);
  r.headers.Authorization = "Bearer " + token;
  const j = await r.loadJSON(); if (j.error) throw new Error(j.error.status || "read failed");
  return j.fields || {};
}
const fm = FileManager.local();
function readCache() { try { return fm.fileExists(CACHE) ? JSON.parse(fm.readString(CACHE)) : null; } catch (e) { return null; } }
async function load() {
  const cache = readCache();
  try {
    const { token, uid } = await idToken();
    const man = await getDoc(`users/${uid}/sync/manifest`, token);
    const rev = man.rev && man.rev.stringValue, parts = +((man.parts && man.parts.integerValue) || 0);
    if (cache && cache.rev === rev) { cache.at = Date.now(); fm.writeString(CACHE, JSON.stringify(cache)); return cache; }
    let txt = "";
    for (let i = 0; i < parts; i++) { const p = await getDoc(`users/${uid}/sync/part-${i}`, token); if (!p.d || (p.rev && p.rev.stringValue !== rev)) throw new Error("busy"); txt += p.d.stringValue; }
    const meta = (JSON.parse(txt) || {}).meta || {};
    const out = { rev, at: Date.now(), history: meta.history || {}, goal: (meta.settings && meta.settings.dailyGoal) || 50, freezes: Object.values(meta.freezes || {}) };
    fm.writeString(CACHE, JSON.stringify(out)); return out;
  } catch (e) {
    if (e.message === "SIGNIN") throw e;
    if (cache) return { ...cache, stale: true };
    throw e;
  }
}

// ---------- drawing ----------
function addText(stack, s, size, color, weight) { const t = stack.addText(s); t.font = weight === "bold" ? Font.boldRoundedSystemFont(size) : weight === "semi" ? Font.semiboldRoundedSystemFont(size) : Font.regularRoundedSystemFont(size); t.textColor = color; t.lineLimit = 1; return t; }
function grid(parent, cells, size, gap, numbers) {
  const g = parent.addStack(); g.layoutVertically(); g.spacing = gap;
  const head = g.addStack(); head.spacing = gap;
  ["M", "T", "W", "T", "F", "S", "S"].forEach(l => { const h = head.addStack(); h.size = new Size(size, numbers ? 11 : 9); h.centerAlignContent(); addText(h, l, numbers ? 8 : 7, C.ink2, "semi"); });
  for (let r = 0; r < cells.length / 7; r++) {
    const row = g.addStack(); row.spacing = gap;
    for (let c = 0; c < 7; c++) {
      const x = cells[r * 7 + c], s = row.addStack(); s.size = new Size(size, size); s.cornerRadius = Math.round(size * 0.28); s.centerAlignContent();
      if (!x) continue;
      s.backgroundColor = x.future ? C.future : x.frozen ? C.freeze : [C.empty, C.l1, C.l2, C.goal][x.lv];
      if (x.today) { s.borderColor = C.today; s.borderWidth = 2; }
      if (numbers) addText(s, String(x.d), size > 26 ? 11 : 9, x.lv === 3 ? Color.white() : x.lv === 2 ? Color.dynamic(Color.white(), Color.white()) : C.ink2, x.today ? "bold" : "regular");
    }
  }
}
function stat(parent, big, small, color) { const s = parent.addStack(); s.layoutVertically(); addText(s, big, 20, color || C.ink, "bold"); addText(s, small, 10, C.ink2); return s; }
function message(w, title, body) { addText(w, "LabDeck", 12, C.ink2, "semi"); w.addSpacer(6); const t = addText(w, title, 14, C.ink, "bold"); t.lineLimit = 2; w.addSpacer(4); const b = addText(w, body, 11, C.ink2); b.lineLimit = 4; }

async function build(family) {
  const w = new ListWidget(); w.backgroundColor = C.bg; w.setPadding(12, 12, 12, 12);
  if (CONFIG.siteUrl) w.url = CONFIG.siteUrl;
  w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);
  if (!CONFIG.apiKey || !CONFIG.projectId) { message(w, "Almost there", "Open this script in Scriptable and paste your apiKey and projectId at the top."); return w; }
  let data;
  try { data = await load(); }
  catch (e) { message(w, e.message === "SIGNIN" ? "Sign in once" : "Can’t load yet", e.message === "SIGNIN" ? "Open Scriptable and run LabDeck-Widget to sign in." : "Check your connection. The widget will try again soon."); return w; }
  const now = new Date(), freezes = new Set(data.freezes || []), cells = monthCells(now, data.history, data.goal, freezes);
  const metDays = cells.filter(x => x && x.lv === 3).length, studied = cells.filter(x => x && x.n > 0).length, todayN = data.history[dayKey(now)] || 0, st = streak(now, data.history, freezes);
  const month = now.toLocaleDateString(undefined, { month: "long" });
  const top = w.addStack(); top.centerAlignContent(); addText(top, month, family === "small" ? 13 : 15, C.ink, "bold"); top.addSpacer();
  addText(top, `${metDays}`, family === "small" ? 13 : 15, C.goal, "bold"); addText(top, family === "small" ? " ✓" : " at goal", family === "small" ? 12 : 12, C.ink2, "semi");
  w.addSpacer(family === "small" ? 6 : 8);
  if (family === "small") { grid(w, cells, 13, 4, false); }
  else if (family === "medium") {
    const row = w.addStack(); row.topAlignContent(); grid(row, cells, 14, 4, false); row.addSpacer(16);
    const side = row.addStack(); side.layoutVertically(); side.spacing = 10;
    stat(side, `${st}`, st === 1 ? "day streak" : "day streak", C.ink); stat(side, `${todayN}/${data.goal}`, "reviews today", todayN >= data.goal ? C.goal : C.ink); stat(side, `${studied}`, "days studied", C.ink);
  } else {
    grid(w, cells, 34, 6, true); w.addSpacer(12);
    const row = w.addStack(); row.spacing = 22; stat(row, `${st}`, "day streak"); stat(row, `${todayN}/${data.goal}`, "reviews today", todayN >= data.goal ? C.goal : C.ink); stat(row, `${studied}`, "days studied");
  }
  w.addSpacer();
  if (data.stale) { const f = addText(w, "Offline, showing your last update", 8, C.ink2); f.lineLimit = 1; }
  return w;
}

// ---------- run ----------
if (config.runsInWidget) {
  Script.setWidget(await build(config.widgetFamily || "small"));
} else {
  if (!CONFIG.apiKey || !CONFIG.projectId) {
    const a = new Alert(); a.title = "Paste your Firebase values"; a.message = "Edit this script and fill in apiKey and projectId at the top. You’ll find both in labdeck-config.js."; a.addAction("OK"); await a.present();
  } else if (!Keychain.contains(K_RT)) {
    const a = new Alert(); a.title = "Sign in to LabDeck"; a.message = "Use the email and password of your LabDeck account. Only a sign-in token is kept, in the iOS Keychain; your password isn’t stored.";
    a.addTextField("Email"); a.addSecureTextField("Password"); a.addAction("Sign in"); a.addCancelAction("Cancel");
    if ((await a.present()) === 0) {
      try { await signIn(a.textFieldValue(0).trim(), a.textFieldValue(1)); const w = await build("medium"); await w.presentMedium(); }
      catch (e) { const b = new Alert(); b.title = "Couldn’t sign in"; b.message = e.message; b.addAction("OK"); await b.present(); }
    }
  } else {
    const a = new Alert(); a.title = "LabDeck widget"; a.addAction("Preview small"); a.addAction("Preview medium"); a.addAction("Preview large"); a.addDestructiveAction("Sign out of the widget"); a.addCancelAction("Close");
    const i = await a.present();
    if (i === 0) await (await build("small")).presentSmall();
    else if (i === 1) await (await build("medium")).presentMedium();
    else if (i === 2) await (await build("large")).presentLarge();
    else if (i === 3) { Keychain.remove(K_RT); if (Keychain.contains(K_UID)) Keychain.remove(K_UID); if (fm.fileExists(CACHE)) fm.remove(CACHE); }
  }
}
Script.complete();
