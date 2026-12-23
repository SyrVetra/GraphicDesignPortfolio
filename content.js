/*
  ─────────────────────────────────────────────────────────────
  CONTENT FILE: all your text and image paths live here.
  ─────────────────────────────────────────────────────────────
  • Put your images in the /images folder and point to them here,
    e.g. "images/poster-01.jpg". Lowercase names, no spaces.
  • Any image slot that is empty, or points at a file that isn't
    there yet, shows a dashed box naming the file it expects.
  • Everything below is EXAMPLE text. Replace it with your own.
  • Separate paragraphs with a blank line.
*/

window.SITE = {
  name: "Your Name",

  // The home page: your artwork. The three rays are the menu.
  home: {
    image: "images/home.jpg",
    alt: "Illustration of a figure pointing up; three rays of light fan out from the fingertip.",
  },

  // The three rays, top to bottom. Hovering a ray shows its preview
  // image inside the triangle (cut to the triangle's shape; the middle
  // of the image stays in view). Add more paths to cycle through several.
  // Titles are not shown on the art; they're used for page names and
  // screen readers.
  sections: [
    {
      id: "design",
      page: "design.html",
      title: "Graphic Design",
      blurb: "Posters, identities and album art",
      preview: ["images/preview-design.jpg"],
    },
    {
      id: "sketchbooks",
      page: "sketchbooks.html",
      title: "Sketchbooks",
      blurb: "Pages from the books I draw in",
      preview: ["images/preview-sketchbooks.jpg"],
    },
    {
      id: "about",
      page: "about.html",
      title: "About Me",
      blurb: "Who I am and how to reach me",
      preview: ["images/preview-about.jpg"],
    },
  ],

  // ── GRAPHIC DESIGN page ─────────────────────────────────────
  design: {
    intro: `A short introduction to your design work: what you make and who you make it for.`,
    projects: [
      {
        title: "Project Title One",
        year: "2026",
        client: "Client or Artist",
        role: "Identity, poster series",
        description: `What the brief was, the idea you landed on, and how you made it.

Add as many paragraphs as you need.`,
        images: [
          { src: "images/design-01-a.jpg", caption: "Main image" },
          { src: "images/design-01-b.jpg", caption: "Detail" },
          { src: "images/design-01-c.jpg", caption: "In use" },
        ],
      },
      {
        title: "Project Title Two",
        year: "2025",
        client: "Client or Artist",
        role: "Album artwork",
        description: `Notes on the project.`,
        images: [{ src: "images/design-02-a.jpg" }],
      },
    ],
  },

  // ── SKETCHBOOKS page ────────────────────────────────────────
  // Each sketchbook shows its pages in a row you can scroll through.
  sketchbooks: {
    intro: `A short note about your sketchbooks: what you draw, where, and why.`,
    books: [
      {
        title: "Sketchbook One",
        years: "2025 – 2026",
        note: `A line or two about this book.`,
        pages: ["images/sketchbook-1-01.jpg", "images/sketchbook-1-02.jpg", "images/sketchbook-1-03.jpg", "images/sketchbook-1-04.jpg"],
      },
      {
        title: "Sketchbook Two",
        years: "2024",
        note: `A line or two about this book.`,
        pages: ["images/sketchbook-2-01.jpg", "images/sketchbook-2-02.jpg", "images/sketchbook-2-03.jpg"],
      },
    ],
  },

  // ── ABOUT ME page ───────────────────────────────────────────
  about: {
    photo: "images/portrait.jpg",
    bio: `Write about yourself here: where you're from, how you got into art and design, and what you love making.

A second paragraph about how you work, and what you'd like to do next.`,
    contact: {
      email: "hello@yourname.com",
      location: "City, Country",
      links: [
        { label: "Instagram", url: "https://instagram.com/yourhandle" },
      ],
    },
  },
};
