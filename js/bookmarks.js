const KEY = "sh-bookmarks";
export const Bookmarks = {
  getAll() {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
  },
  isBookmarked(id) { return this.getAll().includes(id); },
  toggle(id) {
    const list = this.getAll();
    const i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1); else list.push(id);
    localStorage.setItem(KEY, JSON.stringify(list));
    return this.isBookmarked(id);
  }
};
