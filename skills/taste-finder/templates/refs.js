// Data for one round of the gallery. Copy this file into the round folder and edit it.
// Each item is [id, name, url, technique]. The screenshot goes in thumbs/<id>.jpg.
// The technique is one line about the specific thing that makes the site good, not adjectives.
window.REFS = {
  key: "example-round-1",
  title: "Thirty sites worth reacting to",
  intro: [
    "These are sites designers point at: personal sites of design engineers, studios, publishers, a game, a few hardware companies, and research you can play with. They are deliberately all over the place stylistically, so your reactions tell us something.",
  ],
  questions: [
    "Three words for how a visitor should feel in the first five seconds.",
    "Which one is closest to what you want, and what would you change about it?",
    "Serious or playful: where should it sit? Does that differ by page?",
    "What should someone be able to do on the home page?",
    "Anything you already know you hate?",
  ],
  footer: "Screenshots taken headless at 1440×900. WebGL-heavy sites render more fully in a real browser, so open the live links.",
  groups: [
    { id: "play", title: "The home page is the thing", desc: "The front page isn't a description of the work. It's an object you use.", items: [
      ["messenger", "Messenger", "https://messenger.abeto.co", "A whole tiny planet you walk around in the browser. The site is a place, not a page."],
      ["henry", "Henry Heffernan", "https://henryheffernan.com", "The portfolio is a 3D desk: you sit down and use his old computer, and the OS is the CV."],
      ["inkswitch", "Ink & Switch", "https://www.inkandswitch.com", "A field of interactive glyphs drawn from their research. Playing with it is the proof of what they do."],
      ["teenage", "Teenage Engineering", "https://teenage.engineering", "A hairline grid of identical square tiles, each one a product or a door. Tiles-as-content at industrial-design level."],
      ["spencer", "Spencer Chang", "https://spencerchang.me", "An “internet home” that visitors can light, rearrange and leave notes in. Dense, but every pixel is authored."],
      ["tholman", "Tim Holman", "https://tholman.com", "Hundreds of experiments set as a rotating typographic field, so the sheer quantity becomes the texture."],
    ]},
    { id: "research", title: "Research you can touch", desc: "Technical work presented so a visitor understands it in seconds.", items: [
      ["ciechanowski", "Bartosz Ciechanowski", "https://ciechanow.ski", "Every figure is a live, draggable simulation set inside calm prose."],
      ["distill", "Distill: Why Momentum Really Works", "https://distill.pub/2017/momentum/", "The lead figure is a toy optimizer you tune with sliders before you read a word."],
      ["pudding", "The Pudding", "https://pudding.cool", "Each essay gets its own art direction; the index is numbered covers, like issues of a magazine."],
      ["joshcomeau", "Josh W. Comeau", "https://www.joshwcomeau.com", "A 3D mascot, sound and spring physics, while the articles stay rigorous. A character and credibility can coexist."],
      ["pi", "Physical Intelligence", "https://www.pi.website", "A robotics lab whose site is a monospaced research log. Confident plainness."],
      ["onex", "1X", "https://www.1x.tech", "The robot shot like a fashion product: soft knit, studio light, a single line of type."],
    ]},
    { id: "type", title: "Typographic restraint", desc: "No pictures needed: hierarchy, rhythm and tiny interaction details do all the work.", items: [
      ["rauno", "Rauno Freiberg", "https://rauno.me", "One sentence and a playful shape that follows the cursor. The craft is all in the micro-motion."],
      ["paco", "Paco Coursey", "https://paco.me", "Tiny type, exact rhythm, three columns of links. Nothing extra, and every value is tuned."],
      ["chimero", "Frank Chimero", "https://frankchimero.com", "A centered bio, then one huge flat colour plate holding the work. Pure editorial pacing."],
      ["gwern", "Gwern", "https://gwern.net", "Sidenotes, small caps, popups on every link: a book typesetter’s idea of a website."],
      ["matuschak", "Andy Matuschak", "https://andymatuschak.org", "Columns slide in like stacked panes, so the layout itself models how he thinks."],
    ]},
    { id: "print", title: "Warm, editorial, print", desc: "Publishing-house confidence instead of decoration.", items: [
      ["stripepress", "Stripe Press", "https://press.stripe.com", "Books rendered as objects over landscape paintings. A publisher’s dignity on the web."],
      ["wip", "Works in Progress", "https://worksinprogress.co", "Commissioned engravings on saturated colour fields, newspaper rules and typewriter metadata."],
      ["order", "Order", "https://order.design", "Patterned packaging shot flat in a tight grid. The work is the decoration."],
      ["robinsloan", "Robin Sloan", "https://www.robinsloan.com", "A blackletter name, one bright frame colour and a writer’s voice everywhere. Personality from type, not illustration."],
      ["laurel", "Laurel Schwulst", "https://laurelschwulst.com", "A lowercase list beside a gallery of objects. The website as a house that keeps shifting."],
      ["maggie", "Maggie Appleton", "https://maggieappleton.com", "A digital garden of illustrated essays, with notes labelled by how grown they are."],
    ]},
    { id: "worlds", title: "Character, illustration, worlds", desc: "How serious makers use characters and invented worlds without it reading as a joke.", items: [
      ["jullien", "Jean Jullien Studio", "https://www.jeanjullien.com", "Full-bleed photos of his physical installations, so the illustration lives in real space."],
      ["monument", "Monument Valley", "https://www.monumentvalleygame.com", "Impossible-architecture key art at full bleed: one image sets the whole world."],
      ["playdate", "Playdate", "https://play.date", "One yellow object, huge, on grey. A product with the personality of a character."],
    ]},
    { id: "bold", title: "Type foundries & studios", desc: "The loud end of the spectrum, for calibration.", items: [
      ["klim", "Klim Type Foundry", "https://klim.co.nz", "A single inflated 3D letter on a flat orange field. One object carries the whole brand."],
      ["grilli", "Grilli Type", "https://www.grillitype.com", "Type being cut by real scissors: photographic collage on white."],
      ["lusion", "Lusion", "https://lusion.co", "A WebGL studio whose landing page is a physics toy."],
      ["snellenberg", "Dennis Snellenberg", "https://dennissnellenberg.com", "The archetypal award-site portfolio: a giant scrolling name, a portrait, magnetic buttons. A calibration point."],
    ]},
  ],
};
