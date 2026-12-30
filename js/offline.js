export const Offline = {
  async init() {
    if ("serviceWorker" in navigator) {
      try { navigator.serviceWorker.register("./service-worker.js").catch(() => {}); }
      catch (_) {}
    }
    const update = () => {
      const el = document.getElementById("offline-indicator");
      if (!el) return;
      const online = navigator.onLine;
      el.textContent = online ? "Online" : "Offline";
      el.className = "status-pill " + (online ? "status-pill--online" : "status-pill--offline");
    };
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    update();
  }
};
