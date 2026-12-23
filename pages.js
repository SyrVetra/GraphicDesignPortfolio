/* Section pages: Graphic Design, Sketchbooks, About Me.
   Each page reads its content from content.js (window.SITE). */
(() => {
  "use strict";

  const S = window.SITE || {};
  const id = document.body.dataset.page;
  const $ = (x) => document.getElementById(x);

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const paras = (t) =>
    String(t || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("");
  const asImg = (x) => (typeof x === "string" ? { src: x } : x || {});

  // An image, or a dashed placeholder naming the file it expects.
  // Images join the page's lightbox in the order they appear.
  const gallery = [];
  function slot(img, hint, cls = "") {
    img = asImg(img);
    const k = gallery.length;
    if (img.src) gallery.push(img);
    return `<figure class="slot ${cls}${img.src ? "" : " is-empty"}"${img.src ? ` data-zoom="${k}"` : ""}>
      ${img.src ? `<img src="${esc(img.src)}" alt="${esc(img.caption || "")}" loading="lazy" onerror="this.parentNode.classList.add('is-empty')">` : ""}
      <div class="slot-empty"><span>${esc(hint)}</span><code>${esc(img.src || "add a path in content.js")}</code></div>
    </figure>`;
  }

  // header
  const sec = (S.sections || []).find((s) => s.id === id) || { title: "" };
  $("site-name").textContent = S.name || "Home";
  document.title = [sec.title, S.name].filter(Boolean).join(" · ");
  $("page-nav").innerHTML = (S.sections || [])
    .map((s) => `<a href="${esc(s.page)}" class="nav-${esc(s.id)}"${s.id === id ? ' aria-current="page"' : ""}>${esc(s.title)}</a>`)
    .join("");

  const pageHead = (intro) => `<header class="page-intro">
      <h1 class="page-title">${esc(sec.title)}</h1>
      ${intro ? `<div class="lede">${paras(intro)}</div>` : ""}
    </header>`;

  const render = {
    design() {
      const D = S.design || {};
      return pageHead(D.intro) + `<div class="projects">${(D.projects || [])
        .map((p, n) => {
          const imgs = (p.images || []).map(asImg);
          const meta = [p.year, p.client, p.role].filter(Boolean).map(esc).join(" · ");
          return `<article class="project">
            <header class="project-head">
              <span class="project-num">${String(n + 1).padStart(2, "0")}</span>
              <h2 class="project-title">${esc(p.title)}</h2>
              ${meta ? `<p class="meta">${meta}</p>` : ""}
            </header>
            <div class="project-images${imgs.length > 1 ? " is-multi" : ""}">
              ${(imgs.length ? imgs : [{}]).map((im, k) => slot(im, k ? "Project image" : "Main image", k ? "" : "is-lead")).join("")}
            </div>
            ${p.description ? `<div class="prose">${paras(p.description)}</div>` : ""}
          </article>`;
        })
        .join("")}</div>`;
    },

    sketchbooks() {
      const B = S.sketchbooks || {};
      return pageHead(B.intro) + `<div class="books">${(B.books || [])
        .map((b) => `<section class="book">
            <header class="book-head">
              <h2 class="book-title">${esc(b.title)}</h2>
              ${b.years ? `<p class="meta">${esc(b.years)}</p>` : ""}
              ${b.note ? `<div class="prose">${paras(b.note)}</div>` : ""}
            </header>
            <div class="book-pages" tabindex="0" aria-label="${esc(b.title)} pages, scroll sideways">
              ${(b.pages || []).map((pg, k) => slot(pg, `Page ${k + 1}`, "book-page")).join("")}
            </div>
          </section>`)
        .join("")}</div>`;
    },

    about() {
      const A = S.about || {};
      const c = A.contact || {};
      return `<div class="about">
          ${slot(A.photo, "Your photo · portrait shape", "about-photo")}
          <div class="about-text">
            <h1 class="page-title">${esc(sec.title)}</h1>
            <div class="prose about-bio">${paras(A.bio)}</div>
            <div class="contact">
              ${c.email ? `<p class="contact-email"><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>` : ""}
              ${c.location ? `<p class="meta">${esc(c.location)}</p>` : ""}
              ${(c.links || []).length ? `<ul class="links">${c.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a></li>`).join("")}</ul>` : ""}
            </div>
          </div>
        </div>`;
    },
  };

  $("page").innerHTML = render[id] ? render[id]() : "";

  // ── lightbox ─────────────────────────────────────────
  const lb = $("lightbox");
  let at = 0, opener = null;
  function show(k) {
    at = (k + gallery.length) % gallery.length;
    $("lb-img").src = gallery[at].src;
    $("lb-img").alt = gallery[at].caption || "";
    $("lb-cap").textContent = gallery[at].caption || "";
    $("lb-prev").hidden = $("lb-next").hidden = gallery.length < 2;
  }
  function open(k, from) { opener = from; show(k); lb.hidden = false; $("lb-close").focus(); }
  function close() { lb.hidden = true; opener && opener.focus && opener.focus(); }
  $("page").addEventListener("click", (e) => {
    const f = e.target.closest("[data-zoom]");
    if (f && !f.classList.contains("is-empty")) open(+f.dataset.zoom, f);
  });
  $("lb-close").onclick = close;
  $("lb-prev").onclick = () => show(at - 1);
  $("lb-next").onclick = () => show(at + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(at - 1);
    else if (e.key === "ArrowRight") show(at + 1);
  });
})();
