# Graphic Design Portfolio

Live site (once GitHub Pages is on): https://syrvetra.github.io/GraphicDesignPortfolio/

## How it works
- **Home (`index.html`)**: your artwork full-screen. The three rays of light from the fingertip are the menu:
  top ray → Graphic Design, middle → Sketchbooks, bottom → About Me.
  Hovering a ray shows that page's preview images inside the triangle; clicking opens the page.
  On phones the first tap previews and the second tap opens; tall screens also get a list under the art.
- **Pages**: `design.html`, `sketchbooks.html`, `about.html`.

## Editing
All text and image paths are in **`content.js`**. Put images in `/images` (see `images/README.md`).
If you swap the home artwork for a different drawing, the ray shapes in `home.js` (`RAYS`) need re-tracing.
