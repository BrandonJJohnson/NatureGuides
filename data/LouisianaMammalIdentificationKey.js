/* Mammals of Louisiana: the dataset LouisianaMammalIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaMammalIdentificationKey",
  "pageTitle": "Louisiana Mammal Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 50 species of Louisiana mammals, with habitats, features, and iNaturalist data.",
  "title": "Mammals of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any mammal you encounter",
  "tabLabel": "Key Out a Mammal",
  "introTitle": "Identify Your Mammal",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 50 of Louisiana's regularly occurring mammals, from bats and bottlenose dolphins to bears, bobcats, and backyard rodents. Observe body shape, tail type, fur pattern, and habitat before focusing on fine detail.",
  "introNote": "Four introduced/invasive species are included (Nutria, Feral Hog, House Mouse, and Norway Rat). The Louisiana Black Bear is a federally-recognized subspecies that was historically endangered and remains uncommon — always observe from a distance and never approach or feed wildlife.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Bats", "group": "bat"},
    {"label": "Opossum", "group": "opossum"},
    {"label": "Shrews & Moles", "group": "insectivore"},
    {"label": "Armadillo", "group": "armadillo"},
    {"label": "Rabbits", "group": "rabbit"},
    {"label": "Rodents", "group": "rodent"},
    {"label": "Carnivores", "group": "carnivore"},
    {"label": "Deer & Hogs", "group": "ungulate"},
    {"label": "Aquatic Furbearers", "group": "aquatic"},
    {"label": "Marine Mammals", "group": "marine"},
    {"label": "Introduced", "group": "introduced"},
    {"label": "Rare / Notable", "group": "rare"}
  ],
  "againLabel": "Key Another Mammal",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 40151, "placeId": 27},
  "resources": ["adw"],
  "card": {
    "title": "Mammals",
    "description": "From bats and bobcats to the Louisiana black bear and backyard rodents, identify 50 of Louisiana's regularly occurring mammals.",
    "cover": "louisiana_black_bear"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-19",
  "monthBaseline": [28995, 35923, 80745, 156117, 96650, 69783, 73261, 64224, 62565, 67935, 46700, 34712],
  "species": {
    "big_brown_bat": {
      "name": "Big Brown Bat",
      "sci": "Eptesicus fuscus",
      "family": "Vespertilionidae",
      "length": "4.1–4.9 in (13–14 in wingspan)",
      "features": [
        "Large, robust vespertilionid bat",
        "Plain, uniform glossy brown fur with no frosting or banding",
        "Broad, blunt rounded muzzle",
        "Slow, steady, direct flight compared to smaller bats",
        "Sturdy build with relatively large teeth for a vespertilionid"
      ],
      "habitats": [
        "Roosts in buildings, attics, bridges, and tree hollows year-round",
        "Common statewide in both urban and rural areas",
        "One of the last bats active in fall and first out in spring"
      ],
      "groups": ["bat"],
      "records": 18,
      "months": [2, 1, 4, 3, 1, 0, 1, 2, 1, 1, 2, 0],
      "taxonId": 40509,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Big brown bat",
        "url": "https://en.wikipedia.org/wiki/Big_brown_bat",
        "summary": "The big brown bat is a species of vesper bat distributed widely throughout North America, the Caribbean, and the northern portion of South America. It was first described as a species in 1796."
      }
    },
    "eastern_red_bat": {
      "name": "Eastern Red Bat",
      "sci": "Lasiurus borealis",
      "family": "Vespertilionidae",
      "length": "3.6–4.7 in (11–13 in wingspan)",
      "features": [
        "Bright brick-red to rusty-orange fur; males often frosted with white hair tips, females duller/washed orange",
        "Tail membrane heavily furred on top all the way to the edge",
        "Solitary rooster that hangs among leaves, resembling a dead curled leaf",
        "Long pointed wings for fast, agile flight",
        "Short rounded ears"
      ],
      "habitats": [
        "Roosts alone hanging in tree foliage at the forest edge, rather than in caves or buildings",
        "Found in woodlands, parks, and suburban trees statewide",
        "Migratory; some individuals overwinter in Louisiana leaf litter"
      ],
      "note": "Told from seminole bat by brighter red-orange (vs. mahogany/chestnut) color; both share the fully furred tail membrane that distinguishes them from the yellow bats.",
      "groups": ["bat"],
      "records": 29,
      "months": [5, 4, 2, 6, 1, 4, 1, 1, 4, 2, 0, 1],
      "taxonId": 40522,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern red bat",
        "url": "https://en.wikipedia.org/wiki/Eastern_red_bat",
        "summary": "The eastern red bat is a species of microbat in the family Vespertilionidae. Eastern red bats are widespread across eastern North America, with additional records in Bermuda."
      }
    },
    "seminole_bat": {
      "name": "Seminole Bat",
      "sci": "Lasiurus seminolus",
      "family": "Vespertilionidae",
      "length": "3.6–4.7 in (11–13 in wingspan)",
      "features": [
        "Rich mahogany to chestnut fur with a subtle light frosted look",
        "Tail membrane heavily furred on top, like the eastern red bat",
        "Solitary rooster, often specifically in clumps of Spanish moss",
        "Short rounded ears",
        "Long pointed wings"
      ],
      "habitats": [
        "Strongly associated with Spanish moss draped on live oaks and other trees in the Deep South",
        "Found in bottomland hardwoods, swamps, and moss-draped woodlands across Louisiana",
        "Migratory but regularly overwinters in the state"
      ],
      "note": "Very similar to eastern red bat; separated by darker mahogany/chestnut tone (vs. brick-red) and closer tie to Spanish moss roosts.",
      "groups": ["bat"],
      "records": 11,
      "months": [1, 1, 1, 0, 0, 6, 2, 1, 1, 0, 0, 0],
      "taxonId": 40521,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Seminole bat",
        "url": "https://en.wikipedia.org/wiki/Seminole_bat",
        "summary": "The Seminole bat is a species of bat in the family Vespertilionidae."
      }
    },
    "hoary_bat": {
      "name": "Hoary Bat",
      "sci": "Lasiurus cinereus",
      "family": "Vespertilionidae",
      "length": "5.1–5.9 in (~15 in wingspan)",
      "features": [
        "Louisiana's largest bat",
        "Frosted grayish-brown fur from white-tipped hairs giving a 'hoary' appearance",
        "Yellowish patch on the throat",
        "Heavily furred tail membrane",
        "Short rounded ears with dark rims"
      ],
      "habitats": [
        "Solitary, roosts hanging high in tree foliage",
        "Found in wooded areas statewide, mostly during migration and winter",
        "Strong, fast, direct flier that often forages high above the canopy"
      ],
      "groups": ["bat"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 40523,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Hoary bat",
        "url": "https://en.wikipedia.org/wiki/Hoary_bat",
        "summary": "The hoary bat is a species of bat in the vesper bat family, Vespertilionidae. It lives throughout most of North America."
      }
    },
    "northern_yellow_bat": {
      "name": "Northern Yellow Bat",
      "sci": "Lasiurus intermedius",
      "family": "Vespertilionidae",
      "length": "4.3–5.5 in (13–14 in wingspan)",
      "features": [
        "Yellowish-brown to olive-tan fur, lacking the red/orange tones of red and seminole bats",
        "Tail membrane mostly bare/unfurred except lightly near the base, unlike the fully-furred tails of red and seminole bats",
        "Medium-large size with long, pointed wings",
        "Solitary roosting habit"
      ],
      "habitats": [
        "Roosts almost exclusively in clumps of Spanish moss or dead palm fronds",
        "Found in coastal plain woodlands, swamps, and areas with live oaks or palms across southern Louisiana",
        "Present year-round in the state, not strongly migratory"
      ],
      "note": "Distinguished from the similarly foliage-roosting red and seminole bats by its largely bare tail membrane rather than a fully furred one.",
      "groups": ["bat"],
      "records": 4,
      "months": [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 2, 0],
      "taxonId": 40527,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern yellow bat",
        "url": "https://en.wikipedia.org/wiki/Northern_yellow_bat",
        "summary": "The northern yellow bat is a non-migratory bat in the family Vespertilionidae, typically active year-round except during abnormally frigid winter weather, during which they will induce torpor."
      }
    },
    "evening_bat": {
      "name": "Evening Bat",
      "sci": "Nycticeius humeralis",
      "family": "Vespertilionidae",
      "length": "3.5–3.9 in (10–11 in wingspan)",
      "features": [
        "Small bat, dull uniform brown fur with little sheen",
        "Short, rounded ears",
        "Resembles a miniature version of the big brown bat",
        "Blunt muzzle, sturdy but small-bodied"
      ],
      "habitats": [
        "Forms large maternity colonies in buildings, barns, bridges, and bat houses",
        "Very common and widespread across Louisiana",
        "Emerges early in the evening to forage over fields and woodland edges"
      ],
      "groups": ["bat"],
      "records": 41,
      "months": [1, 1, 2, 6, 6, 14, 1, 2, 2, 3, 3, 0],
      "taxonId": 40569,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Evening bat",
        "url": "https://en.wikipedia.org/wiki/Evening_bat",
        "summary": "The evening bat is a species of bat in the vesper bat family that is native to North America. Hunting at night, they eat beetles, moths, and other flying insects."
      }
    },
    "tricolored_bat": {
      "name": "Tricolored Bat",
      "sci": "Perimyotis subflavus",
      "family": "Vespertilionidae",
      "length": "2.9–3.6 in (8–10 in wingspan)",
      "features": [
        "One of the smallest bats in Louisiana",
        "Hairs distinctly tricolored — dark base, yellowish middle band, dark tip — giving a frosted yellowish look",
        "Pinkish/orange-toned forearm and wing membranes",
        "Weak, erratic, fluttery flight, often low and slow"
      ],
      "habitats": [
        "Roosts singly in trees, caves, culverts, and under bridges",
        "Found in wooded areas near water statewide",
        "Formerly called the eastern pipistrelle; populations have declined regionally due to white-nose syndrome"
      ],
      "groups": ["bat"],
      "records": 17,
      "months": [4, 1, 1, 1, 0, 2, 0, 2, 1, 1, 3, 2],
      "taxonId": 183166,
      "status": {"iucn": "VU"},
      "wiki": {
        "title": "Tricolored bat",
        "url": "https://en.wikipedia.org/wiki/Tricolored_bat",
        "summary": "The tricolored bat or American perimyotis is a species of microbat native to eastern North America. Formerly known as the eastern pipistrelle, based on the incorrect belief that it was closely related to European Pipistrellus species, the closest known relative of the tricolored bat is now recognized as the canyon bat."
      }
    },
    "southeastern_myotis": {
      "name": "Southeastern Myotis",
      "sci": "Myotis austroriparius",
      "family": "Vespertilionidae",
      "length": "3.1–3.7 in (9.4–10.6 in wingspan)",
      "features": [
        "Medium-sized Myotis with woolly, dull grayish-brown to cinnamon fur (paler in some colonies)",
        "Longish toe hairs typical of the genus Myotis",
        "Feeds low and fast over open water surfaces",
        "Rounded ears, unremarkable face compared to bigeared or free-tailed bats"
      ],
      "habitats": [
        "Strongly tied to cypress-tupelo swamps, bayous, and other water bodies",
        "Roosts in hollow trees, under bridges, and in culverts near water, often in sizeable colonies",
        "Found mainly in southern and central Louisiana"
      ],
      "groups": ["bat"],
      "records": 7,
      "months": [0, 0, 0, 0, 0, 2, 2, 0, 2, 0, 0, 1],
      "taxonId": 40323,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Southeastern myotis",
        "url": "https://en.wikipedia.org/wiki/Southeastern_myotis",
        "summary": "The southeastern myotis is a small bat found throughout the Gulf Coastal Plain and the Lower Mississippi Alluvial Plain of the southeastern United States."
      }
    },
    "silver_haired_bat": {
      "name": "Silver-haired Bat",
      "sci": "Lasionycteris noctivagans",
      "family": "Vespertilionidae",
      "length": "3.6–4.5 in (10.5–12 in wingspan)",
      "features": [
        "Blackish fur with scattered silvery-white hair tips concentrated on the back, giving a frosted black look",
        "Slow, somewhat moth-like flight",
        "Short rounded ears, blackish face and wing membranes",
        "Medium-sized, stocky build"
      ],
      "habitats": [
        "Roosts in tree bark crevices, hollow trees, and occasionally buildings",
        "Occurs in Louisiana mainly as a migrant and winter visitor rather than a year-round resident",
        "Found in wooded areas statewide, often near water"
      ],
      "note": "Uncommon in Louisiana compared to most vespertilionids here, encountered mostly during fall migration and winter.",
      "groups": ["bat", "rare"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 40629,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Silver-haired bat",
        "url": "https://en.wikipedia.org/wiki/Silver-haired_bat",
        "summary": "The silver-haired bat is a solitary migratory species of vesper bat in the family Vespertilionidae and the only member of the genus Lasionycteris."
      }
    },
    "rafinesques_bigeared_bat": {
      "name": "Rafinesque's Big-eared Bat",
      "sci": "Corynorhinus rafinesquii",
      "family": "Vespertilionidae",
      "length": "3.7–4.1 in (11–12 in wingspan)",
      "features": [
        "Enormous rabbit-like ears over 1 inch long, joined near the base",
        "Ears curl back like a ram's horn when the bat is resting or torpid",
        "Pale, whitish belly contrasting with darker gray-brown back",
        "Two prominent glandular lumps on the muzzle"
      ],
      "habitats": [
        "Roosts in hollow trees, abandoned buildings, cisterns, wells, and culverts",
        "Found in bottomland hardwood forests and swamps, often near water",
        "Rare and considered a species of conservation concern in Louisiana due to limited roost availability"
      ],
      "groups": ["bat", "rare"],
      "records": 38,
      "months": [1, 2, 2, 6, 6, 13, 1, 2, 1, 2, 1, 1],
      "taxonId": 74204,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Rafinesque's big-eared bat",
        "url": "https://en.wikipedia.org/wiki/Rafinesque's_big-eared_bat",
        "summary": "Rafinesque's big-eared bat, sometimes known as the southeastern big-eared bat, is a species of vesper bat native to the southeastern United States."
      }
    },
    "brazilian_freetailed_bat": {
      "name": "Brazilian Free-tailed Bat",
      "sci": "Tadarida brasiliensis",
      "family": "Molossidae",
      "length": "3.5–4.3 in (11–13 in wingspan)",
      "features": [
        "Long tail extends noticeably past the edge of the tail membrane (the 'free tail')",
        "Wrinkled, vertically creased lips",
        "Narrow, long pointed wings built for fast, direct flight",
        "Fur short, dark brown to grayish, with a somewhat musky odor at roosts"
      ],
      "habitats": [
        "Forms large colonies in bridges, culverts, and buildings across Louisiana",
        "Our most numerous and widespread bat regionally, though colonies here are smaller than the famous cave colonies farther west",
        "Forages high and fast over open areas, often emerging in visible streams at dusk"
      ],
      "groups": ["bat"],
      "records": 41,
      "months": [5, 3, 10, 6, 4, 6, 0, 3, 2, 3, 2, 0],
      "taxonId": 41301,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Mexican free-tailed bat",
        "url": "https://en.wikipedia.org/wiki/Mexican_free-tailed_bat",
        "summary": "The Mexican free-tailed bat or Brazilian free-tailed bat is a medium-sized bat native to North, Central, and South America and the Caribbean, so named because its tail can be almost half its total length and is not attached to its uropatagium."
      }
    },
    "american_beaver": {
      "name": "American Beaver",
      "sci": "Castor canadensis",
      "family": "Castoridae",
      "length": "34–40 in (incl. tail)",
      "features": [
        "Largest rodent in Louisiana",
        "Distinctive flat, broad, paddle-shaped, scaly tail (diagnostic)",
        "Webbed hind feet",
        "Dense orange-brown to blackish-brown fur",
        "Small eyes and ears, valve-like nostrils"
      ],
      "habitats": [
        "Builds dams and lodges of sticks, branches, and mud",
        "Forested streams, rivers, bayous, and swamps",
        "Ponds and impoundments created by its own dam-building"
      ],
      "groups": ["aquatic"],
      "records": 160,
      "months": [29, 29, 32, 25, 6, 9, 7, 3, 4, 12, 8, 10],
      "taxonId": 43794,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "North American beaver",
        "url": "https://en.wikipedia.org/wiki/North_American_beaver",
        "summary": "The North American beaver is one of two extant beaver species, along with the Eurasian beaver. It is native to North America and has been introduced in South America (Patagonia) and Europe. The North American beaver is one of the national symbols of Canada and the official state mammal of Oregon and New York."
      }
    },
    "muskrat": {
      "name": "Muskrat",
      "sci": "Ondatra zibethicus",
      "family": "Cricetidae",
      "length": "18–24 in (incl. tail)",
      "features": [
        "Much smaller than a beaver, roughly cat-sized",
        "Long, thin, rat-like tail flattened side-to-side (laterally compressed)",
        "Dark brown, dense water-repellent fur",
        "Partially webbed hind feet",
        "Small eyes and ears close to the head"
      ],
      "habitats": [
        "Marshes, ponds, slow streams, and drainage canals",
        "Builds small dome-shaped lodges of marsh vegetation (not sticks)",
        "Also dens in bank burrows along waterways"
      ],
      "note": "Often confused with young beavers or nutria — the key is the tail: a muskrat's tail is thin and flattened SIDE-TO-SIDE like a blade on edge, unlike the beaver's broad flat paddle or the nutria's round tail.",
      "groups": ["aquatic"],
      "records": 14,
      "months": [2, 1, 2, 3, 1, 0, 0, 1, 2, 1, 0, 2],
      "taxonId": 45763,
      "status": {"iucn": "LC", "louisiana": "S4"},
      "wiki": {
        "title": "Muskrat",
        "url": "https://en.wikipedia.org/wiki/Muskrat",
        "summary": "The muskrat or common muskrat is a medium-sized semiaquatic rodent."
      }
    },
    "nutria": {
      "name": "Nutria",
      "sci": "Myocastor coypus",
      "family": "Myocastoridae",
      "length": "30–40 in (incl. tail)",
      "features": [
        "Size intermediate between muskrat and beaver",
        "Long, thin, rat-like tail that is perfectly ROUND in cross-section (not flattened)",
        "Prominent long white whiskers",
        "Large, protruding orange-yellow incisors visible even with mouth closed",
        "Grizzled brown fur with a paler belly"
      ],
      "habitats": [
        "Coastal marshes, swamps, bayous, ditches, and ponds",
        "Digs bank burrows rather than building lodges",
        "Widespread throughout Louisiana's coastal wetlands"
      ],
      "note": "Native to South America; released in Louisiana in the 1930s for the fur trade and now a major invasive species. Its voracious feeding on marsh roots causes severe 'eat-outs' and is a leading cause of coastal wetland loss in Louisiana. Distinguished from muskrat and beaver by its round (not flattened) tail and white whiskers.",
      "groups": ["aquatic", "introduced"],
      "introduced": true,
      "records": 749,
      "months": [92, 84, 93, 116, 75, 39, 23, 29, 31, 57, 51, 90],
      "taxonId": 43997,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Nutria",
        "url": "https://en.wikipedia.org/wiki/Nutria",
        "summary": "The nutria or coypu is a herbivorous, semiaquatic rodent native to South America."
      }
    },
    "north_american_river_otter": {
      "name": "North American River Otter",
      "sci": "Lontra canadensis",
      "family": "Mustelidae",
      "length": "35–50 in (incl. tail)",
      "features": [
        "Long, sleek, muscular body",
        "Thick tail that is wide at the base and tapers to a point (not flat/paddle-like)",
        "Short, dense, dark brown fur, paler on the throat",
        "Small rounded ears and webbed feet",
        "Highly playful and social; often seen sliding on mud/snow banks or porpoising through water in family groups"
      ],
      "habitats": [
        "Rivers, bayous, lakes, swamps, and coastal marshes",
        "Uses bank dens, often taking over burrows made by other animals",
        "Found throughout Louisiana wherever water quality is reasonably good"
      ],
      "groups": ["aquatic"],
      "records": 234,
      "months": [21, 44, 16, 27, 11, 13, 15, 16, 17, 17, 33, 24],
      "taxonId": 41777,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "North American river otter",
        "url": "https://en.wikipedia.org/wiki/North_American_river_otter",
        "summary": "The North American river otter, also known as the northern river otter and river otter, is a semiaquatic mammal that is endemic to the North American continent throughout most of Canada and along the coasts of the United States and its inland waterways."
      }
    },
    "american_mink": {
      "name": "American Mink",
      "sci": "Neogale vison",
      "family": "Mustelidae",
      "length": "19–28 in (incl. tail)",
      "features": [
        "Much smaller and more slender than a river otter, classic weasel-shaped body",
        "Uniformly dark chocolate-brown, glossy fur",
        "Small white patch on the chin (diagnostic)",
        "Bushy tail about one-third of total body length",
        "Semi-aquatic but ranges onto land more readily than otters"
      ],
      "habitats": [
        "Streams, marshes, swamps, and wooded areas near water",
        "Dens in bank burrows, hollow logs, or under root masses",
        "Found statewide in suitable wetland and riparian habitat"
      ],
      "groups": ["aquatic"],
      "records": 195,
      "months": [17, 38, 5, 11, 19, 18, 24, 34, 73, 43, 27, 14],
      "taxonId": 1264432,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American mink",
        "url": "https://en.wikipedia.org/wiki/American_mink",
        "summary": "The American mink is a semiaquatic species of mustelid native to North America, though human introduction has expanded its range to many parts of Europe, Asia, and South America. Because of range expansion, the American mink is classed as a least-concern species by the IUCN."
      }
    },
    "bottlenose_dolphin": {
      "name": "Bottlenose Dolphin",
      "sci": "Tursiops truncatus",
      "family": "Delphinidae",
      "length": "6–12 ft",
      "features": [
        "Uniform gray body, paler below",
        "Tall, curved (falcate) dorsal fin at midback",
        "Short, distinct beak (rostrum)",
        "Two-lobed, forked tail fluke used for propulsion",
        "Breathes air through a single blowhole on top of the head; no hind limbs, only pectoral flippers"
      ],
      "habitats": [
        "Coastal bays, sounds, and estuaries",
        "Nearshore Gulf of Mexico waters",
        "Lower reaches of major river mouths and passes"
      ],
      "groups": ["marine"],
      "records": 245,
      "months": [14, 6, 22, 56, 38, 18, 19, 9, 17, 31, 22, 11],
      "taxonId": 41482,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Bottlenose dolphin",
        "url": "https://en.wikipedia.org/wiki/Bottlenose_dolphin",
        "summary": "The bottlenose dolphin is a toothed whale in the genus Tursiops. They are common, cosmopolitan members of the family Delphinidae, the family of oceanic dolphins."
      }
    },
    "west_indian_manatee": {
      "name": "West Indian Manatee",
      "sci": "Trichechus manatus",
      "family": "Trichechidae",
      "length": "9–10+ ft",
      "features": [
        "Huge, bulky, gray, wrinkled seal-like body",
        "Paddle-shaped tail that is rounded (not forked like a dolphin's fluke)",
        "No dorsal fin at all",
        "Blunt, whiskered snout with a divided upper lip",
        "Slow-moving, surfaces to breathe every few minutes"
      ],
      "habitats": [
        "Coastal bays, canals, and lower river systems",
        "Warm, shallow, calm waters, often near freshwater sources",
        "Occasionally seen in Louisiana's coastal marshes in summer"
      ],
      "note": "Occurs in Louisiana only as an uncommon warm-season visitor, wandering in from Florida or Texas populations; it does not breed or overwinter here and sightings are most likely in summer and early fall.",
      "groups": ["marine", "rare"],
      "records": 8,
      "months": [0, 1, 0, 0, 0, 0, 2, 1, 2, 1, 1, 0],
      "taxonId": 46316,
      "status": {"us": "T", "iucn": "VU"},
      "wiki": {
        "title": "West Indian manatee",
        "url": "https://en.wikipedia.org/wiki/West_Indian_manatee",
        "summary": "The West Indian manatee, also known as the North American manatee, is a large, aquatic mammal native to warm coastal areas of the Caribbean, from the Eastern United States to northern Brazil. Living alone or in herds, it feeds on underwater plants and uses its whiskers to navigate."
      }
    },
    "coyote": {
      "name": "Coyote",
      "sci": "Canis latrans",
      "family": "Canidae",
      "length": "41–52 in (incl. tail)",
      "features": [
        "Dog-sized, larger than either fox but smaller than a wolf",
        "Grizzled gray-brown fur overall",
        "Pointed, erect ears",
        "Narrow, pointed muzzle",
        "Long bushy tail with a black tip, carried low or drooping when running"
      ],
      "habitats": [
        "Open fields, prairies, and forest edges",
        "Agricultural land and marsh edges",
        "Increasingly common in suburban and urban areas"
      ],
      "groups": ["carnivore"],
      "records": 360,
      "months": [34, 31, 29, 49, 20, 23, 29, 24, 41, 37, 40, 29],
      "taxonId": 42051,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Coyote",
        "url": "https://en.wikipedia.org/wiki/Coyote",
        "summary": "The coyote is a species of canine that is also known as the prairie wolf, the brush wolf, and the American jackal. It is native to North America, and it is smaller than its close relative, the gray wolf, and slightly smaller than the closely related eastern wolf and red wolf."
      }
    },
    "red_fox": {
      "name": "Red Fox",
      "sci": "Vulpes vulpes",
      "family": "Canidae",
      "length": "35–41 in (incl. tail)",
      "features": [
        "Rusty-orange coat",
        "Black 'socks' on the lower legs",
        "Black backs of the ears",
        "Bushy tail with a white tip (diagnostic, present even in rare dark color morphs)",
        "Slender build, smaller than a coyote"
      ],
      "habitats": ["Mixed farmland and forest edges", "Open fields and pastures", "Suburban areas with cover"],
      "note": "The white tail tip is the single most reliable field mark and separates red fox from gray fox even when coat color is unusually dark or silver.",
      "groups": ["carnivore"],
      "records": 187,
      "months": [19, 7, 26, 64, 20, 14, 6, 4, 7, 11, 6, 10],
      "taxonId": 42069,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Red fox",
        "url": "https://en.wikipedia.org/wiki/Red_fox",
        "summary": "The red fox is the largest of the true foxes, and the most widely distributed member of the order Carnivora. It is present across the entire Northern Hemisphere, including most of Europe, Asia, and North America, as well as parts of North Africa."
      }
    },
    "gray_fox": {
      "name": "Gray Fox",
      "sci": "Urocyon cinereoargenteus",
      "family": "Canidae",
      "length": "32–45 in (incl. tail)",
      "features": [
        "Grizzled gray coat above with rusty-orange on the neck sides, legs, and underside",
        "Black stripe running down the top of the tail ending in a black tip (never white)",
        "Shorter legs and more catlike face than a red fox",
        "Curved, cat-like claws that allow it to climb trees",
        "Only North American canid that regularly climbs trees"
      ],
      "habitats": [
        "Dense forest and brushy woodland",
        "Swamp edges and bottomland hardwoods",
        "Areas with heavy understory cover, avoids open ground more than red fox"
      ],
      "note": "Tree-climbing behavior combined with a black (not white) tail tip reliably separates this species from the red fox.",
      "groups": ["carnivore"],
      "records": 92,
      "months": [18, 6, 6, 12, 8, 5, 3, 6, 10, 11, 7, 11],
      "taxonId": 42076,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Gray fox",
        "url": "https://en.wikipedia.org/wiki/Gray_fox",
        "summary": "The gray fox, or grey fox, is an omnivorous mammal of the family Canidae, widespread throughout North America and Central America."
      }
    },
    "louisiana_black_bear": {
      "name": "Louisiana Black Bear",
      "sci": "Ursus americanus luteolus",
      "family": "Ursidae",
      "length": "5–6 ft",
      "features": [
        "Large, solid black coat (muzzle occasionally brown-tinged)",
        "Straight facial profile",
        "Small, rounded ears",
        "No shoulder hump (unlike a grizzly, which does not occur in Louisiana)",
        "Short, inconspicuous tail"
      ],
      "habitats": ["Bottomland hardwood forest and swamp", "Atchafalaya Basin", "Tensas River area"],
      "note": "A federally-recognized subspecies that was historically endangered and is now recovering in the Atchafalaya Basin and Tensas River regions; still uncommon and a notable sighting.",
      "groups": ["carnivore", "rare"],
      "records": 37,
      "months": [2, 0, 2, 1, 4, 2, 7, 0, 7, 4, 3, 5],
      "taxonId": 132830,
      "status": {"iucn": "LC", "louisiana": "S3"},
      "wiki": {
        "title": "Louisiana black bear",
        "url": "https://en.wikipedia.org/wiki/Louisiana_black_bear",
        "summary": "The Louisiana black bear, one of 16 subspecies of the American black bear, is found in parts of Louisiana, mainly along the Mississippi River Valley and the Atchafalaya River Basin. It was classified as 'threatened' under the U.S. Endangered Species Act from 1992–2016."
      }
    },
    "raccoon": {
      "name": "Raccoon",
      "sci": "Procyon lotor",
      "family": "Procyonidae",
      "length": "24–37 in (incl. tail)",
      "features": [
        "Distinctive black facial mask across the eyes",
        "Bushy tail with 4–6 alternating black and gray/brown rings",
        "Grizzled gray-brown body fur",
        "Dexterous, hand-like front paws",
        "Stocky, medium-sized body"
      ],
      "habitats": ["Near water: swamps, marshes, and bayous", "Bottomland forest", "Common in suburban and urban areas"],
      "groups": ["carnivore"],
      "records": 1806,
      "months": [110, 135, 235, 329, 176, 148, 138, 118, 129, 163, 139, 119],
      "taxonId": 41663,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Raccoon",
        "url": "https://en.wikipedia.org/wiki/Raccoon",
        "summary": "The raccoon, sometimes called the North American, northern or common raccoon to distinguish it from other species of raccoon, is a mammal native to North America. It is the largest of the procyonid family, having a body length of 40 to 70 cm, and a body weight of 5 to 26 kg."
      }
    },
    "long_tailed_weasel": {
      "name": "Long-tailed Weasel",
      "sci": "Neogale frenata",
      "family": "Mustelidae",
      "length": "11–16 in (incl. tail)",
      "features": [
        "Small, extremely slender, elongated body",
        "Rich brown above, buffy/cream below",
        "Black-tipped tail",
        "Short legs with a bounding, looping gait",
        "Proportionally long tail relative to body compared to a mink"
      ],
      "habitats": ["Field edges and fencerows", "Brushy woodland edges", "Areas near rodent prey populations"],
      "note": "Easily confused with a mink, but the weasel is smaller, less aquatic, has a proportionally shorter tail relative to a mink's, and lacks a mink's white chin patch.",
      "groups": ["carnivore"],
      "records": 5,
      "months": [0, 0, 0, 2, 2, 0, 0, 1, 0, 0, 0, 0],
      "taxonId": 1264431,
      "status": {"iucn": "LC", "louisiana": "S3"},
      "wiki": {
        "title": "Long-tailed weasel",
        "url": "https://en.wikipedia.org/wiki/Long-tailed_weasel",
        "summary": "The long-tailed weasel, also known as the bridled weasel, masked ermine, or big stoat, is a species of weasel found in North, Central, and South America."
      }
    },
    "striped_skunk": {
      "name": "Striped Skunk",
      "sci": "Mephitis mephitis",
      "family": "Mephitidae",
      "length": "20–30 in (incl. tail)",
      "features": [
        "Black body with a bold white stripe splitting into a V (or two stripes) down the back",
        "White extends onto the bushy tail",
        "Waddling gait",
        "Sprays a pungent musk in defense",
        "Larger than the spotted skunk"
      ],
      "habitats": ["Open woodland edges and fields", "Suburban yards and farmland", "Brushy cover near open ground"],
      "note": "Pattern is solid and unbroken, unlike the eastern spotted skunk's broken, spotted markings.",
      "groups": ["carnivore"],
      "records": 127,
      "months": [6, 5, 7, 29, 5, 8, 10, 8, 7, 13, 25, 9],
      "taxonId": 41880,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Striped skunk",
        "url": "https://en.wikipedia.org/wiki/Striped_skunk",
        "summary": "The striped skunk is a skunk of the genus Mephitis that occurs across much of North America, including southern Canada, the United States, and northern Mexico. It is currently listed as least concern by the IUCN on account of its wide range and ability to adapt to human-modified environments."
      }
    },
    "eastern_spotted_skunk": {
      "name": "Eastern Spotted Skunk",
      "sci": "Spilogale putorius",
      "family": "Mephitidae",
      "length": "14–22 in (incl. tail)",
      "features": [
        "Much smaller than a striped skunk",
        "Broken pattern of white blotches and short interrupted stripes rather than solid stripes",
        "Bushy tail with a white tip",
        "Can perform a front-leg handstand as a warning display before spraying",
        "More weasel-like agility, sometimes climbs"
      ],
      "habitats": [
        "Brushy woodland and forest edges",
        "Farmland with brush piles and cover",
        "Rocky or wooded areas with denning sites"
      ],
      "note": "Increasingly rare and declining across its range; the handstand warning display and broken/spotted pattern (versus striped skunk's solid stripes) are diagnostic.",
      "groups": ["carnivore", "rare"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 41882,
      "status": {"iucn": "VU", "louisiana": "Critically Imperiled (S1)"},
      "wiki": {
        "title": "Eastern spotted skunk",
        "url": "https://en.wikipedia.org/wiki/Eastern_spotted_skunk",
        "summary": "The eastern spotted skunk is a small, relatively slender skunk found in North America, specifically in the United States, small areas of Canada, and Mexico (northeast). The eastern spotted skunk is one of seven species of spotted skunk."
      }
    },
    "bobcat": {
      "name": "Bobcat",
      "sci": "Lynx rufus",
      "family": "Felidae",
      "length": "28–40 in (incl. tail)",
      "features": [
        "Short 'bobbed' tail only a few inches long, black-tipped above and white below",
        "Small ear tufts (less prominent than a true lynx)",
        "Spotted and streaked tawny-brown fur",
        "Facial ruff on the sides of the face",
        "Medium-sized wildcat build with retractable claws"
      ],
      "habitats": [
        "Dense forest and swamp edges",
        "Brushy bottomland",
        "Adaptable to varied habitat including areas near development"
      ],
      "groups": ["carnivore"],
      "records": 180,
      "months": [18, 18, 14, 30, 15, 8, 15, 9, 13, 19, 14, 13],
      "taxonId": 41976,
      "status": {"iucn": "LC", "louisiana": "S4"},
      "wiki": {
        "title": "Bobcat",
        "url": "https://en.wikipedia.org/wiki/Bobcat",
        "summary": "The bobcat, also known as the wildcat, bay lynx, or red lynx, is one of the four extant species within the medium-sized wild cat genus Lynx. Native to North America, it ranges from southern Canada through most of the contiguous United States to Oaxaca in Mexico."
      }
    },
    "virginia_opossum": {
      "name": "Virginia Opossum",
      "sci": "Didelphis virginiana",
      "family": "Didelphidae",
      "length": "24–40 in (incl. tail)",
      "features": [
        "North America's only marsupial",
        "Cat-sized body with coarse grayish-white fur",
        "Bare pointed pink snout",
        "Naked black, hairless ears",
        "Long naked scaly prehensile tail used for grasping",
        "Plays dead ('playing possum') when threatened"
      ],
      "habitats": [
        "Woodlands and forest edges",
        "Suburban and urban areas, often near trash or gardens",
        "Bottomlands and areas near water"
      ],
      "groups": ["opossum"],
      "records": 952,
      "months": [67, 79, 132, 219, 85, 53, 52, 66, 63, 58, 74, 67],
      "taxonId": 42652,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Virginia opossum",
        "url": "https://en.wikipedia.org/wiki/Virginia_opossum",
        "summary": "The Virginia opossum, also known as the North American opossum, is a member of the opossum family found from southern Canada to northern Costa Rica, making it the northernmost marsupial in the world."
      }
    },
    "least_shrew": {
      "name": "Least Shrew",
      "sci": "Cryptotis parva",
      "family": "Soricidae",
      "length": "2.5–3.5 in (incl. tail)",
      "features": [
        "Louisiana's smallest mammal",
        "Very short tail, shorter than the hind foot",
        "Pointed, flexible snout",
        "Tiny eyes nearly hidden in fur",
        "Grayish-brown velvety fur",
        "Voracious insect- and invertebrate-eater"
      ],
      "habitats": [
        "Grassy fields and meadows",
        "Pastures and old-field habitat",
        "Areas with dense ground litter or thatch"
      ],
      "note": "Easily confused with the southern short-tailed shrew, but the least shrew is noticeably smaller with a tail shorter than its hind foot; the short-tailed shrew is larger, darker, and has a proportionally longer tail.",
      "groups": ["insectivore"],
      "records": 18,
      "months": [1, 1, 3, 4, 1, 1, 0, 0, 0, 2, 4, 1],
      "taxonId": 46841,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "North American least shrew",
        "url": "https://en.wikipedia.org/wiki/North_American_least_shrew",
        "summary": "The North American least shrew is one of the smallest mammals, growing to be only up to 3 inches long. It has a long pointed snout and a tail never more than twice the length of its hind foot. The dense fur coat is either grayish-brown or reddish-brown with a white belly."
      }
    },
    "southern_shorttailed_shrew": {
      "name": "Southern Short-tailed Shrew",
      "sci": "Blarina carolinensis",
      "family": "Soricidae",
      "length": "3.5–4.5 in (incl. tail)",
      "features": [
        "Larger and stockier than the least shrew",
        "Dark gray to nearly black velvety fur",
        "Short tail, but longer than that of the least shrew",
        "Tiny eyes, no external ear flaps visible",
        "Venomous saliva used to subdue prey — unique among Louisiana mammals"
      ],
      "habitats": [
        "Moist woodlands with leaf litter",
        "Fields and grassy areas with thick ground cover",
        "Around logs, stumps, and burrows"
      ],
      "note": "The only Louisiana mammal with venomous saliva, which it uses to subdue insects, worms, and even small vertebrates. Distinguished from the least shrew by its larger size, darker color, and longer tail.",
      "groups": ["insectivore"],
      "records": 63,
      "months": [4, 2, 5, 14, 9, 5, 0, 4, 3, 7, 14, 5],
      "taxonId": 46886,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Southern short-tailed shrew",
        "url": "https://en.wikipedia.org/wiki/Southern_short-tailed_shrew",
        "summary": "The southern short-tailed shrew is a gray, short-tailed shrew that inhabits the eastern United States."
      }
    },
    "eastern_mole": {
      "name": "Eastern Mole",
      "sci": "Scalopus aquaticus",
      "family": "Talpidae",
      "length": "5–7 in (incl. tail)",
      "features": [
        "Cylindrical body built for tunneling",
        "No visible external eyes or ears",
        "Extremely broad, shovel-like front feet turned outward for digging",
        "Velvety gray fur that lies flat in any direction",
        "Pointed, naked snout"
      ],
      "habitats": [
        "Lawns, pastures, and gardens with loose soil",
        "Open woodlands and fields",
        "Rarely seen above ground — detected by raised ridge tunnels and volcano-shaped mole hills"
      ],
      "note": "Almost never seen alive above ground; most encounters are with its telltale surface tunnel ridges and conical mole hills, or with dead individuals pushed out of burrows.",
      "groups": ["insectivore"],
      "records": 40,
      "months": [2, 2, 5, 7, 3, 5, 1, 2, 4, 4, 6, 1],
      "taxonId": 47014,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern mole",
        "url": "https://en.wikipedia.org/wiki/Eastern_mole",
        "summary": "The eastern mole or common mole is a medium-sized North American mole. It is the only species in the genus Scalopus. It is found in forested and open areas with moist sandy soils in northern Mexico, the eastern United States and the southwestern corner of Ontario in Canada."
      }
    },
    "nine_banded_armadillo": {
      "name": "Nine-banded Armadillo",
      "sci": "Dasypus novemcinctus",
      "family": "Dasypodidae",
      "length": "24–32 in (incl. tail)",
      "features": [
        "Leathery armored shell of bony plates",
        "Usually nine flexible bands across the midsection",
        "Long, ringed tail",
        "Large digging claws on the front feet",
        "Pointed snout, pink-gray skin"
      ],
      "habitats": [
        "Woodlands and forest edges",
        "Bottomland hardwood forests",
        "Fields, pastures, and roadsides — frequently seen as roadkill"
      ],
      "groups": ["armadillo"],
      "records": 17,
      "months": [1, 2, 3, 3, 0, 0, 1, 0, 5, 1, 1, 0],
      "taxonId": 47075,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Nine-banded armadillo",
        "url": "https://en.wikipedia.org/wiki/Nine-banded_armadillo",
        "summary": "The nine-banded armadillo, also called the nine-banded long-nosed armadillo or common armadillo, is a species of armadillo native to South America. The Mexican long-nosed armadillo of North America was formerly treated as a subspecies of the nine-banded armadillo."
      }
    },
    "eastern_cottontail": {
      "name": "Eastern Cottontail",
      "sci": "Sylvilagus floridanus",
      "family": "Leporidae",
      "length": "14–19 in",
      "features": [
        "Medium-sized rabbit with grayish-brown fur",
        "Distinctive white cotton-ball tail",
        "Ears relatively short compared to a jackrabbit",
        "Reddish-brown nape patch",
        "Large hind feet for quick, bounding escape"
      ],
      "habitats": ["Fields, meadows, and pastures", "Suburban yards and gardens", "Brushy edges and fencerows"],
      "note": "Can be confused with the swamp rabbit, but the eastern cottontail is smaller, paler, and stays in drier fields/gardens rather than swampy bottomlands, and it avoids swimming.",
      "groups": ["rabbit"],
      "records": 248,
      "months": [7, 10, 18, 60, 65, 38, 30, 12, 5, 7, 7, 3],
      "taxonId": 43111,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern cottontail",
        "url": "https://en.wikipedia.org/wiki/Eastern_cottontail",
        "summary": "The eastern cottontail is a species of rabbit in the family Leporidae."
      }
    },
    "swamp_rabbit": {
      "name": "Swamp Rabbit",
      "sci": "Sylvilagus aquaticus",
      "family": "Leporidae",
      "length": "18–22 in",
      "features": [
        "Larger and darker than the eastern cottontail",
        "Rusty-brown to blackish coarse fur",
        "Ears slightly smaller relative to its larger body",
        "Excellent swimmer, will take to water to escape predators",
        "Louisiana's largest cottontail-type rabbit"
      ],
      "habitats": [
        "Swamps and bottomland hardwood forests",
        "Marshes and areas along rivers and bayous",
        "Wet, flood-prone lowlands"
      ],
      "note": "Closely tied to wet habitats and readily swims to escape danger, unlike the eastern cottontail which avoids water. Larger and darker overall than the cottontail.",
      "groups": ["rabbit"],
      "records": 1007,
      "months": [22, 66, 89, 303, 179, 112, 64, 51, 54, 81, 50, 27],
      "taxonId": 43116,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Swamp rabbit",
        "url": "https://en.wikipedia.org/wiki/Swamp_rabbit",
        "summary": "The swamp rabbit, also known as the cane cutter, swamper, or cane jake, is a species of cottontail rabbit found in the swamps and wetlands of the southern United States. It is herbivorous, territorial, and nocturnal."
      }
    },
    "white_tailed_deer": {
      "name": "White-tailed Deer",
      "sci": "Odocoileus virginianus",
      "family": "Cervidae",
      "length": "4.5–7 ft (incl. tail)",
      "features": [
        "Reddish-brown summer coat, grayish-brown in winter",
        "Large white tail ('flag') raised when alarmed and running",
        "White throat patch and white rings around the eyes",
        "Males grow branching antlers, shed annually",
        "Louisiana's only wild deer species"
      ],
      "habitats": [
        "Hardwood and mixed forests",
        "Forest edges, fields, and agricultural land",
        "Bottomland hardwoods and thickets"
      ],
      "groups": ["ungulate"],
      "records": 1014,
      "months": [77, 75, 77, 140, 54, 85, 111, 97, 82, 112, 106, 103],
      "taxonId": 42223,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "White-tailed deer",
        "url": "https://en.wikipedia.org/wiki/White-tailed_deer",
        "summary": "The white-tailed deer, also known commonly as the whitetail and the Virginia deer, is a medium-sized species of deer native to North and South America."
      }
    },
    "feral_hog": {
      "name": "Feral Hog",
      "sci": "Sus scrofa",
      "family": "Suidae",
      "length": "3–6 ft (incl. tail)",
      "features": [
        "Stocky, pig-like body with coarse bristly hair",
        "Coat color varies: black, brown, spotted, or reddish",
        "Straight tail (not curly like domestic show pigs)",
        "Elongated snout used for rooting up soil",
        "Often travels in family groups called sounders"
      ],
      "habitats": [
        "Bottomland hardwood forests and swamps",
        "Agricultural fields and pastures",
        "Nearly any habitat with cover and water access across Louisiana"
      ],
      "note": "Descended from escaped domestic pigs and introduced Eurasian wild boar; now a widespread, highly destructive invasive species whose rooting behavior causes major agricultural and ecological damage across Louisiana.",
      "groups": ["ungulate", "introduced"],
      "introduced": true,
      "records": 365,
      "months": [34, 25, 54, 44, 25, 21, 22, 24, 25, 45, 42, 45],
      "taxonId": 42134,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Wild boar",
        "url": "https://en.wikipedia.org/wiki/Wild_boar",
        "summary": "The wild boar, also known as the wild swine, common wild pig, Eurasian wild pig, or simply wild pig, is a suid native to much of Eurasia and North Africa and has been introduced to the Americas and Oceania. The species is now one of the widest-ranging mammals in the world as well as the most widespread suiform."
      }
    },
    "eastern_gray_squirrel": {
      "name": "Eastern Gray Squirrel",
      "sci": "Sciurus carolinensis",
      "family": "Sciuridae",
      "length": "16–20 in (incl. tail)",
      "features": [
        "Medium-sized tree squirrel with grizzled gray fur above",
        "White-edged, very bushy tail",
        "Whitish to pale gray belly",
        "Occasional all-black (melanistic) color morph in some LA populations",
        "Smaller and grayer overall than the fox squirrel"
      ],
      "habitats": [
        "Hardwood and mixed forests",
        "Urban and suburban parks and yards with mature trees",
        "Bottomland and upland woodlands statewide"
      ],
      "groups": ["rodent"],
      "records": 3137,
      "months": [176, 236, 418, 868, 322, 196, 112, 125, 158, 308, 239, 191],
      "taxonId": 46017,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern gray squirrel",
        "url": "https://en.wikipedia.org/wiki/Eastern_gray_squirrel",
        "summary": "The eastern gray squirrel, spelled as grey squirrel outside of the United States, is a species of tree squirrel in the genus Sciurus. It is native to eastern North America, where it is the most prodigious and ecologically essential natural forest regenerator."
      }
    },
    "eastern_fox_squirrel": {
      "name": "Eastern Fox Squirrel",
      "sci": "Sciurus niger",
      "family": "Sciuridae",
      "length": "18–28 in (incl. tail)",
      "features": [
        "Noticeably larger and more robust than the gray squirrel",
        "Highly variable coloring, often rusty-orange/tawny below with grizzled gray-brown above",
        "Some southern populations show a black face with white nose and ears",
        "Tail less full/bushy than the gray squirrel's",
        "Often forages more on the ground in open woods"
      ],
      "habitats": [
        "Open pine and mixed forests",
        "Woodland edges and agricultural margins",
        "Parklike woods with sparse understory"
      ],
      "groups": ["rodent"],
      "records": 869,
      "months": [72, 64, 153, 197, 95, 44, 38, 27, 51, 60, 57, 59],
      "taxonId": 46020,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Fox squirrel",
        "url": "https://en.wikipedia.org/wiki/Fox_squirrel",
        "summary": "The fox squirrel, also known as the eastern fox squirrel or Bryant's fox squirrel, is the largest species of tree squirrel native to North America. It is sometimes mistaken for the American red squirrel or eastern gray squirrel in areas where the species coexist, though they differ in size and coloration."
      }
    },
    "southern_flying_squirrel": {
      "name": "Southern Flying Squirrel",
      "sci": "Glaucomys volans",
      "family": "Sciuridae",
      "length": "8–10 in (incl. tail)",
      "features": [
        "Loose folds of skin (patagium) between front and back legs used to glide between trees",
        "Large, dark, prominent eyes for nocturnal vision",
        "Soft gray-brown fur above, white below",
        "Flattened, broad tail used for steering in flight",
        "Strictly nocturnal and rarely seen alive despite being common"
      ],
      "habitats": [
        "Mature hardwood and mixed forests with tree cavities",
        "Suburban woodlots with old trees",
        "Bottomland forest"
      ],
      "note": "Almost never observed in daylight; most encounters are of animals found roosting in nest boxes, attics, or tree cavities, or heard calling at night.",
      "groups": ["rodent"],
      "records": 85,
      "months": [4, 14, 8, 12, 4, 2, 3, 5, 5, 7, 10, 15],
      "taxonId": 46272,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Southern flying squirrel",
        "url": "https://en.wikipedia.org/wiki/Southern_flying_squirrel",
        "summary": "The southern flying squirrel, sometimes called the assapan or polatouche, is a species of squirrel in the family Sciuridae. G. volans is one of three species of flying squirrels found in North America. It is found in deciduous and mixed woods in the eastern half of North America, from southeastern Canada to Florida."
      }
    },
    "eastern_chipmunk": {
      "name": "Eastern Chipmunk",
      "sci": "Tamias striatus",
      "family": "Sciuridae",
      "length": "8.5–10 in (incl. tail)",
      "features": [
        "Bold black-and-white/tan longitudinal stripes down the back",
        "Reddish rump",
        "Distinctly smaller than any tree squirrel",
        "Carries food in internal cheek pouches",
        "Scurries on the ground and among rocks/logs rather than climbing high in trees"
      ],
      "habitats": [
        "Wooded ravines and bluff forests",
        "In Louisiana essentially confined to the Tunica Hills area of West Feliciana Parish"
      ],
      "note": "In Louisiana this species is a disjunct, highly localized population restricted to the wooded ravines of the Tunica Hills — encountering one elsewhere in the state would be highly unusual.",
      "groups": ["rodent", "rare"],
      "records": 90,
      "months": [5, 1, 8, 22, 12, 16, 4, 0, 4, 11, 11, 4],
      "taxonId": 46217,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern chipmunk",
        "url": "https://en.wikipedia.org/wiki/Eastern_chipmunk",
        "summary": "The eastern chipmunk is a chipmunk species found in eastern North America. It is the only living member of the genus Tamias."
      }
    },
    "hispid_cotton_rat": {
      "name": "Hispid Cotton Rat",
      "sci": "Sigmodon hispidus",
      "family": "Cricetidae",
      "length": "9–14 in (incl. tail)",
      "features": [
        "Robust, grizzled grayish-brown body",
        "Coarse, bristly (\"hispid\") fur texture",
        "Moderately long, sparsely-haired tail that is shorter than the body",
        "Small ears nearly hidden in the fur",
        "Grayish belly, not white"
      ],
      "habitats": [
        "Grassy fields and overgrown pastures",
        "Roadside ditches and fencerows",
        "Old fields and weedy edges statewide"
      ],
      "note": "Probably the most frequently encountered wild rodent in Louisiana, often found in grassy runways in dense vegetation.",
      "groups": ["rodent"],
      "records": 164,
      "months": [15, 16, 18, 28, 13, 9, 6, 6, 7, 28, 13, 7],
      "taxonId": 44902,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Hispid cotton rat",
        "url": "https://en.wikipedia.org/wiki/Hispid_cotton_rat",
        "summary": "The hispid cotton rat is a rat long thought to occur in parts of South America, Central America, and southern North America. However, recent taxonomic revisions, based on mitochondrial DNA sequence data, have split this widely distributed species into three separate species."
      }
    },
    "marsh_rice_rat": {
      "name": "Marsh Rice Rat",
      "sci": "Oryzomys palustris",
      "family": "Cricetidae",
      "length": "9–12 in (incl. tail)",
      "features": [
        "Slender, semi-aquatic build",
        "Grayish-brown fur above, paler below",
        "Long, scaly tail about equal to body length",
        "Swims and dives readily",
        "Small eyes and ears relative to body"
      ],
      "habitats": [
        "Freshwater and brackish marshes",
        "Wet grassy areas and marsh edges",
        "Ditches and swales near coastal wetlands"
      ],
      "groups": ["rodent"],
      "records": 9,
      "months": [0, 1, 4, 0, 0, 2, 0, 0, 0, 2, 0, 0],
      "taxonId": 44470,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Marsh rice rat",
        "url": "https://en.wikipedia.org/wiki/Marsh_rice_rat",
        "summary": "The marsh rice rat is a semiaquatic North American rodent in the family Cricetidae. It usually occurs in wetland habitats, such as swamps and salt marshes."
      }
    },
    "eastern_woodrat": {
      "name": "Eastern Woodrat",
      "sci": "Neotoma floridana",
      "family": "Cricetidae",
      "length": "12–17 in (incl. tail)",
      "features": [
        "Large eyes and prominent ears",
        "Soft, grayish fur above",
        "Clean white belly and white feet",
        "Well-furred tail (not naked or scaly-looking)",
        "Builds large, conspicuous stick and debris nests (\"middens\") often decorated with shiny objects"
      ],
      "habitats": [
        "Bottomland hardwood forest",
        "Wooded bluffs and ravines with rock outcrops or brush piles",
        "Dense thickets near forest edges"
      ],
      "note": "Also called the \"pack rat\" for its habit of collecting and hoarding shiny or unusual objects into its stick-pile nest.",
      "groups": ["rodent"],
      "records": 15,
      "months": [0, 1, 1, 2, 4, 2, 1, 0, 1, 0, 2, 1],
      "taxonId": 44744,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern woodrat",
        "url": "https://en.wikipedia.org/wiki/Eastern_woodrat",
        "summary": "The eastern woodrat, also known as the Florida woodrat or bush rat, is a pack rat native to the central and Eastern United States. It constructs large dens that may serve as nests for many generations and stores food in outlying caches for the winter."
      }
    },
    "white_footed_mouse": {
      "name": "White-footed Mouse",
      "sci": "Peromyscus leucopus",
      "family": "Cricetidae",
      "length": "5.5–8 in (incl. tail)",
      "features": [
        "Large dark eyes and big ears",
        "Sharply bicolored tail, dark above and white below",
        "Bright reddish-brown upperparts",
        "White underparts and feet",
        "Smaller and brighter-colored than the cotton mouse"
      ],
      "habitats": ["Drier upland woods", "Fencerows and brushy field edges", "Woodlots and forest edge habitat"],
      "note": "Nearly identical to the cotton mouse in the field; the two are most reliably separated by habitat (drier upland sites for white-footed mouse vs. wetter bottomlands/swamps for cotton mouse) rather than appearance alone.",
      "groups": ["rodent"],
      "records": 4,
      "months": [0, 1, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 44395,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "White-footed mouse",
        "url": "https://en.wikipedia.org/wiki/White-footed_mouse",
        "summary": "The white-footed mouse is a rodent native to North America from southern Canada to the Southwestern United States and Mexico. It is a species of the genus Peromyscus, a closely related group of New World mice often called \"deermice\". In the Maritimes, its only location is a disjunct population in southern Nova Scotia."
      }
    },
    "cotton_mouse": {
      "name": "Cotton Mouse",
      "sci": "Peromyscus gossypinus",
      "family": "Cricetidae",
      "length": "6–8.5 in (incl. tail)",
      "features": [
        "Large dark eyes and big ears",
        "Sharply bicolored tail, dark above and white below",
        "Duller, darker brown upperparts than white-footed mouse",
        "White underparts and feet",
        "Generally larger and more heavily built than the white-footed mouse"
      ],
      "habitats": ["Bottomland hardwood forest", "Swamps and wet lowland woods", "Areas near water with dense cover"],
      "note": "Nearly identical to the white-footed mouse in the field; the two are most reliably separated by habitat (wetter bottomlands/swamps for cotton mouse vs. drier upland sites for white-footed mouse) rather than appearance alone.",
      "groups": ["rodent"],
      "records": 5,
      "months": [0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1, 1],
      "taxonId": 44416,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Cotton mouse",
        "url": "https://en.wikipedia.org/wiki/Cotton_mouse",
        "summary": "The cotton mouse is a species of rodent in the family Cricetidae. It is a species of the genus Peromyscus, a closely related group of New World mice often called \"deermice\". It is endemic to the woodlands of the Southern United States."
      }
    },
    "golden_mouse": {
      "name": "Golden Mouse",
      "sci": "Ochrotomys nuttalli",
      "family": "Cricetidae",
      "length": "5.5–7.5 in (incl. tail)",
      "features": [
        "Distinctly golden-orange to rich cinnamon fur above",
        "Pure white underparts",
        "Very soft, dense fur texture",
        "Bicolored tail",
        "Builds a distinctive globular nest of leaves and bark in shrubs or vine tangles above ground"
      ],
      "habitats": [
        "Dense understory with honeysuckle or greenbrier tangles",
        "Shrubby forest edges and thickets",
        "Bottomland and upland forests with heavy vine cover"
      ],
      "groups": ["rodent"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 45712,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Golden mouse",
        "url": "https://en.wikipedia.org/wiki/Golden_mouse",
        "summary": "The golden mouse is a species of New World mouse. It is usually 5–8 inches (12–25 cm) in body length, and has a soft pelage that ranges from golden-brownish to burnt orange in color."
      }
    },
    "eastern_harvest_mouse": {
      "name": "Eastern Harvest Mouse",
      "sci": "Reithrodontomys humulis",
      "family": "Cricetidae",
      "length": "4.5–5.5 in (incl. tail)",
      "features": [
        "Among the smallest rodents in Louisiana",
        "Grayish-brown fur above",
        "Long, thin tail relative to body size",
        "Small, delicate build",
        "Builds a small woven grass nest near ground level"
      ],
      "habitats": [
        "Old fields and broomsedge grasslands",
        "Weedy roadsides and fallow fields",
        "Dense grassy cover statewide"
      ],
      "groups": ["rodent"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 44433,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern harvest mouse",
        "url": "https://en.wikipedia.org/wiki/Eastern_harvest_mouse",
        "summary": "The eastern harvest mouse is a species of rodent in the family Cricetidae. It is endemic to the Southeastern United States. Its natural habitats are subtropical or tropical seasonally wet or flooded lowland grassland, swamps, and pastureland."
      }
    },
    "house_mouse": {
      "name": "House Mouse",
      "sci": "Mus musculus",
      "family": "Muridae",
      "length": "5.5–7.5 in (incl. tail)",
      "features": [
        "Small size with a pointed snout",
        "Uniformly dull grayish-brown fur, including the belly (not white like native mice)",
        "Naked, scaly tail about as long as the body",
        "Relatively small eyes and ears compared to native Peromyscus mice",
        "Almost always found in or immediately around buildings and human structures"
      ],
      "habitats": [
        "Homes, barns, and other buildings",
        "Grain storage and agricultural structures",
        "Urban and suburban areas around human development"
      ],
      "note": "Introduced from Eurasia with European colonization; now found worldwide in close association with people. The gray (not white) belly is a key feature separating it from native white-bellied mice.",
      "groups": ["rodent", "introduced"],
      "introduced": true,
      "records": 32,
      "months": [2, 3, 3, 4, 3, 7, 0, 0, 4, 2, 4, 2],
      "taxonId": 44705,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "House mouse",
        "url": "https://en.wikipedia.org/wiki/House_mouse",
        "summary": "The house mouse is a small mammal of the rodent family Muridae, characteristically having a pointed snout, large rounded ears, and a long and almost hairless tail. It is one of the most abundant species of the genus Mus."
      }
    },
    "norway_rat": {
      "name": "Norway Rat",
      "sci": "Rattus norvegicus",
      "family": "Muridae",
      "length": "12–18 in (incl. tail)",
      "features": [
        "Large, robust body",
        "Coarse grayish-brown fur",
        "Naked, scaly tail that is SHORTER than the head-and-body length",
        "Small, close-set ears",
        "Blunt snout"
      ],
      "habitats": [
        "Sewers, dumps, and building foundations",
        "Urban and agricultural areas around human structures",
        "Wharves, ports, and food storage sites"
      ],
      "note": "Introduced from Asia via European shipping routes; now one of the world's most widespread invasive rodents and Louisiana's common \"sewer rat.\"",
      "groups": ["rodent", "introduced"],
      "introduced": true,
      "records": 17,
      "months": [2, 2, 2, 0, 4, 2, 3, 1, 1, 3, 1, 1],
      "taxonId": 44576,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Brown rat",
        "url": "https://en.wikipedia.org/wiki/Brown_rat",
        "summary": "The brown rat, also known as the common rat, street rat, sewer rat, wharf rat, Hanover rat, Norway rat and Norwegian rat, is a widespread, common species of rat. One of the largest muroids, it is a brown or grey rodent with a body length of up to 28 cm (11 in) long, and a tail slightly shorter than that."
      }
    },
    "baird_pocket_gopher": {
      "name": "Baird's Pocket Gopher",
      "sci": "Geomys breviceps",
      "family": "Geomyidae",
      "length": "7–9.5 in (incl. tail)",
      "features": [
        "Stout, short-legged, burrowing body shape",
        "Small eyes and ears, blind-looking appearance",
        "Large external fur-lined cheek pouches opening on the outside of the face — unique among LA rodents",
        "Huge, visible orange incisors",
        "Powerful, well-clawed front feet for digging",
        "Short, nearly naked tail"
      ],
      "habitats": [
        "Sandy or loose well-drained soils",
        "Fields, pastures, and roadsides",
        "Open ground suitable for extensive burrow systems"
      ],
      "note": "Creates distinctive fan-shaped soil mounds at burrow openings, differing from the volcano-shaped mounds made by the eastern mole.",
      "groups": ["rodent"],
      "records": 31,
      "months": [3, 4, 2, 4, 2, 3, 1, 3, 4, 4, 4, 1],
      "taxonId": 44054,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Baird's pocket gopher",
        "url": "https://en.wikipedia.org/wiki/Baird's_pocket_gopher",
        "summary": "Baird's pocket gopher or the Louisiana pocket gopher is a species of pocket gopher that is native to the southern United States. In total, there are three almost identical species of eastern pocket gopher; Geomys attwateri, G. bursarius, and G. breviceps."
      }
    }
  },
  "key": {
    "root": {
      "q": "Does the animal fly using thin, membranous wings (a bat)?",
      "tip": "Bats are the only Louisiana mammals capable of true flight, with wings formed from a skin membrane stretched between elongated finger bones.",
      "choices": [
        {"text": "Yes — flies on membranous wings (bat)", "next": "m1_root", "photo": "big_brown_bat"},
        {"text": "No — does not fly", "next": "land_root", "photo": "white_tailed_deer"}
      ]
    },
    "land_root": {
      "q": "Is the animal primarily aquatic — living mostly in or right at the water's edge with obvious swimming adaptations (webbed feet, a paddle/rudder tail, or flippers), or is it a fully marine mammal with no legs at all?",
      "tip": "Beavers, muskrats, nutria, otters, and mink all spend most of their time in or beside water with clear aquatic adaptations; dolphins and manatees never leave the water. All other Louisiana mammals are primarily terrestrial, even if they can swim when needed (like the swamp rabbit).",
      "choices": [
        {"text": "Aquatic or marine — lives mostly in water", "next": "m2_root", "photo": "american_beaver"},
        {"text": "Terrestrial — lives mostly on land", "next": "terrestrial_root", "photo": "white_tailed_deer"}
      ]
    },
    "terrestrial_root": {
      "q": "Is the animal a carnivore — does it have prominent canine teeth, claws, and a predator's body plan (dog-, cat-, or weasel-like, including bears, foxes, coyote, raccoon, skunks, and bobcat)?",
      "tip": "Louisiana's carnivores (order Carnivora) share sharp canine teeth and clawed paws built for catching prey or scavenging, distinguishing them from rodents, rabbits, hoofed animals, and insectivores.",
      "choices": [
        {"text": "Yes — carnivore (dog-, cat-, bear-, or weasel-like predator)", "next": "m3_root", "photo": "coyote"},
        {"text": "No — not a carnivore", "next": "nonpredator_root", "photo": "white_tailed_deer"}
      ]
    },
    "nonpredator_root": {
      "q": "Is the animal a rodent — does it have a pair of large, continuously growing, chisel-like front incisor teeth used for gnawing (as in squirrels, mice, rats, and the pocket gopher)?",
      "tip": "Rodents are defined by their ever-growing incisor teeth used for gnawing; this separates squirrels, mice, rats, and the pocket gopher from the opossum, insectivores, armadillo, rabbits, and hoofed mammals in the remaining group.",
      "choices": [
        {"text": "Yes — rodent with gnawing incisors (squirrel, mouse, rat, or gopher)", "next": "m5_root", "photo": "eastern_gray_squirrel"},
        {"text": "No — opossum, shrew, mole, armadillo, rabbit, or hoofed animal", "next": "m4_root", "photo": "white_tailed_deer"}
      ]
    },
    "m1_root": {
      "q": "Does the tail extend noticeably beyond the edge of the tail membrane (a long free tail), and do the lips look wrinkled/vertically creased?",
      "tip": "This 'free tail' sticking out past the membrane, plus wrinkled lips, is unique among Louisiana bats.",
      "choices": [
        {"text": "Yes — tail projects freely past membrane, wrinkled lips, fast direct flight, huge colonies", "species": "brazilian_freetailed_bat", "photo": "brazilian_freetailed_bat"},
        {"text": "No — tail is fully enclosed in the tail membrane", "next": "m1_ears", "photo": "big_brown_bat"}
      ]
    },
    "m1_ears": {
      "q": "Are the ears enormous (over 1 inch), rabbit-like, joined or nearly touching at the base, and do they curl up like a ram's horn when the bat is resting?",
      "tip": "No other Louisiana bat has ears this large relative to its head.",
      "choices": [
        {"text": "Yes — huge curling rabbit-like ears, pale belly, roosts in hollow trees/old buildings/cisterns", "species": "rafinesques_bigeared_bat", "photo": "rafinesques_bigeared_bat"},
        {"text": "No — ears are modest/proportionate in size", "next": "m1_furtail", "photo": "big_brown_bat"}
      ]
    },
    "m1_furtail": {
      "q": "Is the fur a bright rusty-red, orange, or mahogany color, with the top of the tail membrane heavily furred all the way to the edge?",
      "tip": "Red and seminole bats both densely fur their tail membrane and roost solitarily hanging in foliage, looking like a dead leaf.",
      "choices": [
        {"text": "Yes — vivid reddish/mahogany fur, fully furred tail membrane", "next": "m1_redcolor", "photo": "eastern_red_bat"},
        {"text": "No — different color, or tail membrane sparsely furred/bare", "next": "m1_yellowsplit", "photo": "northern_yellow_bat"}
      ]
    },
    "m1_redcolor": {
      "q": "Is the fur a bright brick-red to rusty-orange (males often frosted with white tips, females duller/washed orange), roosting solitarily among tree leaves rather than specifically in Spanish moss?",
      "tip": "Seminole bat looks similar but is more mahogany/chestnut with a subtler frosted look and favors Spanish moss in the Deep South.",
      "choices": [
        {"text": "Yes — brick-red/orange, general foliage roosting", "species": "eastern_red_bat", "photo": "eastern_red_bat"},
        {"text": "No — mahogany or chestnut color with a light frosted look, strongly associated with Spanish moss", "species": "seminole_bat", "photo": "seminole_bat"}
      ]
    },
    "m1_yellowsplit": {
      "q": "Is the fur a yellowish-brown to olive-tan color, with the tail membrane mostly bare/unfurred (only lightly furred near the base), and does it roost in clumps of Spanish moss or palm fronds?",
      "tip": "This mostly-naked tail membrane is the key difference from the similarly foliage-roosting red and seminole bats, which have fully furred tail membranes.",
      "choices": [
        {"text": "Yes — yellow-olive fur, bare tail membrane, Spanish moss roosts", "species": "northern_yellow_bat", "photo": "northern_yellow_bat"},
        {"text": "No — different color pattern, not a Spanish-moss specialist", "next": "m1_size1", "photo": "hoary_bat"}
      ]
    },
    "m1_size1": {
      "q": "Is this a very large bat (~15 in wingspan) with frosted grayish-brown fur all over from white-tipped hairs (a 'hoary' look), and a yellowish patch on the throat?",
      "tip": "Hoary bat is the largest bat in Louisiana and unmistakably frosted from head to tail.",
      "choices": [
        {"text": "Yes — large, heavily frosted gray-brown, yellowish throat patch", "species": "hoary_bat", "photo": "hoary_bat"},
        {"text": "No — smaller, or frosting pattern different", "next": "m1_size2", "photo": "silver_haired_bat"}
      ]
    },
    "m1_size2": {
      "q": "Is the fur blackish with scattered silvery-white tipped hairs concentrated on the back (giving a frosted black look), with slow fluttery flight, and mainly seen as a migrant in fall/winter?",
      "tip": "Silver-haired bats are uncommon in Louisiana, passing through mainly during migration and winter.",
      "choices": [
        {"text": "Yes — blackish fur frosted silver on the back, slow flight, migrant/winter", "species": "silver_haired_bat", "photo": "silver_haired_bat"},
        {"text": "No — different coloring, present through the warmer months", "next": "m1_size3", "photo": "big_brown_bat"}
      ]
    },
    "m1_size3": {
      "q": "Is this a large bat (13–14 in wingspan) with plain, uniform, glossy brown fur (no frosting or banding), a broad blunt nose, and slow, steady, direct flight?",
      "tip": "Big brown bat is one of our largest, most common building-roosting bats, with unremarkable solid-brown fur.",
      "choices": [
        {"text": "Yes — large, glossy plain brown, blunt broad muzzle, direct flight", "species": "big_brown_bat", "photo": "big_brown_bat"},
        {"text": "No — smaller bat, or fur not plain/glossy brown", "next": "m1_size4", "photo": "tricolored_bat"}
      ]
    },
    "m1_size4": {
      "q": "Is this a tiny bat with hairs that show three distinct color bands (dark base, yellowish middle, dark tip) giving a frosted yellowish look, a pinkish forearm, and weak, erratic, fluttery flight?",
      "tip": "Tricolored bat (formerly eastern pipistrelle) is one of our smallest bats and flies with a distinctive weak, bouncy flutter.",
      "choices": [
        {"text": "Yes — tiny, tricolored/banded hairs, pinkish forearm, weak fluttery flight", "species": "tricolored_bat", "photo": "tricolored_bat"},
        {"text": "No — different fur pattern or flight style", "next": "m1_myoevening", "photo": "southeastern_myotis"}
      ]
    },
    "m1_myoevening": {
      "q": "Is the fur woolly and grayish-brown, and is the bat closely tied to cypress swamps and other water, roosting in tree cavities or under bridges near water and foraging low over the water surface?",
      "tip": "Southeastern myotis is a swamp specialist; evening bat is a duller brown habitat generalist that looks like a miniature big brown bat.",
      "choices": [
        {"text": "Yes — woolly gray-brown fur, cypress swamp/water specialist, tree cavity or bridge roosts over water", "species": "southeastern_myotis", "photo": "southeastern_myotis"},
        {"text": "No — small, dull uniform brown fur, short rounded ears, resembles a miniature big brown bat, forms large maternity colonies in buildings/bridges", "species": "evening_bat", "photo": "evening_bat"}
      ]
    },
    "m2_root": {
      "q": "Is the animal a fully aquatic marine mammal with no visible legs, living entirely in open water (bays, Gulf, large rivers) — as opposed to a fur-covered animal with four legs that swims but also hauls out on land or banks?",
      "tip": "Dolphins and manatees never leave the water and have no visible limbs (only flippers/flukes). Beavers, muskrats, nutria, otters, and mink all have fur, four legs, and come out onto banks, logs, or land.",
      "choices": [
        {"text": "Fully aquatic, no legs — flippers/flukes only, gray, hairless-looking skin", "next": "m2_marine", "photo": "bottlenose_dolphin"},
        {"text": "Furred, four-legged, semi-aquatic (uses banks/land as well as water)", "next": "m2_furbearer", "photo": "american_beaver"}
      ]
    },
    "m2_marine": {
      "q": "Does the animal have a tall, curved dorsal fin on its back and a slender build with a distinct beak, or is it large, gray, and rotund with NO dorsal fin at all and a paddle-shaped (rounded, not forked) tail?",
      "tip": "Bottlenose dolphins have a prominent curved dorsal fin and a two-lobed forked tail fluke, moving in active groups, often leaping/porpoising. Manatees are much bulkier, wrinkled, have no dorsal fin whatsoever, and a single rounded paddle-shaped tail, moving slowly near the surface.",
      "choices": [
        {"text": "Curved dorsal fin present, forked tail fluke, sleek fast swimmer", "species": "bottlenose_dolphin", "photo": "bottlenose_dolphin"},
        {"text": "No dorsal fin, rounded paddle tail, large bulky wrinkled gray body", "species": "west_indian_manatee", "photo": "west_indian_manatee"}
      ]
    },
    "m2_furbearer": {
      "q": "Is it a large-to-medium rodent with a distinctive hairless, scaly, or sparsely-furred rat-like tail used for swimming, or is it a sleek, whiskered, carnivorous mustelid with a furred tail and pointed canine teeth?",
      "tip": "Beaver, muskrat, and nutria are rodents with a bare/scaly tail specialized for swimming and no white chin patch. River otters and mink are weasel-family carnivores with fully furred tails, sharp canine teeth, and a more elongated, tapering body shape.",
      "choices": [
        {"text": "Rodent with bare/scaly rat-like or paddle-like tail", "next": "m2_rodent", "photo": "american_beaver"},
        {"text": "Mustelid (weasel family) with furred tapering tail and sleek carnivore body", "next": "m2_mustelid", "photo": "north_american_river_otter"}
      ]
    },
    "m2_rodent": {
      "q": "Look closely at the tail in cross-section: is it FLAT and BROAD like a canoe paddle (flattened top-to-bottom), or is it a much thinner rat-like tail (either flattened side-to-side or perfectly round)?",
      "tip": "The beaver's paddle tail is unmistakable — wide, flat, scaly, and broad enough to slap the water loudly. Muskrat and nutria both have long, thin, rat-like tails that are nothing like a paddle.",
      "choices": [
        {"text": "Tail is a broad, flat, scaly paddle; animal is very large (largest rodent in Louisiana) with orange-brown fur", "species": "american_beaver", "photo": "american_beaver"},
        {"text": "Tail is long and thin, rat-like (not a broad paddle)", "next": "m2_rattail", "photo": "muskrat"}
      ]
    },
    "m2_rattail": {
      "q": "Is the thin rat-like tail flattened SIDE-TO-SIDE (laterally compressed, like a blade standing on edge) on a smaller animal, or perfectly ROUND in cross-section on a larger animal with prominent white whiskers and big orange-yellow front teeth?",
      "tip": "Muskrat: smaller (body about cat-sized), tail compressed side-to-side like a thin vertical blade, builds small dome lodges of vegetation or bank burrows. Nutria: intermediate size between muskrat and beaver, tail perfectly round with no flattening at all, long white whiskers, and large orange-yellow incisors visible even with the mouth closed — an invasive species from South America.",
      "choices": [
        {"text": "Smaller, tail laterally flattened (thin vertical blade shape), dark brown fur", "species": "muskrat", "photo": "muskrat"},
        {"text": "Larger, tail perfectly round, white whiskers, orange-yellow incisors visible", "species": "nutria", "photo": "nutria"}
      ]
    },
    "m2_mustelid": {
      "q": "Is the animal large and long-bodied (up to 4+ ft including tail) with a thick, tapering, muscular tail, short dense fur, small rounded ears, and very playful/social behavior (sliding on mud banks, groups), or is it much smaller and slimmer with a uniformly dark chocolate-brown coat and a small white patch on the chin?",
      "tip": "River otters are noticeably larger and bulkier than mink, with a thick tail that is widest at the base and tapers to a point (not flat, not bushy-thin), and are highly social, often seen in family groups sliding down banks or porpoising through water. Mink are much smaller and slimmer, weasel-shaped, solitary, with a bushy tail only about a third of body length and a diagnostic small white chin patch; they travel on land more readily than otters.",
      "choices": [
        {"text": "Large, sleek, thick tapering tail, no white chin patch, social/playful", "species": "north_american_river_otter", "photo": "north_american_river_otter"},
        {"text": "Small, slender, weasel-shaped, dark chocolate-brown with small white chin patch", "species": "american_mink", "photo": "american_mink"}
      ]
    },
    "m3_root": {
      "q": "How big and bulky is the animal, and what's its overall body shape?",
      "tip": "Louisiana's only bear is unmistakable once you rule out size — everything else in this group is dog-, cat-, or weasel-sized.",
      "choices": [
        {"text": "Very large (5–6 ft), heavy-bodied, solid black all over, no visible tail, small rounded ears", "species": "louisiana_black_bear", "photo": "louisiana_black_bear"},
        {"text": "Small to medium-sized (under 4 ft), with a visible tail", "next": "m3_cat_or_other", "photo": "raccoon"}
      ]
    },
    "m3_cat_or_other": {
      "q": "Does it have a short 'bobbed' stub tail, retractable claws, and a rounded cat-like face — or a longer tail and a dog-like or elongated body?",
      "tip": "Bobcat is Louisiana's only wildcat and the only species in this batch with a stub tail only a few inches long.",
      "choices": [
        {"text": "Short bobbed tail (a few inches, black-tipped above, white below), tufted ear tips, spotted tawny-brown coat, facial ruff", "species": "bobcat", "photo": "bobcat"},
        {"text": "Tail is at least half the body length (bushy or slender), muzzle is pointed/elongated rather than rounded", "next": "m3_canid_or_other", "photo": "coyote"}
      ]
    },
    "m3_canid_or_other": {
      "q": "Does it have an erect-eared, pointed-muzzled dog-like head shape — or a flatter, more compact head with a ringed tail or a small elongated weasel/skunk-like body?",
      "tip": "This splits the three wild canids (coyote, red fox, gray fox) from the raccoon and the weasel/skunk group.",
      "choices": [
        {"text": "Dog-like head with erect pointed ears and a narrow pointed muzzle; long bushy tail", "next": "m3_canid", "photo": "coyote"},
        {"text": "Ringed tail with a black facial mask, OR a small elongated low-slung body with short legs", "next": "m3_raccoon_or_small", "photo": "raccoon"}
      ]
    },
    "m3_canid": {
      "q": "How large is the animal, and what color is the tail tip?",
      "tip": "Coyote is clearly larger than either fox; the two foxes are separated by tail-tip color and other markings.",
      "choices": [
        {"text": "Dog-sized (largest of the three), grizzled gray-brown coat, long bushy tail with a black tip carried low/drooping when running", "species": "coyote", "photo": "coyote"},
        {"text": "Smaller, cat-sized fox with a bushy tail", "next": "m3_fox", "photo": "red_fox"}
      ]
    },
    "m3_fox": {
      "q": "What color is the coat, and is the tail tip white or black?",
      "tip": "The white tail tip on a red fox is diagnostic and holds true even in rare dark color morphs; gray fox instead has a black-and-rust pattern and climbs trees.",
      "choices": [
        {"text": "Rusty-orange coat, black leg 'socks', black ear backs, bushy tail ending in a WHITE tip", "species": "red_fox", "photo": "red_fox"},
        {"text": "Grizzled gray coat above with rusty-orange on neck/sides/legs, black stripe down top of tail ending in a BLACK tip; often seen climbing trees", "species": "gray_fox", "photo": "gray_fox"}
      ]
    },
    "m3_raccoon_or_small": {
      "q": "Does it have a black facial mask across the eyes and a thick tail with alternating black-and-gray rings — or is it a much smaller, slender, low-slung animal without a masked face?",
      "tip": "Raccoon's mask and ringed tail are unmistakable and rule it out immediately from the weasel/skunk group.",
      "choices": [
        {"text": "Black facial mask, bushy tail with 4–6 alternating black and gray/brown rings, grizzled gray-brown body, dexterous front paws", "species": "raccoon", "photo": "raccoon"},
        {"text": "No facial mask; small, slender, low-slung body (weasel or skunk-sized)", "next": "m3_weasel_or_skunk", "photo": "long_tailed_weasel"}
      ]
    },
    "m3_weasel_or_skunk": {
      "q": "Is the animal boldly patterned in black and white — or uniformly slender and brown/buff colored with no white patterning?",
      "tip": "This splits the two skunks (bold black-and-white warning coloration) from the long-tailed weasel (plain brown, no white pattern).",
      "choices": [
        {"text": "Bold black-and-white patterned coat, waddling gait, capable of spraying pungent musk in defense", "next": "m3_skunk", "photo": "striped_skunk"},
        {"text": "Rich brown above, buffy/cream below, extremely slender elongated body, black-tipped tail, bounding/looping gait", "species": "long_tailed_weasel", "photo": "long_tailed_weasel"}
      ]
    },
    "m3_skunk": {
      "q": "Is the white patterning solid, unbroken stripes down the back — or a broken pattern of white spots and short interrupted stripes?",
      "tip": "Eastern spotted skunk is much smaller than striped skunk and can perform a distinctive front-leg handstand display before spraying; striped skunk's pattern is solid and unbroken.",
      "choices": [
        {"text": "Solid white stripe splitting into a V (or two parallel stripes) down the back and onto the bushy tail; larger overall", "species": "striped_skunk", "photo": "striped_skunk"},
        {"text": "Broken/spotted pattern of white blotches and short interrupted stripes rather than solid lines; much smaller; may do a front-leg handstand as a warning display", "species": "eastern_spotted_skunk", "photo": "eastern_spotted_skunk"}
      ]
    },
    "m4_root": {
      "q": "Is the animal large and hoofed/tusked (deer- or pig-sized, over 3 ft long), or small to medium-sized without hooves?",
      "tip": "Deer and feral hogs are large ungulates far bigger than any other mammal in this group.",
      "choices": [
        {"text": "Large, hoofed or tusked animal (deer- or pig-sized)", "next": "m4_ungulate", "photo": "white_tailed_deer"},
        {"text": "Small to medium-sized, no hooves", "next": "m4_small", "photo": "virginia_opossum"}
      ]
    },
    "m4_ungulate": {
      "q": "Does it have slender legs with a large white tail ('flag') and (in males) branching antlers, or a stocky pig-like body with a straight tail and a long rooting snout?",
      "tip": "White-tailed deer raise their broad white tail like a flag when startled; feral hogs root in the soil with an elongated snout and never have antlers.",
      "choices": [
        {"text": "Slender-legged, white tail flag, antlers on males", "species": "white_tailed_deer", "photo": "white_tailed_deer"},
        {"text": "Stocky, bristly, pig-snouted rooting animal", "species": "feral_hog", "photo": "feral_hog"}
      ]
    },
    "m4_small": {
      "q": "Is the body covered in a hard, jointed armor shell of bony plates?",
      "tip": "The nine-banded armadillo is the only Louisiana mammal with a leathery armored carapace.",
      "choices": [
        {"text": "Covered in bony armor plates with flexible bands", "species": "nine_banded_armadillo", "photo": "nine_banded_armadillo"},
        {"text": "Covered in fur, no armor shell", "next": "m4_furred", "photo": "virginia_opossum"}
      ]
    },
    "m4_furred": {
      "q": "Does it have a long, naked, scaly, prehensile tail, a bare pointed pink snout, and naked black ears?",
      "tip": "The Virginia opossum is North America's only marsupial, with a distinctive rat-like naked tail it can use to grip branches.",
      "choices": [
        {"text": "Naked scaly prehensile tail, bare pink snout, naked ears", "species": "virginia_opossum", "photo": "virginia_opossum"},
        {"text": "No naked prehensile tail", "next": "m4_earsize", "photo": "eastern_cottontail"}
      ]
    },
    "m4_earsize": {
      "q": "Does it have long, prominent rabbit ears and a fluffy cotton-ball tail, or tiny/hidden eyes and ears with a short or invisible tail?",
      "tip": "Rabbits have long ears built for detecting predators; moles and shrews are small burrowing/foraging insectivores with reduced eyes and ears.",
      "choices": [
        {"text": "Long rabbit ears, cotton-ball tail", "next": "m4_rabbit", "photo": "eastern_cottontail"},
        {"text": "Tiny or hidden eyes/ears, short tail, small burrowing/foraging body", "next": "m4_insectivore", "photo": "eastern_mole"}
      ]
    },
    "m4_insectivore": {
      "q": "Does it have no visible external eyes or ears and extremely broad, shovel-like front feet turned outward for digging?",
      "tip": "The eastern mole is built for a completely subterranean life, with huge spade-like paws; shrews have tiny but visible eyes and normal small feet.",
      "choices": [
        {"text": "No visible eyes/ears, huge shovel-like front feet", "species": "eastern_mole", "photo": "eastern_mole"},
        {"text": "Tiny visible eyes, normal small feet, pointed snout", "next": "m4_shrew", "photo": "least_shrew"}
      ]
    },
    "m4_shrew": {
      "q": "Is it very tiny (2–3 in body) and grayish-brown with a tail distinctly shorter than its hind foot, or larger and stockier with dark gray to blackish velvety fur and a proportionally longer (though still short) tail?",
      "tip": "The least shrew is Louisiana's smallest mammal; the southern short-tailed shrew is noticeably larger, darker, and has venomous saliva.",
      "choices": [
        {"text": "Tiny, grayish-brown, tail shorter than hind foot", "species": "least_shrew", "photo": "least_shrew"},
        {"text": "Larger, stockier, dark gray to blackish, longer tail", "species": "southern_shorttailed_shrew", "photo": "southern_shorttailed_shrew"}
      ]
    },
    "m4_rabbit": {
      "q": "Is it a medium-sized, grayish-brown rabbit of fields and gardens that avoids water, or a larger, darker rusty-brown/blackish rabbit of swamps and bottomlands that swims readily?",
      "tip": "Swamp rabbits are bigger and darker than eastern cottontails, with slightly smaller ears relative to body size, and will dive into water to escape danger — cottontails avoid water.",
      "choices": [
        {"text": "Medium, grayish-brown, fields/gardens, avoids water", "species": "eastern_cottontail", "photo": "eastern_cottontail"},
        {"text": "Larger, darker rusty-brown/blackish, swampy habitat, swims well", "species": "swamp_rabbit", "photo": "swamp_rabbit"}
      ]
    },
    "m5_root": {
      "q": "Does the animal have a long bushy or flattened tail, larger body size, and is it active in trees or on the ground with visible large cheek pouches or bold back stripes (a squirrel or chipmunk type)?",
      "tip": "Squirrels and chipmunks are larger, tree-associated or highly visible ground-active rodents. Mice, rats, and the pocket gopher are smaller-bodied or burrowing.",
      "choices": [
        {"text": "Yes — squirrel-like or chipmunk-like animal", "next": "m5_sq1", "photo": "eastern_gray_squirrel"},
        {"text": "No — mouse-, rat-, or gopher-like animal", "next": "m5_gr1", "photo": "hispid_cotton_rat"}
      ]
    },
    "m5_sq1": {
      "q": "Does the animal have loose flaps of skin (a gliding membrane) between its front and back legs, large dark nocturnal eyes, and a flattened tail?",
      "tip": "The gliding membrane (patagium) is unmistakable and unique among Louisiana squirrels — but this species is strictly nocturnal and rarely seen.",
      "choices": [
        {"text": "Yes — gliding membrane present, large dark eyes, flat tail", "species": "southern_flying_squirrel", "photo": "southern_flying_squirrel"},
        {"text": "No — no gliding membrane", "next": "m5_sq2", "photo": "eastern_chipmunk"}
      ]
    },
    "m5_sq2": {
      "q": "Does the animal have bold black-and-white/tan longitudinal stripes running down its back and a reddish rump, and is it noticeably smaller than a squirrel?",
      "tip": "In Louisiana this striped, chipmunk-shaped rodent is essentially restricted to the wooded ravines of the Tunica Hills (West Feliciana Parish) — a genuinely local, notable find.",
      "choices": [
        {"text": "Yes — striped back, reddish rump, small size", "species": "eastern_chipmunk", "photo": "eastern_chipmunk"},
        {"text": "No — unstriped back, larger tree squirrel", "next": "m5_sq3", "photo": "eastern_gray_squirrel"}
      ]
    },
    "m5_sq3": {
      "q": "Is the animal noticeably large-bodied with variable coloring — often rusty-orange/tawny below with grizzled gray-brown above (sometimes black-faced with a white nose in southern populations) — and a less bushy tail?",
      "tip": "Fox squirrels are distinctly larger and more variably (often warmer/rustier) colored than gray squirrels, with a less full-looking tail.",
      "choices": [
        {"text": "Yes — larger, rusty/tawny tones, less bushy tail", "species": "eastern_fox_squirrel", "photo": "eastern_fox_squirrel"},
        {"text": "No — medium-sized, grizzled gray fur, white-edged very bushy tail, whitish belly (occasionally all-black melanistic morph)", "species": "eastern_gray_squirrel", "photo": "eastern_gray_squirrel"}
      ]
    },
    "m5_gr1": {
      "q": "Is the animal a stout, short-legged, nearly blind-looking burrower with tiny eyes and ears, large external fur-lined cheek pouches opening on the outside of its face, huge visible orange incisors, and powerful digging claws?",
      "tip": "External (outside-the-mouth) fur-lined cheek pouches and fan-shaped soil mounds at burrow entrances are unique to the pocket gopher among Louisiana rodents — very different from a mole's volcano-shaped mounds.",
      "choices": [
        {"text": "Yes — fossorial, external cheek pouches, huge orange incisors", "species": "baird_pocket_gopher", "photo": "baird_pocket_gopher"},
        {"text": "No — surface-dwelling mouse or rat type", "next": "m5_gr2", "photo": "hispid_cotton_rat"}
      ]
    },
    "m5_gr2": {
      "q": "Is the animal distinctly rat-sized (larger, more robust) rather than small mouse-sized?",
      "tip": "This splits the larger rat-bodied rodents (cotton rat, rice rat, woodrat, Norway rat) from the smaller true mice (Peromyscus, golden mouse, harvest mouse, house mouse).",
      "choices": [
        {"text": "Yes — larger, robust rat-type body", "next": "m5_rat1", "photo": "hispid_cotton_rat"},
        {"text": "No — small mouse-type body", "next": "m5_mouse1", "photo": "house_mouse"}
      ]
    },
    "m5_rat1": {
      "q": "Does the animal have a naked, scaly tail that is SHORTER than its head-and-body length, coarse grayish-brown fur, small close-set ears, and is it found in/around buildings, sewers, or dumps?",
      "tip": "The Norway rat's tail-shorter-than-body proportion plus its close ties to human structures separate it from Louisiana's native rats.",
      "choices": [
        {"text": "Yes — naked tail shorter than body, lives around human structures/sewers", "species": "norway_rat", "photo": "norway_rat"},
        {"text": "No — native wild rat, not tied to buildings", "next": "m5_rat2", "photo": "eastern_woodrat"}
      ]
    },
    "m5_rat2": {
      "q": "Does the animal have large dark eyes, big ears, soft grayish fur above with a clean WHITE belly and white feet, a well-furred (not naked-looking) tail, and does it build large stick-and-debris nests (\"middens\") often decorated with shiny objects?",
      "tip": "The white belly, furred tail, and conspicuous stick midden nests are diagnostic of the woodrat (\"pack rat\") among Louisiana's larger native rats.",
      "choices": [
        {"text": "Yes — white belly/feet, furred tail, builds stick middens", "species": "eastern_woodrat", "photo": "eastern_woodrat"},
        {"text": "No — grayish or dusky belly, sparsely-haired scaly-looking tail", "next": "m5_rat3", "photo": "hispid_cotton_rat"}
      ]
    },
    "m5_rat3": {
      "q": "Is the tail long and scaly, about EQUAL to the body length, and is the animal slender-bodied and closely tied to marshes or wet grassy areas, swimming readily?",
      "tip": "The rice rat is Louisiana's semi-aquatic marsh rat — a tail roughly equal to body length plus a strong marsh/wetland association distinguishes it from the more upland, shorter-tailed cotton rat.",
      "choices": [
        {"text": "Yes — slender, tail about equal to body length, marsh/wetland habitat, swims well", "species": "marsh_rice_rat", "photo": "marsh_rice_rat"},
        {"text": "No — robust body with coarse grizzled grayish-brown \"hispid\" (bristly) fur, tail clearly SHORTER than body, small ears nearly hidden in fur, common in grassy fields/overgrown areas", "species": "hispid_cotton_rat", "photo": "hispid_cotton_rat"}
      ]
    },
    "m5_mouse1": {
      "q": "Is the animal uniformly dull grayish-brown all over — including the belly — with a naked scaly tail about as long as its body, a pointed snout, and found almost always in or right around buildings?",
      "tip": "Unlike Louisiana's native white-bellied Peromyscus-type mice, the house mouse has a gray belly that matches its back, plus a strong association with human structures.",
      "choices": [
        {"text": "Yes — uniformly gray including belly, naked tail, lives in/around buildings", "species": "house_mouse", "photo": "house_mouse"},
        {"text": "No — white or whitish belly, found in natural habitats away from buildings", "next": "m5_mouse2", "photo": "golden_mouse"}
      ]
    },
    "m5_mouse2": {
      "q": "Is the animal distinctly golden-orange to rich cinnamon colored above with pure white underparts and very soft, dense fur, and does it build a distinctive globular nest of leaves/bark in shrubs or vine tangles above the ground?",
      "tip": "The golden mouse's warm golden-orange coat and characteristic above-ground globular nest are quite distinctive compared to Louisiana's other small native mice.",
      "choices": [
        {"text": "Yes — golden-orange coat, white belly, globular above-ground nest", "species": "golden_mouse", "photo": "golden_mouse"},
        {"text": "No — grayish-brown or reddish-brown coat, not golden-orange", "next": "m5_mouse3", "photo": "eastern_harvest_mouse"}
      ]
    },
    "m5_mouse3": {
      "q": "Is the animal tiny — among the smallest rodents in Louisiana — grayish-brown above with a long thin tail, and does it build a small woven grass nest near the ground in old fields or broomsedge?",
      "tip": "Its extremely small overall size and low woven grass nests in old-field/broomsedge habitat separate the harvest mouse from the larger deer-mouse-type Peromyscus.",
      "choices": [
        {"text": "Yes — extremely tiny size, long thin tail, low woven grass nest in old fields", "species": "eastern_harvest_mouse", "photo": "eastern_harvest_mouse"},
        {"text": "No — larger \"deer mouse\" type: large dark eyes, big ears, sharply bicolored tail (dark above, white below), reddish-brown to grayish-brown above, white below", "next": "m5_mouse4", "photo": "white_footed_mouse"}
      ]
    },
    "m5_mouse4": {
      "q": "Is the animal generally larger, darker/duller brown overall, and found in wetter bottomland hardwood forest or swamp habitat rather than dry upland woods?",
      "tip": "White-footed mouse and cotton mouse are extremely difficult to distinguish in the field and are best separated by habitat: cotton mouse favors wet bottomlands/swamps, while white-footed mouse favors drier upland woods and fencerows.",
      "choices": [
        {"text": "Yes — larger, darker/duller brown, wet bottomland/swamp habitat", "species": "cotton_mouse", "photo": "cotton_mouse"},
        {"text": "No — smaller, brighter reddish-brown, drier upland woods/fencerow habitat", "species": "white_footed_mouse", "photo": "white_footed_mouse"}
      ]
    }
  }
};
