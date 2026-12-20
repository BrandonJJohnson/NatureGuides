/* Butterflies of Louisiana: the dataset LouisianaButterflyIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaButterflyIdentificationKey",
  "pageTitle": "Louisiana Butterfly Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 101 species of Louisiana butterflies, with habitats, features, and iNaturalist data.",
  "title": "Butterflies of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any butterfly you encounter",
  "tabLabel": "Key Out a Butterfly",
  "introTitle": "Identify Your Butterfly",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 101 of Louisiana's regularly occurring butterflies, from swallowtails and fritillaries to hairstreaks, brushfoots, satyrs, and the many small skippers. Observe wing shape, color pattern, size, flight style, and habitat before focusing on fine detail.",
  "introNote": "One introduced species is included (Cabbage White, native to Europe). Several groups here — the marsh skippers, hairstreak pairs, azures, and look-alike duskywings especially — require very close inspection of small details like antenna-club spots, stigma shape, or underwing spot patterns to separate confidently, and some can only be told apart reliably by flight season.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Swallowtails", "group": "swallowtail"},
    {"label": "Longwings & Fritillaries", "group": "longwing"},
    {"label": "Whites & Sulphurs", "group": "white_sulphur"},
    {"label": "Hairstreaks, Blues & Coppers", "group": "gossamer_wing"},
    {"label": "Brushfoots", "group": "brushfoot"},
    {"label": "Admirals & Emperors", "group": "admiral"},
    {"label": "Milkweed Butterflies", "group": "milkweed"},
    {"label": "Satyrs", "group": "satyr"},
    {"label": "Skippers", "group": "skipper"},
    {"label": "Introduced", "group": "introduced"},
    {"label": "Rare / Notable", "group": "rare"}
  ],
  "againLabel": "Key Another Butterfly",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers common and regularly occurring Louisiana species · Seasonal forms, sexes, and individual variation may differ from the descriptions given",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 47224, "placeId": 27},
  "resources": ["bamona", "bugguide", "bugguidela"],
  "card": {
    "title": "Butterflies",
    "description": "From swallowtails and fritillaries to hairstreaks and the many small skippers, identify 101 of Louisiana's regularly occurring butterflies.",
    "cover": "eastern_tiger_swallowtail"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "pipevine_swallowtail": {
      "name": "Pipevine Swallowtail",
      "sci": "Battus philenor",
      "family": "Papilionidae",
      "length": "3-4.5 in",
      "features": [
        "Iridescent blue-green sheen washes across the entire hindwing upperside",
        "Underside hindwing shows a single row of large, round, bright orange spots set in blue-green iridescence",
        "Body is uniformly dark with no row of pale spots along the sides",
        "Long, slender, spatula-shaped tail on the hindwing"
      ],
      "habitats": [
        "Larvae feed exclusively on pipevine (Aristolochia species), which makes adults toxic to predators",
        "Found along woodland edges, streamsides, and gardens where pipevine grows",
        "Multiple broods from March through October in Louisiana"
      ],
      "note": "Frequently confused with dark-form female Eastern Tiger Swallowtail, Spicebush Swallowtail, and Black Swallowtail — the classic 'dark swallowtail' group. Pipevine is told apart by its strong all-over blue-green iridescence and single row of bold round orange spots below, without the double spot rows or pale body-side spots of Spicebush, and without the neat double row of yellow spots of Black Swallowtail.",
      "groups": ["swallowtail"],
      "records": 900,
      "months": [2, 3, 70, 175, 155, 63, 116, 142, 173, 82, 8, 0],
      "taxonId": 49972,
      "bugguide": "412",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Battus philenor",
        "url": "https://en.wikipedia.org/wiki/Battus_philenor",
        "summary": "Battus philenor, the pipevine swallowtail or blue swallowtail, is a swallowtail butterfly found in North America and Central America. This butterfly is black with iridescent-blue hindwings. They are found in many different habitats, but are most commonly found in forests."
      }
    },
    "black_swallowtail": {
      "name": "Black Swallowtail",
      "sci": "Papilio polyxenes",
      "family": "Papilionidae",
      "length": "2.5-3.5 in",
      "features": [
        "Two parallel rows of yellow spots trace the hindwing upperside margin",
        "A prominent orange spot with a black-centered 'bullseye' sits near the tail on the hindwing",
        "Males show more yellow overall; females show more blue dusting between the spot rows",
        "Caterpillars are green with black bands and yellow dots, a familiar garden-vegetable pest"
      ],
      "habitats": [
        "Larvae feed on plants in the carrot family — dill, fennel, parsley, Queen Anne's lace",
        "Common in gardens, fields, and roadsides statewide",
        "Multiple broods from spring through fall, more broods in the southern part of the state"
      ],
      "note": "Part of the dark swallowtail look-alike group. Distinguished from Pipevine, Spicebush, and dark female Tiger Swallowtails by its neat double row of yellow (not pale blue-green) spots and the sharp black-centered orange bullseye near the tail.",
      "groups": ["swallowtail"],
      "records": 1602,
      "months": [19, 43, 105, 268, 449, 399, 198, 118, 37, 12, 4, 6],
      "taxonId": 58523,
      "bugguide": "2636",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Papilio polyxenes",
        "url": "https://en.wikipedia.org/wiki/Papilio_polyxenes",
        "summary": "Papilio polyxenes, the (eastern) black swallowtail, American swallowtail or parsnip swallowtail, is a butterfly found throughout much of North America."
      }
    },
    "eastern_tiger_swallowtail": {
      "name": "Eastern Tiger Swallowtail",
      "sci": "Papilio glaucus",
      "family": "Papilionidae",
      "length": "3.5-5.5 in",
      "features": [
        "Typical form is bright yellow with bold, evenly spaced black tiger stripes",
        "Females occur in a dark black morph that shows the stripe pattern only as faint shadow markings",
        "Hindwing has a row of blue scaling (heavier in females) and a single orange eyespot at the tail corner",
        "One of the largest and most familiar butterflies in Louisiana"
      ],
      "habitats": [
        "Larvae feed on a range of trees including tulip poplar, wild cherry, and sweetbay magnolia",
        "Found in woodlands, forest edges, parks, and gardens statewide",
        "Multiple broods from March through October"
      ],
      "note": "The dark female morph is a member of the dark swallowtail look-alike group alongside Pipevine, Black, and Spicebush Swallowtails. It can usually be told apart by faint tiger-stripe shadowing still visible on the black wing and a single (not double) orange eyespot near the tail.",
      "groups": ["swallowtail"],
      "records": 1195,
      "months": [2, 15, 165, 131, 155, 153, 224, 238, 145, 14, 1, 2],
      "taxonId": 1613196,
      "wiki": {
        "title": "Papilio glaucus",
        "url": "https://en.wikipedia.org/wiki/Papilio_glaucus",
        "summary": "Papilio glaucus, the eastern tiger swallowtail, is a species of butterfly native to eastern North America. It is one of the most familiar butterflies in the eastern United States, ranging north to southern Ontario, Canada, and is common in many different habitats."
      }
    },
    "spicebush_swallowtail": {
      "name": "Spicebush Swallowtail",
      "sci": "Papilio troilus",
      "family": "Papilionidae",
      "length": "3-4 in",
      "features": [
        "Hindwing upperside washed with pale blue-green (males) to blue (females) rather than a full iridescent sheen",
        "Underside hindwing has two rows of orange spots plus a row of pale blue-green marginal spots",
        "A row of small pale (cream) spots runs along the sides of the body",
        "Body appears more robust than Pipevine Swallowtail's"
      ],
      "habitats": [
        "Larvae feed on spicebush and sassafras, folding leaves into shelters and displaying eyespots to mimic small snakes",
        "Found in moist woodlands, forest edges, and swamp margins",
        "Multiple broods from April through October"
      ],
      "note": "A member of the dark swallowtail look-alike group. Separated from Pipevine Swallowtail by its two rows of orange spots (versus one) on the hindwing underside and by pale spots along the body sides, which Pipevine lacks.",
      "groups": ["swallowtail"],
      "records": 1080,
      "months": [1, 14, 129, 101, 120, 127, 170, 256, 224, 52, 14, 6],
      "taxonId": 58525,
      "bugguide": "2648",
      "wiki": {
        "title": "Papilio troilus",
        "url": "https://en.wikipedia.org/wiki/Papilio_troilus",
        "summary": "Papilio troilus, the spicebush swallowtail or green-clouded butterfly, is a common black swallowtail butterfly found in North America. It has two subspecies, Papilio troilus troilus and Papilio troilus ilioneus, the latter found mainly in the Florida peninsula."
      }
    },
    "palamedes_swallowtail": {
      "name": "Palamedes Swallowtail",
      "sci": "Papilio palamedes",
      "family": "Papilionidae",
      "length": "3.5-5 in",
      "features": [
        "Broad, pale yellow-cream stripe runs straight through the center of the hindwing underside",
        "Dorsal wings dark brown-black with a yellow postmedian band and yellow marginal spots",
        "Large, heavy-bodied swallowtail with a yellow line down the body",
        "Wingbeats are slow and gliding compared to other dark swallowtails"
      ],
      "habitats": [
        "Larvae feed on redbay and sassafras and other trees in the laurel family",
        "Strongly tied to swamps, bayheads, and wet woodlands, especially where redbay grows",
        "Multiple broods from March through November in south Louisiana"
      ],
      "note": "The broad pale stripe on the hindwing underside readily separates this species from the other dark swallowtails (Pipevine, Black, Spicebush, dark-form Tiger), none of which show this mark.",
      "groups": ["swallowtail"],
      "records": 413,
      "months": [0, 1, 55, 105, 27, 66, 54, 57, 54, 31, 2, 1],
      "taxonId": 68232,
      "bugguide": "3489",
      "wiki": {
        "title": "Papilio palamedes",
        "url": "https://en.wikipedia.org/wiki/Papilio_palamedes",
        "summary": "Papilio palamedes, the Palamedes swallowtail or laurel swallowtail, is a North American butterfly in the family Papilionidae."
      }
    },
    "giant_swallowtail": {
      "name": "Giant Swallowtail",
      "sci": "Papilio cresphontes",
      "family": "Papilionidae",
      "length": "4-6.5 in",
      "features": [
        "Louisiana's largest butterfly, with broad triangular wings",
        "Bold diagonal band of yellow spots forms an X or cross pattern across the dark wings",
        "Yellow spots also line the wing margins, and the body is yellow with dark stripes",
        "Wide, spatula-shaped tail with a yellow center"
      ],
      "habitats": [
        "Larvae feed on citrus, hoptree, and prickly ash and are known as 'orangedogs,' camouflaged to resemble bird droppings",
        "Found in open woodlands, citrus groves, and gardens statewide",
        "Multiple broods from spring through fall"
      ],
      "groups": ["swallowtail"],
      "records": 1625,
      "months": [0, 27, 127, 117, 200, 213, 280, 303, 351, 123, 34, 5],
      "taxonId": 85024,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Papilio cresphontes",
        "url": "https://en.wikipedia.org/wiki/Papilio_cresphontes",
        "summary": "The eastern giant swallowtail is the largest butterfly in North America. It is abundant through many parts of eastern North America; populations from western North America and down into Panama are now considered to belong to a different species, Papilio rumiko."
      }
    },
    "zebra_swallowtail": {
      "name": "Zebra Swallowtail",
      "sci": "Eurytides marcellus",
      "family": "Papilionidae",
      "length": "2.5-4 in",
      "features": [
        "Pale whitish-green wings crossed by bold black stripes, unlike any other Louisiana swallowtail",
        "Exceptionally long, narrow black tail, the longest relative to body size of any regional swallowtail",
        "Red and blue spots near the base of the hindwing tail",
        "Triangular, sharply pointed wings"
      ],
      "habitats": [
        "Larvae feed exclusively on pawpaw trees",
        "Found in and near bottomland woods and river floodplains where pawpaw grows",
        "Multiple broods March through October, with spring-brood individuals smaller and shorter-tailed than summer-brood individuals"
      ],
      "groups": ["swallowtail"],
      "records": 228,
      "months": [0, 4, 55, 46, 56, 27, 22, 24, 7, 0, 1, 0],
      "taxonId": 83086,
      "bugguide": "3101",
      "wiki": {
        "title": "Eurytides marcellus",
        "url": "https://en.wikipedia.org/wiki/Eurytides_marcellus",
        "summary": "Eurytides marcellus, the zebra swallowtail, is a swallowtail butterfly native to the eastern United States and south-eastern Canada. It is the state butterfly of Tennessee. Its distinctive wing shape and long tails make it easy to identify, and its black-and-white-striped pattern is reminiscent of a zebra."
      }
    },
    "gulf_fritillary": {
      "name": "Gulf Fritillary",
      "sci": "Agraulis vanillae",
      "family": "Nymphalidae",
      "length": "2.5-3.5 in",
      "features": [
        "Bright orange upperside marked with bold black spots and streaks",
        "Underside hindwing covered in large, elongated, mirror-like silver spots",
        "Elongated forewings compared to true fritillaries",
        "Rapid, darting flight"
      ],
      "habitats": [
        "Larvae feed on passionvine (Passiflora species)",
        "Common in gardens, fields, and open sunny areas statewide",
        "Multiple broods nearly year-round in south Louisiana, most abundant late summer into fall"
      ],
      "note": "Distinguished from Variegated Fritillary by its brilliant metallic silver underwing spots, which Variegated Fritillary entirely lacks, and from Julia Heliconian by its heavy black spotting versus Julia's nearly unmarked orange.",
      "groups": ["longwing"],
      "records": 3738,
      "months": [54, 18, 38, 88, 158, 260, 462, 659, 849, 1092, 582, 151],
      "taxonId": 49150,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Gulf fritillary",
        "url": "https://en.wikipedia.org/wiki/Gulf_fritillary",
        "summary": "The Gulf fritillary or passion butterfly is a bright orange butterfly in the subfamily Heliconiinae of the family Nymphalidae. That subfamily was formerly set apart as a separate family, the Heliconiidae. The Heliconiinae are \"longwing butterflies\", which have long, narrow wings compared to other butterflies."
      }
    },
    "zebra_longwing": {
      "name": "Zebra Longwing",
      "sci": "Heliconius charithonia",
      "family": "Nymphalidae",
      "length": "2.75-4 in",
      "features": [
        "Long, narrow black wings striped lengthwise with pale yellow or cream bands",
        "Slow, floppy, unhurried flight low over vegetation",
        "Adults roost communally at night in groups on the same branches",
        "Long-lived as an adult compared to most butterflies, thanks to pollen feeding"
      ],
      "habitats": [
        "Larvae feed on passionvine (Passiflora species)",
        "Found in shaded woodland edges, hammocks, and thickets in south Louisiana",
        "Active nearly year-round in the southern part of the state, most numerous in warmer months"
      ],
      "groups": ["longwing"],
      "records": 66,
      "months": [1, 0, 0, 1, 0, 0, 3, 4, 13, 27, 10, 7],
      "taxonId": 49766,
      "bugguide": "533",
      "wiki": {
        "title": "Heliconius charithonia",
        "url": "https://en.wikipedia.org/wiki/Heliconius_charithonia",
        "summary": "Heliconius charithonia, the zebra longwing or zebra heliconian, is a species of butterfly belonging to the subfamily Heliconiinae of the family Nymphalidae. It was first described by Carl Linnaeus in his 1767 12th edition of Systema Naturae."
      }
    },
    "variegated_fritillary": {
      "name": "Variegated Fritillary",
      "sci": "Euptoieta claudia",
      "family": "Nymphalidae",
      "length": "1.75-2.75 in",
      "features": [
        "Mottled checkerboard pattern of orange, brown, and tan patches, lacking bold black spotting",
        "Underside hindwing is mottled tan and brown with no silver or metallic spots",
        "Smaller and more rounded-winged than Gulf Fritillary",
        "Jagged, irregular wing pattern that provides camouflage at rest"
      ],
      "habitats": [
        "Larvae feed on a wide variety of plants including violets, passionflower, and flax",
        "Found in open fields, roadsides, and disturbed areas statewide",
        "Multiple broods, active spring through fall, with strays moving north in summer"
      ],
      "note": "Lacks the brilliant silver spots on the hindwing underside that identify Gulf Fritillary, and shows a mottled patchwork rather than Gulf Fritillary's bold orange-and-black pattern.",
      "groups": ["longwing"],
      "records": 342,
      "months": [3, 4, 12, 34, 43, 55, 29, 25, 55, 73, 35, 3],
      "taxonId": 68244,
      "bugguide": "400",
      "wiki": {
        "title": "Euptoieta claudia",
        "url": "https://en.wikipedia.org/wiki/Euptoieta_claudia",
        "summary": "Euptoieta claudia, the variegated fritillary, is a North and South American butterfly in the family Nymphalidae. Though the variegated fritillary has some very different characteristics from the Speyeria fritillaries, it is still closely related to them."
      }
    },
    "julia_heliconian": {
      "name": "Julia Heliconian",
      "sci": "Dryas iulia",
      "family": "Nymphalidae",
      "length": "3-3.5 in",
      "features": [
        "Long, narrow wings in bold, nearly unmarked bright orange (males especially vivid)",
        "Only thin dark margins and wingtip markings interrupt the solid orange",
        "Females are duller orange with slightly more dusky shading",
        "Fast, direct flight compared to the slow-flying Zebra Longwing"
      ],
      "habitats": [
        "Larvae feed on passionvine (Passiflora species)",
        "Found in open sunny areas, woodland edges, and gardens in south Louisiana",
        "Present nearly year-round in the southernmost part of the state, more common in warmer months"
      ],
      "note": "Told apart from Gulf Fritillary by its lack of heavy black spotting and absence of silver underwing spots, and from Zebra Longwing by its solid orange color rather than black-and-yellow stripes.",
      "groups": ["longwing"],
      "records": 2,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0],
      "taxonId": 50073,
      "bugguide": "6358",
      "wiki": {
        "title": "Dryas iulia",
        "url": "https://en.wikipedia.org/wiki/Dryas_iulia",
        "summary": "Dryas iulia, commonly called the Julia butterfly, Julia heliconian, the flame, or flambeau, is a species of brush-footed butterfly. The sole representative of its genus Dryas, it is native from Brazil to southern Texas and Florida, and in summer can sometimes be found as far north as eastern Nebraska."
      }
    },
    "cabbage_white": {
      "name": "Cabbage White",
      "sci": "Pieris rapae",
      "family": "Pieridae",
      "length": "1.5-2 in",
      "features": [
        "Bright white wings above with charcoal-gray wingtips",
        "Male shows one small black forewing spot, female shows two",
        "Underside hindwing is pale yellowish with faint dusting, no checkering",
        "Weak, fluttery, low flight typical of garden whites"
      ],
      "habitats": [
        "Larvae feed on mustards and cole crops (cabbage, broccoli, kale) as well as weedy mustard relatives",
        "Found in gardens, fields, roadsides, and disturbed open ground statewide",
        "Flies nearly year-round in Louisiana with several overlapping broods"
      ],
      "note": "Told from Checkered White by its clean, mostly unmarked wings — Checkered White shows a bold black checkerboard pattern instead of one or two simple dots.",
      "groups": ["white_sulphur", "introduced"],
      "introduced": true,
      "records": 12,
      "months": [1, 0, 0, 1, 3, 3, 0, 0, 0, 1, 2, 1],
      "taxonId": 55626,
      "bugguide": "3259",
      "wiki": {
        "title": "Pieris rapae",
        "url": "https://en.wikipedia.org/wiki/Pieris_rapae",
        "summary": "Pieris rapae is a small-to-medium-sized butterfly species of the whites-and-yellows family Pieridae. It is known in Europe as the small white, in North America and the United Kingdom as the cabbage white or cabbage butterfly, on several continents as the small cabbage white, and in New Zealand as the white butterfly."
      }
    },
    "checkered_white": {
      "name": "Checkered White",
      "sci": "Pontia protodice",
      "family": "Pieridae",
      "length": "1.5-2 in",
      "features": [
        "White ground color broken up by bold black-brown checkered blocks",
        "Females more heavily marked than males, sometimes with a gray-olive cast",
        "Checkering strongest along the wing margins and forewing cell",
        "Underside hindwing veins lightly outlined in olive-brown"
      ],
      "habitats": [
        "Larvae feed on wild and cultivated mustards and other Brassicaceae",
        "Prefers open, disturbed, sunny sites such as fields, levees, and bare ground",
        "Most numerous in spring through fall, scarcer in winter"
      ],
      "note": "Distinguished from the introduced Cabbage White by its bold overall checkerboard pattern rather than one or two isolated black dots.",
      "groups": ["white_sulphur"],
      "records": 73,
      "months": [1, 1, 2, 16, 13, 23, 8, 3, 1, 4, 3, 0],
      "taxonId": 59119,
      "bugguide": "3557",
      "status": {"louisiana": "S4"},
      "wiki": {
        "title": "Pontia protodice",
        "url": "https://en.wikipedia.org/wiki/Pontia_protodice",
        "summary": "Pontia protodice, the checkered white or southern cabbage butterfly, is a common North American butterfly in the family Pieridae. Its green larva is a type of cabbage worm."
      }
    },
    "great_southern_white": {
      "name": "Great Southern White",
      "sci": "Ascia monuste",
      "family": "Pieridae",
      "length": "2-2.75 in",
      "features": [
        "Satiny white wings with a black zigzag border on the forewing tip",
        "Antennae clubs are bright blue in fresh individuals",
        "Some individuals (especially coastal females) are dusky gray-brown above",
        "Underside hindwing shows faint yellow-green marbled veining"
      ],
      "habitats": [
        "Larvae feed on saltwort, peppergrass, and other coastal and roadside mustards",
        "Common along the Gulf Coast, marshes, and barrier islands, straying inland",
        "Present year-round in south Louisiana with strong late-summer coastal movements"
      ],
      "groups": ["white_sulphur"],
      "records": 67,
      "months": [6, 0, 4, 34, 13, 9, 3, 2, 2, 4, 0, 0],
      "taxonId": 51536,
      "bugguide": "3555",
      "wiki": {
        "title": "Ascia",
        "url": "https://en.wikipedia.org/wiki/Ascia",
        "summary": "Ascia is a genus of butterflies in the family Pieridae. It is monotypic, being represented by the single species Ascia monuste, commonly known as the great southern white, In this species the sexes may differ with the female being either light or dark colored."
      }
    },
    "falcate_orangetip": {
      "name": "Falcate Orangetip",
      "sci": "Anthocharis midea",
      "family": "Pieridae",
      "length": "1.25-1.75 in",
      "features": [
        "Males show a vivid orange patch on the forewing tip; females lack the orange",
        "Forewing tip is hooked (falcate) rather than rounded",
        "Underside hindwing has fine yellow-green marbled mottling that camouflages it at rest",
        "Small, delicate white butterfly of early spring"
      ],
      "habitats": [
        "Larvae feed on rock cress, bittercress, and other early-blooming mustards",
        "Found in moist woodlands, floodplains, and woodland edges",
        "Single early spring brood, among the first whites on the wing each year"
      ],
      "groups": ["white_sulphur"],
      "records": 128,
      "months": [0, 33, 93, 3, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 69844,
      "bugguide": "3545",
      "wiki": {
        "title": "Anthocharis midea",
        "url": "https://en.wikipedia.org/wiki/Anthocharis_midea",
        "summary": "Anthocharis midea, the falcate orangetip, is a North American butterfly that was described in 1809 by Jacob Hübner. It belongs to the family Pieridae, which is the white and sulphurs. These butterflies are mostly seen in the eastern United States, and in Texas and Oklahoma. They eat the nectar of violets and mustards."
      }
    },
    "clouded_sulphur": {
      "name": "Clouded Sulphur",
      "sci": "Colias philodice",
      "family": "Pieridae",
      "length": "1.5-2.25 in",
      "features": [
        "Clear lemon-yellow wings with an even, solid black border above",
        "Underside hindwing has a single round silvery spot rimmed in pink-brown",
        "Rarely shows any orange wash on the upperside",
        "Some females appear pale whitish-yellow"
      ],
      "habitats": [
        "Larvae feed on clovers and other low legumes in lawns and fields",
        "Common in open weedy fields, roadsides, and pastures",
        "Flies from spring through fall with multiple broods, most abundant in fall"
      ],
      "note": "Very similar to Orange Sulphur; best separated by the single (not double) silver underside spot and a solid, unbroken black upperside border with no orange tones.",
      "groups": ["white_sulphur"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 58531,
      "bugguide": "12864",
      "wiki": {
        "title": "Colias philodice",
        "url": "https://en.wikipedia.org/wiki/Colias_philodice",
        "summary": "Colias philodice, the common sulphur or clouded sulphur, is a North American butterfly in the family Pieridae, subfamily Coliadinae."
      }
    },
    "orange_sulphur": {
      "name": "Orange Sulphur",
      "sci": "Colias eurytheme",
      "family": "Pieridae",
      "length": "1.75-2.5 in",
      "features": [
        "Upperside washed with orange, visible as the wings flash open in flight",
        "Black wing border often looks slightly broken or spotted along the veins",
        "Underside hindwing shows a double (figure-eight) silvery spot with a rosy rim",
        "Pale white female form occurs alongside the typical yellow-orange form"
      ],
      "habitats": [
        "Larvae feed on alfalfa, clover, and other legumes",
        "Abundant in agricultural fields, pastures, and roadside weeds",
        "Flies spring through late fall in multiple broods, often alongside Clouded Sulphur"
      ],
      "note": "Very similar to Clouded Sulphur; look for orange wash above and a double silver spot on the underside hindwing rather than a single round spot.",
      "groups": ["white_sulphur"],
      "records": 155,
      "months": [1, 9, 19, 52, 31, 13, 6, 2, 4, 14, 9, 0],
      "taxonId": 58532,
      "bugguide": "3248",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Colias eurytheme",
        "url": "https://en.wikipedia.org/wiki/Colias_eurytheme",
        "summary": "Colias eurytheme, the orange sulphur, also known as the alfalfa butterfly and in its larval stage as the alfalfa caterpillar, is a butterfly of the family Pieridae, where it belongs to the lowland group of \"clouded yellows and sulphurs\" subfamily Coliadinae."
      }
    },
    "cloudless_sulphur": {
      "name": "Cloudless Sulphur",
      "sci": "Phoebis sennae",
      "family": "Pieridae",
      "length": "2.25-2.75 in",
      "features": [
        "Large, strong-flying, clear lemon-yellow butterfly with little to no black border",
        "Underside hindwing plain pale yellow with one or two small silver spots edged pink-brown",
        "Females can show scattered dark spotting above",
        "No pink border on the underside hindwing (unlike Orange-barred Sulphur)"
      ],
      "habitats": [
        "Larvae feed on wild and cultivated senna species",
        "Common in gardens, fields, woodland edges, and along roadsides",
        "Present nearly year-round with a strong southbound migration in fall"
      ],
      "note": "Compare with Orange-barred Sulphur, which is larger with a distinct pink-magenta border on the underside hindwing.",
      "groups": ["white_sulphur"],
      "records": 989,
      "months": [42, 42, 59, 36, 21, 31, 97, 183, 194, 211, 104, 67],
      "taxonId": 48550,
      "bugguide": "501",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Phoebis sennae",
        "url": "https://en.wikipedia.org/wiki/Phoebis_sennae",
        "summary": "Phoebis sennae, the cloudless sulphur, is a mid-sized butterfly in the family Pieridae found in the Americas. There are several similar species such as the clouded sulphur, the yellow angled-sulphur, which has angled wings, the statira sulphur, and other sulphurs, which are much smaller."
      }
    },
    "orange_barred_sulphur": {
      "name": "Orange-barred Sulphur",
      "sci": "Phoebis philea",
      "family": "Pieridae",
      "length": "2.5-3.25 in",
      "features": [
        "Large deep-yellow to orange butterfly, males with a bold orange bar on the forewing above",
        "Underside hindwing has a broad, distinct magenta-pink border along the outer margin",
        "Larger and more richly colored overall than Cloudless Sulphur",
        "Strong, high, direct flight"
      ],
      "habitats": [
        "Larvae feed on cassia and senna shrubs, including ornamental plantings",
        "Found in gardens, woodland edges, and disturbed areas, mainly southern Louisiana",
        "Most frequent in late summer and fall as populations move north from the Gulf Coast and tropics"
      ],
      "note": "Larger than Cloudless Sulphur with a rosy-pink underside hindwing border that Cloudless Sulphur lacks.",
      "groups": ["white_sulphur"],
      "records": 3,
      "months": [0, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0],
      "taxonId": 133416,
      "bugguide": "3478",
      "wiki": {
        "title": "Phoebis philea",
        "url": "https://en.wikipedia.org/wiki/Phoebis_philea",
        "summary": "Phoebis philea, the orange-barred sulphur, is a species of butterfly found in the Americas including the Caribbean."
      }
    },
    "sleepy_orange": {
      "name": "Sleepy Orange",
      "sci": "Abaeis nicippe",
      "family": "Pieridae",
      "length": "1.5-2 in",
      "features": [
        "Bright orange upperside with a wide, sharply defined black forewing border",
        "Underside varies seasonally from yellow-orange to mottled rusty-brown",
        "Small rosy-brown spot near the center of the underside hindwing",
        "Low, fast, erratic flight close to the ground"
      ],
      "habitats": [
        "Larvae feed on partridge pea and other senna relatives",
        "Found in old fields, roadsides, open woods, and weedy disturbed ground",
        "Flies nearly year-round in south Louisiana with darker, mottled forms appearing in cooler months"
      ],
      "groups": ["white_sulphur"],
      "records": 371,
      "months": [3, 8, 12, 6, 14, 21, 53, 69, 88, 62, 43, 30],
      "taxonId": 67439,
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eurema nicippe",
        "url": "https://en.wikipedia.org/wiki/Eurema_nicippe",
        "summary": "Eurema nicippe, the sleepy orange, is a North American butterfly in the family Pieridae. Its range spans from Central America to north along the United States–Mexico border, and it often travels further to non-mountainous regions of the Southeastern United States."
      }
    },
    "little_yellow": {
      "name": "Little Yellow",
      "sci": "Pyrisitia lisa",
      "family": "Pieridae",
      "length": "1.25-1.75 in",
      "features": [
        "Small, solid pale lemon-yellow wings with a narrow, clean black border",
        "Some individuals (especially females) appear whitish",
        "Underside hindwing plain with faint small dark specks, no bold pattern",
        "Quick, low, bouncy flight typical of small sulphurs"
      ],
      "habitats": [
        "Larvae feed on partridge pea and other low legumes",
        "Common in lawns, fields, roadsides, and open weedy areas",
        "Flies nearly year-round in southern Louisiana, most numerous late summer into fall"
      ],
      "groups": ["white_sulphur"],
      "records": 681,
      "months": [8, 4, 0, 7, 29, 53, 117, 115, 168, 176, 84, 32],
      "taxonId": 58530,
      "bugguide": "3816",
      "wiki": {
        "title": "Eurema lisa",
        "url": "https://en.wikipedia.org/wiki/Eurema_lisa",
        "summary": "Eurema lisa, commonly known as the little yellow, little sulphur or little sulfur, is a butterfly species of subfamily Coliadinae that occurs in Central America and the southern part of North America."
      }
    },
    "dainty_sulphur": {
      "name": "Dainty Sulphur",
      "sci": "Nathalis iole",
      "family": "Pieridae",
      "length": "0.75-1.25 in",
      "features": [
        "Smallest sulphur in Louisiana, with a blocky patchwork of yellow, black, and white",
        "Forewing shows a black bar and dark apex against yellow-orange patches",
        "Hindwing base often washed with orange-yellow",
        "Flies low with a weak, fluttering, almost mothlike flight"
      ],
      "habitats": [
        "Larvae feed on low-growing composites such as sneezeweed and shepherd's needle",
        "Prefers bare, sandy, or sparsely vegetated open ground, roadsides, and disturbed fields",
        "Present nearly year-round in south Louisiana, more numerous following mild winters"
      ],
      "groups": ["white_sulphur"],
      "records": 100,
      "months": [1, 0, 0, 7, 6, 6, 14, 8, 15, 39, 24, 1],
      "taxonId": 51773,
      "bugguide": "10773",
      "wiki": {
        "title": "Nathalis iole",
        "url": "https://en.wikipedia.org/wiki/Nathalis_iole",
        "summary": "Nathalis iole, the dainty sulphur or dwarf yellow, is a North American butterfly in the family Pieridae."
      }
    },
    "southern_dogface": {
      "name": "Southern Dogface",
      "sci": "Zerene cesonia",
      "family": "Pieridae",
      "length": "2-2.75 in",
      "features": [
        "Forewing shows a distinctive angled, hook-tipped shape resembling a dog's head silhouette",
        "Yellow \"dog face\" outline on the forewing is rimmed in black with a black eye-spot",
        "Females can appear pale yellow to whitish above",
        "Underside varies from yellow to pink-tinged, especially in fall-generation individuals"
      ],
      "habitats": [
        "Larvae feed on false indigo, clover, and other legumes",
        "Found in open fields, prairies, and roadsides, more local than other sulphurs",
        "Flies spring through fall, most conspicuous during late-summer movements"
      ],
      "groups": ["white_sulphur"],
      "records": 51,
      "months": [0, 2, 3, 1, 4, 4, 8, 11, 16, 10, 4, 0],
      "taxonId": 129362,
      "bugguide": "28273",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Zerene cesonia",
        "url": "https://en.wikipedia.org/wiki/Zerene_cesonia",
        "summary": "Zerene cesonia, the southern dogface, is a North and South American butterfly in the family Pieridae, subfamily Coliadinae."
      }
    },
    "american_copper": {
      "name": "American Copper",
      "sci": "Lycaena phlaeas",
      "family": "Lycaenidae",
      "length": "0.8-1.1 in",
      "features": [
        "Upperside forewing bright coppery-orange with scattered black spots and a gray-brown border",
        "Hindwing upperside mostly gray-brown with a wavy orange band near the margin",
        "No hairlike tails on the hindwing",
        "Underside paler orange-tan with small black spots, giving a frosted look"
      ],
      "habitats": [
        "Old fields, roadsides, vacant lots, and other open disturbed ground with sheep sorrel or docks (its host plants)",
        "Uncommon and local in Louisiana compared to points north",
        "Flies in scattered broods from spring into fall"
      ],
      "note": "Distinguished from Gray Hairstreak by its bright copper-orange upperside and lack of an orange-and-black tail spot.",
      "groups": ["gossamer_wing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 55655,
      "bugguide": "3817",
      "wiki": {
        "title": "Lycaena phlaeas",
        "url": "https://en.wikipedia.org/wiki/Lycaena_phlaeas",
        "summary": "Lycaena phlaeas, the small copper, American copper, or common copper, is a butterfly of the Lycaenids or gossamer-winged butterfly family. According to Guppy and Shepard (2001), its specific name phlaeas is said to be derived either from the Greek φλέγω (phlégo), \"to burn up\", or from the Latin floreo, \"to flourish\"."
      }
    },
    "great_purple_hairstreak": {
      "name": "Great Purple Hairstreak",
      "sci": "Atlides halesus",
      "family": "Lycaenidae",
      "length": "1.1-1.5 in",
      "features": [
        "Largest of Louisiana's hairstreaks, with long, twisted tails on the hindwing",
        "Underside washed in iridescent blue-green with bright red-orange spots at the wing base",
        "Upperside deep iridescent blue on males, duller on females, both with a red-orange abdomen patch",
        "Often perches with wings partly open, flashing the blue upperside"
      ],
      "habitats": [
        "Wooded edges and yards wherever mistletoe grows on oaks and other hardwoods, its larval host plant",
        "Found statewide, more often seen in fall when mistletoe clumps are conspicuous",
        "Flies nearly year-round in south Louisiana with several overlapping broods"
      ],
      "groups": ["gossamer_wing"],
      "records": 102,
      "months": [1, 0, 3, 10, 7, 7, 7, 8, 26, 30, 6, 1],
      "taxonId": 59128,
      "bugguide": "2844",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Great purple hairstreak",
        "url": "https://en.wikipedia.org/wiki/Great_purple_hairstreak",
        "summary": "The great purple hairstreak, also called the great blue hairstreak, is a common gossamer-winged butterfly species in parts of the United States."
      }
    },
    "red_banded_hairstreak": {
      "name": "Red-banded Hairstreak",
      "sci": "Calycopis cecrops",
      "family": "Lycaenidae",
      "length": "0.8-1.1 in",
      "features": [
        "Underside gray-brown crossed by a bold, sharply defined reddish-orange postmedian band",
        "Iridescent blue-green scaling near the base of the thin tail",
        "Small orange-capped black spot at the tail base",
        "Upperside dusky brown-black with a hint of blue near the body"
      ],
      "habitats": [
        "Woodland edges, thickets, and yards, especially near fallen leaf litter",
        "Larvae feed on decaying leaves of sumac, oak, and other litter rather than living foliage",
        "Common and multi-brooded from spring through fall in Louisiana"
      ],
      "groups": ["gossamer_wing"],
      "records": 1030,
      "months": [3, 48, 192, 67, 133, 113, 174, 78, 103, 134, 34, 6],
      "taxonId": 122281,
      "bugguide": "575",
      "wiki": {
        "title": "Red-banded hairstreak",
        "url": "https://en.wikipedia.org/wiki/Red-banded_hairstreak",
        "summary": "The red-banded hairstreak is a butterfly native to the southeastern United States. It feeds on fallen leaves of sumac species and other trees. It is 0.9–1.25 inches (23–32 mm) in size. It lives near coastal areas."
      }
    },
    "gray_hairstreak": {
      "name": "Gray Hairstreak",
      "sci": "Strymon melinus",
      "family": "Lycaenidae",
      "length": "0.9-1.3 in",
      "features": [
        "Overall soft slate-gray on both wing surfaces, one of the plainer-looking hairstreaks",
        "Bold orange-and-black eyespot at the base of a short, thin tail",
        "Thin white-edged black postmedian line crossing both wings",
        "Often rubs its hindwings together while perched, making the tails wiggle like false antennae"
      ],
      "habitats": [
        "Extremely wide range of open, weedy habitats including gardens, fields, and roadsides",
        "Caterpillars feed on flowers and seed pods of many plants, including beans, mallows, and clovers",
        "Flies nearly continuously from spring through late fall, one of the most frequently seen hairstreaks"
      ],
      "note": "Told from American Copper by its overall gray tone (rather than coppery-orange) and the bold orange-and-black tail spot.",
      "groups": ["gossamer_wing"],
      "records": 902,
      "months": [7, 11, 39, 68, 98, 105, 143, 144, 162, 184, 8, 4],
      "taxonId": 50931,
      "bugguide": "579",
      "wiki": {
        "title": "Gray hairstreak",
        "url": "https://en.wikipedia.org/wiki/Gray_hairstreak",
        "summary": "The gray hairstreak is also called the bean lycaenid or cotton square borer. It is a member of the Lycaenidae family, known as the gossamer-winged butterflies and the second-largest family of butterflies. It is one of the most common hairstreaks in North America, ranging over nearly the entire continent."
      }
    },
    "henrys_elfin": {
      "name": "Henry's Elfin",
      "sci": "Callophrys henrici",
      "family": "Lycaenidae",
      "length": "0.9-1.2 in",
      "features": [
        "Underside frosted olive-brown to gray-brown with a faint, irregular postmedian line",
        "Hindwing has a short, stubby tail and a slightly scalloped outer margin",
        "Upperside dark brown, rarely seen since it perches with wings closed",
        "Small and quick-flying, often low around host shrubs"
      ],
      "habitats": [
        "Woodland edges, glades, and shrubby areas with redbud, holly, or blueberry, its larval host plants",
        "Found statewide in appropriate habitat",
        "One of the earliest hairstreaks on the wing, flying only in a single brief spring brood, February to April"
      ],
      "groups": ["gossamer_wing"],
      "records": 14,
      "months": [0, 1, 13, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 127303,
      "bugguide": "3570",
      "wiki": {
        "title": "Callophrys henrici",
        "url": "https://en.wikipedia.org/wiki/Callophrys_henrici",
        "summary": "Callophrys henrici, the Henry's elfin or woodland elfin, is a North American butterfly in the family Lycaenidae. In Canada it is found from southern Manitoba to southern Nova Scotia."
      }
    },
    "juniper_hairstreak": {
      "name": "Juniper Hairstreak",
      "sci": "Callophrys gryneus",
      "family": "Lycaenidae",
      "length": "0.9-1.2 in",
      "features": [
        "Underside bright yellow-green, unlike any other Louisiana hairstreak",
        "Broken white postmedian band crossing the green underside",
        "Short, thin tail on the hindwing",
        "Upperside coppery-brown, seen only in flight or briefly at rest"
      ],
      "habitats": [
        "Closely tied to eastern red cedar and other junipers, its sole larval host",
        "Found statewide wherever cedars grow, including cedar glades and fencerows",
        "Overwinters as an adult, so it can be seen on warm days nearly year-round, with peak numbers in spring and fall"
      ],
      "groups": ["gossamer_wing"],
      "records": 38,
      "months": [0, 0, 17, 3, 2, 3, 8, 4, 2, 0, 0, 0],
      "taxonId": 84239,
      "bugguide": "3030",
      "wiki": {
        "title": "Callophrys gryneus",
        "url": "https://en.wikipedia.org/wiki/Callophrys_gryneus",
        "summary": "Callophrys gryneus, the juniper hairstreak or olive hairstreak, is a butterfly native to North America. It belongs in the family Lycaenidae."
      }
    },
    "white_m_hairstreak": {
      "name": "White M Hairstreak",
      "sci": "Parrhasius m-album",
      "family": "Lycaenidae",
      "length": "1.1-1.4 in",
      "features": [
        "Bold black-edged white line forming a distinct 'M' or 'W' shape at the base of the tails",
        "Underside otherwise silvery-gray with a thin dark postmedian line",
        "Small bright blue-black patch above the white M near the tail",
        "Upperside deep iridescent blue with black margins, occasionally flashed at rest"
      ],
      "habitats": [
        "Oak woodlands and forest edges, since larvae feed on various oak species",
        "Found statewide but often overlooked due to habitual high, fast flight around treetops",
        "Flies in two broods, one in spring and a larger one in late summer/fall"
      ],
      "groups": ["gossamer_wing"],
      "records": 59,
      "months": [1, 2, 3, 11, 10, 6, 9, 5, 8, 9, 0, 0],
      "taxonId": 127490,
      "bugguide": "13876",
      "wiki": {
        "title": "Parrhasius m-album",
        "url": "https://en.wikipedia.org/wiki/Parrhasius_m-album",
        "summary": "Parrhasius m-album, or the white M hairstreak, is a species of butterfly of the family Lycaenidae. It is found in the United States from western Connecticut to southeast Iowa, southern Missouri to east Texas, the Gulf Coast, and peninsular Florida. On rare occasions some stray to Michigan and Wisconsin."
      }
    },
    "coral_hairstreak": {
      "name": "Coral Hairstreak",
      "sci": "Satyrium titus",
      "family": "Lycaenidae",
      "length": "1.0-1.3 in",
      "features": [
        "No tails at all, or at most a tiny stub, unusual among Satyrium hairstreaks",
        "Row of bright coral-orange spots (rather than a single spot) along the outer hindwing margin above a band of blue",
        "Underside gray-brown with fine black-and-white striping",
        "Larvae feed on wild cherry and plum, tended by ants"
      ],
      "habitats": [
        "Old fields, power-line cuts, and open shrubby edges with wild cherry, plum, or blackthorn",
        "Adults nectar heavily on butterfly weed and milkweed",
        "Single brood, flying in mid-to-late summer"
      ],
      "note": "Separated from Banded Hairstreak by its lack of a functional tail and its row of orange spots rather than one orange-capped eyespot.",
      "groups": ["gossamer_wing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 198804,
      "bugguide": "4115",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Satyrium titus",
        "url": "https://en.wikipedia.org/wiki/Satyrium_titus",
        "summary": "Satyrium titus, the coral hairstreak, is a North American butterfly in the family Lycaenidae."
      }
    },
    "banded_hairstreak": {
      "name": "Banded Hairstreak",
      "sci": "Satyrium calanus",
      "family": "Lycaenidae",
      "length": "1.0-1.3 in",
      "features": [
        "Underside gray-brown crossed by a single sharp, narrow dark postmedian band edged with white",
        "Thin normal-length tail with an orange-capped blue eyespot at its base",
        "Row of small blue-and-orange marks along the outer hindwing margin",
        "Upperside plain dark brown, rarely displayed"
      ],
      "habitats": [
        "Deciduous woodlands and edges wherever hickory, walnut, and oak (its larval hosts) grow",
        "Found statewide in wooded habitat",
        "Single brood, flying in early-to-mid summer"
      ],
      "groups": ["gossamer_wing"],
      "records": 37,
      "months": [0, 0, 1, 19, 17, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 58539,
      "bugguide": "587",
      "wiki": {
        "title": "Satyrium calanus",
        "url": "https://en.wikipedia.org/wiki/Satyrium_calanus",
        "summary": "Satyrium calanus, the banded hairstreak, is a butterfly in the family Lycaenidae."
      }
    },
    "harvester": {
      "name": "Harvester",
      "sci": "Feniseca tarquinius",
      "family": "Lycaenidae",
      "length": "0.9-1.3 in",
      "features": [
        "North America's only carnivorous butterfly — caterpillars eat woolly aphids rather than plant tissue",
        "Wings mottled orange-and-brown in an irregular, leaf-litter-like camouflage pattern",
        "No tails on the hindwing",
        "Underside marked with dark blotches ringed in lighter tan, unlike the orderly banding of true hairstreaks"
      ],
      "habitats": [
        "Wooded stream edges and swamps with alder, ash, or other trees hosting woolly aphid colonies",
        "Adults do not visit flowers for nectar, instead feeding on aphid honeydew and mud",
        "Flies in several broods from spring through fall wherever aphid colonies are present"
      ],
      "groups": ["gossamer_wing"],
      "records": 17,
      "months": [0, 0, 3, 4, 1, 2, 0, 6, 1, 1, 0, 0],
      "taxonId": 81729,
      "bugguide": "467",
      "wiki": {
        "title": "Feniseca",
        "url": "https://en.wikipedia.org/wiki/Feniseca",
        "summary": "Feniseca tarquinius, the harvester, is a butterfly of the family Lycaenidae, and the only member of the monotypic genus Feniseca. It is found in eastern North America."
      }
    },
    "little_metalmark": {
      "name": "Little Metalmark",
      "sci": "Calephelis virginiensis",
      "family": "Riodinidae",
      "length": "0.6-0.9 in",
      "features": [
        "Very small and bright orange with fine, delicate dark checkered lines across both wings",
        "Perches with wings held flat open, unlike most hairstreaks which close their wings at rest",
        "Narrow rows of tiny metallic silvery-black marks near the outer wing margins give the family its name",
        "No tails on the hindwing"
      ],
      "habitats": [
        "Damp open fields, pine savannas, and roadside ditches with fall-blooming asters and other host plants",
        "Found mainly in the southern half of Louisiana",
        "Multiple broods, flying from spring through fall"
      ],
      "groups": ["gossamer_wing"],
      "records": 58,
      "months": [0, 2, 7, 3, 10, 4, 6, 5, 9, 13, 3, 0],
      "taxonId": 215703,
      "bugguide": "6529",
      "wiki": {
        "title": "Calephelis virginiensis",
        "url": "https://en.wikipedia.org/wiki/Calephelis_virginiensis",
        "summary": "Calephelis virginiensis, the little metalmark, is a species of metalmark in the butterfly family Riodinidae. It is found in North America."
      }
    },
    "eastern_tailed_blue": {
      "name": "Eastern Tailed-Blue",
      "sci": "Cupido comyntas",
      "family": "Lycaenidae",
      "length": "0.8–1.1 in",
      "features": [
        "Thin, hair-like tail on each hindwing",
        "Upperside of males powder blue, females grayish-brown with some blue at the base",
        "Underside pale gray with scattered small black spots",
        "One or two small orange-capped spots near the hindwing tail",
        "Louisiana's most widespread and commonly seen small blue"
      ],
      "habitats": [
        "Old fields, lawns, and roadsides",
        "Clover and other low legumes as larval host plants",
        "Flies in multiple broods from early spring through fall"
      ],
      "groups": ["gossamer_wing"],
      "records": 251,
      "months": [0, 0, 31, 33, 60, 54, 27, 25, 23, 12, 1, 0],
      "taxonId": 58555,
      "wiki": {
        "title": "Eastern tailed-blue",
        "url": "https://en.wikipedia.org/wiki/Eastern_tailed-blue",
        "summary": "The eastern tailed-blue or eastern tailed blue, also known as Everes comyntas, is a common butterfly of eastern North America. It is a small butterfly that is distinguished from other blues in its range by the small thin tail."
      }
    },
    "spring_azure": {
      "name": "Spring Azure",
      "sci": "Celastrina ladon",
      "family": "Lycaenidae",
      "length": "0.9–1.3 in",
      "features": [
        "Pale powder-blue upperside, more vivid in fresh males",
        "Underside pale gray-white with faint, sparse dark speckling",
        "No tails on the hindwing",
        "Wings often held closed while perched, showing only the pale underside",
        "Flies low and fluttery around early flowering trees and shrubs"
      ],
      "habitats": [
        "Woodland edges and clearings",
        "Redbud, dogwood, and other early-blooming trees and shrubs",
        "Flies only in a single brief early-spring flight, before Summer Azure appears"
      ],
      "note": "Nearly identical to Summer Azure; the most reliable way to separate them is flight season — Spring Azure appears very early and is gone before most trees fully leaf out, while Summer Azure takes over afterward.",
      "groups": ["gossamer_wing"],
      "records": 6,
      "months": [0, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 58556,
      "bugguide": "16420",
      "wiki": {
        "title": "Celastrina ladon",
        "url": "https://en.wikipedia.org/wiki/Celastrina_ladon",
        "summary": "Celastrina ladon, the spring azure or echo blue, is a butterfly of the family Lycaenidae."
      }
    },
    "summer_azure": {
      "name": "Summer Azure",
      "sci": "Celastrina neglecta",
      "family": "Lycaenidae",
      "length": "0.9–1.3 in",
      "features": [
        "Pale powder-blue upperside, often slightly paler than Spring Azure",
        "Underside pale gray-white with faint speckling, essentially identical to Spring Azure",
        "No tails on the hindwing",
        "Small, fast, fluttery flier that stays low over vegetation",
        "Produces several broods across a long flight season"
      ],
      "habitats": [
        "Gardens, old fields, and woodland edges",
        "A wide range of flowering shrubs and trees as nectar and larval hosts",
        "Flies from mid-spring through fall, well after Spring Azure's early burst has ended"
      ],
      "note": "Nearly identical to Spring Azure in pattern and color; distinguish mainly by timing — Summer Azure is on the wing from mid-spring into fall, after Spring Azure's brief early-spring flight is over.",
      "groups": ["gossamer_wing"],
      "records": 57,
      "months": [0, 0, 2, 3, 25, 10, 6, 9, 7, 0, 0, 0],
      "taxonId": 82792,
      "bugguide": "6797",
      "wiki": {
        "title": "Celastrina neglecta",
        "url": "https://en.wikipedia.org/wiki/Celastrina_neglecta",
        "summary": "Celastrina neglecta, the summer azure, is a butterfly of the family Lycaenidae. It is found in North America. Layberry, Hall, and Lafontaine, in The Butterflies of Canada, describe the species:The upper surface is pale blue with an extensive dusting of white scales, especially on the hindwing."
      }
    },
    "ceraunus_blue": {
      "name": "Ceraunus Blue",
      "sci": "Hemiargus ceraunus",
      "family": "Lycaenidae",
      "length": "0.8–1.1 in",
      "features": [
        "Thin hair-like tail on the hindwing, like Eastern Tailed-Blue",
        "One bold, solid black eyespot near the base of the tail, without an orange cap",
        "Upperside of males blue with a dark border; females browner with less blue",
        "Underside pale tan-gray with irregular dark bands and spots",
        "Leans toward the southern coastal parishes of Louisiana"
      ],
      "habitats": [
        "Open sunny areas, dunes, and disturbed ground",
        "Legumes such as partridge pea as larval hosts",
        "Flies in multiple broods, most numerous in warmer months along the coast"
      ],
      "groups": ["gossamer_wing"],
      "records": 31,
      "months": [0, 0, 0, 0, 0, 0, 6, 3, 15, 35, 14, 3],
      "taxonId": 69940,
      "bugguide": "2703",
      "wiki": {
        "title": "Hemiargus ceraunus",
        "url": "https://en.wikipedia.org/wiki/Hemiargus_ceraunus",
        "summary": "Hemiargus ceraunus, the Ceraunus blue, is a species of butterfly in the family Lycaenidae. The species was first described by Johan Christian Fabricius in 1793."
      }
    },
    "reakirts_blue": {
      "name": "Reakirt's Blue",
      "sci": "Echinargus isola",
      "family": "Lycaenidae",
      "length": "0.8–1.1 in",
      "features": [
        "No tails on the hindwing",
        "Two bold black spots ringed in white on the hindwing underside, more prominent than in any other Louisiana blue",
        "Upperside of males violet-blue, females duller with brown shading",
        "Small, quick, low flight typical of the group",
        "Numbers build later in the season as it strays northward from the Gulf Coast and points south"
      ],
      "habitats": [
        "Open fields, roadsides, and disturbed ground",
        "Various legumes, including mimosa and prairie clover, as larval hosts",
        "Most often seen in mid- to late summer and fall"
      ],
      "groups": ["gossamer_wing"],
      "records": 4,
      "months": [0, 0, 0, 0, 2, 1, 0, 0, 0, 1, 0, 0],
      "taxonId": 118914,
      "bugguide": "12870",
      "wiki": {
        "title": "Echinargus",
        "url": "https://en.wikipedia.org/wiki/Echinargus",
        "summary": "Echinargus isola, or Reakirt's blue, is a butterfly of the family Lycaenidae. It is the sole representative of the monotypic genus Echinargus. It is found in Central America and the extreme southern U.S."
      }
    },
    "red_spotted_purple": {
      "name": "Red-spotted Purple",
      "sci": "Limenitis arthemis astyanax",
      "family": "Nymphalidae",
      "length": "3–3.5 in",
      "features": [
        "Wings deep blue-black overall with no orange ground color",
        "Broad iridescent blue-green sheen washing across the hindwing above",
        "Small orange spots along the outer margin, visible mainly on the underside",
        "No tails on the hindwing",
        "Mimics the toxic Pipevine Swallowtail rather than the milkweed butterflies"
      ],
      "habitats": [
        "Deciduous woodland edges and streamsides",
        "Wild cherry, oak, and willow as larval host plants",
        "Flies from spring through fall in several broods"
      ],
      "note": "Told from Viceroy by color and pattern rather than close mimicry — Red-spotted Purple is blue-black with no bold orange, and it lacks the single black line that crosses the Viceroy's hindwing.",
      "groups": ["admiral"],
      "records": 864,
      "months": [1, 0, 41, 98, 114, 126, 153, 210, 140, 53, 9, 0],
      "taxonId": 58585,
      "bugguide": "38193",
      "wiki": {
        "title": "Limenitis arthemis",
        "url": "https://en.wikipedia.org/wiki/Limenitis_arthemis",
        "summary": "Limenitis arthemis, the red-spotted purple or white admiral, is a North American butterfly species in the cosmopolitan genus Limenitis."
      }
    },
    "viceroy": {
      "name": "Viceroy",
      "sci": "Limenitis archippus",
      "family": "Nymphalidae",
      "length": "2.6–3.1 in",
      "features": [
        "Bright orange wings with black veining, closely resembling Monarch and Queen",
        "A single bold black line crossing straight across the hindwing veins — present on no other orange butterfly in this guide",
        "Smaller and with quicker, more clipped wingbeats than Monarch",
        "No tails on the hindwing",
        "Caterpillars resemble bird droppings and feed on willow and poplar rather than milkweed"
      ],
      "habitats": [
        "Wet meadows, pond edges, and stream banks",
        "Willow, cottonwood, and poplar as larval hosts",
        "Flies from spring through fall in multiple broods"
      ],
      "note": "Easily mistaken for Monarch or Queen at a glance, but the bold black line crossing the hindwing is present only on Viceroy — Monarch and Queen both lack it.",
      "groups": ["admiral"],
      "records": 1187,
      "months": [0, 0, 27, 84, 108, 132, 186, 229, 286, 226, 68, 7],
      "taxonId": 58586,
      "bugguide": "548",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Viceroy (butterfly)",
        "url": "https://en.wikipedia.org/wiki/Viceroy_(butterfly)",
        "summary": "The viceroy, also called the false monarch butterfly, is a North American butterfly. It was long thought to be a Batesian mimic of the monarch butterfly, but since the viceroy is also distasteful to predators, it is instead considered a Müllerian mimic."
      }
    },
    "hackberry_emperor": {
      "name": "Hackberry Emperor",
      "sci": "Asterocampa celtis",
      "family": "Nymphalidae",
      "length": "2–2.6 in",
      "features": [
        "A prominent black eyespot with a blue center near the forewing tip",
        "A neat row of smaller blue-centered eyespots along the hindwing margin",
        "Mottled gray-brown and tawny wings with scattered pale spots",
        "Often lands on people, especially to sip sweat or moisture, rather than flowers",
        "Perches head-down on hackberry trunks and dashes out at intruders"
      ],
      "habitats": [
        "Woodlands and edges with hackberry trees",
        "Hackberry as the exclusive larval host",
        "Flies from late spring through fall in overlapping broods"
      ],
      "note": "Very similar to Tawny Emperor; look for the blue-pupiled forewing eyespot, which Tawny Emperor lacks entirely.",
      "groups": ["admiral"],
      "records": 587,
      "months": [0, 0, 2, 37, 103, 128, 104, 129, 95, 49, 2, 0],
      "taxonId": 68264,
      "bugguide": "3533",
      "wiki": {
        "title": "Asterocampa celtis",
        "url": "https://en.wikipedia.org/wiki/Asterocampa_celtis",
        "summary": "Asterocampa celtis, the hackberry emperor, is a North American butterfly that belongs to the brushfooted butterfly family, Nymphalidae. It gets its name from the hackberry tree upon which it lays its eggs. The hackberry tree is the only host plant for A. celtis and is the food source for larvae."
      }
    },
    "tawny_emperor": {
      "name": "Tawny Emperor",
      "sci": "Asterocampa clyton",
      "family": "Nymphalidae",
      "length": "2.2–2.8 in",
      "features": [
        "No eyespot on the forewing tip, unlike Hackberry Emperor",
        "Overall warmer, plainer tawny-orange wing color",
        "Only faint, pupil-less spots along the hindwing margin",
        "Similar perching and darting behavior to Hackberry Emperor, often around the same trees",
        "Slightly larger on average than Hackberry Emperor"
      ],
      "habitats": [
        "Woodlands and edges with hackberry trees",
        "Hackberry as the exclusive larval host",
        "Flies from late spring through fall, overlapping broadly with Hackberry Emperor"
      ],
      "note": "Best separated from Hackberry Emperor by the absence of any forewing eyespot and a plainer, more uniformly tawny wing.",
      "groups": ["admiral"],
      "records": 451,
      "months": [0, 0, 0, 17, 43, 29, 121, 117, 112, 47, 1, 0],
      "taxonId": 58587,
      "bugguide": "2646",
      "wiki": {
        "title": "Asterocampa clyton",
        "url": "https://en.wikipedia.org/wiki/Asterocampa_clyton",
        "summary": "Asterocampa clyton, the tawny emperor, is a species of brush-footed butterfly. It is native to North America, especially the eastern half from Canada to northern Mexico."
      }
    },
    "goatweed_leafwing": {
      "name": "Goatweed Leafwing",
      "sci": "Anaea andria",
      "family": "Nymphalidae",
      "length": "2.3–3 in",
      "features": [
        "Closed wings are dead-leaf brown with a leaf-like outline, including a short tail-like point on the hindwing",
        "Hooked, pointed forewing tip unlike the rounded wings of admirals and emperors",
        "Males bright orange above in flight; females duller orange-brown",
        "Extremely well camouflaged at rest on leaf litter or twigs",
        "Fast, darting flight and quick to return to the same perch"
      ],
      "habitats": [
        "Open woodland edges and brushy fields",
        "Goatweed (Croton) species as larval hosts",
        "Flies in multiple broods from spring through fall; adults can overwinter in leaf litter"
      ],
      "groups": ["admiral"],
      "records": 206,
      "months": [0, 7, 58, 36, 17, 8, 11, 19, 30, 34, 6, 1],
      "taxonId": 81561,
      "bugguide": "13806",
      "wiki": {
        "title": "Anaea andria",
        "url": "https://en.wikipedia.org/wiki/Anaea_andria",
        "summary": "Anaea andria, known generally as the goatweed leafwing or goatweed butterfly, is a species of leafwing in the butterfly family Nymphalidae. It is found in North America."
      }
    },
    "american_snout": {
      "name": "American Snout",
      "sci": "Libytheana carinenta",
      "family": "Nymphalidae",
      "length": "1.5–2 in",
      "features": [
        "Long, forward-projecting palps forming an unmistakable snout beyond the face",
        "Ragged, hooked forewing tip that combines with the snout to mimic a dead leaf with a stem at rest",
        "Upperside orange-brown with dark brown and white forewing patches",
        "Underside mottled brown, enhancing the dead-leaf disguise",
        "Can appear in enormous, sudden migratory swarms after rains trigger hackberry growth"
      ],
      "habitats": [
        "Woodland edges and thickets with hackberry",
        "Hackberry as the exclusive larval host",
        "Flies nearly year-round in the Deep South, with occasional mass emergences"
      ],
      "groups": ["admiral"],
      "records": 452,
      "months": [18, 18, 50, 142, 95, 40, 25, 18, 11, 22, 13, 12],
      "taxonId": 58561,
      "bugguide": "440",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American snout",
        "url": "https://en.wikipedia.org/wiki/American_snout",
        "summary": "Libytheana carinenta also called the American snout butterfly or common snout butterfly is a member of the subfamily Libytheinae in the brush-footed butterfly family, Nymphalidae. This species is found in both North and South America. The larval host plants are Celtis species on which the eggs are laid singly."
      }
    },
    "monarch": {
      "name": "Monarch",
      "sci": "Danaus plexippus",
      "family": "Nymphalidae",
      "length": "3.4–4 in",
      "features": [
        "Bright orange wings with bold black veins standing out sharply, like a stained-glass pattern",
        "Black wing margins dotted with two rows of white spots",
        "Broad, strong-flying wings adapted for long-distance migration",
        "No black line crossing the hindwing, unlike Viceroy",
        "Caterpillars feed exclusively on milkweed, making adults toxic to predators"
      ],
      "habitats": [
        "Open fields, gardens, and roadsides with milkweed",
        "Milkweed species as the exclusive larval host",
        "Louisiana sees a dramatic surge of migrating Monarchs each fall as they funnel along the Gulf Coast toward overwintering sites in Mexico"
      ],
      "note": "Compare with Viceroy, which mimics Monarch's orange-and-black pattern but is smaller and shows a bold black line across the hindwing that Monarch lacks; also compare with Queen, which has much less contrast between the wing veins and background color.",
      "groups": ["milkweed"],
      "records": 2764,
      "months": [73, 40, 291, 406, 183, 165, 188, 229, 338, 555, 367, 162],
      "taxonId": 48662,
      "bugguide": "540",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Monarch butterfly",
        "url": "https://en.wikipedia.org/wiki/Monarch_butterfly",
        "summary": "The monarch butterfly or simply monarch is a milkweed butterfly in the family Nymphalidae. Other common names, depending on region, include milkweed, common tiger, wanderer, and black-veined brown."
      }
    },
    "queen": {
      "name": "Queen",
      "sci": "Danaus gilippus",
      "family": "Nymphalidae",
      "length": "2.9–3.3 in",
      "features": [
        "Warm orange-brown wings with veins only slightly darker than the background, lacking Monarch's bold black venation",
        "Extra small white spots scattered across the middle of the hindwing, not just along the margin",
        "Black wing borders with white spots, similar in general scheme to Monarch but softer in contrast",
        "Slightly smaller and more rounded-winged than Monarch",
        "Caterpillars feed on milkweed and related vines, also making adults toxic to predators"
      ],
      "habitats": [
        "Open fields, coastal prairies, and gardens with milkweed and milkweed vine",
        "Milkweed and climbing milkweed vine (Sarcostemma) as larval hosts",
        "Present in Louisiana mainly from summer into fall, most numerous in the southern part of the state"
      ],
      "note": "Distinguished from Monarch by its much less contrasting wing veins and extra scattered white spots on the hindwing; distinguished from Viceroy by the lack of any black line crossing the hindwing.",
      "groups": ["milkweed"],
      "records": 138,
      "months": [4, 2, 1, 13, 5, 16, 14, 26, 21, 27, 19, 5],
      "taxonId": 51743,
      "bugguide": "3942",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Queen (butterfly)",
        "url": "https://en.wikipedia.org/wiki/Queen_(butterfly)",
        "summary": "The queen butterfly is a North and South American butterfly in the family Nymphalidae with a wingspan of 80–85 mm. It is orange or brown with black wing borders and small white forewing spots on its dorsal wing surface, and reddish ventral wing surface fairly similar to the dorsal surface."
      }
    },
    "american_lady": {
      "name": "American Lady",
      "sci": "Vanessa virginiensis",
      "family": "Nymphalidae",
      "length": "1.75–2.5 in",
      "features": [
        "Orange-and-black upperside with a small isolated white spot in the orange forewing band",
        "Underside of hindwing shows two large, prominent eyespots",
        "Angular forewing tip with a mix of orange, black, and white patches",
        "Cobwebby white-and-brown marbling on the ventral hindwing"
      ],
      "habitats": [
        "Caterpillars feed on everlastings (Pussytoes, Antennaria) and other Asteraceae",
        "Found in old fields, gardens, and open sunny areas statewide",
        "Flies nearly year-round in south Louisiana, most common spring through fall"
      ],
      "note": "Separated from painted lady by the two large ventral hindwing eyespots (vs. four small ones) and the small white spot within the orange forewing band, which painted lady lacks.",
      "groups": ["brushfoot"],
      "records": 509,
      "months": [3, 7, 82, 174, 119, 67, 21, 6, 3, 8, 15, 6],
      "taxonId": 48549,
      "bugguide": "488",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American lady",
        "url": "https://en.wikipedia.org/wiki/American_lady",
        "summary": "The American painted lady or American lady is a butterfly found throughout North America."
      }
    },
    "painted_lady": {
      "name": "Painted Lady",
      "sci": "Vanessa cardui",
      "family": "Nymphalidae",
      "length": "2–2.9 in",
      "features": [
        "Orange-and-black checkered upperside without an isolated white spot in the orange band",
        "Underside of hindwing shows a row of four small eyespots near the margin",
        "Paler, more washed-out orange tone than American lady",
        "Olive-brown cobwebbed underside pattern"
      ],
      "habitats": [
        "Caterpillars use thistles, mallows, and a wide variety of other host plants",
        "Prefers open, disturbed ground, fields, and gardens",
        "Irruptive migrant; numbers vary greatly year to year, most seen in fall"
      ],
      "note": "Distinguished from American lady by four small ventral hindwing eyespots (vs. two large ones) and lack of the small white dot in the orange forewing band.",
      "groups": ["brushfoot"],
      "records": 260,
      "months": [4, 3, 4, 17, 7, 8, 18, 56, 75, 76, 44, 0],
      "taxonId": 48548,
      "bugguide": "2649",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Vanessa cardui",
        "url": "https://en.wikipedia.org/wiki/Vanessa_cardui",
        "summary": "Vanessa cardui is the most widespread of all butterfly species. It is commonly called the painted lady, or formerly in North America the cosmopolitan butterfly."
      }
    },
    "red_admiral": {
      "name": "Red Admiral",
      "sci": "Vanessa atalanta",
      "family": "Nymphalidae",
      "length": "1.75–2.5 in",
      "features": [
        "Blackish wings crossed by a bold orange-red band on the forewing and along the hindwing margin",
        "White spots near the black forewing tip",
        "Smooth, rounded wing margins without tails",
        "Ventral hindwing is mottled brown, gray, and black for camouflage"
      ],
      "habitats": [
        "Caterpillars feed on nettles (Urtica, Boehmeria) and related plants",
        "Common in gardens, woodland edges, and disturbed areas statewide",
        "Active nearly year-round in south Louisiana; often basks with wings open on sunny paths"
      ],
      "groups": ["brushfoot"],
      "records": 1030,
      "months": [27, 79, 223, 178, 107, 51, 60, 61, 42, 57, 128, 61],
      "taxonId": 49133,
      "bugguide": "448",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Vanessa atalanta",
        "url": "https://en.wikipedia.org/wiki/Vanessa_atalanta",
        "summary": "Vanessa atalanta, the red admiral or, previously, the red admirable, is a well-characterized, medium-sized butterfly with black wings, red bands, and white spots. It has a wingspan of about 2 inches (5 cm). It was first described by Carl Linnaeus in his 1758 10th edition of Systema Naturae."
      }
    },
    "common_buckeye": {
      "name": "Common Buckeye",
      "sci": "Junonia coenia",
      "family": "Nymphalidae",
      "length": "1.5–2.75 in",
      "features": [
        "Large, dark, ringed eyespots on both forewing and hindwing",
        "Tan to brown ground color with two orange bars on the forewing leading edge",
        "White forewing band cutting across the eyespot",
        "Smooth wing margins, no tails"
      ],
      "habitats": [
        "Caterpillars feed on plantain, snapdragon relatives, and toadflax",
        "Common in open fields, roadsides, and lawns statewide",
        "Present spring through fall, with numbers building through late summer as it moves north then south again"
      ],
      "groups": ["brushfoot"],
      "records": 1897,
      "months": [23, 66, 107, 299, 172, 101, 95, 125, 335, 478, 241, 47],
      "taxonId": 48505,
      "bugguide": "516",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Junonia coenia",
        "url": "https://en.wikipedia.org/wiki/Junonia_coenia",
        "summary": "Junonia coenia, known as the common buckeye or buckeye, is a butterfly in the family Nymphalidae. It is found as a resident or vagrant across much of North America and Central America, as well as in parts of northern South America."
      }
    },
    "question_mark": {
      "name": "Question Mark",
      "sci": "Polygonia interrogationis",
      "family": "Nymphalidae",
      "length": "2.25–3 in",
      "features": [
        "Ragged, angular wing outline with a distinct hindwing tail",
        "Underside of hindwing bears a silvery mark shaped like a curved line plus a separate dot, resembling a question mark",
        "Upperside orange with black spots, hindwing often has a violet-tinged edge",
        "Longer hindwing tail than eastern comma"
      ],
      "habitats": [
        "Caterpillars feed on elm, hackberry, and nettles",
        "Found in wooded areas, edges, and yards with host trees",
        "Overwinters as an adult; can be seen on warm days even in winter"
      ],
      "note": "Best told from eastern comma by the two-part silvery hindwing mark (a curve plus a dot, forming a question mark) and a longer hindwing tail; eastern comma's mark is a simple unbroken comma.",
      "groups": ["brushfoot"],
      "records": 1067,
      "months": [12, 66, 155, 323, 166, 82, 75, 65, 81, 59, 32, 10],
      "taxonId": 58579,
      "bugguide": "487",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Polygonia interrogationis",
        "url": "https://en.wikipedia.org/wiki/Polygonia_interrogationis",
        "summary": "Polygonia interrogationis, commonly called the question mark butterfly, is a North American nymphalid butterfly. It lives in wooded areas, city parks, generally in areas with a combination of trees and open space."
      }
    },
    "eastern_comma": {
      "name": "Eastern Comma",
      "sci": "Polygonia comma",
      "family": "Nymphalidae",
      "length": "1.75–2.5 in",
      "features": [
        "Ragged, angular wing outline similar to question mark but with a shorter hindwing tail",
        "Underside of hindwing bears a simple silvery comma-shaped mark (no extra dot)",
        "Upperside orange with dark spots, hindwing has a darker hindwing base than question mark",
        "Underside is mottled brown, camouflaged like a dead leaf"
      ],
      "habitats": [
        "Caterpillars feed on elm, hop, and nettles",
        "Found in moist woodlands, stream edges, and shaded yards",
        "Overwinters as an adult and can fly on mild winter days"
      ],
      "note": "Separated from question mark by its unbroken comma-shaped silvery hindwing mark (no separate dot) and shorter hindwing tail.",
      "groups": ["brushfoot"],
      "records": 16,
      "months": [0, 1, 3, 2, 2, 3, 2, 4, 1, 1, 0, 0],
      "taxonId": 54064,
      "bugguide": "5509",
      "wiki": {
        "title": "Polygonia comma",
        "url": "https://en.wikipedia.org/wiki/Polygonia_comma",
        "summary": "Polygonia comma, the eastern comma, is a North American butterfly in the family Nymphalidae, subfamily Nymphalinae."
      }
    },
    "mourning_cloak": {
      "name": "Mourning Cloak",
      "sci": "Nymphalis antiopa",
      "family": "Nymphalidae",
      "length": "2.25–4 in",
      "features": [
        "Deep maroon-brown to blackish wings with a wide cream-yellow border",
        "Row of iridescent blue spots just inside the pale border",
        "Ragged, scalloped wing margins",
        "Underside is dark, striated bark-like camouflage"
      ],
      "habitats": [
        "Caterpillars feed on willow, elm, hackberry, and cottonwood",
        "Found in woodlands and along wooded streams statewide",
        "Overwinters as an adult in tree cavities or bark crevices, often the first butterfly seen on warm late-winter days"
      ],
      "groups": ["brushfoot"],
      "records": 36,
      "months": [0, 3, 7, 6, 17, 0, 0, 0, 1, 1, 1, 0],
      "taxonId": 56832,
      "bugguide": "3188",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Nymphalis antiopa",
        "url": "https://en.wikipedia.org/wiki/Nymphalis_antiopa",
        "summary": "Nymphalis antiopa, known as the mourning cloak in North America and the Camberwell beauty in Britain, is a large butterfly native to Eurasia and North America. The immature form of this species is sometimes known as the spiny elm caterpillar."
      }
    },
    "pearl_crescent": {
      "name": "Pearl Crescent",
      "sci": "Phyciodes tharos",
      "family": "Nymphalidae",
      "length": "1.1–1.6 in",
      "features": [
        "Small orange-and-black checkered wings with rounded margins",
        "Pale crescent-shaped mark bordered in black on the ventral hindwing margin",
        "Black forewing markings vary but never form a bold banded pattern",
        "Antenna tips are orange-tipped"
      ],
      "habitats": [
        "Caterpillars feed on asters",
        "Common in fields, roadsides, and open sunny areas statewide",
        "Flies from spring through fall in multiple broods"
      ],
      "groups": ["brushfoot"],
      "records": 1878,
      "months": [5, 39, 267, 338, 377, 207, 160, 142, 164, 192, 91, 5],
      "taxonId": 52925,
      "bugguide": "411",
      "wiki": {
        "title": "Pearl crescent",
        "url": "https://en.wikipedia.org/wiki/Pearl_crescent",
        "summary": "The pearl crescent is a species of butterfly from North America. It is found in all parts of the United States except the west coast, and throughout Mexico and parts of southern Canada, in particular Ontario. Its habitat is open areas such as pastures, road edges, vacant lots, fields, open pine woods."
      }
    },
    "phaon_crescent": {
      "name": "Phaon Crescent",
      "sci": "Phyciodes phaon",
      "family": "Nymphalidae",
      "length": "1–1.4 in",
      "features": [
        "Small crescent with a pale tan-cream patch across the middle of the forewing",
        "Ventral hindwing is plain pale orange-tan with little contrasting pattern",
        "Darker, more contrasting upperside than the plain underside suggests",
        "Smaller and paler overall than pearl crescent"
      ],
      "habitats": [
        "Caterpillars feed on frogfruit (Phyla nodiflora)",
        "Found in damp open areas, lawns, and roadsides, especially near frogfruit patches",
        "Flies nearly year-round in south Louisiana in repeated broods"
      ],
      "groups": ["brushfoot"],
      "records": 731,
      "months": [1, 10, 69, 74, 55, 36, 57, 90, 133, 188, 101, 9],
      "taxonId": 68274,
      "bugguide": "410",
      "wiki": {
        "title": "Phyciodes phaon",
        "url": "https://en.wikipedia.org/wiki/Phyciodes_phaon",
        "summary": "Phyciodes phaon, the Phaon crescent or mat plant crescent, is a species of butterfly found in Florida, neighboring states, west to New Mexico and south to Cuba and the Cayman Islands where it is known as the crescent spot."
      }
    },
    "silvery_checkerspot": {
      "name": "Silvery Checkerspot",
      "sci": "Chlosyne nycteis",
      "family": "Nymphalidae",
      "length": "1.4–2 in",
      "features": [
        "Larger and bolder than the true crescents",
        "Dark brown-and-orange checkered upperside",
        "Band of silvery-cream squarish spots across the ventral hindwing margin",
        "Pale spot near the center of the ventral hindwing"
      ],
      "habitats": [
        "Caterpillars feed on wingstem, sunflowers, and other Asteraceae",
        "Found in open woodlands, fields, and stream edges",
        "Flies primarily late spring through summer in one or two broods"
      ],
      "groups": ["brushfoot"],
      "records": 278,
      "months": [0, 0, 26, 41, 33, 45, 56, 50, 35, 4, 0, 0],
      "taxonId": 62978,
      "bugguide": "429",
      "wiki": {
        "title": "Chlosyne nycteis",
        "url": "https://en.wikipedia.org/wiki/Chlosyne_nycteis",
        "summary": "Chlosyne nycteis, the silvery checkerspot, is a species of Nymphalinae butterfly that occurs in North America. In the United States, it is listed as a species of special concern in Connecticut and Maine, and is believed to be extirpated in Connecticut, Massachusetts, and New Hampshire."
      }
    },
    "texan_crescent": {
      "name": "Texan Crescent",
      "sci": "Anthanassa texana",
      "family": "Nymphalidae",
      "length": "1.2–1.7 in",
      "features": [
        "More angular wingtips than the rounded pearl crescent",
        "Bold black-and-white banded pattern on the ventral hindwing",
        "Upperside blackish-brown with pale cream spots and orange patches near the forewing base",
        "Lacks the simple orange checkering typical of pearl crescent"
      ],
      "habitats": [
        "Caterpillars feed on plants in the Acanthaceae family, such as wild petunia",
        "Found in open, brushy, and disturbed areas mainly in southern Louisiana",
        "Flies spring through fall, more common after rainy periods"
      ],
      "groups": ["brushfoot"],
      "records": 266,
      "months": [0, 6, 10, 19, 38, 61, 63, 20, 7, 28, 17, 0],
      "taxonId": 132339,
      "bugguide": "6423",
      "wiki": {
        "title": "Anthanassa texana",
        "url": "https://en.wikipedia.org/wiki/Anthanassa_texana",
        "summary": "Anthanassa texana, the Texan crescentspot, is a species of butterfly in the family Nymphalidae. It is found from Guatemala north through Mexico to southern California, east across the southern United States to northern Florida, Georgia and South Carolina."
      }
    },
    "white_peacock": {
      "name": "White Peacock",
      "sci": "Anartia jatrophae",
      "family": "Nymphalidae",
      "length": "2–2.75 in",
      "features": [
        "Pale cream to light tan wings, unlike any other Louisiana brushfoot",
        "Dark eyespots ringed in black on both fore- and hindwings",
        "Thin wavy dark lines crossing the wings",
        "Rounded wings with a low, gliding flight close to the ground"
      ],
      "habitats": [
        "Caterpillars feed on water hyssop and other low wetland plants",
        "Found around ponds, ditches, and other open wet areas, mainly in south Louisiana",
        "A tropical resident that strays north; most numerous in late summer and fall"
      ],
      "groups": ["brushfoot"],
      "records": 80,
      "months": [2, 0, 0, 9, 4, 1, 2, 5, 13, 37, 21, 6],
      "taxonId": 49761,
      "bugguide": "566",
      "wiki": {
        "title": "Anartia jatrophae",
        "url": "https://en.wikipedia.org/wiki/Anartia_jatrophae",
        "summary": "Anartia jatrophae, the white peacock, is a species of butterfly found in the southeastern United States, Central America, and throughout much of South America. The white peacock's larval hosts are water hyssop, lemon bacopa, tropical waterhyssop, frogfruit, lanceleaf frogfruit, and Carolina wild petunia ."
      }
    },
    "malachite": {
      "name": "Malachite",
      "sci": "Siproeta stelenes",
      "family": "Nymphalidae",
      "length": "3.25–4 in",
      "features": [
        "Large butterfly with black wings marked by bold pale yellow-green patches",
        "Long, somewhat elongated forewings",
        "Row of pale spots along the wing margins",
        "Slow, gliding flight low through shaded understory"
      ],
      "habitats": [
        "Caterpillars feed on ruellia (wild petunia) and related plants",
        "Found in shaded woodland edges, gardens, and hammocks mainly in south Louisiana",
        "A tropical stray/resident, most often seen late summer into fall"
      ],
      "groups": ["brushfoot"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 50336,
      "bugguide": "2767",
      "wiki": {
        "title": "Siproeta stelenes",
        "url": "https://en.wikipedia.org/wiki/Siproeta_stelenes",
        "summary": "Siproeta stelenes (malachite) is a Neotropical brush-footed butterfly. The malachite has large wings that are black and brilliant green or yellow-green on the upperside and light brown and olive green on the underside."
      }
    },
    "carolina_satyr": {
      "name": "Carolina Satyr",
      "sci": "Hermeuptychia sosybius",
      "family": "Nymphalidae",
      "length": "1.3-1.6 in",
      "features": [
        "Small, uniform grayish-brown wings with a soft, silky sheen",
        "Row of small, dark, indistinct eyespots along the underside of both wings",
        "No silvery or purple sheen on the eyespots",
        "Weak, low, bouncing flight close to the ground"
      ],
      "habitats": [
        "Caterpillars feed on various woodland grasses",
        "Found in shady forest understory, wood edges, and overgrown trails throughout Louisiana",
        "Flies nearly year-round in the Deep South wherever winters stay mild, with peak numbers spring through fall"
      ],
      "note": "Nearly identical to the Gemmed Satyr; the Gemmed Satyr shows distinct silvery-purple 'gem' spots on the underside hindwing that the Carolina Satyr lacks.",
      "groups": ["satyr"],
      "records": 733,
      "months": [1, 22, 194, 108, 58, 51, 93, 94, 72, 82, 42, 1],
      "taxonId": 60752,
      "bugguide": "492",
      "status": {"louisiana": "S5"},
      "wiki": {
        "title": "Hermeuptychia sosybius",
        "url": "https://en.wikipedia.org/wiki/Hermeuptychia_sosybius",
        "summary": "Hermeuptychia sosybius, the Carolina satyr, is a butterfly of the family Nymphalidae. It is found in the United States from southern New Jersey south along the coast to southern Florida, west to south-eastern Kansas, central Oklahoma and central Texas. It is also found in Mexico and Central America."
      }
    },
    "gemmed_satyr": {
      "name": "Gemmed Satyr",
      "sci": "Cyllopsis gemma",
      "family": "Nymphalidae",
      "length": "1.3-1.7 in",
      "features": [
        "Small grayish-brown wings very similar in shape and size to the Carolina Satyr",
        "Distinctive cluster of shiny silvery-purple 'gem' spots on the underside hindwing",
        "Eyespots reduced or faint compared to other satyrs",
        "Low, fluttery, weak flight typical of woodland satyrs"
      ],
      "habitats": [
        "Caterpillars feed on grasses in damp woodland edges",
        "Prefers moist, shady bottomland woods, ditches, and swamp margins more than the drier ground favored by the Carolina Satyr",
        "Flies in multiple broods from spring through fall in Louisiana"
      ],
      "note": "Best told from the very similar Carolina Satyr by the silvery-purple gem spots on the underside hindwing, which the Carolina Satyr does not have.",
      "groups": ["satyr"],
      "records": 188,
      "months": [1, 8, 60, 22, 8, 10, 20, 9, 22, 19, 19, 5],
      "taxonId": 143140,
      "bugguide": "502",
      "wiki": {
        "title": "Cyllopsis gemma",
        "url": "https://en.wikipedia.org/wiki/Cyllopsis_gemma",
        "summary": "Cyllopsis gemma, the gemmed satyr, is a species of butterfly of the family Nymphalidae. It is found in the southeastern United States and northeastern Mexico."
      }
    },
    "common_wood_nymph": {
      "name": "Common Wood Nymph",
      "sci": "Cercyonis pegala",
      "family": "Nymphalidae",
      "length": "2.0-3.0 in",
      "features": [
        "Large dark brown butterfly, much bigger than the other Louisiana satyrs",
        "One or two large yellow-ringed eyespots near the forewing tip",
        "Underside hindwing mottled brown with small scattered eyespots",
        "Bouncy, erratic, low flight through grassy areas"
      ],
      "habitats": [
        "Caterpillars feed on various native grasses",
        "Found in open fields, grassy woodland edges, and prairies rather than deep shade",
        "Single flight in Louisiana mainly from late spring through summer"
      ],
      "groups": ["satyr"],
      "records": 58,
      "months": [0, 0, 0, 0, 6, 18, 8, 6, 17, 6, 1, 0],
      "taxonId": 58606,
      "bugguide": "459",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Common wood-nymph",
        "url": "https://en.wikipedia.org/wiki/Common_wood-nymph",
        "summary": "The common wood-nymph is a North American species of butterfly in the family Nymphalidae. It is also known as the wood-nymph, grayling, blue-eyed grayling, and the goggle eye."
      }
    },
    "little_wood_satyr": {
      "name": "Little Wood Satyr",
      "sci": "Megisto cymela",
      "family": "Nymphalidae",
      "length": "1.6-2.0 in",
      "features": [
        "Medium-small brown butterfly with a neat row of two prominent yellow-ringed eyespots on each wing",
        "Eyespots evenly sized and arranged, more bold than the tiny satyrs",
        "Underside wings show a faint wavy line crossing both wings",
        "Slow, floppy flight low over vegetation"
      ],
      "habitats": [
        "Caterpillars feed on various woodland and orchard grasses",
        "Common along shaded woodland edges, trails, and clearings",
        "Flies mainly in a single spring-to-early-summer brood in Louisiana"
      ],
      "groups": ["satyr"],
      "records": 364,
      "months": [0, 0, 117, 145, 77, 24, 1, 0, 0, 0, 0, 0],
      "taxonId": 58603,
      "bugguide": "474",
      "wiki": {
        "title": "Megisto cymela",
        "url": "https://en.wikipedia.org/wiki/Megisto_cymela",
        "summary": "Megisto cymela, the Little Wood Satyr, is a butterfly species of the Satyrinae subfamily that occurs in North America."
      }
    },
    "southern_pearly_eye": {
      "name": "Southern Pearly-eye",
      "sci": "Enodia portlandia",
      "family": "Nymphalidae",
      "length": "1.8-2.3 in",
      "features": [
        "Pale tawny-brown wings crossed by darker wavy banding",
        "Row of small dark eyespots along the margins of both forewing and hindwing",
        "No single enlarged eyespot dominating the forewing",
        "Rests on tree trunks and canebrakes with wings closed, flushing when approached"
      ],
      "habitats": [
        "Caterpillars feed on switch cane (Arundinaria)",
        "Found along shaded, wooded streams, swamps, and canebrakes rather than open grassland",
        "Flies in multiple broods from spring through fall in Louisiana's wetland forests"
      ],
      "groups": ["satyr"],
      "records": 265,
      "months": [0, 2, 48, 37, 18, 28, 23, 37, 23, 43, 21, 3],
      "taxonId": 223532,
      "bugguide": "4154",
      "wiki": {
        "title": "Lethe portlandia",
        "url": "https://en.wikipedia.org/wiki/Lethe_portlandia",
        "summary": "Lethe portlandia, the southern pearly eye, Portland pearlyeye or just pearly eye, is a species of butterfly in the family Nymphalidae. It is found in the United States from eastern Oklahoma and eastern Texas east through the south-east."
      }
    },
    "silver_spotted_skipper": {
      "name": "Silver-spotted Skipper",
      "sci": "Epargyreus clarus",
      "family": "Hesperiidae",
      "length": "1.7-2.5 in",
      "features": [
        "Large, robust dark brown skipper with a gold-brown band across the forewing",
        "Unmistakable large silvery-white patch on the underside hindwing",
        "No tails on the hindwings",
        "Strong, fast, direct flight, often perching with wings held up over the back"
      ],
      "habitats": [
        "Caterpillars feed on legumes such as black locust and wisteria",
        "Common in gardens, roadsides, woodland edges, and open fields",
        "Flies in multiple broods from spring through fall across Louisiana"
      ],
      "groups": ["skipper"],
      "records": 604,
      "months": [0, 10, 93, 77, 42, 88, 106, 128, 85, 17, 2, 0],
      "taxonId": 81559,
      "bugguide": "403",
      "wiki": {
        "title": "Epargyreus clarus",
        "url": "https://en.wikipedia.org/wiki/Epargyreus_clarus",
        "summary": "Epargyreus clarus, the silver-spotted skipper, is a butterfly of the family Hesperiidae. It is claimed to be the most recognized skipper in North America."
      }
    },
    "long_tailed_skipper": {
      "name": "Long-tailed Skipper",
      "sci": "Urbanus proteus",
      "family": "Hesperiidae",
      "length": "1.6-2.1 in",
      "features": [
        "Dark brown wings often washed with iridescent blue-green on the body and wing bases",
        "Long, distinctive tapering tails trailing off the hindwings",
        "Small translucent white spots crossing the forewing",
        "Fast, low, darting flight typical of skippers"
      ],
      "habitats": [
        "Caterpillars feed on legumes, including beans and peas, sometimes a minor garden pest",
        "Found in gardens, fields, and disturbed open areas",
        "Flies from summer into fall in Louisiana, more common southward"
      ],
      "groups": ["skipper"],
      "records": 1564,
      "months": [21, 8, 20, 19, 24, 46, 99, 246, 341, 581, 278, 80],
      "taxonId": 67435,
      "bugguide": "439",
      "wiki": {
        "title": "Long-tailed skipper",
        "url": "https://en.wikipedia.org/wiki/Long-tailed_skipper",
        "summary": "The long-tailed skipper is a spread-winged skipper butterfly found throughout tropical and subtropical South America, south to Argentina and north into the eastern United States and southern Ontario. It cannot live in areas with prolonged frost."
      }
    },
    "horaces_duskywing": {
      "name": "Horace's Duskywing",
      "sci": "Erynnis horatius",
      "family": "Hesperiidae",
      "length": "1.4-1.9 in",
      "features": [
        "Dark brown skipper with mottled gray-brown patterning on the forewing",
        "Females show more contrasting pale patches than males",
        "Underside hindwing lacks pale subapical spots near the tip",
        "Dusky, plain fringe along the hindwing margin"
      ],
      "habitats": [
        "Caterpillars feed on various oaks",
        "Found in open woodland, roadsides, and disturbed edges alongside its host oaks",
        "Flies in multiple broods from spring through fall, later in the season than Juvenal's Duskywing"
      ],
      "note": "Very similar to Juvenal's Duskywing; Horace's lacks the two small pale subapical spots on the underside hindwing that Juvenal's shows, and it flies later into summer.",
      "groups": ["skipper"],
      "records": 485,
      "months": [0, 5, 20, 52, 98, 72, 140, 73, 71, 24, 2, 0],
      "taxonId": 50071,
      "bugguide": "17268",
      "wiki": {
        "title": "Erynnis horatius",
        "url": "https://en.wikipedia.org/wiki/Erynnis_horatius",
        "summary": "Erynnis horatius, commonly known as Horace's duskywing, is a species of butterfly in the family Hesperiidae. It is found in the United States from Massachusetts to Florida, and west to eastern South Dakota, the Gulf Coast, south-eastern Utah, Colorado, north-eastern Arizona, and New Mexico."
      }
    },
    "juvenals_duskywing": {
      "name": "Juvenal's Duskywing",
      "sci": "Erynnis juvenalis",
      "family": "Hesperiidae",
      "length": "1.4-1.9 in",
      "features": [
        "Dark brown skipper with mottled gray-brown forewing pattern similar to Horace's Duskywing",
        "Two small but distinct pale subapical spots on the underside hindwing",
        "Dusky, plain hindwing fringe without contrasting white edging",
        "Habit of basking with wings spread flat on bare ground or trails"
      ],
      "habitats": [
        "Caterpillars feed on various oaks",
        "Found in and around oak woodlands, forest edges, and clearings",
        "Flies in a single spring brood in Louisiana, earlier than the similar Horace's Duskywing"
      ],
      "note": "Distinguished from the very similar Horace's Duskywing by two small pale subapical spots on the underside hindwing and an earlier spring flight period.",
      "groups": ["skipper"],
      "records": 87,
      "months": [0, 13, 62, 12, 1, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 58475,
      "bugguide": "565",
      "wiki": {
        "title": "Gesta juvenalis",
        "url": "https://en.wikipedia.org/wiki/Gesta_juvenalis",
        "summary": "Gesta juvenalis, commonly known as Juvenal's duskywing, is a species of butterfly in the family Hesperiidae."
      }
    },
    "zarucco_duskywing": {
      "name": "Zarucco Duskywing",
      "sci": "Erynnis zarucco",
      "family": "Hesperiidae",
      "length": "1.4-1.8 in",
      "features": [
        "Dark blackish-brown skipper with subtle gray mottling on the forewing",
        "No pale translucent patch near the forewing base",
        "Hindwing fringe dusky brown, not contrasting with the wing",
        "Fast, low, direct flight typical of duskywings"
      ],
      "habitats": [
        "Caterpillars feed on legumes such as beggarweed and locust",
        "Found in open fields, roadsides, and disturbed weedy areas",
        "Flies in multiple broods from spring through fall in Louisiana"
      ],
      "note": "Separated from the similar Funereal Duskywing by its plain dusky hindwing fringe, lacking the pale contrasting fringe of the Funereal Duskywing.",
      "groups": ["skipper"],
      "records": 5,
      "months": [0, 0, 0, 0, 0, 1, 1, 0, 3, 0, 0, 0],
      "taxonId": 219499,
      "bugguide": "35352",
      "wiki": {
        "title": "Erynnis zarucco",
        "url": "https://en.wikipedia.org/wiki/Erynnis_zarucco",
        "summary": "Erynnis zarucco, commonly known as the zarucco duskywing, is a species of butterfly in the family Hesperiidae. It is found (rarely) from southern Ontario to the southeastern United States."
      }
    },
    "funereal_duskywing": {
      "name": "Funereal Duskywing",
      "sci": "Erynnis funeralis",
      "family": "Hesperiidae",
      "length": "1.4-1.8 in",
      "features": [
        "Dark brown skipper with a subtle purplish sheen on the forewing",
        "Small pale translucent patch near the forewing base",
        "Distinctive pale, whitish fringe along the outer margin of the hindwing",
        "Fast, darting flight low over open ground"
      ],
      "habitats": [
        "Caterpillars feed on legumes including beggarweed and alfalfa",
        "Found in open weedy fields, roadsides, and disturbed sunny areas",
        "Flies in multiple broods from spring through fall, most frequent in southern Louisiana"
      ],
      "note": "Best told from the very similar Zarucco Duskywing by its pale white-fringed hindwing margin, which Zarucco lacks.",
      "groups": ["skipper"],
      "records": 56,
      "months": [1, 1, 5, 1, 6, 11, 7, 7, 11, 7, 3, 1],
      "taxonId": 59188,
      "bugguide": "31863",
      "wiki": {
        "title": "Erynnis funeralis",
        "url": "https://en.wikipedia.org/wiki/Erynnis_funeralis",
        "summary": "Erynnis funeralis, commonly known as the funereal duskywing, is a species of butterfly of the family Hesperiidae. It is found from southern United States, south to Argentina and Chile. Strays can be found north up to northern Illinois, north-eastern Nebraska, central Colorado, southern Nevada and central California."
      }
    },
    "common_checkered_skipper": {
      "name": "Common Checkered-Skipper",
      "sci": "Burnsius communis",
      "family": "Hesperiidae",
      "length": "0.9–1.3 in",
      "features": [
        "Bold black-and-white checkerboard pattern across both wings",
        "Long, shaggy blue-gray hairs on the thorax and abdomen give a frosted look",
        "Underside of antenna club shows a single small pale spot near the tip",
        "Fast, low, darting flight, often stopping to bask with wings spread flat"
      ],
      "habitats": [
        "Open weedy fields, lawns, roadsides, and gardens with low mallow-family plants",
        "Larval host plants include mallows such as Modiola and Sida species",
        "Flies nearly year-round in south Louisiana, with multiple overlapping broods March through November"
      ],
      "note": "Extremely similar to the Tropical Checkered-Skipper; confirm with the single pale antenna-club spot and the more restricted, crisper checkering pattern.",
      "groups": ["skipper"],
      "records": 89,
      "months": [0, 7, 8, 2, 8, 1, 6, 10, 12, 17, 17, 2],
      "taxonId": 986458,
      "wiki": {
        "title": "Burnsius communis",
        "url": "https://en.wikipedia.org/wiki/Burnsius_communis",
        "summary": "Burnsius communis, the common checkered-skipper, formerly known as Pyrgus communis, is a species of butterfly in the family Hesperiidae. It is known as the frequently seen Pyrginae species in the northern United States by collectors and watchers alike."
      }
    },
    "tropical_checkered_skipper": {
      "name": "Tropical Checkered-Skipper",
      "sci": "Burnsius oileus",
      "family": "Hesperiidae",
      "length": "0.9–1.3 in",
      "features": [
        "Checkerboard pattern similar to Common Checkered-Skipper but generally heavier and more smudged",
        "Underside of antenna club shows two or more pale spots rather than one",
        "Blue-gray body hairs slightly less frosted-looking than on the Common Checkered-Skipper",
        "Strongly associated with the immediate Gulf Coast and far south Louisiana"
      ],
      "habitats": [
        "Disturbed open ground, coastal prairies, gardens, and vacant lots near the coast",
        "Larval host plants are mallows, including Sida and Malvastrum species",
        "Present nearly year-round along the coast, most numerous late summer into fall"
      ],
      "note": "Best separated from the Common Checkered-Skipper by the underside antenna club (two-plus pale spots vs. one) and its more southerly, coastal distribution in Louisiana.",
      "groups": ["skipper"],
      "records": 536,
      "months": [5, 7, 25, 19, 36, 36, 85, 97, 114, 103, 81, 11],
      "taxonId": 1038409,
      "wiki": {
        "title": "Burnsius oileus",
        "url": "https://en.wikipedia.org/wiki/Burnsius_oileus",
        "summary": "Burnsius oileus, the tropical checkered skipper, is a species of skipper. It is found in the United States, south through the West Indies, Mexico and Central America to Costa Rica. It was transferred to genus Burnsius in 2019, and was previously known as Pyrgus oileus."
      }
    },
    "hayhursts_scallopwing": {
      "name": "Hayhurst's Scallopwing",
      "sci": "Staphylus hayhurstii",
      "family": "Hesperiidae",
      "length": "0.8–1 in",
      "features": [
        "Gently wavy, scalloped outer margin on the hindwing, unlike the smooth-edged sootywing",
        "Soft grayish-brown to purplish-brown overall color, without deep black tones",
        "Faint, blurry darker spots and mottling rather than crisp white markings",
        "Low, quick, weaving flight close to the ground"
      ],
      "habitats": [
        "Shady edges, disturbed lots, and gardens with lambsquarters and other goosefoot-family weeds",
        "Larval host plants include Chenopodium and Amaranthus species",
        "Multiple broods from spring through fall, most common in warmer months"
      ],
      "groups": ["skipper"],
      "records": 71,
      "months": [0, 0, 11, 2, 9, 5, 18, 26, 6, 0, 0, 0],
      "taxonId": 127304,
      "bugguide": "11643",
      "wiki": {
        "title": "Staphylus hayhurstii",
        "url": "https://en.wikipedia.org/wiki/Staphylus_hayhurstii",
        "summary": "Staphylus hayhurstii, commonly known as Hayhurst's scallopwing, is a species of butterfly in the family Hesperiidae. It is found in the United States from eastern Nebraska east across the southern Midwest to southern Pennsylvania and south to Florida, the Gulf states and central Texas."
      }
    },
    "common_sootywing": {
      "name": "Common Sootywing",
      "sci": "Pholisora catullus",
      "family": "Hesperiidae",
      "length": "0.9–1.2 in",
      "features": [
        "Smooth (not scalloped) wing margins and deep, clean sooty-black coloring",
        "Crisp row of small bright white spots crossing the forewing tip",
        "Body and wings lack the blue-gray frosted hairs of the checkered-skippers",
        "Perches with wings spread flat, often at ground level on bare soil or short vegetation"
      ],
      "habitats": [
        "Weedy fields, gardens, and disturbed ground with pigweed and lambsquarters",
        "Larval host plants include Amaranthus (pigweed) and Chenopodium species",
        "Multiple broods from spring into fall across Louisiana"
      ],
      "note": "Distinguished from Hayhurst's Scallopwing by smooth (not scalloped) wing edges, deeper black color, and a crisper, brighter row of white forewing spots.",
      "groups": ["skipper"],
      "records": 2,
      "months": [0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0],
      "taxonId": 58479,
      "bugguide": "9569",
      "wiki": {
        "title": "Pholisora catullus",
        "url": "https://en.wikipedia.org/wiki/Pholisora_catullus",
        "summary": "Pholisora catullus, the common sootywing or roadside rambler, is a butterfly of the family Hesperiidae. It is found from the central parts of the United States, south to central Mexico. Strays may colonize up to southern British Columbia, northern Michigan, southern Quebec and southern Maine."
      }
    },
    "brazilian_skipper": {
      "name": "Brazilian Skipper",
      "sci": "Calpodes ethlius",
      "family": "Hesperiidae",
      "length": "1.9–2.4 in",
      "features": [
        "Much larger than any other skipper in this key, with a heavy-bodied, fast flight",
        "Rich reddish-brown upperside with several large, glassy gold-brown translucent spots",
        "Hindwing underside is pale golden-tan with a satiny sheen",
        "Often seen at dusk visiting tubular flowers, including canna and butterfly ginger"
      ],
      "habitats": [
        "Gardens, ditches, and wetland edges planted with canna lilies",
        "Larval host plant is canna (Canna species), where caterpillars roll and shelter inside the leaves",
        "Present from late spring through fall, with several broods in the warm Gulf Coast climate"
      ],
      "groups": ["skipper"],
      "records": 105,
      "months": [0, 1, 0, 13, 8, 10, 22, 30, 12, 8, 3, 3],
      "taxonId": 53866,
      "bugguide": "14060",
      "wiki": {
        "title": "Calpodes ethlius",
        "url": "https://en.wikipedia.org/wiki/Calpodes_ethlius",
        "summary": "Calpodes ethlius, the Brazilian skipper, larger canna leafroller or canna skipper, is a butterfly of the family Hesperiidae. It is found in the United States from southern Florida and southern Texas, south through the West Indies, Mexico, and Central America to Argentina."
      }
    },
    "fiery_skipper": {
      "name": "Fiery Skipper",
      "sci": "Hylephila phyleus",
      "family": "Hesperiidae",
      "length": "1–1.3 in",
      "features": [
        "Bright orange upperside with a sharply jagged, saw-toothed black border",
        "Males show a thin, fairly straight black diagonal stigma on the forewing",
        "Short, stubby, strongly hooked antennae with a checkered black-and-white club underside",
        "Females duller olive-brown above with two neat, evenly spaced rows of small squarish pale spots on the hindwing below"
      ],
      "habitats": [
        "Lawns, pastures, roadsides, and other open grassy areas",
        "Larval host plants are various lawn and pasture grasses, including Bermuda grass",
        "Common from spring through fall, with several broods, occasionally seen year-round in mild winters"
      ],
      "note": "One of a trio of small orange grass skippers alongside Sachem and Whirlabout; check the male stigma shape and the female hindwing spot pattern to separate them.",
      "groups": ["skipper"],
      "records": 1406,
      "months": [11, 21, 71, 76, 119, 198, 229, 183, 200, 317, 96, 24],
      "taxonId": 50340,
      "bugguide": "406",
      "wiki": {
        "title": "Fiery skipper",
        "url": "https://en.wikipedia.org/wiki/Fiery_skipper",
        "summary": "The fiery skipper is a species of butterfly in the family Hesperiidae. Reaching approximately 1 inch (2.5 cm) in length, male fiery skippers are orange or yellow while the females are dark brown. Small brown spots may be observed on both the hindwing and forewing of both sexes although to a varying degree."
      }
    },
    "sachem": {
      "name": "Sachem",
      "sci": "Atalopedes campestris",
      "family": "Hesperiidae",
      "length": "1.1–1.5 in",
      "features": [
        "Males show a large, bold, boomerang-shaped dark stigma bent sharply near the forewing's middle",
        "Both sexes usually show one large, squarish, semi-translucent pale-yellow spot on the underside hindwing",
        "Upperside ground color tawny-orange with irregular dark brown patches, especially in females",
        "Common and often abundant, frequently seen nectaring low in open sunny areas"
      ],
      "habitats": [
        "Lawns, gardens, roadsides, and weedy open fields",
        "Larval host plants are various grasses, including Bermuda and crabgrass",
        "Multiple broods spring through fall; among the latest-flying skippers into early winter in mild years"
      ],
      "note": "Told from Fiery Skipper and Whirlabout by the male's bent, boomerang-shaped stigma and the single large square translucent spot on the female's hindwing underside.",
      "groups": ["skipper"],
      "records": 47,
      "months": [0, 0, 0, 1, 3, 6, 3, 9, 7, 17, 2, 0],
      "taxonId": 52075,
      "bugguide": "9521",
      "wiki": {
        "title": "Atalopedes campestris",
        "url": "https://en.wikipedia.org/wiki/Atalopedes_campestris",
        "summary": "Atalopedes campestris is a small grass skipper butterfly. It has a wingspan of 35–41 mm. Male is orange, edged with brown, and has a large brown-black stigma. Female is darker with lighter markings in the center of the wing."
      }
    },
    "whirlabout": {
      "name": "Whirlabout",
      "sci": "Polites vibex",
      "family": "Hesperiidae",
      "length": "1–1.3 in",
      "features": [
        "Males have a short, straight, compact black stigma, smaller and less bent than a Sachem's",
        "Underside hindwing on both sexes shows a loose, scattered band of rounded dark spots on a mustard-yellow ground",
        "Upperside border tends to be more evenly checkered with dark and orange than in Sachem",
        "Low, rapid, whirling flight near the ground that gives the species its name"
      ],
      "habitats": [
        "Open grassy fields, lawns, and coastal prairies",
        "Larval host plants are various grasses, including Bermuda grass",
        "Multiple overlapping broods from spring through fall, common along the Gulf Coast"
      ],
      "note": "Separated from Sachem by the male's shorter, straighter stigma and from both Sachem and Fiery Skipper by the loose scatter of rounded spots (rather than neat rows or one large square spot) on the hindwing underside.",
      "groups": ["skipper"],
      "records": 204,
      "months": [0, 0, 4, 15, 10, 29, 44, 30, 31, 58, 3, 0],
      "taxonId": 1650171,
      "wiki": {
        "title": "Polites vibex",
        "url": "https://en.wikipedia.org/wiki/Polites_vibex",
        "summary": "Polites vibex, or the whirlabout, is a grass skipper in the family Hesperiidae. The whirlabout gets its name from the landing and take off flight patterns of the adult – a circular or vortex or whirling motion."
      }
    },
    "least_skipper": {
      "name": "Least Skipper",
      "sci": "Ancyloxypha numitor",
      "family": "Hesperiidae",
      "length": "0.7–1 in",
      "features": [
        "Forewing bright orange at the base with a sharply contrasting blackish-brown border and tip",
        "Underside is nearly unmarked pale orange, without strong spotting",
        "Weak, fluttery, low flight that hops just above the grass tops",
        "Holds wings partly open, angled, rather than flat when perched"
      ],
      "habitats": [
        "Wet meadows, ditches, marsh edges, and moist grassy areas",
        "Larval host plants are grasses growing in damp ground, including rice cutgrass",
        "Multiple broods from spring through fall, favoring consistently moist habitat"
      ],
      "groups": ["skipper"],
      "records": 283,
      "months": [0, 0, 8, 17, 13, 34, 96, 71, 27, 23, 24, 2],
      "taxonId": 58481,
      "bugguide": "5522",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ancyloxypha numitor",
        "url": "https://en.wikipedia.org/wiki/Ancyloxypha_numitor",
        "summary": "Ancyloxypha numitor, the least skipper, is a North American butterfly in the family Hesperiidae. They have a weak, Satyrinae-like flight."
      }
    },
    "southern_skipperling": {
      "name": "Southern Skipperling",
      "sci": "Copaeodes minima",
      "family": "Hesperiidae",
      "length": "0.5–0.7 in",
      "features": [
        "One of the smallest butterflies in North America, tinier than the Least Skipper",
        "Nearly uniform plain tawny-orange above and below, with no dark forewing tip",
        "Only the faintest dusky shading along the veins or margins, if any",
        "Quick, low, buzzy flight that keeps it close to short grass"
      ],
      "habitats": [
        "Lawns, roadsides, and open grassy areas, especially where grass is kept short",
        "Larval host plants are fine grasses such as Bermuda grass",
        "Multiple broods spring through fall, active nearly year-round in mild winters"
      ],
      "groups": ["skipper"],
      "records": 174,
      "months": [0, 3, 14, 1, 22, 20, 23, 33, 29, 17, 17, 1],
      "taxonId": 1599889,
      "wiki": {
        "title": "Copaeodes minima",
        "url": "https://en.wikipedia.org/wiki/Copaeodes_minima",
        "summary": "Copaeodes minima, the southern skipperling, is a butterfly of the family Hesperiidae. It is found in the United States from Arkansas east to North Carolina, south through Florida, the Gulf States, Texas, and Mexico to Panama."
      }
    },
    "swarthy_skipper": {
      "name": "Swarthy Skipper",
      "sci": "Nastra lherminier",
      "family": "Hesperiidae",
      "length": "0.8–1.1 in",
      "features": [
        "Plain, unmarked brownish-orange above with essentially no spots or pattern",
        "Underside of the hindwing shows pale veins standing out against a darker background",
        "Antennae short with a small, indistinct club",
        "Subdued, low, direct flight, often perching with wings folded over the back"
      ],
      "habitats": [
        "Grassy fields, roadsides, and open woodland edges with bunchgrasses",
        "Larval host plants are broadleaf grasses, especially little bluestem",
        "Multiple broods from late spring through fall"
      ],
      "groups": ["skipper"],
      "records": 68,
      "months": [0, 0, 3, 13, 5, 24, 12, 12, 9, 4, 0, 0],
      "taxonId": 143664,
      "bugguide": "27931",
      "wiki": {
        "title": "Nastra lherminier",
        "url": "https://en.wikipedia.org/wiki/Nastra_lherminier",
        "summary": "Nastra lherminier, the swarthy skipper, is a species of grass skipper in the butterfly family Hesperiidae. It is found in Central America and North America."
      }
    },
    "clouded_skipper": {
      "name": "Clouded Skipper",
      "sci": "Lerema accius",
      "family": "Hesperiidae",
      "length": "1.1–1.5 in",
      "features": [
        "Dark chocolate-brown to blackish overall, unlike the orange grass skippers",
        "A scatter of small, translucent (glassy) spots crosses the forewing",
        "Fresh individuals show a subtle purplish iridescent sheen in good light",
        "Underside hindwing has a mottled two-toned pattern with a paler basal patch"
      ],
      "habitats": [
        "Shady woodland edges, gardens, and moist grassy clearings",
        "Larval host plants are various grasses, including St. Augustine and other lawn grasses",
        "Common from spring through fall, among the most frequently seen dark skippers in Louisiana yards"
      ],
      "groups": ["skipper"],
      "records": 836,
      "months": [3, 5, 34, 61, 38, 76, 132, 160, 168, 198, 50, 3],
      "taxonId": 142988,
      "bugguide": "5648",
      "wiki": {
        "title": "Lerema accius",
        "url": "https://en.wikipedia.org/wiki/Lerema_accius",
        "summary": "Lerema accius, the clouded skipper, is a butterfly of the family Hesperiidae. It is found in the United States from Georgia west to Texas, south to Florida, and south through Mexico and Central America to Venezuela and Colombia."
      }
    },
    "dun_skipper": {
      "name": "Dun Skipper",
      "sci": "Euphyes vestris",
      "family": "Hesperiidae",
      "length": "1–1.4 in wingspan",
      "features": [
        "Plain sooty dark brown above with almost no markings, especially in males",
        "Females may show a few faint pale spots on the forewing but still look dull overall",
        "Head and body noticeably dark, giving an overall uniform dusky look",
        "Rounded wingtips and a low, fast, darting flight close to vegetation"
      ],
      "habitats": [
        "Larvae feed on sedges, so adults stick close to sedge meadows, wet ditches, and damp woodland edges",
        "Common along streamsides and marsh borders across Louisiana",
        "Flies in overlapping broods from late spring through early fall"
      ],
      "groups": ["skipper"],
      "records": 309,
      "months": [0, 0, 16, 49, 12, 33, 40, 72, 63, 40, 0, 0],
      "taxonId": 58514,
      "bugguide": "3255",
      "wiki": {
        "title": "Euphyes vestris",
        "url": "https://en.wikipedia.org/wiki/Euphyes_vestris",
        "summary": "Euphyes vestris, commonly referred to as the dun skipper, is a butterfly belonging to the Hesperiidae family. It appears as a brown, medium-sized butterfly found across the United States and southern Canada. Euphyes vestris inhabits multiple environments, including open fields, oak woodlands, and riparian wetlands."
      }
    },
    "southern_broken_dash": {
      "name": "Southern Broken-Dash",
      "sci": "Wallengrenia otho",
      "family": "Hesperiidae",
      "length": "1.2–1.6 in wingspan",
      "features": [
        "Medium brown above with a dull golden-brown patch on the forewing",
        "Underside hindwing shows a pale spot band that looks smudged, staggered, and lower in contrast",
        "Wingtips slightly more rounded than its northern counterpart",
        "Overall duller, warmer brown tone below"
      ],
      "habitats": [
        "Caterpillars feed on grasses in damp, weedy fields and woodland edges",
        "Found in open sunny clearings, roadsides, and marsh-adjacent grassy areas across the Gulf Coast",
        "Flies chiefly in a long warm-season flight from spring into fall"
      ],
      "note": "Extremely similar to Northern Broken-Dash; separated mainly by a duller, more staggered, lower-contrast pale band on the hindwing underside and generally more southern/coastal distribution.",
      "groups": ["skipper"],
      "records": 286,
      "months": [0, 0, 1, 23, 42, 81, 27, 38, 104, 29, 0, 0],
      "taxonId": 1363180,
      "wiki": {
        "title": "Wallengrenia otho",
        "url": "https://en.wikipedia.org/wiki/Wallengrenia_otho",
        "summary": "Wallengrenia otho, the southern broken dash or broken dash skipper, is a butterfly of the family Hesperiidae. It was originally described by Smith in 1797. It is found from eastern Texas and the southeastern United States, south through the West Indies and Central America to Argentina."
      }
    },
    "northern_broken_dash": {
      "name": "Northern Broken-Dash",
      "sci": "Wallengrenia egeremet",
      "family": "Hesperiidae",
      "length": "1.2–1.6 in wingspan",
      "features": [
        "Medium brown above, very similar to Southern Broken-Dash",
        "Underside hindwing pale spot band appears crisper, more evenly aligned, and higher contrast",
        "Slightly more angular wingtips",
        "Ground color below often a touch grayer/cooler than its southern relative"
      ],
      "habitats": [
        "Larvae feed on panic grasses and other grasses in moist open woods and field edges",
        "Occurs in sunny glades, power-line cuts, and grassy wetland margins",
        "Single extended brood through the warmer months, with peak numbers in mid-to-late summer"
      ],
      "note": "Best told from Southern Broken-Dash by the crisper, better-aligned, higher-contrast pale band on the hindwing underside; ranges broadly overlap so wing pattern is the safest clue.",
      "groups": ["skipper"],
      "records": 38,
      "months": [0, 0, 0, 0, 3, 12, 0, 1, 11, 11, 0, 0],
      "taxonId": 1363179,
      "wiki": {
        "title": "Wallengrenia egeremet",
        "url": "https://en.wikipedia.org/wiki/Wallengrenia_egeremet",
        "summary": "Wallengrenia egeremet, the northern broken dash , is a butterfly of the family Hesperiidae. It is found in North America from southern Maine and southern Ontario, west across the Great Lakes states to southeastern North Dakota, south to central Florida, the Gulf Coast and south-eastern Texas."
      }
    },
    "ocola_skipper": {
      "name": "Ocola Skipper",
      "sci": "Panoquina ocola",
      "family": "Hesperiidae",
      "length": "1.5–1.8 in wingspan",
      "features": [
        "Long, narrow, distinctly pointed forewings unlike most other grass skippers",
        "Mostly plain unmarked brown above and below, with only faint pale flecks near the forewing tip",
        "Slim, elongated body to match the narrow wings",
        "Rests with wings folded, showing its unusually sleek silhouette"
      ],
      "habitats": [
        "Larvae feed on grasses, including cultivated and wild grasses in wet lowland areas",
        "Favors marsh edges, wet ditches, and damp open fields, often near the coast",
        "Strongly migratory, with numbers building through summer and peaking in fall"
      ],
      "groups": ["skipper"],
      "records": 393,
      "months": [2, 1, 0, 0, 3, 2, 14, 59, 94, 131, 100, 20],
      "taxonId": 147931,
      "bugguide": "3052",
      "wiki": {
        "title": "Panoquina ocola",
        "url": "https://en.wikipedia.org/wiki/Panoquina_ocola",
        "summary": "Panoquina ocola, the ocola skipper or long-winged skipper, is a species of butterfly of the family Hesperiidae. It is found in Paraguay north through tropical America and the West Indies to south Texas, and strays occur north to southeast Arizona, Kansas, Illinois, Michigan, southern Ontario, and New York."
      }
    },
    "broad_winged_skipper": {
      "name": "Broad-Winged Skipper",
      "sci": "Poanes viator",
      "family": "Hesperiidae",
      "length": "1.5–1.9 in wingspan",
      "features": [
        "Largest of the marsh grass skippers in this group, with broad, elongated wings",
        "Underside hindwing shows a bold, contrasting band of pale squarish spots",
        "Upperside tawny-orange with dark brown borders and a dark cell spot",
        "Robust, heavy-bodied build compared to its marsh-dwelling relatives"
      ],
      "habitats": [
        "Caterpillars feed almost exclusively on large wetland grasses like giant cutgrass",
        "Found in freshwater and brackish marshes, tidal wetlands, and roadside ditches near marshes",
        "Flies in a long season from early summer into fall"
      ],
      "groups": ["skipper"],
      "records": 169,
      "months": [1, 2, 8, 37, 13, 16, 20, 23, 18, 31, 13, 0],
      "taxonId": 58511,
      "bugguide": "23670",
      "wiki": {
        "title": "Poanes viator",
        "url": "https://en.wikipedia.org/wiki/Poanes_viator",
        "summary": "Poanes viator, the broad-winged skipper, is a skipper butterfly found in North America."
      }
    },
    "delaware_skipper": {
      "name": "Delaware Skipper",
      "sci": "Anatrytone logan",
      "family": "Hesperiidae",
      "length": "1.2–1.6 in wingspan",
      "features": [
        "Bright, clean golden-orange above on both wings with no dark central markings",
        "Black wing veins stand out sharply against the orange background",
        "Only a thin, hairline dark border along the wing edges",
        "Underside plain orange-yellow, echoing the upperside"
      ],
      "habitats": [
        "Larvae feed on various wetland and prairie grasses",
        "Common in wet meadows, marsh edges, ditches, and moist prairie remnants",
        "Flies primarily in a single brood from late spring through mid-summer"
      ],
      "groups": ["skipper"],
      "records": 52,
      "months": [0, 0, 0, 4, 0, 3, 9, 14, 17, 6, 0, 0],
      "taxonId": 58509,
      "bugguide": "9602",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Anatrytone logan",
        "url": "https://en.wikipedia.org/wiki/Anatrytone_logan",
        "summary": "Anatrytone logan, the Delaware skipper, is a North American butterfly. It is a member of the subfamily Hesperiinae, the grass skippers. This skipper ranges from the southern Canadian Prairies and southern Ontario through the midwestern and eastern United States."
      }
    },
    "byssus_skipper": {
      "name": "Byssus Skipper",
      "sci": "Problema byssus",
      "family": "Hesperiidae",
      "length": "1.5–1.9 in wingspan",
      "features": [
        "Larger and heavier-bodied than Delaware Skipper, with a similar orange ground color",
        "Broader, more obvious dark brown border along the wing margins",
        "Black veins visible against the orange but less starkly contrasting than in Delaware Skipper",
        "Underside hindwing plain orange-yellow with a faint darker border echo"
      ],
      "habitats": [
        "Caterpillars feed on big bluestem and other tall native grasses",
        "Found in wet prairies, grassy marsh edges, and remnant native grasslands",
        "Flies in a single brood, mainly during summer"
      ],
      "groups": ["skipper"],
      "records": 4,
      "months": [0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0],
      "taxonId": 204814,
      "bugguide": "19291",
      "wiki": {
        "title": "Problema byssus",
        "url": "https://en.wikipedia.org/wiki/Problema_byssus",
        "summary": "Problema byssus, the byssus skipper or bunchgrass skipper, is a butterfly of the family Hesperiidae. It is found along the Atlantic coastal plain of North America, from North Carolina south to Florida and the Gulf States and from northern Indiana west to Iowa and south to Missouri and Kansas."
      }
    },
    "eufala_skipper": {
      "name": "Eufala Skipper",
      "sci": "Lerodea eufala",
      "family": "Hesperiidae",
      "length": "1–1.3 in wingspan",
      "features": [
        "Grayish-brown above and below with a somewhat dusty, muted look",
        "Underside hindwing shows a few small, faint, pale spots arranged in a loose curved line",
        "Wings slightly elongated but less extreme than Ocola Skipper",
        "Small overall size and rather nondescript appearance"
      ],
      "habitats": [
        "Larvae feed on grasses, including Bermuda grass and other weedy grasses in disturbed ground",
        "Common in weedy fields, roadsides, vacant lots, and grassy wetland margins away from the immediate coast",
        "Flies over a long warm-season stretch with several broods"
      ],
      "groups": ["skipper"],
      "records": 44,
      "months": [0, 0, 0, 1, 1, 8, 0, 3, 10, 17, 4, 1],
      "taxonId": 59195,
      "bugguide": "28451",
      "wiki": {
        "title": "Lerodea eufala",
        "url": "https://en.wikipedia.org/wiki/Lerodea_eufala",
        "summary": "Lerodea eufala, the Eufala skipper or rice leaffolder, is a species of butterfly in the family Hesperiidae. It is found from the coast of Georgia, south through Florida and west across the southern United States to southern California, south through Mexico and Central America to Patagonia."
      }
    },
    "crossline_skipper": {
      "name": "Crossline Skipper",
      "sci": "Polites origenes",
      "family": "Hesperiidae",
      "length": "1–1.3 in wingspan",
      "features": [
        "Male forewing has a short, thick, distinctly bent black stigma",
        "Orange patch on the forewing is somewhat more limited/contained",
        "Upperside otherwise tawny-orange with dark brown borders",
        "Underside hindwing yellowish-olive, usually with little to no pale spot pattern"
      ],
      "habitats": [
        "Caterpillars feed on grasses in dry to moist open fields and prairie remnants",
        "Occurs in sunny grassy clearings, pine savannas, and roadside meadows",
        "Flies mainly in mid-to-late summer"
      ],
      "note": "Very close to Tawny-Edged Skipper; males are best told by the shorter, thicker, more sharply bent forewing stigma and slightly less extensive orange patch.",
      "groups": ["skipper"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 1650174,
      "wiki": {
        "title": "Polites origenes",
        "url": "https://en.wikipedia.org/wiki/Polites_origenes",
        "summary": "Polites origenes, the crossline skipper, is a butterfly in the family Hesperiidae. It is found in the eastern United States, excepting Florida, southern Ontario, and Quebec."
      }
    },
    "tawny_edged_skipper": {
      "name": "Tawny-Edged Skipper",
      "sci": "Polites themistocles",
      "family": "Hesperiidae",
      "length": "0.9–1.2 in wingspan",
      "features": [
        "Male forewing stigma is longer, straighter, and thinner than Crossline Skipper's",
        "Orange patch along the leading edge of the forewing is more extensive",
        "Smaller-bodied overall than Crossline Skipper",
        "Underside hindwing plain olive-gray with little pattern"
      ],
      "habitats": [
        "Larvae feed on grasses in lawns, pastures, and other open grassy habitats",
        "Found in weedy fields, gardens, and grassy roadsides, tolerant of disturbed areas",
        "Flies in multiple broods from spring through fall"
      ],
      "note": "Distinguished from Crossline Skipper mainly by the male's longer, straighter, thinner stigma and more extensive orange forewing patch; females are best separated by range and habitat context.",
      "groups": ["skipper"],
      "records": 58,
      "months": [0, 0, 4, 11, 2, 6, 11, 8, 3, 12, 1, 0],
      "taxonId": 58506,
      "bugguide": "4970",
      "wiki": {
        "title": "Polites themistocles",
        "url": "https://en.wikipedia.org/wiki/Polites_themistocles",
        "summary": "Polites themistocles, the tawny-edged skipper, is a North American butterfly in the family Hesperiidae."
      }
    },
    "obscure_skipper": {
      "name": "Obscure Skipper",
      "sci": "Panoquina panoquinoides",
      "family": "Hesperiidae",
      "length": "0.8–1 in wingspan",
      "features": [
        "One of the smallest skippers in coastal Louisiana",
        "Dull grayish-brown above and below with very little contrasting pattern",
        "Only faint, small pale spots on the underside hindwing, if visible at all",
        "Compact body relative to its narrow wings"
      ],
      "habitats": [
        "Larvae feed on saltmarsh grasses such as saltgrass",
        "Restricted almost entirely to salt and brackish coastal marsh, rarely straying inland",
        "Flies nearly year-round in the mild coastal climate, with peak activity in warmer months"
      ],
      "groups": ["skipper"],
      "records": 35,
      "months": [0, 0, 0, 0, 0, 0, 0, 2, 5, 23, 4, 1],
      "taxonId": 226902,
      "bugguide": "35302",
      "wiki": {
        "title": "Panoquina panoquinoides",
        "url": "https://en.wikipedia.org/wiki/Panoquina_panoquinoides",
        "summary": "Panoquina panoquinoides, known generally as the obscure skipper or beach skipper, is a species of grass skipper in the butterfly family Hesperiidae. It is found in the Caribbean Sea, North America, and South America."
      }
    },
    "three_spotted_skipper": {
      "name": "Three-Spotted Skipper",
      "sci": "Cymaenes tripunctus",
      "family": "Hesperiidae",
      "length": "0.9–1.2 in wingspan",
      "features": [
        "Small dark brown skipper with three small, distinct pale spots on the forewing",
        "Spots arranged in a short arc near the wingtip, easy to spot at rest",
        "Underside hindwing plain brown with little additional pattern",
        "Compact, rounded wing shape typical of many small skippers"
      ],
      "habitats": [
        "Caterpillars feed on grasses in moist, shaded woodland edges and clearings",
        "Found locally in southern Louisiana in damp woods, thickets, and brushy edges",
        "Flies in a warm-season flight, with sightings most frequent in summer and early fall"
      ],
      "groups": ["skipper"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 218000,
      "bugguide": "6376",
      "wiki": {
        "title": "Cymaenes tripunctus",
        "url": "https://en.wikipedia.org/wiki/Cymaenes_tripunctus",
        "summary": "Cymaenes tripunctus, known generally as the three-spotted skipper or dingy dotted skipper, is a species of grass skipper in the butterfly family Hesperiidae. It is found in the Caribbean Sea, Central America, Florida, and South America."
      }
    },
    "twin_spot_skipper": {
      "name": "Twin-spot Skipper",
      "sci": "Oligoria maculata",
      "family": "Hesperiidae",
      "length": "1.4–1.7 in",
      "features": [
        "Rounded, brownish-black wings with several small transparent spots on the upper forewing",
        "Ventral hindwing overlaid with a pale reddish-brown wash and marked with three white spots arranged in a loose arc",
        "Despite the common name, three spots are visible, not two — the outer two sit closest together",
        "Robust-bodied skipper with a fast, low, darting flight"
      ],
      "habitats": [
        "Coastal prairies, pine savannas, and grassy marsh edges with an open, grassy structure",
        "Caterpillars feed on grasses such as bluestems; adults are strong nectar visitors to thistles, blazing star, and Spanish needles",
        "Flies in two to three broods, roughly April through September along the Gulf Coast"
      ],
      "groups": ["skipper", "rare"],
      "records": 33,
      "months": [0, 0, 0, 6, 7, 2, 0, 13, 7, 0, 0, 0],
      "taxonId": 226361,
      "bugguide": "80644",
      "wiki": {
        "title": "Oligoria maculata",
        "url": "https://en.wikipedia.org/wiki/Oligoria_maculata",
        "summary": "Oligoria maculata, the twin-spot skipper, is a species of butterfly in the family Hesperiidae. It is found in the United States along the coast of North Carolina south through Florida and west along the Gulf Coast to east Texas. Strays can be found as far north as Pennsylvania, Maryland and New Jersey."
      }
    },
    "salt_marsh_skipper": {
      "name": "Salt Marsh Skipper",
      "sci": "Panoquina panoquin",
      "family": "Hesperiidae",
      "length": "1.4–1.5 in",
      "features": [
        "Small skipper with long, narrow wings and a pale grayish-tan to buff overall tone",
        "Upperside shows only faint pale spotting, more evident in females",
        "Ventral hindwing is comparatively plain, washed with light brown and traced by pale yellowish veins",
        "Weak, low, skittering flight that rarely strays far from the marsh surface"
      ],
      "habitats": [
        "Strictly tied to salt marsh dominated by smooth cordgrass (Spartina alterniflora), rarely found elsewhere",
        "Caterpillars feed on cordgrass and other salt-tolerant grasses growing at the marsh edge",
        "Multiple broods keep adults on the wing from spring through fall along the Louisiana coast"
      ],
      "groups": ["skipper", "rare"],
      "records": 73,
      "months": [0, 0, 3, 6, 2, 8, 0, 8, 16, 30, 2, 0],
      "taxonId": 126606,
      "bugguide": "6426",
      "wiki": {
        "title": "Panoquina panoquin",
        "url": "https://en.wikipedia.org/wiki/Panoquina_panoquin",
        "summary": "Panoquina panoquin, the salt marsh skipper, is a butterfly of the family Hesperiidae. It is found along the Atlantic Coast of the United States, from New York south to Florida and the Florida Keys, west along the Gulf Coast to southern Texas."
      }
    },
    "aarons_skipper": {
      "name": "Aaron's Skipper",
      "sci": "Poanes aaroni",
      "family": "Hesperiidae",
      "length": "1.3–1.7 in",
      "features": [
        "Upperside bright orange with wide blackish-brown borders",
        "Ventral hindwing orange-tan with a pale ray or streak running from the wing base toward the outer margin",
        "Smaller-bodied than the similarly marsh-dwelling Palatka Skipper, with which it often flies alongside",
        "Perches low in marsh grass and makes short, quick flights between nectar sources"
      ],
      "habitats": [
        "Brackish and salt marshes along the Louisiana coast, generally in slightly higher, drier marsh than the Salt Marsh Skipper",
        "Caterpillars feed on salt-marsh grasses such as saltmeadow cordgrass and saltgrass",
        "Flies in overlapping broods roughly April through October"
      ],
      "groups": ["skipper", "rare"],
      "records": 12,
      "months": [0, 0, 0, 1, 0, 0, 0, 0, 3, 8, 0, 0],
      "taxonId": 228426,
      "bugguide": "37608",
      "wiki": {
        "title": "Poanes aaroni",
        "url": "https://en.wikipedia.org/wiki/Poanes_aaroni",
        "summary": "Poanes aaroni, the saffron skipper, is a North American butterfly from the skipper family (Hesperiidae) which occurs in salt marshes along the Atlantic coast."
      }
    },
    "yehl_skipper": {
      "name": "Yehl Skipper",
      "sci": "Poanes yehl",
      "family": "Hesperiidae",
      "length": "1.3–1.8 in",
      "features": [
        "Upperside bright orange with broad dark borders; males show a slender black stigma on the forewing",
        "Ventral hindwing marked with a broad, well-defined pale patch rather than isolated spots",
        "Darker and more richly colored than the open-marsh skippers it might be confused with",
        "Favors shaded, sheltered flight paths rather than open, windswept marsh"
      ],
      "habitats": [
        "Wooded swamp edges, wet clearings, and canebrakes rather than open coastal marsh",
        "Caterpillars feed on giant cane (Arundinaria), reflecting its woodland-swamp habits",
        "Two broods, roughly late May into June and again mid-August into November"
      ],
      "groups": ["skipper", "rare"],
      "records": 34,
      "months": [0, 0, 0, 0, 1, 9, 0, 0, 15, 15, 0, 0],
      "taxonId": 202432,
      "bugguide": "39678",
      "wiki": {
        "title": "Poanes yehl",
        "url": "https://en.wikipedia.org/wiki/Poanes_yehl",
        "summary": "Poanes yehl, the Yehl skipper, is a butterfly of the family Hesperiidae. It is found from southeastern Virginia west to southwestern Missouri and south to eastern Texas, the Gulf Coast and northern Florida."
      }
    },
    "dukes_skipper": {
      "name": "Duke's Skipper",
      "sci": "Euphyes dukesi",
      "family": "Hesperiidae",
      "length": "1.3–1.5 in",
      "features": [
        "Deep blackish-brown above with little contrasting pattern",
        "Ventral hindwing shows a subdued band of pale yellowish spots that blends into the dark ground color rather than standing out sharply",
        "Distinctly smaller and darker overall than the similar Palatka Skipper",
        "Flies weakly and low, usually staying tucked within stands of sedge"
      ],
      "habitats": [
        "Shaded sedge-dominated swamps, wooded wetlands, and ditches, generally in more sheltered situations than Palatka Skipper",
        "Caterpillars feed on sedges (Carex species) growing in standing water",
        "Flight period runs roughly June through September along the Gulf Coast, with multiple broods possible in the south"
      ],
      "note": "Easily confused with Palatka Skipper where the two overlap in swamp sedges; Duke's Skipper is smaller and darker overall, with a muted, low-contrast pale hindwing patch rather than Palatka's larger, sharply contrasting one.",
      "groups": ["skipper", "rare"],
      "records": 78,
      "months": [0, 0, 0, 8, 8, 2, 22, 24, 19, 8, 0, 0],
      "taxonId": 205859,
      "bugguide": "3256",
      "wiki": {
        "title": "Euphyes dukesi",
        "url": "https://en.wikipedia.org/wiki/Euphyes_dukesi",
        "summary": "Euphyes dukesi, or Dukes' skipper, is a butterfly of the family Hesperiidae. It lives in the eastern United States and in a small portion of southern Ontario, Canada, in three distinct populations. Preferred habitats are shaded wetlands, with various species of sedge plants it uses as host plants for its larvae."
      }
    },
    "palatka_skipper": {
      "name": "Palatka Skipper",
      "sci": "Euphyes pilatka",
      "family": "Hesperiidae",
      "length": "1.8–2.1 in",
      "features": [
        "One of the largest marsh skippers, with tawny-orange males and browner, more subdued females",
        "Ventral hindwing bears a large, sharply contrasting pale patch that appears almost frosted",
        "Dark veins and borders stand out against the warmer orange ground color",
        "Noticeably bigger-bodied and stronger-flying than Duke's Skipper or Aaron's Skipper"
      ],
      "habitats": [
        "Freshwater and brackish marshes with stands of sawgrass, as well as swamp margins",
        "Caterpillars feed on swamp sawgrass (Cladium jamaicense)",
        "Two broods from late spring through fall, with nearly continuous flight possible in the far southern part of the state"
      ],
      "note": "Compare carefully with Duke's Skipper in shared swamp habitat; Palatka Skipper runs noticeably larger with a bolder, more contrasting pale ventral hindwing patch, while Duke's Skipper is smaller, darker, and more subdued.",
      "groups": ["skipper", "rare"],
      "records": 23,
      "months": [0, 0, 3, 10, 3, 0, 2, 0, 3, 2, 0, 0],
      "taxonId": 219784,
      "bugguide": "39525",
      "wiki": {
        "title": "Euphyes pilatka",
        "url": "https://en.wikipedia.org/wiki/Euphyes_pilatka",
        "summary": "Euphyes pilatka, the Palatka skipper or saw-grass skipper, is a butterfly of the family Hesperiidae. It is found in the United States from southeastern Virginia south to peninsular Florida and the Florida Keys, then west along the Gulf Coast to southern Mississippi."
      }
    }
  },
  "key": {
    "root": {
      "q": "Is the butterfly a swallowtail (with hindwing tails) or a longwing/fritillary, or is it one of the remaining groups covered further in this key?",
      "tip": "This narrows the search to swallowtail (with hindwing tails) or a longwing/fritillary before moving on to the remaining groups.",
      "choices": [
        {"text": "A swallowtail (with hindwing tails) or a longwing/fritillary", "next": "bt1_root", "photo": "eastern_tiger_swallowtail"},
        {"text": "One of the remaining groups covered further in this key", "next": "conn_1", "photo": "black_swallowtail"}
      ]
    },
    "bt1_root": {
      "q": "Look at the wings overall — long spatula-like tails and a triangular wing shape, or no tails and elongated/rounded wings?",
      "tip": "Swallowtails almost always show a slender tail streamer trailing off the hindwing. The longwings and fritillaries never have tails and tend to have longer, narrower wings for their body size (except the fritillary, which is more rounded).",
      "choices": [
        {"text": "Hindwing has an obvious tail (or paired tails); wings broadly triangular", "next": "bt1_sw1", "photo": "eastern_tiger_swallowtail"},
        {"text": "No tails on hindwing; wings elongated and narrow, or rounded with a checkered pattern", "next": "bt1_lw1", "photo": "gulf_fritillary"}
      ]
    },
    "bt1_sw1": {
      "q": "Is the wing pale (whitish or pale green) with bold black stripes running across it, and a very long tail?",
      "tip": "This one stands out immediately — it looks almost like a pale kite with black racing stripes and a tail longer than any other swallowtail in the state.",
      "choices": [
        {"text": "Pale whitish-green wings with bold black bands and a very long, narrow black tail", "species": "zebra_swallowtail", "photo": "zebra_swallowtail"},
        {"text": "Wing ground color is yellow or black/dark, not pale striped", "next": "bt1_sw2", "photo": "black_swallowtail"}
      ]
    },
    "bt1_sw2": {
      "q": "Is the wing ground color mostly yellow, or mostly black/dark?",
      "tip": "Step back and judge the dominant color of the open wing at a glance — bright yellow, or blackish overall (even if it shows some blue, green, or orange highlights).",
      "choices": [
        {"text": "Ground color mostly bright yellow with bold black markings", "next": "bt1_sw3", "photo": "giant_swallowtail"},
        {"text": "Ground color mostly black or very dark, sometimes with blue-green sheen or orange spots", "next": "bt1_sw4", "photo": "pipevine_swallowtail"}
      ]
    },
    "bt1_sw3": {
      "q": "Is the black pattern a diagonal yellow band crossing both wings like an X, or a series of parallel vertical tiger stripes?",
      "tip": "Our largest swallowtail carries a wide diagonal yellow 'spoke' pattern rather than stripes, plus a bright yellow body — quite different from the evenly striped tiger pattern.",
      "choices": [
        {"text": "Large diagonal yellow band forms a cross/X across dark wings, yellow spots along the margins, yellow body, very large size", "species": "giant_swallowtail", "photo": "giant_swallowtail"},
        {"text": "Even, parallel black tiger stripes run across a yellow wing (or, in dark females, the stripes show only as faint shadow markings on black); black body", "species": "eastern_tiger_swallowtail", "photo": "eastern_tiger_swallowtail"}
      ]
    },
    "bt1_sw4": {
      "q": "On the underside of the hindwing, is there one broad, pale yellow or cream stripe running straight through the middle?",
      "tip": "Turn the butterfly so you can see the underside of the hindwing — this species (a swamp and bay-tree specialist) shows a wide pale stripe that the other dark swallowtails lack.",
      "choices": [
        {"text": "Broad pale yellow-cream stripe running through the center of the hindwing underside; large, found near swamps and bay trees", "species": "palamedes_swallowtail", "photo": "palamedes_swallowtail"},
        {"text": "No broad pale central stripe on hindwing underside", "next": "bt1_sw5", "photo": "black_swallowtail"}
      ]
    },
    "bt1_sw5": {
      "q": "On the upperside of the hindwing, is there a double row of yellow spots along the margin, with an orange-and-blue bullseye spot near the tail?",
      "tip": "Look for two neat parallel rows of yellow dots tracing the hindwing edge, plus a distinct orange spot with a black center right by the tail — a bullseye, not just a smear of orange.",
      "choices": [
        {"text": "Two clean rows of yellow spots along the hindwing margin and a sharp orange bullseye spot (black-centered) near the tail", "species": "black_swallowtail", "photo": "black_swallowtail"},
        {"text": "Hindwing upperside is washed with iridescent blue or blue-green rather than neat yellow spot rows", "next": "bt1_sw6", "photo": "pipevine_swallowtail"}
      ]
    },
    "bt1_sw6": {
      "q": "On the underside of the hindwing, is there a single row of large, round orange spots set in an iridescent blue field, or two rows of smaller orange spots with pale blue-green marginal spots and pale spots along the body?",
      "tip": "Flip the wing over. One species shows one bold row of big orange circles glowing against blue-green scaling and has a plain dark body; the other shows two rows of orange spots plus a row of pale blue-green crescents at the edge, and pale spots running down the sides of the body.",
      "choices": [
        {"text": "Single row of large round orange spots in an iridescent blue-green field on the hindwing underside; body plain dark, no pale side spots", "species": "pipevine_swallowtail", "photo": "pipevine_swallowtail"},
        {"text": "Two rows of orange spots plus pale blue-green marginal spots on the hindwing underside; pale spots visible along the sides of the body", "species": "spicebush_swallowtail", "photo": "spicebush_swallowtail"}
      ]
    },
    "bt1_lw1": {
      "q": "Are the wings black with narrow, longitudinal yellow or cream stripes, and is the flight slow and floppy?",
      "tip": "This species looks unlike any other Louisiana butterfly — narrow black wings striped lengthwise with pale yellow, flying with a lazy, unhurried wingbeat low over vine tangles.",
      "choices": [
        {"text": "Long narrow black wings with narrow yellow or cream longitudinal stripes; slow, floppy flight", "species": "zebra_longwing", "photo": "zebra_longwing"},
        {"text": "Wings orange or mottled, not black with yellow stripes", "next": "bt1_lw2", "photo": "gulf_fritillary"}
      ]
    },
    "bt1_lw2": {
      "q": "Does the underside of the hindwing show large, brilliant, mirror-like silver spots?",
      "tip": "Turn the butterfly over (or watch it fold its wings at rest) — one species flashes unmistakable elongated silver-white patches on the underside that catch the light like metal.",
      "choices": [
        {"text": "Bright orange above with bold black spots and streaks; underside hindwing covered in large elongated silver-white spots", "species": "gulf_fritillary", "photo": "gulf_fritillary"},
        {"text": "No metallic silver spots on the underside", "next": "bt1_lw3", "photo": "variegated_fritillary"}
      ]
    },
    "bt1_lw3": {
      "q": "Is the wing a bold, mostly unmarked solid orange, or a mottled checkerboard of orange, brown, and tan patches?",
      "tip": "One is strikingly clean and bright orange with only thin dark wing borders; the other looks patchy and mottled all over, more like dead-leaf camouflage than a solid color.",
      "choices": [
        {"text": "Long narrow wings in bold, nearly unmarked bright orange with thin dark margins and wingtips", "species": "julia_heliconian", "photo": "julia_heliconian"},
        {"text": "Wings mottled in a checkered patchwork of orange, brown, and tan, with no silver spots below", "species": "variegated_fritillary", "photo": "variegated_fritillary"}
      ]
    },
    "bt2_root": {
      "q": "Is the butterfly predominantly white or pale, or is it yellow/orange?",
      "tip": "Start with the overall wing color you see in flight or at rest — whites and pale species go one way, yellows and oranges go the other.",
      "choices": [
        {"text": "Wings are white or very pale (may have black or gray markings)", "next": "bt2_white1", "photo": "cabbage_white"},
        {"text": "Wings are yellow, orange, or a warm gold tone", "next": "bt2_yellow1", "photo": "cloudless_sulphur"}
      ]
    },
    "bt2_white1": {
      "q": "Does the wingtip have a distinct pattern — a solid black patch, an orange patch, or scattered black checkering?",
      "tip": "Look closely at the forewing tip (apex) with the wings spread or in flight; the tip pattern is the fastest way to sort the whites.",
      "choices": [
        {"text": "Forewing tip has a bright orange-red patch", "species": "falcate_orangetip", "photo": "falcate_orangetip"},
        {"text": "Forewing tip is black, gray, or checkered rather than orange", "next": "bt2_white2", "photo": "checkered_white"}
      ]
    },
    "bt2_white2": {
      "q": "Are the wings mostly plain white with only small, isolated black marks, or are they broken up by extensive black checkered patterning?",
      "tip": "Check the upper surface of both wings — a heavily checkered look versus a cleaner white field with just a spot or two is the key difference.",
      "choices": [
        {"text": "Mostly clean white with only one or two small black spots on the forewing", "next": "bt2_white3", "photo": "cabbage_white"},
        {"text": "Extensively marked with bold black checkerboard squares across both wings", "species": "checkered_white", "photo": "checkered_white"}
      ]
    },
    "bt2_white3": {
      "q": "Does the forewing show a single black dot (male) or two black dots (female), with no yellow tint on the underside?",
      "tip": "This species is extremely common in gardens and gets confused with its checkered relative, but its markings are minimal — just one or two neat black dots.",
      "choices": [
        {"text": "White with one or two small black dots on the forewing and plain pale underside", "species": "cabbage_white", "photo": "cabbage_white"},
        {"text": "White with a single black bar near the leading edge and a faint greenish-yellow tint below", "species": "great_southern_white", "photo": "great_southern_white"}
      ]
    },
    "bt2_yellow1": {
      "q": "Is the butterfly clearly a large, unmarked lemon-yellow or deep orange butterfly with little to no black border, or does it show a more patterned, smaller wing?",
      "tip": "Size and boldness of color separate the big cloudless-type sulphurs from the smaller, more delicately marked yellows and oranges.",
      "choices": [
        {"text": "Large (2.5+ in), strong yellow or orange with little black bordering", "next": "bt2_yellow2", "photo": "cloudless_sulphur"},
        {"text": "Smaller or more heavily patterned with black borders, bands, or dark markings", "next": "bt2_yellow3", "photo": "little_yellow"}
      ]
    },
    "bt2_yellow2": {
      "q": "Does the underside hindwing show a wide magenta-pink border along the outer edge, or is the border plain yellow?",
      "tip": "Look at the outer margin of the hindwing underside in good light — a rosy-pink band is diagnostic and easy to see even at rest.",
      "choices": [
        {"text": "Underside hindwing has a broad pink to magenta border along the outer edge", "species": "orange_barred_sulphur", "photo": "orange_barred_sulphur"},
        {"text": "Underside hindwing is plain pale yellow to greenish-yellow with no pink border, often with a single small pink-rimmed silver spot", "species": "cloudless_sulphur", "photo": "cloudless_sulphur"}
      ]
    },
    "bt2_yellow3": {
      "q": "Does the butterfly have a pointed, hooked forewing tip with a dark diagonal slash, or a more rounded wingtip?",
      "tip": "Check the shape of the forewing outline — a distinctly angled, almost beak-like tip with a dark diagonal mark points to one species with an unusual silhouette.",
      "choices": [
        {"text": "Forewing tip is angled and hook-shaped with a dark diagonal bar, wing color pale yellow to white in females", "species": "southern_dogface", "photo": "southern_dogface"},
        {"text": "Forewing tip is evenly rounded, without a hooked point", "next": "bt2_yellow4", "photo": "sleepy_orange"}
      ]
    },
    "bt2_yellow4": {
      "q": "Is the butterfly quite small (under 1.5 in wingspan) with weak, fluttery flight low to the ground, or medium-large (over 1.5 in)?",
      "tip": "Size is a good first cut here — the smallest sulphurs stay close to bare, sandy or weedy ground and look almost moth-like in flight.",
      "choices": [
        {"text": "Very small, under about 1.5 in wingspan", "next": "bt2_yellow5", "photo": "dainty_sulphur"},
        {"text": "Medium to large, over about 1.5 in wingspan", "next": "bt2_yellow6", "photo": "sleepy_orange"}
      ]
    },
    "bt2_yellow5": {
      "q": "Is the wing pattern a patchwork of yellow, black, and white blocks, or solid pale yellow with a thin black border?",
      "tip": "This is the smallest sulphur in the region — look for a distinctive blocky, multicolored patchwork rather than a single solid color.",
      "choices": [
        {"text": "Patchwork of yellow, orange-black, and white blocks on a tiny wing", "species": "dainty_sulphur", "photo": "dainty_sulphur"},
        {"text": "Solid pale lemon-yellow with a narrow, even black border and no patchwork pattern", "species": "little_yellow", "photo": "little_yellow"}
      ]
    },
    "bt2_yellow6": {
      "q": "Is the wing color a bright, warm orange with a rosy underside spot, or a cooler lemon-to-white yellow?",
      "tip": "Overall color temperature helps here — a distinctly orange cast versus a cooler pale yellow separates this pair before getting into finer underside marks.",
      "choices": [
        {"text": "Bright orange above with a dark forewing border and rosy-brown underside spotting", "species": "sleepy_orange", "photo": "sleepy_orange"},
        {"text": "Pale lemon-yellow to white, cooler toned, without an orange cast", "next": "bt2_yellow7", "photo": "clouded_sulphur"}
      ]
    },
    "bt2_yellow7": {
      "q": "On the underside hindwing, is there a single small silver-white spot rimmed in pink/brown, and does the black wing border look solid, or is the border broken into distinct dark spots along the veins?",
      "tip": "This classic look-alike pair is best told apart by the underside hindwing spot shape and the crispness of the black wing border — and note the female of one form can be white instead of yellow.",
      "choices": [
        {"text": "Underside hindwing spot is a single round silver dot with a thin pink-brown rim; upperside black border is solid and even", "species": "clouded_sulphur", "photo": "clouded_sulphur"},
        {"text": "Underside hindwing spot is a double silver spot (figure-eight shape) often with a rosy rim; upperside black border can look slightly broken along the veins, and orange wash is often present above", "species": "orange_sulphur", "photo": "orange_sulphur"}
      ]
    },
    "bt3_root": {
      "q": "Does the butterfly perch with wings held flat open, showing fine dark checkering on bright orange, or does it perch with wings closed showing patterned undersides (often with thin hairlike tails)?",
      "tip": "Most of these little butterflies are hairstreaks that almost always rest with their wings folded shut over their backs; the one exception here is a tiny orange butterfly that suns itself with its wings spread flat like a skipper.",
      "choices": [
        {"text": "Wings held flat open at rest, bright orange with fine dark checkered lines, very small (under 1 in)", "species": "little_metalmark", "photo": "little_metalmark"},
        {"text": "Wings held closed at rest, showing patterned undersides; often has thin hairlike tails", "next": "bt3_no_tails_or_tails", "photo": "gray_hairstreak"}
      ]
    },
    "bt3_no_tails_or_tails": {
      "q": "Does the butterfly lack slender hairlike tails on the hindwing, or does it have one or more threadlike tails?",
      "tip": "A handful of these small butterflies never grow the fine thread-like hindwing tails typical of true hairstreaks — check the trailing edge of the hindwing closely, since worn individuals can lose their tails.",
      "choices": [
        {"text": "No hairlike tails on the hindwing", "next": "bt3_tailless_group", "photo": "harvester"},
        {"text": "One or more slender hairlike tails present on the hindwing", "next": "bt3_tailed_group", "photo": "great_purple_hairstreak"}
      ]
    },
    "bt3_tailless_group": {
      "q": "Are the wings mottled orange-and-brown like dead leaves with no defined banding, or is there a clean orange-and-gray/copper pattern with distinct spotting?",
      "tip": "The mottled, leaf-like species is unique among Louisiana butterflies for its carnivorous caterpillars; the other tailless species shows a much cleaner, more orderly wing pattern.",
      "choices": [
        {"text": "Wings mottled orange-and-brown in an irregular, leaf-litter-like pattern; caterpillars are predators, not plant feeders", "species": "harvester", "photo": "harvester"},
        {"text": "Clean pattern of copper-orange uppersides or gray underside with orderly dark spotting and an orange-and-black tail-like eyespot", "next": "bt3_copper_or_gray", "photo": "american_copper"}
      ]
    },
    "bt3_copper_or_gray": {
      "q": "Are the upperwings bright coppery-orange with black spots, or are the wings overall gray with a row of colorful spots near the wing margin?",
      "tip": "One species flashes fiery copper-orange on top with black speckling; the other is a soft slate-gray hairstreak-like butterfly with a bold orange-and-blue spot near a short tail stub.",
      "choices": [
        {"text": "Upperside bright coppery-orange with black spots and a gray-brown hindwing border", "species": "american_copper", "photo": "american_copper"},
        {"text": "Overall gray above and below, with a bold orange-and-black eyespot and thin white-edged bands near a short tail", "species": "gray_hairstreak", "photo": "gray_hairstreak"}
      ]
    },
    "bt3_tailed_group": {
      "q": "Are the underwings washed in iridescent blue-green with red-orange spots near the body, or are they patterned in browns, grays, or greens without that blue-green wash?",
      "tip": "One large, showy hairstreak has a deep iridescent blue-green underside with vivid red-orange patches at the base of the wing and long, twisted tails; all the others lack that blue-green sheen.",
      "choices": [
        {"text": "Underside washed with iridescent blue-green, red-orange spots near the wing base, long twisted tails", "species": "great_purple_hairstreak", "photo": "great_purple_hairstreak"},
        {"text": "Underside brown, gray, or green without an iridescent blue-green wash", "next": "bt3_green_or_other", "photo": "juniper_hairstreak"}
      ]
    },
    "bt3_green_or_other": {
      "q": "Is the underside bright yellow-green with a whitish banding pattern, or is it brown/gray-brown instead of green?",
      "tip": "Only one of these hairstreaks shows true green underwings, and it stays close to its host plant, eastern red cedar, year-round since it overwinters as an adult.",
      "choices": [
        {"text": "Underside bright yellow-green with a broken white band; often found around red cedar or juniper", "species": "juniper_hairstreak", "photo": "juniper_hairstreak"},
        {"text": "Underside brown or gray-brown, lacking a green wash", "next": "bt3_brown_group", "photo": "white_m_hairstreak"}
      ]
    },
    "bt3_brown_group": {
      "q": "Is there a bold white 'M'- or 'W'-shaped white line crossing the hindwing near the tails, or is the white banding thinner and less distinctly M-shaped?",
      "tip": "Look right where the tails meet the body — one species has a crisp white W-shaped mark outlined in black at that spot, plus a bright blue patch, which none of the others show.",
      "choices": [
        {"text": "Bold black-edged white 'M'/'W' mark at the base of the tails, with a blue patch above it", "species": "white_m_hairstreak", "photo": "white_m_hairstreak"},
        {"text": "White banding present but not forming a sharp M/W mark at the tail base", "next": "bt3_early_or_band", "photo": "henrys_elfin"}
      ]
    },
    "bt3_early_or_band": {
      "q": "Does the butterfly fly only in very early spring and associate with redbud or holly, or does it fly later in the season and lack that early-spring redbud/holly association?",
      "tip": "This one is on the wing weeks before the others, often around redbud blossoms or American holly, and has a somewhat frosted, olive-brown underside without a bold orange-spot row.",
      "choices": [
        {"text": "Flies February–April, associated with redbud or holly, frosted olive-brown underside", "species": "henrys_elfin", "photo": "henrys_elfin"},
        {"text": "Flies in the warmer months, not tied to redbud/holly in early spring", "next": "bt3_redband_or_striped", "photo": "red_banded_hairstreak"}
      ]
    },
    "bt3_redband_or_striped": {
      "q": "Is there a bold reddish-orange band cutting across an otherwise brown-and-gray underside, or are the underwings crossed by narrow parallel white-and-black striping instead?",
      "tip": "One hairstreak has an unmistakable postmedian band of bright reddish-orange, almost like a stripe of dried blood, across the hindwing; the remaining species instead show fine, evenly spaced pinstripe-like banding.",
      "choices": [
        {"text": "Bold reddish-orange band across the underside, iridescent blue-green scaling near the tail", "species": "red_banded_hairstreak", "photo": "red_banded_hairstreak"},
        {"text": "Fine, narrow parallel white-and-black striping across gray-brown underwings", "next": "bt3_coral_or_banded", "photo": "coral_hairstreak"}
      ]
    },
    "bt3_coral_or_banded": {
      "q": "Does the hindwing have a row of blue spots but no orange band, and lacks tails or has only a stub, or is there a full thin tail with a nearby orange-capped blue eyespot and one clear dark postmedian band?",
      "tip": "Both remaining hairstreaks are gray with fine striping and use plants like wild cherry and hickory, but one has an arc of blue spots along the outer hindwing margin without a strong orange band, while the other shows a single crisp dark band and a normal thread-like tail with an orange-topped blue spot beside it.",
      "choices": [
        {"text": "Row of blue spots along the outer hindwing margin, little to no orange, very short or absent tail; larvae feed on wild cherry and plum", "species": "coral_hairstreak", "photo": "coral_hairstreak"},
        {"text": "Single sharp dark postmedian band, thin tail with an orange-capped blue eyespot beside it; larvae feed on hickory and oak", "species": "banded_hairstreak", "photo": "banded_hairstreak"}
      ]
    },
    "bt4_root": {
      "q": "Is this a tiny butterfly under about 1.2 inches across, pale blue or gray, with a wingspan not much bigger than a thumbnail?",
      "tip": "Louisiana's small blues (family Lycaenidae) are easy to separate from everything else in this guide just by size and color — they're barely bigger than your fingernail and fly with a fluttery, low, erratic pattern close to the ground. Anything larger, or with bold orange, black-and-white, or blue-black wings, belongs to the larger butterflies in this guide.",
      "choices": [
        {"text": "Tiny (under 1.2 in), pale blue or gray, fluttery low flight", "next": "bt4_blues_group", "photo": "eastern_tailed_blue"},
        {"text": "Larger butterfly with bold color or pattern", "next": "bt4_large_group", "photo": "monarch"}
      ]
    },
    "bt4_blues_group": {
      "q": "Does the hindwing have a thin, hair-like tail near a dark spot on its trailing edge?",
      "tip": "Two of Louisiana's small blues — Eastern Tailed-Blue and Ceraunus Blue — grow a delicate thread-like tail off each hindwing, best seen when the wings are folded up over the back. The other small blues never have this tail, giving you a quick first split before you need to look at any finer spotting details.",
      "choices": [
        {"text": "Thin hair-like tail present on hindwing", "next": "bt4_tailed_blues", "photo": "eastern_tailed_blue"},
        {"text": "No tail on hindwing", "next": "bt4_tailless_blues", "photo": "reakirts_blue"}
      ]
    },
    "bt4_tailed_blues": {
      "q": "Near the base of that hindwing tail, is there a single large black eyespot, or instead a smaller orange-capped spot?",
      "tip": "Both tailed blues show some kind of dark marking next to the tail on the underside of the hindwing, but the Ceraunus Blue's spot is a bold solid black eyespot, while the Eastern Tailed-Blue's spot is smaller and topped with an orange crescent. Eastern Tailed-Blue is by far the more widespread of the two across Louisiana, while Ceraunus Blue leans toward the southern coastal parishes.",
      "choices": [
        {"text": "Smaller spot capped with orange near the tail", "species": "eastern_tailed_blue", "photo": "eastern_tailed_blue"},
        {"text": "One bold, solid black eyespot near the tail, no orange cap", "species": "ceraunus_blue", "photo": "ceraunus_blue"}
      ]
    },
    "bt4_tailless_blues": {
      "q": "On the underside of the hindwing, are there two prominent black spots ringed in white, standing out much more boldly than the faint gray speckling typical of other small blues?",
      "tip": "Reakirt's Blue carries a pair of bold, white-ringed black spots near the hindwing margin that jump out even in a quick look, unlike the faint, evenly scattered gray-brown flecking on the azures. Reakirt's Blue also tends to show up later in the growing season and strays northward from the Gulf Coast in some years.",
      "choices": [
        {"text": "Two bold white-ringed black spots on hindwing underside", "species": "reakirts_blue", "photo": "reakirts_blue"},
        {"text": "Only faint, evenly scattered gray speckling below, no bold ringed spots", "next": "bt4_azure_pair", "photo": "spring_azure"}
      ]
    },
    "bt4_azure_pair": {
      "q": "Is it very early spring — before Louisiana's deciduous trees have fully leafed out — or is it already late spring through summer?",
      "tip": "Spring Azure and Summer Azure look almost identical — pale powder-blue above and faintly speckled pale gray below — and the most reliable way to tell them apart in the field is timing rather than markings. Spring Azure flies in a single brief burst in very early spring, often visiting redbud and other early bloomers before its wings look worn, then disappears; Summer Azure takes over from mid-spring onward and keeps flying in broods clear into fall.",
      "choices": [
        {"text": "Very early spring flight, often around redbud and other first blooms", "species": "spring_azure", "photo": "spring_azure"},
        {"text": "Mid-spring through fall flight, after the earliest blooms have passed", "species": "summer_azure", "photo": "summer_azure"}
      ]
    },
    "bt4_large_group": {
      "q": "Do the palps below the head project forward into a long, narrow, beak- or snout-like point far beyond the face?",
      "tip": "The American Snout is unmistakable once you notice this — no other Louisiana butterfly has palps stretched into a long projecting snout, which makes the head look almost like it belongs to a different insect. At rest with wings closed, the snout plus the ragged, hooked forewing tip make the whole butterfly resemble a dead leaf with a stem attached.",
      "choices": [
        {"text": "Long snout-like projection from the face", "species": "american_snout", "photo": "american_snout"},
        {"text": "Normal short palps, no snout projection", "next": "bt4_large_group2", "photo": "monarch"}
      ]
    },
    "bt4_large_group2": {
      "q": "Is the wing pattern dominated by bold black veins running across a bright orange background, or by an evenly orange-brown wing with small white spots and no strong black venation?",
      "tip": "Monarch and Queen are Louisiana's milkweed butterflies, both bright orange and both toxic to predators from the milkweed they ate as caterpillars, but they otherwise look quite different from the darker-winged admirals and emperors covered next. If the butterfly instead shows blue-black wings, a hooked leaf-like shape, or brown-and-orange mottling with eyespots, skip ahead to that group.",
      "choices": [
        {"text": "Bright orange with bold black wing veins, or orange-brown with white spots and no bold veins — a milkweed butterfly", "next": "bt4_milkweed_pair", "photo": "monarch"},
        {"text": "Blue-black, mottled brown-orange with eyespots, or leaf-like — not a milkweed butterfly", "next": "bt4_admiral_emperor_group", "photo": "red_spotted_purple"}
      ]
    },
    "bt4_milkweed_pair": {
      "q": "Do bold black lines trace every wing vein against the orange background, standing out sharply, or is the orange-brown wing more uniformly colored with the veins barely darker than the background?",
      "tip": "Monarch has crisp black lines tracing each wing vein like a stained-glass window, giving it a more sharply patterned look overall. Queen shows the same basic orange-black-white color scheme but with much less contrast — the veins barely stand out from the warm orange-brown background, and the hindwing often shows extra small white spots scattered across the middle of the wing, not just along the margin. In Louisiana, Monarch numbers swell dramatically each fall as migrants pass through the state headed for Mexico.",
      "choices": [
        {"text": "Bold black lines sharply tracing every vein on bright orange", "species": "monarch", "photo": "monarch"},
        {"text": "Veins barely darker than the warm orange-brown background; extra white spots scattered on hindwing", "species": "queen", "photo": "queen"}
      ]
    },
    "bt4_admiral_emperor_group": {
      "q": "Does the closed wing look like a dead, curled leaf — brown and mottled below, with a hooked, pointed forewing tip and a short tail-like point on the hindwing?",
      "tip": "Goatweed Leafwing is a master of camouflage: perched with wings closed it disappears against dead leaves, and the angular, hooked wingtip is unlike the smoothly rounded wings of the admirals and emperors it flies alongside. Males show bright orange upperwings in flight, but the leaf disguise gives them away at rest.",
      "choices": [
        {"text": "Leaf-shaped outline with hooked forewing tip; dead-leaf brown below", "species": "goatweed_leafwing", "photo": "goatweed_leafwing"},
        {"text": "Wings rounded, not leaf-shaped or hooked", "next": "bt4_color_split", "photo": "red_spotted_purple"}
      ]
    },
    "bt4_color_split": {
      "q": "Are the wings mostly blue-black with no orange or tawny color at all, showing an iridescent blue sheen on the hindwing instead?",
      "tip": "Red-spotted Purple is the only butterfly in this group with no orange ground color whatsoever — its wings are a deep, glossy blue-black with an iridescent blue wash across the hindwing and only a scattering of small orange spots near the wingtip beneath. This blue-black coloring lets it mimic the toxic Pipevine Swallowtail, unlike Louisiana's Viceroy, which instead mimics the orange Monarch and Queen.",
      "choices": [
        {"text": "Wings blue-black overall with iridescent blue sheen, no orange ground color", "species": "red_spotted_purple", "photo": "red_spotted_purple"},
        {"text": "Wings show orange or tawny-brown as the main color", "next": "bt4_orange_group", "photo": "viceroy"}
      ]
    },
    "bt4_orange_group": {
      "q": "Is the wing a fairly uniform bright orange crossed by a bold black horizontal line running straight across the hindwing, or is it mottled brown and orange with pale spots and eyespots instead?",
      "tip": "Viceroy looks like a smaller Monarch at first glance, but the single black line slicing straight across the hindwing veins — absent on both Monarch and Queen — confirms it immediately. The hackberry-feeding emperors, by contrast, never show that clean crossing line; their wings are more mottled gray-brown and tawny with pale blotches and one or more eyespots.",
      "choices": [
        {"text": "Bright orange with a bold black line straight across the hindwing", "species": "viceroy", "photo": "viceroy"},
        {"text": "Mottled gray-brown and tawny, with pale spots and eyespots, no crossing line", "next": "bt4_emperor_pair", "photo": "hackberry_emperor"}
      ]
    },
    "bt4_emperor_pair": {
      "q": "Is there a large black eyespot with a blue center near the forewing tip, plus a row of smaller blue-centered eyespots along the hindwing margin?",
      "tip": "Hackberry Emperor wears a conspicuous blue-pupiled eyespot near the forewing tip and a neat row of matching small eyespots along the hindwing edge, while Tawny Emperor lacks any forewing eyespot at all and shows a plainer, warmer tawny-orange wing with only faint, pupil-less hindwing spots. Both feed exclusively on hackberry trees as caterpillars and often perch head-down on the trunk.",
      "choices": [
        {"text": "Blue-pupiled forewing eyespot plus a row of blue-centered hindwing eyespots", "species": "hackberry_emperor", "photo": "hackberry_emperor"},
        {"text": "No forewing eyespot; plainer tawny-orange wing with only faint hindwing spots", "species": "tawny_emperor", "photo": "tawny_emperor"}
      ]
    },
    "bt5_root": {
      "q": "Does the butterfly have a strikingly unusual pattern — either solid black wings with pale yellow-green patches, or pale cream/tan wings with dark eyespots and wavy dark lines — rather than the typical orange, brown, or black-and-orange pattern of most Louisiana brushfoots?",
      "tip": "Malachite and white peacock are unmistakable tropical species found mainly in south Louisiana; their color schemes are unlike any other butterfly in this guide, so if the pattern looks exotic, start here.",
      "choices": [
        {"text": "Yes — bold black-and-pale-green, or cream-and-eyespot pattern", "next": "bt5_tropical", "photo": "malachite"},
        {"text": "No — typical orange, brown, or orange-and-black pattern", "next": "bt5_common", "photo": "american_lady"}
      ]
    },
    "bt5_tropical": {
      "q": "Are the wings mostly black with large, pale yellow-green (almost turquoise) patches and a row of pale spots along the margins, with long, narrow forewings?",
      "tip": "Malachite is named for the pale green mineral its patches resemble; no other Louisiana butterfly shares this black-and-green combination.",
      "choices": [
        {"text": "Yes — black wings with pale green-yellow patches", "species": "malachite", "photo": "malachite"},
        {"text": "No — pale cream or light tan wings with dark eyespots and thin wavy dark lines", "species": "white_peacock", "photo": "white_peacock"}
      ]
    },
    "bt5_common": {
      "q": "Is the butterfly small (under about 1.5 inches), with a checkered pattern of small orange-and-black or orange-and-brown blocks rather than large solid patches of color?",
      "tip": "Crescents and the silvery checkerspot are noticeably smaller and more finely checkered than the anglewings, ladies, admiral, buckeye, and mourning cloak in the other group.",
      "choices": [
        {"text": "Yes — small, finely checkered orange-and-black wings", "next": "bt5_small", "photo": "pearl_crescent"},
        {"text": "No — larger butterfly with bolder, broader markings", "next": "bt5_large", "photo": "american_lady"}
      ]
    },
    "bt5_small": {
      "q": "Does the butterfly have bold silvery-white, cream, or orange spots arranged in a band or scattered across an otherwise dark brown-and-orange checkered wing, appearing noticeably larger and blockier than the tiny crescents?",
      "tip": "Silvery checkerspot is a bit bigger and bolder-patterned than the true crescents, with a distinctive pale marginal band of squarish spots.",
      "choices": [
        {"text": "Yes — larger checkerspot with bold silvery-cream spot band", "species": "silvery_checkerspot", "photo": "silvery_checkerspot"},
        {"text": "No — smaller, plainer orange-and-black crescent pattern", "next": "bt5_crescent", "photo": "pearl_crescent"}
      ]
    },
    "bt5_crescent": {
      "q": "Does the butterfly have a mostly unmarked, deep orange-brown ventral hindwing (with little to no crescent-shaped pale mark), rather than a patterned hindwing underside with a dark, jagged submarginal band?",
      "tip": "Phaon crescent shows a plainer, more uniformly pale orange-tan underside on the hindwing compared to the more boldly patterned pearl and texan crescents.",
      "choices": [
        {"text": "Yes — plain pale orange-tan hindwing underside, pale patch on forewing", "species": "phaon_crescent", "photo": "phaon_crescent"},
        {"text": "No — hindwing underside more patterned with darker marks or bands", "next": "bt5_crescent2", "photo": "pearl_crescent"}
      ]
    },
    "bt5_crescent2": {
      "q": "Does the butterfly have relatively broad, rounded wings with a black-bordered pale crescent mark on the ventral hindwing margin and orange-and-black checkering on the upperside, without a jagged black-and-white banded pattern?",
      "tip": "Pearl crescent is the common, widespread crescent across Louisiana; texan crescent has a more angular wing shape and a bolder black-and-white banded underside.",
      "choices": [
        {"text": "Yes — rounded wings, orange-black checkering, small pale hindwing crescent", "species": "pearl_crescent", "photo": "pearl_crescent"},
        {"text": "No — more angular wingtips with a bold black-and-white banded pattern on the hindwing underside", "species": "texan_crescent", "photo": "texan_crescent"}
      ]
    },
    "bt5_large": {
      "q": "Does the butterfly have ragged, irregular (scalloped) wing edges rather than smooth or gently rounded margins?",
      "tip": "Mourning cloak, question mark, and eastern comma all have jagged, torn-leaf-like wing outlines, unlike the smoother-edged ladies, red admiral, and buckeye.",
      "choices": [
        {"text": "Yes — ragged, scalloped wing margins", "next": "bt5_ragged", "photo": "mourning_cloak"},
        {"text": "No — smoother, more evenly rounded wing margins", "next": "bt5_smooth", "photo": "common_buckeye"}
      ]
    },
    "bt5_ragged": {
      "q": "Are the wings a deep maroon-brown to nearly black with a broad cream-yellow border along the outer edge and a row of blue spots inside that border, without any bright orange patches?",
      "tip": "Mourning cloak's dark, velvety wings with a pale trailing border are unlike any other ragged-edged butterfly in Louisiana.",
      "choices": [
        {"text": "Yes — dark maroon-black wings with a cream-yellow border and blue spots", "species": "mourning_cloak", "photo": "mourning_cloak"},
        {"text": "No — orange-and-black patterned wings with a distinctive silvery mark on the hindwing underside", "next": "bt5_anglewing", "photo": "question_mark"}
      ]
    },
    "bt5_anglewing": {
      "q": "Is the silvery mark on the underside of the hindwing shaped like a curved comma or hook (a single unbroken curve), and are the hindwing tails relatively short?",
      "tip": "Both anglewings carry a small silver mark on the hindwing underside — look closely at its shape: a simple curved comma versus a comma with an extra dot that makes it look like a question mark.",
      "choices": [
        {"text": "Yes — simple silvery comma-shaped mark, shorter hindwing tail", "species": "eastern_comma", "photo": "eastern_comma"},
        {"text": "No — silvery mark has a curved line plus a separate dot, resembling a question mark, and hindwing tail is longer", "species": "question_mark", "photo": "question_mark"}
      ]
    },
    "bt5_smooth": {
      "q": "Does the butterfly have large, dark, ringed eyespots on both the fore- and hindwings (one prominent eyespot on each wing) set against tan-brown wings with two pale wing bars on the forewing?",
      "tip": "Common buckeye's big staring eyespots are unmistakable and very different from the ladies and red admiral, which lack such large eyespots on the upperside.",
      "choices": [
        {"text": "Yes — large dark eyespots on both wings, tan-brown ground color", "species": "common_buckeye", "photo": "common_buckeye"},
        {"text": "No — no large eyespots on the upperside; wings orange-black or blackish with red-orange bands", "next": "bt5_darkwing", "photo": "red_admiral"}
      ]
    },
    "bt5_darkwing": {
      "q": "Are the wings mostly blackish with bold orange-red bands across the forewing and along the hindwing margin, plus white spots near the forewing tip, rather than an overall orange ground color with black-and-white mottling?",
      "tip": "Red admiral's dark wings with bright orange-red bands are quite different from the orange-based ladies; if it looks orange all over with black speckling and white forewing spots instead, move to the lady comparison.",
      "choices": [
        {"text": "Yes — blackish wings with bold orange-red bands and white forewing spots", "species": "red_admiral", "photo": "red_admiral"},
        {"text": "No — orange-based wings mottled with black and white, no bold orange-red band", "next": "bt5_ladies", "photo": "american_lady"}
      ]
    },
    "bt5_ladies": {
      "q": "On the underside of the hindwing, are there two large, prominent eyespots (rather than a row of four small ones), and does the orange band on the upperside of the forewing include a small isolated white spot?",
      "tip": "This is the classic American Lady vs. Painted Lady puzzle: flip the wings over and count the eyespots on the hindwing underside — two big ones means American Lady, four small ones means Painted Lady. The tiny extra white dot in the forewing's orange band is another American Lady giveaway.",
      "choices": [
        {"text": "Yes — two large hindwing eyespots, small white dot in the orange forewing band", "species": "american_lady", "photo": "american_lady"},
        {"text": "No — four small hindwing eyespots, no isolated white dot in the orange band", "species": "painted_lady", "photo": "painted_lady"}
      ]
    },
    "bt6_root": {
      "q": "Is the butterfly a chunky, moth-like skipper with a fast, darting flight and hooked antennae tips, or a softer-flying woodland butterfly with rounded wings and small eyespots?",
      "tip": "Skippers look like little rocket-shaped moths with big eyes and stubby triangular wings held differently at rest, while satyrs are the classic soft brown butterflies that flutter low through shady grass and rarely fly far in one burst.",
      "choices": [
        {"text": "Stocky, moth-like body with hooked antennae clubs; fast, darting flight", "next": "bt6_skipper1", "photo": "silver_spotted_skipper"},
        {"text": "Soft, low, weak flight through woodland grasses; small eyespots on the wings", "next": "bt6_satyr1", "photo": "carolina_satyr"}
      ]
    },
    "bt6_satyr1": {
      "q": "Does the butterfly have one or more large, prominent eyespots near the outer edge of the forewing?",
      "tip": "Look at the upper wing near the tip for a bold dark eyespot with a pale ring around it — some satyrs have this, others show only tiny faint dots along the margins instead.",
      "choices": [
        {"text": "Large, distinct eyespot(s) visible on the forewing", "next": "bt6_satyr2", "photo": "common_wood_nymph"},
        {"text": "No large forewing eyespot; only small marginal eyespots or none obvious on the forewing", "next": "bt6_satyr3", "photo": "southern_pearly_eye"}
      ]
    },
    "bt6_satyr2": {
      "q": "Is the butterfly large (over 2 inch wingspan) with one or two big yellow-ringed eyespots on the forewing, or small (under 1.5 inch) with a row of tiny eyespots?",
      "tip": "Size is the giveaway here — this species is a noticeably large, dark satyr with bold yellow-rimmed eye patches, much bigger than the small woodland satyrs it might otherwise be confused with.",
      "choices": [
        {"text": "Large dark brown butterfly with one or two big yellow-ringed eyespots on the forewing", "species": "common_wood_nymph", "photo": "common_wood_nymph"},
        {"text": "Small brown butterfly with a neat row of small, evenly sized eyespots along both wings", "species": "little_wood_satyr", "photo": "little_wood_satyr"}
      ]
    },
    "bt6_satyr3": {
      "q": "Does the butterfly show pale, wavy banding across the wings with rows of small eyespots along the wing margins on both forewing and hindwing, and does it fly along wooded stream edges?",
      "tip": "This species has a distinctly patterned, striped look with rows of eyespots running along both wings, and it favors shaded spots right along creeks and swampy woods rather than open grassy trails.",
      "choices": [
        {"text": "Pale wavy banding with rows of eyespots on both wings; found near wooded streams and swamps", "species": "southern_pearly_eye", "photo": "southern_pearly_eye"},
        {"text": "Plain grayish-brown wings without bold wavy banding; found in drier open woodland edges and grassy paths", "next": "bt6_satyr4", "photo": "carolina_satyr"}
      ]
    },
    "bt6_satyr4": {
      "q": "On the underside of the hindwing, are there small silvery-purple 'gem-like' spots, or plain small dark eyespots without any silvery sheen?",
      "tip": "Flip your view to the underside of the hindwing — one of these two nearly identical little satyrs has a scatter of shiny, silvery-purple spots that catch the light like tiny gems, while the other has only plain brownish eyespots with no shine.",
      "choices": [
        {"text": "Underside hindwing has distinctive shiny silvery-purple 'gem' spots", "species": "gemmed_satyr", "photo": "gemmed_satyr"},
        {"text": "Underside hindwing has plain small dark eyespots with no silvery sheen", "species": "carolina_satyr", "photo": "carolina_satyr"}
      ]
    },
    "bt6_skipper1": {
      "q": "Is the butterfly large with long, dramatic hindwing tails (like a swallowtail in miniature), or does it lack tails entirely?",
      "tip": "A couple of our skippers trail long, showy tail extensions off the hindwing that flutter behind them in flight — most skippers don't have this at all.",
      "choices": [
        {"text": "Long tapering tails on the hindwings", "species": "long_tailed_skipper", "photo": "long_tailed_skipper"},
        {"text": "No hindwing tails", "next": "bt6_skipper2", "photo": "silver_spotted_skipper"}
      ]
    },
    "bt6_skipper2": {
      "q": "Does the underside of the hindwing show one large, bold, silvery-white patch, or is it plain/mottled without a bright silver patch?",
      "tip": "One of our large skippers has an unmistakable big splash of silvery-white across the underside of the hindwing that looks almost like a mirror; the others are more evenly brown or mottled underneath.",
      "choices": [
        {"text": "Large bold silvery-white patch on the underside hindwing", "species": "silver_spotted_skipper", "photo": "silver_spotted_skipper"},
        {"text": "Underside hindwing plain or mottled brown, no bold silver patch", "next": "bt6_duskywing1", "photo": "horaces_duskywing"}
      ]
    },
    "bt6_duskywing1": {
      "q": "Does the underside of the hindwing have a distinct pale, whitish fringe along the outer margin, or is the fringe dark and blends with the wing?",
      "tip": "Look closely at the very edge of the hindwing where the fringe hairs are — one species has a crisp white-edged fringe that stands out clearly against the dark wing, while its close relatives have a plain dusky fringe that doesn't stand out.",
      "choices": [
        {"text": "Hindwing fringe distinctly pale/white and contrasting", "species": "funereal_duskywing", "photo": "funereal_duskywing"},
        {"text": "Hindwing fringe dusky brown, not contrasting", "next": "bt6_duskywing2", "photo": "zarucco_duskywing"}
      ]
    },
    "bt6_duskywing2": {
      "q": "Does the forewing show a pale, translucent patch near the base close to the body, or is the wing base dark like the rest of the wing?",
      "tip": "Check the area of the forewing nearest the body — some duskywings show a small pale, almost glassy patch there, while others are uniformly dark from base to tip except for scattered small spots further out.",
      "choices": [
        {"text": "Pale translucent patch near the forewing base", "next": "bt6_duskywing3", "photo": "juvenals_duskywing"},
        {"text": "No pale patch near the forewing base; wing base dark and unmarked", "species": "zarucco_duskywing", "photo": "zarucco_duskywing"}
      ]
    },
    "bt6_duskywing3": {
      "q": "On the underside of the hindwing, are there two small pale subapical spots near the wingtip, or is the underside hindwing unmarked in that area?",
      "tip": "Turn the wing over and look near the tip of the hindwing for a pair of tiny pale dots — one of these two look-alike species reliably shows them, and it also tends to fly earlier in spring around oak trees, while the other lacks the dots and flies later, often near black locust and other legumes.",
      "choices": [
        {"text": "Two small pale subapical spots on the underside hindwing; flies in spring near oaks", "species": "juvenals_duskywing", "photo": "juvenals_duskywing"},
        {"text": "No pale subapical spots on the underside hindwing; flies later in the season near legumes", "species": "horaces_duskywing", "photo": "horaces_duskywing"}
      ]
    },
    "bt7_root": {
      "q": "Is this a large skipper, roughly 2 inches or more across the wings, glassy pale-gold on the hindwing beneath, and typically seen fluttering around canna lilies at dusk?",
      "tip": "Nearly every other skipper on this list could be tucked under a quarter with room to spare. The Brazilian Skipper is dramatically larger than any other species in this key, with translucent gold-brown patches on the hindwing that almost look stained-glass when backlit, and it is our only skipper strongly associated with canna as a caterpillar host plant.",
      "choices": [
        {"text": "Large (2+ in.); glassy gold-brown hindwing patches; found around canna", "species": "brazilian_skipper", "photo": "brazilian_skipper"},
        {"text": "Smaller, typically under 1.5 in. across the wings", "next": "bt7_darkorbright", "photo": "fiery_skipper"}
      ]
    },
    "bt7_darkorbright": {
      "q": "Are the wings mostly dark blackish-brown or checkered blue-gray and white, rather than orange or tawny-gold?",
      "tip": "This first split divides the checkered-skippers and their dark relatives, which pattern in black, white, and gray, from the little orange-and-brown grass skippers, which show warm rusty or golden tones instead.",
      "choices": [
        {"text": "Dark blackish-brown, or checkered blue-gray and white, no warm orange tones", "next": "bt7_checkeredgroup", "photo": "common_checkered_skipper"},
        {"text": "Warm orange, tawny, or golden-brown tones present on the wings", "next": "bt7_grassgroup", "photo": "sachem"}
      ]
    },
    "bt7_checkeredgroup": {
      "q": "Does the butterfly show an obvious checkerboard pattern of white or pale squares across both wings, with long blue-gray hairs on the body?",
      "tip": "The two checkered-skippers are built like tiny black-and-white checkerboards, with shaggy blue-gray scales on the thorax and abdomen that give them a frosted look. The sootywing and scallopwing lack this checkering, reading as more uniformly dark with only scattered small spots.",
      "choices": [
        {"text": "Bold black-and-white checkerboard pattern; frosted blue-gray body hairs", "next": "bt7_checkeredpair", "photo": "common_checkered_skipper"},
        {"text": "Mostly plain blackish or dusky brown, without a checkerboard pattern", "next": "bt7_sootygroup", "photo": "common_sootywing"}
      ]
    },
    "bt7_checkeredpair": {
      "q": "On the underside of the antenna club, are the pale spots reduced to a single small dot near the tip, with crisp, fairly restricted checkering and clean white hindwing fringes?",
      "tip": "This pair is genuinely difficult and often needs a close look at the antenna tips. The Common Checkered-Skipper shows just one small pale spot near the antenna club's tip on the underside, crisper and less extensive checkering overall, and cleaner white wing fringes. The Tropical Checkered-Skipper shows two or more pale spots along the underside of the club, heavier and more extensive blue-gray checkering that can look almost smudged, and is most often found near the coast and in south Louisiana, while the Common ranges much more widely across the state.",
      "choices": [
        {"text": "One small pale antenna-club spot near the tip; crisp, restricted checkering; wider ranging", "species": "common_checkered_skipper", "photo": "common_checkered_skipper"},
        {"text": "Two or more pale antenna-club spots; heavier, smudgier checkering; mainly coastal/south LA", "species": "tropical_checkered_skipper", "photo": "tropical_checkered_skipper"}
      ]
    },
    "bt7_sootygroup": {
      "q": "Are the wing edges noticeably scalloped or wavy, and is the overall color a soft grayish or purplish brown rather than a clean, deep black?",
      "tip": "Hayhurst's Scallopwing earns its name from the gently wavy, scalloped outer margin of the hindwing and a soft brownish-gray to purplish cast overall, with only faint, blurry darker spots. The Common Sootywing looks crisper and cleaner: smooth wing edges, deep sooty black color, and a neat row of small bright white spots crossing the forewing tip.",
      "choices": [
        {"text": "Scalloped wing margins; soft grayish-brown or purplish tone; faint blurry spots", "species": "hayhursts_scallopwing", "photo": "hayhursts_scallopwing"},
        {"text": "Smooth wing margins; clean sooty black; crisp row of small white forewing spots", "species": "common_sootywing", "photo": "common_sootywing"}
      ]
    },
    "bt7_grassgroup": {
      "q": "Is the butterfly dark chocolate-brown to blackish overall, with a scatter of small translucent (clear) spots and a faint purplish sheen when fresh, rather than being broadly orange?",
      "tip": "Clouded Skipper stands apart from the other grass skippers here by being much darker overall, a rich chocolate to blackish brown rather than orange, with a few small glassy spots on the forewing and a purple iridescence visible on fresh individuals in good light.",
      "choices": [
        {"text": "Dark chocolate-brown to blackish; small clear spots; purplish sheen when fresh", "species": "clouded_skipper", "photo": "clouded_skipper"},
        {"text": "Predominantly orange, tawny, or golden-brown, without an overall dark or purplish cast", "next": "bt7_sizecheck", "photo": "fiery_skipper"}
      ]
    },
    "bt7_sizecheck": {
      "q": "Is this an especially tiny skipper, noticeably smaller than a fingernail and under about 0.9 inches across, rather than a more average-sized grass skipper closer to an inch or more?",
      "tip": "Three of our grass skippers (Least Skipper, Southern Skipperling, and Swarthy Skipper) are distinctly tinier and daintier than Fiery Skipper, Sachem, and Whirlabout, which are noticeably chunkier, more robust fliers closer to the size of a housefly or larger.",
      "choices": [
        {"text": "Tiny, dainty skipper, well under an inch across", "next": "bt7_tinygroup", "photo": "least_skipper"},
        {"text": "More robust grass skipper, closer to an inch or more across", "next": "bt7_orangepair", "photo": "sachem"}
      ]
    },
    "bt7_tinygroup": {
      "q": "Is the butterfly plain tawny-orange to brown above with no bold black wingtip, and does the underside of the hindwing show pale, contrasting veins?",
      "tip": "Swarthy Skipper is a subdued, unmarked little butterfly, plain brownish-orange above with no strong pattern, but the underside of its hindwing shows pale veins standing out against the darker background, a feature the other two tiny species lack.",
      "choices": [
        {"text": "Plain, unmarked brownish-orange; pale contrasting veins on hindwing underside", "species": "swarthy_skipper", "photo": "swarthy_skipper"},
        {"text": "Not veiny-looking below; either has a black-tipped forewing or is nearly unmarked orange", "next": "bt7_leastvsskipperling", "photo": "least_skipper"}
      ]
    },
    "bt7_leastvsskipperling": {
      "q": "Does the forewing show a sharply contrasting dark, blackish-brown tip and border against a bright orange base, with a weak, fluttery hop low over grass blades?",
      "tip": "Least Skipper shows an obvious two-toned forewing, bright orange at the base and a dark blackish-brown border and tip, and flies with a weak, fluttering, low hop just above the grass tops, rarely rising far. Southern Skipperling, our smallest butterfly in North America, is even tinier and lacks that dark forewing tip, appearing almost uniformly plain tawny-orange all over with only the faintest dusky shading, and its flight is a quick, low, buzzy skim.",
      "choices": [
        {"text": "Sharp dark forewing tip/border against orange base; weak fluttery low flight", "species": "least_skipper", "photo": "least_skipper"},
        {"text": "Extremely tiny; nearly uniform plain tawny-orange with no dark forewing tip", "species": "southern_skipperling", "photo": "southern_skipperling"}
      ]
    },
    "bt7_orangepair": {
      "q": "On a male, does the upperside forewing show a straight, thin black diagonal scent-patch (stigma), with a sharply jagged black-and-orange border, and does a female show two neat, evenly spaced rows of small squarish pale spots on the underside hindwing?",
      "tip": "Fiery Skipper males have a stigma that runs as a fairly straight, narrow diagonal bar, and their black-and-orange border above is sharply jagged, like a saw-toothed edge, rather than smooth. Females of both Sachem and Whirlabout look different below, so if you aren't looking at a male's stigma, check the hindwing spot bands instead: Fiery Skipper females show two neat, evenly spaced rows of small squarish pale spots on the yellowish-brown hindwing underside.",
      "choices": [
        {"text": "Straight thin diagonal stigma (male); jagged black-orange border; two neat spot rows below (female)", "species": "fiery_skipper", "photo": "fiery_skipper"},
        {"text": "Stigma thick, bent, or patch-like (male); or a single blotchy pale spot band below (female)", "next": "bt7_sachemwhirlabout", "photo": "sachem"}
      ]
    },
    "bt7_sachemwhirlabout": {
      "q": "Does the male's stigma form a large, bulging, dark blotch bent sharply near the middle of the forewing, and does the underside hindwing show one large squarish translucent spot near the center rather than a scattered band of rounded spots?",
      "tip": "Sachem males carry a big, bold, dark chocolate stigma bent sharply in the middle, almost boomerang-shaped, and females (and some males) show one conspicuous large squarish pale-yellow, semi-translucent spot planted in the middle of the underside hindwing that stands out from any surrounding spots. Whirlabout males instead have a shorter, straighter, more compact black stigma, and both sexes show the underside hindwing scattered with a looser band of rounded, unevenly sized dark spots on a mustard-yellow ground, without one dominant central square spot. Whirlabout also tends to show a more strongly checkered dark-and-orange upperside border than Sachem.",
      "choices": [
        {"text": "Bent boomerang-shaped stigma (male); one large square translucent spot below (female)", "species": "sachem", "photo": "sachem"},
        {"text": "Short straight stigma (male); loose band of rounded dark spots on mustard hindwing below", "species": "whirlabout", "photo": "whirlabout"}
      ]
    },
    "bt8_root": {
      "q": "Is the butterfly bright, unmarked golden-orange above with sharp black wing veins and only a thin dark border, with no other spots or bands breaking up the orange?",
      "tip": "A few skippers glow a clean, almost unmarked orange above, like they were dipped in enamel — most others show mottled or checkered brown-and-tawny patterns instead.",
      "choices": [
        {"text": "Bright unmarked golden-orange above with black veins and a thin border", "next": "bt8_orange", "photo": "delaware_skipper"},
        {"text": "Not clean orange above — brown, tawny, checkered, or otherwise patterned", "next": "bt8_darkplain", "photo": "dun_skipper"}
      ]
    },
    "bt8_orange": {
      "q": "Is it a fairly small skipper with an extremely thin, almost hairline dark wing border, rather than a larger skipper with a noticeably broader dark border?",
      "tip": "Hold the two side by side in your mind: one looks like it barely has an edge painted on, while the other is visibly larger and bordered.",
      "choices": [
        {"text": "Smaller, with only a hairline-thin dark border", "species": "delaware_skipper", "photo": "delaware_skipper"},
        {"text": "Larger and heavier-bodied, with a broader, more obvious dark border", "species": "byssus_skipper", "photo": "byssus_skipper"}
      ]
    },
    "bt8_darkplain": {
      "q": "Is the butterfly plain dark brown to blackish above and below with almost no pattern at all, and usually seen flying low and fast around sedges near water?",
      "tip": "This is one of the plainest skippers in the marsh — males look almost solid sooty brown with barely a mark on them, unlike every other species here which shows at least some spots or paler tones.",
      "choices": [
        {"text": "Plain sooty dark brown above and below, virtually unmarked, near sedgy wetlands", "species": "dun_skipper", "photo": "dun_skipper"},
        {"text": "Shows visible spots, bands, or paler brown/tawny tones rather than being plain dark", "next": "bt8_patterned", "photo": "southern_broken_dash"}
      ]
    },
    "bt8_patterned": {
      "q": "On the underside of the hindwing, is there a pale band of squarish spots that looks broken or offset partway along, giving a 'broken dash' look, on an otherwise medium brown butterfly?",
      "tip": "Look at the underside hindwing spot band — in these two species it looks like a row of pale marks that doesn't line up evenly, almost like a dash that got interrupted, rather than an even row or scattered faint dots.",
      "choices": [
        {"text": "Medium brown with a broken, offset pale spot band on the hindwing underside", "next": "bt8_brokendash", "photo": "southern_broken_dash"},
        {"text": "No offset 'broken dash' band — either strongly elongated wings, three small spots, or a distinct orange patch and stigma", "next": "bt8_remaining", "photo": "broad_winged_skipper"}
      ]
    },
    "bt8_brokendash": {
      "q": "Is the pale spot band on the hindwing underside made of spots that are fairly uniform, aligned, and contrast crisply against the ground color, rather than looking dimmer, more smudged, and unevenly staggered?",
      "tip": "These two are notoriously similar; the cleanest field mark is how crisp and evenly spaced that hindwing spot band looks — one reads as a tidy row, the other as a smudgier, more staggered row that fades toward the wing margin.",
      "choices": [
        {"text": "Spot band crisp, evenly aligned, and higher-contrast", "species": "northern_broken_dash", "photo": "northern_broken_dash"},
        {"text": "Spot band duller, more staggered/offset, and lower-contrast", "species": "southern_broken_dash", "photo": "southern_broken_dash"}
      ]
    },
    "bt8_remaining": {
      "q": "Are the wings noticeably elongated and somewhat pointed, giving the butterfly a slim, swept-back silhouette typical of marsh and grassy 'grass skippers', rather than a more compact, rounded-winged shape?",
      "tip": "Picture the difference between a butterfly built like a paper airplane, all slim points and swept wings, versus one with a more average, rounded skipper shape.",
      "choices": [
        {"text": "Elongated, somewhat pointed wings — slim marsh/grass-skipper silhouette", "next": "bt8_elongated", "photo": "broad_winged_skipper"},
        {"text": "Wings more compact and rounded, not strongly elongated", "next": "bt8_compact", "photo": "three_spotted_skipper"}
      ]
    },
    "bt8_elongated": {
      "q": "Is this a notably large skipper with bold, contrasting pale spots on the underside of the hindwing, rather than a smaller skipper that looks more uniformly brown or grayish below?",
      "tip": "Size and boldness of the underside spots do a lot of work here — one is clearly the biggest of this elongated-winged group and flashes obvious pale spotting when it lands with wings closed.",
      "choices": [
        {"text": "Large, with bold contrasting pale spots on the hindwing underside", "species": "broad_winged_skipper", "photo": "broad_winged_skipper"},
        {"text": "Smaller, more uniformly colored below without bold contrasting spots", "next": "bt8_smallelongated", "photo": "ocola_skipper"}
      ]
    },
    "bt8_smallelongated": {
      "q": "Are the wings especially narrow and pointed, with the underside almost entirely plain unmarked brown and no obvious spotting at all?",
      "tip": "This one takes the elongated-wing look to an extreme — narrower and more pointed than its relatives, and cleaner/plainer underneath, with virtually no spots to look for.",
      "choices": [
        {"text": "Very narrow, pointed wings; underside almost entirely plain, unmarked brown", "species": "ocola_skipper", "photo": "ocola_skipper"},
        {"text": "Wings less extreme; underside grayish-brown with at least some faint small spots", "next": "bt8_grayish", "photo": "eufala_skipper"}
      ]
    },
    "bt8_grayish": {
      "q": "Is this a very small, dull grayish-brown skipper found specifically in salt or brackish coastal marsh, distinctly smaller than a similar inland grassy-area skipper with slightly more visible pale spotting?",
      "tip": "Habitat is the giveaway here — one is a coastal salt-marsh specialist that barely strays from the salt/brackish marsh edge and looks even plainer and smaller than its inland lookalike, which turns up in weedy fields and disturbed grassy areas away from the coast.",
      "choices": [
        {"text": "Very small and dull grayish, restricted to coastal salt/brackish marsh", "species": "obscure_skipper", "photo": "obscure_skipper"},
        {"text": "Slightly larger grayish-brown, with faint small spots, in inland grassy/weedy areas", "species": "eufala_skipper", "photo": "eufala_skipper"}
      ]
    },
    "bt8_compact": {
      "q": "Does the forewing show three small, distinct pale spots arranged in a short row or arc, standing out clearly against the brown wing?",
      "tip": "Count the spots — three neat pale dots on the forewing is a simple, reliable mark that immediately sets this species apart from the others in this group, which instead show a solid orange patch or a dark stigma streak.",
      "choices": [
        {"text": "Forewing shows three small, distinct pale spots", "species": "three_spotted_skipper", "photo": "three_spotted_skipper"},
        {"text": "No trio of pale spots — instead shows an orange forewing patch and/or a dark stigma streak", "next": "bt8_stigma", "photo": "crossline_skipper"}
      ]
    },
    "bt8_stigma": {
      "q": "On the male, does the dark stigma (scent-mark streak) on the forewing look short, thick, and strongly bent or angled, with the orange patch around it fairly limited in extent, rather than a longer, straighter, thinner stigma set within a more extensive orange patch?",
      "tip": "This pair is a classic mix-up; focus on the stigma on the male's forewing — one has a short, thick, distinctly bent black stigma with orange kept to a smaller patch, while the other has a longer, straighter, thinner stigma sitting in a more spread-out orange area. Females are trickier and are best told by overall range and the male's company.",
      "choices": [
        {"text": "Stigma short, thick, and bent; orange patch more limited", "species": "crossline_skipper", "photo": "crossline_skipper"},
        {"text": "Stigma longer, straighter, and thinner; orange patch more extensive", "species": "tawny_edged_skipper", "photo": "tawny_edged_skipper"}
      ]
    },
    "bt9_root": {
      "q": "Is the butterfly a large, dark, sedge-marsh skipper with dusky brown wings above and a pale patch on the ventral hindwing, or is it smaller/paler with a different pattern (spots, rays, or an unmarked hindwing)?",
      "tip": "Start by separating the two big dark swamp specialists from the smaller, paler marsh skippers — size and overall darkness split the group cleanly.",
      "choices": [
        {"text": "Large, dark, dusky-brown skipper of sedge marshes/swamps with a pale ventral hindwing patch", "next": "bt9_darkpair", "photo": "palatka_skipper"},
        {"text": "Smaller or paler skipper with spots, pale rays, or a broad whitish patch on the ventral hindwing", "next": "bt9_palegroup", "photo": "twin_spot_skipper"}
      ]
    },
    "bt9_darkpair": {
      "q": "Is the skipper notably large (wingspan approaching 2 inches) with a strongly contrasting, frosty pale patch on the ventral hindwing, or smaller and darker with a subdued, less contrasting patch?",
      "tip": "Size and how much the pale patch 'pops' against the dark background are the best ways to tell these two swamp skippers apart — Palatka is the bigger, showier of the pair.",
      "choices": [
        {"text": "Larger, tawny-orange to dusky above, ventral hindwing patch pale and strongly contrasting, found in sawgrass marshes", "species": "palatka_skipper", "photo": "palatka_skipper"},
        {"text": "Smaller, blackish-brown above, ventral hindwing patch muted and blends more with the surrounding dark ground color, found in shaded sedge swamps", "species": "dukes_skipper", "photo": "dukes_skipper"}
      ]
    },
    "bt9_palegroup": {
      "q": "Does the ventral hindwing show three separate pale/white spots arranged in a distinctive arc, or is the hindwing pattern different (rays, a broad patch, or nearly unmarked)?",
      "tip": "The three-spot arrangement is unique among Louisiana skippers and immediately points to one species, despite what its common name suggests.",
      "choices": [
        {"text": "Ventral hindwing with three pale white spots arranged in a loose arc near the outer margin", "species": "twin_spot_skipper", "photo": "twin_spot_skipper"},
        {"text": "Ventral hindwing pattern is different — pale rays, a broad patch, or nearly plain", "next": "bt9_habitatsplit", "photo": "yehl_skipper"}
      ]
    },
    "bt9_habitatsplit": {
      "q": "Is the butterfly found along wooded swamp edges and clearings well away from open salt or brackish marsh, or is it a true marsh species living out among the grasses and rushes?",
      "tip": "Habitat is a quick first cut here — one of these skippers keeps to shaded woodland edges near cane, while the others live right out in the open marsh.",
      "choices": [
        {"text": "Found at edges of wooded swamps and wet clearings, not in open marsh; ventral hindwing has a broad, well-defined pale patch", "species": "yehl_skipper", "photo": "yehl_skipper"},
        {"text": "Found out in open salt or brackish marsh vegetation", "next": "bt9_marshpair", "photo": "salt_marsh_skipper"}
      ]
    },
    "bt9_marshpair": {
      "q": "Is the butterfly small and plain pale grayish-tan with little contrast on the ventral hindwing, or orange-brown with a pale ray or streak running through the hindwing?",
      "tip": "Overall color and pattern separate the two true marsh skippers — one is washed-out and plain, the other is warmer-toned with a bold pale streak.",
      "choices": [
        {"text": "Small, pale grayish-tan, ventral hindwing nearly unmarked aside from faint veins, restricted to smooth cordgrass in salt marsh", "species": "salt_marsh_skipper", "photo": "salt_marsh_skipper"},
        {"text": "Orange-brown with a pale ray/streak running from the base toward the outer margin of the ventral hindwing, found in brackish marsh grasses", "species": "aarons_skipper", "photo": "aarons_skipper"}
      ]
    },
    "conn_1": {
      "q": "Is the butterfly a white or sulphur (family Pieridae), or is it one of the remaining groups covered further in this key?",
      "tip": "This narrows the search to white or sulphur (family Pieridae) before moving on to the remaining groups.",
      "choices": [
        {"text": "A white or sulphur (family Pieridae)", "next": "bt2_root", "photo": "cabbage_white"},
        {"text": "One of the remaining groups covered further in this key", "next": "conn_2", "photo": "black_swallowtail"}
      ]
    },
    "conn_2": {
      "q": "Is the butterfly a hairstreak, copper, or the tiny metalmark, or is it one of the remaining groups covered further in this key?",
      "tip": "This narrows the search to hairstreak, copper, or the tiny metalmark before moving on to the remaining groups.",
      "choices": [
        {"text": "A hairstreak, copper, or the tiny metalmark", "next": "bt3_root", "photo": "little_metalmark"},
        {"text": "One of the remaining groups covered further in this key", "next": "conn_3", "photo": "black_swallowtail"}
      ]
    },
    "conn_3": {
      "q": "Is the butterfly a tiny blue, or a larger admiral, emperor, or milkweed butterfly (Monarch, Queen, Viceroy, etc.), or is it one of the remaining groups covered further in this key?",
      "tip": "This narrows the search to tiny blue, or a larger admiral, emperor, or milkweed butterfly (Monarch, Queen, Viceroy, etc.) before moving on to the remaining groups.",
      "choices": [
        {"text": "A tiny blue, or a larger admiral, emperor, or milkweed butterfly (Monarch, Queen, Viceroy, etc.)", "next": "bt4_root", "photo": "eastern_tailed_blue"},
        {"text": "One of the remaining groups covered further in this key", "next": "conn_4", "photo": "black_swallowtail"}
      ]
    },
    "conn_4": {
      "q": "Is the butterfly a true brushfoot — a lady, red admiral, crescent, buckeye, anglewing, mourning cloak, or one of the tropical brushfoots (Malachite or White Peacock), or is it one of the remaining groups covered further in this key?",
      "tip": "This narrows the search to true brushfoot — a lady, red admiral, crescent, buckeye, anglewing, mourning cloak, or one of the tropical brushfoots (Malachite or White Peacock) before moving on to the remaining groups.",
      "choices": [
        {"text": "A true brushfoot — a lady, red admiral, crescent, buckeye, anglewing, mourning cloak, or one of the tropical brushfoots (Malachite or White Peacock)", "next": "bt5_root", "photo": "malachite"},
        {"text": "One of the remaining groups covered further in this key", "next": "conn_5", "photo": "black_swallowtail"}
      ]
    },
    "conn_5": {
      "q": "Is the butterfly a satyr (small brown woodland butterfly with eyespots) or one of the larger spread-wing skippers/duskywings, or is it one of the remaining groups covered further in this key?",
      "tip": "This narrows the search to satyr (small brown woodland butterfly with eyespots) or one of the larger spread-wing skippers/duskywings before moving on to the remaining groups.",
      "choices": [
        {"text": "A satyr (small brown woodland butterfly with eyespots) or one of the larger spread-wing skippers/duskywings", "next": "bt6_root", "photo": "silver_spotted_skipper"},
        {"text": "One of the remaining groups covered further in this key", "next": "conn_6", "photo": "black_swallowtail"}
      ]
    },
    "conn_6": {
      "q": "Is the butterfly a checkered-skipper, sootywing, scallopwing, or one of the smaller grass skippers, or is it one of the remaining groups covered further in this key?",
      "tip": "This narrows the search to checkered-skipper, sootywing, scallopwing, or one of the smaller grass skippers before moving on to the remaining groups.",
      "choices": [
        {"text": "A checkered-skipper, sootywing, scallopwing, or one of the smaller grass skippers", "next": "bt7_root", "photo": "brazilian_skipper"},
        {"text": "One of the remaining groups covered further in this key", "next": "conn_7", "photo": "black_swallowtail"}
      ]
    },
    "conn_7": {
      "q": "Is the butterfly one of the larger orange grass skippers (Delaware, Byssus, Dun, or one of the broken-dash/broad-winged group), or is it one of Louisiana's coastal marsh specialty skippers (Twin-spot, Salt Marsh, Aaron's, Yehl, Duke's, or Palatka Skipper)?",
      "tip": "This final split separates one of the larger orange grass skippers (Delaware, Byssus, Dun, or one of the broken-dash/broad-winged group) from one of Louisiana's coastal marsh specialty skippers (Twin-spot, Salt Marsh, Aaron's, Yehl, Duke's, or Palatka Skipper).",
      "choices": [
        {"text": "One of the larger orange grass skippers (Delaware, Byssus, Dun, or one of the broken-dash/broad-winged group)", "next": "bt8_root", "photo": "delaware_skipper"},
        {"text": "One of Louisiana's coastal marsh specialty skippers (Twin-spot, Salt Marsh, Aaron's, Yehl, Duke's, or Palatka Skipper)", "next": "bt9_root", "photo": "palatka_skipper"}
      ]
    }
  }
};
