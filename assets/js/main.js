/* ---------------------------------------------------------------
   Hangs the gallery wall from window.ARTWORKS and wires up the
   lightbox. No build step, no dependencies.

   Loaded on every page. The home page has the artwork gallery; the
   project pages have photo grids (ul.photos) that open the same
   lightbox. Each half does nothing when its markup isn't present.
   --------------------------------------------------------------- */

(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- discourage saving images ---------- */

  // No right-click menu and no dragging the file out. The CSS makes every
  // image click-through, so the browser never finds an image under the
  // pointer; this also covers the frames, the lightbox, and any image if the
  // stylesheet fails to load. The CSS adds the rest: no long-press "Save
  // Image" on phones, and no images when printing or saving as PDF. This
  // only removes the easy routes - a screenshot or the browser's developer
  // tools still get the picture.
  function guard(e) {
    var t = e.target;
    if (t.tagName === "IMG" ||
        (t.closest && t.closest(".grid, .photos, .project-thumb, .lightbox"))) {
      e.preventDefault();
    }
  }
  document.addEventListener("contextmenu", guard);
  document.addEventListener("dragstart", guard);

  // Copying a selection that includes pictures (say, after Select All)
  // copies its words only.
  document.addEventListener("copy", function (e) {
    var sel = window.getSelection();
    if (!sel || !sel.rangeCount || !e.clipboardData) return;
    for (var i = 0; i < sel.rangeCount; i++) {
      if (sel.getRangeAt(i).cloneContents().querySelector("img")) {
        e.clipboardData.setData("text/plain", sel.toString());
        e.preventDefault();
        return;
      }
    }
  });

  // Ctrl+S / Cmd+S would save the whole page, pictures and all.
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === "s" || e.key === "S")) e.preventDefault();
  });

  /* ---------- lightbox ---------- */

  // One viewer for both the artworks and the project photos. It shows a
  // list of items - { src, srcset, alt, title, meta } - and steps through
  // them. Its markup is built on first use.

  var lb, lbImg, lbCaption, lbClose;
  var items = [];
  var index = 0;
  var lastFocused = null;

  function setUpLightbox(noun) {
    if (lb) return;   // already built
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", noun.charAt(0).toUpperCase() + noun.slice(1) + " viewer");
    lb.hidden = true;
    lb.innerHTML =
      '<button class="lb-btn lb-close" aria-label="Close">&times;</button>' +
      '<button class="lb-btn lb-prev" aria-label="Previous ' + noun + '">&#8249;</button>' +
      '<button class="lb-btn lb-next" aria-label="Next ' + noun + '">&#8250;</button>' +
      '<figure class="lb-figure"><img src="" alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(lb);

    lbImg     = lb.querySelector("img");
    lbCaption = lb.querySelector("figcaption");
    lbClose   = lb.querySelector(".lb-close");

    lbClose.addEventListener("click", closeLightbox);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });

    // Clicking the backdrop (but not the image or buttons) closes.
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape")     closeLightbox();
      if (e.key === "ArrowLeft")  show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  function show(i) {
    index = (i + items.length) % items.length;   // wrap both ways
    var item = items[index];

    lbImg.src = item.src;
    if (item.srcset) {
      lbImg.srcset = item.srcset;
      lbImg.sizes = "(max-width: 700px) 96vw, 80vw";
    } else {
      lbImg.removeAttribute("srcset");
    }
    lbImg.alt = item.alt;

    lbCaption.textContent = "";
    if (item.title) {
      var strong = document.createElement("strong");
      strong.textContent = item.title;
      lbCaption.appendChild(strong);
    }
    if (item.meta) lbCaption.appendChild(document.createTextNode(item.meta));
  }

  function openLightbox(list, i) {
    items = list;
    lastFocused = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lbClose.focus();
  }

  function closeLightbox() {
    lb.hidden = true;
    lbImg.removeAttribute("srcset");
    lbImg.src = "";
    document.body.classList.remove("lb-open");
    if (lastFocused) lastFocused.focus();
  }

  // Wrap an element in a button that opens the lightbox at item i. Buttons
  // open by click or keyboard.
  function opener(className, list, i) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = className;
    btn.addEventListener("click", function () { openLightbox(list, i); });
    return btn;
  }

  /* ---------- photo grids (project pages) ---------- */

  var photoGrids = document.querySelectorAll(".photos");
  if (photoGrids.length) setUpLightbox("photo");

  Array.prototype.forEach.call(photoGrids, function (gridEl) {
    var imgs = Array.prototype.slice.call(gridEl.querySelectorAll("img"));
    var list = imgs.map(function (img) {
      // data-credit="Name" shows "Photo: Name"; data-caption shows its text as is.
      var credit = img.getAttribute("data-credit");
      return {
        src:    img.getAttribute("src"),
        srcset: img.getAttribute("srcset"),
        alt:    img.alt,
        meta:   img.getAttribute("data-caption") || (credit ? "Photo: " + credit : "")
      };
    });

    // The button's accessible name comes from the image's alt text.
    imgs.forEach(function (img, i) {
      var btn = opener("photo-open", list, i);
      img.parentNode.insertBefore(btn, img);
      btn.appendChild(img);
    });
  });

  /* ---------- artwork gallery wall (home page) ---------- */

  var grid = document.getElementById("grid");
  if (!grid || !window.ARTWORKS) return;   // not the gallery page

  setUpLightbox("artwork");

  var works = window.ARTWORKS;

  // The lightbox always shows the full 1600px file, so no srcset here.
  // Years are kept in artworks.js but hidden for now. To show them again,
  // put work.year back at the start of the meta list.
  var lightboxItems = works.map(function (work) {
    return {
      src:   work.src,
      alt:   work.alt || work.title,
      title: work.title || "Untitled",
      meta:  [work.medium, work.size].filter(Boolean).join(" · ")
    };
  });

  // Each piece is a framed image only; its title and details appear in the
  // lightbox. width, nudge and newRow in artworks.js shape the wall; the
  // stylesheet turns it into two-up on phones.
  works.forEach(function (work, i) {
    if (work.newRow && i > 0) {
      var brk = document.createElement("span");
      brk.className = "row-break";
      brk.setAttribute("aria-hidden", "true");
      grid.appendChild(brk);
    }

    var card = opener("card", lightboxItems, i);
    card.setAttribute("aria-label", "View " + (work.title || "artwork") + " larger");

    // An explicit width, so Safari's centring of button contents can't
    // shrink the card to nothing (see .card in styles.css).
    card.style.width = (work.width || 180) + "px";
    if (work.nudge) card.style.transform = "translateY(" + work.nudge + "px)";

    // Each artwork ships in two sizes, "name.jpg" and "name-800.jpg", so
    // phones don't download the full-size file.
    var img = document.createElement("img");
    img.src = work.src;
    img.srcset = work.src.replace(/\.jpg$/i, "-800.jpg") + " 800w, " + work.src + " 1600w";
    img.sizes = "(max-width: 700px) 44vw, 240px";
    img.alt = lightboxItems[i].alt;
    img.loading = "lazy";
    img.decoding = "async";

    var frame = document.createElement("span");
    frame.className = "card-frame";
    frame.appendChild(img);
    card.appendChild(frame);
    grid.appendChild(card);
  });

  // Arriving at index.html#contact (say from a saved link), the browser jumps to the
  // anchor before this script has built the gallery - which then pushes the
  // target hundreds of pixels further down. Re-aim once the cards are in.
  var target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) {
    // Instant, not smooth: a smooth scroll gets cancelled as lazy images
    // settle. Run it again on load, once everything has its final size.
    var jump = function () { target.scrollIntoView({ behavior: "auto" }); };
    requestAnimationFrame(jump);
    window.addEventListener("load", jump);
  }
})();
