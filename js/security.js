// Add rel="noopener noreferrer" to external links automatically
export function secureExternalLinks() {
  document.querySelectorAll('a[href^="http"]').forEach(a => {
    if (!a.hostname.includes(location.hostname)) {
      a.setAttribute("rel", "noopener noreferrer");
      a.setAttribute("target", "_blank");
    }
  });
}
