let deferredPrompt = null;

export function initInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showFloatingButton();
  });

  // If already installed / standalone, don't show
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
  if (!standalone && !localStorage.getItem("sh-install-dismissed")) {
    setTimeout(showFloatingButton, 800);
  }
}

function showFloatingButton() {
  if (document.getElementById("floating-install-btn")) return;
  if (window.matchMedia("(display-mode: standalone)").matches) return;

  const btn = document.createElement("button");
  btn.id = "floating-install-btn";
  btn.innerHTML = `📲 Install App`;
  btn.style.cssText = `
    position: fixed;
    right: 14px;
    bottom: 78px;
    z-index: 150;
    background: linear-gradient(135deg, #00897B, #00695C);
    color: #fff;
    border: none;
    border-radius: 999px;
    padding: 10px 16px;
    font-size: 0.85rem;
    font-weight: 700;
    box-shadow: 0 6px 18px rgba(0,105,92,0.35);
    font-family: inherit;
    display: flex;
    align-items: center;
    gap: 6px;
  `;

  btn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") btn.remove();
      deferredPrompt = null;
    } else {
      // Fallback instructions
      alert("To install StudyHub:\n\n• Chrome: tap ⋮ → Install app / Add to Home screen\n• Or use browser menu → Add to Home screen");
    }
  });

  document.body.appendChild(btn);
}
