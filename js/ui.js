export function toast(msg) {
  const div = document.createElement("div");
  div.className = "toast";
  div.textContent = msg;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 2500);
}

export function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

export function safeGet(key, fallback = "{}") {
  try { return localStorage.getItem(key) ?? fallback; }
  catch { return fallback; }
}

export function safeSet(key, val) {
  try { localStorage.setItem(key, val); return true; }
  catch { return false; }
}
