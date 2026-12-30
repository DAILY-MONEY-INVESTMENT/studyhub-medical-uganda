// Ad placeholder component — disabled by default.
// Do NOT display ads until a real approved ad account (AdSense/AdMob) is connected.
const ADS_ENABLED = false;

export function createAdSlot(slotId) {
  const div = document.createElement("div");
  div.className = "ad-slot";
  div.setAttribute("data-ad-slot", slotId);
  if (!ADS_ENABLED) {
    div.style.display = "none";
    return div;
  }
  // Future integration point: insert <ins class="adsbygoogle"> script here
  return div;
}
