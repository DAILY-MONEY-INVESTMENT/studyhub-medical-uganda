const APK_URL = "./assets/downloads/studyhub-medical-uganda.apk";

export function initInstallPrompt() {
  // If running inside installed app (TWA / PWA standalone), do nothing
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: minimal-ui)").matches ||
    window.navigator.standalone === true;

  if (isStandalone) return; // installed app: no download button

  if (window.localStorage.getItem("sh-apk-btn-hidden") === "1") return;

  // Show button only on the web version
  setTimeout(showFloatingButton, 800);
}

function showFloatingButton() {
  if (document.getElementById("floating-apk-btn")) return;
  if (window.matchMedia("(display-mode: standalone)").matches) return;

  const btn = document.createElement("button");
  btn.id = "floating-apk-btn";
  btn.setAttribute("aria-label", "Download StudyHub APK");
  btn.innerHTML = `
    <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:6px;background:rgba(255,255,255,0.18);font-size:0.75rem;">⬇</span>
    <span>Download APK</span>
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
    try {
      const res = await fetch(APK_URL, { method: "HEAD" });
      if (res.ok) {
        const a = document.createElement("a");
        a.href = APK_URL;
        a.download = "StudyHub-Medical-Uganda.apk";
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }
    } catch (_) {}
    showFallbackSheet();
  });

  document.body.appendChild(btn);
}

function showFallbackSheet() {
  if (document.getElementById("apk-sheet")) return;
  const sheet = document.createElement("div");
  sheet.id = "apk-sheet";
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
          <div style="font-weight:800;font-size:1.05rem;color:#0A2540;">APK Not Uploaded Yet</div>
          <div style="font-size:0.8rem;color:#486581;">Install as PWA meanwhile or upload the APK file</div>
        </div>
      </div>
      <div style="font-size:0.88rem;line-height:1.6;color:#486581;background:#F5F8FB;border-radius:10px;padding:12px 14px;">
        <div style="margin-bottom:6px;"><strong style="color:#0A2540;">To enable APK download:</strong> place the APK at <code>assets/downloads/studyhub-medical-uganda.apk</code> in the repo and push.</div>
        <div><strong style="color:#0A2540;">Or install PWA:</strong> Chrome ⋮ → Install app / Add to Home screen</div>
      </div>
      <button id="apk-sheet-close" style="
        margin-top:16px; width:100%; padding:12px; border-radius:10px;
        background:#0A2540; color:#fff; font-weight:700; font-size:0.92rem;
        border:none; font-family:inherit;
      ">Got it</button>
    </div>
  `;
  document.body.appendChild(sheet);

  const close = () => sheet.remove();
  sheet.addEventListener("click", (e) => { if (e.target === sheet) close(); });
  sheet.querySelector("#apk-sheet-close").addEventListener("click", close);
}
