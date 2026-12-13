/* पेज बनाने का कोड — जानकारी config.js और data.js में है */
{
  const C = window.SITE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tel = "tel:+" + C.store.phoneRaw;
  const wa = t => `https://wa.me/${C.store.whatsappRaw}?text=${encodeURIComponent(t)}`;
  const maps = C.store.mapsUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.store.mapsQuery || C.store.address);

  // config से भरी जानकारी
  $$("[data-cfg]").forEach(el => el.textContent = el.dataset.cfg.split(".").reduce((o, k) => o?.[k], C) || "");
  $$("[data-wa]").forEach(a => { a.href = wa(C.greeting); a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-call]").forEach(a => a.href = tel);
  $("#mapLink").href = maps;
  $("#hours").textContent = C.store.hours || "समय जानने के लिए कॉल करें";
  if (C.store.instagram) { $$("[data-ig]").forEach(a => { a.href = C.store.instagram; a.hidden = false; }); $("#instaRow").hidden = false; $("#insta").href = C.store.instagram; $("#insta").textContent = C.store.instagramHandle || "फॉलो करें"; }
  $("#year").textContent = new Date().getFullYear();

  // कैटेगरी कार्ड
  const callIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" fill="currentColor"/></svg>';
  const card = (c, shop) => {
    const askCat = `नमस्ते ${shop}! मुझे *${c.name}* (${c.items.join(", ")}) के बारे में जानकारी चाहिए। कृपया उपलब्ध डिज़ाइन, साइज़ और कीमत बताएं।`;
    return `<article class="card" style="background-color:${esc(c.tone)}">
      <h3>${esc(c.name)}</h3>
      <div class="items">${c.items.map(i => `<a href="${wa(`नमस्ते ${shop}! मुझे *${i}* (${c.name}) के बारे में जानकारी चाहिए। कृपया डिज़ाइन और कीमत बताएं।`)}" target="_blank" rel="noopener">${esc(i)}</a>`).join("")}</div>
      <div class="acts">
        <a class="btn green" href="${wa(askCat)}" target="_blank" rel="noopener">WhatsApp पर पूछें</a>
        <a class="btn c" href="${tel}" aria-label="${esc(c.name)} के लिए कॉल करें">${callIcon}</a>
      </div>
    </article>`;
  };
  $("#kidsList").innerHTML = window.KIDS.map(c => card(c, C.store.name)).join("");
  $("#womenList").innerHTML = window.WOMEN.map(c => card(c, C.women.name)).join("");

  // फोटो
  const strip = $("#photoStrip");
  strip.innerHTML = window.PHOTOS.map(p => `<figure><img src="${esc(p.src)}" alt="${esc(p.cap)}" loading="lazy"><figcaption>${esc(p.cap)}</figcaption></figure>`).join("");
  $$(".arrows button").forEach(b => b.addEventListener("click", () => strip.scrollBy({ left: +b.dataset.dir * strip.clientWidth * 0.8, behavior: "smooth" })));
  strip.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); strip.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * strip.clientWidth * 0.8, behavior: "smooth" }); } });

  // ऊपर वाला स्विच: कौन-सा सेक्शन दिख रहा है
  const tabs = $$(".switch a"), dv = $("#divyaraa");
  const mark = () => {
    const inDv = dv.getBoundingClientRect().top < 160;
    tabs[0].classList.toggle("on", !inDv); tabs[1].classList.toggle("on", inDv); tabs[1].classList.toggle("dvon", inDv);
  };
  addEventListener("scroll", mark, { passive: true }); mark();
}
