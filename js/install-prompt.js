// Custom PWA install prompt
let deferredPrompt = null;
const DISMISS_KEY = "sh-install-dismissed";

export function initInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (localStorage.getItem(DISMISS_KEY)) return;
    setTimeout(showBanner, 1200);
  });

  // iOS fallback note
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  if (isIOS && !navigator.standalone && !localStorage.getItem(DISMISS_KEY)) {
    setTimeout(() => showBanner(true), 1500);
  }
}

function showBanner(iosOnly = false) {
  if (document.getElementById("install-banner")) return;

  const banner = document.createElement("div");
  banner.id = "install-banner";
  banner.style.cssText = `
    position: fixed; bottom: 76px; left: 50%; transform: translateX(-50%);
    width: calc(100% - 24px); max-width: 696px;
    background: var(--navy, #0A2540); color: #fff;
    border-radius: 12px; padding: 12px 14px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.25);
    z-index: 200; display: flex; align-items: center; gap: 10px;
    font-family: inherit;
  `;
  banner.innerHTML = `
    <div style="font-size:1.4rem;">📲</div>
    <div style="flex:1;min-width:0;">
      <div style="font-weight:700;font-size:0.9rem;">Install StudyHub</div>
      <div style="font-size:0.75rem;color:#B0C4DE;">${iosOnly ? "Tap Share → Add to Home Screen" : "Add to your home screen for offline access"}</div>
    </div>
    ${iosOnly ? "" : `<button id="install-btn" style="background:#00897B;color:#fff;border:none;border-radius:8px;padding:8px 12px;font-weight:700;font-size:0.82rem;">Install</button>`}
    <button id="install-close" style="background:transparent;border:none;color:#9FB3C8;font-size:1.2rem;padding:4px;">✕</button>
  `;
  document.body.appendChild(banner);

  banner.querySelector("#install-close").addEventListener("click", () => {
    localStorage.setItem(DISMISS_KEY, "1");
    banner.remove();
  });

  const installBtn = banner.querySelector("#install-btn");
  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        localStorage.setItem(DISMISS_KEY, "1");
      }
      deferredPrompt = null;
      banner.remove();
    });
  }
}
