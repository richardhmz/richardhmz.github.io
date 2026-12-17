(function () {
  "use strict";
  var S = window.SITE;

  // Small DOM helper: el("a", { href: "..." }, "text" | node | [nodes])
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    [].concat(children || []).forEach(function (c) {
      if (c == null || c === "") return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  function $(id) { return document.getElementById(id); }
  // Light formatting inside text: "[words](https://address)" becomes a link and
  // "**words**" becomes bold. Returns a list of nodes.
  function rich(text) {
    var out = [], re = /\[([^\]]+)\]\((https?:[^)\s]+)\)|\*\*([^*]+)\*\*/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) out.push(text.slice(last, m.index));
      if (m[3]) out.push(el("strong", {}, m[3]));
      else out.push(el("a", { href: m[2], target: "_blank", rel: "noopener" }, m[1]));
      last = re.lastIndex;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }

  function link(l, cls) {
    var external = /^https?:/.test(l.url);
    var attrs = { href: l.url, class: cls || "" };
    if (external) { attrs.target = "_blank"; attrs.rel = "noopener"; }
    return el("a", attrs, l.label);
  }

  // ---- Simple text bindings ----
  document.title = S.name;
  document.querySelectorAll("[data-bind]").forEach(function (n) {
    n.textContent = S[n.dataset.bind] || "";
  });
  $("year").textContent = new Date().getFullYear();

  // ---- Profile column ----
  var portrait = $("portrait");
  var initials = S.name.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2);
  portrait.textContent = initials;
  if (S.photo) {
    var img = new Image();
    img.alt = "Portrait of " + S.name;
    img.onload = function () { portrait.textContent = ""; portrait.appendChild(img); };
    img.src = S.photo; // if the file is missing, the initials stay
  }

  var STROKE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var FILL = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">';
  var ICONS = {
    location: STROKE + '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    email: STROKE + '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    phone: STROKE + '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    linkedin: FILL + '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    scholar: FILL + '<path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/></svg>',
    user: STROKE + '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    bell: STROKE + '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    layers: STROKE + '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    book: STROKE + '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    briefcase: STROKE + '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    file: STROKE + '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    sun: STROKE + '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    moon: STROKE + '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    download: STROKE + '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    navigation: STROKE + '<polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>',
    copy: STROKE + '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    arrow: STROKE + '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    github: FILL + '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  };
  function icon(name) {
    var span = el("span", { class: "icon" });
    span.innerHTML = ICONS[name]; // fixed markup defined above, never user text
    return span;
  }

  var c = S.contact || {};
  function contactRow(iconName, label, value, href) {
    var val = href ? el("a", { class: "c-value", href: href }, value) : el("span", { class: "c-value" }, value);
    $("contact").appendChild(el("li", {}, [icon(iconName), el("div", { class: "c-text" }, [el("span", { class: "c-label" }, label), val])]));
  }
  if (c.location) contactRow("location", "Location", c.location);
  if (c.email) contactRow("email", "Email", c.email, "mailto:" + c.email);
  if (c.phone) contactRow("phone", "Phone", c.phone, "tel:" + c.phone.replace(/[^\d+]/g, ""));

  // An icon in front of each section heading, chosen by the section's id.
  var SECTION_ICONS = { about: "user", news: "bell", "research-summary": "layers", research: "layers", education: "book", experience: "briefcase", publications: "file", cv: "file", "contact-office": "location" };
  document.querySelectorAll(".section").forEach(function (sec) {
    var h = sec.querySelector("h2"), name = SECTION_ICONS[sec.id];
    if (h && name) h.insertBefore(icon(name), h.firstChild);
  });

  [["linkedin", "LinkedIn"], ["scholar", "Google Scholar"], ["github", "GitHub"]].forEach(function (s) {
    var url = (S.social || {})[s[0]];
    if (!url) return;
    $("social").appendChild(el("a", { href: url, target: "_blank", rel: "noopener", "aria-label": s[1], title: s[1] }, icon(s[0])));
  });

  // ---- About ----
  if ($("bio")) {
    S.bio.forEach(function (p) { $("bio").appendChild(el("p", {}, rich(p))); });
    S.interests.forEach(function (i) { $("interests").appendChild(el("li", {}, i)); });
    (S.researchIntro || []).forEach(function (p) { $("research-intro").appendChild(el("p", {}, rich(p))); });
    (S.themes || []).forEach(function (t, i) {
      $("themes").appendChild(el("li", {}, [el("span", { class: "t-num" }, "0" + (i + 1)), el("strong", {}, t.title), el("span", { class: "t-text" }, rich(t.text))]));
    });
    (S.news || []).forEach(function (n) {
      $("news-list").appendChild(el("li", {}, [el("span", { class: "period" }, n.date), el("span", {}, rich(n.text))]));
    });
    // Show four news items; with more, the list scrolls and the fifth peeks in as a hint.
    function fitNews() {
      var list = $("news-list"), items = list.children;
      if (items.length <= 4) { list.style.maxHeight = ""; list.classList.remove("fade"); return; }
      var four = items[3].offsetTop + items[3].offsetHeight - items[0].offsetTop;
      list.style.maxHeight = (four + 30) + "px";
      fadeNews();
    }
    // Fade the bottom edge while there is more news below; clear it at the end of the list.
    function fadeNews() {
      var list = $("news-list");
      list.classList.toggle("fade", list.scrollTop + list.clientHeight < list.scrollHeight - 4);
    }
    $("news-list").addEventListener("scroll", fadeNews);
    fitNews();
    window.addEventListener("resize", fitNews);
    window.addEventListener("load", fitNews); // again once the web fonts have loaded
  }

  // ---- Research ----
  if ($("research-list")) {
    S.research.forEach(function (r) {
      var body = el("div", { class: "card-body" }, [
        el("span", { class: "period" }, r.period),
        el("h3", {}, r.title),
        el("p", {}, rich(r.summary)),
        r.links && r.links.length ? el("div", { class: "card-links" }, r.links.map(function (l) { return link(l); })) : null,
        el("ul", { class: "chips" }, (r.tags || []).map(function (t) { return el("li", {}, t); })),
      ]);
      var fig = null;
      if (r.figure && window.DIAGRAMS && window.DIAGRAMS[r.figure]) {
        fig = el("div", { class: "diagram" });
        fig.innerHTML = window.DIAGRAMS[r.figure]();
      }
      $("research-list").appendChild(el("article", { class: "card" }, [
        fig || (r.image ? el("img", { src: r.image, alt: "", loading: "lazy" }) : null),
        body,
      ]));
    });
    // Play each diagram once when it scrolls into view, and again when the card is hovered.
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && "IntersectionObserver" in window) {
      var play = function (fig) {
        fig.classList.remove("play");
        void fig.offsetWidth; // restart the animations
        fig.classList.add("play");
        fig.dataset.played = Date.now();
      };
      var seen = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { play(e.target); seen.unobserve(e.target); }
        });
      }, { threshold: 0.4 });
      [].forEach.call(document.querySelectorAll("#research-list .diagram"), function (fig) {
        fig.classList.add("armed");
        seen.observe(fig);
        fig.parentNode.addEventListener("mouseenter", function () {
          if (Date.now() - (+fig.dataset.played || 0) > 5000) play(fig);
        });
      });
    }
  }

  // ---- Publications (grouped by year, newest first) ----
  if ($("pub-list")) {
    function authors(text) {
      // Bold the site owner's name wherever it appears in the author list.
      var node = el("div", { class: "pub-authors" });
      text.split(S.name).forEach(function (part, i) {
        if (i > 0) node.appendChild(el("strong", {}, S.name));
        node.appendChild(document.createTextNode(part));
      });
      return node;
    }
    var pubs = S.publications.slice().sort(function (a, b) { return b.year - a.year; });
    var lastYear = null;
    pubs.forEach(function (p) {
      if (p.year !== lastYear) {
        $("pub-list").appendChild(el("div", { class: "pub-year" }, String(p.year)));
        lastYear = p.year;
      }
      $("pub-list").appendChild(el("div", { class: "pub" }, [
        el("div", { class: "pub-type type-" + String(p.type || "").toLowerCase() }, p.type),
        el("div", {}, [
          el("div", { class: "pub-title" }, p.title),
          authors(p.authors),
          el("div", { class: "pub-venue" }, rich(p.venue)),
        p.note ? el("div", { class: "pub-note" }, p.note) : null,
          p.links && p.links.length ? el("div", { class: "pub-links" }, p.links.map(function (l) { return link(l); })) : null,
        ]),
      ]));
    });
  }

  // ---- Timelines (CV page, and Education / Experience on the home page) ----
  function timeline(items) {
    return el("ul", { class: "timeline" }, items.map(function (e) {
      // Ongoing entries (period ends in "Present") get a filled marker.
      return el("li", { class: /present\s*$/i.test(e.period || "") ? "current" : "" }, [
        el("div", { class: "t-head" }, [
          el("div", { class: "t-title" }, e.title),
          e.period ? el("div", { class: "period" }, e.period) : null,
        ]),
        el("div", { class: "t-place" }, rich(e.place)),
        e.detail ? el("div", { class: "t-detail" }, rich(e.detail)) : null,
      ]);
    }));
  }
  function cvSection(heading) {
    return S.cv.sections.filter(function (sec) { return sec.heading === heading; })[0];
  }
  [["home-education", "Education"], ["home-experience", "Experience"]].forEach(function (h) {
    var sec = cvSection(h[1]);
    if ($(h[0]) && sec) $(h[0]).appendChild(timeline(sec.items));
  });
  // ---- CV page: the PDF itself, shown in the page ----
  if ($("cv-frame")) {
    $("cv-download").href = S.cv.file;
    $("cv-open").href = S.cv.file;
    if ($("cv-view")) $("cv-view").href = S.cv.file;
    $("cv-frame").src = S.cv.file + "#view=FitH";
  }

  // ---- Contact page: map and office address ----
  if ($("map-frame") && S.office) {
    var o = S.office, q = encodeURIComponent(o.mapQuery || o.address);
    $("map-frame").src = o.mapEmbed || "https://www.google.com/maps?q=" + q + "&z=16&hl=en&output=embed";
    $("office-building").textContent = o.building;
    $("office-room").textContent = o.room;
    $("office-address").textContent = o.address;
    $("office-directions").href = "https://www.google.com/maps/dir/?api=1&destination=" + q;
    $("office-copy").addEventListener("click", function () {
      var btn = this, full = [o.building, o.room, o.address].filter(Boolean).join(", ");
      function done(ok) {
        var label = btn.querySelector(".label") || btn;
        label.textContent = ok ? "Copied" : "Copy failed";
        setTimeout(function () { label.textContent = "Copy Address"; }, 1600);
      }
      if (navigator.clipboard) navigator.clipboard.writeText(full).then(function () { done(true); }, function () { done(false); });
      else done(false);
    });
  }

  // ---- Icons on buttons (style only: the button text stays as written in the page) ----
  function addIcon(id, name) {
    var b = $(id);
    if (!b) return;
    var label = el("span", { class: "label" }, b.textContent);
    b.textContent = "";
    b.appendChild(icon(name));
    b.appendChild(label);
  }
  addIcon("cv-download", "download");
  addIcon("cv-view", "file");
  addIcon("office-directions", "navigation");
  addIcon("office-copy", "copy");
  document.querySelectorAll(".icon-sun").forEach(function (n) { n.innerHTML = ICONS.sun; });
  document.querySelectorAll(".icon-moon").forEach(function (n) { n.innerHTML = ICONS.moon; });

  // ---- Theme toggle ----
  $("theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // ---- Mark the current page in the navigation ----
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav nav a").forEach(function (a) {
    if (a.getAttribute("href") === here) { a.classList.add("active"); a.setAttribute("aria-current", "page"); }
  });
  var current = document.querySelector(".nav nav a.active");
  if (current && here !== "index.html") document.title = current.textContent + " · " + S.name;
})();
