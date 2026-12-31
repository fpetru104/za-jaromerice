const SAVE_KEY = 'hrej_jaromerice_save_v1';

/**
 * Ukládání a načítání postupu hráče do localStorage (peníze, banka, zbraně, náboje, vlastní auta).
 */
export function loadSaveState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function writeSaveState(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // localStorage může být zakázán v anonymním režimu
  }
}
