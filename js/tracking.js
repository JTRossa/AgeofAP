// Class tracking: sends small anonymous-by-default events to the teacher's Google Sheet (tools/tracking/Code.gs).
// Nothing is sent unless TRACKING_URL is set AND the student has entered a class code. Only the first name the
// student typed, the class code, a random device id and game results are sent: no emails, no IPs, no locations.
import { TRACKING_URL } from './data/tracking-config.js';
import { ALL_CITIES } from './data/levels.js';

const QUEUE_KEY = 'ageofap.trackQueue', DEV_KEY = 'ageofap.device', PROFILE_KEY = 'ageofap.profile';
let CITY = '';

// A teacher can share one link that sets everything: index.html?track=<web app URL>&class=AP1-2026
try {
  const P = new URLSearchParams(location.search);
  const u = P.get('track'), c = P.get('class');
  if (u && /^https:\/\/script\.google(usercontent)?\.com\//.test(u)) localStorage.setItem('ageofap.trackUrl', u);
  if (c) { const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null'); if (p) { p.cls = c.trim().toUpperCase().slice(0, 24); localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } else localStorage.setItem('ageofap.pendingClass', c.trim().toUpperCase().slice(0, 24)); }
} catch (e) {}

export const trackingUrl = () => { try { return localStorage.getItem('ageofap.trackUrl') || TRACKING_URL; } catch (e) { return TRACKING_URL; } };
function profile() { try { return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {}; } catch (e) { return {}; } }
function device() {
  let d = localStorage.getItem(DEV_KEY);
  if (!d) { d = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); localStorage.setItem(DEV_KEY, d); }
  return d;
}
export const classCode = () => (profile().cls || '').trim();
export const pendingClass = () => { try { return localStorage.getItem('ageofap.pendingClass') || ''; } catch (e) { return ''; } };
export const trackingOn = () => !!(trackingUrl() && classCode());
export function setCity(id) { CITY = id || ''; }

function queue() { try { return JSON.parse(localStorage.getItem(QUEUE_KEY)) || []; } catch (e) { return []; } }
function setQueue(q) { try { localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(-500))); } catch (e) {} }

export function track(type, data = {}) {
  if (!trackingOn()) return;
  const p = profile();
  const city = data.city || CITY, ci = ALL_CITIES.findIndex(c => c.id === city);
  const ev = { t: new Date().toISOString(), cls: classCode().toUpperCase(), name: (p.name || '').trim(), dev: device(), type, city, ...data };
  if (ci >= 0) { ev.ci = ci + 1; ev.cityName = ALL_CITIES[ci].name; ev.level = ev.level || ALL_CITIES[ci].level; }
  const q = queue(); q.push(ev); setQueue(q);
  clearTimeout(track._t); track._t = setTimeout(flush, 1500);
}

let busy = false;
export async function flush(beacon = false) {
  const url = trackingUrl(); const q = queue();
  if (!url || !q.length || busy) return;
  const body = JSON.stringify(q);
  if (beacon && navigator.sendBeacon) { if (navigator.sendBeacon(url, new Blob([body], { type: 'text/plain' }))) setQueue([]); return; }
  busy = true;
  try {
    // text/plain + no-cors avoids a CORS preflight, which Apps Script cannot answer.
    await fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
    setQueue(queue().slice(q.length));
  } catch (e) { /* offline: keep the queue and try again later */ }
  busy = false;
}

// One "session" event per page load, and keep trying to send anything still queued.
let started = false;
export function startTracking(where) {
  if (!trackingOn() || started) return;
  started = true;
  track('session', { where });
  setInterval(() => flush(), 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); });
}
