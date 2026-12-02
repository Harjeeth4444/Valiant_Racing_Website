/* ==========================================================
   VALIANT RACING: ALL SITE CONTENT LIVES HERE.
   Edit text, add team members, add sponsors. No other file needs touching.
   ========================================================== */
window.VALIANT = {
  team: {
    name: "Valiant Racing",
    school: "The King's (The Cathedral) School, Peterborough",
    tag: "STEM Racing UK",
    pitch: "We design, simulate, manufacture and brand a miniature F1 car for a 20-metre sprint, and we run the whole project like a real motorsport company."
  },

  contact: {
    main: "valiant.racing.stem@gmail.com",
    alt: "valiant_racing@kings.peterborough.sch.uk"
  },

  // Drop your Blender export at this path and the 3D page loads it automatically
  // (needs a web server or hosting; see README). Leave "" to use the built-in car.
  model: "assets/models/valiant-car.glb",

  metrics: [
    ["20 m", "Track sprint"],
    ["Ansys Fluent", "Aerodynamic CFD"],
    ["Onshape", "Parametric CAD"],
    ["Peterborough", "United Kingdom"]
  ],

  links: [   // Home page cards: [page, title, text]
    ["engineering.html", "Engineering", "From Onshape CAD to Ansys Fluent CFD to printed prototypes."],
    ["team.html", "The team", "Who we are and how we run the project."],
    ["sponsors.html", "Partner with us", "Put your brand on a race car, a pit display and a team kit."],
    ["3d-preview.html", "3D preview", "Spin the car in your browser and load our latest model."],
    ["car-breakdown.html", "Car breakdown", "Scroll through the car from nose to livery."]
  ],

  about: {
    intro: "STEM Racing (formerly F1 in Schools) is a Formula 1-endorsed STEM and enterprise challenge for students aged 9 to 19. Teams of three to six design, analyse, manufacture, test, brand and race a miniature F1-style car down a 20-metre track, while operating as a student-run motorsport company. Teams progress from Regional Finals to the UK National Finals and, for the best, the World Finals. Winning takes far more than a fast car.",
    pillars: [  // [title, text]
      ["Engineering", "CAD and CAM, aerodynamic analysis, manufacturing quality, and compliance with the technical regulations."],
      ["Enterprise", "Sponsorship, budgets, marketing and the return we deliver to partners."],
      ["Project management", "Roles, milestones, risk and quality control across the whole team."],
      ["Brand identity", "A consistent look across car, pit display, team kit, portfolio and website."],
      ["Verbal presentation", "A timed pitch to a panel of judges, backed by our portfolio and pit display."]
    ]
  },

  /* ---------- TEAM ---------- */
  members: [   // add a member = add one line
    { name: "Aprameya Ghosh", role: "Design & Graphic Manager", bio: "Leads the livery, pit display, portfolio layout and brand consistency." },
    { name: "Harjeeth Singh", role: "Manufacturing Manager", bio: "Leads prototyping, machining and finishing of the race car." },
    { name: "Lewis Wu", role: "Project Manager", bio: "Keeps milestones, risks and the whole team on schedule." },
    { name: "Yusuf Adnan", role: "Finance & [add title]", bio: "Looks after budgets and sponsor finances." }   // TODO: finish this role title
  ],
  ops: [   // [title, text]
    ["Microsoft Teams", "Daily coordination across engineering, enterprise and branding."],
    ["Shared CAD", "Cloud CAD with version history, so every design revision is traceable."],
    ["Milestone tracking", "Task owners and deadlines for every competition deliverable."],
    ["Shared mailbox", "Sponsor and competition emails visible to the whole team."]
  ],

  /* ---------- ENGINEERING ---------- */
  eng: {
    intro: "Our workflow runs end to end: model in CAD, test in simulation, prove it in physical parts, then show it to the world. Each revision feeds the next.",
    steps: [
      { title: "Parametric CAD", tool: "Onshape", text: "Every part is modelled parametrically, so changing one dimension updates the whole assembly. Packaging comes from the STEM Racing technical regulations first, aerodynamics second.",
        points: ["Regulation dimensions, clearances and wheel/axle housings", "Gas cartridge chamber geometry", "Mass tracked against regulation limits", "Cloud documents with full version history"] },
      { title: "Aerodynamic CFD", tool: "Ansys Fluent", text: "We test each revision in a virtual wind tunnel before cutting or printing anything.",
        points: ["Clean .step export with non-aero details removed and unit scaling checked", "Fluid domain: inlet 3 to 5 car lengths upstream, outlet 8 to 12 downstream, moving ground at race speed", "Body of influence around car and wake, inflation layers for skin friction and separation, Poly-Hexcore mesh checked for skewness and orthogonality", "Steady-state pressure-based RANS solver at race-representative airspeeds of roughly 20 to 25 m/s", "Tracked per revision: drag (Fd, Cd), downforce or lift (Fl, Cl), pressure contours, wall shear stress and wake slices"] },
      { title: "Prototyping & manufacturing", tool: "OrcaSlicer, Elegoo Neptune 4 Plus, CNC", text: "Printed parts let us check fit, build test rigs and trial aero components quickly. The competition chassis is then machined and finished to regulation.",
        points: ["Fast fit checks and component trials in print", "Wind-tunnel and test rig parts", "Precision chassis machining and surface finishing"] },
      { title: "3D visualisation", tool: "Blender, glTF (.glb)", text: "We shade the car in Blender with obsidian, gold and purple livery and export an optimised .glb for the 3D viewer on this site.", points: [] }
    ],
    tableNote: "Replace the TBC cells with our CFD and scale results as each iteration completes.",
    cols: ["Metric", "Baseline concept", "Iteration 02", "Race spec"],
    rows: [
      ["Drag coefficient (Cd)", "TBC", "TBC", "TBC"],
      ["Downforce / lift (Cl)", "TBC", "TBC", "TBC"],
      ["Car mass (g)", "TBC", "TBC", "TBC"],
      ["Status", "Concept", "In CFD review", "Final"]
    ]
  },

  /* ---------- SPONSORS ---------- */
  spons: {
    intro: "This is a commercial partnership, not a donation. Your brand travels with a high-achieving engineering team from The King's (The Cathedral) School, Peterborough, at race events, in our pit and online.",
    why: [   // [title, text]
      ["On the car", "Your logo on the race car livery, seen by judges, teams and spectators at every race."],
      ["In the pit", "Placement on our pit display backdrop, where judges and visitors spend their time."],
      ["On the team", "Logos on team polos, hoodies and t-shirts worn at every event."],
      ["Online", "A place on this website's partner wall plus features in our social media campaign."]
    ]
  },
  // slots = places in that tier. Perks are shown on the tier card.
  tiers: [
    { id: "title", name: "Title Partner", slots: 1, perks: ["Primary logo on car livery and pit backdrop", "Largest logo on apparel and top billing on the website", "Named in our verbal presentation", "Dedicated social media features"] },
    { id: "gold", name: "Gold Engineering Partner", slots: 3, perks: ["Logo on car livery and pit display", "Logo on apparel", "Featured on the website with a link", "Social media thank-you and updates"] },
    { id: "purple", name: "Purple Track Partner", slots: 5, perks: ["Logo on pit display and apparel", "Logo and link on the website partner wall", "Social media thank-you"] },
    { id: "inkind", name: "In-Kind Technical Partner", slots: 4, perks: ["For local manufacturers, 3D printing and materials suppliers, and apparel printers", "Logo on pit display and website", "Credit in our engineering portfolio"] }
  ],
  // ADD SPONSORS HERE. Put logos (transparent PNG or SVG) in assets/sponsors/.
  // tier is one of: title, gold, purple, inkind
  sponsors: [
    // { name: "Example Ltd", tier: "gold", logo: "assets/sponsors/example.png", url: "https://example.com" },
  ],

  /* ---------- 3D CAMERAS ---------- */
  views: {   // p = camera position, t = look-at point
    full:  { p: [3.6, 1.6, 3.4],   t: [0.1, 0.1, 0] },
    wing:  { p: [2.9, 0.55, 1.5],  t: [1.3, 0.05, 0] },
    halo:  { p: [0.9, 0.9, 2.3],   t: [0.1, 0.18, 0] },
    chassis: { p: [1.5, 1.2, 1.8], t: [0.2, 0.15, 0] },
    under: { p: [0.6, 0.15, 2.0],  t: [0.1, 0.05, 0] },
    rear:  { p: [-2.8, 1.0, 1.9],  t: [-0.95, 0.2, 0] }
  },
  stages: [   // scroll breakdown panels
    { view: "wing", title: "Front wing & nose cone", text: "The first surface to meet the air. We tune wing span, endplates and nose profile in CFD to control the wake that reaches the front wheels." },
    { view: "chassis", title: "Halo & chassis packaging", text: "The halo, cartridge chamber and axle housings all sit inside tight regulation limits, so every millimetre of chassis is a trade-off." },
    { view: "under", title: "Sidepod undercut", text: "Shaping the flank to guide air around the widest part of the car and keep pressure losses down." },
    { view: "rear", title: "Rear wing & gas housing", text: "The rear sits in the wake of the whole car. Wall shear stress and wake slices show us where drag is added or removed." },
    { view: "full", title: "Full livery", text: "Obsidian carbon, gold and royal purple. Livery space is sponsor space: this is where your logo travels at race speed." }
  ]
};
