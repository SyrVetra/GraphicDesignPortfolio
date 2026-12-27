/* Home page: the three rays of light in the artwork are the menu.

   Each ray is a clickable shape traced from the black lines in
   images/home.jpg (1440 × 900). Hovering one shows that section's
   preview images inside the triangle, clipped to its exact shape.
   On touch screens the first tap shows the preview, the second opens it.

   If you replace the artwork with a different drawing, the shapes in
   RAYS below need to be traced again. */
(() => {
  "use strict";

  const S = window.SITE || {};
  const NS = "http://www.w3.org/2000/svg";

  // The point behind the glowing fingertip where all three rays meet.
  const APEX = [978, 71];

  // Ray outlines in artwork pixels (top to bottom).
  const RAYS = [
    { points: [APEX, [740, 0], [0, 0], [0, 574]] },
    { points: [APEX, [0, 574], [0, 900], [320, 900]] },
    { points: [APEX, [320, 900], [893, 900], [925, 600], [946, 300]] },
  ];

  const sections = (S.sections || []).slice(0, RAYS.length);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const el = (tag, attrs = {}, text) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (text != null) n.textContent = text;
    return n;
  };
  const pts = (list) => list.map((p) => p.join(",")).join(" ");

  document.title = S.name || "Portfolio";
  document.getElementById("site-name").textContent = S.name || "Portfolio";
  if (S.home && S.home.image) document.getElementById("art").setAttribute("href", S.home.image);
  if (S.home && S.home.alt) document.getElementById("art").setAttribute("aria-label", S.home.alt);

  const defs = document.getElementById("clips");
  const layer = document.getElementById("rays");  // previews, inside the shaking picture
  const hits = document.getElementById("hits");    // links, in the still layer on top
  const rays = [];

  sections.forEach((sec, i) => {
    const ray = RAYS[i];
    const clipId = `ray-clip-${i}`;
    const clip = el("clipPath", { id: clipId });
    clip.append(el("polygon", { points: pts(ray.points) }));
    defs.append(clip);

    // bounding box of the ray, for sizing preview images to fill it
    const xs = ray.points.map((p) => p[0]), ys = ray.points.map((p) => p[1]);
    const box = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };

    const a = el("a", { href: sec.page, class: `ray ray-${sec.id}`, "data-i": i, "aria-label": `${sec.title}: ${sec.blurb || ""}` });

    const preview = el("g", { class: "ray-preview", "clip-path": `url(#${clipId})`, "aria-hidden": "true" });
    const imgs = (sec.preview || []).map((src, k) => {
      const img = el("image", { href: src, x: box.x, y: box.y, width: box.w, height: box.h, preserveAspectRatio: "xMidYMid slice", class: k ? "" : "on" });
      // only show it once it has loaded, so a missing file shows nothing
      img.addEventListener("load", () => img.classList.add("ready"));
      preview.append(img);
      return img;
    });

    const hit = el("polygon", { class: "ray-hit", points: pts(ray.points) });
    a.append(hit);
    layer.append(preview);
    hits.append(a);
    rays.push({ a, preview, imgs, timer: null });

  });

  // ── preview on hover / focus ─────────────────────────
  let active = null;
  const shaken = new Set(); // rays that have already shaken the screen
  function activate(i) {
    if (active === i) return;
    deactivate();
    active = i;
    const r = rays[i];
    r.a.classList.add("is-active");
    r.preview.classList.add("is-active");
    // each ray shakes the screen only the first time it's entered
    if (!shaken.has(i)) { shaken.add(i); shake(); }
    if (r.imgs.length > 1 && !reduced) {
      let k = 0;
      r.timer = setInterval(() => {
        r.imgs[k].classList.remove("on");
        k = (k + 1) % r.imgs.length;
        r.imgs[k].classList.add("on");
      }, 1400);
    }
  }
  // restart the screen shake (see .is-shaking in styles.css)
  function shake() {
    const st = document.getElementById("stage");
    st.classList.remove("is-shaking");
    void st.getBoundingClientRect(); // lets the animation start again
    st.classList.add("is-shaking");
  }
  document.getElementById("stage").addEventListener("animationend", (e) => e.currentTarget.classList.remove("is-shaking"));
  function deactivate() {
    if (active == null) return;
    const r = rays[active];
    r.a.classList.remove("is-active");
    r.preview.classList.remove("is-active");
    clearInterval(r.timer);
    r.imgs.forEach((img, k) => img.classList.toggle("on", k === 0));
    active = null;
  }

  rays.forEach((r, i) => {
    r.a.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") activate(i); });
    r.a.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") deactivate(); });
    r.a.addEventListener("focus", () => activate(i));
    r.a.addEventListener("blur", deactivate);
    // touch: first tap previews, second tap opens
    // (remember the state at touch-down: the tap also focuses the link)
    let touched = false, wasActive = false;
    r.a.addEventListener("pointerdown", (e) => { touched = e.pointerType === "touch"; wasActive = active === i; });
    r.a.addEventListener("click", (e) => {
      if (touched && !wasActive) {
        e.preventDefault();
        activate(i);
      }
    });
  });
  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" && !e.target.closest(".ray")) deactivate();
  });

  // ── fit the artwork to the screen ────────────────────
  // Wide screens: the art fills the screen. Tall phone screens: the whole
  // artwork is shown.
  const tall = matchMedia("(max-aspect-ratio: 1/1)");
  const fit = () => ["stage", "hits"].forEach((id) =>
    document.getElementById(id).setAttribute("preserveAspectRatio", tall.matches ? "xMidYMid meet" : "xMidYMin slice"));
  tall.addEventListener("change", fit);
  fit();

  // load preview images early so hovering feels instant
  sections.forEach((s) => (s.preview || []).forEach((src) => { const i = new Image(); i.src = src; }));
})();
