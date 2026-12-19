/* Damselflies of Louisiana: the dataset LouisianaDamselfliesIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaDamselfliesIdentificationKey",
  "pageTitle": "Louisiana Damselflies Identification Key",
  "description": "Interactive identification key and photo field guide to 32 species of Louisiana damselflies, with iNaturalist data.",
  "title": "Damselflies of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any damselfly you encounter",
  "tabLabel": "Key Out a Damselfly",
  "introTitle": "Identify Your Damselfly",
  "intro": "This key guides you through a series of choices — each question narrows down the possibilities until you reach a species identification. It covers the 32 damselflies most often recorded in Louisiana, from jewelwings of shady streams to the tiny forktails of every backyard pond.",
  "introNote": "Damselflies are slender and hold their wings closed over the back (or half open) at rest. Dragonflies have their own guide: <a href=\"LouisianaDragonfliesIdentificationKey.html\">Dragonflies of Louisiana</a>. Mature males are easiest to identify.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Jewelwings & Rubyspots", "group": "broadwing"},
    {"label": "Spreadwings", "group": "spreadwing"},
    {"label": "Dancers", "group": "dancer"},
    {"label": "Bluets", "group": "bluet"},
    {"label": "Forktails & Sprites", "group": "forktail"},
    {"label": "Most Common", "group": "common"},
    {"label": "Rare / Specialty", "group": "rare"}
  ],
  "againLabel": "Key Another Damselfly",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Record counts: research-grade iNaturalist observations in Louisiana",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 47928, "placeId": 27},
  "card": {
    "title": "Damselflies",
    "description": "Identify 32 species of Louisiana damselflies with a step-by-step key, photo gallery, and iNaturalist records.",
    "cover": "ebony_jewelwing"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "fragile_forktail": {
      "name": "Fragile Forktail",
      "sci": "Ischnura posita",
      "family": "Coenagrionidae",
      "length": "0.8–1.1 in",
      "features": [
        "Green shoulder stripes broken into \"exclamation points\"",
        "Black abdomen with a blue tip (male)",
        "Females pale blue-gray, darkening with age"
      ],
      "habitats": ["Ponds", "Ditches", "Shady seeps"],
      "note": "Louisiana’s most-recorded damselfly; often in shade.",
      "groups": ["forktail", "common"],
      "introduced": false,
      "season": "Year-round",
      "records": 1054,
      "months": [17, 89, 228, 183, 161, 127, 79, 57, 44, 39, 20, 10]
    },
    "rambur_s_forktail": {
      "name": "Rambur's Forktail",
      "sci": "Ischnura ramburii",
      "family": "Coenagrionidae",
      "length": "1.0–1.4 in",
      "features": [
        "Green thorax with full black stripes",
        "Black abdomen with sky-blue segment 8 (male)",
        "Females green, or bright orange when young"
      ],
      "habitats": ["Ponds", "Marshes", "Brackish water"],
      "note": "A voracious predator that eats other damselflies.",
      "groups": ["forktail", "common"],
      "introduced": false,
      "season": "Year-round",
      "records": 981,
      "months": [3, 12, 69, 136, 188, 187, 108, 76, 67, 89, 40, 6]
    },
    "ebony_jewelwing": {
      "name": "Ebony Jewelwing",
      "sci": "Calopteryx maculata",
      "family": "Calopterygidae",
      "length": "1.5–2.2 in",
      "features": ["Wings entirely black (male) or smoky brown with a white wing spot (female)", "Body metallic green"],
      "habitats": ["Shaded forest streams"],
      "note": "Flutters like a butterfly in shady stream glades. Louisiana’s most-recorded broad-winged damsel.",
      "groups": ["broadwing", "common"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 481,
      "months": [1, 0, 34, 155, 116, 64, 56, 30, 20, 5, 0, 0]
    },
    "citrine_forktail": {
      "name": "Citrine Forktail",
      "sci": "Ischnura hastata",
      "family": "Coenagrionidae",
      "length": "0.7–1.0 in",
      "features": ["Tiny; male bright yellow abdomen and green thorax", "Females orange when young, later dull gray"],
      "habitats": ["Grassy ponds", "Wet meadows"],
      "note": "The smallest damselfly in North America; flies low in grass.",
      "groups": ["forktail", "common"],
      "introduced": false,
      "season": "Year-round",
      "records": 382,
      "months": [3, 13, 43, 81, 61, 58, 44, 23, 20, 25, 6, 5]
    },
    "blue_tipped_dancer": {
      "name": "Blue-tipped Dancer",
      "sci": "Argia tibialis",
      "family": "Coenagrionidae",
      "length": "1.3–1.6 in",
      "features": ["Dark violet-black body", "Only the abdomen tip blue (male)"],
      "habitats": ["Shaded streams", "Forest pools"],
      "note": "Perches on the ground and low leaves in shade.",
      "groups": ["dancer", "common"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 328,
      "months": [0, 0, 10, 75, 89, 56, 48, 27, 19, 4, 0, 0]
    },
    "blue_fronted_dancer": {
      "name": "Blue-fronted Dancer",
      "sci": "Argia apicalis",
      "family": "Coenagrionidae",
      "length": "1.1–1.4 in",
      "features": ["Pale blue thorax (male), darkening as it warms", "Black abdomen with a blue tip"],
      "habitats": ["Rivers", "Lakes", "Muddy streams"],
      "note": "Perches on bare ground and rocks along shores.",
      "groups": ["dancer", "common"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 184,
      "months": [0, 0, 0, 24, 34, 43, 34, 21, 20, 6, 2, 0]
    },
    "orange_bluet": {
      "name": "Orange Bluet",
      "sci": "Enallagma signatum",
      "family": "Coenagrionidae",
      "length": "1.1–1.5 in",
      "features": ["Orange and black (male)", "Abdomen tip orange", "Females yellow-green"],
      "habitats": ["Ponds", "Lakes"],
      "note": "Most active late in the day, into dusk.",
      "groups": ["bluet"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 140,
      "months": [0, 3, 33, 40, 18, 10, 7, 6, 9, 11, 3, 0]
    },
    "smoky_rubyspot": {
      "name": "Smoky Rubyspot",
      "sci": "Hetaerina titia",
      "family": "Calopterygidae",
      "length": "1.6–1.9 in",
      "features": [
        "Deep red patch at the base of each wing",
        "Rest of the wing smoky brown, sometimes darker at the tip",
        "Body dark metallic red-brown"
      ],
      "habitats": ["Slow streams", "Rivers"],
      "note": "Perches on overhanging twigs along slow, muddy streams.",
      "groups": ["broadwing"],
      "introduced": false,
      "season": "May–Nov",
      "records": 111,
      "months": [0, 0, 0, 0, 4, 8, 74, 8, 3, 10, 3, 1]
    },
    "powdered_dancer": {
      "name": "Powdered Dancer",
      "sci": "Argia moesta",
      "family": "Coenagrionidae",
      "length": "1.4–1.6 in",
      "features": ["Older males frosted white on the thorax and abdomen tip", "Brown and black when young"],
      "habitats": ["Rocky streams", "Rivers"],
      "note": "Perches on rocks and logs in streams.",
      "groups": ["dancer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 95,
      "months": [0, 0, 0, 5, 8, 18, 26, 21, 15, 1, 1, 0]
    },
    "familiar_bluet": {
      "name": "Familiar Bluet",
      "sci": "Enallagma civile",
      "family": "Coenagrionidae",
      "length": "1.1–1.5 in",
      "features": ["Bright blue with thin black rings on the abdomen", "Blue tip with black marks"],
      "habitats": ["Ponds", "Lakes", "Ditches"],
      "note": "The most widespread bluet; perches on vegetation over water.",
      "groups": ["bluet", "common"],
      "introduced": false,
      "season": "Year-round",
      "records": 70,
      "months": [0, 1, 4, 3, 9, 8, 15, 10, 3, 10, 4, 3]
    },
    "southern_spreadwing": {
      "name": "Southern Spreadwing",
      "sci": "Lestes australis",
      "family": "Lestidae",
      "length": "1.3–1.6 in",
      "features": ["Holds its wings half open at rest", "Dark metallic body; male with pale blue eyes and frosted tip"],
      "habitats": ["Ponds", "Marshes"],
      "note": "Flies mainly in spring around grassy ponds.",
      "groups": ["spreadwing"],
      "introduced": false,
      "season": "Feb–Jun",
      "records": 69,
      "months": [0, 1, 13, 13, 8, 1, 8, 4, 7, 7, 6, 1]
    },
    "seepage_dancer": {
      "name": "Seepage Dancer",
      "sci": "Argia bipunctulata",
      "family": "Coenagrionidae",
      "length": "1.0–1.2 in",
      "features": ["Small; blue with a black stripe on the thorax", "Black abdomen with a blue tip"],
      "habitats": ["Seeps", "Springs", "Boggy streams"],
      "note": "A specialist of seepage areas in pine woods.",
      "groups": ["dancer", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 54,
      "months": [0, 0, 2, 24, 5, 10, 4, 3, 3, 3, 0, 0]
    },
    "sparkling_jewelwing": {
      "name": "Sparkling Jewelwing",
      "sci": "Calopteryx dimidiata",
      "family": "Calopterygidae",
      "length": "1.6–2.0 in",
      "features": ["Wings clear with black tips (male)", "Body metallic green"],
      "habitats": ["Sandy coastal-plain streams"],
      "note": "Males flick their black wing tips in display.",
      "groups": ["broadwing"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 51,
      "months": [0, 0, 8, 26, 6, 3, 2, 5, 1, 0, 0, 0]
    },
    "big_bluet": {
      "name": "Big Bluet",
      "sci": "Enallagma durum",
      "family": "Coenagrionidae",
      "length": "1.4–1.9 in",
      "features": ["Large; mostly blue with black rings", "Thick-bodied for a bluet"],
      "habitats": ["Large lakes", "Brackish coastal water"],
      "note": "Flies low over open water away from shore.",
      "groups": ["bluet"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 48,
      "months": [0, 0, 6, 13, 12, 8, 2, 1, 1, 5, 0, 0]
    },
    "duckweed_firetail": {
      "name": "Duckweed Firetail",
      "sci": "Telebasis byersi",
      "family": "Coenagrionidae",
      "length": "0.9–1.1 in",
      "features": ["Bright red abdomen (male)", "Dark thorax with red tint", "Females tan"],
      "habitats": ["Ponds covered with duckweed"],
      "note": "Lives on mats of duckweed in shady ponds.",
      "groups": ["forktail"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 47,
      "months": [1, 0, 1, 4, 20, 10, 2, 4, 5, 0, 0, 0]
    },
    "blue_ringed_dancer": {
      "name": "Blue-ringed Dancer",
      "sci": "Argia sedula",
      "family": "Coenagrionidae",
      "length": "1.1–1.3 in",
      "features": ["Narrow blue rings along the dark abdomen", "Blue-violet thorax with black stripes"],
      "habitats": ["Streams", "Rivers"],
      "note": "Perches on rocks and vegetation in sunny streams.",
      "groups": ["dancer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 32,
      "months": [0, 1, 0, 8, 6, 7, 3, 5, 1, 1, 0, 0]
    },
    "rainpool_spreadwing": {
      "name": "Rainpool Spreadwing",
      "sci": "Lestes forficula",
      "family": "Lestidae",
      "length": "1.4–1.7 in",
      "features": ["Holds its wings half open at rest", "Pale green and yellow with dark stripes; slender"],
      "habitats": ["Temporary rain pools", "Ditches"],
      "note": "A tropical species that breeds in short-lived pools.",
      "groups": ["spreadwing", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 31,
      "months": [0, 1, 0, 3, 2, 4, 5, 5, 4, 3, 4, 0]
    },
    "variable_dancer": {
      "name": "Variable Dancer",
      "sci": "Argia fumipennis",
      "family": "Coenagrionidae",
      "length": "1.1–1.3 in",
      "features": ["Violet or purple body (males in the South)", "Abdomen tip pale blue"],
      "habitats": ["Ponds", "Streams"],
      "note": "Its colour varies across North America, hence the name.",
      "groups": ["dancer"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 29,
      "months": [0, 0, 4, 6, 7, 4, 3, 4, 1, 0, 0, 0]
    },
    "american_rubyspot": {
      "name": "American Rubyspot",
      "sci": "Hetaerina americana",
      "family": "Calopterygidae",
      "length": "1.5–1.8 in",
      "features": ["Bright red patch at the base of each wing", "Rest of the wing clear", "Metallic red thorax"],
      "habitats": ["Rivers", "Large streams"],
      "note": "Prefers faster, clearer water than Smoky Rubyspot.",
      "groups": ["broadwing", "rare"],
      "introduced": false,
      "season": "May–Oct",
      "records": 28,
      "months": [0, 0, 1, 5, 0, 6, 5, 3, 2, 6, 0, 0]
    },
    "lilypad_forktail": {
      "name": "Lilypad Forktail",
      "sci": "Ischnura kellicotti",
      "family": "Coenagrionidae",
      "length": "1.0–1.3 in",
      "features": ["Blue and black (male)", "Perches on lily pads"],
      "habitats": ["Ponds with lily pads"],
      "note": "Almost never far from water lilies.",
      "groups": ["forktail", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 26,
      "months": [0, 0, 0, 3, 1, 10, 5, 3, 4, 0, 0, 0]
    },
    "southern_sprite": {
      "name": "Southern Sprite",
      "sci": "Nehalennia integricollis",
      "family": "Coenagrionidae",
      "length": "0.9–1.1 in",
      "features": ["Tiny and very thin", "Metallic green-black back with a blue tip"],
      "habitats": ["Grassy ponds", "Boggy marshes"],
      "note": "Hides in dense grass at the water’s edge.",
      "groups": ["forktail"],
      "introduced": false,
      "season": "Mar–Nov",
      "records": 26,
      "months": [0, 0, 0, 4, 13, 4, 1, 3, 1, 0, 0, 0]
    },
    "turquoise_bluet": {
      "name": "Turquoise Bluet",
      "sci": "Enallagma divagans",
      "family": "Coenagrionidae",
      "length": "1.1–1.3 in",
      "features": ["Turquoise-blue thorax", "Mostly black abdomen with a blue tip"],
      "habitats": ["Shaded streams", "Ponds"],
      "note": "Prefers shady streams in forests.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 23,
      "months": [0, 0, 3, 16, 4, 0, 0, 0, 0, 0, 0, 0]
    },
    "swamp_spreadwing": {
      "name": "Swamp Spreadwing",
      "sci": "Lestes vigilax",
      "family": "Lestidae",
      "length": "1.7–2.3 in",
      "features": ["Holds its wings half open at rest", "Large and very long; metallic green thorax with pale stripes"],
      "habitats": ["Wooded swamps", "Bogs"],
      "note": "The largest spreadwing; perches in shady swamp vegetation.",
      "groups": ["spreadwing", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 21,
      "months": [0, 0, 0, 1, 6, 2, 3, 2, 2, 5, 0, 0]
    },
    "furtive_forktail": {
      "name": "Furtive Forktail",
      "sci": "Ischnura prognata",
      "family": "Coenagrionidae",
      "length": "1.1–1.4 in",
      "features": ["Dark, dull body with green shoulder stripes", "Little or no blue at the tip"],
      "habitats": ["Shaded seeps", "Swamps"],
      "note": "Secretive: stays deep in shaded vegetation.",
      "groups": ["forktail", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 17,
      "months": [0, 1, 6, 5, 1, 1, 3, 0, 0, 0, 0, 0]
    },
    "vesper_bluet": {
      "name": "Vesper Bluet",
      "sci": "Enallagma vesperum",
      "family": "Coenagrionidae",
      "length": "1.1–1.4 in",
      "features": ["Yellow thorax and black abdomen with a blue tip (male)", "Females yellow-green"],
      "habitats": ["Ponds", "Lakes"],
      "note": "Flies late in the evening, sometimes after sunset.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "May–Sep",
      "records": 14,
      "months": [0, 0, 4, 4, 2, 1, 2, 0, 1, 0, 0, 0]
    },
    "atlantic_bluet": {
      "name": "Atlantic Bluet",
      "sci": "Enallagma doubledayi",
      "family": "Coenagrionidae",
      "length": "1.1–1.3 in",
      "features": ["Blue with black rings", "Abdomen tip blue"],
      "habitats": ["Sandy coastal-plain ponds"],
      "note": "A southeastern bluet of clear, sandy ponds.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Mar–Sep",
      "records": 14,
      "months": [0, 0, 0, 2, 7, 0, 3, 1, 0, 1, 0, 0]
    },
    "skimming_bluet": {
      "name": "Skimming Bluet",
      "sci": "Enallagma geminatum",
      "family": "Coenagrionidae",
      "length": "0.9–1.1 in",
      "features": ["Small; mostly black on top", "Blue tip", "Flies just above the water"],
      "habitats": ["Ponds", "Lakes"],
      "note": "Named for its low flight over the surface.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 14,
      "months": [0, 0, 1, 9, 3, 0, 1, 0, 0, 0, 0, 0]
    },
    "burgundy_bluet": {
      "name": "Burgundy Bluet",
      "sci": "Enallagma dubium",
      "family": "Coenagrionidae",
      "length": "1.0–1.2 in",
      "features": ["Dark body with a burgundy-red sheen", "Bright red eyes"],
      "habitats": ["Swamps", "Ponds with lilies"],
      "note": "A southeastern bluet of lily ponds and swamps.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 12,
      "months": [0, 0, 0, 5, 1, 2, 2, 2, 0, 0, 0, 0]
    },
    "attenuated_bluet": {
      "name": "Attenuated Bluet",
      "sci": "Enallagma daeckii",
      "family": "Coenagrionidae",
      "length": "1.4–1.8 in",
      "features": ["Very long, thin abdomen", "Mostly black with blue on the thorax"],
      "habitats": ["Swampy ponds"],
      "note": "Its abdomen is unusually long for its size.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 9,
      "months": [0, 0, 0, 4, 5, 0, 0, 0, 0, 0, 0, 0]
    },
    "stream_bluet": {
      "name": "Stream Bluet",
      "sci": "Enallagma exsulans",
      "family": "Coenagrionidae",
      "length": "1.2–1.5 in",
      "features": ["Blue thorax", "Black abdomen with a blue tip"],
      "habitats": ["Streams", "Rivers"],
      "note": "One of the few bluets of running water.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Sep",
      "records": 9,
      "months": [0, 0, 0, 0, 1, 0, 0, 7, 1, 0, 0, 0]
    },
    "sphagnum_sprite": {
      "name": "Sphagnum Sprite",
      "sci": "Nehalennia gracilis",
      "family": "Coenagrionidae",
      "length": "0.9–1.1 in",
      "features": ["Tiny and thin", "Metallic green back with a blue tip"],
      "habitats": ["Sphagnum bogs", "Pitcher-plant bogs"],
      "note": "Lives in sphagnum moss bogs.",
      "groups": ["forktail", "rare"],
      "introduced": false,
      "season": "Apr–Aug",
      "records": 7,
      "months": [0, 0, 0, 4, 3, 0, 0, 0, 0, 0, 0, 0]
    },
    "double_striped_bluet": {
      "name": "Double-striped Bluet",
      "sci": "Enallagma basidens",
      "family": "Coenagrionidae",
      "length": "1.0–1.2 in",
      "features": ["A pale line splits the black shoulder stripe in two", "Blue with black rings"],
      "habitats": ["Ponds", "Lakes"],
      "note": "A small bluet that has spread east from the Southwest.",
      "groups": ["bluet", "rare"],
      "introduced": false,
      "season": "Apr–Oct",
      "records": 5,
      "months": [0, 0, 0, 1, 1, 0, 1, 2, 0, 0, 0, 0]
    }
  },
  "key": {
    "root": {
      "q": "Look at the wings.",
      "tip": "Damselflies hold their wings closed over the back at rest; spreadwings hold them half open.",
      "choices": [
        {"text": "Wings black, smoky or with red patches; broad", "next": "broadwing", "photo": "ebony_jewelwing"},
        {"text": "Wings clear and held half open at rest", "next": "spreadwing", "photo": "southern_spreadwing"},
        {"text": "Wings clear and held closed over the back", "next": "pond", "photo": "familiar_bluet"}
      ]
    },
    "broadwing": {
      "q": "What colour are the wings?",
      "tip": "",
      "choices": [
        {"text": "Black or dark tips; body metallic green", "next": "jewelwing", "photo": "ebony_jewelwing"},
        {"text": "Red patch at each wing base", "next": "rubyspot", "photo": "smoky_rubyspot"}
      ]
    },
    "jewelwing": {
      "q": "How much of the wing is dark?",
      "tip": "",
      "choices": [
        {"text": "Entire wing black or smoky", "species": "ebony_jewelwing"},
        {"text": "Wings clear with black tips", "species": "sparkling_jewelwing"}
      ]
    },
    "rubyspot": {
      "q": "Beyond the red patch, the wings are…",
      "tip": "",
      "choices": [
        {"text": "Smoky brown, often darker at the tip; slow muddy streams", "species": "smoky_rubyspot"},
        {"text": "Clear; faster rivers", "species": "american_rubyspot"}
      ]
    },
    "spreadwing": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Large and very long; metallic green; wooded swamps", "species": "swamp_spreadwing"},
        {"text": "Pale green and yellow; temporary rain pools", "species": "rainpool_spreadwing"},
        {"text": "Dark metallic with pale blue eyes; spring, grassy ponds", "species": "southern_spreadwing"}
      ]
    },
    "pond": {
      "q": "What colour is the body?",
      "tip": "Use an adult male when you can; females are often duller, and some are orange when young.",
      "choices": [
        {"text": "Blue (or violet) and black", "next": "blue", "photo": "familiar_bluet"},
        {"text": "Mostly black or dark, with green on the thorax", "next": "green", "photo": "fragile_forktail"},
        {"text": "Red, orange or yellow", "next": "warm", "photo": "citrine_forktail"}
      ]
    },
    "warm": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Tiny; bright yellow abdomen, green thorax", "species": "citrine_forktail"},
        {"text": "Orange and black, with an orange tip", "species": "orange_bluet"},
        {"text": "Yellow thorax, black abdomen with a blue tip; flies at dusk", "species": "vesper_bluet"},
        {"text": "Bright red abdomen; lives on duckweed mats", "species": "duckweed_firetail"},
        {"text": "Dark with a burgundy sheen and bright red eyes", "species": "burgundy_bluet"}
      ]
    },
    "green": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Green shoulder stripes broken into \"exclamation points\"; blue tip", "species": "fragile_forktail"},
        {"text": "Full green-and-black stripes; sky-blue band near the tip", "species": "rambur_s_forktail"},
        {"text": "Dull and dark, little blue; deep in shaded seeps", "species": "furtive_forktail"},
        {"text": "Tiny and thread-thin; metallic green back, blue tip", "next": "sprite", "photo": "southern_sprite"}
      ]
    },
    "sprite": {
      "q": "Where is it?",
      "tip": "",
      "choices": [
        {"text": "Grassy pond edges and marshes", "species": "southern_sprite"},
        {"text": "Sphagnum moss and pitcher-plant bogs", "species": "sphagnum_sprite"}
      ]
    },
    "blue": {
      "q": "Where and how does it perch?",
      "tip": "Dancers have a jerky, bouncing flight and perch flat on the ground or rocks.",
      "choices": [
        {"text": "On the ground, rocks or logs; often violet or with only the tip blue", "next": "dancer", "photo": "blue_fronted_dancer"},
        {"text": "On lily pads", "species": "lilypad_forktail"},
        {"text": "On stems and leaves over water", "next": "bluet", "photo": "familiar_bluet"}
      ]
    },
    "dancer": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Dark violet-black with only the tip blue; shade", "species": "blue_tipped_dancer"},
        {"text": "Pale blue thorax, black abdomen with blue tip; open shores", "species": "blue_fronted_dancer"},
        {"text": "Frosted white thorax and tip", "species": "powdered_dancer"},
        {"text": "Violet or purple body", "species": "variable_dancer"},
        {"text": "Narrow blue rings along the abdomen", "species": "blue_ringed_dancer"},
        {"text": "Small; at seeps and springs", "species": "seepage_dancer"}
      ]
    },
    "bluet": {
      "q": "Look at the top of the abdomen.",
      "tip": "",
      "choices": [
        {"text": "Mostly blue with black rings", "next": "bluet_blue", "photo": "familiar_bluet"},
        {"text": "Mostly black, blue at the tip", "next": "bluet_dark", "photo": "stream_bluet"}
      ]
    },
    "bluet_blue": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Common; bright blue, thin black rings; tip with black marks", "species": "familiar_bluet"},
        {"text": "Large and thick; big lakes and brackish water", "species": "big_bluet"},
        {"text": "Tip all blue; clear sandy ponds", "species": "atlantic_bluet"},
        {"text": "Pale line splitting the black shoulder stripe", "species": "double_striped_bluet"}
      ]
    },
    "bluet_dark": {
      "q": "Which best describes it?",
      "tip": "",
      "choices": [
        {"text": "Very long, thin abdomen", "species": "attenuated_bluet"},
        {"text": "Small; flies just above the water surface", "species": "skimming_bluet"},
        {"text": "Turquoise thorax; shaded streams", "species": "turquoise_bluet"},
        {"text": "Blue thorax; open streams and rivers", "species": "stream_bluet"}
      ]
    }
  }
};
