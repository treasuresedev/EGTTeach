const BUSINESS = "2349138377341"; // service enquiries
const REVIEWS = "2348024574103";  // reviews come to you
const link = (n, t) => `https://wa.me/${n}?text=${encodeURIComponent(t)}`;

document.querySelectorAll("[data-msg]").forEach(a => a.href = link(BUSINESS, a.dataset.msg));

// illustrations: navy lines, blue and white fills
const N="#08214f", B="#0b4fd6", L="#8fb4ff", W="#fff";
const box=(x,y,w,h,f=W,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const dot=(x,y,r,f=B)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const path=(d,f="none")=>`<path d="${d}" fill="${f}"/>`;
const car=(x,y)=>path(`M${x} ${y+22}v-10l10-2 10-10h26l12 10 10 3v9z`,B)+dot(x+16,y+23,6,W)+dot(x+54,y+23,6,W);
const ART={
"Automobile Key Services": dot(48,50,22,B)+dot(48,50,8,W)+path("M70 45h58l8 5-8 5h-8v9h-9v-9h-8v12h-9V55H70z",W),
"Remote Programming": box(42,18,40,66,B,14)+dot(62,38,8,W)+box(52,54,20,7,W)+box(52,67,20,7,L)+path("M94 36q10 14 0 28M106 28q18 22 0 44M118 20q26 30 0 60"),
"Vehicle Tracking": path("M20 78q30-28 60-8t56-22")+car(24,42)+path("M124 46c-20-22-14-36 0-36s20 14 0 36z",B)+dot(124,24,5,W),
"CCTV Camera Installation": path("M30 20v36M30 38h20")+path("M48 26l64 12-6 26-64-12z",W)+path("M112 42l14 3-3 15-14-3z",B)+dot(58,40,4)+path("M128 62l18 14M122 68l10 18",""),
"Electric Fencing": box(20,62,120,22,W,0)+path("M28 62V18M66 62V18M104 62V18M132 62V18")+`<g stroke="${B}">`+path("M20 28h120M20 40h120M20 52h120")+"</g>"+path("M88 12L76 38h10l-4 22 18-30H90l6-18z",L),
"Automatic Gate Systems": box(16,30,14,54,B,0)+box(130,30,14,54,B,0)+box(34,40,92,40,W,0)+path("M50 40v40M66 40v40M82 40v40M98 40v40M114 40v40M34 52h92M24 84h112")+dot(23,22,6),
"Door Intercom Systems": box(30,16,38,68,B,6)+dot(49,34,9,W)+dot(49,34,4,N)+dot(49,66,6,W)+box(86,28,54,44,W,6)+dot(113,44,8)+path("M99 66q14-22 28 0z",B)+path("M71 50h12"),
"Solar and Wind Energy": path("M22 74l16-44h58l-12 44z",B)+`<g stroke="${W}">`+path("M31 52h58M57 30L45 74M77 30L65 74")+"</g>"+path("M125 46v40M125 40V12M125 40l24 14M125 40l-24 14")+dot(125,40,5),
"Home Automation": path("M36 48l44-32 44 32v36H36z",W)+path("M28 52l52-38 52 38")+dot(80,52,11,L)+box(73,62,14,9,B,2)+path("M80 33v-5M62 42l-5-4M98 42l5-4"),
"Carport Installation": path("M18 34L132 16l10 12L24 46z",B)+path("M32 45v40M130 30v55M16 85h128")+car(46,56),
"Health Technology": box(30,16,100,58,W,6)+path("M38 46h22l7-18 12 34 9-24 6 8h28")+path("M70 74l-4 12h28l-4-12z",B),
"Genius Naturals": box(40,34,34,50,B,8)+box(47,22,20,12,N,3)+box(47,50,20,18,W,2)+path("M94 82C86 50 106 26 134 22c6 30-10 56-40 60z",L)+path("M94 82q14-30 30-48")
};
const draw=k=>`<svg viewBox="0 0 160 100" aria-hidden="true" stroke="${N}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ART[k]}</svg>`;

document.querySelectorAll("[data-s]").forEach(row => {
  row.insertAdjacentHTML("afterbegin", draw(row.dataset.s));
  const a = document.createElement("a");
  a.className = "ask";
  a.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat';
  a.setAttribute("aria-label", "Chat on WhatsApp about " + row.dataset.s);
  a.href = link(BUSINESS, `Hello, please I need enquiries on ${row.dataset.s}.`);
  row.append(a);
  document.getElementById("pick").add(new Option(row.dataset.s));
  document.getElementById("rservice").add(new Option(row.dataset.s));
});

const send = (id, number, build) => document.getElementById(id).addEventListener("submit", e => {
  e.preventDefault();
  location.href = link(number, build(Object.fromEntries(new FormData(e.target))));
});
send("review", REVIEWS, d => `REVIEW\nName: ${d.name}\nService: ${d.service}\nRating: ${d.rating}\nReview: ${d.text}`);
// contact form posts to the form service; show a thank-you when it has been sent
(() => {
  const form = document.getElementById("request");
  const frame = document.querySelector("iframe[name=sent]");
  const thanks = document.getElementById("thanks");
  let sending = false;
  form.addEventListener("submit", () => {
    sending = true;
    form.querySelector("button").disabled = true;
    form.querySelector("button").textContent = "Sending...";
  });
  frame.addEventListener("load", () => {
    if (!sending) return;
    sending = false;
    form.hidden = true;
    thanks.hidden = false;
  });
})();

// approved reviews from reviews.js
if ((window.REVIEWS || []).length) {
  const list = document.getElementById("list");
  list.textContent = "";
  window.REVIEWS.forEach(r => {
    const card = document.createElement("figure");
    card.className = "review";
    const add = (tag, text, cls) => {
      const el = document.createElement(tag);
      el.textContent = text;
      if (cls) el.className = cls;
      card.append(el);
    };
    const n = Math.min(5, Math.max(1, Number(r.rating) || 5));
    add("div", "★".repeat(n) + "☆".repeat(5 - n), "stars");
    add("blockquote", r.text);
    add("figcaption", `${r.name}, ${r.service}`);
    list.append(card);
  });
}

// mobile menu
const menu = document.querySelector(".menu");
const nav = document.getElementById("nav");
const setMenu = open => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

// contact details: add the real Facebook link and TikTok handle here
const CONTACT = {
  phones: ["+234 913 837 7341"],
  email: "contact@excellentgeniustech.com",
  facebook: "",  // e.g. "https://www.facebook.com/yourpage"
  tiktok: ""     // e.g. "@yourhandle"
};
const reachLink = (cls, icon, label, href) => {
  const a = document.createElement("a");
  if (cls) a.className = cls;
  a.href = href;
  if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  const i = document.createElement("i");
  i.className = icon;
  i.setAttribute("aria-hidden", "true");
  a.append(i, document.createTextNode(label));
  return a;
};
document.querySelectorAll("[data-reach]").forEach(box => {
  const social = box.dataset.reach === "social";
  if (!social) {
    box.append(reachLink("wa", "fa-brands fa-whatsapp", "WhatsApp", link(BUSINESS, "Hello, please I need enquiries on your services.")));
    CONTACT.phones.forEach(p => box.append(reachLink("", "fa-solid fa-phone", p, "tel:" + p.replace(/[^+\d]/g, ""))));
    box.append(reachLink("", "fa-solid fa-envelope", CONTACT.email, "mailto:" + CONTACT.email));
  }
  if (/^https:\/\//.test(CONTACT.facebook)) box.append(reachLink("", "fa-brands fa-facebook-f", "Facebook", CONTACT.facebook));
  if (CONTACT.tiktok) {
    const h = CONTACT.tiktok.replace(/^@/, "").replace(/[^\w.]/g, "");
    box.append(reachLink("", "fa-brands fa-tiktok", "TikTok", "https://www.tiktok.com/@" + h));
  }
});

// gallery appears only when it has items
if ((window.GALLERY || []).length) {
  document.getElementById("gallery").hidden = false;
  document.getElementById("navgal").hidden = false;
  const gal = document.getElementById("gal");
  window.GALLERY.forEach(g => {
    const fig = document.createElement("figure");
    let el;
    if (g.type === "video") {
      el = document.createElement("video");
      el.controls = true; el.preload = "metadata"; el.playsInline = true;
    } else {
      el = document.createElement("img");
      el.loading = "lazy"; el.alt = g.caption || "Completed project";
    }
    el.src = g.src;
    fig.append(el);
    if (g.caption) { const c = document.createElement("figcaption"); c.textContent = g.caption; fig.append(c); }
    gal.append(fig);
  });
}
