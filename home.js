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

  // Ray outlines in artwork pixels (top to bottom), with where each label sits.
  const RAYS = [
    { points: [APEX, [740, 0], [0, 0], [0, 574]], label: [355, 205], size: 66 },
    { points: [APEX, [0, 574], [0, 900], [320, 900]], label: [395, 560], size: 66 },
    { points: [APEX, [320, 900], [893, 900], [925, 600], [946, 300]], label: [770, 490], size: 50 },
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
  // angle of the line from the label towards the apex, so text runs along the ray
  const along = ([x, y]) => (Math.atan2(APEX[1] - y, APEX[0] - x) * 180) / Math.PI;

  document.title = S.name || "Portfolio";
  document.getElementById("site-name").textContent = S.name || "Portfolio";
  if (S.home && S.home.image) document.getElementById("art").setAttribute("href", S.home.image);
  if (S.home && S.home.alt) document.getElementById("art").setAttribute("aria-label", S.home.alt);

  const defs = document.getElementById("clips");
  const layer = document.getElementById("rays");
  const list = document.getElementById("home-list");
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
      preview.append(img);
      return img;
    });

    const deg = along(ray.label);
    const label = el("g", { class: "ray-label", transform: `translate(${ray.label[0]} ${ray.label[1]}) rotate(${deg})`, "aria-hidden": "true" });
    label.append(
      el("text", { class: "ray-title", "font-size": ray.size, "text-anchor": "middle" }, sec.title),
      el("text", { class: "ray-blurb", y: ray.size * 0.62, "text-anchor": "middle" }, sec.blurb || ""),
      el("text", { class: "ray-open", y: ray.size * 0.62 + 34, "text-anchor": "middle" }, "Open →"));

    const hit = el("polygon", { class: "ray-hit", points: pts(ray.points) });
    a.append(preview, hit, label);
    layer.append(a);
    rays.push({ a, imgs, timer: null });

    // the same links as a plain list, shown on tall phone screens
    const item = document.createElement("a");
    item.href = sec.page;
    item.className = `home-item home-item-${sec.id}`;
    item.innerHTML = `<b></b><span></span>`;
    item.querySelector("b").textContent = sec.title;
    item.querySelector("span").textContent = sec.blurb || "";
    list.append(item);
  });

  // ── preview on hover / focus ─────────────────────────
  let active = null;
  function activate(i) {
    if (active === i) return;
    deactivate();
    active = i;
    const r = rays[i];
    r.a.classList.add("is-active");
    if (r.imgs.length > 1 && !reduced) {
      let k = 0;
      r.timer = setInterval(() => {
        r.imgs[k].classList.remove("on");
        k = (k + 1) % r.imgs.length;
        r.imgs[k].classList.add("on");
      }, 1400);
    }
  }
  function deactivate() {
    if (active == null) return;
    const r = rays[active];
    r.a.classList.remove("is-active");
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
  // artwork is shown, with the section list underneath.
  const stage = document.getElementById("stage");
  const tall = matchMedia("(max-aspect-ratio: 1/1)");
  const fit = () => stage.setAttribute("preserveAspectRatio", tall.matches ? "xMidYMid meet" : "xMidYMin slice");
  tall.addEventListener("change", fit);
  fit();

  // load preview images early so hovering feels instant
  sections.forEach((s) => (s.preview || []).forEach((src) => { const i = new Image(); i.src = src; }));
})();
