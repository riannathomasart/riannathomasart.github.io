/* ---------------------------------------------------------------
   The gallery content lives here - this is the only file that
   needs editing to add, remove or reorder work.

   The home page hangs the works like a gallery wall: oak frames of
   different sizes in a rounded cluster. Order in this file is the order
   on the wall, read left to right, row by row (rows of 2, 3, 5, 3, 2).

   Each entry:
     src      (required) path to the image, relative to the site root
     title    (required) shown in the enlarged view
     year     optional - kept but hidden for now (see main.js)
     medium   optional - e.g. "Watercolour on paper", shown when enlarged
     size     optional - e.g. "60 × 80 cm", shown when enlarged
     category optional - not used on the page at the moment
     alt      optional - described for screen readers; falls back to title
     width    optional - frame width on the wall in pixels, about 160 to
              230; defaults to 180
     nudge    optional - pixels to hang the piece lower (positive) or
              higher (negative), so the rows curve; defaults to 0
     newRow   optional - true starts a new row of the wall with this piece

   On phones the wall becomes two pieces per row, in the same order.

   NOTE: titles, media and years below were checked by Rianna in
   November 2026. Sizes still need adding - they can't be read off a scan.
   Watch Me Bloom, Evanesce, Not Safe, Duplicitous and Axolotl came from
   the "gallery images" folder; Rianna named them and gave their media in
   November 2026.
   --------------------------------------------------------------- */

window.ARTWORKS = [
  {
    src: "images/luna-moth.jpg",
    title: "Luna Moth",
    medium: "Watercolour on paper",
    category: "Paintings",
    alt: "A pale green luna moth with long tails and dusty pink leading edges, wings spread against white paper.",
    width: 165,
    nudge: 14
  },
  {
    src: "images/bee-linocut.jpg",
    title: "Bee",
    medium: "Linocut",
    category: "Prints",
    alt: "A bold black and white linocut of a bumblebee seen from above, its wings outstretched, surrounded by carved rays radiating outwards.",
    width: 165,
    nudge: 12
  },
  {
    src: "images/figure-study.jpg",
    title: "Figure Study",
    year: 2021,
    medium: "Charcoal and crayon on paper",
    category: "Drawings",
    alt: "A loose charcoal drawing of a standing figure, with red crayon scored down the throat and chest.",
    width: 175,
    nudge: 16,
    newRow: true
  },
  {
    src: "images/many-faces.jpg",
    title: "Untitled",
    year: 2018,
    medium: "Watercolour and ink on paper",
    category: "Paintings",
    alt: "Twelve small bald faces floating on a pale yellow ground, each washed in different warm colours - pinks, oranges, greens - with soft, open expressions.",
    width: 200,
    nudge: 0
  },
  {
    src: "images/gold-tears.jpg",
    title: "Not Safe",
    medium: "Watercolour, colour pencil, ink and metallic acrylic on paper",
    year: 2019,
    category: "Drawings",
    alt: "A round bald face sketched in green, yellow and blue pencil with gold tears running from both eyes, the words 'You know we aren't safe here? We never were' curving around the head.",
    width: 185,
    nudge: 14
  },
  {
    src: "images/line-drawing.jpg",
    title: "Continuous Line",
    year: 2020,
    medium: "Ink on paper",
    category: "Drawings",
    alt: "A face and trailing leaves drawn in a single unbroken ink line on white paper.",
    width: 160,
    nudge: 4,
    newRow: true
  },
  {
    src: "images/she-keeps-me-warm.jpg",
    title: "She Keeps Me Warm",
    year: 2019,
    medium: "Watercolour and colour pencil on paper",
    category: "Paintings",
    alt: "Two figures in warm reds, oranges and yellows holding each other closely, one resting against the other's shoulder.",
    width: 185,
    nudge: 0
  },
  {
    src: "images/strawberries.jpg",
    title: "Strawberries",
    year: 2020,
    medium: "Mixed media",
    category: "Paintings",
    alt: "A serene face with closed eyes painted in yellow, green and red, framed above and below by a wreath of strawberry plants.",
    width: 230,
    nudge: 0
  },
  {
    src: "images/vines.jpg",
    title: "Vines",
    year: 2019,
    medium: "Watercolour and gouache on paper",
    category: "Paintings",
    alt: "A face in warm oranges and pinks, half hidden behind large green heart-shaped leaves on trailing vines.",
    width: 185,
    nudge: 0
  },
  {
    src: "images/face-watercolour.jpg",
    title: "Pink",
    year: 2020,
    medium: "Watercolour on paper",
    category: "Paintings",
    alt: "A face washed in soft pink with violet brows and closed eyes, green shadows at the cheeks, the paint running in drips below the chin.",
    width: 160,
    nudge: 4
  },
  {
    src: "images/drips.jpg",
    title: "Evanesce",
    medium: "Watercolour on paper",
    category: "Paintings",
    alt: "An abstract wash of pink, violet and ochre, the colours bleeding into each other and running down the paper in long drips.",
    width: 185,
    nudge: -14,
    newRow: true
  },
  {
    src: "images/eyes-and-flowers.jpg",
    title: "Watch Me Bloom",
    medium: "Watercolour, colour pencil and ink on paper",
    category: "Paintings",
    alt: "Two blue eyes on white paper with bright flowers - orange, red, yellow, a blue pansy, a pink tulip and purple lavender - growing up from the lids, and green vines trailing down from the lashes like tears.",
    width: 200,
    nudge: 0
  },
  {
    src: "images/orange-bands.jpg",
    title: "Duplicitous",
    medium: "Watercolour, colour pencil and ink on paper",
    category: "Paintings",
    alt: "A face with green eyes and smudged blue and violet shadows, framed above and below by curved orange bands, thin red lines running down across it.",
    width: 180,
    nudge: -16
  },
  {
    src: "images/axolotl.jpg",
    title: "Axolotl",
    medium: "Watercolour, colour pencil and ink on paper",
    category: "Paintings",
    alt: "An axolotl seen from above, its yellow-orange body speckled with black and its feathery gills red, on a green ground dappled with the shadows of leaves.",
    width: 175,
    nudge: -12,
    newRow: true
  },
  {
    src: "images/hands-over-face.jpg",
    title: "Untitled",
    year: 2019,
    medium: "Watercolour and gouache on paper",
    category: "Paintings",
    alt: "A pink and blue face against a near-black ground, two long hands covering the cheeks, with red paint running down between the fingers like tears.",
    width: 175,
    nudge: -14
  }
];
