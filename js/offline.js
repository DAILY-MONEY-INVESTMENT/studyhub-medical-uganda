export const Offline = {
  async init() {
    if ("serviceWorker" in navigator) {
      try {
        const reg = await navigator.serviceWorker.register("./service-worker.js");
        if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              nw.postMessage({ type: "SKIP_WAITING" });
            }
          });
        });
        let refreshed = false;
        navigator.serviceWorker.addEventListener("controllerchange", () => {
          if (refreshed) return;
          refreshed = true;
          window.location.reload();
        });
        reg.update().catch(() => {});
      } catch (_) {}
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
