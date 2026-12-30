export const Theme = {
  init() {
    const saved = localStorage.getItem("sh-theme") || "light";
    document.documentElement.dataset.theme = saved;
    this.updateIcon();
    document.getElementById("theme-toggle").addEventListener("click", () => this.toggle());
  },
  toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("sh-theme", next);
    this.updateIcon();
  },
  updateIcon() {
    document.getElementById("theme-toggle").textContent =
      document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙";
  }
};
