// All of the site's text lives in this file. Edit here; every page updates itself.
// Filled in from resume/resume.tex (Dec 2026 clone). Lines marked CHECK need your confirmation.
window.SITE = {
  name: "Mingzhe Han",
  role: "Ph.D. Candidate @ Duke ECE",
  affiliation: "",
  photo: "assets/profile.jpg", // put a square photo here; initials are shown until then

  // In any text: [words](https://address) makes a link, **words** makes bold.
  bio: [
    "I am a Ph.D. candidate in the [Department of Electrical and Computer Engineering](https://ece.duke.edu/) at **Duke University**, working in the Functions Lab with Prof. [Tingjun Chen](https://functions-lab.github.io/). My research is on the control and automation of optical systems, with a current focus on agentic AI for optical networks and on quantum networking.",
    "Before Duke, I received an M.S. in Electrical Engineering from the **California Institute of Technology (Caltech)**, and a B.S. in Optical Engineering and a B.A. in Computer Science from the **University of Rochester**.",
    // Pre-Duke research sentence, commented out (was the end of the paragraph above):
    // "Along the way I worked on integrated photonics and metasurfaces at MIT and Rochester, and on automated meta-optics characterization at [Metalenz](https://www.metalenz.com/)."
  ],

  // Research summary on the home page: a short overview, then one line per theme.
  researchIntro: [
    "My research asks how far the control and modeling of optical networks can be automated with AI agents, and how quantum links can share deployed fiber with classical traffic.",
  ],
  themes: [
    { title: "Agentic AI for optical systems control", text: "LLM agents that operate real optical hardware, from a single agent to multi-agent systems on locally hosted models." },
    { title: "Optical network digital twins", text: "Power spectrum prediction for multi-span optical links, including models discovered autonomously by LLM agents." },
    { title: "Quantum networks", text: "Ion–photon entanglement distributed over deployed fiber that also carries Ethernet and 5G traffic." },
    // { title: "Photonic devices", text: "Earlier work on Ge–Si photodiodes, phase-change metasurfaces and guided-mode-resonance filters." },
  ],
  interests: [
    "Optical networks",
    "Agentic AI for optical systems control",
    "Quantum networks",
    // "Integrated photonics",
    // "Metasurfaces",
  ],

  // News on the home page, newest first: academic news such as papers, conferences, talks and awards.
  // Add a new item at the top, e.g.
  //   { date: "Dec. 2026", text: "Our paper [Title](https://link) was accepted to OFC 2027." },
  news: [
    { date: "Dec. 2026", text: "Three papers are accepted to **OFC 2027**." },
    { date: "Sep. 2026", text: "Our paper [Agentic AI for Scalable and Robust Optical Systems Control](https://ieeexplore.ieee.org/abstract/document/11703585) is published in **IEEE Access**." },
    { date: "May 2026", text: "Our paper [Agentic Tools for Automated Photonic Device Characterization and Measurement](https://opg.optica.org/abstract.cfm?uri=CLEO_AT-2026-AM2B.6) is presented at **CLEO 2026**." },
    { date: "Mar. 2026", text: "Student organizer of the [OFC 2026 ML Challenge](https://ofc-ml-challenge.github.io/ofc-ml-challenge/)." },
    { date: "Dec. 2025", text: "Our paper [Coexistence Field Trial of 1092 nm Quantum Link, Coherent 400 GbE, and 5G Services](https://ieeexplore.ieee.org/abstract/document/11524964) is accepted to **OFC 2026**." },
  ],

  // Shown with icons under your photo. Leave a value as "" to hide that row.
  // Note: anything here is public once the site is online, including the phone number.
  contact: {
    location: "Durham, NC",
    email: "mingzhe.han@duke.edu",
    // phone: "",  (hidden; put the number between the quotes and remove the leading // to show it)
  },

  // The Contact page: office address and the map shown above it.
  office: {
    building: "Wilkinson Building",
    room: "Room 429",
    address: "534 Research Dr, Durham, NC 27705, USA",
    // The map: the src address from Google Maps → Share → Embed a map.
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3227.6886791602515!2d-78.94074888830129!3d36.003472712089746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89ace7f73f8afa47%3A0xfc50037881cc3116!2sWilkinson%20Building!5e0!3m2!1sen!2sus!4v1797022664289!5m2!1sen!2sus",
    mapQuery: "Wilkinson Building, 534 Research Dr, Durham, NC 27705", // used by the Get Directions button
  },

  // Clickable icons under the contact details. Leave a value as "" to hide that icon.
  social: {
    linkedin: "https://www.linkedin.com/in/han-mingzhe/",
    scholar: "https://scholar.google.com/citations?user=Ey4yUNoAAAAJ&hl=en",
    github: "https://github.com/richardhmz", // CHECK: taken from a commented-out line in the resume
  },

  research: [
    {
      title: "Agentic AI for Optical Systems Control",
      figure: "agentic",
      period: "Duke, Functions Lab, with NEC Laboratories America",
      summary: "LLM agents that configure, measure and control real optical hardware through Model Context Protocol (MCP) tools. The work spans a unified single-agent framework for heterogeneous testbeds, hierarchical multi-agent control with locally hosted LLMs, and agentic tools for automated photonic device characterization.",
      tags: ["LLM agents", "MCP", "Multi-agent systems", "Local LLMs"],
      image: "",
      links: [{ label: "IEEE Access", url: "https://ieeexplore.ieee.org/abstract/document/11703585" }, { label: "CLEO 2026", url: "https://opg.optica.org/abstract.cfm?uri=CLEO_AT-2026-AM2B.6" }],
    },
    {
      title: "Optical Network Digital Twins",
      figure: "twin",
      period: "Duke, Functions Lab, with Trinity College Dublin",
      summary: "Models that predict how optical power evolves along multi-span amplified links, a building block of network digital twins. This includes DiscOptics, in which LLM agents design, train and refine power spectrum predictors on their own.",
      tags: ["Digital twins", "LLM agents", "Machine learning", "EDFA modeling"],
      image: "",
      links: [],
    },
    {
      title: "Quantum Networking Coexisting with Classical Traffic",
      figure: "quantum",
      period: "Duke, Functions Lab, with Duke Quantum Center",
      summary: "Ion–photon entanglement distributed over deployed fiber that carries Ethernet and 5G traffic at the same time, showing that quantum networks can run on active classical infrastructure.",
      tags: ["Quantum networks", "Trapped ions", "Quantum–classical coexistence"],
      image: "",
      links: [{ label: "OFC 2026", url: "https://ieeexplore.ieee.org/abstract/document/11524964" }, { label: "arXiv", url: "https://arxiv.org/abs/2609.06387" }],
    },
    // Research before Duke is hidden. Remove the leading // on the lines below to show it again.
    // {
    // title: "Low-Dark-Current Ge–Si Photodiodes",
    // period: "Jun. – Aug. 2024 · MIT, Electronic Materials Group (Prof. Lionel C. Kimerling)",
    // summary: "Studied Ge–Si photodiodes for near-infrared LiDAR and optical links, where dislocations drive dark current. Built 2D semiconductor and wave-optics COMSOL models to quantify internal quantum efficiency and dark current under reverse bias, and compared uniform and graded doping and remote heterointerfaces to cut dark current while preserving responsivity.",
    // tags: ["Photodetectors", "Silicon photonics", "COMSOL"],
    // image: "",
    // links: [],
    // },
    // {
    // title: "Switchable Phase-Change Metasurface for Image Processing",
    // period: "Jan. – Jun. 2024 · University of Rochester, Cotrufo Lab (Prof. Michele Cotrufo)",
    // summary: "Simulated a metasurface based on phase-change material that toggles between edge detection and image blurring, with Reticolo, COMSOL and Lumerical models and wavelength–angle transmission maps. Surveyed phase-change, thermal and electro-optic tuning for efficiency, speed and integration trade-offs.",
    // tags: ["Metasurfaces", "Phase-change materials", "Analog optical computing"],
    // image: "",
    // links: [],
    // },
    // {
    // title: "Non-Polarizing Reflective Color Filter",
    // period: "Jun. – Dec. 2022 · University of Rochester, Cardenas Lab (Prof. Jaime Cardenas)",
    // summary: "Designed a non-polarizing reflective color filter from a grating–waveguide–coating–substrate stack based on guided-mode resonance. Reached a single visible-band resonance with over 90% peak reflectance while suppressing sidebands across 400–700 nm, optimized end to end in RSoft CAD and DiffractMOD.",
    // tags: ["Guided-mode resonance", "Nanophotonics", "RSoft"],
    // image: "",
    // links: [],
    // },
  ],

  // Newest first; entries from the same year keep the order written here.
  publications: [
    {
      title: "DiscOptics: Autonomous Model Discovery for Multi-Span Optical Power Spectrum Prediction",
      authors: "Mingzhe Han, Zehao Wang, Dmitrii Briantcev, Dan Kilper, Tingjun Chen",
      venue: "**Optical Fiber Communication Conference (OFC)**, 2027",
      year: 2027,
      type: "Conference",
      links: [],
    },
    {
      title: "Hierarchical Multi-Agent Optical Control with Locally Hosted LLMs",
      authors: "Mingzhe Han, Giacomo Borraccini, Zehao Wang, Azita Nouri, Yue-Kai Huang, Koji Asahi, Tingjun Chen",
      venue: "**Optical Fiber Communication Conference (OFC)**, 2027",
      year: 2027,
      type: "Conference",
      links: [],
    },
    {
      title: "Digital Twin What-If Power Prediction Residual Error Reduction with Sequential Gaussian Processes",
      authors: "Shuang Xie, Dmitrii Briantcev, Kaixuan Sun, Zehao Wang, Mingzhe Han, Tingjun Chen, Dan Kilper",
      venue: "**Optical Fiber Communication Conference (OFC)**, 2027",
      year: 2027,
      type: "Conference",
      links: [],
    },
    {
      title: "Optical Network Digital Twin: From Digital Coherent Transmission to Intelligent Network Operations",
      authors: "Hideki Nishizawa, Enrico Miotto, Andrea Rosso, Takahito Tanimura, Zehao Wang, Mingzhe Han, Hiroyuki Ishihara, Andrea D'Amico, Agastya Raj, Rocco D'Ingillo, Takeo Sasai, Giacomo Borraccini, Toru Mano, Renato Ambrosone, Behnam Shariati, Oscar González-de-Dios, Arturo Mayoral López de Lerma, Jun-ichi Kani, Manabu Yoshimoto, Tingjun Chen, Marco Ruffini, Daniel Kilper, Vittorio Curri",
      venue: "**arXiv:2611.08217**, 2026",
      year: 2026,
      type: "Preprint",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2611.08217" }],
    },
    {
      title: "Agentic AI for Scalable and Robust Optical Systems Control",
      authors: "Zehao Wang*, Mingzhe Han*, Wei Cheng, Yue-Kai Huang, Philip N. Ji, Denton Wu, Mahdi Safari, Flemming Holtorf, Kenaish AlQubaisi, Danyang Zhuo, Yiran Chen, Ting Wang, Norbert M. Linke, Dirk Englund, Tingjun Chen", // your name is highlighted automatically
      venue: "**IEEE Access**, vol. 14, pp. 146757–146777, 2026",
      note: "* Equal contribution",
      year: 2026,
      type: "Journal", // Conference | Journal | Preprint | Workshop
      links: [
        { label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/abstract/document/11703585" },
        { label: "DOI", url: "https://doi.org/10.1109/ACCESS.2026.3736374" },
      ],
    },
    {
      title: "Trapped Ion Quantum Networking and Telecommunications Coexisting on One Fiber",
      authors: "Denton Wu, Mingzhe Han, Zehao Wang, Ana Luiza Ferrari, Mika A. Zalewski, Yuanheng Xie, Tingjun Chen, Norbert M. Linke",
      venue: "**arXiv:2609.06387**, 2026",
      year: 2026,
      type: "Preprint",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2609.06387" }],
    },
    {
      title: "Agentic Tools for Automated Photonic Device Characterization and Measurement",
      authors: "Mahdi Safari, Flemming Holtorf, Frank Schäfer, Saketh Mynampati, Patrick Huembeli, Mingzhe Han, Zehao Wang, Lawrence van der Vegt, Kevin P. Radican, Rimjhim Chaudary, Amir H. Ghadimi, Tingjun Chen, Jacob M. Taylor, Dirk Englund",
      venue: "**Conference on Lasers and Electro-Optics (CLEO)**, 2026",
      year: 2026,
      type: "Conference",
      links: [
        { label: "Optica", url: "https://opg.optica.org/abstract.cfm?uri=CLEO_AT-2026-AM2B.6" },
        { label: "DOI", url: "https://doi.org/10.1364/CLEO_AT.2026.AM2B.6" },
      ],
    },
    {
      title: "Coexistence Field Trial of 1092 nm Quantum Link, Coherent 400 GbE, and 5G Services",
      authors: "Zehao Wang*, Denton Wu*, Mingzhe Han, Mika A. Zalewski, Ana Luiza Ferrari, Yuanheng Xie, Norbert M. Linke, Tingjun Chen",
      venue: "**Optical Fiber Communication Conference (OFC)**, 2026",
      note: "* Equal contribution",
      year: 2026,
      type: "Conference",
      links: [
        { label: "IEEE Xplore", url: "https://ieeexplore.ieee.org/abstract/document/11524964" },
        { label: "Optica", url: "https://opg.optica.org/abstract.cfm?uri=OFC-2026-M2K.3" },
        { label: "DOI", url: "https://doi.org/10.1364/OFC.2026.M2K.3" },
      ],
    },
  ],

  cv: {
    file: "assets/cv.pdf", // the PDF shown on the CV page; replace this file to update it
    // Education and Experience below are shown on the home page.
    sections: [
      {
        heading: "Education",
        items: [
          { title: "Ph.D. in Electrical and Computer Engineering", place: "Duke University — Durham, NC", period: "Aug. 2025 – Present", detail: "" },
          { title: "M.S. in Electrical Engineering", place: "California Institute of Technology — Pasadena, CA", period: "Sep. 2024 – Jun. 2025", detail: "" },
          { title: "B.S. in Optical Engineering and B.A. in Computer Science", place: "University of Rochester — Rochester, NY", period: "Aug. 2020 – May 2024", detail: "Magna Cum Laude" },
        ],
      },
      {
        heading: "Experience",
        // title = position only; place = organisation · group — location; detail = what you did
        items: [
          { title: "Research Assistant", place: "Duke University · [Functions Lab](https://functions-lab.github.io/) — Durham, NC", period: "Aug. 2025 – Present", detail: "Agentic AI and MCP-based control of optical systems; quantum network experiments." },
          { title: "Research Intern", place: "[NEC Laboratories America](https://www.nec-labs.com/) · ONS Department — Princeton, NJ", period: "May 2026 – Aug. 2026", detail: "Multi-agent control of optical network hardware using self-hosted, open-source LLMs." },
          { title: "Research Affiliate", place: "MIT · Electronic Materials Group — Cambridge, MA", period: "Jun. 2024 – Aug. 2024", detail: "Dark current and quantum efficiency modeling of Ge–Si photodiodes." },
          { title: "Research Assistant", place: "University of Rochester · Cotrufo Lab — Rochester, NY", period: "Jan. 2024 – Jun. 2024", detail: "Phase-change metasurfaces for switchable image processing." },
          { title: "Hardware Automation Systems Integration Intern", place: "[Metalenz](https://www.metalenz.com/) — Boston, MA", period: "Jun. 2023 – Aug. 2023", detail: "Automated characterization software for polarization meta-optics." },
          { title: "Research Assistant", place: "University of Rochester · Cardenas Lab — Rochester, NY", period: "Jun. 2022 – Dec. 2022", detail: "Guided-mode-resonance reflective color filters." },
        ],
      },
    ],
  },
};
