/* Shared code for every page. You should not need to edit this file. */
const waLink = (txt) => "https://wa.me/" + CONFIG.whatsapp + (txt ? "?text=" + encodeURIComponent(txt) : "");
const $ = (id) => document.getElementById(id);
["instagram","facebook","tiktok"].forEach(k => {
  let v = (CONFIG[k] || "").trim();
  if (v && !/^https?:/i.test(v)) { v = v.replace(/^@/, ""); v = {instagram:"https://instagram.com/", facebook:"https://facebook.com/", tiktok:"https://tiktok.com/@"}[k] + v; }
  CONFIG[k] = v;
});
const shortName = CONFIG.name.replace(/\.$/, "");

document.querySelectorAll(".brand-name").forEach(e => e.textContent = CONFIG.name);
document.querySelectorAll(".tagline").forEach(e => e.textContent = CONFIG.tagline);
document.querySelectorAll(".cutoff-date").forEach(e => e.textContent = CONFIG.giftCutoff);
if ($("area")) $("area").textContent = CONFIG.area;
if ($("yr")) $("yr").textContent = new Date().getFullYear();
document.querySelectorAll(".wa").forEach(a => { a.href = waLink(a.dataset.msg); a.target = "_blank"; a.rel = "noopener"; });
if ($("waBtn")) $("waBtn").href = waLink("Hi! I would like to know more about " + shortName);

const links = [];
if (CONFIG.email) links.push('<a href="mailto:' + CONFIG.email + '">' + CONFIG.email + '</a>');
if (CONFIG.instagram) links.push('<a href="' + CONFIG.instagram + '">Instagram</a>');
if (CONFIG.facebook) links.push('<a href="' + CONFIG.facebook + '">Facebook</a>');
if (CONFIG.tiktok) links.push('<a href="' + CONFIG.tiktok + '">TikTok</a>');
if ($("contact")) $("contact").innerHTML = "WhatsApp: <a href='" + waLink("") + "'>" + CONFIG.phoneDisplay + "</a>" + (links.length ? " &middot; " + links.join(" &middot; ") : "");
const soc = [];
if (CONFIG.instagram) soc.push('<a href="' + CONFIG.instagram + '" target="_blank" rel="noopener">Instagram</a>');
if (CONFIG.facebook) soc.push('<a href="' + CONFIG.facebook + '" target="_blank" rel="noopener">Facebook</a>');
if (CONFIG.tiktok) soc.push('<a href="' + CONFIG.tiktok + '" target="_blank" rel="noopener">TikTok</a>');
if (soc.length) document.querySelectorAll("[data-socials]").forEach(t => t.insertAdjacentHTML("beforeend", '<div class="socials">' + soc.join("") + '</div>'));

/* ----- folders: photos and downloads ----- */
async function listFolder(folder, manual) {
  const g = CONFIG.github || {};
  if (g.user && g.repo) {
    try {
      const r = await fetch("https://api.github.com/repos/" + g.user + "/" + g.repo + "/contents/" + folder + "?ref=" + (g.branch || "main"));
      if (r.ok) {
        const j = await r.json();
        return j.filter(x => x.type === "file").map(x => ({ path: folder + "/" + x.name, url: encodeURI(folder + "/" + x.name), raw: x.download_url || "" }));
      }
    } catch (e) {}
  }
  return (manual || []).map(f => ({ path: f, url: f }));
}
const CATS = {face:"Face painting", henna:"Henna", craft:"Crafts", crafts:"Crafts", beading:"Beading", balloon:"Balloons", balloons:"Balloons",
  bedazzle:"Bedazzle", glitter:"Glitter tattoos", tote:"Tote bags", painting:"Painting", colouring:"Colouring", games:"Games & dance", illustration:"Illustrations",
  portrait:"Portraits", family:"Family portraits", busybook:"Busy books", busy:"Busy books", affirmation:"Affirmations", storybook:"Storybooks", sketch:"Sketches"};
