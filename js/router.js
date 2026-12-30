export class Router {
  constructor(routes) { this.routes = routes; }

  start(defaultHash) {
    window.addEventListener("hashchange", () => this.resolve());
    if (!location.hash || location.hash === "#/" || location.hash === "#") {
      location.hash = defaultHash;
    } else {
      this.resolve();
    }
  }

  async resolve() {
    const raw = location.hash.replace(/^#\/?/, "");
    const parts = raw.split("/").filter(Boolean);
    let route = parts[0] || "dashboard";
    const param = parts[1] || null;

    const aliases = {
      calc: "calculators",
      pharm: "pharmacology",
      lib: "library"
    };
    if (aliases[route]) route = aliases[route];

    const main = document.getElementById("app-main");
    main.innerHTML = `<div class="loading-screen"><div class="spinner"></div><p>Loading...</p></div>`;

    const view = this.routes[route];

    if (!view) {
      main.innerHTML = `
        <div class="card">
          <h2>Page not found</h2>
          <p class="muted">Route: ${route}</p>
          <a href="#/dashboard" class="btn btn--primary btn--block mt-3">Go Home</a>
        </div>`;
      return;
    }

    try {
      const el = await view(param);
      main.innerHTML = "";
      main.appendChild(el);
    } catch (err) {
      console.error("Route error:", err);
      main.innerHTML = `<div class="card"><h2>Unable to load view</h2><p class="muted">${err.message}</p></div>`;
    }

    document.querySelectorAll(".nav-item").forEach(n => {
      const navRoute = n.dataset.route;
      const active = navRoute === route ||
        (navRoute === "more" && ["pharmacology","cases","procedures","documentation","dictionary"].includes(route));
      n.classList.toggle("active", active);
    });

    window.scrollTo(0, 0);
  }
}
