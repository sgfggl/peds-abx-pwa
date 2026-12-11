const KEYS = {
  FAVS: 'peds_abx_favs_v1',
  RECENT: 'peds_abx_recent_v1',
  NOTES: 'peds_abx_notes_v1',
  THEME: 'peds_abx_theme_v1',
  PATIENT: 'peds_abx_patient_v1'
};

export const DEFAULT_PATIENT = {
  weightKg: 15,
  ageMode: 'child', // 'neonate' | 'infant' | 'child'
  ageYears: 3,
  ageMonths: 6,
  gaWeeks: 38,     // 新生儿胎龄 (周)
  pnaDays: 5,      // 新生儿生后日龄 (天)
  severity: 'standard', // 'standard' | 'severe' | 'cns'
  renalKey: 'normal',   // 'normal' | 'egfr_30_50' | 'egfr_10_30' | 'egfr_lt_10'
  egfrValue: null,
  heightCm: 95,
  scr: 35,
  scrUnit: 'umol'
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in private browsing
  }
}

export function getFavorites() {
  return readJSON(KEYS.FAVS, []);
}

export function toggleFavorite(drugId) {
  const favs = getFavorites();
  const idx = favs.indexOf(drugId);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.unshift(drugId);
  }
  writeJSON(KEYS.FAVS, favs);
  return favs;
}

export function getRecent() {
  return readJSON(KEYS.RECENT, []);
}

export function addRecent(drugId) {
  const recent = getRecent().filter((id) => id !== drugId);
  recent.unshift(drugId);
  const trimmed = recent.slice(0, 8);
  writeJSON(KEYS.RECENT, trimmed);
  return trimmed;
}

export function getAllNotes() {
  return readJSON(KEYS.NOTES, {});
}

export function getDrugNote(drugId) {
  const notes = getAllNotes();
  return notes[drugId] || '';
}

export function saveDrugNote(drugId, text) {
  const notes = getAllNotes();
  const trimmed = text.trim();
  if (trimmed) {
    notes[drugId] = trimmed;
  } else {
    delete notes[drugId];
  }
  writeJSON(KEYS.NOTES, notes);
  return notes;
}

export function getTheme() {
  return localStorage.getItem(KEYS.THEME) || 'auto';
}

export function setTheme(mode) {
  localStorage.setItem(KEYS.THEME, mode);
}

export function getPatientState() {
  return { ...DEFAULT_PATIENT, ...readJSON(KEYS.PATIENT, {}) };
}

export function savePatientState(state) {
  writeJSON(KEYS.PATIENT, state);
}

export function resetPatientState() {
  writeJSON(KEYS.PATIENT, DEFAULT_PATIENT);
  return { ...DEFAULT_PATIENT };
}

export function exportUserData() {
  return JSON.stringify(
    {
      app: 'peds-abx-pwa',
      version: 1,
      exportedAt: new Date().toISOString(),
      favorites: getFavorites(),
      notes: getAllNotes()
    },
    null,
    2
  );
}

export function importUserData(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (Array.isArray(parsed.favorites)) {
    writeJSON(KEYS.FAVS, parsed.favorites);
  }
  if (parsed.notes && typeof parsed.notes === 'object') {
    writeJSON(KEYS.NOTES, parsed.notes);
  }
}