function catOf(path) {
  const base = path.split("/").pop().toLowerCase();
  const tok = base.split(/[-_. 0-9]/)[0];
  return CATS[tok] || (tok ? tok.charAt(0).toUpperCase() + tok.slice(1) : "More");
}
async function initGallery(id, folder, manual, emptyText) {
  const grid = $(id), tabs = $(id + "Tabs");
  if (!grid) return;
  const files = (await listFolder(folder, manual)).filter(f => /\.(jpe?g|png|webp|gif)$/i.test(f.path) && !/readme\.txt$/i.test(f.path));
  if (!files.length) { grid.innerHTML = '<div class="soon" style="grid-column:1/-1">' + (emptyText || "Photos coming soon ✨") + '</div>'; if (tabs) tabs.innerHTML = ""; return; }
  const items = files.map(f => ({src: f.url, raw: f.raw || "", cat: catOf(f.path)}));
  const cats = [...new Set(items.map(i => i.cat))];
  function show(c) {
    grid.innerHTML = items.filter(i => c === "All" || i.cat === c).map(i => '<a href="' + i.src + '" target="_blank" rel="noopener"><img src="' + i.src + '" alt="' + i.cat + '" loading="lazy" data-r="' + i.raw + '" onerror="if(this.dataset.r&&!this.dataset.t){this.dataset.t=1;this.src=this.dataset.r}else{this.parentNode.style.display=\'none\'}"></a>').join("");
    if (tabs) tabs.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.c === c));
  }
  if (tabs) {
    tabs.innerHTML = cats.length > 1 ? ["All"].concat(cats).map(c => '<button type="button" data-c="' + c + '">' + c + '</button>').join("") : "";
    tabs.onclick = e => { if (e.target.dataset.c) show(e.target.dataset.c); };
  }
  show("All");
}
async function initDownloads(id, folder, manual, emptyText) {
  const box = $(id); if (!box) return;
  const files = (await listFolder(folder, manual)).filter(f => /\.(pdf|docx?|xlsx?|pptx?|txt|rtf|odt|csv|zip|png|jpe?g|webp)$/i.test(f.path) && !/readme\.txt$/i.test(f.path));
  box.innerHTML = files.length
    ? files.map(f => {
        const ext = f.path.split(".").pop().toUpperCase();
        const n = f.path.split("/").pop().replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ");
        return '<a class="btn" href="' + f.url + '" target="_blank" rel="noopener" download>⬇ ' + n + ' (' + ext + ')</a>';
      }).join("")
    : '<div class="soon">' + (emptyText || "Free colouring pages &amp; documents coming soon ✨") + '</div>';
}

/* ----- forms that send the answers to WhatsApp ----- */
function wire(formId, msgId, title, okText) {
  const f = $(formId), m = $(msgId); if (!f) return;
  f.addEventListener("submit", e => {
    e.preventDefault(); m.className = "fmsg"; m.textContent = "";
    if (!f.checkValidity()) { f.reportValidity(); return; }
    const data = new FormData(f), groups = {}, order = [];
    data.forEach((v, k) => {
      if (["subject", "botcheck", "access_key", "from_name"].includes(k) || !String(v).trim()) return;
      if (k.indexOf("Consent:") === 0) return;
      if (!(k in groups)) { groups[k] = []; order.push(k); }
      groups[k].push(String(v).trim());
    });
    const lines = [title, ""];
    order.forEach(k => lines.push(k + ": " + groups[k].join(", ")));
    if (f.querySelector('[name^="Consent:"]')) lines.push("", "Consent: all consent boxes ticked");
    window.open(waLink(lines.join("\n")), "_blank");
    if (CONFIG.formKey.indexOf("YOUR_") !== 0) {
      data.set("access_key", CONFIG.formKey); data.set("from_name", CONFIG.name + " website");
      fetch("https://api.web3forms.com/submit", {method: "POST", body: data}).catch(() => {});
    }
    m.className = "fmsg ok"; m.textContent = okText; f.reset();
    if ($("allergyBox")) $("allergyBox").style.display = "none";
    if ($("skinBox")) $("skinBox").style.display = "none";
  });
}

/* launch special banner */
if ($("special") && CONFIG.special) {
  $("specialText").textContent = CONFIG.special; $("special").style.display = "block";
  $("specialBtn").dataset.msg = "Hi! I would like to claim this offer: " + CONFIG.special;
  $("specialBtn").href = waLink($("specialBtn").dataset.msg); $("specialBtn").target = "_blank"; $("specialBtn").rel = "noopener";
}
