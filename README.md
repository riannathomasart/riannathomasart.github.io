# riannathomasart.github.io

Portfolio site for Rianna Thomas. Plain HTML/CSS/JS with no dependencies.
GitHub Pages builds it with Jekyll when you push, which is only used to share
the page frame (head, header, footer) across the pages.

## Layout

```
_layouts/default.html  the frame every page shares: head, header, footer, scripts
_includes/header.html  the header and nav
_includes/contact.html the Contact section, shown at the bottom of every page
_includes/footer.html  the footer
_config.yml            Jekyll settings
index.html             home - hero, gallery wall, contact
about.html             about page
cv.html                cv page
projects.html          projects index (the "Projects" nav item)
artxv.html             ARTXV project page
explainer-hacks.html   Explainer Hacks project page
actually-autistic.html Actually Autistic exhibition page
assets/css/styles.css  all styling (design tokens live at the top)
assets/js/artworks.js  the gallery contents and wall layout  <- edit this to add work
assets/js/main.js      builds the gallery wall and the lightbox
images/                artworks (two sizes each), project photos, the oak
                       frame (frame-oak.webp) and the social icons (icons.svg)
tools/watermark.swift  stamps the copyright mark on artwork images
tools/preview.sh       local preview
```

Each page starts with a few settings between `---` lines (its title,
description and which nav item to highlight; the layout's opening comment
lists them all), followed by that page's own content. To change the nav or
footer or the Contact section, edit the file in `_includes/` once. The social icons live once in
`images/icons.svg`.

To add a page, copy a short one such as `projects.html`, change its settings
and content, and link to it.

## Adding a piece of work

1. Make the two sizes and watermark them (below), into `images/`.
2. Add an entry to `assets/js/artworks.js`:

```js
{
  src: "images/harbour-at-dusk.jpg",
  title: "Harbour at Dusk",
  year: 2025,
  medium: "Oil on canvas",
  size: "60 × 80 cm",
  alt: "A harbour under a low orange sky, boats in silhouette.",
  width: 180,
  nudge: 0
}
```

Only `src` and `title` are required; the comment at the top of `artworks.js`
lists every field. Order in the file is the order on the wall, left to right,
row by row. The rows are 2, 3, 5, 3, 2 to make a rounded shape, so a new piece
usually means adjusting a row with `newRow`, `width` and `nudge`. Titles and
media appear only in the enlarged view. On phones the wall becomes two pieces
per row.

## The two sizes and the watermark

Every artwork needs `name.jpg` (1600px long edge) and `name-800.jpg`.
`main.js` builds the `srcset` from that naming, so a missing -800 file means
phones download the full-size image. From the images folder:

```bash
sips -Z 800 -s format jpeg -s formatOptions 62 name.jpg --out name-800.jpg
```

Then watermark both copies. Keep clean copies outside the repo (the existing
ones are in `~/Documents/art/website clean copies`) and always mark from
those, so the marks never stack:

```bash
cp images/name.jpg images/name-800.jpg ~/Documents/art/"website clean copies"/
for f in name name-800; do
  swift tools/watermark.swift ~/Documents/art/"website clean copies"/$f.jpg images/$f.jpg
done
```

Photos by other people, such as the exhibition shots, are not marked.

## Project thumbnails

Each project on `projects.html` has a small oak-framed photo, a cut-down copy
named `images/thumb-<page>.jpg` (about 400 to 600px; ARTXV's is its logo).
To make one:

```bash
sips --resampleWidth 400 -s format jpeg -s formatOptions 70 images/photo.jpg --out images/thumb-artxv.jpg
```

## Previewing locally

```bash
tools/preview.sh
```

Then open <http://127.0.0.1:8000>. It rebuilds whenever a file is saved;
refresh to see the change, and stop it with Ctrl+C. The built site goes in
`_site/`, which git ignores. The script's opening comment says how to install
Ruby and Jekyll on a new Mac. A plain `python3 -m http.server` no longer
works, because the pages need building first.

The stylesheet and scripts are linked with the build time as a `?v=` number,
so every push makes returning visitors fetch fresh copies. There is nothing
to bump by hand.

## Look

- Colours, fonts and spacing are CSS custom properties at the top of
  `styles.css`: a warm off-white background, walnut and ember text, moss green
  for the home subtitle.
- Page titles and the wordmark use Amarante (`--font-title`), headings
  Fraunces (`--font-display`) and body text Lora (`--font-body`), all from
  Google Fonts.
- The home page frames are `images/frame-oak.webp`, a photo of a real frame
  from Pixabay (free to use, no credit needed), stretched around each artwork
  with CSS `border-image`. Project photos, videos and the Projects page
  thumbnails use the same frame (add `class="square"` to a thumbnail for a
  square image).

## Image protection

Every image blocks right-click saving, dragging out, long-press saving on
phones, copying with a text selection, Ctrl/Cmd+S and printing (the rules
are under "discourage saving images" in `styles.css` and `main.js`). To do
this, every `img` has `pointer-events: none`, so clicks pass straight
through it: an image that should do something when clicked must sit inside
a link or button, as the gallery, photo grids and project thumbnails do.
None of this stops a screenshot.

The About page photo is deliberately small (520px file, shown at 240px)
and does not enlarge.
