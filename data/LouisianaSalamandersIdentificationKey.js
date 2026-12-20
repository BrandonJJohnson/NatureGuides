/* Salamanders of Louisiana: the dataset LouisianaSalamandersIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaSalamandersIdentificationKey",
  "pageTitle": "Louisiana Salamander Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 24 species of Louisiana salamanders, with habitats, features, and iNaturalist data.",
  "title": "Salamanders of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any salamander you encounter",
  "tabLabel": "Key Out a Salamander",
  "introTitle": "Identify Your Salamander",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. Louisiana has 24 salamander species ranging from tiny lungless plethodontids to giant amphiumas exceeding three feet. Observe limb size, toe count, skin texture, and pattern carefully before starting.",
  "introNote": "All Louisiana salamanders are native. No introduced species are established. Several species (amphiumas, sirens) are aquatic and may be encountered by fishermen or in traps. All salamanders are harmless to handle, though some produce mildly toxic skin secretions.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Aquatic Forms", "group": "aquatic"},
    {"label": "Mole Salamanders", "group": "mole"},
    {"label": "Lungless (Plethodontidae)", "group": "pleth"},
    {"label": "Rare in LA", "group": "rare"}
  ],
  "againLabel": "Key Another Salamander",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 26718, "placeId": 27},
  "resources": ["amphibiaweb"],
  "card": {
    "title": "Salamanders",
    "description": "Browse and identify the 24 salamander species of Louisiana with habitat, feature, and iNaturalist data.",
    "cover": "spotted_sal"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-19",
  "monthBaseline": [28995, 35923, 80745, 156117, 96650, 69783, 73261, 64224, 62565, 67935, 46700, 34712],
  "species": {
    "western_siren": {
      "name": "Western Lesser Siren",
      "sci": "Siren nettingi",
      "family": "Sirenidae",
      "length": "7–25 in",
      "features": [
        "Only two tiny front limbs — hind legs entirely absent",
        "Large bushy red-brown external gills retained throughout life",
        "Eel-like body; olive-gray to dark brown above with paler sides",
        "4 toes on each tiny front limb",
        "Emits audible yelps when disturbed; survives drought buried in mud cocoon"
      ],
      "habitats": [
        "Shallow vegetated swamps and marshes",
        "Bayous and sluggish streams",
        "Rice paddies and flooded agricultural fields",
        "Statewide in lowland Louisiana"
      ],
      "note": "Louisiana's only siren species. Can survive months of drought by secreting a mucus cocoon and aestivating buried in mud. Often mistaken for an eel by fishermen.",
      "groups": ["aquatic"],
      "records": 99,
      "months": [8, 15, 16, 14, 6, 7, 3, 10, 3, 6, 4, 11],
      "taxonId": 1462598,
      "wiki": {
        "title": "Lesser siren",
        "url": "https://en.wikipedia.org/wiki/Lesser_siren",
        "summary": "The lesser siren is a species of aquatic salamander native to the eastern United States and northern Mexico. They are referred to by numerous common names, including two-legged eel, dwarf siren, and mud eel."
      }
    },
    "three_amphiuma": {
      "name": "Three-toed Amphiuma",
      "sci": "Amphiuma tridactylum",
      "family": "Amphiumidae",
      "length": "18–46 in",
      "features": [
        "Louisiana's longest salamander — regularly exceeds 3 feet; record over 4 feet",
        "3 tiny toes on each vestigial limb — the key field mark",
        "Eel-like; smooth gray to black skin; fully aquatic",
        "Highly aggressive; delivers a painful bite — handle with caution",
        "Nocturnal; moves overland across land during heavy rain"
      ],
      "habitats": [
        "Swamps, bayous, and muddy streams statewide",
        "Rice paddies and agricultural canals",
        "Cypress swamps and ponds",
        "One of Louisiana's most common large salamanders"
      ],
      "note": "Commonly encountered by crawfish trappers and catfish fishermen. The bite is strong and should be respected. A Louisiana ecological icon.",
      "groups": ["aquatic"],
      "records": 251,
      "months": [8, 23, 48, 61, 50, 15, 12, 14, 4, 14, 8, 12],
      "taxonId": 26799,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Amphiuma tridactylum",
        "url": "https://en.wikipedia.org/wiki/Amphiuma_tridactylum",
        "summary": "Amphiuma tridactylum, the three-toed amphiuma, is a species of aquatic salamander native to the Southeastern United States."
      }
    },
    "two_amphiuma": {
      "name": "Two-toed Amphiuma",
      "sci": "Amphiuma means",
      "family": "Amphiumidae",
      "length": "13–30 in",
      "features": [
        "2 tiny toes on each vestigial limb — distinguishes it from Three-toed Amphiuma",
        "Slender eel-like body; gray to brownish above",
        "Less common in Louisiana than Three-toed Amphiuma",
        "Fully aquatic; prefers slow muddy water",
        "Also bites when handled; treat with same caution as Three-toed"
      ],
      "habitats": [
        "Swamps, marshes, and slow streams in SE Louisiana",
        "Florida parishes — Tangipahoa, St. Tammany, and adjacent parishes",
        "Rice paddies and sluggish canals"
      ],
      "note": "Louisiana populations are largely confined to the Florida parishes (southeastern Louisiana). Far less frequently observed than the Three-toed Amphiuma.",
      "groups": ["aquatic", "rare"],
      "records": 11,
      "months": [8, 24, 48, 62, 52, 17, 12, 14, 4, 17, 10, 13],
      "taxonId": 26796,
      "status": {"louisiana": "S3S4", "iucn": "LC"},
      "wiki": {
        "title": "Two-toed amphiuma",
        "url": "https://en.wikipedia.org/wiki/Two-toed_amphiuma",
        "summary": "The two-toed amphiuma is an aquatic salamander widely distributed in the southeastern United States. It is commonly, but incorrectly, called \"congo snake\", \"conger eel\" or the \"blind eel\"."
      }
    },
    "gulf_waterdog": {
      "name": "Gulf Coast Waterdog",
      "sci": "Necturus beyeri",
      "family": "Proteidae",
      "length": "6–8.5 in",
      "features": [
        "Permanently larval — bushy external gills retained for life; never metamorphoses",
        "Dark stripe from snout through eye to gills — key field mark",
        "4 well-developed limbs with 4 toes each",
        "Brown to reddish-brown with scattered dark spots",
        "Requires clean, clear water — absent from degraded streams"
      ],
      "habitats": [
        "Small to medium streams with rocky or gravelly substrate",
        "Spring-fed creeks in central and southern Louisiana",
        "Under rocks and submerged debris"
      ],
      "note": "A sensitive species and indicator of water quality. Found in streams with clean, well-oxygenated water. Report sightings — few iNaturalist records exist for Louisiana.",
      "groups": ["aquatic", "rare"],
      "records": 15,
      "months": [0, 3, 2, 0, 2, 1, 0, 0, 0, 1, 3, 4],
      "taxonId": 27690,
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Western waterdog",
        "url": "https://en.wikipedia.org/wiki/Western_waterdog",
        "summary": "The western waterdog is a species of aquatic salamander in the family Proteidae. It is endemic to the deep South, where it occurs in Alabama, Louisiana, Mississippi, and Texas."
      }
    },
    "red_river_mudpuppy": {
      "name": "Red River Mudpuppy",
      "sci": "Necturus louisianensis",
      "family": "Proteidae",
      "length": "6–11 in",
      "features": [
        "Bushy external gills retained for life — permanently aquatic",
        "Heavily spotted with dark spots on reddish-brown background",
        "No dark eye stripe (unlike Gulf Coast Waterdog)",
        "Found only in the Red River drainage of NW Louisiana",
        "4 toes on each of 4 well-developed limbs"
      ],
      "habitats": [
        "Red River and its larger tributaries",
        "NW Louisiana — Caddo, Bossier, Red River parishes",
        "Larger rivers with sandy or muddy bottoms"
      ],
      "note": "Restricted to the Red River drainage in Louisiana. Sometimes treated as a subspecies of the Common Mudpuppy (N. maculosus). Any sighting should be photographed and reported.",
      "groups": ["aquatic", "rare"],
      "records": 10,
      "months": [1, 3, 1, 1, 0, 0, 0, 1, 0, 0, 2, 1],
      "taxonId": 476947,
      "status": {"louisiana": "S3", "iucn": "LC"},
      "wiki": {
        "title": "Red River waterdog",
        "url": "https://en.wikipedia.org/wiki/Red_River_waterdog",
        "summary": "The Red River mudpuppy, also called Louisiana waterdog or Red River waterdog, is a subspecies of aquatic salamander in the family Proteidae."
      }
    },
    "eastern_newt": {
      "name": "Eastern Newt",
      "sci": "Notophthalmus viridescens",
      "family": "Salamandridae",
      "length": "2.5–5.5 in",
      "features": [
        "Three life stages: aquatic larva → terrestrial red eft → aquatic adult",
        "Adults olive-green to yellow-brown with red spots ringed in black along sides",
        "Terrestrial efts bright orange-red — highly toxic skin secretions",
        "Rough or granular skin texture — unique among Louisiana salamanders",
        "Adult stage typically aquatic in ponds; efts roam land for 1–3 years"
      ],
      "habitats": [
        "Ponds, lakes, and quiet streams (aquatic adults)",
        "Forest floors and upland areas (terrestrial efts)",
        "Common in northern Louisiana; less frequent southward"
      ],
      "note": "Louisiana's only salamander with rough skin. The bright red eft coloration is aposematic — a warning to predators of toxic skin secretions. Central Newt subspecies (N. v. louisianensis) occurs in Louisiana.",
      "groups": ["aquatic"],
      "records": 381,
      "months": [25, 39, 41, 66, 32, 44, 30, 18, 6, 47, 42, 24],
      "taxonId": 27805,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Eastern newt",
        "url": "https://en.wikipedia.org/wiki/Eastern_newt",
        "summary": "The eastern newt is a common newt of eastern North America. It frequents small lakes, ponds, vernal ponds and streams or nearby wooded areas. The eastern newt produces tetrodotoxin, which makes the species unpalatable to predatory fish and crayfish."
      }
    },
    "marbled_sal": {
      "name": "Marbled Salamander",
      "sci": "Ambystoma opacum",
      "family": "Ambystomatidae",
      "length": "3.5–5 in",
      "features": [
        "Bold white (males) or gray (females) crossbands on jet-black body — unmistakable",
        "Medium-sized, stocky body with broad head",
        "Fall breeder: lays eggs on land in dry pond basins before winter rains",
        "Female guards eggs at nest site until rains flood the basin",
        "Stout and smooth-skinned; moves slowly"
      ],
      "habitats": [
        "Hardwood and mixed forests",
        "Upland slopes and floodplain edges",
        "Widespread across north and central Louisiana"
      ],
      "note": "One of Louisiana's most recognizable salamanders. Breeds in autumn (October–November), earlier than all other Ambystoma. Eggs hatch when winter rains arrive and flood the nest site.",
      "groups": ["mole"],
      "records": 203,
      "months": [30, 50, 24, 30, 2, 4, 3, 0, 3, 19, 33, 23],
      "taxonId": 26736,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Marbled salamander",
        "url": "https://en.wikipedia.org/wiki/Marbled_salamander",
        "summary": "The marbled salamander is a species of mole salamander found in the eastern United States."
      }
    },
    "spotted_sal": {
      "name": "Spotted Salamander",
      "sci": "Ambystoma maculatum",
      "family": "Ambystomatidae",
      "length": "6–9.5 in",
      "features": [
        "Two irregular rows of vivid yellow spots on dark gray to black body",
        "Large, robust body — one of Louisiana's bigger surface-active salamanders",
        "Winter explosive breeder at vernal pools (December–February)",
        "Adults spend most of the year underground; rarely seen except at breeding pools",
        "Communal egg masses deposited in temporary woodland ponds"
      ],
      "habitats": [
        "Mixed hardwood and pine forests",
        "Near vernal pools and woodland ponds",
        "Widespread in northern and central Louisiana"
      ],
      "note": "Spotted Salamanders often breed in mass aggregations at temporary woodland pools during the first warm rains of late winter. Egg masses may contain symbiotic green algae.",
      "groups": ["mole"],
      "records": 121,
      "months": [27, 61, 7, 6, 2, 2, 0, 1, 0, 2, 3, 10],
      "taxonId": 26790,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Spotted salamander",
        "url": "https://en.wikipedia.org/wiki/Spotted_salamander",
        "summary": "The spotted salamander, also known commonly as the yellow-spotted salamander, is a species of mole salamander in the family Ambystomatidae. The species is native to the eastern United States and Canada. It is the state amphibian of Ohio and South Carolina."
      }
    },
    "mole_sal": {
      "name": "Mole Salamander",
      "sci": "Ambystoma talpoideum",
      "family": "Ambystomatidae",
      "length": "3.5–5 in",
      "features": [
        "Stocky, broad-headed; gray to brown with faint lighter flecking on sides",
        "Large head-to-body ratio — head appears disproportionately wide",
        "Some Louisiana populations permanently neotenic (retain larval gills in ponds)",
        "Winter to early spring breeder",
        "Often found under logs in forests near ponds"
      ],
      "habitats": [
        "Pine flatwoods and hardwood forests near seasonal wetlands",
        "Cypress ponds and temporary pools",
        "Across Louisiana"
      ],
      "note": "Louisiana populations often include neotenic adults — sexually mature individuals that retain larval external gills. Commonly confused with Small-mouthed Salamander; check snout shape.",
      "groups": ["mole"],
      "records": 35,
      "months": [8, 3, 5, 8, 3, 1, 1, 0, 0, 2, 1, 7],
      "taxonId": 26737,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Ambystoma talpoideum",
        "url": "https://en.wikipedia.org/wiki/Ambystoma_talpoideum",
        "summary": "Ambystoma talpoideum, the mole salamander, is a species of salamander found in much of the eastern and central United States, from Florida to Texas, north to Illinois, east to Kentucky, with isolated populations in Virginia and Indiana."
      }
    },
    "smallmouth_sal": {
      "name": "Small-mouthed Salamander",
      "sci": "Ambystoma texanum",
      "family": "Ambystomatidae",
      "length": "4.5–7 in",
      "features": [
        "Distinctly small narrow mouth and blunt snout — the key field mark",
        "Gray to brownish with small whitish flecks or mottling on sides",
        "Snout noticeably blunt; mouth clearly undersized for the head",
        "Early spring breeder in temporary pools and flooded areas",
        "Limbs relatively small"
      ],
      "habitats": [
        "River bottomlands and floodplains",
        "Upland forest margins in western and central Louisiana",
        "Temporary pools and ditches"
      ],
      "note": "The blunt snout and conspicuously undersized mouth are the definitive field marks. Can hybridize with other Ambystoma. Mainly found in western Louisiana.",
      "groups": ["mole"],
      "records": 16,
      "months": [3, 5, 3, 1, 0, 0, 0, 0, 0, 1, 2, 1],
      "taxonId": 26745,
      "status": {"iucn": "LC", "louisiana": "S3"},
      "wiki": {
        "title": "Small-mouth salamander",
        "url": "https://en.wikipedia.org/wiki/Small-mouth_salamander",
        "summary": "The small-mouth salamander is a species of mole salamander found in the central United States, from the Great Lakes region in Michigan to Nebraska, south to Texas, and east to Tennessee, with a population in Canada, in Pelee, Ontario."
      }
    },
    "tiger_sal": {
      "name": "Eastern Tiger Salamander",
      "sci": "Ambystoma tigrinum",
      "family": "Ambystomatidae",
      "length": "7–13 in",
      "features": [
        "North America's largest land-dwelling salamander",
        "Yellow, olive, or brownish bars and blotches on dark body",
        "Very stout body; broad rounded head",
        "Extremely rare in Louisiana — only 1 verified iNaturalist record",
        "A species of western and Great Plains affinity; marginal in Louisiana"
      ],
      "habitats": [
        "Western edge of Louisiana (if present)",
        "Prairie and upland habitats",
        "Possible near western parish borders"
      ],
      "note": "Extremely rare in Louisiana — only 1 research-grade iNaturalist record for the state. Could be confused with a large Spotted Salamander. Document with photos if found.",
      "groups": ["mole", "rare"],
      "records": 1,
      "months": [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 26749,
      "status": {"louisiana": "S1", "iucn": "LC"},
      "wiki": {
        "title": "Tiger salamander",
        "url": "https://en.wikipedia.org/wiki/Tiger_salamander",
        "summary": "The tiger salamander, or eastern tiger salamander, is a species of mole salamander and one of the largest terrestrial salamanders in North America."
      }
    },
    "ms_slimy": {
      "name": "Mississippi Slimy Salamander",
      "sci": "Plethodon mississippi",
      "family": "Plethodontidae",
      "length": "4.5–8 in",
      "features": [
        "Large, sleek, lead-gray to blue-black with scattered white or brassy flecks",
        "Produces copious sticky slime when handled — difficult to hold",
        "No lungs — breathes entirely through moist skin and mouth lining",
        "Direct development: eggs hatch as miniature adults (no aquatic larval stage)",
        "Costal grooves (vertical furrows) visible along the sides"
      ],
      "habitats": [
        "Hardwood and mixed forest floors east of the Mississippi River",
        "Under rocks, logs, and leaf litter",
        "Hillsides and ravines with moist forest"
      ],
      "note": "Louisiana's most frequently observed plethodontid. Restricted to east of the Mississippi River. The sticky slime is both defensive and used in chemical communication.",
      "groups": ["pleth"],
      "records": 175,
      "months": [13, 38, 31, 26, 14, 1, 3, 1, 2, 6, 18, 27],
      "taxonId": 27160,
      "status": {"louisiana": "SNR"},
      "wiki": {
        "title": "Mississippi slimy salamander",
        "url": "https://en.wikipedia.org/wiki/Mississippi_slimy_salamander",
        "summary": "The Mississippi slimy salamander is a species of terrestrial plethodontid salamander found throughout most of the U.S. state of Mississippi, western Alabama, western Tennessee, far western Kentucky, and eastern Louisiana. The Mississippi slimy salamander is part of the larger slimy salamander complex."
      }
    },
    "la_slimy": {
      "name": "Louisiana Slimy Salamander",
      "sci": "Plethodon kisatchie",
      "family": "Plethodontidae",
      "length": "4–7 in",
      "features": [
        "Very similar to Mississippi Slimy Salamander — best separated by range",
        "Lead-gray to black with white or silvery flecks",
        "Louisiana endemic — found only in the Kisatchie area of central Louisiana",
        "Also produces copious mucus when handled",
        "Costal grooves present; lungless"
      ],
      "habitats": [
        "Pine-hardwood upland forests of Rapides and Natchitoches parishes",
        "Kisatchie National Forest and surrounding uplands",
        "Under logs and rocks in mesic forest"
      ],
      "note": "A Louisiana endemic first described from Kisatchie National Forest. Nearly identical to P. mississippi but geographically isolated west of the Mississippi River in central Louisiana uplands.",
      "groups": ["pleth"],
      "records": 13,
      "months": [4, 5, 0, 1, 2, 0, 0, 0, 0, 0, 0, 1],
      "taxonId": 27155,
      "status": {"louisiana": "S1", "iucn": "LC"},
      "wiki": {
        "title": "Louisiana slimy salamander",
        "url": "https://en.wikipedia.org/wiki/Louisiana_slimy_salamander",
        "summary": "The Louisiana slimy salamander is a species of salamander in the family Plethodontidae. It is endemic to the United States where it is only known from northern Louisiana and southern Arkansas. Its natural habitat is hardwood forests."
      }
    },
    "redbacked": {
      "name": "Southern Red-backed Salamander",
      "sci": "Plethodon serratus",
      "family": "Plethodontidae",
      "length": "2.5–5 in",
      "features": [
        "Red or reddish-orange stripe down the center of the back — the key field mark",
        "Leadback morph also occurs — uniformly dark without the dorsal stripe",
        "Small, slender body; 18–20 costal grooves",
        "No lungs; breathes entirely through moist skin",
        "Lays eggs on land; hatchlings emerge as miniature adults"
      ],
      "habitats": ["Pine and mixed upland forest", "Shaded hillsides and ravines", "Northern and central Louisiana"],
      "note": "The red dorsal stripe is diagnostic for the red-backed morph. The 'leadback' morph is uniformly dark gray and resembles small slimy salamanders — count costal grooves (18–20) if uncertain.",
      "groups": ["pleth"],
      "records": 33,
      "months": [13, 11, 0, 0, 0, 0, 0, 0, 0, 0, 1, 8],
      "taxonId": 27166,
      "status": {"louisiana": "S1", "iucn": "LC"},
      "wiki": {
        "title": "Southern red-backed salamander",
        "url": "https://en.wikipedia.org/wiki/Southern_red-backed_salamander",
        "summary": "The southern red-backed salamander is a species of salamander endemic to the United States."
      }
    },
    "websters": {
      "name": "Webster's Salamander",
      "sci": "Plethodon websteri",
      "family": "Plethodontidae",
      "length": "3–4.5 in",
      "features": [
        "Small plethodontid with scattered white spots on dark gray-black body",
        "Generally fewer and smaller white flecks than Mississippi Slimy Salamander",
        "Found in western Florida parishes of Louisiana — very limited range",
        "Costal grooves visible; lungless",
        "Resembles Mississippi Slimy Salamander but smaller with different spot pattern"
      ],
      "habitats": [
        "Upland hardwood forest in SE Louisiana (Florida parishes)",
        "Under rocks and logs on forested hillsides",
        "Tangipahoa and St. Tammany parish area"
      ],
      "note": "Rare in Louisiana with only 1 iNaturalist research-grade record. Found in the western Florida parishes in moist forested uplands. Any confirmed record is significant — document carefully.",
      "groups": ["pleth", "rare"],
      "records": 1,
      "months": [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 27142,
      "status": {"iucn": "LC", "louisiana": "S1"},
      "wiki": {
        "title": "Webster's salamander",
        "url": "https://en.wikipedia.org/wiki/Webster's_salamander",
        "summary": "The Webster's salamander is a species of salamander in the family Plethodontidae. It is endemic to the southeast United States, in patchy and disjunct lowland subpopulations ranging from South Carolina to Louisiana."
      }
    },
    "dwarf_sal": {
      "name": "Western Dwarf Salamander",
      "sci": "Eurycea paludicola",
      "family": "Plethodontidae",
      "length": "2–3.5 in",
      "features": [
        "Only 4 toes on the hind feet — the critical field mark (most salamanders have 5)",
        "Small and slender; yellowish-tan to brown with a dark lateral stripe",
        "Belly yellowish without bold black spots",
        "One of Louisiana's most abundant salamanders overall",
        "Semi-aquatic to fully terrestrial; found in leaf litter and wetland edges"
      ],
      "habitats": [
        "Swamp and marsh edges statewide",
        "Wet forest floor and bottomlands",
        "Ditches and wet prairies",
        "Very common in southern Louisiana"
      ],
      "note": "The 4-toed hind foot is the definitive field mark — count carefully. Despite its small size, one of the most frequently observed salamanders in Louisiana, particularly in swampy southern parishes.",
      "groups": ["pleth"],
      "records": 322,
      "months": [35, 62, 59, 24, 14, 9, 7, 18, 10, 29, 48, 37],
      "taxonId": 555245,
      "status": {"louisiana": "SNR", "iucn": "LC"},
      "wiki": {
        "title": "Western dwarf salamander",
        "url": "https://en.wikipedia.org/wiki/Western_dwarf_salamander",
        "summary": "The western dwarf salamander is species of salamander native to the southern United States."
      }
    },
    "threeline": {
      "name": "Three-lined Salamander",
      "sci": "Eurycea guttolineata",
      "family": "Plethodontidae",
      "length": "4–6.25 in",
      "features": [
        "Three pale dorsal stripes: one mid-dorsal and one on each side — named for this pattern",
        "Yellow-brown to tan body; belly yellowish",
        "5 toes on the hind feet",
        "Slender build with a relatively long tail",
        "Associated with stream banks, seepage slopes, and floodplain forest"
      ],
      "habitats": [
        "Floodplain forests and stream banks",
        "Seepage slopes and spring runs",
        "Northern and eastern Louisiana"
      ],
      "note": "Look for it under logs and debris near streams and seeps in forested northern Louisiana. The three pale stripes are the definitive field mark.",
      "groups": ["pleth"],
      "records": 132,
      "months": [9, 25, 16, 43, 12, 2, 4, 1, 3, 11, 8, 6],
      "taxonId": 27107,
      "status": {"louisiana": "S4", "iucn": "LC"},
      "wiki": {
        "title": "Three-lined salamander",
        "url": "https://en.wikipedia.org/wiki/Three-lined_salamander",
        "summary": "The three-lined salamander is a species of salamander in the family Plethodontidae. It is endemic to the south-eastern United States. This species was classified as a sub-species of long tailed salamanders until DNA sequencing revealed that there was no hybridization between the two species."
      }
    },
    "twoline": {
      "name": "Southern Two-lined Salamander",
      "sci": "Eurycea cirrigera",
      "family": "Plethodontidae",
      "length": "2.75–4.5 in",
      "features": [
        "Two bright yellow to greenish-yellow stripes running along each side of the body",
        "Dark dorsum between the two pale stripes",
        "5 toes on hind feet",
        "Belly yellowish; may have small dark spots",
        "Found along small clear streams and seepage slopes"
      ],
      "habitats": [
        "Clear spring-fed streams and seepage slopes",
        "Forested stream margins in northern and central Louisiana",
        "Under rocks and leaf litter near water"
      ],
      "note": "The two vivid yellow lateral stripes are immediately distinctive. Most Louisiana records are from northern and central parishes in stream seepage habitats.",
      "groups": ["pleth"],
      "records": 24,
      "months": [9, 4, 1, 0, 1, 0, 0, 0, 2, 1, 6, 5],
      "taxonId": 27093,
      "status": {"louisiana": "S4", "iucn": "LC"},
      "wiki": {
        "title": "Southern two-lined salamander",
        "url": "https://en.wikipedia.org/wiki/Southern_two-lined_salamander",
        "summary": "The southern two-lined salamander is a species of salamander in the family Plethodontidae, endemic to the United States. Its natural habitats are temperate forests, rivers, intermittent rivers, swamps, and freshwater springs."
      }
    },
    "catahoula_dusky": {
      "name": "Catahoula Spotted Dusky Salamander",
      "sci": "Desmognathus catahoula",
      "family": "Plethodontidae",
      "length": "3–5.5 in",
      "features": [
        "Small and stout; brownish with cream to yellow spots",
        "Pale diagonal line from eye to back of jaw",
        "Hind limbs noticeably larger than front limbs",
        "Described as a new species in 2022 — endemic to Catahoula Lake drainage",
        "5 toes on hind feet"
      ],
      "habitats": [
        "Catahoula Lake basin, LaSalle and Catahoula parishes",
        "Seeps, springs, and wet areas in bottomland forest",
        "Central Louisiana lowlands"
      ],
      "note": "Described as a new species in 2022 from the Catahoula Lake drainage basin. Previously lumped with D. conanti. A genuine Louisiana endemic — document any sightings with photos.",
      "groups": ["pleth"],
      "records": 83,
      "months": [9, 11, 9, 12, 14, 6, 0, 2, 1, 7, 4, 9],
      "taxonId": 1530484
    },
    "spotted_dusky": {
      "name": "Spotted Dusky Salamander",
      "sci": "Desmognathus conanti",
      "family": "Plethodontidae",
      "length": "2.5–4.5 in",
      "features": [
        "Brownish to tan with yellow or cream spots or mottling",
        "Pale cream diagonal line from eye to back of jaw — consistent field mark",
        "Hind limbs noticeably larger than front limbs",
        "Stout body with a relatively short tail",
        "5 toes on hind feet"
      ],
      "habitats": [
        "Spring seeps and streamside banks in forested areas",
        "Forested hillsides with seepage",
        "Northern and eastern Louisiana parishes"
      ],
      "note": "The most widespread dusky salamander in Louisiana, found in forested stream seeps across northern and eastern parishes. The pale eye-to-jaw stripe is a reliable field mark.",
      "groups": ["pleth"],
      "records": 60,
      "months": [9, 13, 5, 3, 8, 0, 0, 0, 3, 7, 14, 13],
      "taxonId": 27392,
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Spotted dusky salamander",
        "url": "https://en.wikipedia.org/wiki/Spotted_dusky_salamander",
        "summary": "The spotted dusky salamander is a species of salamander in the family Plethodontidae. It is endemic to the United States."
      }
    },
    "valentine_dusky": {
      "name": "Valentine's Dusky Salamander",
      "sci": "Desmognathus valentinei",
      "family": "Plethodontidae",
      "length": "3–5 in",
      "features": [
        "Brownish with pale mottling; pale diagonal line from eye to jaw",
        "Stout body; associated with coastal freshwater habitats",
        "Described as a new species in 2020 — previously lumped with D. auriculatus",
        "Very similar to other dusky salamanders in the field",
        "Only a handful of confirmed Louisiana records"
      ],
      "habitats": [
        "Freshwater seeps and springs near the Gulf Coast",
        "Coastal SW Louisiana",
        "Marsh edges with freshwater seepage"
      ],
      "note": "Described as a new species in 2020 from coastal Louisiana. Extremely similar to D. auriculatus and D. conanti. Very few confirmed records — any find should be photographed and reported.",
      "groups": ["pleth", "rare"],
      "records": 3,
      "months": [1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 1145918,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Valentine's southern dusky salamander",
        "url": "https://en.wikipedia.org/wiki/Valentine's_southern_dusky_salamander",
        "summary": "Valentine's southern dusky salamander is a species of salamander in the family Plethodontidae. It is endemic to the southeastern United States."
      }
    },
    "red_sal": {
      "name": "Red Salamander",
      "sci": "Pseudotriton ruber",
      "family": "Plethodontidae",
      "length": "4–7 in",
      "features": [
        "Brilliant scarlet-red with numerous irregular black spots — one of Louisiana's most striking salamanders",
        "Robust body; broad somewhat flattened head",
        "Belly paler red-orange; also spotted below",
        "Juveniles most vivid red; older adults may become purplish or brownish",
        "Inhabits cool, clear, spring-fed streams and adjacent banks"
      ],
      "habitats": [
        "Cool clear spring runs and adjacent stream banks",
        "Seepage slopes in forested hills",
        "Northern Louisiana parishes"
      ],
      "note": "The vivid red coloration may serve as Batesian mimicry — resembling the toxic Eastern Newt eft. One of Louisiana's most beautiful native salamanders.",
      "groups": ["pleth"],
      "records": 34,
      "months": [10, 9, 5, 2, 2, 0, 0, 0, 1, 2, 1, 8],
      "taxonId": 27486,
      "status": {"iucn": "LC", "louisiana": "SNR"},
      "wiki": {
        "title": "Red salamander",
        "url": "https://en.wikipedia.org/wiki/Red_salamander",
        "summary": "The red salamander is a species of salamander in the family Plethodontidae endemic to the Eastern United States. Its skin is brown, orange or red with random black spots. Semiaquatic adults and aquatic larvae live in temperate forests, small creeks, bogs, ponds, intermittent streams, and freshwater springs."
      }
    },
    "mud_sal": {
      "name": "Gulf Coast Mud Salamander",
      "sci": "Pseudotriton flavissimus",
      "family": "Plethodontidae",
      "length": "3.5–7 in",
      "features": [
        "Yellowish-red to salmon or orange-brown body — less vivid than Red Salamander",
        "Fewer or no distinct black spots (less spotted than P. ruber)",
        "Slightly more slender than Red Salamander",
        "Belly paler, often yellowish or cream",
        "Prefers muddier, slower habitats than Red Salamander"
      ],
      "habitats": [
        "Muddy stream banks and boggy areas",
        "Seepage areas in lowland and coastal forest",
        "Southern and eastern Louisiana"
      ],
      "note": "Gulf Coast endemic. Distinguished from Red Salamander by its yellower coloration, fewer spots, and preference for muddier lowland habitats rather than clear spring runs.",
      "groups": ["pleth"],
      "records": 7,
      "months": [1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 3, 1],
      "taxonId": 1462589,
      "status": {"louisiana": "S1"}
    },
    "four_toed": {
      "name": "Four-toed Salamander",
      "sci": "Hemidactylium scutatum",
      "family": "Plethodontidae",
      "length": "2–4 in",
      "features": [
        "Only 4 toes on ALL feet — front and hind — the definitive field mark",
        "White belly with bold irregular black spots — unmistakable ventral pattern",
        "Visible constriction at the base of the tail (tail autotomy point)",
        "Small; brownish above with slight reddish tinge",
        "Lays eggs in moss or wet substrate at pond edges; female broods eggs"
      ],
      "habitats": [
        "Sphagnum bogs and boggy forest pools",
        "Wet forested seepage areas",
        "Northern Louisiana; very rare statewide"
      ],
      "note": "Extremely rare in Louisiana with only 1 research-grade iNaturalist record. Named for its 4-toed hands and feet. The white belly with black spots and tail constriction are unmistakable if seen.",
      "groups": ["pleth", "rare"],
      "records": 1,
      "months": [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 27652,
      "status": {"louisiana": "S1", "iucn": "LC"},
      "wiki": {
        "title": "Four-toed salamander",
        "url": "https://en.wikipedia.org/wiki/Four-toed_salamander",
        "summary": "The four-toed salamander is a lungless salamander native to eastern North America. It is the only species of the monotypic genus Hemidactylium."
      }
    }
  },
  "key": {
    "root": {
      "q": "Does the animal completely lack hind legs — only two tiny front limbs and bushy external gills?",
      "tip": "Sirens (genus Siren) are permanently aquatic, eel-like amphibians with only two tiny front legs and large bushy red-brown external gills. They are unmistakable. All other Louisiana salamanders possess four limbs, though amphiumas have four extremely tiny vestigial limbs and can look nearly legless at a glance.",
      "choices": [
        {"text": "No hind legs — only two tiny front limbs; bushy external gills present", "species": "western_siren", "photo": "western_siren"},
        {"text": "Four limbs present (even if tiny or vestigial)", "next": "limb_size", "photo": "spotted_sal"}
      ]
    },
    "limb_size": {
      "q": "Is the body very elongated and eel-like, with limbs that appear tiny or vestigial relative to the body?",
      "tip": "Amphiumas and Necturus (waterdogs) have limbs that are disproportionately tiny. Amphiumas lack external gills as adults and can exceed 3 feet. Waterdogs retain bushy external gills for life. In a normal salamander the limbs are clearly functional and proportional to body size.",
      "choices": [
        {"text": "Body eel-like; limbs tiny and difficult to see — clearly aquatic", "next": "aquatic_eel", "photo": "three_amphiuma"},
        {"text": "Limbs clearly functional and proportional to body", "next": "skin_rough", "photo": "marbled_sal"}
      ]
    },
    "aquatic_eel": {
      "q": "Are bushy, feathery external gills visible on the sides of the neck?",
      "tip": "Waterdogs (Necturus) never metamorphose — they are permanently larval and always retain large bushy external gills. Amphiumas complete metamorphosis and lose their gills; adults have a smooth head with no gills. Both groups are fully aquatic.",
      "choices": [
        {"text": "Bushy external gills present — permanent aquatic larval form", "next": "waterdog_id", "photo": "gulf_waterdog"},
        {"text": "No external gills — smooth head; fully metamorphosed adult", "next": "amphiuma_id", "photo": "three_amphiuma"}
      ]
    },
    "waterdog_id": {
      "q": "Is there a dark stripe running from the snout through the eye toward the gills?",
      "tip": "Gulf Coast Waterdogs have a prominent dark stripe running through the eye. Red River Mudpuppies lack this distinct eye stripe and are more heavily spotted overall. Ranges are largely non-overlapping: Gulf Coast Waterdogs in south and central Louisiana streams; Red River Mudpuppies restricted to the Red River drainage of NW Louisiana.",
      "choices": [
        {"text": "Dark stripe from snout through eye — south/central Louisiana streams", "species": "gulf_waterdog", "photo": "gulf_waterdog"},
        {"text": "No eye stripe; heavily spotted; Red River drainage in NW Louisiana", "species": "red_river_mudpuppy", "photo": "red_river_mudpuppy"}
      ]
    },
    "amphiuma_id": {
      "q": "Count the toes on each tiny foot — does each foot have three toes?",
      "tip": "Amphiumas are the only North American salamanders that may have 1, 2, or 3 toes per foot. Three-toed Amphiumas (A. tridactylum) are by far the most common Louisiana species, found statewide. Two-toed Amphiumas (A. means) occur mainly in the Florida parishes of southeastern Louisiana.",
      "choices": [
        {"text": "Three toes on each tiny foot — common statewide", "species": "three_amphiuma", "photo": "three_amphiuma"},
        {"text": "Two toes on each tiny foot — mainly SE Louisiana (Florida parishes)", "species": "two_amphiuma", "photo": "two_amphiuma"}
      ]
    },
    "skin_rough": {
      "q": "Is the skin distinctly rough, warty, or granular — not smooth and slimy to the touch?",
      "tip": "The Eastern Newt is Louisiana's only salamander with a rough, somewhat dry skin texture. Adults are olive-green with red spots; the terrestrial eft stage is bright orange-red. All other Louisiana salamanders have smooth, moist skin that feels slippery or slimy.",
      "choices": [
        {"text": "Skin rough, warty, or granular — olive-green to orange-red coloration", "species": "eastern_newt", "photo": "eastern_newt"},
        {"text": "Skin smooth and moist", "next": "body_build", "photo": "spotted_sal"}
      ]
    },
    "body_build": {
      "q": "Is the body stout and heavy-bodied with a broad, flat head — the mole salamander body type?",
      "tip": "Mole salamanders (Ambystoma) are thick-bodied with notably broad heads and are often the largest surface-active salamanders encountered in Louisiana. Lungless salamanders (family Plethodontidae) are slender with narrow heads and are generally smaller. Red and orange animals are in the Plethodontidae — proceed to B.",
      "choices": [
        {"text": "Body stout and heavy; broad flat head — mole salamander group (Ambystoma)", "next": "ambystoma_pattern", "photo": "marbled_sal"},
        {"text": "Body slender; head narrow — lungless salamander group (Plethodontidae)", "next": "red_body", "photo": "red_sal"}
      ]
    },
    "ambystoma_pattern": {
      "q": "Does the body have bold white or silvery crossbands on a jet-black background?",
      "tip": "Marbled Salamanders have a very distinctive banding pattern — bold white (males) or gray (females) crossbands on jet black. This pattern is unmistakable among Louisiana salamanders. All other Ambystoma species lack this high-contrast banded pattern.",
      "choices": [
        {"text": "Bold white or gray crossbands on black dorsum — unmistakable", "species": "marbled_sal", "photo": "marbled_sal"},
        {"text": "No white crossbands on black", "next": "ambystoma_spots", "photo": "spotted_sal"}
      ]
    },
    "ambystoma_spots": {
      "q": "Are there large rounded yellow or yellow-green spots scattered on a dark dorsum?",
      "tip": "Spotted Salamanders have vivid yellow spots in two irregular rows along the back — one of Louisiana's most recognizable salamanders. They breed in vernal pools in midwinter. If the animal is very large (>8 inches) with yellowish bars or blotches, check the next step for Tiger Salamander.",
      "choices": [
        {"text": "Large rounded yellow or greenish-yellow spots on dark body", "species": "spotted_sal", "photo": "spotted_sal"},
        {"text": "No yellow spots — dull olive, brown, or gray coloration", "next": "ambystoma_plain", "photo": "mole_sal"}
      ]
    },
    "ambystoma_plain": {
      "q": "Is the body very large (>20 cm / 8 inches total length) with yellow bars or blotches on the sides?",
      "tip": "Eastern Tiger Salamanders are North America's largest land-dwelling salamanders. In Louisiana they are extremely rare, with only 1 research-grade record. Smaller dull-colored Ambystoma (Mole and Small-mouthed Salamanders) lack the yellow bar or blotch pattern and are much more common.",
      "choices": [
        {"text": "Very large (>20 cm), yellow bars or blotches on dark sides", "species": "tiger_sal", "photo": "tiger_sal"},
        {"text": "Moderate size (<15 cm), no yellow bars", "next": "ambystoma_snout", "photo": "smallmouth_sal"}
      ]
    },
    "ambystoma_snout": {
      "q": "Is the snout distinctly blunt and the mouth conspicuously small and narrow?",
      "tip": "Small-mouthed Salamanders have a notably blunt snout and a mouth that appears clearly undersized relative to the head — the key field mark. Mole Salamanders have a more normally proportioned snout and wider mouth. Both are similar in color: grayish-brown with faint lighter flecking on the sides.",
      "choices": [
        {"text": "Blunt snout; mouth conspicuously small and narrow", "species": "smallmouth_sal", "photo": "smallmouth_sal"},
        {"text": "Rounded snout; mouth of normal proportion for head size", "species": "mole_sal", "photo": "mole_sal"}
      ]
    },
    "red_body": {
      "q": "Is the body uniformly bright red, orange, or salmon-pink overall?",
      "tip": "Pseudotriton (Red and Mud Salamanders) are the only Louisiana salamanders with an all-over red to orange body. They are found in and near clear streams and springs. Red Salamanders are vivid scarlet with many black spots; Gulf Coast Mud Salamanders are more yellowish-red with fewer spots.",
      "choices": [
        {"text": "Body uniformly red, orange, or salmon — Pseudotriton group", "next": "pseudotriton_id", "photo": "red_sal"},
        {"text": "Not red or orange overall", "next": "dorsal_stripe", "photo": "dwarf_sal"}
      ]
    },
    "pseudotriton_id": {
      "q": "Is the dorsum brilliant scarlet-red with numerous scattered black spots, and the body robust?",
      "tip": "Red Salamanders (P. ruber) are vivid red with many small black spots and have a relatively robust body. Gulf Coast Mud Salamanders (P. flavissimus) are yellower and more salmon-colored, with fewer or no distinct spots and a slightly more slender build. Mud Salamanders also tend to prefer muddier habitats.",
      "choices": [
        {"text": "Brilliant scarlet-red; many black spots; robust body — cool clear streams", "species": "red_sal", "photo": "red_sal"},
        {"text": "Yellowish-red or salmon; fewer spots; slightly slender — muddy stream margins", "species": "mud_sal", "photo": "mud_sal"}
      ]
    },
    "dorsal_stripe": {
      "q": "Is there a distinct red or reddish-brown stripe running down the center of the back?",
      "tip": "The Southern Red-backed Salamander has a distinctive red stripe along the dorsal midline, though a gray 'leadback' color morph without the stripe also occurs. If you see a distinct reddish mid-dorsal stripe on a darker body, this is the species. Leadback morphs key further down but are uncommon.",
      "choices": [
        {"text": "Distinct red or reddish-brown dorsal stripe running full length of back", "species": "redbacked", "photo": "redbacked"},
        {"text": "No red dorsal stripe", "next": "hind_toes", "photo": "threeline"}
      ]
    },
    "hind_toes": {
      "q": "Count the toes on the hind foot carefully — does it have only 4 toes rather than the usual 5?",
      "tip": "Most salamanders have 5 toes on each hind foot. Two Louisiana species have only 4 hind toes: the Western Dwarf Salamander (Eurycea paludicola) and the Four-toed Salamander (Hemidactylium scutatum). This single count is the most reliable field mark at this step — examine carefully.",
      "choices": [
        {"text": "Hind foot has only 4 toes (count each toe carefully)", "next": "four_toe_id", "photo": "four_toed"},
        {"text": "Hind foot has 5 toes (the standard count)", "next": "striped_body", "photo": "threeline"}
      ]
    },
    "four_toe_id": {
      "q": "Is the belly bright white with bold black spots, and is there a visible constriction at the base of the tail?",
      "tip": "The Four-toed Salamander (Hemidactylium scutatum) has a brilliant white belly dotted with bold black spots and a constriction at the tail base where it can shed the tail as a defense. The Western Dwarf Salamander (Eurycea paludicola) has a plain yellowish belly without black spots and no tail constriction.",
      "choices": [
        {"text": "White belly with bold black spots; constriction at base of tail", "species": "four_toed", "photo": "four_toed"},
        {"text": "Yellowish belly without black spots; no tail constriction", "species": "dwarf_sal", "photo": "dwarf_sal"}
      ]
    },
    "striped_body": {
      "q": "Are there three distinct pale stripes running along the dorsum — one mid-dorsal and one on each side?",
      "tip": "Three-lined Salamanders (Eurycea guttolineata) have three pale stripes: one down the center of the back and one along each side. Southern Two-lined Salamanders (E. cirrigera) have only two pale lateral stripes without a mid-dorsal stripe. Count carefully: three stripes versus two is the critical character.",
      "choices": [
        {"text": "Three pale stripes: mid-dorsal + one on each side", "species": "threeline", "photo": "threeline"},
        {"text": "Two pale lateral stripes only, or no obvious stripes", "next": "two_stripe_id", "photo": "twoline"}
      ]
    },
    "two_stripe_id": {
      "q": "Are there two bright yellow or cream stripes running along the sides in a 'two-lined' pattern?",
      "tip": "Southern Two-lined Salamanders have vivid yellow lateral stripes that are immediately apparent. If two obvious stripes are present, this is the species. If the body is more uniformly dusky gray, brown, or black without obvious stripes, proceed to the next step for Desmognathus and Plethodon.",
      "choices": [
        {"text": "Two bright yellow or cream lateral stripes — two-lined pattern", "species": "twoline", "photo": "twoline"},
        {"text": "No obvious stripes — dusky brown, gray, or black body", "next": "dusky_or_slimy", "photo": "ms_slimy"}
      ]
    },
    "dusky_or_slimy": {
      "q": "Is the body small (<7 cm SVL / 2.75 in) and brownish with pale spots or mottling?",
      "tip": "Dusky salamanders (Desmognathus) are small, stout, brownish with pale spotting and a pale diagonal line from the eye to the jaw angle. Slimy salamanders (Plethodon) are larger, slate-gray to black with white or brassy flecks, and produce copious slippery mucus when handled.",
      "choices": [
        {"text": "Small and brownish with pale spots or mottling — dusky salamander group", "next": "dusky_id", "photo": "spotted_dusky"},
        {"text": "Larger, lead-gray to black with white flecks; very slimy when handled", "next": "slimy_id", "photo": "ms_slimy"}
      ]
    },
    "dusky_id": {
      "q": "Is the animal from the Catahoula Lake basin or nearby central Louisiana lowlands?",
      "tip": "The Catahoula Spotted Dusky Salamander (D. catahoula) is a species described in 2022, endemic to the Catahoula Lake drainage basin in LaSalle and Catahoula parishes. Other dusky salamanders encountered in eastern and coastal parishes are D. conanti or D. valentinei.",
      "choices": [
        {"text": "Catahoula Lake drainage — central Louisiana (LaSalle/Catahoula parishes)", "species": "catahoula_dusky", "photo": "catahoula_dusky"},
        {"text": "Other locations in Louisiana", "next": "dusky_coast", "photo": "spotted_dusky"}
      ]
    },
    "dusky_coast": {
      "q": "Is the animal from freshwater seeps or marshes of extreme southwestern coastal Louisiana?",
      "tip": "Valentine's Dusky Salamander (D. valentinei) was described in 2020 and is associated with freshwater coastal habitats in SW Louisiana — previously lumped with D. auriculatus. The Spotted Dusky Salamander (D. conanti) is more widespread, found in stream seeps and forested hillsides across northern and eastern Louisiana.",
      "choices": [
        {"text": "Coastal SW Louisiana freshwater seeps or marsh edges", "species": "valentine_dusky", "photo": "valentine_dusky"},
        {"text": "Northern or eastern Louisiana stream seeps and forested hillsides", "species": "spotted_dusky", "photo": "spotted_dusky"}
      ]
    },
    "slimy_id": {
      "q": "Is the animal from the pine-hardwood uplands of central Louisiana — Rapides, Natchitoches, or nearby parishes?",
      "tip": "The Louisiana Slimy Salamander (P. kisatchie) is a Louisiana endemic found in upland forests around the Kisatchie National Forest area in central Louisiana. Mississippi Slimy Salamanders (P. mississippi) occur east of the Mississippi River. Webster's Salamander (P. websteri) is rare and found in the western Florida parishes.",
      "choices": [
        {"text": "Central Louisiana pine-hardwood uplands — Kisatchie National Forest area", "species": "la_slimy", "photo": "la_slimy"},
        {"text": "Eastern Louisiana (east of Mississippi River) or western Florida parishes", "next": "slimy_range", "photo": "ms_slimy"}
      ]
    },
    "slimy_range": {
      "q": "Is it a large (>6 cm SVL), lead-gray to black salamander with white flecks, found east of the Mississippi River?",
      "tip": "Mississippi Slimy Salamanders are large, shiny, slate to black with scattered white or silvery flecks — the dominant slimy salamander east of the Mississippi. Webster's Salamander is smaller with more prominent white spotting, and restricted to the western Florida parishes (Tangipahoa, St. Tammany area).",
      "choices": [
        {"text": "Large, lead-gray, white-flecked — east of the Mississippi River", "species": "ms_slimy", "photo": "ms_slimy"},
        {"text": "Smaller with more prominent white spots — western Florida parishes", "species": "websters", "photo": "websters"}
      ]
    }
  }
};
