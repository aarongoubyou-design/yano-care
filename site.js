const menu = document.getElementById("menu");
const mnav = document.getElementById("mnav");
menu.addEventListener("click", () => {
  const open = mnav.hasAttribute("hidden");
  if (open) mnav.removeAttribute("hidden");
  else mnav.setAttribute("hidden", "");
  menu.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
});
mnav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => mnav.setAttribute("hidden", "")));
function mailto(subject, body) {
  location.href = "mailto:info@yanocare.be?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}
document.getElementById("job").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  mailto("Candidature \u2014 Yano Care", "Nom : " + d.get("name") + "\nE-mail : " + d.get("email") + "\n\n" + d.get("note"));
  const n = document.getElementById("job-note");
  n.hidden = false;
  n.textContent = "Votre messagerie s\u2019ouvre avec le message pour info@yanocare.be.";
});
document.getElementById("intake").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  mailto("Prise en charge \u2014 Yano Care", "Nom : " + d.get("name") + "\nT\u00e9l\u00e9phone : " + d.get("phone") + "\nCommune : " + d.get("place") + "\n\n" + d.get("need"));
  const n = document.getElementById("intake-note");
  n.hidden = false;
  n.textContent = "Votre messagerie s\u2019ouvre. Si rien ne s\u2019ouvre, \u00e9crivez \u00e0 info@yanocare.be.";
});
const key = "yano-avis";
const list = document.getElementById("avis-list");
function esc(value) {
  return String(value).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
}
function readAvis() {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}
function paint() {
  const items = readAvis();
  list.innerHTML = items.length
    ? items.map((item) => "<article class='avis'><p>" + esc(item.text) + "</p><p class='fine'>" + esc(item.name) + "</p></article>").join("")
    : "";
}
paint();
document.getElementById("review").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const all = [{ name: d.get("name") || "Anonyme", text: String(d.get("text") || ""), at: new Date().toISOString() }, ...readAvis()].slice(0, 12);
  localStorage.setItem(key, JSON.stringify(all));
  paint();
  e.target.reset();
});
const sticky = document.querySelector(".sticky");
if (sticky) {
  const syncSticky = () => sticky.classList.toggle("is-hidden", window.scrollY < 520);
  syncSticky();
  window.addEventListener("scroll", syncSticky, { passive: true });
}
