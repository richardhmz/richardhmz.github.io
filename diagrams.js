/*
  Animated diagrams for the Research page, one per topic.
  Each is an inline SVG (400 x 225) coloured by the site's theme, so it follows light and dark mode.
  A research item in content.js shows one with   figure: "agentic" | "twin" | "quantum".
  Animation: each part appears in order once when the card scrolls into view (and again on hover);
  "--d" on an element is its start delay. With reduced motion turned on, the finished diagram is shown.
*/
(function () {
  // ---- small builders ----
  function d(s) { return s == null ? "" : ' style="--d:' + s + 's"'; }
  function box(x, y, w, h, cls, delay, rx) {
    return '<rect class="dg-pop ' + (cls || "dg-node") + '"' + d(delay) + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 8 : rx) + '"/>';
  }
  function text(x, y, s, cls, delay) {
    return '<text class="dg-pop ' + (cls || "dg-t") + '"' + d(delay) + ' x="' + x + '" y="' + y + '">' + s + "</text>";
  }
  // A labelled node: box plus one or two centred lines of text.
  function node(x, y, w, h, title, sub, delay, cls) {
    var cx = x + w / 2, cy = y + h / 2;
    return '<g class="dg-pop"' + d(delay) + ">" +
      box(x, y, w, h, cls || "dg-node", null) +
      (sub ? text(cx, cy - 6, title) + text(cx, cy + 9, sub, "dg-s") : text(cx, cy + 1, title)) +
      "</g>";
  }
  function wire(path, delay, cls) {
    return '<path class="dg-draw ' + (cls || "dg-wire") + '"' + d(delay) + ' pathLength="1" d="' + path + '"/>';
  }
  // Arrowhead pointing in direction dir ("r", "l", "u", "d") with its tip at (x, y).
  function head(x, y, dir, delay, cls) {
    var p = { r: [[-6, -4], [-6, 4]], l: [[6, -4], [6, 4]], d: [[-4, -6], [4, -6]], u: [[-4, 6], [4, 6]] }[dir];
    return '<path class="dg-pop ' + (cls || "dg-head") + '"' + d(delay) + ' d="M' + x + " " + y + " L" + (x + p[0][0]) + " " + (y + p[0][1]) + " L" + (x + p[1][0]) + " " + (y + p[1][1]) + 'Z"/>';
  }
  // Small device glyphs (20 x 16, top centre at cx, y).
  function icon(name, cx, y) {
    var L = cx - 10, R = cx + 10, M = y + 8, B = y + 16;
    if (name === "EDFA") // amplifier symbol
      return '<path class="dg-icon-fill" d="M' + (cx - 8) + " " + y + " L" + (cx + 9) + " " + M + " L" + (cx - 8) + " " + B + 'Z"/>';
    if (name === "WSS") { // trapezoid: one input on the narrow side, one output per wavelength on the wide side
      var nx = cx - 6, wx = cx + 6;
      return '<path class="dg-icon dg-w0" d="M' + (cx - 16) + " " + M + " H" + nx + '"/>' +
        '<path class="dg-icon dg-trap" d="M' + nx + " " + (M - 3) + " L" + wx + " " + (y - 1) + " L" + wx + " " + (B + 1) + " L" + nx + " " + (M + 3) + 'Z"/>' +
        '<path class="dg-icon dg-w1" d="M' + wx + " " + (y + 2) + " H" + (cx + 16) + '"/>' +
        '<path class="dg-icon dg-w2" d="M' + wx + " " + M + " H" + (cx + 16) + '"/>' +
        '<path class="dg-icon dg-w3" d="M' + wx + " " + (B - 2) + " H" + (cx + 16) + '"/>';
    }
    if (name === "OSA") // spectrum on a screen
      return '<path class="dg-icon" d="M' + L + " " + y + " V" + B + " H" + R + '"/>' +
        '<path class="dg-icon" d="M' + (L + 2) + " " + (B - 2) + " L" + (cx - 3) + " " + (B - 3) + " L" + cx + " " + (y + 2) + " L" + (cx + 3) + " " + (B - 3) + " L" + (R - 1) + " " + (B - 2) + '"/>';
    // transceiver: transmit and receive
    return '<path class="dg-icon" d="M' + L + " " + (y + 4) + " H" + (R - 1) + " M" + (R - 5) + " " + y + " L" + (R - 1) + " " + (y + 4) + " L" + (R - 5) + " " + (y + 8) + '"/>' +
      '<path class="dg-icon" d="M' + R + " " + (B - 4) + " H" + (L + 1) + " M" + (L + 5) + " " + (B - 8) + " L" + (L + 1) + " " + (B - 4) + " L" + (L + 5) + " " + B + '"/>';
  }
  function svg(label, body) {
    return '<svg viewBox="0 0 400 225" role="img" aria-label="' + label + '">' + body + "</svg>";
  }

  // ---- 1. Agentic AI for optical systems control ----
  // Instruction -> planner -> manager -> device specialists -> optical testbed (MCP tools), with feedback.
  function agentic() {
    var s = "";
    // Everything sits on four columns; the Manager is centred on the last one so every line is straight,
    // and there is room on the right for the feedback line to turn and enter the Manager from the side.
    var col = [52, 142, 232, 322], cw = 80;
    // row 1: instruction -> planner -> manager (centre line y = 31)
    s += '<g class="dg-pop"' + d(0) + ">" + box(12, 14, 148, 34, "dg-bubble", null, 17) + text(86, 32, "“Equalize the spectrum”", "dg-t dg-quote") + "</g>";
    s += wire("M160 31 H170", 0.35) + head(176, 31, "r", 0.55);
    s += node(176, 14, 80, 34, "Planner", null, 0.6);
    s += wire("M256 31 H268", 0.9) + head(274, 31, "r", 1.05);
    s += node(274, 14, 96, 34, "Manager", null, 1.1, "dg-node dg-key");
    // manager fans out to one specialist agent per device type
    s += wire("M322 48 V66", 1.4) + wire("M322 58 H52", 1.45);
    col.slice(0, 3).forEach(function (c, i) { s += wire("M" + c + " 58 V66", 1.7 + i * 0.05); });
    col.forEach(function (c, i) { s += head(c, 72, "d", 1.85 + i * 0.05); });
    var devices = ["EDFA", "WSS", "OSA", "Transceiver"];
    devices.forEach(function (name, i) {
      var c = col[i];
      s += '<g class="dg-pop"' + d(2.0 + i * 0.12) + ">" + box(c - cw / 2, 72, cw, 46, "dg-node") + icon(name, c, 79) + text(c, 106, name) + "</g>";
    });
    // each specialist acts on the testbed through MCP tools
    col.forEach(function (c, i) { s += wire("M" + c + " 118 V134", 2.55 + i * 0.05) + head(c, 140, "d", 2.75 + i * 0.05); });
    s += '<g class="dg-pop"' + d(2.9) + ">" + box(12, 140, 350, 44, "dg-soft", null, 10) +
      text(187, 156, "Optical testbed", "dg-t") + text(187, 172, "controlled through MCP tools", "dg-s") + "</g>";
    // measurements flow back to the manager: out of the testbed, up the right side, into the Manager's side
    s += wire("M362 162 H388 V31 H377", 3.3, "dg-wire dg-back") + head(370, 31, "l", 3.8, "dg-head dg-back-head");
    s = '<g transform="translate(0 16)">' + s + "</g>"; // centre vertically
    return svg("Diagram: an instruction goes to a planner and a manager agent, which direct device specialists that control the optical testbed through MCP tools; measurements return to the manager.", s);
  }

  // ---- 2. Optical network digital twins ----
  // Multi-span amplified link; LLM agents propose, implement, train and validate a predictor of the output spectrum.
  function twin() {
    var s = "", i;
    // input spectrum: nearly flat
    var inH = [26, 27, 26, 28, 27, 26, 27, 28, 26, 27];
    for (i = 0; i < 10; i++) s += '<rect class="dg-grow dg-bar-in"' + d(0.05 * i) + ' x="' + (18 + i * 6) + '" y="' + (74 - inH[i]) + '" width="4" height="' + inH[i] + '" rx="1"/>';
    s += text(46, 90, "Input", "dg-s", 0.3);
    // the link: four amplifiers, three fibre spans
    s += wire("M84 56 H304", 0.55, "dg-wire dg-link");
    [92, 150, 208, 266].forEach(function (x, k) {
      s += '<path class="dg-pop dg-amp"' + d(0.6 + k * 0.18) + ' d="M' + x + " 46 L" + (x + 18) + " 56 L" + x + ' 66Z"/>';
    });
    [129, 187, 245].forEach(function (x, k) {
      s += '<g class="dg-pop"' + d(0.7 + k * 0.18) + '><circle class="dg-span" cx="' + x + '" cy="56" r="9"/><circle class="dg-span" cx="' + x + '" cy="56" r="5"/></g>';
    });
    s += text(190, 90, "Multi-span amplified link", "dg-s", 0.9);
    // measured output spectrum: tilted with ripple
    var outH = [18, 22, 27, 25, 31, 35, 32, 38, 41, 37];
    for (i = 0; i < 10; i++) s += '<rect class="dg-grow dg-bar-out"' + d(1.4 + 0.05 * i) + ' x="' + (316 + i * 7) + '" y="' + (74 - outH[i]) + '" width="5" height="' + outH[i] + '" rx="1"/>';
    s += text(350, 90, "Output", "dg-s", 1.6);
    // agent loop
    s += box(16, 108, 368, 102, "dg-soft dg-pop", 1.9, 10);
    s += text(200, 126, "LLM agents discover the model", "dg-t", 2.0);
    var steps = ["Propose", "Implement", "Train", "Validate"];
    steps.forEach(function (t, k) {
      var x = 30 + k * 90;
      s += node(x, 140, 74, 28, t, null, 2.2 + k * 0.3);
      if (k < 3) s += wire("M" + (x + 74) + " 154 H" + (x + 86), 2.4 + k * 0.3) + head(x + 90, 154, "r", 2.5 + k * 0.3);
    });
    // iterate: back from Validate to Propose
    s += wire("M337 168 V190 H67 V174", 3.3, "dg-wire dg-back") + head(67, 170, "u", 3.75, "dg-head dg-back-head");
    s += text(202, 200, "refine", "dg-s", 3.6);
    // the model's prediction over the measured output
    s += wire("M384 140 H394 V30 H384", 3.9, "dg-wire dg-back");
    var pts = outH.map(function (h, k) { return (318.5 + k * 7) + " " + (74 - h); }).join(" L");
    s += '<path class="dg-draw dg-pred"' + d(4.25) + ' pathLength="1" d="M' + pts + '"/>';
    s += text(350, 18, "predicted", "dg-s dg-pred-t", 4.5);
    return svg("Diagram: a multi-span amplified optical link turns a flat input spectrum into an uneven output spectrum; LLM agents propose, implement, train and validate models that predict the output.", s);
  }

  // ---- 3. Quantum networking coexisting with classical traffic ----
  // Trapped-ion photons, Ethernet and 5G share one deployed fibre.
  function quantum() {
    var s = "";
    var lanes = [["Trapped ion", null, "q", 46], ["Ethernet", null, "e", 112], ["5G", null, "g", 178]];
    lanes.forEach(function (l, k) {
      var y = l[3];
      s += node(12, y - 20, 104, 40, l[0], l[1], 0.15 * k, "dg-node dg-lane-" + l[2]);
      s += wire("M116 " + y + " C130 " + y + " 130 112 142 112", 0.5 + 0.1 * k, "dg-wire dg-lane-" + l[2]);
    });
    // the shared fibre
    s += wire("M142 112 H258", 0.9, "dg-fiber");
    s += text(200, 92, "One deployed fiber", "dg-t", 1.1);
    // traffic moving along the fibre: single photons (sparse dots) and classical data (dense dashes)
    s += '<path class="dg-flow dg-lane-q" style="--d:1.4s;--p:18px" d="M146 108 H254"/>';
    s += '<path class="dg-flow dg-lane-e" style="--d:1.4s;--p:8px" d="M146 112 H254"/>';
    s += '<path class="dg-flow dg-lane-g" style="--d:1.4s;--p:12px" d="M146 116 H254"/>';
    var right = [["Photon analysis", null, "q", 46], ["Ethernet", null, "e", 112], ["5G", null, "g", 178]];
    right.forEach(function (l, k) {
      var y = l[3];
      s += wire("M258 112 C270 112 270 " + y + " 284 " + y, 1.6 + 0.1 * k, "dg-wire dg-lane-" + l[2]);
      s += node(284, y - 20, 104, 40, l[0], l[1], 1.9 + 0.15 * k, "dg-node dg-lane-" + l[2]);
    });
    return svg("Diagram: photons from a trapped ion, Ethernet and 5G traffic share one deployed fiber and are separated again at the far end.", s);
  }

  window.DIAGRAMS = { agentic: agentic, twin: twin, quantum: quantum };
})();
