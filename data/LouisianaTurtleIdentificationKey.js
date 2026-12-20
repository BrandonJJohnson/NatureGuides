/* Turtles of Louisiana: the dataset LouisianaTurtleIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaTurtleIdentificationKey",
  "pageTitle": "Louisiana Turtle Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 18 species of Louisiana turtles, with habitats, features, and iNaturalist data.",
  "title": "Turtles of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any turtle you encounter",
  "tabLabel": "Key Out a Turtle",
  "introTitle": "Identify Your Turtle",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. Louisiana has 18 regularly occurring turtle species, from tiny musk turtles to the massive Alligator Snapping Turtle. Observe shell shape, keel pattern, head markings, and habitat carefully before starting.",
  "introNote": "All Louisiana turtles are native. Snapping turtles can deliver a painful bite on land and should never be picked up by the tail. The Alligator Snapping Turtle, Ringed Map Turtle, Sabine Map Turtle, and Gopher Tortoise are species of conservation concern — do not collect or disturb them.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Snapping Turtles", "group": "snapping"},
    {"label": "Box Turtle & Tortoise", "group": "terrestrial"},
    {"label": "Pond & Basking Turtles", "group": "basking"},
    {"label": "Map Turtles", "group": "map"},
    {"label": "Mud & Musk Turtles", "group": "mudmusk"},
    {"label": "Softshells", "group": "softshell"},
    {"label": "Rare / Protected", "group": "rare"}
  ],
  "againLabel": "Key Another Turtle",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 39532, "placeId": 27},
  "resources": ["reptiledb"],
  "card": {
    "title": "Turtles",
    "description": "From the Alligator Snapping Turtle to tiny musk turtles, identify all 18 regularly occurring turtle species of Louisiana.",
    "cover": "slider"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-19",
  "monthBaseline": [28995, 35923, 80745, 156117, 96650, 69783, 73261, 64224, 62565, 67935, 46700, 34712],
  "species": {
    "snapping_turtle": {
      "name": "Common Snapping Turtle",
      "sci": "Chelydra serpentina",
      "family": "Chelydridae",
      "length": "8–18.5 in",
      "features": [
        "Large head that cannot be fully withdrawn into the small, cross-shaped plastron",
        "Long tail with saw-toothed ridges along the top, nearly as long as the carapace",
        "Carapace often coated in algae or mud; three low ridges (keels) that flatten with age",
        "Powerful hooked jaws; can strike quickly if cornered on land but is shy and retreats underwater when possible",
        "Common statewide in nearly any permanent body of water"
      ],
      "habitats": ["Ponds, lakes, and bayous", "Slow rivers and canals", "Marshes and ditches", "Muddy bottoms"],
      "note": "Never provoke a snapping turtle on land — it cannot retreat into its shell and may strike defensively. In water it is normally shy and simply swims away.",
      "groups": ["snapping"],
      "records": 574,
      "months": [13, 42, 112, 142, 110, 47, 25, 29, 24, 14, 19, 11],
      "taxonId": 39682,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Common snapping turtle",
        "url": "https://en.wikipedia.org/wiki/Common_snapping_turtle",
        "summary": "The common snapping turtle is a species of large, freshwater turtles in the family Chelydridae. Its natural range extends from southeastern Canada, southwest to the edge of the Rocky Mountains, as far east as Nova Scotia, and Florida."
      }
    },
    "alligator_snapper": {
      "name": "Alligator Snapping Turtle",
      "sci": "Macrochelys temminckii",
      "family": "Chelydridae",
      "length": "13.5–31.5 in",
      "features": [
        "North America's largest freshwater turtle; can exceed 200 pounds",
        "Three tall, dinosaur-like ridges (keels) run the length of the carapace even in adults",
        "Enormous head with strongly hooked jaws",
        "A pink, worm-shaped tongue lure is wiggled to attract fish while the mouth is held open underwater",
        "Almost entirely aquatic — rarely leaves the water except nesting females"
      ],
      "habitats": [
        "Deep rivers and oxbow lakes",
        "Large bayous and reservoirs",
        "Slow, woody-debris-filled water",
        "Rarely seen basking"
      ],
      "note": "A state species of special concern in Louisiana due to historic overharvesting for turtle soup. Protected from harvest — do not collect or disturb.",
      "groups": ["snapping", "rare"],
      "records": 113,
      "months": [2, 8, 14, 31, 21, 9, 9, 8, 6, 10, 2, 2],
      "taxonId": 521318,
      "status": {"iucn": "EN", "louisiana": "S3"},
      "wiki": {
        "title": "Alligator snapping turtle",
        "url": "https://en.wikipedia.org/wiki/Alligator_snapping_turtle",
        "summary": "The alligator snapping turtle is a large species of turtle in the family Chelydridae. They are the largest freshwater turtle in North America. The species is endemic to freshwater habitats in the United States. M. temminckii is one of the heaviest living freshwater turtles in the world."
      }
    },
    "box_turtle": {
      "name": "Three-toed Box Turtle",
      "sci": "Terrapene carolina triunguis",
      "family": "Emydidae",
      "length": "4.5–6.5 in",
      "features": [
        "High-domed, smooth carapace, often olive-brown with faint yellow-orange radiating lines",
        "A hinged plastron allows the turtle to close completely, like a box, when threatened",
        "Usually only three toes on the hind feet (subspecies name)",
        "Males often have red or orange eyes; females typically have brown or yellow-brown eyes",
        "Entirely terrestrial — never found swimming"
      ],
      "habitats": [
        "Moist deciduous woodland",
        "Forest edges and overgrown fields",
        "Occasionally garden and yard areas",
        "Never in open water"
      ],
      "note": "Louisiana's only fully terrestrial turtle besides the rare Gopher Tortoise. If moving one off a road, always move it in the same direction it was heading.",
      "groups": ["terrestrial"],
      "records": 730,
      "months": [7, 12, 110, 193, 137, 82, 58, 68, 86, 47, 25, 11],
      "taxonId": 1544605,
      "wiki": {
        "title": "Three-toed box turtle",
        "url": "https://en.wikipedia.org/wiki/Three-toed_box_turtle",
        "summary": "The three-toed box turtle is a species within the genus of hinge-shelled turtles commonly referred to as box turtles. This species is native to the south-central part of the United States and is the official reptile of the state of Missouri."
      }
    },
    "river_cooter": {
      "name": "River Cooter",
      "sci": "Pseudemys concinna",
      "family": "Emydidae",
      "length": "9–13.5 in",
      "features": [
        "Large, flattened, oval carapace, olive to brown with pale yellow C-shaped or line markings",
        "Upper jaw has small notches (cusps) rather than a smooth edge",
        "Plastron pale yellow with dark markings that follow the scute seams",
        "Yellow stripes on head and neck; no solid red patch behind the eye",
        "Often seen basking in large groups on logs in big rivers and lakes"
      ],
      "habitats": [
        "Large rivers and reservoirs",
        "Lakes with abundant basking logs",
        "Bayous with aquatic vegetation",
        "Loafs in groups with sliders"
      ],
      "groups": ["basking"],
      "records": 1155,
      "months": [37, 75, 213, 195, 199, 102, 52, 35, 29, 71, 99, 74],
      "taxonId": 39830,
      "status": {"iucn": "LC", "louisiana": "S4"},
      "wiki": {
        "title": "River cooter",
        "url": "https://en.wikipedia.org/wiki/River_cooter",
        "summary": "The river cooter is a species of freshwater turtle in the family Emydidae. The species is native to the central and eastern United States, but has been introduced into parts of California, Washington, and British Columbia."
      }
    },
    "slider": {
      "name": "Pond Slider",
      "sci": "Trachemys scripta elegans",
      "family": "Emydidae",
      "length": "5–8 in (to 11 in)",
      "features": [
        "A bold red or orange patch (sometimes a stripe) directly behind each eye — the classic field mark",
        "Oval, slightly domed carapace, olive to brown with yellow striping, though older individuals may darken and obscure the pattern",
        "Yellow stripes on the head, neck, and legs",
        "Native to Louisiana within the Mississippi River drainage (invasive only where introduced outside its native range, such as in other countries)",
        "Louisiana's most frequently seen basking turtle, often piled several deep on logs"
      ],
      "habitats": [
        "Ponds, lakes, and slow rivers",
        "Bayous, ditches, and canals",
        "Urban ponds and retention basins",
        "Any still or slow water with basking sites"
      ],
      "groups": ["basking"],
      "records": 1934,
      "months": [59, 155, 302, 423, 303, 173, 109, 91, 79, 132, 102, 84],
      "taxonId": 51271,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Red-eared slider",
        "url": "https://en.wikipedia.org/wiki/Red-eared_slider",
        "summary": "The red-eared slider or red-eared terrapin is a subspecies of the pond slider, a terrapin belonging to the family Emydidae. Native to the southern United States and extreme northern Mexico, it is popular as a pet across the world, and is the most invasive chelonian."
      }
    },
    "miss_map_turtle": {
      "name": "Mississippi Map Turtle",
      "sci": "Graptemys pseudogeographica kohnii",
      "family": "Emydidae",
      "length": "3.5–10.5 in (females much larger)",
      "features": [
        "Olive-brown carapace with a low central keel and a narrow yellow crescent or stripe just behind the eye",
        "Carapace pattern of fine yellow lines that fades with age, especially in large females",
        "Serrated (saw-toothed) rear edge of the carapace",
        "Strong size difference between sexes — males and juveniles are small, adult females can be nearly triple the male's length",
        "Louisiana's most widespread map turtle, throughout the Mississippi River drainage"
      ],
      "habitats": [
        "Large rivers and bayous",
        "Oxbow lakes",
        "Reservoirs with basking logs",
        "Widespread statewide except far west/southwest"
      ],
      "note": "Map turtle species are best separated using a combination of head pattern and river drainage — field identification between the four Louisiana species can be difficult.",
      "groups": ["map"],
      "records": 186,
      "months": [1, 9, 32, 40, 13, 24, 23, 8, 10, 23, 3, 4],
      "taxonId": 39849,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Mississippi map turtle",
        "url": "https://en.wikipedia.org/wiki/Mississippi_map_turtle",
        "summary": "The Mississippi map turtle, also known commonly as Kohn's map turtle, is a subspecies of land and water turtle belonging to the family Emydidae. G. p. kohnii is native to the central United States."
      }
    },
    "ouachita_map_turtle": {
      "name": "Ouachita Map Turtle",
      "sci": "Graptemys ouachitensis",
      "family": "Emydidae",
      "length": "3.5–10 in (females much larger)",
      "features": [
        "Prominent, bold yellow blotch on the head located mainly below and behind the eye",
        "Low to moderate central keel on the carapace with dark-edged yellow rings on each scute",
        "Serrated rear carapace margin",
        "Restricted to the Ouachita, Red, and Black River drainages of northern and central Louisiana",
        "Basks readily but is very wary and drops into the water at the slightest disturbance"
      ],
      "habitats": [
        "Rivers of the Ouachita and Red River systems",
        "Oxbow lakes in north Louisiana",
        "Sandbars and log jams for basking"
      ],
      "groups": ["map"],
      "records": 60,
      "months": [0, 1, 3, 7, 7, 10, 5, 2, 6, 17, 6, 0],
      "taxonId": 371940,
      "status": {"iucn": "LC", "louisiana": "S3"},
      "wiki": {
        "title": "Ouachita map turtle",
        "url": "https://en.wikipedia.org/wiki/Ouachita_map_turtle",
        "summary": "The Ouachita map turtle is a species of turtle belonging to the family Emydidae."
      }
    },
    "sabine_map_turtle": {
      "name": "Sabine Map Turtle",
      "sci": "Graptemys sabinensis",
      "family": "Emydidae",
      "length": "3.5–9 in (females much larger)",
      "features": [
        "Large yellow blotch behind the eye that often connects to the neck stripes",
        "Moderate central keel with small dark-bordered blotches on the carapace scutes",
        "Restricted almost entirely to the Sabine and Calcasieu River drainages of western Louisiana and eastern Texas",
        "Formerly considered part of the Mississippi Map Turtle complex; now recognized as a distinct species",
        "Very shy baskers, often on logs far from shore"
      ],
      "habitats": ["Sabine River system", "Calcasieu River system", "Oxbow lakes of far western Louisiana"],
      "note": "A range-restricted western Louisiana endemic (shared only with adjacent east Texas). Not found east of the Calcasieu drainage.",
      "groups": ["map", "rare"],
      "records": 38,
      "months": [0, 1, 3, 6, 6, 6, 2, 1, 3, 11, 1, 0],
      "taxonId": 371941,
      "status": {"louisiana": "S3"},
      "wiki": {
        "title": "Ouachita map turtle",
        "url": "https://en.wikipedia.org/wiki/Ouachita_map_turtle",
        "summary": "The Ouachita map turtle is a species of turtle belonging to the family Emydidae."
      }
    },
    "ringed_map_turtle": {
      "name": "Ringed Map Turtle",
      "sci": "Graptemys oculifera",
      "family": "Emydidae",
      "length": "3–7.5 in (females larger)",
      "features": [
        "Each large carapace scute has a distinctive complete orange or yellow ring — the single best field mark",
        "Prominent central keel forms small spines on the rear scutes in juveniles and males",
        "Restricted entirely to the Pearl River system on the Louisiana–Mississippi border",
        "Federally listed as threatened due to its extremely limited range",
        "Basks on logs and snags, dropping into the water quickly when approached"
      ],
      "habitats": ["Pearl River and major tributaries", "Sandbars and fallen timber in the Pearl River drainage only"],
      "note": "Found nowhere in the world outside the Pearl River drainage. A federally threatened species — never collect or disturb.",
      "groups": ["map", "rare"],
      "records": 125,
      "months": [0, 1, 5, 23, 22, 18, 15, 11, 2, 16, 11, 2],
      "taxonId": 39853,
      "status": {"iucn": "VU", "louisiana": "S2", "us": "T"},
      "wiki": {
        "title": "Ringed map turtle",
        "url": "https://en.wikipedia.org/wiki/Ringed_map_turtle",
        "summary": "The ringed map turtle or ringed sawback is a species of turtle in the family Emydidae endemic to the southern United States."
      }
    },
    "diamondback_terrapin": {
      "name": "Diamondback Terrapin",
      "sci": "Malaclemys terrapin",
      "family": "Emydidae",
      "length": "4–9 in (females larger)",
      "features": [
        "Distinctive concentric growth rings sculpted into each carapace scute, giving a diamond-cut appearance",
        "Pale gray, white, or cream skin heavily speckled with black spots and flecks — unlike any other Louisiana turtle",
        "The only Louisiana turtle adapted to live in brackish, salty coastal water",
        "Strongly hooked upper jaw for crushing snails and other hard-shelled prey",
        "Found only along the immediate coast, never far inland"
      ],
      "habitats": ["Salt marsh and brackish estuaries", "Coastal bays and tidal creeks", "Barrier island marshes"],
      "note": "Louisiana's only brackish-water turtle. Historically depleted by the turtle soup trade and now vulnerable to crab trap drowning; use of turtle excluder devices in traps is encouraged.",
      "groups": ["rare"],
      "records": 117,
      "months": [3, 6, 10, 14, 30, 35, 5, 4, 0, 8, 3, 1],
      "taxonId": 39836,
      "status": {"iucn": "VU", "louisiana": "S2"},
      "wiki": {
        "title": "Diamondback terrapin",
        "url": "https://en.wikipedia.org/wiki/Diamondback_terrapin",
        "summary": "The diamondback terrapin or simply terrapin is a species of terrapin native to the brackish coastal tidal marshes of the East Coast of the United States and the Gulf of Mexico coast, as well as in Bermuda. It belongs to the monotypic genus Malaclemys."
      }
    },
    "chicken_turtle": {
      "name": "Eastern Chicken Turtle",
      "sci": "Deirochelys reticularia",
      "family": "Emydidae",
      "length": "4–10 in",
      "features": [
        "An extremely long, striped neck — proportionally the longest neck of any Louisiana turtle",
        "Carapace has a fine, net-like (reticulated) pattern of pale yellow lines on an olive-brown background",
        "Bold yellow stripes running down the front legs",
        "Smooth, high-domed carapace compared to cooters and sliders",
        "Highly migratory overland between seasonal wetlands; often found moving across roads and fields"
      ],
      "habitats": [
        "Cypress ponds and seasonal wetlands",
        "Ephemeral ponds and ditches",
        "Grassy pond margins",
        "Overland during migration between wetlands"
      ],
      "groups": ["basking"],
      "records": 7,
      "months": [0, 0, 0, 1, 3, 1, 2, 0, 0, 0, 0, 0],
      "taxonId": 39762,
      "status": {"louisiana": "S2"},
      "wiki": {
        "title": "Chicken turtle",
        "url": "https://en.wikipedia.org/wiki/Chicken_turtle",
        "summary": "The chicken turtle is a turtle native to the southeastern United States. It is the only extant member of the genus Deirochelys and is a member of the freshwater marsh turtle family Emydidae. The chicken turtle's scientific name refers to its extremely long neck and distinctive net-like pattern on its upper shell."
      }
    },
    "painted_turtle": {
      "name": "Southern Painted Turtle",
      "sci": "Chrysemys picta dorsalis",
      "family": "Emydidae",
      "length": "4–6 in",
      "features": [
        "Smooth, flattened, and relatively thin carapace",
        "A single wide reddish-orange stripe runs down the center of the back — diagnostic for this subspecies",
        "Red and yellow striping along the outer edge (marginal scutes) of the carapace",
        "Plastron completely plain, unmarked pale yellow — unlike cooters or sliders",
        "Yellow stripes on the head, including a prominent yellow spot behind each eye"
      ],
      "habitats": ["Ponds, ditches, and sloughs", "Slow backwaters and swamps", "Shallow, vegetated water"],
      "groups": ["basking"],
      "records": 63,
      "months": [4, 9, 11, 8, 7, 3, 5, 5, 5, 2, 1, 3],
      "taxonId": 194100,
      "status": {"louisiana": "S5"},
      "wiki": {
        "title": "Southern painted turtle",
        "url": "https://en.wikipedia.org/wiki/Southern_painted_turtle",
        "summary": "The southern painted turtle is a species of turtle in the family Emydidae. It is endemic to the south-central United States."
      }
    },
    "mud_turtle": {
      "name": "Eastern Mud Turtle",
      "sci": "Kinosternon subrubrum",
      "family": "Kinosternidae",
      "length": "3–4.5 in",
      "features": [
        "Small, smooth, unkeeled or very low-keeled carapace, plain olive-brown to nearly black",
        "Plastron is relatively wide with two well-developed hinges (front and rear) allowing it to close more completely than musk turtles",
        "Barbels (small fleshy projections) present on the chin only, not on the throat",
        "Mottled or plain yellowish-brown plastron, sometimes with dark blotches along the seams",
        "Often found walking overland between wetlands, especially after rain"
      ],
      "habitats": [
        "Shallow ponds and ditches",
        "Swamps and wet woodland",
        "Temporary pools",
        "Frequently seen crossing roads or trails"
      ],
      "groups": ["mudmusk"],
      "records": 559,
      "months": [9, 45, 112, 149, 110, 46, 34, 26, 18, 16, 9, 8],
      "taxonId": 39713,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Eastern mud turtle",
        "url": "https://en.wikipedia.org/wiki/Eastern_mud_turtle",
        "summary": "The eastern mud turtle or common mud turtle is a common species of turtle in the family Kinosternidae. The species is endemic to the United States. There are two recognized subspecies."
      }
    },
    "razorback_musk": {
      "name": "Razor-backed Musk Turtle",
      "sci": "Sternotherus carinatus",
      "family": "Kinosternidae",
      "length": "3–5.5 in",
      "features": [
        "A sharply raised, knife-like keel running the length of the carapace — the most pronounced keel of any Louisiana turtle",
        "High-domed, narrow shell in cross-section, almost triangular when viewed head-on",
        "Barbels present on the chin only (not the throat)",
        "Small, narrow, poorly hinged plastron that cannot close tightly",
        "Pale tan to brown carapace, often with dark mottling or streaking"
      ],
      "habitats": [
        "Slow rivers and bayous with sandy or soft bottoms",
        "Oxbow lakes",
        "Areas with submerged logs and debris"
      ],
      "groups": ["mudmusk"],
      "records": 117,
      "months": [7, 4, 9, 23, 19, 14, 8, 10, 7, 13, 1, 5],
      "taxonId": 39708,
      "status": {"louisiana": "S3S4", "iucn": "LC"},
      "wiki": {
        "title": "Razor-backed musk turtle",
        "url": "https://en.wikipedia.org/wiki/Razor-backed_musk_turtle",
        "summary": "The razor-backed musk turtle is a species of turtle in the family Kinosternidae. The species is native to the southern United States. There are no subspecies that are recognized as being valid."
      }
    },
    "stinkpot": {
      "name": "Eastern Musk Turtle (Stinkpot)",
      "sci": "Sternotherus odoratus",
      "family": "Kinosternidae",
      "length": "2–5.5 in",
      "features": [
        "Small, highly domed, smooth to weakly keeled dark olive-brown to black carapace",
        "Two pale yellow stripes run along the head, one above and one below the eye — a useful field mark",
        "Barbels present on BOTH the chin and the throat (unlike the other two small Louisiana species)",
        "Very small, narrow plastron with a poorly developed single hinge that offers little protection",
        "Releases a strong musky odor from scent glands when handled — the source of its common name"
      ],
      "habitats": [
        "Ponds, lakes, and slow streams",
        "Heavily vegetated shallow water",
        "Bottoms with abundant debris and logs"
      ],
      "groups": ["mudmusk"],
      "records": 497,
      "months": [15, 34, 63, 98, 92, 48, 44, 37, 31, 28, 20, 12],
      "taxonId": 39703,
      "status": {"iucn": "LC", "louisiana": "S5"},
      "wiki": {
        "title": "Sternotherus odoratus",
        "url": "https://en.wikipedia.org/wiki/Sternotherus_odoratus",
        "summary": "Sternotherus odoratus is a species of small turtle in the family Kinosternidae. The species is native to southeastern Canada and much of the Eastern United States."
      }
    },
    "spiny_softshell": {
      "name": "Gulf Coast Spiny Softshell",
      "sci": "Apalone spinifera aspera",
      "family": "Trionychidae",
      "length": "5–21 in (females much larger)",
      "features": [
        "Flat, round, leathery (not hard-scuted) carapace, olive to tan with dark spots or blotches, especially in males and juveniles",
        "Long, tubular, pig-like snout used as a snorkel while resting in shallow water",
        "Small, cone-like spiny projections along the leading edge of the carapace (most obvious in adults)",
        "Feet fully webbed with long claws; extremely fast swimmer",
        "Carapace rim rough and sandpapery to the touch near the front edge"
      ],
      "habitats": [
        "Rivers, bayous, and lakes with sandy or soft bottoms",
        "Sandbars for basking and nesting",
        "Buries in mud or sand with only the head exposed"
      ],
      "groups": ["softshell"],
      "records": 20,
      "months": [1, 0, 1, 6, 3, 2, 2, 3, 3, 0, 0, 0],
      "taxonId": 39562,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Gulf Coast spiny softshell turtle",
        "url": "https://en.wikipedia.org/wiki/Gulf_Coast_spiny_softshell_turtle",
        "summary": "The Gulf Coast spiny softshell turtle, a subspecies in the Trionychidae family of softshell turtles, is endemic to the south-eastern United States."
      }
    },
    "smooth_softshell": {
      "name": "Midland Smooth Softshell",
      "sci": "Apalone mutica",
      "family": "Trionychidae",
      "length": "4.5–14 in (females much larger)",
      "features": [
        "Flat, round, leathery carapace like the Spiny Softshell, but the front edge is smooth — no spiny projections",
        "Uniform olive-gray to tan carapace, often with faint mottling but without the bold dark spots of Spiny Softshell",
        "Long pig-like snout for breathing at the surface while mostly submerged",
        "No septal ridge inside the nostrils (present in Spiny Softshell)",
        "Prefers larger, swifter rivers with sandbars more than Spiny Softshell"
      ],
      "habitats": [
        "Large rivers with sand and gravel bottoms",
        "Open sandbars for basking",
        "Swift-flowing water more than still water"
      ],
      "note": "Best separated from the more common Spiny Softshell by the smooth (not spiny) front carapace edge and the lack of dark eye-like spots.",
      "groups": ["softshell", "rare"],
      "records": 17,
      "months": [0, 0, 2, 4, 2, 5, 1, 5, 3, 1, 0, 0],
      "taxonId": 39563,
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Smooth softshell turtle",
        "url": "https://en.wikipedia.org/wiki/Smooth_softshell_turtle",
        "summary": "The smooth softshell turtle is a species of North American softshell turtle in the family Trionychidae. This freshwater species is endemic to the United States, where it inhabits the Mississippi River system, along with other adjoining waterways that empty into the Gulf of Mexico."
      }
    },
    "gopher_tortoise": {
      "name": "Gopher Tortoise",
      "sci": "Gopherus polyphemus",
      "family": "Testudinidae",
      "length": "6–15 in",
      "features": [
        "Very high-domed, smooth, brown to grayish-brown carapace",
        "Front feet flattened and shovel-like, heavily scaled, built for digging",
        "Hind feet stumpy and elephantine, unlike any aquatic Louisiana turtle",
        "Digs extensive burrows, often 10+ feet long, in well-drained sandy soil",
        "Entirely terrestrial and dependent on open, sandy pine habitat with abundant sunlight"
      ],
      "habitats": [
        "Sandy longleaf pine uplands",
        "Open, well-drained sandy soil",
        "Florida parishes of southeastern Louisiana only"
      ],
      "note": "Louisiana's rarest and most range-restricted turtle, found only in a few sandy upland sites in the Florida parishes. State and federally protected — burrows and tortoises must not be disturbed.",
      "groups": ["terrestrial", "rare"],
      "records": 16,
      "months": [0, 1, 2, 3, 4, 4, 1, 2, 0, 0, 0, 0],
      "taxonId": 40085,
      "status": {"louisiana": "S1", "iucn": "CR"},
      "wiki": {
        "title": "Gopher tortoise",
        "url": "https://en.wikipedia.org/wiki/Gopher_tortoise",
        "summary": "The gopher tortoise is a species of tortoise in the family Testudinidae. The species is native to the Southeastern United States. The gopher tortoise is seen as a keystone species because it digs burrows that provide shelter for at least 360 other animal species."
      }
    }
  },
  "key": {
    "root": {
      "q": "Was this turtle found on dry land, away from water — not swimming, floating, or basking at the water's edge?",
      "tip": "Nesting females of aquatic species sometimes cross roads or fields in late spring to lay eggs, but a fully terrestrial lifestyle in Louisiana is essentially limited to box turtles and the rare Gopher Tortoise. If you found the turtle actually in or right at the water, choose B even if it was resting on a muddy bank.",
      "choices": [
        {"text": "On dry land, well away from water — terrestrial", "next": "terrestrial_id", "photo": "box_turtle"},
        {"text": "In water, or right at the water's edge", "next": "shell_texture", "photo": "slider"}
      ]
    },
    "terrestrial_id": {
      "q": "Are the front feet flattened and shovel-like for digging, with elephant-like, stumpy hind feet, and a very tall, smooth dome-shaped shell?",
      "tip": "The Gopher Tortoise is Louisiana's only true tortoise — a burrowing specialist of sandy pine uplands in the Florida parishes, with unmistakable elephantine feet built for digging. The Three-toed Box Turtle is smaller, has normal turtle feet (not flattened or elephantine), and lives in moist woodland rather than dry sandy uplands.",
      "choices": [
        {"text": "Shovel-like front feet; elephantine hind feet; very tall dome — burrowing specialist", "species": "gopher_tortoise", "photo": "gopher_tortoise"},
        {"text": "Normal turtle feet; moderately domed hinged shell; moist woodland", "species": "box_turtle", "photo": "box_turtle"}
      ]
    },
    "shell_texture": {
      "q": "Is the shell soft, flat, and leathery — with no hard scutes (plates) — and does the turtle have a long, pig-like snorkel nose?",
      "tip": "Softshell turtles (family Trionychidae) have a completely different shell structure from all other Louisiana turtles: flexible, rubbery skin covers the bones with no separate horny scutes, the carapace is pancake-flat and round, and the snout is drawn out into a long fleshy snorkel. No other Louisiana turtle resembles them.",
      "choices": [
        {"text": "Soft, flat, leathery shell; long pig-like snorkel nose", "next": "softshell_id", "photo": "spiny_softshell"},
        {"text": "Hard shell with normal scutes (plates)", "next": "big_hardshell_check", "photo": "snapping_turtle"}
      ]
    },
    "softshell_id": {
      "q": "Does the leading (front) edge of the carapace have small spiny or cone-like projections, and does it feel rough or sandpapery there (especially in adults)?",
      "tip": "Spiny Softshells have small conical tubercles along the front edge of the carapace and a ridge (septum) inside each nostril. Smooth Softshells lack both features — the front carapace margin is completely smooth to the touch and the nostrils are simple without an internal ridge. Smooth Softshells also favor larger, swifter rivers with sandbars.",
      "choices": [
        {"text": "Small spiny projections on front shell edge; rough near the front margin", "species": "spiny_softshell", "photo": "spiny_softshell"},
        {"text": "Front shell edge completely smooth; no spiny projections", "species": "smooth_softshell", "photo": "smooth_softshell"}
      ]
    },
    "big_hardshell_check": {
      "q": "Is the turtle large and fierce-looking, with a saw-toothed tail nearly as long as the carapace, three low ridges down the back, and a small cross-shaped plastron that leaves much of the body exposed?",
      "tip": "Snapping turtles (family Chelydridae) are unmistakable once you know the combination: a very long saw-edged tail, a reduced plastron that cannot protect the sides of the body, and a large head that cannot be withdrawn. All other Louisiana hard-shelled turtles have a much larger plastron relative to the carapace and a proportionally shorter tail.",
      "choices": [
        {"text": "Long saw-toothed tail; tiny cross-shaped plastron; can't withdraw fully", "next": "snapper_id", "photo": "snapping_turtle"},
        {"text": "Tail proportionally short; plastron large, covering most of the body", "next": "small_hinged", "photo": "mud_turtle"}
      ]
    },
    "snapper_id": {
      "q": "Does the carapace have three tall, pronounced, dinosaur-like ridges even in a large adult, an enormous head, and strongly hooked jaws — and if the mouth is open, is a pink worm-like lure visible on the tongue?",
      "tip": "The Alligator Snapping Turtle is North America's largest freshwater turtle, with three permanently tall carapace ridges and a built-in fish lure on its tongue. The Common Snapping Turtle's three ridges are much lower and often nearly flatten out in large adults, its head is proportionally smaller, and it has no tongue lure.",
      "choices": [
        {"text": "Three tall ridges persist in adults; huge head; worm-like tongue lure", "species": "alligator_snapper", "photo": "alligator_snapper"},
        {"text": "Ridges lower, often flattening with age; smaller head; no tongue lure", "species": "snapping_turtle", "photo": "snapping_turtle"}
      ]
    },
    "small_hinged": {
      "q": "Is the turtle small (typically under about 5.5 inches), highly domed, and does the plastron have only a narrow, poorly developed hinge with fleshy barbels on the chin?",
      "tip": "Mud and musk turtles (family Kinosternidae) are Louisiana's smallest hard-shelled turtles — highly domed, with small, narrow plastrons that offer only partial protection, and chin barbels used to feel for food on the bottom. The larger pond turtles below (cooters, sliders, map turtles, painted turtles, chicken turtles, and terrapins) have wide, well-developed plastrons without a narrow hinge and no chin barbels.",
      "choices": [
        {"text": "Small; highly domed; narrow plastron with weak hinge; chin barbels", "next": "mudmusk_id", "photo": "stinkpot"},
        {"text": "Larger; wide flat plastron; no chin barbels", "next": "emydid_group", "photo": "slider"}
      ]
    },
    "mudmusk_id": {
      "q": "Does the carapace have a sharply raised, knife-like ridge (keel) running its entire length, giving the shell a triangular cross-section?",
      "tip": "The Razor-backed Musk Turtle has the most extreme keel of any Louisiana turtle — high, thin, and blade-like, making the shell look almost triangular when viewed head-on. Common Musk Turtles and Eastern Mud Turtles both have much lower, rounder shells without this sharp ridge.",
      "choices": [
        {"text": "Sharp, blade-like keel; triangular shell cross-section", "species": "razorback_musk", "photo": "razorback_musk"},
        {"text": "Shell smoothly rounded or with only a low keel — not blade-like", "next": "mudmusk_id2", "photo": "stinkpot"}
      ]
    },
    "mudmusk_id2": {
      "q": "Are there fleshy barbels on BOTH the chin and the throat, two pale stripes on the side of the head, and does the turtle release a strong musky odor when handled?",
      "tip": "The Eastern Musk Turtle (Stinkpot) is the only small Louisiana turtle with barbels on the throat as well as the chin, and it is famous for the strong-smelling musk it releases in self-defense. The Eastern Mud Turtle has barbels only on the chin, no throat barbels, a wider and better-hinged plastron with two functional hinges (front and rear), and little to no odor.",
      "choices": [
        {"text": "Barbels on chin AND throat; strong musky odor; two head stripes", "species": "stinkpot", "photo": "stinkpot"},
        {"text": "Barbels on chin only; wider plastron with two working hinges; little odor", "species": "mud_turtle", "photo": "mud_turtle"}
      ]
    },
    "emydid_group": {
      "q": "Does the turtle live in salty or brackish coastal marsh, with pale gray or white skin covered in dark speckling and concentric growth rings sculpted into each large scute?",
      "tip": "The Diamondback Terrapin is Louisiana's only turtle adapted to brackish and salt water, and its pale speckled skin and sculpted, diamond-cut shell scutes are found on no other Louisiana species. All the following couplets describe freshwater turtles that are never found in salty coastal marsh.",
      "choices": [
        {"text": "Brackish coastal marsh; pale speckled skin; sculpted diamond-cut scutes", "species": "diamondback_terrapin", "photo": "diamondback_terrapin"},
        {"text": "Freshwater pond, lake, or river habitat", "next": "neck_length", "photo": "slider"}
      ]
    },
    "neck_length": {
      "q": "Is the neck unusually long — nearly as long as the carapace when fully extended — with bold yellow stripes, and does the carapace show a fine net-like (reticulated) pattern of pale lines?",
      "tip": "The Eastern Chicken Turtle has a strikingly long, striped neck used to snorkel-breathe while the body stays submerged, plus a distinctive web-like pattern of pale lines across the carapace. No other Louisiana pond turtle has a neck anywhere near this long relative to its body.",
      "choices": [
        {"text": "Very long striped neck; net-like pattern on shell", "species": "chicken_turtle", "photo": "chicken_turtle"},
        {"text": "Neck of normal proportions for a pond turtle", "next": "keel_bumps", "photo": "painted_turtle"}
      ]
    },
    "keel_bumps": {
      "q": "As an adult, does the carapace show a distinct row of bumps, knobs, or a raised central ridge (most pronounced in females), along with a saw-toothed rear shell margin and bold pale markings behind the eye?",
      "tip": "Map turtles (genus Graptemys) get their name from the fine map-like lines on the carapace and typically develop knobs or a keel along the spine, especially in the much larger females, plus a saw-toothed rear carapace edge. Cooters, sliders, painted turtles, and chicken turtles all have smoother-edged, unkeeled or only weakly keeled shells as adults.",
      "choices": [
        {"text": "Central knobs/keel; saw-toothed rear shell edge; bold eye markings", "next": "map_turtle_id", "photo": "miss_map_turtle"},
        {"text": "Shell smooth-edged; no prominent central knobs", "next": "plain_or_marked", "photo": "painted_turtle"}
      ]
    },
    "plain_or_marked": {
      "q": "Is the plastron completely plain, unmarked yellow, and is the carapace thin, smooth, and relatively flat with red or orange markings along its outer edge?",
      "tip": "The Southern Painted Turtle is Louisiana's only pond turtle with a completely unmarked plastron and red-orange marginal markings on a flattened shell. River Cooters and Sliders both typically show at least some dark markings along the plastron seams and have more domed, thicker shells.",
      "choices": [
        {"text": "Plastron completely plain yellow; red-orange marginal shell markings", "species": "painted_turtle", "photo": "painted_turtle"},
        {"text": "Plastron shows at least some dark markings; more domed shell", "next": "cooter_slider", "photo": "slider"}
      ]
    },
    "cooter_slider": {
      "q": "Is there a solid, bold red or orange patch (not just a thin stripe) directly behind each eye?",
      "tip": "The Pond Slider is named for the bold red ear patch behind each eye (though this can fade or darken in very old males). River Cooters lack a solid red patch — instead they show yellow stripes behind the eye, have small notches (cusps) on the upper jaw, and dark markings that trace the plastron's scute seams.",
      "choices": [
        {"text": "Bold solid red or orange patch directly behind the eye", "species": "slider", "photo": "slider"},
        {"text": "Yellow stripes behind eye (no solid red patch); notched upper jaw", "species": "river_cooter", "photo": "river_cooter"}
      ]
    },
    "map_turtle_id": {
      "q": "Does each large carapace scute have a complete, distinct orange or yellow ring around it, and is the turtle from the Pearl River drainage on the Louisiana–Mississippi border?",
      "tip": "The Ringed Map Turtle is found nowhere on Earth outside the Pearl River system, and its complete orange rings on every scute are unlike the pattern of any other Louisiana map turtle. It is federally listed as threatened. If you are not in the Pearl River drainage, this is very unlikely to be the species.",
      "choices": [
        {"text": "Complete orange/yellow ring on every scute; Pearl River drainage only", "species": "ringed_map_turtle", "photo": "ringed_map_turtle"},
        {"text": "No complete scute rings; other river drainage", "next": "map_turtle_id2", "photo": "miss_map_turtle"}
      ]
    },
    "map_turtle_id2": {
      "q": "Is there a large, bold yellow or orange blotch on the side of the head — either behind the eye or below/under it — rather than just a thin crescent or stripe?",
      "tip": "The Mississippi Map Turtle, Louisiana's most widespread map turtle, has only a narrow yellow crescent or stripe behind the eye, not a large bold blotch. The Ouachita and Sabine Map Turtles both have a large, obvious head blotch, and are separated from each other mainly by its exact position and by river drainage.",
      "choices": [
        {"text": "Large bold head blotch present", "next": "map_turtle_id3", "photo": "ouachita_map_turtle"},
        {"text": "Only a narrow yellow crescent or stripe behind the eye — no large blotch", "species": "miss_map_turtle", "photo": "miss_map_turtle"}
      ]
    },
    "map_turtle_id3": {
      "q": "Is the large head blotch located mainly below and behind the eye, close to the jaw, and is the turtle from the Ouachita, Red, or Black River drainages of northern or central Louisiana?",
      "tip": "Ouachita Map Turtles have their head blotch positioned low, near the jaw, and are restricted to the Ouachita, Red, and Black River systems. Sabine Map Turtles have a head blotch that sits more behind the eye and often connects to the neck stripes, and are restricted instead to the Sabine and Calcasieu River drainages of far western Louisiana. Range is often the most reliable way to separate these two.",
      "choices": [
        {"text": "Blotch low, near the jaw; Ouachita/Red/Black River drainages", "species": "ouachita_map_turtle", "photo": "ouachita_map_turtle"},
        {"text": "Blotch more behind the eye, connecting to neck stripes; Sabine/Calcasieu drainages", "species": "sabine_map_turtle", "photo": "sabine_map_turtle"}
      ]
    }
  }
};
