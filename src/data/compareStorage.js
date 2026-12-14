export const COMPARE_TRAY_KEY = 'compareTray';

function cleanIds(ids) {
  if (!Array.isArray(ids)) return [];
  return [...new Set(ids.filter((id) =>
    typeof id === 'string' && /^[a-z0-9-]+$/.test(id)
  ))].slice(0, 4);
}

export function getCompareTray() {
  try {
    return cleanIds(JSON.parse(localStorage.getItem(COMPARE_TRAY_KEY) || '[]'));
  } catch {
    return [];
  }
}

export function saveCompareTray(ids) {
  try {
    localStorage.setItem(COMPARE_TRAY_KEY, JSON.stringify(cleanIds(ids)));
    return true;
  } catch {
    return false;
  }
}
