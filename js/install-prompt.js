let deferredPrompt = null;

export function initInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallButton();
  });

  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone;

  if (!standalone && !localStorage.getItem("sh-install-dismissed")) {
    setTimeout(showInstallButton, 800);
  }
}

function showInstallButton() {
  if (document.getElementById("floating-install-btn")) return;
  if (window.matchMedia("(display-mode: standalone)").matches) return;

  const btn = document.createElement("button");
  btn.id = "floating-install-btn";
  btn.setAttribute("aria-label", "Install StudyHub app");
  btn.innerHTML = `
    <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:6px;background:rgba(255,255,255,0.18);font-size:0.75rem;">↓</span>
    <span>Install App</span>
  `;
  btn.style.cssText = `
    position: fixed;
    right: 14px;
    bottom: 78px;
    z-index: 150;
    background: #0A2540;
    color: #FFFFFF;
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 999px;
    padding: 8px 14px 8px 10px;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.01em;
    box-shadow: 0 6px 20px rgba(10,37,64,0.35);
    font-family: inherit;
    display: flex;
    align-items: center;
    gap: 8px;
    -webkit-tap-highlight-color: transparent;
  `;

  btn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") btn.remove();
      deferredPrompt = null;
    } else {
      showInstallSheet();
    }
  });

  document.body.appendChild(btn);
}

function showInstallSheet() {
  if (document.getElementById("install-sheet")) return;
  const sheet = document.createElement("div");
  sheet.id = "install-sheet";
  sheet.style.cssText = `
    position: fixed; inset: 0; z-index: 300;
    background: rgba(10,37,64,0.55);
    display: flex; align-items: flex-end; justify-content: center;
  `;
  sheet.innerHTML = `
    <div style="
      width: 100%; max-width: 720px;
      background: #FFFFFF; color: #102A43;
      border-radius: 18px 18px 0 0;
      padding: 20px 20px 28px;
      box-shadow: 0 -8px 32px rgba(10,37,64,0.25);
      font-family: inherit;
    ">
      <div style="width:40px;height:4px;background:#D9E2EC;border-radius:999px;margin:0 auto 16px;"></div>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
        <img src="./assets/images/logo.svg" width="40" height="40" alt="" style="border-radius:10px;" />
        <div>
          <div style="font-weight:800;font-size:1.05rem;color:#0A2540;">Install StudyHub</div>
          <div style="font-size:0.8rem;color:#486581;">Add to home screen for offline learning</div>
        </div>
      </div>
      <div style="font-size:0.88rem;line-height:1.6;color:#486581;background:#F5F8FB;border-radius:10px;padding:12px 14px;">
        <div style="margin-bottom:6px;"><strong style="color:#0A2540;">Chrome / Edge:</strong> tap ⋮ → Install app</div>
        <div><strong style="color:#0A2540;">Safari (iPhone):</strong> tap Share → Add to Home Screen</div>
      </div>
      <button id="install-sheet-close" style="
        margin-top:16px; width:100%; padding:12px; border-radius:10px;
        background:#0A2540; color:#fff; font-weight:700; font-size:0.92rem;
        border:none; font-family:inherit;
      ">Got it</button>
    </div>
  `;
  document.body.appendChild(sheet);

  const close = () => sheet.remove();
  sheet.addEventListener("click", (e) => { if (e.target === sheet) close(); });
  sheet.querySelector("#install-sheet-close").addEventListener("click", () => {
    localStorage.setItem("sh-install-dismissed", "1");
    close();
  });
}
