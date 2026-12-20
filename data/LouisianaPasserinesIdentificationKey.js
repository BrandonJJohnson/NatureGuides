/* Passerines of Louisiana: the dataset LouisianaPasserinesIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaPasserinesIdentificationKey",
  "pageTitle": "Louisiana Passerines (Songbirds) Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 134 species of Louisiana warblers, sparrows, blackbirds, flycatchers, and other songbirds, with seasonal occurrence, habitats, features, and iNaturalist data.",
  "title": "Passerines of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any songbird you encounter",
  "tabLabel": "Key Out a Bird",
  "introTitle": "Identify Your Bird",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 134 Louisiana warblers, sparrows, blackbirds, orioles, finches, flycatchers, cardinals, corvids, hummingbirds, woodpeckers, swallows, wrens, thrushes, vireos, and other perching/near-passerine birds — from common species to less-frequent migrants, winter visitors, and specialty species. Each species lists its typical Louisiana season alongside habitat, silhouette, bill shape, and behavior.",
  "introNote": "Two introduced species are included (European Starling and House Sparrow), both now widespread across Louisiana.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Songbirds", "group": "songbird"},
    {"label": "Woodpeckers", "group": "woodpecker"},
    {"label": "Introduced", "group": "introduced"},
    {"label": "Rare / Notable", "group": "rare"}
  ],
  "againLabel": "Key Another Bird",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Call",
  "inaturalist": {"ancestor": 3, "placeId": 27},
  "resources": ["ebird", "ebirdmap", "allaboutbirds", "macaulay"],
  "card": {
    "title": "Passerines (Songbirds)",
    "description": "Warblers, sparrows, blackbirds, flycatchers, and other perching birds — identify 134 Louisiana songbird species with expected season noted for each.",
    "cover": "northern_cardinal"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "yellow_billed_cuckoo": {
      "name": "Yellow-billed Cuckoo",
      "sci": "Coccyzus americanus",
      "family": "Cuculidae",
      "length": "10–12 in",
      "features": [
        "Slim, long-tailed bird, brownish-gray above and clean white below",
        "Rufous (reddish) flash in the primary flight feathers, obvious in flight",
        "Long tail with large white spots on the underside, visible from below",
        "Slightly curved bill, dark above with yellow on the lower mandible",
        "Secretive, moves quietly through leafy canopy; often heard more than seen giving a hollow, knocking 'ka-ka-ka-ka-kow-kow-kowlp' call"
      ],
      "habitats": [
        "Deciduous woodlands and bottomland forest with dense canopy",
        "Overgrown thickets and streamside vegetation",
        "Riparian corridors during migration"
      ],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 461,
      "months": [0, 0, 1, 152, 121, 48, 32, 32, 36, 57, 11, 1],
      "taxonId": 1965,
      "ebird": "yebcuc",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Yellow-billed cuckoo",
        "url": "https://en.wikipedia.org/wiki/Yellow-billed_cuckoo",
        "summary": "The yellow-billed cuckoo is a member of the cuckoo family. Common folk names for this bird in the southern United States are rain crow and storm crow."
      }
    },
    "chuck_wills_widow": {
      "name": "Chuck-will's-widow",
      "sci": "Antrostomus carolinensis",
      "family": "Caprimulgidae",
      "length": "12–13 in",
      "features": [
        "Large, big-headed nightjar with cryptic mottled bark-brown, black, and buff plumage",
        "Enormous mouth that opens far wider than the bill appears, used to scoop insects in flight",
        "Rounded wings and rounded tail, unlike the nighthawk's pointed wings",
        "Rests silently on the ground or lengthwise along a horizontal branch by day, relying on camouflage",
        "Named for its far-carrying nocturnal song, a rolling 'chuck-will's-WID-ow' repeated for minutes at a time"
      ],
      "habitats": [
        "Dry pine and pine-oak woodlands with open understory",
        "Bottomland hardwood forest edges",
        "Sandy or open woodland floor for daytime roosting"
      ],
      "note": "Much larger and heavier than Common Nighthawk, and almost never observed in flight during the day; best located at night by its distinctive repeated song.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 62,
      "months": [0, 0, 2, 21, 19, 7, 3, 2, 4, 1, 1, 4],
      "taxonId": 199833,
      "ebird": "chwwid",
      "status": {"iucn": "NT", "louisiana": "S4B"},
      "wiki": {
        "title": "Chuck-will's-widow",
        "url": "https://en.wikipedia.org/wiki/Chuck-will's-widow",
        "summary": "The chuck-will's-widow is a nocturnal bird of the nightjar family Caprimulgidae. It is mostly found in the southeastern United States near swamps, rocky uplands, and pine woods. It migrates to the West Indies, Central America, and northwestern South America."
      }
    },
    "common_nighthawk": {
      "name": "Common Nighthawk",
      "sci": "Chordeiles minor",
      "family": "Caprimulgidae",
      "length": "8.5–9.5 in",
      "features": [
        "Slim-bodied nightjar with long, pointed wings and a shallowly forked tail",
        "Bold white patch crossing each wing near the tip, conspicuous in flight",
        "Mottled gray-brown-and-black cryptic plumage overall",
        "Erratic, bounding flight at dusk, often high overhead and over towns or parking lots",
        "Distinctive nasal, buzzy 'peent' call given in flight; males perform diving courtship displays that produce a booming wing sound"
      ],
      "habitats": [
        "Open skies over towns, cities, and gravel rooftops (favored nest sites)",
        "Open fields, clearings, and river sandbars",
        "Aerial forager over almost any open habitat at dusk and dawn"
      ],
      "note": "Told from Chuck-will's-widow by its smaller size, pointed wings with bold white patches, forked tail, frequent daytime/dusk flight over open areas, and different call.",
      "groups": ["songbird"],
      "season": "Summer resident, migrant",
      "records": 281,
      "months": [0, 0, 0, 81, 78, 51, 48, 27, 10, 5, 1, 1],
      "taxonId": 19577,
      "ebird": "comnig",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Common nighthawk",
        "url": "https://en.wikipedia.org/wiki/Common_nighthawk",
        "summary": "The common nighthawk or bullbat is a medium-sized crepuscular or nocturnal bird of the Americas within the nightjar (Caprimulgidae) family, whose presence and identity are best revealed by its vocalization."
      }
    },
    "ruby_throated_hummingbird": {
      "name": "Ruby-throated Hummingbird",
      "sci": "Archilochus colubris",
      "family": "Trochilidae",
      "length": "3–3.75 in",
      "features": [
        "Tiny body with a long, needle-thin straight bill",
        "Iridescent emerald-green back and crown",
        "Males show an iridescent ruby-red throat (gorget) that can look black in poor light; females and immatures have a plain whitish throat",
        "Wings beat so fast they appear as a blur, allowing sustained hovering",
        "Buzzy wing hum and sharp chip notes; feeds while hovering at flowers or feeders"
      ],
      "habitats": [
        "Gardens, woodland edges, and flowering thickets",
        "Backyard nectar feeders",
        "Open woodlands and forest edges during migration"
      ],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 1437,
      "months": [36, 30, 80, 458, 126, 54, 87, 145, 380, 90, 21, 34],
      "taxonId": 6432,
      "ebird": "rthhum",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ruby-throated hummingbird",
        "url": "https://en.wikipedia.org/wiki/Ruby-throated_hummingbird",
        "summary": "The ruby-throated hummingbird is a species of hummingbird that generally spends the winter in Central America, Mexico, and Florida, and migrates to Canada and other parts of Eastern North America for the summer to breed."
      }
    },
    "belted_kingfisher": {
      "name": "Belted Kingfisher",
      "sci": "Megaceryle alcyon",
      "family": "Alcedinidae",
      "length": "11–14 in",
      "features": [
        "Stocky, large-headed bird with a shaggy, ragged crest",
        "Long, heavy, dagger-like bill for catching fish",
        "Blue-gray upperparts with a white collar and a blue-gray breast band; females also show a rufous belly band",
        "Hovers over water before plunge-diving headfirst to catch prey",
        "Loud, dry rattling call given in flight"
      ],
      "habitats": [
        "Rivers, lakes, ponds, and bayous with clear water for fishing",
        "Coastal areas and marsh edges",
        "Perches on wires, snags, or branches overhanging water"
      ],
      "groups": ["songbird"],
      "season": "Year-round resident (more in winter)",
      "records": 610,
      "months": [82, 62, 56, 23, 6, 5, 14, 25, 43, 138, 127, 116],
      "taxonId": 2548,
      "ebird": "belkin1",
      "status": {"louisiana": "S4", "iucn": "LC"},
      "wiki": {
        "title": "Belted kingfisher",
        "url": "https://en.wikipedia.org/wiki/Belted_kingfisher",
        "summary": "The belted kingfisher is a large, conspicuous water kingfisher, native to North America."
      }
    },
    "pileated_woodpecker": {
      "name": "Pileated Woodpecker",
      "sci": "Dryocopus pileatus",
      "family": "Picidae",
      "length": "16–19 in",
      "features": [
        "Largest woodpecker in Louisiana, roughly crow-sized",
        "Tall, flaming-red pointed crest on the crown",
        "Mostly black body with bold white stripes down the neck and large white underwing patches flashing in flight",
        "Males have a red mustache stripe; females have a black one",
        "Loud, ringing 'kuk-kuk-kuk-kuk' call and deep, resonant drumming; excavates large rectangular holes in dead wood"
      ],
      "habitats": [
        "Mature bottomland hardwood and mixed forests with large dead trees",
        "Extensive forested tracts and swamp forest",
        "Occasionally large wooded parks and suburban areas with big trees"
      ],
      "groups": ["woodpecker"],
      "season": "Year-round resident",
      "records": 467,
      "months": [26, 40, 60, 90, 41, 21, 23, 34, 31, 50, 46, 46],
      "taxonId": 17855,
      "ebird": "pilwoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Pileated woodpecker",
        "url": "https://en.wikipedia.org/wiki/Pileated_woodpecker",
        "summary": "The pileated woodpecker is a large, crow-sized woodpecker with a prominent red crest, white neck stripe, and a mostly black body."
      }
    },
    "red_bellied_woodpecker": {
      "name": "Red-bellied Woodpecker",
      "sci": "Melanerpes carolinus",
      "family": "Picidae",
      "length": "9–10.5 in",
      "features": [
        "Black-and-white finely barred 'zebra-back' pattern",
        "Males show red from the bill over the crown to the nape; females have red only on the nape",
        "Pale grayish-tan face and underparts with only a faint, hard-to-see reddish wash on the belly",
        "Medium-sized woodpecker with a fairly long, chisel-like bill",
        "Rolling 'churr' call given frequently, common at feeders"
      ],
      "habitats": [
        "Mixed and deciduous forests, woodlots, and swamp edges",
        "Suburban yards with mature trees and feeders",
        "Bottomland hardwoods and forest edges"
      ],
      "note": "Despite the name, the reddish belly wash is subtle and rarely the best field mark — its barred back and red crown/nape (not an entirely red head) separate it from Red-headed Woodpecker.",
      "groups": ["woodpecker"],
      "season": "Year-round resident",
      "records": 1574,
      "months": [171, 104, 127, 386, 189, 107, 92, 52, 65, 105, 127, 151],
      "taxonId": 18205,
      "ebird": "rebwoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Red-bellied woodpecker",
        "url": "https://en.wikipedia.org/wiki/Red-bellied_woodpecker",
        "summary": "The red-bellied woodpecker is a medium-sized woodpecker of the family Picidae. It breeds mainly in the eastern United States, ranging as far south as Florida and as far north as Canada."
      }
    },
    "red_headed_woodpecker": {
      "name": "Red-headed Woodpecker",
      "sci": "Melanerpes erythrocephalus",
      "family": "Picidae",
      "length": "7.5–9.5 in",
      "features": [
        "Entire head, from throat to nape, is a solid deep crimson red — both sexes alike",
        "Solid black back and tail contrasting with a stark white body and rump",
        "Large, square white patch on the wing, very conspicuous in flight",
        "Straight, medium-length blackish bill",
        "Sallies from perches to catch insects in flight and also stores acorns/nuts in bark crevices"
      ],
      "habitats": [
        "Open woodlands, savannas, and groves of mature oaks or pines",
        "Dead trees and snags in open country for nesting/foraging",
        "Forest edges, orchards, and rural roadsides with scattered large trees"
      ],
      "note": "The fully red hood (not just a nape or crown patch) instantly separates this species from Red-bellied Woodpecker.",
      "groups": ["woodpecker"],
      "season": "Year-round resident",
      "records": 575,
      "months": [22, 25, 36, 139, 101, 48, 59, 52, 48, 33, 29, 41],
      "taxonId": 18204,
      "ebird": "rehwoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Red-headed woodpecker",
        "url": "https://en.wikipedia.org/wiki/Red-headed_woodpecker",
        "summary": "The red-headed woodpecker is a mid-sized woodpecker found in temperate North America. Its breeding habitat is open country across southern Canada and the east-central United States."
      }
    },
    "downy_woodpecker": {
      "name": "Downy Woodpecker",
      "sci": "Dryobates pubescens",
      "family": "Picidae",
      "length": "5.5–7 in",
      "features": [
        "Smallest woodpecker in North America",
        "Very short, stubby bill, noticeably shorter than the depth of the head",
        "Black-and-white plumage with a solid white back stripe",
        "Males have a small red patch on the nape; females lack it",
        "Black spots or bars on the white outer tail feathers"
      ],
      "habitats": [
        "Deciduous and mixed woodlands, parks, and suburban yards",
        "Backyard suet feeders",
        "Forest edges, thickets, and orchards"
      ],
      "note": "Nearly identical to Hairy Woodpecker; best distinguished by the Downy's much shorter, stubby bill and spotted outer tail feathers, plus its smaller overall size.",
      "groups": ["woodpecker"],
      "season": "Year-round resident",
      "records": 1259,
      "months": [142, 107, 128, 249, 151, 50, 47, 55, 77, 91, 93, 128],
      "taxonId": 792988,
      "ebird": "dowwoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Downy woodpecker",
        "url": "https://en.wikipedia.org/wiki/Downy_woodpecker",
        "summary": "The downy woodpecker is a species of woodpecker, the smallest in North America. Its length ranges from 14 to 18 cm. Downy woodpeckers primarily live in forested areas throughout the United States and Canada, with the exception of deserts in the southwest and the northern tundra."
      }
    },
    "hairy_woodpecker": {
      "name": "Hairy Woodpecker",
      "sci": "Dryobates villosus",
      "family": "Picidae",
      "length": "9–10 in",
      "features": [
        "Larger look-alike of the Downy Woodpecker, roughly jay-sized",
        "Long bill, about as long as the depth of the head",
        "Black-and-white plumage with a solid white back stripe",
        "Males have a small red patch on the nape; females lack it",
        "Clean, unspotted white outer tail feathers, unlike Downy's spotted ones"
      ],
      "habitats": [
        "Mature forests with larger trees than Downy typically favors",
        "Bottomland hardwoods and extensive woodlots",
        "Less common at feeders than Downy, prefers more forested settings"
      ],
      "note": "Separated from the very similar Downy Woodpecker by its longer bill (about as long as the head) and unspotted white outer tail feathers.",
      "groups": ["woodpecker"],
      "season": "Year-round resident",
      "records": 69,
      "months": [7, 1, 7, 14, 9, 3, 2, 3, 3, 9, 9, 9],
      "taxonId": 1651487,
      "ebird": "haiwoo",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Hairy woodpecker",
        "url": "https://en.wikipedia.org/wiki/Hairy_woodpecker",
        "summary": "The hairy woodpecker is a medium-sized woodpecker that is found over a large area of North America. It is approximately 250 mm (9.8 in) in length with a 380 mm (15 in) wingspan."
      }
    },
    "northern_flicker": {
      "name": "Northern Flicker",
      "sci": "Colaptes auratus",
      "family": "Picidae",
      "length": "11–12.5 in",
      "features": [
        "Brown, black-barred back distinct from other black-and-white Louisiana woodpeckers",
        "Black crescent bib on the upper breast and black-spotted underparts",
        "Bright yellow shafts on the underside of the wings and tail (eastern 'yellow-shafted' form), flashing in flight",
        "Gray crown with a red crescent on the nape; males show a black mustache stripe",
        "White rump patch, very conspicuous as the bird flies away; often feeds on the ground, especially on ants"
      ],
      "habitats": [
        "Open woodlands, forest edges, and clearings",
        "Parks, large lawns, and suburban yards",
        "Semi-open country with scattered trees"
      ],
      "groups": ["woodpecker"],
      "season": "Year-round resident (more in winter)",
      "records": 363,
      "months": [38, 37, 30, 46, 35, 28, 17, 15, 20, 51, 52, 30],
      "taxonId": 18236,
      "ebird": "norfli",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern flicker",
        "url": "https://en.wikipedia.org/wiki/Northern_flicker",
        "summary": "The northern flicker or common flicker is a medium-sized bird of the woodpecker family. It is native to most of North America, parts of Central America, Cuba, and the Cayman Islands, and is one of the few woodpecker species that migrate."
      }
    },
    "yellow_bellied_sapsucker": {
      "name": "Yellow-bellied Sapsucker",
      "sci": "Sphyrapicus varius",
      "family": "Picidae",
      "length": "7.5–8.5 in",
      "features": [
        "Red forehead patch bordered by bold black-and-white striped face pattern",
        "Males also show a red throat; females have a white throat",
        "Pale yellowish wash on the belly, often subtle",
        "Long white wing stripe visible at rest and in flight",
        "Drills neat horizontal rows of small sap wells in tree bark, which it revisits to feed on sap and trapped insects"
      ],
      "habitats": [
        "Mixed and deciduous woodlands, especially during winter in Louisiana",
        "Orchards, parks, and wooded suburban yards",
        "Trees with existing sap-well rows (pines, maples, and many hardwoods)"
      ],
      "note": "A winter resident/migrant in Louisiana rather than a breeder; look for its face stripes and the telltale rows of drilled sap wells as the best confirming sign.",
      "groups": ["woodpecker"],
      "season": "Winter resident",
      "records": 586,
      "months": [113, 67, 64, 31, 4, 1, 3, 3, 5, 108, 110, 122],
      "taxonId": 18463,
      "ebird": "yebsap",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Yellow-bellied sapsucker",
        "url": "https://en.wikipedia.org/wiki/Yellow-bellied_sapsucker",
        "summary": "The yellow-bellied sapsucker is a medium-sized woodpecker that breeds in Canada and the northeastern United States."
      }
    },
    "eastern_phoebe": {
      "name": "Eastern Phoebe",
      "sci": "Sayornis phoebe",
      "family": "Tyrannidae",
      "length": "7 in",
      "features": [
        "Constantly pumps/wags tail while perched",
        "Plain grayish-brown head and back with no strong wing bars",
        "All-dark bill",
        "Faint or absent eye-ring",
        "Slightly darker head than back giving a subtle hooded look"
      ],
      "habitats": [
        "Perches low near water, bridges, culverts, and building eaves",
        "Builds mud nests under bridges, porches, and eaves",
        "Found year-round in Louisiana, common in winter"
      ],
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 1153,
      "months": [232, 149, 45, 23, 23, 14, 5, 6, 22, 247, 291, 229],
      "taxonId": 17008,
      "ebird": "easpho",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern phoebe",
        "url": "https://en.wikipedia.org/wiki/Eastern_phoebe",
        "summary": "The eastern phoebe is a small passerine bird. The genus name Sayornis is constructed from the specific part of Charles Lucien Bonaparte's name for Say's phoebe, Muscicapa saya, and Ancient Greek ornis, \"bird\"."
      }
    },
    "great_crested_flycatcher": {
      "name": "Great Crested Flycatcher",
      "sci": "Myiarchus crinitus",
      "family": "Tyrannidae",
      "length": "8.5 in",
      "features": [
        "Lemon-yellow belly",
        "Rusty-orange edges in wings and tail",
        "Bushy, slightly ragged crest",
        "Gray throat and breast contrasting with yellow belly",
        "Large for a flycatcher, olive-brown above"
      ],
      "habitats": [
        "Forest canopy and edges, open woodlands",
        "Nests in tree cavities",
        "Summer breeder in Louisiana, often heard before seen (loud rolling 'wheeep' call)"
      ],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 646,
      "months": [1, 0, 12, 267, 181, 92, 37, 41, 37, 1, 0, 0],
      "taxonId": 16028,
      "ebird": "grcfly",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Great crested flycatcher",
        "url": "https://en.wikipedia.org/wiki/Great_crested_flycatcher",
        "summary": "The great crested flycatcher is a large insect-eating bird of the tyrant flycatcher family. It is the most widespread member of the genus Myiarchus in North America, and is found over most of the eastern and mid-western portions of the continent. It dwells mostly in the treetops and rarely is found on the ground."
      }
    },
    "eastern_kingbird": {
      "name": "Eastern Kingbird",
      "sci": "Tyrannus tyrannus",
      "family": "Tyrannidae",
      "length": "8.5 in",
      "features": [
        "Black above, clean white below",
        "Black tail with a crisp white terminal band",
        "Large blackish head with no visible crest",
        "Aggressively chases and mobs crows, hawks, and other large birds"
      ],
      "habitats": [
        "Open fields, fence lines, roadsides, and wetland edges",
        "Perches conspicuously on wires and treetops",
        "Summer breeder in Louisiana"
      ],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 1767,
      "months": [48, 25, 51, 562, 379, 218, 224, 142, 88, 126, 71, 56],
      "taxonId": 16782,
      "ebird": "easkin",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern kingbird",
        "url": "https://en.wikipedia.org/wiki/Eastern_kingbird",
        "summary": "The eastern kingbird is a large tyrant flycatcher native to the Americas. The bird is predominantly dark gray with white underbelly and pointed wings. Eastern kingbirds are conspicuous and are commonly found in open areas with scattered trees and bushes, where they perch while foraging for insects."
      }
    },
    "scissor_tailed_flycatcher": {
      "name": "Scissor-tailed Flycatcher",
      "sci": "Tyrannus forficatus",
      "family": "Tyrannidae",
      "length": "13 in (incl. tail)",
      "features": [
        "Extremely long, deeply forked pale gray tail with salmon-pink outer feathers",
        "Salmon-pink wash on flanks and underwing",
        "Pale gray head and back",
        "Unmistakable silhouette in flight"
      ],
      "habitats": [
        "Open pastures, prairies, and roadsides with scattered perches",
        "Common in western and central Louisiana, especially in summer",
        "Often perches on wires in loose groups"
      ],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 412,
      "months": [5, 12, 13, 53, 99, 65, 76, 48, 15, 104, 34, 9],
      "taxonId": 16783,
      "ebird": "sctfly",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Scissor-tailed flycatcher",
        "url": "https://en.wikipedia.org/wiki/Scissor-tailed_flycatcher",
        "summary": "The scissor-tailed flycatcher, known as swallow-tailed flycatcher or scissorstail, is a long-tailed insectivorous bird of the genus Tyrannus, whose members are collectively referred to as kingbirds. It is found in North and Central America, and is the state bird of Oklahoma."
      }
    },
    "loggerhead_shrike": {
      "name": "Loggerhead Shrike",
      "sci": "Lanius ludovicianus",
      "family": "Laniidae",
      "length": "9 in",
      "features": [
        "Gray back and crown, black wings and tail with white patches",
        "Bold black facial mask through the eye",
        "Hook-tipped, slightly heavy bill for a songbird",
        "Impales prey (insects, small vertebrates) on thorns or barbed wire"
      ],
      "habitats": [
        "Open country with scattered trees, fence lines, and wires",
        "Pastures, roadsides, and agricultural land",
        "Year-round resident in Louisiana"
      ],
      "note": "A predatory songbird sometimes mistaken for a mockingbird at a distance, but the black mask and hooked bill are diagnostic; mockingbirds lack the mask.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 742,
      "months": [105, 67, 58, 97, 63, 47, 40, 33, 34, 75, 92, 81],
      "taxonId": 12024,
      "ebird": "logshr",
      "status": {"louisiana": "S4", "iucn": "NT"},
      "wiki": {
        "title": "Loggerhead shrike",
        "url": "https://en.wikipedia.org/wiki/Loggerhead_shrike",
        "summary": "The loggerhead shrike is a passerine bird in the family Laniidae. It is the only member of the shrike family endemic to North America; the related northern shrike occurs north of its range; however, it is also found in Siberia."
      }
    },
    "white_eyed_vireo": {
      "name": "White-eyed Vireo",
      "sci": "Vireo griseus",
      "family": "Vireonidae",
      "length": "5 in",
      "features": [
        "Bold white iris in adults",
        "Yellow 'spectacles' (eye-ring and lores)",
        "Yellowish flanks",
        "Two white wing bars",
        "Skulks low in dense thickets and tangles"
      ],
      "habitats": [
        "Thick shrubby undergrowth, brushy fields, forest edges",
        "Common summer breeder and year-round resident in southern Louisiana"
      ],
      "note": "Juveniles and young birds can have dark eyes, not yet white — rely on the yellow spectacles and white wing bars to confirm identity in that case.",
      "groups": ["songbird"],
      "season": "Year-round resident (summer breeder, some winter)",
      "records": 783,
      "months": [19, 19, 102, 293, 99, 34, 32, 32, 66, 74, 24, 17],
      "taxonId": 17408,
      "ebird": "whevir",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "White-eyed vireo",
        "url": "https://en.wikipedia.org/wiki/White-eyed_vireo",
        "summary": "The white-eyed vireo is a small songbird of the family Vireonidae."
      }
    },
    "red_eyed_vireo": {
      "name": "Red-eyed Vireo",
      "sci": "Vireo olivaceus",
      "family": "Vireonidae",
      "length": "6 in",
      "features": [
        "Red iris in adults",
        "Gray cap bordered by a black-and-white eyebrow stripe",
        "Olive-green back, whitish underparts",
        "No wing bars",
        "Sings persistently, often all day, with short repeated phrases"
      ],
      "habitats": ["Deciduous forest canopy and mid-story", "Common summer breeder throughout wooded Louisiana"],
      "note": "Juveniles have brownish eyes rather than red, so use the gray cap and bold eyebrow stripe (not eye color alone) to distinguish from white-eyed vireo, which shows wing bars and yellow spectacles instead.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 324,
      "months": [0, 0, 3, 180, 69, 13, 11, 9, 41, 17, 1, 0],
      "taxonId": 891704,
      "ebird": "reevir1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Red-eyed vireo",
        "url": "https://en.wikipedia.org/wiki/Red-eyed_vireo",
        "summary": "The red-eyed vireo is a small American songbird. It is somewhat warbler-like but not closely related to the New World warblers (Parulidae). Common across its vast range, this species is not considered threatened by the IUCN."
      }
    },
    "blue_jay": {
      "name": "Blue Jay",
      "sci": "Cyanocitta cristata",
      "family": "Corvidae",
      "length": "11 in",
      "features": [
        "Bright blue upperparts with white underparts",
        "Prominent pointed crest",
        "Black necklace-like band across throat and neck",
        "Black-and-white barring in wings and tail"
      ],
      "habitats": [
        "Woodlands, suburbs, parks, and backyards with trees",
        "Common year-round resident throughout Louisiana",
        "Frequent visitor to bird feeders"
      ],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 1833,
      "months": [100, 112, 168, 503, 279, 140, 125, 114, 86, 118, 97, 109],
      "taxonId": 8229,
      "ebird": "blujay",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blue jay",
        "url": "https://en.wikipedia.org/wiki/Blue_jay",
        "summary": "The blue jay is a passerine bird in the family Corvidae, native to eastern North America. It lives in most of the eastern and central United States; some eastern populations may be migratory. Resident populations are also in Newfoundland, Canada; breeding populations are found across southern Canada."
      }
    },
    "american_crow": {
      "name": "American Crow",
      "sci": "Corvus brachyrhynchos",
      "family": "Corvidae",
      "length": "17.5 in",
      "features": [
        "Entirely glossy black plumage",
        "Fan-shaped tail in flight",
        "Heavy black bill",
        "Harsh, familiar 'caw-caw' call",
        "Often seen in flocks"
      ],
      "habitats": ["Open woodlands, farmland, urban and suburban areas", "Year-round resident throughout Louisiana"],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 394,
      "months": [31, 27, 51, 81, 42, 13, 20, 14, 19, 41, 28, 40],
      "taxonId": 8021,
      "ebird": "amecro",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American crow",
        "url": "https://en.wikipedia.org/wiki/American_crow",
        "summary": "The American crow is a large passerine bird species of the family Corvidae. It is a common bird found throughout much of North America, only absent from the tundra biome. The American crow is the New World counterpart to the carrion crow and the hooded crow of Eurasia, occupying similar ecological niches."
      }
    },
    "purple_martin": {
      "name": "Purple Martin",
      "sci": "Progne subis",
      "family": "Hirundinidae",
      "length": "7.5 in",
      "features": [
        "Largest North American swallow",
        "Males glossy blue-black overall",
        "Females and juveniles duller gray-brown below with a grayish collar",
        "Broad-chested with a slightly forked tail (less deeply forked than barn swallow)",
        "Nests colonially, almost always in human-provided martin houses or gourds"
      ],
      "habitats": [
        "Open areas near water and human dwellings with martin houses",
        "Summer breeder in Louisiana, arrives early spring"
      ],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 575,
      "months": [4, 32, 75, 196, 111, 87, 64, 17, 12, 1, 0, 0],
      "taxonId": 11867,
      "ebird": "purmar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Purple martin",
        "url": "https://en.wikipedia.org/wiki/Purple_martin",
        "summary": "The purple martin is a passerine bird in the swallow family Hirundinidae. It is the largest swallow in North America. They breed across the eastern United States and southeastern Canada, as well as the coastal Pacific Northwest, Baja California, Arizona, and New Mexico."
      }
    },
    "barn_swallow": {
      "name": "Barn Swallow",
      "sci": "Hirundo rustica",
      "family": "Hirundinidae",
      "length": "6.75 in",
      "features": [
        "Deeply forked 'swallow tail' with long streamers",
        "Rusty-orange throat and forehead",
        "Buffy-orange underparts",
        "Steel-blue glossy back",
        "Graceful, low, swooping flight over fields and water"
      ],
      "habitats": [
        "Open farmland, fields, and water edges",
        "Builds cup-shaped mud nests under eaves, bridges, and barn rafters",
        "Common summer breeder in Louisiana"
      ],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 754,
      "months": [0, 5, 61, 260, 170, 115, 97, 48, 40, 18, 5, 4],
      "taxonId": 11901,
      "ebird": "barswa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Barn swallow",
        "url": "https://en.wikipedia.org/wiki/Barn_swallow",
        "summary": "The barn swallow is the most widespread species of swallow in the world, occurring on all continents, with vagrants reported even in Antarctica. It is a distinctive passerine bird with blue upperparts and a long, deeply forked tail."
      }
    },
    "carolina_chickadee": {
      "name": "Carolina Chickadee",
      "sci": "Poecile carolinensis",
      "family": "Paridae",
      "length": "4.75 in",
      "features": [
        "Black cap and black bib on throat",
        "Clean white cheeks",
        "Small, compact body",
        "Gray back, buffy-white underparts",
        "Calls a rapid 'chick-a-dee-dee-dee'"
      ],
      "habitats": ["Deciduous and mixed woodlands, suburban yards, feeders", "Year-round resident throughout Louisiana"],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 1604,
      "months": [196, 175, 159, 356, 172, 66, 56, 47, 84, 83, 133, 152],
      "taxonId": 144814,
      "ebird": "carchi",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Carolina chickadee",
        "url": "https://en.wikipedia.org/wiki/Carolina_chickadee",
        "summary": "The Carolina chickadee is a small, non-migratory passerine bird in the tit family Paridae. It has a black cap and bib, and distinctive white cheeks. The bird looks extremely similar to the black-capped chickadee. It is largely found in the southeastern and central United States."
      }
    },
    "tufted_titmouse": {
      "name": "Tufted Titmouse",
      "sci": "Baeolophus bicolor",
      "family": "Paridae",
      "length": "6.5 in",
      "features": [
        "Prominent pointed gray crest",
        "Rusty-orange flanks",
        "Large dark eye on plain gray face",
        "Soft gray upperparts, whitish underparts"
      ],
      "habitats": ["Deciduous and mixed forests, suburban yards, feeders", "Year-round resident throughout Louisiana"],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 861,
      "months": [89, 84, 91, 201, 92, 48, 32, 21, 32, 48, 66, 86],
      "taxonId": 13632,
      "ebird": "tuftit",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Tufted titmouse",
        "url": "https://en.wikipedia.org/wiki/Tufted_titmouse",
        "summary": "The tufted titmouse is a small songbird native to eastern North America. The species belongs to the tit and chickadee family (Paridae). The black-crested titmouse, found from central and southern Texas southward, was originally included as a subspecies but now is considered a separate species, Baeolophus atricristatus."
      }
    },
    "white_breasted_nuthatch": {
      "name": "White-breasted Nuthatch",
      "sci": "Sitta carolinensis",
      "family": "Sittidae",
      "length": "5.75 in",
      "features": [
        "Walks headfirst down tree trunks",
        "White face and breast",
        "Blue-gray back",
        "Black cap (no black bib)",
        "Short tail, compact stocky body"
      ],
      "habitats": [
        "Mature deciduous and mixed woodlands",
        "Year-round resident in Louisiana, generally in forested uplands"
      ],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 89,
      "months": [13, 15, 12, 5, 7, 3, 5, 5, 4, 6, 5, 18],
      "taxonId": 14801,
      "ebird": "whbnut",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "White-breasted nuthatch",
        "url": "https://en.wikipedia.org/wiki/White-breasted_nuthatch",
        "summary": "The white-breasted nuthatch is a species of bird in the nuthatch family Sittidae. It is a medium-sized nuthatch, measuring approximately 15.5 cm (6.1 in) in length."
      }
    },
    "brown_headed_nuthatch": {
      "name": "Brown-headed Nuthatch",
      "sci": "Sitta pusilla",
      "family": "Sittidae",
      "length": "4.25 in",
      "features": [
        "Tiny size",
        "Brown cap (not black)",
        "Blue-gray back, whitish underparts",
        "Squeaky, rubber-duck-like call",
        "Climbs pine trunks and branches, often in small chattering groups"
      ],
      "habitats": ["Pine and pine-hardwood woodlands specifically", "Year-round resident in Louisiana pine forests"],
      "note": "Closely tied to pine habitat — if in an oak/hardwood stand with no pines nearby, look more carefully at white-breasted nuthatch instead.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 207,
      "months": [21, 24, 20, 49, 14, 10, 5, 6, 9, 19, 25, 18],
      "taxonId": 14825,
      "ebird": "bnhnut",
      "status": {"louisiana": "S5", "iucn": "LC"},
      "wiki": {
        "title": "Brown-headed nuthatch",
        "url": "https://en.wikipedia.org/wiki/Brown-headed_nuthatch",
        "summary": "The brown-headed nuthatch is a small songbird endemic to pine forests throughout the Southeastern United States."
      }
    },
    "carolina_wren": {
      "name": "Carolina Wren",
      "sci": "Thryothorus ludovicianus",
      "family": "Troglodytidae",
      "length": "5.5 in",
      "features": [
        "Warm reddish-brown upperparts",
        "Bold white eyebrow stripe (supercilium)",
        "Buffy-orange underparts",
        "Often cocks tail upward",
        "Loud, ringing 'teakettle-teakettle-teakettle' song"
      ],
      "habitats": [
        "Dense thickets, brush piles, gardens, woodland understory",
        "Year-round resident throughout Louisiana, common near homes"
      ],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 1999,
      "months": [141, 157, 218, 526, 250, 120, 120, 103, 100, 105, 131, 117],
      "taxonId": 7513,
      "ebird": "carwre",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Carolina wren",
        "url": "https://en.wikipedia.org/wiki/Carolina_wren",
        "summary": "The Carolina wren is a species of wren common in the eastern United States, the extreme south of Ontario, Canada, the northeast and southeast of Mexico, and into northern Central America."
      }
    },
    "eastern_bluebird": {
      "name": "Eastern Bluebird",
      "sci": "Sialia sialis",
      "family": "Turdidae",
      "length": "6.3–8.3 in",
      "features": [
        "Blue back, head, and wings",
        "Rusty-orange throat and breast",
        "White belly and undertail",
        "Large dark eye, thin bill",
        "Often perches upright on wires or fence posts"
      ],
      "habitats": [
        "Open fields and pastures with scattered trees",
        "Fence lines, golf courses, and rural roadsides",
        "Nest boxes and old woodpecker cavities near open ground"
      ],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 1826,
      "months": [199, 189, 174, 436, 244, 107, 76, 44, 82, 96, 139, 138],
      "taxonId": 12942,
      "ebird": "easblu",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern bluebird",
        "url": "https://en.wikipedia.org/wiki/Eastern_bluebird",
        "summary": "The eastern bluebird is a small North American migratory thrush found in open woodlands, farmlands, and orchards."
      }
    },
    "american_robin": {
      "name": "American Robin",
      "sci": "Turdus migratorius",
      "family": "Turdidae",
      "length": "7.9–11 in",
      "features": [
        "Brick-orange breast and belly",
        "Gray-brown back and wings",
        "Dark blackish head, white eye-crescents",
        "Yellow bill",
        "Runs and stops on lawns while foraging"
      ],
      "habitats": [
        "Lawns, parks, and suburban yards",
        "Open woodlands and forest edges",
        "Large winter flocks in fruiting trees"
      ],
      "note": "Much larger than the sparrows and warblers in this batch; brick-orange breast distinguishes it from the paler, smaller eastern bluebird.",
      "groups": ["songbird"],
      "season": "Winter resident, local breeder",
      "records": 1423,
      "months": [170, 235, 222, 329, 181, 46, 52, 32, 17, 33, 57, 101],
      "taxonId": 12727,
      "ebird": "amerob",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American robin",
        "url": "https://en.wikipedia.org/wiki/American_robin",
        "summary": "The American robin is a migratory bird of the true thrush genus and Turdidae, the wider thrush family. It is named after the European robin because of its reddish-orange breast, though the two species are not closely related, with the European robin belonging to the Old World flycatcher family."
      }
    },
    "northern_mockingbird": {
      "name": "Northern Mockingbird",
      "sci": "Mimus polyglottos",
      "family": "Mimidae",
      "length": "8.0–10.2 in",
      "features": [
        "Gray above, pale gray-white below",
        "Large white wing patches flashed in flight",
        "Long tail with white outer feathers",
        "Yellow eye",
        "Mimics songs of other birds, often sings at night"
      ],
      "habitats": [
        "Suburban yards, parks, and hedgerows",
        "Open scrubby areas and roadsides",
        "Perches conspicuously atop shrubs or wires"
      ],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 3364,
      "months": [310, 319, 362, 797, 382, 197, 148, 132, 122, 240, 257, 278],
      "taxonId": 14886,
      "ebird": "normoc",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern mockingbird",
        "url": "https://en.wikipedia.org/wiki/Northern_mockingbird",
        "summary": "The northern mockingbird is a mockingbird commonly found in North America, of the family Mimidae. The species is also found in some parts of the Caribbean, as well as on the Hawaiian Islands."
      }
    },
    "gray_catbird": {
      "name": "Gray Catbird",
      "sci": "Dumetella carolinensis",
      "family": "Mimidae",
      "length": "8.3–9.4 in",
      "features": [
        "Slate-gray body overall",
        "Black cap",
        "Rusty-red undertail coverts",
        "Long tail, often cocked upward",
        "Cat-like mewing call"
      ],
      "habitats": [
        "Dense shrubs and thickets",
        "Woodland edges and tangled undergrowth",
        "Backyard hedges and brushy fencerows"
      ],
      "note": "Told from northern mockingbird by its uniform slate-gray color, black cap, and lack of white wing patches or white in the tail.",
      "groups": ["songbird"],
      "season": "Summer resident, some winter",
      "records": 566,
      "months": [42, 26, 27, 224, 60, 6, 12, 5, 16, 103, 35, 39],
      "taxonId": 14995,
      "ebird": "grycat",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Gray catbird",
        "url": "https://en.wikipedia.org/wiki/Gray_catbird",
        "summary": "The gray catbird, also spelled grey catbird, is a medium-sized North American and Central American perching bird of the mimid family. It is the only member of the \"catbird\" genus Dumetella."
      }
    },
    "brown_thrasher": {
      "name": "Brown Thrasher",
      "sci": "Toxostoma rufum",
      "family": "Mimidae",
      "length": "9.1–11.8 in",
      "features": [
        "Rich reddish-brown upperparts",
        "Heavy dark streaking on white-buff underparts",
        "Long, downcurved bill",
        "Bright yellow eye",
        "Two white wing bars"
      ],
      "habitats": [
        "Dense thickets and brushy woodland edges",
        "Hedgerows and overgrown fields",
        "Forages on the ground under cover, tossing leaf litter"
      ],
      "note": "Larger and more richly colored than a thrush; the long curved bill and yellow eye separate it from any sparrow.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 1035,
      "months": [55, 69, 98, 320, 171, 85, 57, 28, 50, 69, 38, 32],
      "taxonId": 14898,
      "ebird": "brnthr",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Brown thrasher",
        "url": "https://en.wikipedia.org/wiki/Brown_thrasher",
        "summary": "The brown thrasher, sometimes erroneously called the brown thrush or fox-coloured thrush, is a bird in the family Mimidae, which also includes the New World catbirds and mockingbirds."
      }
    },
    "yellow_rumped_warbler": {
      "name": "Yellow-rumped Warbler",
      "sci": "Setophaga coronata",
      "family": "Parulidae",
      "length": "4.7–5.9 in",
      "features": [
        "Bright yellow rump patch visible in all plumages",
        "Yellow patches on the sides",
        "Streaked gray-brown or bluish upperparts",
        "White throat (eastern 'Myrtle' form)",
        "Two white wing bars"
      ],
      "habitats": [
        "Woodland edges, thickets, and yaupon/wax myrtle stands",
        "Parks and gardens with berry-producing shrubs",
        "Mixed flocks in winter, often abundant"
      ],
      "note": "By far the most common and widespread winter warbler in Louisiana; the yellow rump is diagnostic even on drab, dull winter birds.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 1887,
      "months": [483, 349, 250, 111, 2, 0, 0, 1, 0, 88, 302, 413],
      "taxonId": 145245,
      "ebird": "yerwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Yellow-rumped warbler",
        "url": "https://en.wikipedia.org/wiki/Yellow-rumped_warbler",
        "summary": "The yellow-rumped warbler is a North American bird species that can be commonly observed all across the continent."
      }
    },
    "common_yellowthroat": {
      "name": "Common Yellowthroat",
      "sci": "Geothlypis trichas",
      "family": "Parulidae",
      "length": "4.3–5.1 in",
      "features": [
        "Male: bold black facial mask bordered above by white or gray",
        "Bright yellow throat and breast",
        "Olive-brown back, wings, and tail",
        "Female lacks the mask, plainer face with faint eye-ring",
        "Skulking, low-foraging habit"
      ],
      "habitats": [
        "Marshes, wet brushy fields, and cattail stands",
        "Damp thickets along ditches and pond edges",
        "Dense low vegetation near water"
      ],
      "note": "Female lacks the black mask and can be confused with other plain warblers, but the yellow throat and marsh/brush habitat help confirm ID.",
      "groups": ["songbird"],
      "season": "Year-round resident (summer breeder, winters in south)",
      "records": 700,
      "months": [30, 19, 19, 96, 46, 5, 18, 6, 161, 302, 28, 23],
      "taxonId": 9721,
      "ebird": "comyel",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Common yellowthroat",
        "url": "https://en.wikipedia.org/wiki/Common_yellowthroat",
        "summary": "The common yellowthroat is a New World warbler. It is an abundant breeder in North America, ranging from southern Canada to central Mexico. In the northern parts of its range the birds are migratory, wintering in the southern parts of the breeding range, Central America and the West Indies."
      }
    },
    "pine_warbler": {
      "name": "Pine Warbler",
      "sci": "Setophaga pinus",
      "family": "Parulidae",
      "length": "5.1–5.9 in",
      "features": [
        "Plain olive-yellow upperparts",
        "Dull yellow throat and breast, whitish belly",
        "Two bold white wing bars",
        "No strong facial pattern, faint eye-ring",
        "Musical, sustained trill song"
      ],
      "habitats": [
        "Pine and mixed pine-hardwood forests",
        "Stays high in pines, often overlooked among pine needles",
        "Present year-round in Louisiana, including winter"
      ],
      "note": "The plainest-faced warbler in this group; strong association with pine trees and lack of streaking separate it from yellow-throated warbler and yellow-rumped warbler.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 949,
      "months": [221, 133, 42, 71, 52, 24, 12, 18, 46, 83, 132, 186],
      "taxonId": 145244,
      "ebird": "pinwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Pine warbler",
        "url": "https://en.wikipedia.org/wiki/Pine_warbler",
        "summary": "The pine warbler is a small songbird of the New World warbler family Parulidae. It is a permanent resident in the southeastern United States and also breeds in southeastern Canada and the northeastern United States, where it is migratory."
      }
    },
    "prothonotary_warbler": {
      "name": "Prothonotary Warbler",
      "sci": "Protonotaria citrea",
      "family": "Parulidae",
      "length": "5.1–5.5 in",
      "features": [
        "Brilliant golden-yellow head, throat, and underparts",
        "Blue-gray wings and tail, no wing bars",
        "No streaking anywhere on body",
        "Large dark eye, stout black bill",
        "Loud, ringing 'sweet-sweet-sweet-sweet' song"
      ],
      "habitats": [
        "Bottomland hardwood swamps and flooded forests",
        "Nests in tree cavities and snags directly over standing water",
        "Bayous and sluggish wooded streams"
      ],
      "note": "The only eastern warbler that nests in cavities over water; its all-golden head and body with blue-gray wings are unmistakable in Louisiana's swamps.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 1169,
      "months": [2, 0, 141, 524, 259, 141, 50, 42, 33, 2, 0, 0],
      "taxonId": 10729,
      "ebird": "prowar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Prothonotary warbler",
        "url": "https://en.wikipedia.org/wiki/Prothonotary_warbler",
        "summary": "The prothonotary warbler is a small songbird of the New World warbler family. It is named for its plumage, which resembles the yellow robes once worn by papal clerks in the Roman Catholic Church."
      }
    },
    "yellow_throated_warbler": {
      "name": "Yellow-throated Warbler",
      "sci": "Setophaga dominica",
      "family": "Parulidae",
      "length": "4.7–5.3 in",
      "features": [
        "Bright yellow throat and upper breast",
        "Black-and-white streaked sides and flanks",
        "Black-and-white facial pattern with white supercilium and crescent below eye",
        "Gray back, no olive tones",
        "Forages by creeping along tree trunks and branches"
      ],
      "habitats": [
        "Tall pines, bald cypress, and sycamores",
        "Bottomland forests and riverside trees",
        "Forages methodically along bark, unlike most foliage-gleaning warblers"
      ],
      "note": "Bark-foraging habit and sharply contrasting yellow throat against black-and-white streaked sides distinguish it from pine warbler and common yellowthroat.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 221,
      "months": [21, 18, 53, 51, 16, 2, 1, 14, 28, 19, 11, 18],
      "taxonId": 145246,
      "ebird": "yetwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Yellow-throated warbler",
        "url": "https://en.wikipedia.org/wiki/Yellow-throated_warbler",
        "summary": "The yellow-throated warbler is a small migratory songbird species in the New World warbler family (Parulidae) found in temperate North America."
      }
    },
    "northern_parula": {
      "name": "Northern Parula",
      "sci": "Setophaga americana",
      "family": "Parulidae",
      "length": "4.3–4.7 in",
      "features": [
        "Tiny size, blue-gray back",
        "Yellow-green patch on the upper back",
        "Yellow throat and breast crossed by a dark breast band (bolder in males)",
        "White eye crescents",
        "Two white wing bars"
      ],
      "habitats": [
        "Mature forests with Spanish moss, especially bottomland hardwoods and swamps",
        "Nests within clumps of Spanish moss",
        "Forages high in the canopy"
      ],
      "note": "One of the smallest warblers in Louisiana; the two-toned back patch and dark breast band separate it from yellow-throated warbler and common yellowthroat.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 555,
      "months": [3, 3, 180, 187, 73, 27, 9, 10, 30, 54, 8, 2],
      "taxonId": 145233,
      "ebird": "norpar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern parula",
        "url": "https://en.wikipedia.org/wiki/Northern_parula",
        "summary": "The northern parula is a small New World warbler. It is migratory and breeds in eastern North America from southern Canada to Florida."
      }
    },
    "american_redstart": {
      "name": "American Redstart",
      "sci": "Setophaga ruticilla",
      "family": "Parulidae",
      "length": "4.3–5.5 in",
      "features": [
        "Male: black overall with bold orange patches on wings, tail, and sides",
        "Female/immature: gray-olive with yellow patches instead of orange",
        "White belly",
        "Constantly fans and droops tail while foraging",
        "Active, flycatching foraging style"
      ],
      "habitats": [
        "Deciduous woodlands and forest edges, especially with dense understory",
        "Riparian thickets during migration",
        "Common spring and fall migrant, some breed in north Louisiana"
      ],
      "note": "The constant tail-fanning behavior is diagnostic even when the bold black-and-orange male plumage isn't fully visible; females/immatures show the same pattern in yellow.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 262,
      "months": [1, 1, 0, 63, 56, 1, 0, 4, 52, 124, 4, 0],
      "taxonId": 10247,
      "ebird": "amered",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American redstart",
        "url": "https://en.wikipedia.org/wiki/American_redstart",
        "summary": "The American redstart is a New World warbler. It is only distantly related to the Old World (common) redstart, with both belonging to the order Passeriformes."
      }
    },
    "chipping_sparrow": {
      "name": "Chipping Sparrow",
      "sci": "Spizella passerina",
      "family": "Passerellidae",
      "length": "4.7–5.9 in",
      "features": [
        "Bright rusty crown (breeding adults)",
        "White eyebrow stripe (supercilium)",
        "Black eyeline through the eye",
        "Plain unstreaked gray breast",
        "Small, slim sparrow with a notched tail"
      ],
      "habitats": [
        "Open woodlands, lawns, and parks with scattered trees",
        "Pine woods and suburban yards, often in small flocks",
        "Common winter resident across Louisiana"
      ],
      "note": "Winter birds show a duller, streakier crown than breeding adults but retain the black eyeline and plain gray breast that separate them from white-throated sparrow.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 526,
      "months": [116, 91, 72, 24, 13, 5, 2, 3, 8, 14, 86, 110],
      "taxonId": 9135,
      "ebird": "chispa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Chipping sparrow",
        "url": "https://en.wikipedia.org/wiki/Chipping_sparrow",
        "summary": "The chipping sparrow is a species of New World sparrow, a passerine bird in the family Passerellidae. It is widespread, fairly tame, and common across most of its North American range."
      }
    },
    "song_sparrow": {
      "name": "Song Sparrow",
      "sci": "Melospiza melodia",
      "family": "Passerellidae",
      "length": "4.7–6.7 in",
      "features": [
        "Heavy dark streaking on a white-buff breast",
        "Streaks converge into a central dark breast spot",
        "Gray face with rusty stripes and a gray eyebrow",
        "Long, rounded tail, pumped in flight",
        "Rich, variable, melodious song"
      ],
      "habitats": [
        "Brushy field edges, marshes, and hedgerows",
        "Streamside thickets and weedy ditches",
        "Common winter resident, especially near water"
      ],
      "note": "The central breast spot is a reliable mark separating it from the finer, more even streaking of savannah sparrow.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 343,
      "months": [80, 55, 30, 0, 0, 0, 0, 0, 0, 20, 87, 88],
      "taxonId": 9100,
      "ebird": "sonspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Song sparrow",
        "url": "https://en.wikipedia.org/wiki/Song_sparrow",
        "summary": "The song sparrow is a medium-sized New World sparrow. Among the native sparrows in North America, it is easily one of the most abundant, variable, and adaptable species."
      }
    },
    "white_throated_sparrow": {
      "name": "White-throated Sparrow",
      "sci": "Zonotrichia albicollis",
      "family": "Passerellidae",
      "length": "6.3–7.1 in",
      "features": [
        "Crisp white throat patch bordered by a dark malar stripe",
        "Small yellow spot between the eye and bill (lores)",
        "Bold black-and-white or duller tan-and-brown head stripes",
        "Plain grayish unstreaked breast",
        "Often gives a whistled 'oh-sweet-Canada-Canada' song"
      ],
      "habitats": [
        "Woodland edges and brushy undergrowth",
        "Backyard feeders and thickets in winter",
        "Abundant winter resident across Louisiana, absent in summer"
      ],
      "note": "Larger than chipping sparrow with a distinct white throat bib and yellow lores; the tan-striped morph can look drab but the throat and lore spot remain visible.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 721,
      "months": [176, 124, 85, 77, 3, 0, 0, 0, 0, 16, 118, 154],
      "taxonId": 9184,
      "ebird": "whtspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "White-throated sparrow",
        "url": "https://en.wikipedia.org/wiki/White-throated_sparrow",
        "summary": "The white-throated sparrow is a passerine bird of the New World sparrow family Passerellidae. It breeds in northern North America and winters in the southern United States."
      }
    },
    "savannah_sparrow": {
      "name": "Savannah Sparrow",
      "sci": "Passerculus sandwichensis",
      "family": "Passerellidae",
      "length": "4.3–5.9 in",
      "features": [
        "Fine, even dark streaking across a white breast",
        "Notched (slightly forked) short tail",
        "Often a yellowish spot in front of the eye (variable, not always present)",
        "Pinkish legs",
        "Flushes low and fast from grass, then drops back down"
      ],
      "habitats": [
        "Open grassy fields, pastures, and airports",
        "Coastal prairies and weedy agricultural fields",
        "Winter resident, favors open ground over brushy cover"
      ],
      "note": "The yellow loral spot is variable and not diagnostic alone; combined with fine even streaking, a notched tail, and open grassland habitat it separates this species from song sparrow.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 1118,
      "months": [222, 134, 123, 114, 8, 0, 0, 0, 1, 141, 207, 219],
      "taxonId": 9981,
      "ebird": "savspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Savannah sparrow",
        "url": "https://en.wikipedia.org/wiki/Savannah_sparrow",
        "summary": "The Savannah sparrow is a small New World sparrow that is the only member of the genus Passerculus. It is a widespread and abundant species that occupies open grassland habitats in North America."
      }
    },
    "eastern_towhee": {
      "name": "Eastern Towhee",
      "sci": "Pipilo erythrophthalmus",
      "family": "Passerellidae",
      "length": "6.8–8.2 in",
      "features": [
        "Male: bold black hood, back, wings, and tail",
        "Rufous-orange flanks",
        "White belly",
        "Red eye",
        "Female shows the identical pattern in brown instead of black"
      ],
      "habitats": [
        "Brushy thickets, woodland edges, and overgrown fields",
        "Understory of pine and mixed forests",
        "Forages on the ground, scratching noisily in leaf litter with both feet"
      ],
      "note": "Much larger and more boldly patterned than the true sparrows in this batch; often heard before seen due to loud 'drink-your-tea' song or noisy ground-scratching.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 269,
      "months": [23, 37, 31, 57, 32, 18, 18, 6, 2, 5, 19, 26],
      "taxonId": 9424,
      "ebird": "eastow",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern towhee",
        "url": "https://en.wikipedia.org/wiki/Eastern_towhee",
        "summary": "The eastern towhee, also known as chewink, joree, or joree bird, is a large New World sparrow. The taxonomy of the towhees has been under debate in recent decades, and formerly this bird and the spotted towhee were considered a single species, the rufous-sided towhee."
      }
    },
    "northern_cardinal": {
      "name": "Northern Cardinal",
      "sci": "Cardinalis cardinalis",
      "family": "Cardinalidae",
      "length": "8.3–9.3 in",
      "features": [
        "Male entirely bright red with a black face mask around the bill and eyes",
        "Prominent pointed crest on the head",
        "Thick, cone-shaped red-orange bill",
        "Female buffy-brown overall with reddish tinges in the crest, wings, and tail",
        "Female's bill is also reddish-orange"
      ],
      "habitats": [
        "Woodland edges and thickets",
        "Suburban yards, gardens, and feeders",
        "Shrubby understory year-round resident"
      ],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 4368,
      "months": [392, 319, 458, 991, 500, 254, 229, 231, 371, 378, 184, 272],
      "taxonId": 9083,
      "ebird": "norcar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern cardinal",
        "url": "https://en.wikipedia.org/wiki/Northern_cardinal",
        "summary": "The northern cardinal, also commonly known as the common cardinal, red cardinal, or simply cardinal, is a bird in the genus Cardinalis."
      }
    },
    "blue_grosbeak": {
      "name": "Blue Grosbeak",
      "sci": "Passerina caerulea",
      "family": "Cardinalidae",
      "length": "5.9–7.5 in",
      "features": [
        "Male deep blue overall with two chestnut-brown wing bars",
        "Very large, thick silver-gray conical bill (noticeably bigger than indigo bunting's)",
        "Female warm cinnamon-brown with buffy wing bars",
        "Larger and bulkier than indigo bunting"
      ],
      "habitats": ["Brushy fields and hedgerows", "Overgrown pastures and roadside thickets", "Shrubby edges in summer"],
      "note": "Often confused with indigo bunting — the blue grosbeak's much larger, thicker bill and chestnut wing bars are the key differences.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 376,
      "months": [3, 0, 0, 200, 37, 23, 28, 9, 46, 43, 11, 1],
      "taxonId": 73155,
      "ebird": "blugrb1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blue grosbeak",
        "url": "https://en.wikipedia.org/wiki/Blue_grosbeak",
        "summary": "The blue grosbeak is a medium-sized North American passerine bird in the cardinal family Cardinalidae. It is mainly migratory, wintering in Central America and breeding in northern Mexico and the southern United States. The male is blue with two brown wing bars."
      }
    },
    "painted_bunting": {
      "name": "Painted Bunting",
      "sci": "Passerina ciris",
      "family": "Cardinalidae",
      "length": "4.7–5.1 in",
      "features": [
        "Male has a blue head, red underparts and rump, and a green back — often called the most colorful songbird in North America",
        "Female and immatures are uniformly bright yellow-green overall with no streaking",
        "Small, thick conical bill",
        "Fairly secretive, often stays low in dense cover"
      ],
      "habitats": ["Brushy thickets and scrubby edges", "Hedgerows and overgrown fields", "Coastal scrub in summer"],
      "note": "No other small Louisiana songbird is as uniformly lime-green as female/immature painted buntings.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 625,
      "months": [16, 4, 8, 266, 162, 62, 55, 28, 21, 16, 4, 13],
      "taxonId": 10224,
      "ebird": "paibun",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Painted bunting",
        "url": "https://en.wikipedia.org/wiki/Painted_bunting",
        "summary": "The painted bunting is a species of bird in the cardinal family, Cardinalidae. It is native to North America. The bright plumage of the male develops beginning in the second year of life; in the first year, they can be distinguished from the female only by close inspection."
      }
    },
    "indigo_bunting": {
      "name": "Indigo Bunting",
      "sci": "Passerina cyanea",
      "family": "Cardinalidae",
      "length": "4.7–5.1 in",
      "features": [
        "Male bright, uniform blue all over with no wing bars",
        "Smaller and slimmer than blue grosbeak with a noticeably smaller bill",
        "Female plain warm brown overall, sometimes with faint blurry streaking below",
        "Often sings from an exposed high perch"
      ],
      "habitats": [
        "Woodland edges and overgrown fields",
        "Roadsides and brushy clearings",
        "Second-growth habitat in summer"
      ],
      "note": "Told from blue grosbeak by its smaller size, smaller bill, and lack of chestnut wing bars.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 955,
      "months": [3, 3, 9, 478, 131, 56, 47, 18, 35, 194, 34, 3],
      "taxonId": 10227,
      "ebird": "indbun",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Indigo bunting",
        "url": "https://en.wikipedia.org/wiki/Indigo_bunting",
        "summary": "The indigo bunting is a small seed-eating bird in the cardinal family, Cardinalidae. It is migratory, ranging from southern Canada to northern Florida during the breeding season, and from southern Florida to northern South America during the winter. It often migrates by night, using the stars to navigate."
      }
    },
    "summer_tanager": {
      "name": "Summer Tanager",
      "sci": "Piranga rubra",
      "family": "Cardinalidae",
      "length": "6.7–7.5 in",
      "features": [
        "Male entirely rosy-red overall with no black in the wings",
        "Female and immature male mustard-yellow to orange overall",
        "Large, pale, slightly bulbous bill",
        "No crest, unlike northern cardinal"
      ],
      "habitats": [
        "Open woodlands and forest edges",
        "Pine and oak woods in summer",
        "Tall shade trees in parks and neighborhoods"
      ],
      "note": "Told from the male northern cardinal by lacking a crest and black face mask; scarlet tanager (with black wings) is only a rare migrant here.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 953,
      "months": [20, 11, 7, 483, 178, 46, 33, 35, 79, 86, 19, 9],
      "taxonId": 9915,
      "ebird": "sumtan",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Summer tanager",
        "url": "https://en.wikipedia.org/wiki/Summer_tanager",
        "summary": "The summer tanager is a medium-sized American songbird. Formerly placed in the tanager family (Thraupidae), it and other members of its genus are now classified in the cardinal family (Cardinalidae). The species's plumage and vocalizations are similar to other members of the cardinal family."
      }
    },
    "red_winged_blackbird": {
      "name": "Red-winged Blackbird",
      "sci": "Agelaius phoeniceus",
      "family": "Icteridae",
      "length": "6.7–9.1 in",
      "features": [
        "Male glossy black with red-and-yellow shoulder patches (epaulets), sometimes hidden and showing only as a thin yellow line",
        "Female heavily brown-streaked overall, sparrow-like in appearance",
        "Sharp, pointed, conical bill",
        "Males often perch conspicuously on cattails or wires while singing"
      ],
      "habitats": [
        "Freshwater and brackish marshes",
        "Wet fields, ditches, and pond edges",
        "Agricultural fields, especially in winter flocks"
      ],
      "note": "Female red-winged blackbirds are frequently mistaken for large sparrows — look for the streaky brown body paired with a thick blackbird-type bill and marshy habitat.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 2399,
      "months": [186, 247, 309, 708, 331, 175, 155, 44, 12, 82, 106, 131],
      "taxonId": 9744,
      "ebird": "rewbla",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Red-winged blackbird",
        "url": "https://en.wikipedia.org/wiki/Red-winged_blackbird",
        "summary": "The red-winged blackbird is a passerine bird of the family Icteridae found in most of North America and much of Central America."
      }
    },
    "common_grackle": {
      "name": "Common Grackle",
      "sci": "Quiscalus quiscula",
      "family": "Icteridae",
      "length": "11–13.4 in",
      "features": [
        "Long, wedge- or keel-shaped tail",
        "Iridescent bronze-purple body sheen in good light",
        "Pale yellow eyes",
        "Long, slightly down-curved black bill"
      ],
      "habitats": [
        "Open woodlands, farmland, and lawns",
        "Suburban yards and parks",
        "Found statewide, including well inland"
      ],
      "note": "Similar to boat-tailed grackle but smaller with a less deeply keeled tail; found in a much wider range of inland habitats.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 600,
      "months": [51, 52, 78, 186, 113, 43, 19, 12, 10, 21, 17, 18],
      "taxonId": 9602,
      "ebird": "comgra",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Common grackle",
        "url": "https://en.wikipedia.org/wiki/Common_grackle",
        "summary": "The common grackle is an icterid bird found in large numbers through much of North America. It was first described in 1758 by Carl Linnaeus and has three officially recognized subspecies. Adult common grackles have a long and dark bill, pale yellow eyes, and a long tail."
      }
    },
    "boat_tailed_grackle": {
      "name": "Boat-tailed Grackle",
      "sci": "Quiscalus major",
      "family": "Icteridae",
      "length": "14.5–16.5 in (male larger)",
      "features": [
        "Very long, deeply V-keeled boat-shaped tail",
        "Larger and heavier than common grackle",
        "Male glossy black overall; female warm brown with a duller tail",
        "Dark eyes in Louisiana birds (unlike pale-eyed Atlantic coast populations)"
      ],
      "habitats": [
        "Coastal salt and brackish marshes",
        "Gulf Coast beaches and estuaries",
        "Rarely found far from coastal habitat"
      ],
      "note": "Best separated from common grackle by larger size, deeper tail keel, and strong association with coastal marsh habitat.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 767,
      "months": [49, 52, 114, 210, 78, 41, 26, 15, 32, 86, 61, 56],
      "taxonId": 9601,
      "ebird": "botgra",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Boat-tailed grackle",
        "url": "https://en.wikipedia.org/wiki/Boat-tailed_grackle",
        "summary": "The boat-tailed grackle is a passerine bird of the family Icteridae found as a permanent resident on the coasts of the Southeastern and Mid-Atlantic United States."
      }
    },
    "brown_headed_cowbird": {
      "name": "Brown-headed Cowbird",
      "sci": "Molothrus ater",
      "family": "Icteridae",
      "length": "6.3–8.7 in",
      "features": [
        "Male has a glossy black body with a contrasting solid brown head",
        "Female plain grayish-brown overall with no strong markings",
        "Short, finch-like conical bill (thicker than other blackbirds)",
        "Often seen foraging on the ground near livestock"
      ],
      "habitats": [
        "Pastures and agricultural fields",
        "Woodland edges near open ground",
        "Feeders and lawns in mixed flocks"
      ],
      "note": "A brood parasite — females lay their eggs in the nests of other songbird species rather than raising their own young.",
      "groups": ["songbird"],
      "season": "Year-round resident (more in winter)",
      "records": 907,
      "months": [61, 103, 116, 310, 140, 74, 55, 12, 3, 21, 27, 23],
      "taxonId": 10373,
      "ebird": "bnhcow",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Brown-headed cowbird",
        "url": "https://en.wikipedia.org/wiki/Brown-headed_cowbird",
        "summary": "The brown-headed cowbird is a small, obligate brood parasitic icterid native to temperate and subtropical North America. It is a permanent resident in the southern parts of its range; northern birds migrate to the southern United States and Mexico in winter, returning to their summer habitat around March or April."
      }
    },
    "eastern_meadowlark": {
      "name": "Eastern Meadowlark",
      "sci": "Sturnella magna",
      "family": "Icteridae",
      "length": "7.5–10.2 in",
      "features": [
        "Bright yellow breast with a bold black V-shaped necklace",
        "Streaky brown-and-black back for camouflage in grass",
        "White outer tail feathers flash conspicuously in flight",
        "Walks on the ground rather than hopping"
      ],
      "habitats": ["Open pastures and hayfields", "Grasslands and prairies", "Agricultural fields with short grass"],
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 375,
      "months": [60, 37, 41, 61, 40, 20, 12, 7, 3, 23, 39, 42],
      "taxonId": 9528,
      "ebird": "easmea",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Eastern meadowlark",
        "url": "https://en.wikipedia.org/wiki/Eastern_meadowlark",
        "summary": "The eastern meadowlark is a medium-sized icterid bird, very similar in appearance to its sister species, the western meadowlark. It occurs from eastern North America to northern South America, where it is also most widespread in the east."
      }
    },
    "baltimore_oriole": {
      "name": "Baltimore Oriole",
      "sci": "Icterus galbula",
      "family": "Icteridae",
      "length": "6.7–8.7 in",
      "features": [
        "Male flame-orange and black with a solid black head and white-edged wing bars",
        "Female and immature duller yellow-orange with olive-brown wings",
        "Sharp, straight, pointed bill",
        "Builds a distinctive hanging, woven pouch nest"
      ],
      "habitats": [
        "Tall deciduous trees along woodland edges",
        "Parks and shade trees in towns",
        "Mainly a spring/fall migrant in Louisiana"
      ],
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 329,
      "months": [13, 12, 6, 185, 46, 9, 8, 11, 29, 9, 1, 13],
      "taxonId": 9346,
      "ebird": "balori",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Baltimore oriole",
        "url": "https://en.wikipedia.org/wiki/Baltimore_oriole",
        "summary": "The Baltimore oriole is a small icterid blackbird common in eastern North America as a migratory breeding bird. It received its common name from the resemblance of the male's colors to those on the coat-of-arms of 17th-century Lord Baltimore."
      }
    },
    "american_goldfinch": {
      "name": "American Goldfinch",
      "sci": "Spinus tristis",
      "family": "Fringillidae",
      "length": "4.3–5.1 in",
      "features": [
        "Breeding male bright lemon-yellow with a black cap and black wings with white markings",
        "Winter birds and females duller olive-yellow overall",
        "Small, thin, sharply pointed conical bill",
        "Distinctive undulating, roller-coaster flight, often calling in flight"
      ],
      "habitats": [
        "Weedy fields and meadows with seed heads",
        "Backyard thistle and sunflower feeders",
        "Open areas with brushy edges"
      ],
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 669,
      "months": [290, 146, 44, 32, 1, 0, 0, 0, 1, 0, 47, 123],
      "taxonId": 145310,
      "ebird": "amegfi",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American goldfinch",
        "url": "https://en.wikipedia.org/wiki/American_goldfinch",
        "summary": "The American goldfinch is a small North American bird in the finch family. It is migratory, ranging from mid-Alberta to North Carolina during the breeding season, and from just south of the Canada–United States border to Mexico during the winter."
      }
    },
    "european_starling": {
      "name": "European Starling",
      "sci": "Sturnus vulgaris",
      "family": "Sturnidae",
      "length": "7.9–9.1 in",
      "features": [
        "Glossy black plumage with iridescent green-purple sheen",
        "Covered in pale spangled speckling, especially in winter",
        "Bright yellow bill in breeding season, duller in winter",
        "Short, square tail and triangular-shaped wings in flight",
        "Walks with a purposeful strut rather than hopping"
      ],
      "habitats": [
        "Cities, farms, and suburban areas",
        "Parking lots and agricultural fields",
        "Nests in cavities on buildings and trees"
      ],
      "groups": ["songbird", "introduced"],
      "introduced": true,
      "season": "Year-round resident",
      "records": 859,
      "months": [57, 77, 90, 242, 147, 40, 28, 32, 31, 63, 49, 58],
      "taxonId": 14850,
      "ebird": "eursta",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Common starling",
        "url": "https://en.wikipedia.org/wiki/Common_starling",
        "summary": "The common starling, also known simply as the starling in Great Britain and Ireland, and as the European starling in North America, is a medium-sized passerine bird in the starling family, Sturnidae."
      }
    },
    "house_sparrow": {
      "name": "House Sparrow",
      "sci": "Passer domesticus",
      "family": "Passeridae",
      "length": "5.9–6.7 in",
      "features": [
        "Male has a gray crown, black bib, and chestnut nape and eyestripe",
        "Female plain dingy brown overall with a pale buffy eyebrow stripe",
        "Stocky build with a thick, seed-cracking conical bill",
        "Noisy and highly social, often in large chattering flocks"
      ],
      "habitats": [
        "Almost always found near buildings and human structures",
        "Urban and suburban areas, farms, and parking lots",
        "Rarely found far from human development"
      ],
      "note": "Female house sparrows are plain and easily confused with native sparrows, but are stockier, plainer, and almost always found close to buildings.",
      "groups": ["songbird", "introduced"],
      "introduced": true,
      "season": "Year-round resident",
      "records": 2019,
      "months": [170, 173, 227, 463, 264, 143, 130, 89, 78, 105, 119, 113],
      "taxonId": 13858,
      "ebird": "houspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "House sparrow",
        "url": "https://en.wikipedia.org/wiki/House_sparrow",
        "summary": "The house sparrow is a bird of the sparrow family Passeridae, found in most parts of the world. It is a small bird that has a typical length of 16 cm (6.3 in) and a mass of 24–39.5 g (0.85–1.39 oz). Females and young birds are coloured pale brown and grey, and males have brighter black, white, and brown markings."
      }
    },
    "black_and_white_warbler": {
      "name": "Black-and-white Warbler",
      "sci": "Mniotilta varia",
      "family": "Parulidae",
      "length": "4.3–5.1 in",
      "features": [
        "Entirely streaked black and white all over, including the head",
        "Bold white eyebrow and black-and-white striped crown",
        "Long, slightly downcurved bill for bark-probing",
        "Streaked black-and-white flanks and back"
      ],
      "habitats": ["Deciduous and mixed forest", "Tree trunks and large limbs"],
      "note": "Unique among Louisiana warblers for creeping up and around tree trunks and branches like a nuthatch or creeper — behavior alone confirms ID.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 343,
      "months": [7, 9, 43, 119, 32, 2, 6, 13, 44, 50, 21, 20],
      "taxonId": 10286,
      "ebird": "bawwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Black-and-white warbler",
        "url": "https://en.wikipedia.org/wiki/Black-and-white_warbler",
        "summary": "The black-and-white warbler is a species of New World warbler, and the only member of its genus, Mniotilta. It breeds in northern and eastern North America and winters in Florida, Central America, and the West Indies down to Peru. It has been recorded as a vagrant in Northern Europe, especially Britain and Ireland."
      }
    },
    "hooded_warbler": {
      "name": "Hooded Warbler",
      "sci": "Setophaga citrina",
      "family": "Parulidae",
      "length": "4.7–5.5 in",
      "features": [
        "Male: solid black hood surrounding a bright yellow face",
        "Female: duller with only a hint of the hood",
        "Olive-green back and wings",
        "Flashes white outer tail feathers while foraging"
      ],
      "habitats": ["Dense understory of mature bottomland and upland forest", "Forages low, often near the ground"],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 495,
      "months": [0, 0, 63, 268, 59, 25, 23, 17, 30, 21, 3, 0],
      "taxonId": 145229,
      "ebird": "hoowar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Hooded warbler",
        "url": "https://en.wikipedia.org/wiki/Hooded_warbler",
        "summary": "The hooded warbler is a New World warbler. It breeds in eastern North America across the eastern United States and into southernmost Canada (Ontario). It is migratory, wintering in Central America and the West Indies. Hooded warblers are very rare vagrants to western Europe."
      }
    },
    "worm_eating_warbler": {
      "name": "Worm-eating Warbler",
      "sci": "Helmitheros vermivorum",
      "family": "Parulidae",
      "length": "5.1–5.5 in",
      "features": [
        "Plain olive-buff body with no streaking",
        "Bold black stripes on the head like racing stripes",
        "Buffy face and underparts",
        "Fairly large, pointed bill"
      ],
      "habitats": ["Dense understory on dry wooded slopes and ravines", "Probes curled dead leaf clusters"],
      "note": "Its leaf-probing foraging behavior — poking into curled dead leaves — is a strong behavioral clue in addition to the striped head.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 92,
      "months": [0, 0, 16, 63, 3, 2, 0, 2, 5, 3, 0, 0],
      "taxonId": 72912,
      "ebird": "woewar1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Worm-eating warbler",
        "url": "https://en.wikipedia.org/wiki/Worm-eating_warbler",
        "summary": "The worm-eating warbler is a small New World warbler that breeds in the Eastern United States and migrates to southern Mexico, the Caribbean, and Central America for the winter. It is the only species in the genus Helmitheros."
      }
    },
    "swainsons_warbler": {
      "name": "Swainson's Warbler",
      "sci": "Limnothlypis swainsonii",
      "family": "Parulidae",
      "length": "5.1–5.9 in",
      "features": [
        "Plain olive-brown overall with no streaking",
        "Rusty-brown cap",
        "Pale eyebrow stripe",
        "Large bill relative to head size"
      ],
      "habitats": ["Dense canebrakes", "Wet thickets and swampy bottomland forest understory"],
      "note": "Extremely skulking and secretive — far more often heard (a loud, ringing, whistled song) than seen. A genuine challenge even for experienced Louisiana birders.",
      "groups": ["songbird", "rare"],
      "season": "Summer resident",
      "records": 126,
      "months": [0, 0, 1, 59, 35, 18, 6, 5, 4, 1, 0, 0],
      "taxonId": 10442,
      "ebird": "swawar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Swainson's warbler",
        "url": "https://en.wikipedia.org/wiki/Swainson's_warbler",
        "summary": "Swainson's warbler is a small species of New World warbler. It is monotypic, the only member of the genus Limnothlypis. Swainson's warbler was named after William Swainson, an English ornithologist."
      }
    },
    "kentucky_warbler": {
      "name": "Kentucky Warbler",
      "sci": "Geothlypis formosa",
      "family": "Parulidae",
      "length": "5.1–5.5 in",
      "features": [
        "Bright yellow face and underparts",
        "Bold black 'sideburn' mask from the eye down the side of the neck",
        "Olive-green back",
        "Pinkish legs"
      ],
      "habitats": ["Moist woodland understory", "Forages on or near the ground"],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 155,
      "months": [0, 0, 3, 91, 26, 9, 8, 6, 20, 0, 0, 0],
      "taxonId": 145225,
      "ebird": "kenwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Kentucky warbler",
        "url": "https://en.wikipedia.org/wiki/Kentucky_warbler",
        "summary": "The Kentucky warbler is a small species of New World warbler. It is a sluggish and heavy warbler with a short tail, preferring to spend most of its time on or near the ground, except when singing."
      }
    },
    "louisiana_waterthrush": {
      "name": "Louisiana Waterthrush",
      "sci": "Parkesia motacilla",
      "family": "Parulidae",
      "length": "5.5–6.3 in",
      "features": [
        "Brown above, boldly streaked below like a thrush, not a typical warbler shape",
        "Bright white eyebrow stripe that flares and widens behind the eye",
        "Pinkish legs",
        "Constant, exaggerated tail-bobbing while walking"
      ],
      "habitats": ["Fast-moving, rocky, wooded streams", "Forages by walking along the water's edge"],
      "note": "Easily confused with Northern Waterthrush — separate by the eyebrow flaring/widening behind the eye (vs. even width), pinkish legs, and preference for fast rocky streams over stillwater habitat.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 72,
      "months": [0, 0, 28, 24, 4, 3, 10, 3, 3, 1, 0, 0],
      "taxonId": 73148,
      "ebird": "louwat",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Louisiana waterthrush",
        "url": "https://en.wikipedia.org/wiki/Louisiana_waterthrush",
        "summary": "The Louisiana waterthrush is a New World warbler, that breeds in eastern North America and winters in the West Indies and Central America. Plain brown above, it is white below, with black streaks and with buff flanks and undertail, distinguishing it from the closely related northern waterthrush."
      }
    },
    "northern_waterthrush": {
      "name": "Northern Waterthrush",
      "sci": "Parkesia noveboracensis",
      "family": "Parulidae",
      "length": "4.7–5.9 in",
      "features": [
        "Brown above, streaked below like a thrush, not a typical warbler shape",
        "Duller, buffier eyebrow stripe of even width throughout",
        "Constant tail-bobbing while walking",
        "Legs duller pink to flesh-colored"
      ],
      "habitats": [
        "Swampy woods, pond edges, and stiller wetland margins",
        "Forages by walking, often at the water's edge"
      ],
      "note": "Classic confusion species with Louisiana Waterthrush. Key differences: eyebrow stays an even width (doesn't flare behind the eye), and it favors stiller swampy or pond-edge water rather than fast rocky streams.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 189,
      "months": [0, 2, 1, 61, 14, 0, 0, 27, 69, 30, 2, 4],
      "taxonId": 73149,
      "ebird": "norwat",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern waterthrush",
        "url": "https://en.wikipedia.org/wiki/Northern_waterthrush",
        "summary": "The northern waterthrush is a species of ground-feeding migratory New World warbler of the genus Parkesia. It breeds in the northern part of North America, in Alaska, Canada, and the northern United States; it winters in Florida, Central America, the West Indies, Venezuela, Colombia, and Ecuador."
      }
    },
    "yellow_warbler": {
      "name": "Yellow Warbler",
      "sci": "Setophaga aestiva",
      "family": "Parulidae",
      "length": "4.5–5.1 in",
      "features": [
        "Entirely bright yellow overall",
        "Males show faint reddish-chestnut streaking on the breast",
        "Plain yellow face with a dark eye, no facial pattern",
        "No wing bars needed for ID — uniformly yellow"
      ],
      "habitats": ["Willows, shrubby edges, and thickets, especially near water during migration"],
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 317,
      "months": [2, 0, 0, 70, 41, 0, 3, 88, 72, 38, 2, 1],
      "taxonId": 1188207,
      "ebird": "yelwar1",
      "wiki": {
        "title": "American yellow warbler",
        "url": "https://en.wikipedia.org/wiki/American_yellow_warbler",
        "summary": "The American yellow warbler, also known as the northern yellow warbler, is a New World warbler. It is a widespread migratory species in the diverse genus Setophaga, that breeds in most parts of North America. It was formerly considered to be conspecific with the non-migratory mangrove warbler."
      }
    },
    "magnolia_warbler": {
      "name": "Magnolia Warbler",
      "sci": "Setophaga magnolia",
      "family": "Parulidae",
      "length": "4.3–5.1 in",
      "features": [
        "Bold black streaking forming a 'necklace' across a yellow breast",
        "Gray head with white eye-arcs",
        "White wing patch",
        "Distinctive white tail band visible from below in flight"
      ],
      "habitats": ["Forest edges and mid-story foliage during migration"],
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 307,
      "months": [0, 0, 0, 43, 99, 0, 0, 1, 57, 121, 25, 0],
      "taxonId": 145235,
      "ebird": "magwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Magnolia warbler",
        "url": "https://en.wikipedia.org/wiki/Magnolia_warbler",
        "summary": "The magnolia warbler is a member of the wood warbler family Parulidae."
      }
    },
    "blackburnian_warbler": {
      "name": "Blackburnian Warbler",
      "sci": "Setophaga fusca",
      "family": "Parulidae",
      "length": "4.3–5.1 in",
      "features": [
        "Male: flaming orange throat and face contrasting with black head/back pattern",
        "White wing patches",
        "Female/fall: duller yellow-orange version of the same pattern",
        "Fine dark streaking on the back and sides"
      ],
      "habitats": ["Forest canopy during migration, often high in tall trees"],
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 109,
      "months": [0, 0, 0, 53, 40, 0, 0, 1, 8, 6, 3, 0],
      "taxonId": 145237,
      "ebird": "bkbwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blackburnian warbler",
        "url": "https://en.wikipedia.org/wiki/Blackburnian_warbler",
        "summary": "The Blackburnian warbler is a small New World warbler. They breed in eastern North America, from southern Canada, westwards to the southern Canadian Prairies, the Great Lakes region and New England, to North Carolina."
      }
    },
    "blackpoll_warbler": {
      "name": "Blackpoll Warbler",
      "sci": "Setophaga striata",
      "family": "Parulidae",
      "length": "4.7–5.9 in",
      "features": [
        "Breeding male: solid black cap contrasting with white cheeks",
        "White underparts with black streaking on the sides",
        "Orange-yellow legs and feet",
        "Fall birds: plain olive above and pale below, a classic 'confusing fall warbler'"
      ],
      "habitats": ["Forest canopy and edges during migration"],
      "note": "Fall Blackpoll vs. fall Bay-breasted is one of the toughest ID pairs in the warbler world. Blackpoll has pale/yellowish legs and lacks a buffy flank wash; Bay-breasted has dark legs and often a hint of buffy wash on the flanks/undertail.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 54,
      "months": [0, 0, 0, 48, 4, 0, 0, 0, 0, 1, 0, 1],
      "taxonId": 145240,
      "ebird": "bkpwar",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Blackpoll warbler",
        "url": "https://en.wikipedia.org/wiki/Blackpoll_warbler",
        "summary": "The blackpoll warbler is a New World warbler. Breeding males are mostly black and white. They have a prominent black cap, white cheeks, and white wing bars."
      }
    },
    "bay_breasted_warbler": {
      "name": "Bay-breasted Warbler",
      "sci": "Setophaga castanea",
      "family": "Parulidae",
      "length": "4.7–5.9 in",
      "features": [
        "Breeding male: chestnut/bay crown, throat, and sides",
        "Black face contrasting with a buffy patch on the side of the neck",
        "Dark legs and feet",
        "Fall birds: dull greenish above, pale below, with a buffy wash on the flanks"
      ],
      "habitats": ["Forest canopy and edges during migration"],
      "note": "Nearly identical to fall Blackpoll Warbler. Best mark is leg color — Bay-breasted has dark legs (Blackpoll has pale/yellowish legs) — plus a subtle buffy wash on the flanks/undertail coverts that Blackpoll lacks.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 0,
      "months": [0, 0, 0, 55, 98, 0, 0, 0, 1, 14, 6, 2],
      "taxonId": 145236,
      "ebird": "babwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Bay-breasted warbler",
        "url": "https://en.wikipedia.org/wiki/Bay-breasted_warbler",
        "summary": "The bay-breasted warbler is a small species of songbird in the New World warbler family, Parulidae. It is one of 35 species in the diverse genus Setophaga. Like all songbirds, or passerines, the species is classified in the order Passeriformes."
      }
    },
    "tennessee_warbler": {
      "name": "Tennessee Warbler",
      "sci": "Leiothlypis peregrina",
      "family": "Parulidae",
      "length": "4.3–4.7 in",
      "features": [
        "Plain gray head",
        "Olive-green back",
        "White underparts",
        "Thin white eyebrow stripe, no wing bars, no streaking"
      ],
      "habitats": ["Forest edges, woodlots, and shrubby areas during migration"],
      "note": "A nondescript 'green-and-white' migrant easily overlooked; lacks any streaking, unlike many other warblers passing through at the same time.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 351,
      "months": [0, 0, 0, 191, 40, 0, 0, 0, 24, 80, 50, 1],
      "taxonId": 979756,
      "ebird": "tenwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Tennessee warbler",
        "url": "https://en.wikipedia.org/wiki/Tennessee_warbler",
        "summary": "The Tennessee warbler is a New World warbler that breeds in eastern North America and winters in southern Central America, the Caribbean, and northern South America. The specific name peregrina is from Latin  peregrinus \"wanderer\"."
      }
    },
    "orange_crowned_warbler": {
      "name": "Orange-crowned Warbler",
      "sci": "Leiothlypis celata",
      "family": "Parulidae",
      "length": "4.3–5.5 in",
      "features": [
        "Drab olive-yellow overall, the plainest warbler in the region",
        "Faint, blurry breast streaking",
        "Barely-visible orange crown patch, rarely seen in the field",
        "No wing bars, no bold facial pattern"
      ],
      "habitats": ["Thickets, brushy edges, and hedgerows", "Regularly found in winter, unlike most other warblers"],
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 607,
      "months": [147, 105, 70, 17, 0, 0, 0, 0, 0, 30, 102, 165],
      "taxonId": 979757,
      "ebird": "orcwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Orange-crowned warbler",
        "url": "https://en.wikipedia.org/wiki/Orange-crowned_warbler",
        "summary": "The orange-crowned warbler is a small songbird of the New World warbler family."
      }
    },
    "yellow_breasted_chat": {
      "name": "Yellow-breasted Chat",
      "sci": "Icteria virens",
      "family": "Parulidae",
      "length": "6.7–7.5 in",
      "features": [
        "By far the largest warbler in Louisiana, bulky-bodied",
        "Thick, heavy bill",
        "Bright yellow throat and breast",
        "White 'spectacles' (broken eye-ring and lores)",
        "Olive-green back"
      ],
      "habitats": ["Dense thickets, brushy tangles, and overgrown field edges"],
      "note": "Gives a bizarre, far-carrying variety of chattering, whistling, and mimicking notes, often at dawn or dusk, from deep within thickets — usually heard well before seen.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 200,
      "months": [0, 1, 0, 81, 58, 25, 7, 12, 20, 2, 1, 0],
      "taxonId": 10243,
      "ebird": "yebcha",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Yellow-breasted chat",
        "url": "https://en.wikipedia.org/wiki/Yellow-breasted_chat",
        "summary": "The yellow-breasted chat is a large songbird found in North and Central America. It is the sole species of the genus Icteria and is placed either in its own subfamily, Icteriinae, within the New World blackbird family Icteridae, or in its own family, Icteriidae."
      }
    },
    "blue_headed_vireo": {
      "name": "Blue-headed Vireo",
      "sci": "Vireo solitarius",
      "family": "Vireonidae",
      "length": "4.7–5.9 in",
      "features": [
        "Blue-gray head sharply contrasting with the back",
        "Bold white 'spectacles' (eye-ring plus lores)",
        "White throat",
        "Olive-green back with yellowish flanks",
        "White wing bars"
      ],
      "habitats": ["Mixed and deciduous forest, forages deliberately in mid-story foliage"],
      "note": "Distinctly more boldly patterned than the plainer White-eyed or Red-eyed Vireos also found in Louisiana; some individuals linger into winter in the southern part of the state.",
      "groups": ["songbird"],
      "season": "Summer resident, some winter",
      "records": 270,
      "months": [65, 37, 34, 28, 9, 0, 0, 0, 0, 9, 44, 59],
      "taxonId": 17402,
      "ebird": "buhvir",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blue-headed vireo",
        "url": "https://en.wikipedia.org/wiki/Blue-headed_vireo",
        "summary": "The blue-headed vireo is a migratory songbird found in North and Central America. There are currently two recognized subspecies that belong to the blue-headed vireo. It has a range that extends across Canada and the eastern coast of the United States, Mexico, and some of Central America."
      }
    },
    "wood_thrush": {
      "name": "Wood Thrush",
      "sci": "Hylocichla mustelina",
      "family": "Turdidae",
      "length": "7.5–8.3 in",
      "features": [
        "Plump reddish-brown thrush, brightest reddish on the head and nape",
        "Bold, large, round black spots covering a white breast and belly",
        "Largest and most boldly-spotted of Louisiana's brown thrushes",
        "Beautiful flute-like, echoing song",
        "Dark eye with a thin white eye-ring"
      ],
      "habitats": [
        "Mature deciduous and mixed forest interior",
        "Bottomland hardwood forest",
        "Shady forest understory near streams"
      ],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 226,
      "months": [1, 1, 2, 126, 25, 5, 5, 2, 10, 53, 9, 0],
      "taxonId": 13270,
      "ebird": "woothr",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Wood thrush",
        "url": "https://en.wikipedia.org/wiki/Wood_thrush",
        "summary": "The wood thrush is a North American passerine bird in the family Turdidae and is the only species placed in the genus Hylocichla. It is closely related to other thrushes such as the American robin and is widely distributed across North America, wintering in Central America and southern Mexico."
      }
    },
    "veery": {
      "name": "Veery",
      "sci": "Catharus fuscescens",
      "family": "Turdidae",
      "length": "6.3–7.5 in",
      "features": [
        "Most uniformly warm reddish-brown above of the Catharus thrushes, head to tail",
        "Only faint, indistinct spotting on a whitish breast",
        "Plain face without a bold eye-ring",
        "Tail matches back color (no contrast)",
        "Downward-spiraling, breezy, flute-like song on the breeding grounds (rarely heard in Louisiana)"
      ],
      "habitats": [
        "Forest understory and thickets during migration",
        "Moist woodlands",
        "Stopover habitat in bottomland forest"
      ],
      "note": "Part of the notoriously difficult Catharus thrush trio. Veery is the warmest, most uniformly reddish-brown of the three with the faintest breast spotting and no strong eye-ring; Swainson's Thrush shows a bold buffy eye-ring and face; Hermit Thrush shows a reddish tail contrasting with a duller olive-brown back and habitually pumps its tail. Unlike Hermit Thrush, Veery does not winter in Louisiana — it is only seen passing through on migration.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 74,
      "months": [0, 0, 0, 45, 20, 0, 0, 0, 6, 4, 0, 0],
      "taxonId": 12901,
      "ebird": "veery",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Veery",
        "url": "https://en.wikipedia.org/wiki/Veery",
        "summary": "The veery is a small North American thrush species, a member of a group of closely related and similar species in the genus Catharus, also including the gray-cheeked thrush, Bicknell's thrush, Swainson's thrush, and hermit thrush. Alternate names for this species include Wilson's thrush and tawny thrush."
      }
    },
    "swainsons_thrush": {
      "name": "Swainson's Thrush",
      "sci": "Catharus ustulatus",
      "family": "Turdidae",
      "length": "6.3–7.5 in",
      "features": [
        "Olive-brown upperparts (less reddish than Veery or Hermit Thrush)",
        "Distinctive buffy/tan eye-ring and buffy face",
        "Breast more clearly and evenly spotted than Veery",
        "Tail matches back color, no reddish contrast",
        "Spiraling, flute-like, upward-spiraling song (rarely heard in Louisiana)"
      ],
      "habitats": [
        "Forest understory and dense thickets during migration",
        "Woodland edges",
        "Stopover habitat in bottomland and mixed forest"
      ],
      "note": "Best distinguished from Veery and Hermit Thrush by its bold buffy eye-ring and buffy face. Does not winter in Louisiana, unlike Hermit Thrush; passes through only during migration.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 177,
      "months": [0, 0, 0, 99, 63, 0, 0, 0, 2, 18, 2, 0],
      "taxonId": 12878,
      "ebird": "swathr",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Swainson's thrush",
        "url": "https://en.wikipedia.org/wiki/Swainson's_thrush",
        "summary": "Swainson's thrush, also called olive-backed thrush, russet-backed thrush, and salmonberry bird is a medium-sized thrush. It is a member of genus Catharus and is typical of it in terms of its subdued coloration and beautiful, ascending flute-like voice."
      }
    },
    "hermit_thrush": {
      "name": "Hermit Thrush",
      "sci": "Catharus guttatus",
      "family": "Turdidae",
      "length": "6.3–7.5 in",
      "features": [
        "Reddish-brown tail contrasting with a duller olive-brown back — the only Catharus here with this contrast",
        "Habitually pumps its tail up and slowly lowers it",
        "Plain grayish face without a bold buffy eye-ring",
        "Breast spotted but on a whiter background than Swainson's",
        "The only Catharus thrush that regularly winters in Louisiana"
      ],
      "habitats": [
        "Forest floor and understory",
        "Woodland edges and thickets",
        "Shrubby cover in parks and gardens during winter"
      ],
      "note": "The only one of the three Catharus thrushes (Veery, Swainson's, Hermit) that regularly spends the winter in Louisiana — the other two are seen only as migrants. Best told by its reddish tail contrasting against an olive-brown back, plus its habit of slowly pumping its tail.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 399,
      "months": [78, 55, 55, 31, 0, 0, 0, 0, 0, 25, 118, 69],
      "taxonId": 12890,
      "ebird": "herthr",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Hermit thrush",
        "url": "https://en.wikipedia.org/wiki/Hermit_thrush",
        "summary": "The hermit thrush is a medium-sized North American thrush."
      }
    },
    "blue_gray_gnatcatcher": {
      "name": "Blue-gray Gnatcatcher",
      "sci": "Polioptila caerulea",
      "family": "Polioptilidae",
      "length": "4–4.5 in",
      "features": [
        "Tiny, slender, long-tailed songbird",
        "Blue-gray upperparts, white underparts",
        "Thin white eye-ring",
        "Long black-and-white tail often flicked or cocked upward while foraging",
        "Constantly active, gleaning in outer foliage"
      ],
      "habitats": ["Deciduous and mixed woodlands", "Forest edges and open woods", "Riparian thickets"],
      "groups": ["songbird"],
      "season": "Summer resident, some winter",
      "records": 595,
      "months": [90, 40, 36, 64, 34, 14, 15, 36, 57, 58, 81, 112],
      "taxonId": 7493,
      "ebird": "buggna",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blue-gray gnatcatcher",
        "url": "https://en.wikipedia.org/wiki/Blue-gray_gnatcatcher",
        "summary": "The blue-gray gnatcatcher is a very small gnatcatcher native to North America."
      }
    },
    "ruby_crowned_kinglet": {
      "name": "Ruby-crowned Kinglet",
      "sci": "Regulus calendula",
      "family": "Regulidae",
      "length": "3.7–4.3 in",
      "features": [
        "Tiny, plain olive-gray body",
        "Bold broken white eye-ring (not a full circle)",
        "White wing bars",
        "Constantly flicks its wings nervously while foraging",
        "Male's red crown patch usually hidden, flashed only when agitated"
      ],
      "habitats": ["Woodland edges and thickets", "Mixed and coniferous woods in winter", "Shrubby gardens and parks"],
      "note": "Told from Golden-crowned Kinglet by its bold broken white eye-ring and lack of a black-and-white striped face; its red crown patch is usually concealed, unlike the Golden-crowned's always-visible crown stripe.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 953,
      "months": [239, 134, 91, 47, 4, 0, 0, 0, 1, 68, 211, 238],
      "taxonId": 1289388,
      "ebird": "ruckin",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ruby-crowned kinglet",
        "url": "https://en.wikipedia.org/wiki/Ruby-crowned_kinglet",
        "summary": "The ruby-crowned kinglet is a very small passerine bird found throughout North America. It is a member of the kinglet family. The bird has olive-green plumage with two white wing bars and a white eye-ring. Males have a red crown patch, which is often concealed."
      }
    },
    "golden_crowned_kinglet": {
      "name": "Golden-crowned Kinglet",
      "sci": "Regulus satrapa",
      "family": "Regulidae",
      "length": "3.5–4 in",
      "features": [
        "Tiny with a bold black-and-white striped face",
        "Yellow-orange crown patch bordered in black, always visible",
        "No eye-ring (unlike Ruby-crowned Kinglet)",
        "White wing bars",
        "Constantly active, often in conifers"
      ],
      "habitats": ["Coniferous and mixed woodlands in winter", "Woodland edges", "Pine stands"],
      "note": "Unlike Ruby-crowned Kinglet's usually-hidden red crown patch, the Golden-crowned's black-bordered orange-yellow crown stripe is always visible; it also lacks the Ruby-crowned's white eye-ring, instead showing a bold black-and-white striped face.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 179,
      "months": [54, 16, 7, 0, 0, 0, 0, 0, 0, 11, 68, 49],
      "taxonId": 117100,
      "ebird": "gockin",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Golden-crowned kinglet",
        "url": "https://en.wikipedia.org/wiki/Golden-crowned_kinglet",
        "summary": "The golden-crowned kinglet is a very small songbird in the family Regulidae that lives throughout much of North America."
      }
    },
    "acadian_flycatcher": {
      "name": "Acadian Flycatcher",
      "sci": "Empidonax virescens",
      "family": "Tyrannidae",
      "length": "5.75–6.3 in",
      "features": [
        "Plain olive-green Empidonax flycatcher, whitish throat and belly",
        "Two pale wing bars",
        "Faint pale eye-ring",
        "Virtually identical in appearance to Willow Flycatcher",
        "Explosive, emphatic 'pizza!' song"
      ],
      "habitats": [
        "Shady, mature bottomland hardwood forest ravines",
        "Forest near running water",
        "Closed-canopy woodland interior"
      ],
      "note": "Acadian and Willow Flycatchers are essentially identical in the field visually — reliable separation requires voice and habitat, not plumage. Acadian gives an explosive 'pizza!' song and breeds in shady, mature bottomland forest ravines near running water, while Willow Flycatcher gives a burry 'fitz-bew' and prefers open brushy wet thickets.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 157,
      "months": [0, 0, 0, 40, 35, 11, 13, 19, 53, 10, 1, 0],
      "taxonId": 16638,
      "ebird": "acafly",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Acadian flycatcher",
        "url": "https://en.wikipedia.org/wiki/Acadian_flycatcher",
        "summary": "The Acadian flycatcher is a small insect-eating bird of the tyrant flycatcher family."
      }
    },
    "willow_flycatcher": {
      "name": "Willow Flycatcher",
      "sci": "Empidonax traillii",
      "family": "Tyrannidae",
      "length": "5.75–6.3 in",
      "features": [
        "Plain olive-brown Empidonax flycatcher, whitish throat and belly",
        "Two pale wing bars",
        "Faint or indistinct eye-ring",
        "Virtually identical in appearance to Acadian Flycatcher",
        "Burry, sneezy 'fitz-bew' song"
      ],
      "habitats": [
        "Shrubby, brushy wet thickets",
        "Willow tangles in open, sunny situations",
        "Overgrown fields near water"
      ],
      "note": "Visually almost inseparable from Acadian Flycatcher; the practical field marks are voice and habitat. Willow Flycatcher gives a burry 'fitz-bew' song and favors open, shrubby wet thickets and willow tangles, while Acadian gives an explosive 'pizza!' song in shady, mature bottomland forest. Willow Flycatcher only passes through Louisiana on migration and does not breed here.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 6,
      "months": [0, 0, 0, 0, 5, 0, 0, 1, 1, 0, 0, 0],
      "taxonId": 16611,
      "ebird": "wilfly",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Willow flycatcher",
        "url": "https://en.wikipedia.org/wiki/Willow_flycatcher",
        "summary": "The willow flycatcher is a small insect-eating, migrant bird of the tyrant flycatcher family native to North America."
      }
    },
    "eastern_wood_pewee": {
      "name": "Eastern Wood-Pewee",
      "sci": "Contopus virens",
      "family": "Tyrannidae",
      "length": "6–6.5 in",
      "features": [
        "Slim, grayish-olive flycatcher, larger than the Empidonax pair",
        "Olive wash across the breast",
        "Two bold whitish wing bars",
        "No obvious eye-ring",
        "Slow, plaintive, whistled 'pee-a-wee' song"
      ],
      "habitats": ["Open deciduous and mixed woodlands", "Forest edges and clearings", "Perches on exposed dead branches"],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 475,
      "months": [0, 0, 0, 123, 136, 17, 16, 23, 102, 80, 10, 0],
      "taxonId": 16100,
      "ebird": "eawpew",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern wood pewee",
        "url": "https://en.wikipedia.org/wiki/Eastern_wood_pewee",
        "summary": "The eastern wood pewee is a small tyrant flycatcher from North, Central and South America. This bird and the western wood pewee were formerly considered a single species. The two species are virtually identical in appearance, and can be distinguished most easily by their calls."
      }
    },
    "vesper_sparrow": {
      "name": "Vesper Sparrow",
      "sci": "Pooecetes gramineus",
      "family": "Passerellidae",
      "length": "5.5–6.3 in",
      "features": [
        "Streaky brown sparrow of open fields",
        "White outer tail feathers flashed in flight",
        "Thin white eye-ring",
        "Small chestnut patch at the bend of the wing (shoulder)",
        "Notched tail"
      ],
      "habitats": ["Open grassy fields and pastures", "Agricultural fields", "Grassy roadsides in winter"],
      "note": "Uncommon and local in Louisiana in winter; scan open grassy fields and watch for the flash of white outer tail feathers as birds flush.",
      "groups": ["songbird", "rare"],
      "season": "Winter resident",
      "records": 108,
      "months": [29, 10, 8, 2, 0, 0, 0, 0, 0, 4, 28, 29],
      "taxonId": 10168,
      "ebird": "vesspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Vesper sparrow",
        "url": "https://en.wikipedia.org/wiki/Vesper_sparrow",
        "summary": "The vesper sparrow is a medium-sized New World sparrow. The only member of the genus Pooecetes, it is a pale sparrow with brown streaks that breeds across the grasslands of northern North America. It migrates to winter in the southern United States and Mexico."
      }
    },
    "field_sparrow": {
      "name": "Field Sparrow",
      "sci": "Spizella pusilla",
      "family": "Passerellidae",
      "length": "5–5.75 in",
      "features": [
        "Plain, unstreaked gray face",
        "Bright pink bill",
        "Plain rusty cap",
        "Buffy-white, unstreaked breast",
        "Sweet, accelerating 'bouncing ball' trilling song"
      ],
      "habitats": ["Old fields with scattered shrubs", "Brushy pastures", "Woodland edges and hedgerows"],
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 94,
      "months": [23, 9, 9, 3, 5, 0, 3, 0, 0, 4, 34, 14],
      "taxonId": 9152,
      "ebird": "fiespa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Field sparrow",
        "url": "https://en.wikipedia.org/wiki/Field_sparrow",
        "summary": "The field sparrow is a small New World sparrow in the family Passerellidae. It is about 140 mm (6 in) long and weighs about 12.5 g (0.4 oz). The head is grey with a rust-coloured crown, white eye-ring and pink bill."
      }
    },
    "lincolns_sparrow": {
      "name": "Lincoln's Sparrow",
      "sci": "Melospiza lincolnii",
      "family": "Passerellidae",
      "length": "5.1–5.9 in",
      "features": [
        "Fine, crisp, dark streaking on a buffy-washed breast",
        "Streaking finer and buffier than a Song Sparrow's coarser blackish streaks",
        "Grayish face with a thin eye-ring",
        "Somewhat furtive and skulking behavior",
        "Flat-headed appearance when alert"
      ],
      "habitats": ["Dense brushy thickets", "Weedy field edges", "Low tangles near woodland openings"],
      "note": "Easily confused with Song Sparrow, but Lincoln's Sparrow shows finer, crisper, buffier breast streaking and a grayer face, plus more skulking behavior — it often stays low and out of sight rather than singing from an open perch.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 144,
      "months": [7, 11, 2, 43, 11, 0, 0, 0, 1, 45, 26, 7],
      "taxonId": 9092,
      "ebird": "linspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Lincoln's sparrow",
        "url": "https://en.wikipedia.org/wiki/Lincoln's_sparrow",
        "summary": "Lincoln's sparrow is a small sparrow native to North America. It is a less common passerine bird that often stays hidden under thick ground cover, but can be distinguished by its sweet, wrenlike song."
      }
    },
    "swamp_sparrow": {
      "name": "Swamp Sparrow",
      "sci": "Melospiza georgiana",
      "family": "Passerellidae",
      "length": "4.7–5.9 in",
      "features": [
        "Rich rusty-red wing panel",
        "Gray face and breast",
        "Whitish throat",
        "Streaked back with a rusty cap (winter birds show a duller streaked crown)",
        "Closely tied to wet, marshy vegetation"
      ],
      "habitats": ["Freshwater and brackish marshes", "Wet, vegetated ditches and pond edges", "Marshy thickets"],
      "note": "Unlike the other sparrows in this group, Swamp Sparrow is closely tied to marshy, wet habitats rather than upland fields or brush — check wetland edges specifically.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 688,
      "months": [110, 86, 69, 69, 1, 0, 0, 0, 0, 124, 141, 126],
      "taxonId": 9096,
      "ebird": "swaspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Swamp sparrow",
        "url": "https://en.wikipedia.org/wiki/Swamp_sparrow",
        "summary": "The swamp sparrow is a medium-sized New World sparrow related to the song sparrow."
      }
    },
    "house_finch": {
      "name": "House Finch",
      "sci": "Haemorhous mexicanus",
      "family": "Fringillidae",
      "length": "5–5.5 in",
      "features": [
        "Male: red-orange wash on the head, throat, and rump",
        "Brown-streaked sides and flanks",
        "Fairly plain, unstreaked brown back",
        "Female: plain streaky grayish-brown overall with no red",
        "Conical seed-eating bill"
      ],
      "habitats": [
        "Towns, suburbs, and residential areas",
        "Bird feeders and gardens",
        "Farmland and open country near buildings"
      ],
      "note": "Not native to Louisiana or the eastern United States — House Finches were originally a western US species introduced to the East Coast in the 1940s (sold illegally as 'Hollywood Finches') and have since spread widely and become established. Now common and naturalized around towns and feeders.",
      "groups": ["songbird", "introduced"],
      "introduced": true,
      "season": "Year-round resident",
      "records": 1092,
      "months": [140, 99, 67, 239, 170, 77, 55, 49, 58, 53, 61, 90],
      "taxonId": 199840,
      "ebird": "houfin",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "House finch",
        "url": "https://en.wikipedia.org/wiki/House_finch",
        "summary": "The house finch is a North American bird in the finch family."
      }
    },
    "rose_breasted_grosbeak": {
      "name": "Rose-breasted Grosbeak",
      "sci": "Pheucticus ludovicianus",
      "family": "Cardinalidae",
      "length": "7–8.5 in",
      "features": [
        "Male: striking black head and back, white underparts",
        "Bold triangular rose-red patch on the breast",
        "Massive, pale, conical bill",
        "Female: streaky brown and white like a giant sparrow",
        "Female shows a bold white eyebrow stripe and the same huge pale bill"
      ],
      "habitats": [
        "Woodland edges and clearings during migration",
        "Mature deciduous forest stopover habitat",
        "Fruiting trees and feeders during migration"
      ],
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 571,
      "months": [2, 2, 4, 429, 73, 1, 2, 1, 1, 49, 10, 3],
      "taxonId": 10271,
      "ebird": "robgro",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Rose-breasted grosbeak",
        "url": "https://en.wikipedia.org/wiki/Rose-breasted_grosbeak",
        "summary": "The rose-breasted grosbeak, colloquially called \"cut-throat\" due to its coloration, is a large, seed-eating grosbeak in the cardinal family (Cardinalidae). It is primarily a foliage gleaner. Males have black heads, wings, backs, and tails, and a bright rose colored patch on their white breast."
      }
    },
    "dickcissel": {
      "name": "Dickcissel",
      "sci": "Spiza americana",
      "family": "Cardinalidae",
      "length": "6–7 in",
      "features": [
        "Resembles a small meadowlark",
        "Yellow breast with a black V-shaped throat bib, smaller and less bold than a meadowlark's",
        "Chestnut shoulder patch",
        "Gray head with a whitish eyebrow",
        "Buzzy song repeating its own name, 'dick-dick-cissel'"
      ],
      "habitats": ["Grassy fields and prairies", "Hayfields and agricultural grasslands", "Weedy roadside fields"],
      "note": "Mainly passes through Louisiana on migration in grassy fields, though small numbers of rare summer breeders occur in prairie habitat in north Louisiana.",
      "groups": ["songbird", "rare"],
      "season": "Migrant (spring & fall), rare summer breeder",
      "records": 268,
      "months": [2, 2, 0, 93, 111, 24, 13, 9, 14, 14, 3, 3],
      "taxonId": 10676,
      "ebird": "dickci",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Dickcissel",
        "url": "https://en.wikipedia.org/wiki/Dickcissel",
        "summary": "The dickcissel is a small seed-eating migratory bird in the family Cardinalidae. It breeds on the prairie grasslands of the Midwestern United States and winters in Central America, northern Colombia, and northern Venezuela."
      }
    },
    "eastern_whip_poor_will": {
      "name": "Eastern Whip-poor-will",
      "sci": "Antrostomus vociferus",
      "family": "Caprimulgidae",
      "length": "9–10 in",
      "features": [
        "Intricately mottled brown, gray, and black plumage",
        "Huge dark eyes and tiny bill with wide gape",
        "Rounded wings, no white wing patches in flight",
        "Distinctive repeated 'whip-poor-will' night call"
      ],
      "habitats": ["Deciduous and mixed woodlands", "Forest edges and clearings", "Dry open woods during migration"],
      "note": "Nearly invisible when roosting on leaf litter by day due to cryptic camouflage; best located by voice at dusk and after dark.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 8,
      "months": [0, 1, 3, 2, 0, 0, 0, 0, 0, 2, 0, 0],
      "taxonId": 199837,
      "ebird": "easwpw1",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Eastern whip-poor-will",
        "url": "https://en.wikipedia.org/wiki/Eastern_whip-poor-will",
        "summary": "The eastern whip-poor-will is a medium-sized bird within the nightjar family, Caprimulgidae, from North America. The whip-poor-will is commonly heard within its range, but less often seen due to its disruptive camouflage. It is named onomatopoeically after its song."
      }
    },
    "rufous_hummingbird": {
      "name": "Rufous Hummingbird",
      "sci": "Selasphorus rufus",
      "family": "Trochilidae",
      "length": "3–4 in",
      "features": [
        "Bright rufous-orange back, flanks, and tail (male)",
        "Iridescent orange-red throat (gorget) on male",
        "Females/immatures greenish above with rufous sides and tail base",
        "Rapid, direct flight with fast wingbeats"
      ],
      "habitats": ["Flower gardens and feeders", "Woodland edges", "Backyard shrubs in fall and winter"],
      "note": "The most frequently found wintering hummingbird in Louisiana; separated from the similarly rufous-tailed Allen's Hummingbird mainly by tail feather shape, usually requiring in-hand examination.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 293,
      "months": [80, 49, 25, 3, 0, 0, 1, 3, 15, 9, 49, 66],
      "taxonId": 6363,
      "ebird": "rufhum",
      "status": {"iucn": "NT", "louisiana": "S2N"},
      "wiki": {
        "title": "Rufous hummingbird",
        "url": "https://en.wikipedia.org/wiki/Rufous_hummingbird",
        "summary": "The rufous hummingbird is a small hummingbird, about 8 cm (3 in) long with a long, straight and slender bill. These birds are known for their extraordinary flight skills, flying 3,200 kilometres during their migratory transits. It is one of nine species in the genus Selasphorus."
      }
    },
    "vermilion_flycatcher": {
      "name": "Vermilion Flycatcher",
      "sci": "Pyrocephalus rubinus",
      "family": "Tyrannidae",
      "length": "5–6 in",
      "features": [
        "Brilliant scarlet-red crown and underparts (male)",
        "Blackish mask through the eye and blackish-brown back",
        "Females and immatures grayish above with peachy wash below",
        "Perches low and sallies for insects"
      ],
      "habitats": ["Open country and pastures", "Areas near water", "Coastal woodlots during migration/winter"],
      "note": "Unmistakable when seen well; no other Louisiana flycatcher shows this much red.",
      "groups": ["songbird"],
      "season": "Rare visitor",
      "records": 279,
      "months": [39, 23, 5, 1, 0, 0, 0, 1, 4, 82, 70, 80],
      "taxonId": 16447,
      "ebird": "verfly",
      "status": {"louisiana": "S2S3N", "iucn": "LC"},
      "wiki": {
        "title": "Scarlet flycatcher",
        "url": "https://en.wikipedia.org/wiki/Scarlet_flycatcher",
        "summary": "The scarlet flycatcher or austral vermilion flycatcher is a passerine bird in the family Tyrannidae, the tyrant flycatchers. It is found in Argentina, Bolivia, Brazil, Colombia, Ecuador, Paraguay, Peru, and Uruguay."
      }
    },
    "says_phoebe": {
      "name": "Say's Phoebe",
      "sci": "Sayornis saya",
      "family": "Tyrannidae",
      "length": "7–8 in",
      "features": [
        "Gray-brown head, back, and breast",
        "Warm cinnamon-orange belly and undertail",
        "Black tail, often pumped up and down",
        "Upright perching posture, sallies for insects"
      ],
      "habitats": ["Open fields and pastures", "Agricultural areas", "Bare or sparsely vegetated ground"],
      "note": "Distinguished from the regularly occurring Eastern Phoebe by its warm orange belly (Eastern Phoebe has a whitish belly with pale yellowish wash) and slightly grayer, less brown upperparts.",
      "groups": ["songbird"],
      "season": "Rare visitor",
      "records": 50,
      "months": [10, 3, 2, 1, 0, 0, 0, 1, 1, 13, 16, 6],
      "taxonId": 17009,
      "ebird": "saypho",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Say's phoebe",
        "url": "https://en.wikipedia.org/wiki/Say's_phoebe",
        "summary": "Say's phoebe is a passerine bird in the tyrant flycatcher family, Tyrannidae. A common bird across western North America, it prefers dry, desolate areas. It was named for Thomas Say, an American naturalist."
      }
    },
    "fish_crow": {
      "name": "Fish Crow",
      "sci": "Corvus ossifragus",
      "family": "Corvidae",
      "length": "14–16 in",
      "features": [
        "Entirely glossy black plumage",
        "Noticeably smaller and slimmer-billed than American Crow",
        "Nasal, two-syllable 'uh-uh' or 'car-uh' call",
        "Often seen in flocks near water"
      ],
      "habitats": ["Coastal marshes and beaches", "Rivers, lakes, and swamps", "Urban areas near water"],
      "note": "Best distinguished from the larger American Crow by voice; the nasal, higher-pitched double call differs from American Crow's single flat 'caw'.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 292,
      "months": [8, 16, 60, 79, 37, 23, 17, 10, 9, 21, 11, 17],
      "taxonId": 8001,
      "ebird": "fiscro",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Fish crow",
        "url": "https://en.wikipedia.org/wiki/Fish_crow",
        "summary": "The fish crow is a species of crow associated with wetland habitats in the eastern and southeastern United States."
      }
    },
    "tree_swallow": {
      "name": "Tree Swallow",
      "sci": "Tachycineta bicolor",
      "family": "Hirundinidae",
      "length": "4.7–5.9 in",
      "features": [
        "Glossy blue-green (can look blackish) upperparts",
        "Clean, immaculate white underparts with no breast band",
        "Slightly notched tail",
        "Immatures are duller, sooty brown above"
      ],
      "habitats": ["Coastal marshes", "Lakes and open water", "Wax myrtle thickets", "Fields near water"],
      "note": "Unusual among swallows for regularly overwintering this far north, huge flocks gather in coastal Louisiana marshes to eat wax myrtle berries when flying insects are scarce.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 279,
      "months": [25, 25, 35, 71, 10, 13, 3, 2, 14, 53, 24, 40],
      "taxonId": 11935,
      "ebird": "treswa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Tree swallow",
        "url": "https://en.wikipedia.org/wiki/Tree_swallow",
        "summary": "The tree swallow is a migratory bird of the family Hirundinidae. Found in the Americas, the tree swallow was first described in 1807 by French ornithologist Louis Vieillot as Hirundo bicolor. It has since been moved to its current genus, Tachycineta, within which its phylogenetic placement is debated."
      }
    },
    "northern_rough_winged_swallow": {
      "name": "Northern Rough-winged Swallow",
      "sci": "Stelgidopteryx serripennis",
      "family": "Hirundinidae",
      "length": "5.1–5.5 in",
      "features": [
        "Plain brown upperparts",
        "Dingy grayish-brown throat and breast fading gradually into white belly",
        "No sharp breast band or contrasting white throat",
        "Slightly notched tail"
      ],
      "habitats": ["Over rivers, ponds, and lakes", "Dirt banks and road cuts", "Culverts and pipes"],
      "note": "Easily confused with Bank Swallow; the key difference is the dingy, gradually-fading throat/breast with no distinct band, versus Bank Swallow's crisp complete breast band. Nests solitarily in burrows, pipes, and culverts rather than in dense colonies.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 191,
      "months": [1, 1, 24, 41, 21, 23, 18, 27, 43, 39, 4, 1],
      "taxonId": 11970,
      "ebird": "nrwswa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern rough-winged swallow",
        "url": "https://en.wikipedia.org/wiki/Northern_rough-winged_swallow",
        "summary": "The northern rough-winged swallow is a small, migratory swallow. It is very similar to the southern rough-winged swallow, Stelgidopteryx ruficollis."
      }
    },
    "bank_swallow": {
      "name": "Bank Swallow",
      "sci": "Riparia riparia",
      "family": "Hirundinidae",
      "length": "4.7–5.5 in",
      "features": [
        "Small and brown above",
        "Crisp, complete dark brown breast band crossing white throat and belly",
        "White throat contrasts sharply with the band",
        "Fast, fluttery flight"
      ],
      "habitats": [
        "Over rivers, lakes, and wetlands",
        "Sandy or dirt banks with burrow colonies",
        "Open fields near water during migration"
      ],
      "note": "The crisp, complete breast band is the key mark separating Bank Swallow from the very similar Northern Rough-winged Swallow, which lacks any distinct band. Nests colonially in burrows dug into sandy banks.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 202,
      "months": [9, 8, 7, 17, 36, 12, 29, 43, 52, 17, 15, 16],
      "taxonId": 11941,
      "ebird": "banswa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Sand martin",
        "url": "https://en.wikipedia.org/wiki/Sand_martin",
        "summary": "The sand martin, also known as the collared sand martin or common sand martin, and in the Americas as the bank swallow, is a migratory passerine bird in the swallow family Hirundinidae."
      }
    },
    "cliff_swallow": {
      "name": "Cliff Swallow",
      "sci": "Petrochelidon pyrrhonota",
      "family": "Hirundinidae",
      "length": "5.1–5.5 in",
      "features": [
        "Square-tipped tail (not forked)",
        "Pale buffy-orange rump patch",
        "Dark chestnut throat",
        "Pale, cream-colored forehead patch"
      ],
      "habitats": [
        "Bridges and culverts",
        "Highway overpasses and buildings with eaves",
        "Open country and farmland near water"
      ],
      "note": "Builds distinctive gourd-shaped mud nests in dense colonies plastered under bridges and eaves; the square tail and orange rump are the quickest marks in flight.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 257,
      "months": [1, 0, 21, 84, 74, 49, 23, 16, 19, 7, 3, 1],
      "taxonId": 11858,
      "ebird": "cliswa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Cliff swallow",
        "url": "https://en.wikipedia.org/wiki/Cliff_swallow",
        "summary": "The cliff swallow or  American cliff swallow is a member of the passerine bird family Hirundinidae, the swallows and martins."
      }
    },
    "house_wren": {
      "name": "House Wren",
      "sci": "Troglodytes aedon",
      "family": "Troglodytidae",
      "length": "4.3–5.1 in",
      "features": [
        "Plain grayish-brown, unstriped body",
        "Faint pale eyebrow stripe",
        "Frequently cocks tail upward",
        "Bubbly, chattering, rapid song"
      ],
      "habitats": ["Brushy yards and gardens", "Woodland edges and thickets", "Suburban shrubbery"],
      "groups": ["songbird"],
      "season": "Winter resident, uncommon summer breeder",
      "records": 209,
      "months": [24, 21, 8, 12, 0, 0, 0, 0, 1, 84, 40, 36],
      "taxonId": 7562,
      "ebird": "houwre",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Northern house wren",
        "url": "https://en.wikipedia.org/wiki/Northern_house_wren",
        "summary": "The northern house wren is a very small passerine in the wren family Troglodytidae. It is found in southern Canada, the USA and Mexico. It occurs in most suburban areas in its range. It formerly included many subspecies resident in South America and in the Caribbean that are now considered as separate species."
      }
    },
    "winter_wren": {
      "name": "Winter Wren",
      "sci": "Troglodytes hiemalis",
      "family": "Troglodytidae",
      "length": "3.1–4.7 in",
      "features": [
        "Tiny and very dark rich brown",
        "Extremely short, stubby tail often held straight up",
        "Faint dark barring on belly and flanks",
        "Skulks low in dense cover, often near the ground"
      ],
      "habitats": ["Dense tangles and brushpiles", "Root masses and downed logs", "Wooded ravines and swamp edges"],
      "note": "Smaller, darker, and much shorter-tailed than House Wren, with distinct belly barring; forages mouse-like near the ground in the darkest tangles.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 125,
      "months": [20, 20, 17, 1, 0, 0, 0, 0, 0, 9, 30, 36],
      "taxonId": 1720022,
      "ebird": "winwre3",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Winter wren",
        "url": "https://en.wikipedia.org/wiki/Winter_wren",
        "summary": "The winter wren is a very small North American bird and a member of the mainly New World wren family Troglodytidae. The species was formerly often lumped together with Eurasian wren of Eurasia and Pacific wren of western North America under the merged name of northern wren, until they were split in 2010."
      }
    },
    "sedge_wren": {
      "name": "Sedge Wren",
      "sci": "Cistothorus stellaris",
      "family": "Troglodytidae",
      "length": "4.0–4.7 in",
      "features": [
        "Small and buffy overall",
        "Fine dark streaking on both crown and back",
        "Short tail, often cocked",
        "Inconspicuous, secretive habits"
      ],
      "habitats": ["Wet grassy sedge meadows", "Damp weedy fields", "Wet prairie"],
      "note": "Smaller and buffier than Marsh Wren, with fine streaking extending onto the crown (Marsh Wren's crown is unstreaked); prefers drier sedge/grass habitat over cattail marsh.",
      "groups": ["songbird", "rare"],
      "season": "Migrant (spring & fall), also winters",
      "records": 167,
      "months": [9, 21, 9, 11, 0, 0, 0, 0, 0, 42, 60, 19],
      "taxonId": 1286843,
      "ebird": "sedwre1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Sedge wren",
        "url": "https://en.wikipedia.org/wiki/Sedge_wren",
        "summary": "The sedge wren is a small and secretive passerine bird in the family Troglodytidae. It is widely distributed in North America. It is often found in wet grasslands and meadows where it nests in the tall grasses and sedges and feeds on insects."
      }
    },
    "marsh_wren": {
      "name": "Marsh Wren",
      "sci": "Cistothorus palustris",
      "family": "Troglodytidae",
      "length": "4.3–5.5 in",
      "features": [
        "Bold white eyebrow stripe",
        "Bold black-and-white streaking on the upper back only",
        "Larger than Sedge Wren",
        "Rapid, gurgling, rattling song"
      ],
      "habitats": ["Cattail marshes", "Bulrush and reed beds", "Brackish and freshwater marsh"],
      "note": "Larger and more boldly patterned than Sedge Wren, with an unstreaked crown and a clean white eyebrow; found in cattail/bulrush marsh rather than grassy sedge meadows.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 192,
      "months": [14, 5, 10, 27, 1, 3, 0, 0, 8, 86, 43, 11],
      "taxonId": 7601,
      "ebird": "eamwre1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Marsh wren",
        "url": "https://en.wikipedia.org/wiki/Marsh_wren",
        "summary": "The eastern marsh wren or marsh wren is a small North American songbird of the wren family. It was formerly called the long-billed marsh wren to distinguish it from the sedge wren, then known as the short-billed marsh wren."
      }
    },
    "brown_creeper": {
      "name": "Brown Creeper",
      "sci": "Certhia americana",
      "family": "Certhiidae",
      "length": "4.7–5.5 in",
      "features": [
        "Tiny, bark-colored, extremely well camouflaged",
        "Thin, downcurved bill",
        "Stiff, pointed tail braced against bark like a woodpecker's",
        "White underparts contrast with streaky brown back"
      ],
      "habitats": ["Mature woodlands", "Forested river bottoms", "Trees with furrowed bark"],
      "note": "Unique foraging behavior: spirals upward from the base of a tree trunk, then flies down to the base of the next tree to start again — unlike any wren.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 66,
      "months": [13, 7, 10, 0, 0, 0, 0, 0, 0, 5, 16, 23],
      "taxonId": 7458,
      "ebird": "brncre",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Brown creeper",
        "url": "https://en.wikipedia.org/wiki/Brown_creeper",
        "summary": "The brown creeper, also known as the American treecreeper, is a small songbird, the only North American member of the treecreeper family Certhiidae."
      }
    },
    "cedar_waxwing": {
      "name": "Cedar Waxwing",
      "sci": "Bombycilla cedrorum",
      "family": "Bombycillidae",
      "length": "6.3–6.9 in",
      "features": [
        "Sleek crest",
        "Black facial mask",
        "Yellow-tipped tail",
        "Small red waxy tips on wing feathers (adults)"
      ],
      "habitats": ["Berry-producing trees and shrubs", "Woodland edges", "Suburban yards with fruiting trees"],
      "note": "Travels in tight, vocal flocks that strip berries from trees; numbers are irruptive and tied to fruit crops, so flocks can appear or vanish unpredictably from season to season.",
      "groups": ["songbird"],
      "season": "Winter resident (irregular)",
      "records": 695,
      "months": [101, 118, 188, 199, 29, 0, 0, 0, 0, 2, 9, 53],
      "taxonId": 7428,
      "ebird": "cedwax",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Cedar waxwing",
        "url": "https://en.wikipedia.org/wiki/Cedar_waxwing",
        "summary": "The cedar waxwing is a member of the family Bombycillidae or waxwing family of passerine birds. It is a medium-sized bird that is mainly brown, gray, and yellow. Some of the wing feathers have red tips, which resemble sealing wax, giving the bird its common name."
      }
    },
    "american_pipit": {
      "name": "American Pipit",
      "sci": "Anthus rubescens",
      "family": "Motacillidae",
      "length": "6.3–7.1 in",
      "features": [
        "Slender, streaky brown-gray body",
        "Thin, sparrow-like but finer bill",
        "Constantly bobs/wags tail while walking",
        "White outer tail feathers flash in flight"
      ],
      "habitats": ["Short-grass fields and pastures", "Mudflats and plowed fields", "Airport grasslands"],
      "note": "The constant tail-bobbing gait combined with a slim, streaky build distinguishes it from any sparrow-shaped bird sharing its open-field habitat.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 164,
      "months": [67, 30, 6, 1, 0, 0, 0, 0, 0, 1, 17, 48],
      "taxonId": 13732,
      "ebird": "amepip",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "American pipit",
        "url": "https://en.wikipedia.org/wiki/American_pipit",
        "summary": "The American pipit, formerly known as the buff-bellied pipit, is a small songbird native to North America. It was first described by Marmaduke Tunstall in his 1771 Ornithologia Britannica. It was formerly classified as a form of the water pipit."
      }
    },
    "horned_lark": {
      "name": "Horned Lark",
      "sci": "Eremophila alpestris",
      "family": "Alaudidae",
      "length": "6.3–7.9 in",
      "features": [
        "Black facial mask and black breast band on a pale face",
        "Small dark 'horns' (feather tufts) on the head",
        "Walks rather than hops",
        "Pale brown upperparts blending with bare ground"
      ],
      "habitats": ["Short-grass or bare-ground agricultural fields", "Airports and sod farms", "Overgrazed pastures"],
      "note": "The black facial mask, breast band, and tiny head tufts are unmistakable among Louisiana's open-field ground birds; American Pipit lacks these marks and instead bobs its tail constantly.",
      "groups": ["songbird", "rare"],
      "season": "Winter resident",
      "records": 34,
      "months": [3, 15, 6, 2, 3, 1, 0, 0, 0, 3, 0, 1],
      "taxonId": 7294,
      "ebird": "horlar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Horned lark",
        "url": "https://en.wikipedia.org/wiki/Horned_lark",
        "summary": "The horned lark or shore lark is a species of lark in the family Alaudidae found across the northern hemisphere. It is known as \"horned lark\" in North America for distinctive feathers on the heads of the male birds in summer, and as \"shore lark\" in Europe because it can be found on shorelines in the winter."
      }
    },
    "nashville_warbler": {
      "name": "Nashville Warbler",
      "sci": "Leiothlypis ruficapilla",
      "family": "Parulidae",
      "length": "4.3–4.7 in",
      "features": [
        "Gray hood-like head with a bold white eye-ring",
        "Bright yellow throat and underparts",
        "Olive-green back",
        "No wing bars",
        "Small, active warbler"
      ],
      "habitats": ["Woodland edges and thickets", "Shrubby second growth", "Mixed woodlands during migration"],
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 58,
      "months": [0, 3, 0, 24, 5, 0, 0, 0, 6, 34, 1, 0],
      "taxonId": 979753,
      "ebird": "naswar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Nashville warbler",
        "url": "https://en.wikipedia.org/wiki/Nashville_warbler",
        "summary": "The Nashville warbler is a small songbird in the New World warbler family, found in North and Central America. It breeds in parts of the northern and western United States and southern Canada, and migrates to winter in southern California and Texas, Mexico, and the north of Central America."
      }
    },
    "blue_winged_warbler": {
      "name": "Blue-winged Warbler",
      "sci": "Vermivora cyanoptera",
      "family": "Parulidae",
      "length": "4.3–4.7 in",
      "features": [
        "Bright yellow head and underparts",
        "Black eye-line, not a full mask",
        "Blue-gray wings with two bold white wing bars",
        "Thin, sharply pointed bill"
      ],
      "habitats": ["Shrubby old fields and forest edges", "Second-growth woodlands", "Brushy thickets during migration"],
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 74,
      "months": [0, 0, 0, 64, 2, 0, 0, 4, 6, 1, 0, 0],
      "taxonId": 73553,
      "ebird": "buwwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Blue-winged warbler",
        "url": "https://en.wikipedia.org/wiki/Blue-winged_warbler",
        "summary": "The blue-winged warbler is a fairly common migratory New World warbler, 11.5 cm (4.5 in) long and weighing 8.5 g (0.30 oz). It breeds in eastern North America in southern Ontario and the eastern United States and winters in southern Central America."
      }
    },
    "chestnut_sided_warbler": {
      "name": "Chestnut-sided Warbler",
      "sci": "Setophaga pensylvanica",
      "family": "Parulidae",
      "length": "4.7–5.1 in",
      "features": [
        "Breeding adult: bold chestnut/rust streaking down the sides",
        "Yellow-green crown",
        "Black eye-line and mustache mark on white face",
        "Fall birds: plain lime-green above with white eye-ring, lacking chestnut sides"
      ],
      "habitats": ["Deciduous woodland edges", "Shrubby second growth", "Thickets during migration"],
      "note": "Fall-plumaged birds look very different from breeding adults — lime-green above with a clean white eye-ring and no chestnut on the sides.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 126,
      "months": [0, 0, 0, 61, 44, 0, 0, 0, 8, 20, 2, 0],
      "taxonId": 145239,
      "ebird": "chswar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Chestnut-sided warbler",
        "url": "https://en.wikipedia.org/wiki/Chestnut-sided_warbler",
        "summary": "The chestnut-sided warbler is a New World warbler. They breed in eastern North America and in southern Canada westwards to the Canadian Prairies. They also breed in the Great Lakes region and in the eastern United States."
      }
    },
    "cape_may_warbler": {
      "name": "Cape May Warbler",
      "sci": "Setophaga tigrina",
      "family": "Parulidae",
      "length": "4.7–5.1 in",
      "features": [
        "Breeding male: tiger-striped yellow-and-black breast",
        "Chestnut cheek patch",
        "Thin yellow patch on side of neck",
        "Fall birds: duller with a greenish rump patch and faint streaking"
      ],
      "habitats": [
        "Coniferous and mixed woodlands during migration",
        "Flowering trees and shrubs, often seen feeding on nectar/fruit"
      ],
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 34,
      "months": [2, 0, 0, 29, 1, 0, 0, 0, 0, 1, 0, 1],
      "taxonId": 145231,
      "ebird": "camwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Cape May warbler",
        "url": "https://en.wikipedia.org/wiki/Cape_May_warbler",
        "summary": "The Cape May warbler is a species of New World warbler. It breeds in northern North America. Its breeding range spans all but the westernmost parts of southern Canada, the Great Lakes region, and New England. It is migratory, wintering in the West Indies."
      }
    },
    "prairie_warbler": {
      "name": "Prairie Warbler",
      "sci": "Setophaga discolor",
      "family": "Parulidae",
      "length": "4.3–4.7 in",
      "features": [
        "Yellow breast with bold black streaking on the sides",
        "Black markings below the eye and along the face",
        "Olive back with faint chestnut streaks",
        "Habitually bobs and pumps its tail"
      ],
      "habitats": [
        "Scrubby second-growth fields",
        "Young pine plantations and brushy clearcuts",
        "Overgrown pastures with scattered shrubs"
      ],
      "note": "Despite the name, it favors scrubby second-growth habitat, not open prairie; it is a local and uncommon breeder in Louisiana.",
      "groups": ["songbird", "rare"],
      "season": "Summer resident, local",
      "records": 113,
      "months": [9, 0, 2, 33, 18, 10, 6, 12, 9, 7, 11, 3],
      "taxonId": 145249,
      "ebird": "prawar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Prairie warbler",
        "url": "https://en.wikipedia.org/wiki/Prairie_warbler",
        "summary": "The prairie warbler is a small songbird of the New World warbler family."
      }
    },
    "palm_warbler": {
      "name": "Palm Warbler",
      "sci": "Setophaga palmarum",
      "family": "Parulidae",
      "length": "4.7–5.5 in",
      "features": [
        "Plain brownish warbler overall",
        "Constantly pumps its tail up and down while foraging",
        "Rusty cap in breeding plumage",
        "Yellow undertail coverts year-round",
        "Forages low or on the ground"
      ],
      "habitats": ["Open fields and forest edges", "Weedy areas and lawns", "Brushy edges and scattered shrubs"],
      "note": "One of the few warblers regularly seen walking on the ground, and one of the few present in Louisiana in winter.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 234,
      "months": [38, 17, 26, 25, 2, 0, 0, 0, 8, 48, 44, 44],
      "taxonId": 145242,
      "ebird": "palwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Palm warbler",
        "url": "https://en.wikipedia.org/wiki/Palm_warbler",
        "summary": "The palm warbler is a small songbird in the New World warbler family."
      }
    },
    "wilsons_warbler": {
      "name": "Wilson's Warbler",
      "sci": "Cardellina pusilla",
      "family": "Parulidae",
      "length": "4.3–4.7 in",
      "features": [
        "Small and bright yellow overall",
        "Olive-green back",
        "Neat, solid black cap on the male (duller or absent on female)",
        "No wing bars",
        "Active, often flicks its tail"
      ],
      "habitats": ["Shrubby thickets and woodland edges", "Streamside vegetation", "Dense low shrubs during migration"],
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 84,
      "months": [18, 7, 5, 2, 3, 0, 0, 0, 18, 30, 6, 13],
      "taxonId": 145276,
      "ebird": "wlswar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Wilson's warbler",
        "url": "https://en.wikipedia.org/wiki/Wilson's_warbler",
        "summary": "Wilson's warbler is a small New World warbler. It is greenish above and yellow below, with rounded wings and a long, slim tail. The male has a black crown patch; depending on the subspecies, that mark is reduced or absent in the female."
      }
    },
    "canada_warbler": {
      "name": "Canada Warbler",
      "sci": "Cardellina canadensis",
      "family": "Parulidae",
      "length": "4.7–5.9 in",
      "features": [
        "Blue-gray back contrasting with bright yellow underparts",
        "Bold necklace of black streaks across the breast",
        "Complete yellow spectacles (eye-ring and lores)",
        "No wing bars"
      ],
      "habitats": ["Dense understory of moist woodlands", "Shrubby thickets during migration", "Forest edges near water"],
      "note": "One of the latest warblers to arrive in spring and one of the earliest to depart in fall.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 29,
      "months": [1, 0, 0, 0, 8, 0, 0, 6, 21, 0, 0, 0],
      "taxonId": 145275,
      "ebird": "canwar",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Canada warbler",
        "url": "https://en.wikipedia.org/wiki/Canada_warbler",
        "summary": "The Canada warbler is a small boreal songbird of the New World warbler family (Parulidae). It summers in Canada and northeastern United States and winters in northern South America."
      }
    },
    "cerulean_warbler": {
      "name": "Cerulean Warbler",
      "sci": "Setophaga cerulea",
      "family": "Parulidae",
      "length": "4.3–4.7 in",
      "features": [
        "Male: sky-blue above with white underparts and a thin dark necklace band",
        "Female: blue-green above with a pale yellowish eyebrow",
        "Short tail, often shows white wing bars",
        "Forages high in the forest canopy"
      ],
      "habitats": ["Tall mature deciduous forest canopy", "Bottomland hardwood forests during migration"],
      "note": "A genuinely declining species and a real conservation concern; hard to find because it stays high in the canopy.",
      "groups": ["songbird", "rare"],
      "season": "Migrant (spring & fall)",
      "records": 37,
      "months": [0, 0, 0, 31, 6, 0, 0, 1, 0, 0, 0, 0],
      "taxonId": 145232,
      "ebird": "cerwar",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Cerulean warbler",
        "url": "https://en.wikipedia.org/wiki/Cerulean_warbler",
        "summary": "The cerulean warbler is a small songbird in the family Parulidae. It is a long-distance migrant, breeding in eastern North American hardwood forests and wintering on the Eastern slope of the Andes in South America during non-breeding season, preferring subtropical forests."
      }
    },
    "scarlet_tanager": {
      "name": "Scarlet Tanager",
      "sci": "Piranga olivacea",
      "family": "Cardinalidae",
      "length": "6.3–6.9 in",
      "features": [
        "Breeding male: brilliant scarlet-red body",
        "Jet-black wings and tail",
        "Female and fall male: yellow-olive with darker wings",
        "Thick, pale bill"
      ],
      "habitats": ["Mature deciduous and mixed forest canopy", "Bottomland hardwoods during migration"],
      "note": "Unlike the all rosy-red Summer Tanager (no black in the wings), Scarlet Tanager shows contrasting jet-black wings and tail in breeding males.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 357,
      "months": [0, 0, 1, 292, 47, 0, 0, 0, 3, 16, 1, 1],
      "taxonId": 9921,
      "ebird": "scatan",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Scarlet tanager",
        "url": "https://en.wikipedia.org/wiki/Scarlet_tanager",
        "summary": "The scarlet tanager is a medium-sized American songbird in the cardinal family (Cardinalidae). It was placed in the tanager family (Thraupidae) until 2009, but was moved to Cardinalidae following several genetic studies indicating the Piranga tanagers are more closely related to cardinals and their allies."
      }
    },
    "yellow_throated_vireo": {
      "name": "Yellow-throated Vireo",
      "sci": "Vireo flavifrons",
      "family": "Vireonidae",
      "length": "5.1–5.5 in",
      "features": [
        "Bright yellow throat and breast contrasting with a white belly",
        "Bold yellow spectacles (eye-ring and lores)",
        "Gray rump",
        "Bold white wing bars",
        "Thick, slightly hooked bill"
      ],
      "habitats": ["Mature deciduous and mixed forest canopy", "Open woodlands and forest edges"],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 145,
      "months": [0, 0, 25, 65, 27, 8, 4, 1, 15, 9, 0, 0],
      "taxonId": 17365,
      "ebird": "yetvir",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Yellow-throated vireo",
        "url": "https://en.wikipedia.org/wiki/Yellow-throated_vireo",
        "summary": "The yellow-throated vireo is a small American songbird."
      }
    },
    "warbling_vireo": {
      "name": "Warbling Vireo",
      "sci": "Vireo gilvus",
      "family": "Vireonidae",
      "length": "4.7–5.1 in",
      "features": [
        "Plain grayish-olive overall",
        "Faint pale eyebrow stripe",
        "No wing bars",
        "No strong facial pattern",
        "Best known by its long, warbling song"
      ],
      "habitats": ["Streamside woodlands and tall shade trees", "Open deciduous woodlands during migration"],
      "note": "The plainest, most nondescript vireo in Louisiana — often located by voice before it is seen.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 34,
      "months": [0, 0, 0, 31, 4, 0, 0, 0, 2, 1, 0, 0],
      "taxonId": 17394,
      "ebird": "eawvir1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Eastern warbling vireo",
        "url": "https://en.wikipedia.org/wiki/Eastern_warbling_vireo",
        "summary": "The eastern warbling vireo is a small North American songbird. Its breeding habitat is open deciduous and mixed woods from Alaska to Mexico. It often nests in widely spaced trees, often cottonwood or aspen, along streams or rivers. It migrates to Mexico and Central America."
      }
    },
    "grasshopper_sparrow": {
      "name": "Grasshopper Sparrow",
      "sci": "Ammodramus savannarum",
      "family": "Passerellidae",
      "length": "4.3–5.5 in",
      "features": [
        "Small, flat-headed sparrow",
        "Plain, unstreaked buffy breast",
        "Pale central crown stripe",
        "Short tail",
        "Gives an insect-like buzzy trilling song"
      ],
      "habitats": ["Grassy fields", "Pastures", "Prairies"],
      "note": "Secretive and hard to flush; more often heard as a thin buzzy insect-like trill than seen.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 34,
      "months": [11, 1, 0, 4, 0, 0, 0, 0, 0, 5, 10, 4],
      "taxonId": 10139,
      "ebird": "graspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Grasshopper sparrow",
        "url": "https://en.wikipedia.org/wiki/Grasshopper_sparrow",
        "summary": "The grasshopper sparrow is a small New World sparrow. It belongs to the genus Ammodramus, which contains three species that inhabit grasslands and prairies. Grasshopper sparrows are sometimes found in crop fields and they will readily colonize reclaimed grassland."
      }
    },
    "henslows_sparrow": {
      "name": "Henslow's Sparrow",
      "sci": "Centronyx henslowii",
      "family": "Passerellidae",
      "length": "4.3–5.1 in",
      "features": [
        "Distinctly large, flat head with olive-greenish tinge",
        "Plain unstreaked buffy breast with fine streaking limited to sides",
        "Chestnut-edged wing feathers",
        "Extremely secretive",
        "Short tail"
      ],
      "habitats": ["Dense grassy and weedy fields", "Overgrown pastures", "Pine savanna edges"],
      "note": "A species of significant conservation concern due to habitat loss; very difficult to observe as it rarely flushes and skulks in dense grass.",
      "groups": ["songbird", "rare"],
      "season": "Winter resident",
      "records": 39,
      "months": [9, 12, 8, 1, 0, 0, 0, 0, 0, 1, 4, 8],
      "taxonId": 793285,
      "ebird": "henspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Henslow's sparrow",
        "url": "https://en.wikipedia.org/wiki/Henslow's_sparrow",
        "summary": "Henslow's sparrow is a North American passerine bird in the family Passerellidae. It was named by John James Audubon in honor of John Stevens Henslow. It was originally classified in the genus Emberiza and called Henslow's bunting."
      }
    },
    "seaside_sparrow": {
      "name": "Seaside Sparrow",
      "sci": "Ammospiza maritima",
      "family": "Passerellidae",
      "length": "5.1–6.7 in",
      "features": [
        "Large, dark, long-billed sparrow",
        "Dull olive-gray overall",
        "Small yellow spot in front of the eye (lores)",
        "Blurry grayish breast streaking"
      ],
      "habitats": ["Salt marsh", "Brackish coastal marsh"],
      "note": "Restricted entirely to coastal marsh, never found away from it. Compare with the much brighter, more orange Nelson's Sparrow, which can occur in the same marshes.",
      "groups": ["songbird"],
      "season": "Year-round resident",
      "records": 109,
      "months": [3, 0, 3, 27, 11, 5, 15, 6, 7, 28, 9, 4],
      "taxonId": 793292,
      "ebird": "seaspa",
      "status": {"louisiana": "S4", "iucn": "LC"},
      "wiki": {
        "title": "Seaside sparrow",
        "url": "https://en.wikipedia.org/wiki/Seaside_sparrow",
        "summary": "The seaside sparrow is a species of American sparrow."
      }
    },
    "nelsons_sparrow": {
      "name": "Nelson's Sparrow",
      "sci": "Ammospiza nelsoni",
      "family": "Passerellidae",
      "length": "4.7–5.1 in",
      "features": [
        "Strikingly bright orange-buff face and breast",
        "Sharp gray cheek (auricular) patch",
        "Crisp fine streaking limited to breast and flanks",
        "Short pointed tail"
      ],
      "habitats": ["Salt marsh", "Brackish coastal marsh"],
      "note": "Closely related to and often found alongside Seaside Sparrow but much brighter and more orange overall; compare also to LeConte's Sparrow, which is similarly orange but found in drier grassy fields, not salt marsh.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 75,
      "months": [1, 3, 3, 3, 6, 0, 0, 0, 1, 31, 30, 7],
      "taxonId": 793286,
      "ebird": "nstspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Nelson's sparrow",
        "url": "https://en.wikipedia.org/wiki/Nelson's_sparrow",
        "summary": "Nelson's sparrow is a small New World sparrow."
      }
    },
    "leconte_sparrow": {
      "name": "LeConte's Sparrow",
      "sci": "Ammospiza leconteii",
      "family": "Passerellidae",
      "length": "4.3–5.1 in",
      "features": [
        "Small with intensely orange-buff face and breast",
        "White central crown stripe bordered by dark stripes",
        "Bold blackish streaking on the back",
        "White-and-chestnut streaked sides"
      ],
      "habitats": ["Drier grassy fields", "Sedge meadows", "Weedy fields"],
      "note": "Told from the similarly orange-faced Nelson's and Seaside sparrows by its preference for drier grassy/sedge habitat rather than salt marsh. Extremely secretive, usually only flushed underfoot.",
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 108,
      "months": [15, 8, 4, 0, 0, 0, 0, 0, 0, 14, 44, 24],
      "taxonId": 437602,
      "ebird": "lecspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "LeConte's sparrow",
        "url": "https://en.wikipedia.org/wiki/LeConte's_sparrow",
        "summary": "LeConte's sparrow, also known as LeConte's bunting, is one of the smallest New World sparrow species in North America."
      }
    },
    "fox_sparrow": {
      "name": "Fox Sparrow",
      "sci": "Passerella iliaca",
      "family": "Passerellidae",
      "length": "6.7–7.5 in",
      "features": [
        "Large, chunky sparrow",
        "Heavy triangular reddish-brown breast spots converging to a central spot",
        "Reddish-brown tail and wings contrasting with grayer head/back",
        "Scratches vigorously in leaf litter with both feet at once"
      ],
      "habitats": ["Wooded thickets", "Brushy undergrowth", "Bottomland forest edges"],
      "groups": ["songbird"],
      "season": "Winter resident",
      "records": 103,
      "months": [35, 42, 0, 0, 0, 0, 0, 0, 0, 0, 6, 20],
      "taxonId": 9156,
      "ebird": "foxspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Fox sparrow",
        "url": "https://en.wikipedia.org/wiki/Fox_sparrow",
        "summary": "The fox sparrow is a large New World sparrow. It is the only member of the genus Passerella, although some authors split the species into four."
      }
    },
    "clay_colored_sparrow": {
      "name": "Clay-colored Sparrow",
      "sci": "Spizella pallida",
      "family": "Passerellidae",
      "length": "4.7–5.5 in",
      "features": [
        "Plain grayish-buff unstreaked breast",
        "Distinct pale grayish patch on side of neck (nape)",
        "Brown-streaked crown with pale central stripe",
        "Well-defined dark mustache stripe framing pale throat"
      ],
      "habitats": ["Weedy fields", "Shrubby edges", "Open scrub during migration"],
      "note": "A scarce but regular migrant through Louisiana; look for the gray nape patch and crisp mustache stripe to separate it from other Spizella-like sparrows.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 28,
      "months": [0, 2, 2, 2, 1, 0, 0, 0, 0, 13, 5, 5],
      "taxonId": 9148,
      "ebird": "clcspa",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Clay-colored sparrow",
        "url": "https://en.wikipedia.org/wiki/Clay-colored_sparrow",
        "summary": "The clay-colored sparrow or clay-coloured sparrow is a small New World sparrow of North America."
      }
    },
    "orchard_oriole": {
      "name": "Orchard Oriole",
      "sci": "Icterus spurius",
      "family": "Icteridae",
      "length": "5.9–7.1 in",
      "features": [
        "Our smallest oriole",
        "Male rich dark chestnut/burnt-orange and black",
        "Female/immature olive-yellow with dark wings and white wing bars",
        "Slim body and slightly curved bill"
      ],
      "habitats": ["Open woodlands", "Orchards", "Shade trees near open fields"],
      "note": "Male is much darker chestnut than the flame-orange Baltimore Oriole already in the guide, and noticeably smaller and slimmer.",
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 583,
      "months": [2, 1, 6, 368, 113, 45, 34, 24, 5, 1, 0, 1],
      "taxonId": 9325,
      "ebird": "orcori",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Orchard oriole",
        "url": "https://en.wikipedia.org/wiki/Orchard_oriole",
        "summary": "The orchard oriole is the smallest species of icterid. The subspecies of the Caribbean coast of Mexico, I. s. fuertesi, is sometimes considered a separate species, the ochre oriole or Fuertes's oriole."
      }
    },
    "bobolink": {
      "name": "Bobolink",
      "sci": "Dolichonyx oryzivorus",
      "family": "Icteridae",
      "length": "5.9–8.3 in",
      "features": [
        "Breeding male solid black below with creamy-yellow nape patch",
        "Large white patches on back and wings (pale above, dark below)",
        "Fall birds and females plain buffy-yellow with dark crown stripes, sparrow-like",
        "Gives distinctive electronic 'pink' flight calls"
      ],
      "habitats": ["Rice fields", "Open grasslands", "Hayfields"],
      "note": "Breeding males show an 'upside-down' pattern unlike almost any other bird; fall birds resemble large streaky sparrows. Often migrates in large flocks over rice fields.",
      "groups": ["songbird"],
      "season": "Migrant (spring & fall)",
      "records": 97,
      "months": [0, 0, 0, 30, 66, 1, 0, 0, 1, 1, 1, 0],
      "taxonId": 10487,
      "ebird": "boboli",
      "status": {"iucn": "NT"},
      "wiki": {
        "title": "Bobolink",
        "url": "https://en.wikipedia.org/wiki/Bobolink",
        "summary": "The bobolink is a small New World blackbird and the only member of the genus Dolichonyx. An old name for this species is the \"rice bird\", from its tendency to feed on cultivated grains during winter and migration."
      }
    },
    "rusty_blackbird": {
      "name": "Rusty Blackbird",
      "sci": "Euphagus carolinus",
      "family": "Icteridae",
      "length": "8.3–9.8 in",
      "features": [
        "Fall/winter plumage shows extensive rusty-brown feather edging on head, back, and breast",
        "Blackish base color",
        "Pale yellowish eye",
        "Slender bill"
      ],
      "habitats": ["Wooded swamps", "Wet bottomland forest", "Flooded woodlands"],
      "note": "A species that has declined severely and is of significant conservation concern; found in wooded swamp habitat, unlike the open-country grackles and Red-winged Blackbirds already in the guide.",
      "groups": ["songbird", "rare"],
      "season": "Winter resident",
      "records": 86,
      "months": [46, 25, 5, 0, 0, 0, 0, 0, 0, 1, 3, 9],
      "taxonId": 10322,
      "ebird": "rusbla",
      "status": {"iucn": "VU"},
      "wiki": {
        "title": "Rusty blackbird",
        "url": "https://en.wikipedia.org/wiki/Rusty_blackbird",
        "summary": "The rusty blackbird is a medium-sized New World blackbird, closely related to grackles. It is a bird that prefers wet forested areas, breeding in the boreal forest and muskeg across northern Canada, and migrating southeast to the United States during winter."
      }
    },
    "great_tailed_grackle": {
      "name": "Great-tailed Grackle",
      "sci": "Quiscalus mexicanus",
      "family": "Icteridae",
      "length": "15–18 in (male)",
      "features": [
        "Larger than Boat-tailed Grackle",
        "Very long, deeply V-keeled tail",
        "Bright yellow eyes",
        "Iridescent black male plumage"
      ],
      "habitats": ["Open urban areas", "Agricultural fields", "Parking lots and pastures"],
      "note": "An expanding species found increasingly in open urban/agricultural areas across the state, including inland areas, unlike the coastal-marsh-restricted Boat-tailed Grackle.",
      "groups": ["songbird"],
      "season": "Year-round resident (expanding)",
      "records": 429,
      "months": [13, 16, 46, 122, 46, 36, 43, 27, 26, 52, 40, 18],
      "taxonId": 9607,
      "ebird": "grtgra",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Great-tailed grackle",
        "url": "https://en.wikipedia.org/wiki/Great-tailed_grackle",
        "summary": "The great-tailed grackle or Mexican grackle is a medium-sized, highly social passerine bird native to North and South America. A member of the family Icteridae, it is one of 10 extant species of grackle and is closely related to the boat-tailed grackle and the extinct slender-billed grackle."
      }
    },
    "purple_finch": {
      "name": "Purple Finch",
      "sci": "Haemorhous purpureus",
      "family": "Fringillidae",
      "length": "4.7–6.3 in",
      "features": [
        "Male rich raspberry-red to wine-purple wash over head, breast, and back",
        "Notched tail",
        "No distinct streaking on flanks",
        "Female heavily streaked brown and white with bold whitish eyebrow and dark cheek patch"
      ],
      "habitats": ["Mixed woodlands", "Forest edges", "Backyard feeders"],
      "note": "Male's raspberry wash covers the whole head/breast/back, unlike the localized red patches of House Finch already in the guide; female's bold eyebrow and cheek patch distinguish her from the plain-faced female House Finch. Less common than House Finch in Louisiana.",
      "groups": ["songbird"],
      "season": "Winter resident (irregular/irruptive)",
      "records": 215,
      "months": [85, 58, 16, 2, 0, 0, 0, 0, 0, 0, 4, 53],
      "taxonId": 199841,
      "ebird": "purfin",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Purple finch",
        "url": "https://en.wikipedia.org/wiki/Purple_finch",
        "summary": "The purple finch is a bird in the finch family, Fringillidae. It breeds in the northern United States, southern Canada, and the west coast of North America."
      }
    },
    "chimney_swift": {
      "name": "Chimney Swift",
      "sci": "Chaetura pelagica",
      "family": "Apodidae",
      "length": "4.75–5.5 in",
      "features": [
        "Small, cigar-shaped body with long, narrow, stiffly curved (bowed) wings",
        "Sooty gray-brown plumage overall with a slightly paler throat",
        "Very short tail with spiny tail tips used to brace against vertical surfaces",
        "Never perches upright like a typical bird; clings vertically inside chimneys and hollow trees",
        "Constant rapid, twittering flight, often in small flocks circling high over towns"
      ],
      "habitats": [
        "Urban and suburban airspace over towns and cities",
        "Roosts and nests inside chimneys, air shafts, and hollow trees",
        "Forages on the wing over open areas, water, and woodland edges"
      ],
      "groups": ["songbird"],
      "season": "Summer resident",
      "records": 184,
      "months": [0, 0, 5, 74, 32, 14, 23, 18, 65, 23, 3, 0],
      "taxonId": 6571,
      "ebird": "chiswi",
      "status": {"iucn": "VU"},
      "wiki": {
        "title": "Chimney swift",
        "url": "https://en.wikipedia.org/wiki/Chimney_swift",
        "summary": "The chimney swift is a bird belonging to the swift family Apodidae. A member of the genus Chaetura, it is closely related to both Vaux's swift and Chapman's swift; in the past, the three were sometimes considered to be conspecific. It has no subspecies."
      }
    }
  },
  "key": {
    "root": {
      "q": "Is the bird a warbler with gray/olive plumage, bark-creeping habits, or ground-skulking habits, or is it one of the other songbird groups covered in this key?",
      "tip": "This splits the gray/olive, bark-creeping, or ground-skulking warblers from the other songbird groups covered later in this key.",
      "choices": [
        {"text": "Warbler with gray/olive plumage, bark-creeping habits, or ground-skulking habits", "next": "pa1_root", "photo": "black_and_white_warbler"},
        {"text": "One of the other songbird groups", "next": "conn_1", "photo": "chuck_wills_widow"}
      ]
    },
    "pa1_root": {
      "q": "Does the bird show bold black-and-white streaking over its entire body, including the back and flanks?",
      "tip": "Look for an overall streaky black-and-white pattern versus solid or plain-colored body tones.",
      "choices": [
        {"text": "Streaked black and white all over, including head and back, creeps on trunks like a nuthatch", "species": "black_and_white_warbler", "photo": "black_and_white_warbler"},
        {"text": "Not streaked black and white overall; some yellow, olive, or plain coloring present", "next": "pa1_plain_group", "photo": "pine_warbler"}
      ]
    },
    "pa1_plain_group": {
      "q": "Does the bird show any bright yellow or orange coloring on the head, throat, breast, or sides?",
      "tip": "Separate species with yellow/orange tones from the plain olive-brown skulkers.",
      "choices": [
        {"text": "Has notable yellow or orange coloring somewhere on the body", "next": "pa1_yellow_group", "photo": "american_redstart"},
        {"text": "Plain olive-brown overall with no yellow or orange tones", "next": "pa1_skulker_group", "photo": "swainsons_warbler"}
      ]
    },
    "pa1_skulker_group": {
      "q": "Does the bird have a rusty-brown cap contrasting with the rest of its head?",
      "tip": "Check crown color and habitat: canebrakes/swamp thickets versus dry wooded slopes.",
      "choices": [
        {"text": "Rusty-brown cap, pale eyebrow stripe, found in dense canebrakes and swampy thickets", "species": "swainsons_warbler", "photo": "swainsons_warbler"},
        {"text": "No rusty cap; bold black head stripes instead, plain olive-buff body, probes curled dead leaf clusters on dry wooded slopes", "species": "worm_eating_warbler", "photo": "worm_eating_warbler"}
      ]
    },
    "pa1_yellow_group": {
      "q": "Does the bird constantly fan and droop its tail while actively flycatching?",
      "tip": "Tail-fanning behavior is diagnostic regardless of the black/orange or gray/yellow color morph.",
      "choices": [
        {"text": "Constantly fans/droops tail, flycatches actively; black+orange or gray+yellow pattern", "species": "american_redstart", "photo": "american_redstart"},
        {"text": "Does not fan tail constantly; forages more typically for a warbler", "next": "pa1_yellow_group2", "photo": "prothonotary_warbler"}
      ]
    },
    "pa1_yellow_group2": {
      "q": "Is the throat and body a solid brilliant golden-yellow with no streaking and blue-gray wings?",
      "tip": "Look for an all-golden head/body versus other patterns with facial markings, streaking, or wing bars.",
      "choices": [
        {"text": "Solid golden-yellow head and underparts, blue-gray wings, no streaking, nests in cavities over swamp water", "species": "prothonotary_warbler", "photo": "prothonotary_warbler"},
        {"text": "Yellow is more limited (throat, rump, or sides) and other markings are present", "next": "pa1_facial_group", "photo": "hooded_warbler"}
      ]
    },
    "pa1_facial_group": {
      "q": "Does the bird have a solid black hood surrounding a bright yellow face, or (in females) only a hint of a hood?",
      "tip": "Check for a black hood/mask on the head versus streaked sides or wing bars instead.",
      "choices": [
        {"text": "Black hood (male) or hint of hood (female) around yellow face, olive back, forages low in dense understory", "species": "hooded_warbler", "photo": "hooded_warbler"},
        {"text": "No black hood; other facial or body pattern present", "next": "pa1_mask_group", "photo": "common_yellowthroat"}
      ]
    },
    "pa1_mask_group": {
      "q": "Does the bird show a bold black facial mask (male) or plain unmasked face (female), with yellow throat/breast and olive-brown back, in marshy or wet brushy habitat?",
      "tip": "Consider habitat (marsh/wet brush) and lack of wing bars or streaking on sides.",
      "choices": [
        {"text": "Black mask or plain face, yellow throat/breast, olive-brown back, skulks in marsh/wet brush", "species": "common_yellowthroat", "photo": "common_yellowthroat"},
        {"text": "No mask; different back color, wing bars, or streaked sides present", "next": "pa1_streaked_group", "photo": "yellow_throated_warbler"}
      ]
    },
    "pa1_streaked_group": {
      "q": "Does the bird have black-and-white streaked sides and flanks contrasting with a bright yellow throat, and forage by creeping along bark?",
      "tip": "Bark-creeping habit plus streaked flanks separates this from the plain-faced pine/rump species.",
      "choices": [
        {"text": "Yellow throat with black-and-white streaked sides/flanks, gray back, creeps along tree trunks and branches", "species": "yellow_throated_warbler", "photo": "yellow_throated_warbler"},
        {"text": "No streaked flanks; plain-faced or small with two-toned back instead", "next": "pa1_final_group", "photo": "yellow_rumped_warbler"}
      ]
    },
    "pa1_final_group": {
      "q": "Does the bird have a bright yellow rump patch visible in all plumages, along with yellow side patches?",
      "tip": "The yellow rump is diagnostic and visible even on the dullest winter birds.",
      "choices": [
        {"text": "Bright yellow rump patch and yellow side patches, streaked gray-brown back, white throat, common in winter", "species": "yellow_rumped_warbler", "photo": "yellow_rumped_warbler"},
        {"text": "No yellow rump patch; either plain-faced pine-dweller or tiny bird with two-toned back and breast band", "next": "pa1_tiny_group", "photo": "pine_warbler"}
      ]
    },
    "pa1_tiny_group": {
      "q": "Is the bird tiny with a blue-gray back showing a contrasting yellow-green patch on the upper back, plus a dark breast band?",
      "tip": "Look for the two-toned back patch and breast band versus a plain olive-yellow pine-forest bird.",
      "choices": [
        {"text": "Tiny, blue-gray back with yellow-green upper-back patch, yellow throat/breast crossed by dark band, nests in Spanish moss", "species": "northern_parula", "photo": "northern_parula"},
        {"text": "Plain olive-yellow upperparts, dull yellow throat/breast, whitish belly, two bold wing bars, stays high in pines", "species": "pine_warbler", "photo": "pine_warbler"}
      ]
    },
    "pa2_root": {
      "q": "Is the bird brown above with bold dark streaking below, shaped more like a small thrush than a typical warbler, and does it walk while constantly bobbing its tail?",
      "tip": "Look at overall body shape and behavior first — the two waterthrushes look nothing like the other warblers in this group.",
      "choices": [
        {"text": "Yes — brown above, streaked below, thrush-shaped, constant tail-bobbing", "next": "pa2_waterthrush", "photo": "louisiana_waterthrush"},
        {"text": "No — typical small warbler shape with yellow, gray, orange, or olive tones and no thrush-like streaking", "next": "pa2_warbler8", "photo": "yellow_warbler"}
      ]
    },
    "pa2_waterthrush": {
      "q": "Does the white eyebrow stripe flare and widen behind the eye, does the bird have clearly pinkish legs, and is it found along fast-moving, rocky wooded streams?",
      "tip": "This is a genuinely tough pair — focus on eyebrow shape and stream type rather than plumage alone.",
      "choices": [
        {"text": "Eyebrow flares/widens behind the eye, pinkish legs, fast rocky streams", "species": "louisiana_waterthrush", "photo": "louisiana_waterthrush"},
        {"text": "Eyebrow stays an even width throughout, duller flesh-pink legs, swampy woods or stillwater pond edges", "species": "northern_waterthrush", "photo": "northern_waterthrush"}
      ]
    },
    "pa2_warbler8": {
      "q": "Is the bird overall yellow or olive-yellow with no bold contrasting black, gray, orange, or chestnut head pattern?",
      "tip": "Separate the plain yellowish warblers from the ones with strongly patterned heads.",
      "choices": [
        {"text": "Overall yellow or olive-yellow, no bold contrasting head pattern", "next": "pa2_yellowish", "photo": "yellow_warbler"},
        {"text": "Has a strongly patterned or contrastingly colored head (black, gray, orange, or chestnut)", "next": "pa2_contrast6", "photo": "kentucky_warbler"}
      ]
    },
    "pa2_yellowish": {
      "q": "Is the bird entirely bright yellow all over with a plain face and no streaking, versus drab olive-yellow with only faint, blurry breast streaking?",
      "tip": "Compare overall brightness — one is vividly yellow, the other is dull and drab.",
      "choices": [
        {"text": "Entirely bright yellow overall, plain yellow face, no wing bars needed for ID", "species": "yellow_warbler", "photo": "yellow_warbler"},
        {"text": "Drab olive-yellow overall, the plainest warbler in the region, faint blurry breast streaking", "species": "orange_crowned_warbler", "photo": "orange_crowned_warbler"}
      ]
    },
    "pa2_contrast6": {
      "q": "Does the bird show bold black head or facial markings — a black sideburn mask, a black necklace, or a solid black cap?",
      "tip": "This splits off the black-marked-head species from the orange-throated and plain/chestnut-headed ones.",
      "choices": [
        {"text": "Bold black facial mask, black necklace streaking, or a solid black cap present", "next": "pa2_blackhead3", "photo": "kentucky_warbler"},
        {"text": "No bold black head markings — instead shows a flaming orange face, plain gray head, or chestnut crown", "next": "pa2_nohead3", "photo": "blackburnian_warbler"}
      ]
    },
    "pa2_blackhead3": {
      "q": "Does the bird have a bright yellow face and underparts with a bold black 'sideburn' mask running from the eye down the neck, and forage low near the ground?",
      "tip": "Kentucky Warbler's yellow face and black sideburns plus ground-level habits set it apart from the other two, which are canopy/mid-story migrants with gray heads.",
      "choices": [
        {"text": "Bright yellow face and underparts, bold black sideburn mask, olive-green back, pinkish legs, forages near the ground in moist understory", "species": "kentucky_warbler", "photo": "kentucky_warbler"},
        {"text": "Gray or black-capped head pattern instead, forages higher in foliage or canopy during migration", "next": "pa2_magvsbp", "photo": "magnolia_warbler"}
      ]
    },
    "pa2_magvsbp": {
      "q": "Does the bird have a gray head with white eye-arcs, a black necklace of streaking across a yellow breast, a white wing patch, and a white tail band — or a solid black cap contrasting with white cheeks and orange-yellow legs?",
      "tip": "Magnolia shows a necklace and tail band; Blackpoll shows a cap-and-cheek pattern with bright legs.",
      "choices": [
        {"text": "Gray head, white eye-arcs, black necklace streaking on yellow breast, white wing patch, white tail band visible in flight", "species": "magnolia_warbler", "photo": "magnolia_warbler"},
        {"text": "Solid black cap contrasting with white cheeks, black-streaked sides, orange-yellow legs and feet", "species": "blackpoll_warbler", "photo": "blackpoll_warbler"}
      ]
    },
    "pa2_nohead3": {
      "q": "Does the bird show a flaming orange throat and face contrasting with a black head/back pattern?",
      "tip": "Blackburnian's fiery orange throat is unmistakable among this trio; the other two are much plainer or show chestnut tones.",
      "choices": [
        {"text": "Flaming orange throat and face contrasting with black head/back pattern, white wing patches, forages high in canopy", "species": "blackburnian_warbler", "photo": "blackburnian_warbler"},
        {"text": "No orange throat — instead a plain gray head or a chestnut-toned crown and throat", "next": "pa2_tenn_bb", "photo": "tennessee_warbler"}
      ]
    },
    "pa2_tenn_bb": {
      "q": "Does the bird have a plain gray head, olive-green back, and clean white underparts with no streaking — or a chestnut/bay crown and throat with dark legs and a buffy patch on the neck?",
      "tip": "Leg color and the presence of chestnut tones are the reliable separators here.",
      "choices": [
        {"text": "Plain gray head, olive-green back, white underparts, thin white eyebrow, no wing bars, no streaking", "species": "tennessee_warbler", "photo": "tennessee_warbler"},
        {"text": "Chestnut/bay crown, throat, and sides, black face with buffy neck patch, dark legs and feet", "species": "bay_breasted_warbler", "photo": "bay_breasted_warbler"}
      ]
    },
    "pa3_root": {
      "q": "Is the bird noticeably larger and bulkier than a typical warbler, with a thick heavy bill?",
      "tip": "Size and bill thickness separate the chat from all other warblers immediately",
      "choices": [
        {"text": "By far the largest warbler, bulky-bodied with a thick, heavy bill and white broken spectacles", "species": "yellow_breasted_chat", "photo": "yellow_breasted_chat"},
        {"text": "Normal small warbler size and build", "next": "pa3_n2", "photo": "cerulean_warbler"}
      ]
    },
    "pa3_n2": {
      "q": "Does the bird forage high in the forest canopy with sky-blue or blue-green upperparts?",
      "tip": "Cerulean stays high overhead and shows a short tail with white wing bars",
      "choices": [
        {"text": "Blue above (male sky-blue, female blue-green) with a thin dark necklace band, short tail with white wing bars, stays high in canopy", "species": "cerulean_warbler", "photo": "cerulean_warbler"},
        {"text": "Not blue above; forages lower or has different coloring", "next": "pa3_n3", "photo": "cape_may_warbler"}
      ]
    },
    "pa3_n3": {
      "q": "Does the underside show bold black streaking (a tiger-striped or necklace pattern)?",
      "tip": "Several species in this group show heavy black markings on the underparts",
      "choices": [
        {"text": "Underparts show bold black streaking or a necklace pattern", "next": "pa3_n4", "photo": "cape_may_warbler"},
        {"text": "Underparts plain or with only faint/rusty streaking, no bold black necklace", "next": "pa3_n7", "photo": "palm_warbler"}
      ]
    },
    "pa3_n4": {
      "q": "Does the bird have a chestnut cheek patch and tiger-striped yellow-and-black breast?",
      "tip": "Cape May's chestnut cheek is distinctive among the streaked-breast warblers",
      "choices": [
        {"text": "Chestnut cheek patch, tiger-striped yellow-and-black breast", "species": "cape_may_warbler", "photo": "cape_may_warbler"},
        {"text": "No chestnut cheek patch", "next": "pa3_n5", "photo": "canada_warbler"}
      ]
    },
    "pa3_n5": {
      "q": "Is the back blue-gray with complete yellow spectacles (eye-ring and lores) and no wing bars?",
      "tip": "Canada Warbler shows a bold black necklace against a blue-gray back",
      "choices": [
        {"text": "Blue-gray back, bold necklace of black streaks across breast, complete yellow spectacles, no wing bars", "species": "canada_warbler", "photo": "canada_warbler"},
        {"text": "Olive back with black streaking confined mostly to the sides/flanks", "next": "pa3_n6", "photo": "prairie_warbler"}
      ]
    },
    "pa3_n6": {
      "q": "Does the bird habitually bob and pump its tail, with black streaking along the sides and face rather than a breast necklace?",
      "tip": "Prairie Warbler's constant tail-bobbing and scrubby habitat are key clues",
      "choices": [
        {"text": "Yellow breast with bold black streaking on the sides, black facial markings, habitually bobs/pumps tail, found in scrubby second growth", "species": "prairie_warbler", "photo": "prairie_warbler"},
        {"text": "Breeding adult shows bold chestnut/rust streaking down the sides (not black), yellow-green crown, black eye-line and mustache mark", "species": "chestnut_sided_warbler", "photo": "chestnut_sided_warbler"}
      ]
    },
    "pa3_n7": {
      "q": "Is the bird plain brownish overall, constantly pumping its tail while foraging low or on the ground?",
      "tip": "Palm Warbler is one of the few ground-foraging, tail-pumping warblers present in winter",
      "choices": [
        {"text": "Plain brownish overall, constant tail-pumping, yellow undertail coverts, forages low or on the ground", "species": "palm_warbler", "photo": "palm_warbler"},
        {"text": "Not plain brown; brighter yellow or gray-hooded plumage, forages in foliage rather than on the ground", "next": "pa3_n8", "photo": "blue_winged_warbler"}
      ]
    },
    "pa3_n8": {
      "q": "Does the bird have blue-gray wings with two bold white wing bars and a yellow head with just a black eye-line (no full hood or cap)?",
      "tip": "Blue-winged Warbler is the only one of the remaining species with obvious white wing bars",
      "choices": [
        {"text": "Bright yellow head and underparts, black eye-line (not a mask), blue-gray wings with two bold white wing bars", "species": "blue_winged_warbler", "photo": "blue_winged_warbler"},
        {"text": "No wing bars present", "next": "pa3_n9", "photo": "wilsons_warbler"}
      ]
    },
    "pa3_n9": {
      "q": "Does the bird show a solid black cap on the head, versus a gray hood-like head with a bold white eye-ring?",
      "tip": "Wilson's has a neat black cap; Nashville has a gray hood and white eye-ring instead",
      "choices": [
        {"text": "Small and bright yellow overall, olive-green back, neat solid black cap on male, no wing bars", "species": "wilsons_warbler", "photo": "wilsons_warbler"},
        {"text": "Gray hood-like head with a bold white eye-ring, bright yellow throat and underparts, olive-green back, no wing bars", "species": "nashville_warbler", "photo": "nashville_warbler"}
      ]
    },
    "pa4_root": {
      "q": "Is the bird much larger and boldly patterned, with a black or brown hood, rufous flanks, white belly, and a red eye?",
      "tip": "Look for size and bold hood/flank contrast",
      "choices": [
        {"text": "Yes — large sparrow-relative with black/brown hood, rufous flanks, white belly, red eye, scratches loudly in leaf litter", "species": "eastern_towhee", "photo": "eastern_towhee"},
        {"text": "No — a smaller, more typical sparrow", "next": "pa4_n1", "photo": "song_sparrow"}
      ]
    },
    "pa4_n1": {
      "q": "Does the breast show obvious dark streaking?",
      "tip": "Check for streaks vs. a plain, clean breast",
      "choices": [
        {"text": "Yes — breast is streaked with dark marks", "next": "pa4_n2", "photo": "song_sparrow"},
        {"text": "No — breast is plain and unstreaked", "next": "pa4_n3", "photo": "vesper_sparrow"}
      ]
    },
    "pa4_n2": {
      "q": "Are the breast streaks heavy and coarse, converging into a dark central breast spot?",
      "tip": "Look for a single dark 'stickpin' spot at the center of the chest",
      "choices": [
        {"text": "Yes — heavy blackish streaks with a central breast spot, gray face with rusty stripes", "species": "song_sparrow", "photo": "song_sparrow"},
        {"text": "No — streaks are finer and don't form a central spot", "next": "pa4_n4", "photo": "savannah_sparrow"}
      ]
    },
    "pa4_n4": {
      "q": "Are the streaks fine and even across a white breast, on a notched-tailed bird of open grassy fields?",
      "tip": "Consider habitat: open grassland vs. brushy thicket",
      "choices": [
        {"text": "Yes — fine even streaking on white breast, notched short tail, pinkish legs, open fields/pastures", "species": "savannah_sparrow", "photo": "savannah_sparrow"},
        {"text": "No — fine, crisp, buffy streaking on a buffy-washed breast, grayish face with thin eye-ring, skulks in dense brushy thickets", "species": "lincolns_sparrow", "photo": "lincolns_sparrow"}
      ]
    },
    "pa4_n3": {
      "q": "Does the bird show white outer tail feathers flashing in flight along with a small chestnut shoulder patch?",
      "tip": "Watch the tail as the bird flushes",
      "choices": [
        {"text": "Yes — streaky brown sparrow of open fields, white outer tail feathers, thin eye-ring, chestnut bend of wing, notched tail", "species": "vesper_sparrow", "photo": "vesper_sparrow"},
        {"text": "No — lacks white outer tail feathers and chestnut shoulder patch", "next": "pa4_n5", "photo": "white_throated_sparrow"}
      ]
    },
    "pa4_n5": {
      "q": "Is the bird notably larger with a crisp white throat patch bordered by a dark malar stripe and a yellow spot before the eye?",
      "tip": "Look for the bold white throat bib and yellow lores",
      "choices": [
        {"text": "Yes — larger sparrow with crisp white throat patch, yellow lores, plain grayish breast", "species": "white_throated_sparrow", "photo": "white_throated_sparrow"},
        {"text": "No — smaller, no white throat bib", "next": "pa4_n6", "photo": "field_sparrow"}
      ]
    },
    "pa4_n6": {
      "q": "Does the bird have a bright pink bill and a plain gray face with no black eyeline?",
      "tip": "Check bill color and whether an eyeline is present",
      "choices": [
        {"text": "Yes — bright pink bill, plain unstreaked gray face, plain rusty cap, buffy-white breast", "species": "field_sparrow", "photo": "field_sparrow"},
        {"text": "No — dark bill, bold white eyebrow stripe, and a black eyeline through the eye, with a plain gray breast", "species": "chipping_sparrow", "photo": "chipping_sparrow"}
      ]
    },
    "pa5_root": {
      "q": "What habitat is the bird in?",
      "tip": "Salt/brackish coastal marsh species are restricted to that habitat and never found away from it.",
      "choices": [
        {"text": "Salt marsh or brackish coastal marsh", "next": "pa5_marsh1", "photo": "nelsons_sparrow"},
        {"text": "Freshwater marsh, wet ditches, grassy fields, or wooded thickets", "next": "pa5_upland1", "photo": "fox_sparrow"}
      ]
    },
    "pa5_marsh1": {
      "q": "Is the face and breast strikingly bright orange-buff, or dull olive-gray?",
      "tip": "Nelson's and Seaside sparrows often occur in the same marshes, but differ sharply in color and streaking.",
      "choices": [
        {"text": "Dull olive-gray overall with blurry grayish breast streaking, yellow lores, large long bill", "species": "seaside_sparrow", "photo": "seaside_sparrow"},
        {"text": "Strikingly bright orange-buff face and breast with a sharp gray cheek patch and crisp fine streaking", "species": "nelsons_sparrow", "photo": "nelsons_sparrow"}
      ]
    },
    "pa5_upland1": {
      "q": "Is it a large, chunky sparrow with heavy triangular reddish-brown breast spots converging to a central spot?",
      "tip": "Fox Sparrow scratches vigorously in leaf litter with both feet and shows reddish-brown tail/wings against a grayer head/back.",
      "choices": [
        {"text": "Large chunky sparrow, reddish-brown tail and wings, heavy converging breast spots, in wooded thickets/brush", "species": "fox_sparrow", "photo": "fox_sparrow"},
        {"text": "Smaller sparrow, plain or finely streaked breast, in grassy or marshy fields", "next": "pa5_upland2", "photo": "swamp_sparrow"}
      ]
    },
    "pa5_upland2": {
      "q": "Is it closely tied to freshwater/brackish marshy vegetation, with a rusty wing panel and gray face/breast?",
      "tip": "Swamp Sparrow is the only one of this remaining group found in wet marshy habitat rather than upland grassy fields.",
      "choices": [
        {"text": "Rich rusty wing panel, gray face and breast, whitish throat, streaked back with rusty cap; wet marshy vegetation", "species": "swamp_sparrow", "photo": "swamp_sparrow"},
        {"text": "Found in grassy fields, weedy edges, or scrub rather than marsh", "next": "pa5_field1", "photo": "leconte_sparrow"}
      ]
    },
    "pa5_field1": {
      "q": "Does it show an intensely bright orange-buff face and breast with bold blackish back streaking?",
      "tip": "LeConte's Sparrow is similarly orange-faced to Nelson's/Seaside but found in drier grassy or sedge fields, not marsh.",
      "choices": [
        {"text": "Small, intensely orange-buff face/breast, white central crown stripe, bold blackish streaked back, white-and-chestnut streaked sides; drier grassy/sedge fields", "species": "leconte_sparrow", "photo": "leconte_sparrow"},
        {"text": "Plain grayish-buff or buffy breast, not strikingly orange", "next": "pa5_field2", "photo": "clay_colored_sparrow"}
      ]
    },
    "pa5_field2": {
      "q": "Does it have a distinct pale gray patch on the side of the neck (nape) and a dark mustache stripe framing a pale throat?",
      "tip": "Clay-colored Sparrow shows a crisp gray nape patch and mustache stripe, unlike the plainer-faced grassland sparrows.",
      "choices": [
        {"text": "Plain grayish-buff unstreaked breast, pale gray nape patch, dark mustache stripe, brown-streaked crown; weedy fields/scrub", "species": "clay_colored_sparrow", "photo": "clay_colored_sparrow"},
        {"text": "No gray nape patch or mustache stripe; plain buffy breast with a flat head", "next": "pa5_field3", "photo": "grasshopper_sparrow"}
      ]
    },
    "pa5_field3": {
      "q": "Does it show chestnut-edged wing feathers with fine streaking limited to the sides, and an olive-greenish tinge to a large flat head?",
      "tip": "Henslow's Sparrow is extremely secretive and rarely flushes, unlike the more easily flushed Grasshopper Sparrow.",
      "choices": [
        {"text": "Large flat head with olive-greenish tinge, chestnut-edged wings, fine streaking limited to sides; dense grassy/weedy fields, extremely secretive", "species": "henslows_sparrow", "photo": "henslows_sparrow"},
        {"text": "Plain unstreaked buffy breast, pale central crown stripe, short tail, no chestnut wing edges; grassy fields/pastures, buzzy insect-like trill", "species": "grasshopper_sparrow", "photo": "grasshopper_sparrow"}
      ]
    },
    "pa6_root": {
      "q": "Is the bill small, thin, and pointed (finch-type) rather than long and blackbird-like?",
      "tip": "Look at overall bill shape and size first",
      "choices": [
        {"text": "Small, thin, sharply pointed conical bill; small compact finch", "next": "pa6_finches", "photo": "american_goldfinch"},
        {"text": "Longer, heavier, or more blackbird/oriole-like bill; larger body", "next": "pa6_icterids", "photo": "red_winged_blackbird"}
      ]
    },
    "pa6_finches": {
      "q": "Does the bird show bright yellow body with a black cap (breeding) or plain olive-yellow, with an undulating flight?",
      "tip": "American Goldfinch is smaller and more uniformly yellow than the reddish finches",
      "choices": [
        {"text": "Lemon-yellow with black cap and wings (or duller olive-yellow), tiny thin bill, weedy fields and feeders", "species": "american_goldfinch", "photo": "american_goldfinch"},
        {"text": "Reddish wash on head/breast rather than yellow, streaked brown flanks", "next": "pa6_redfinches", "photo": "house_finch"}
      ]
    },
    "pa6_redfinches": {
      "q": "Is the red color a localized red-orange wash limited to the head, throat, and rump, with obvious brown streaking on the sides?",
      "tip": "House Finch shows patchy red; Purple Finch is washed with color over the whole head, breast, and back",
      "choices": [
        {"text": "Red-orange confined to head/throat/rump, streaky brown sides, plain unstreaked back; female plain streaky gray-brown; common in towns and at feeders year-round", "species": "house_finch", "photo": "house_finch"},
        {"text": "Raspberry-to-wine-purple wash covering entire head, breast, and back with no distinct flank streaking; female has bold whitish eyebrow and dark cheek patch; irregular winter visitor", "species": "purple_finch", "photo": "purple_finch"}
      ]
    },
    "pa6_icterids": {
      "q": "Is the bird an oriole-type (slim body, slightly curved pointed bill, orange/chestnut and black plumage, builds hanging woven nest)?",
      "tip": "Orioles are more slender and colorful than blackbirds and grackles",
      "choices": [
        {"text": "Slim oriole shape with orange or chestnut coloring and black", "next": "pa6_orioles", "photo": "baltimore_oriole"},
        {"text": "Blackbird, grackle, cowbird, or meadowlark shape", "next": "pa6_blackbirds_main", "photo": "red_winged_blackbird"}
      ]
    },
    "pa6_orioles": {
      "q": "Is the male flame-orange with a solid black head, larger-bodied than the other oriole?",
      "tip": "Baltimore Oriole is larger and flame-orange; Orchard Oriole is our smallest oriole and dark chestnut",
      "choices": [
        {"text": "Flame-orange and black, solid black head, white-edged wing bars; larger oriole, spring/fall migrant", "species": "baltimore_oriole", "photo": "baltimore_oriole"},
        {"text": "Smaller, slimmer oriole; male rich dark chestnut/burnt-orange and black; female olive-yellow with white wing bars; summer resident", "species": "orchard_oriole", "photo": "orchard_oriole"}
      ]
    },
    "pa6_blackbirds_main": {
      "q": "Does the bird have a very long, wedge- or V-keeled tail typical of a grackle?",
      "tip": "Grackles show a long keeled or boat-shaped tail, unlike cowbirds, meadowlarks, bobolinks, and red-winged blackbirds",
      "choices": [
        {"text": "Long keeled or deeply V-shaped 'boat' tail, larger blackbird overall", "next": "pa6_grackles", "photo": "common_grackle"},
        {"text": "Shorter, more normal tail shape, not strongly keeled", "next": "pa6_nongrackle", "photo": "red_winged_blackbird"}
      ]
    },
    "pa6_grackles": {
      "q": "Is the bird strictly tied to coastal salt/brackish marsh, or does it also range widely inland (urban areas, farmland, parking lots)?",
      "tip": "Boat-tailed is coastal-only; Common and Great-tailed both occur well inland",
      "choices": [
        {"text": "Restricted almost entirely to coastal marshes and beaches; dark eyes in Louisiana birds; very long, deeply V-keeled tail", "species": "boat_tailed_grackle", "photo": "boat_tailed_grackle"},
        {"text": "Found well inland in a variety of open habitats, not restricted to coastal marsh", "next": "pa6_grackles2", "photo": "common_grackle"}
      ]
    },
    "pa6_grackles2": {
      "q": "Does the bird have bright yellow eyes and an especially large body with a very long, deeply V-keeled tail, favoring open urban/agricultural areas?",
      "tip": "Great-tailed Grackle is larger than Common Grackle with a deeper tail keel and expanding urban/agricultural range",
      "choices": [
        {"text": "Bright yellow eyes, very large body, deeply V-keeled tail, common in open urban areas, farmland, and parking lots, an expanding species", "species": "great_tailed_grackle", "photo": "great_tailed_grackle"},
        {"text": "Pale yellow eyes, smaller and less deeply keeled tail than Great-tailed, iridescent bronze-purple sheen, widespread statewide including inland woodlands, farmland, and lawns", "species": "common_grackle", "photo": "common_grackle"}
      ]
    },
    "pa6_nongrackle": {
      "q": "Does the bird show bright yellow underparts with a bold black V-shaped necklace on the breast, and walk (rather than hop) in open grassland?",
      "tip": "Eastern Meadowlark's yellow breast and black V-necklace are unique among this group",
      "choices": [
        {"text": "Bright yellow breast with black V necklace, streaky brown-and-black back, white outer tail feathers, walks in pastures and hayfields", "species": "eastern_meadowlark", "photo": "eastern_meadowlark"},
        {"text": "No yellow breast/black V necklace; solid-colored, brown-headed, streaky, or rusty-edged plumage", "next": "pa6_nonmeadow", "photo": "red_winged_blackbird"}
      ]
    },
    "pa6_nonmeadow": {
      "q": "Does the bird show extensive rusty-brown feather edging over a blackish base (fall/winter), pale yellowish eye, and live specifically in wooded swamps or flooded bottomland forest?",
      "tip": "Rusty Blackbird is tied to wooded swamp habitat, unlike the open-country red-winged blackbird, cowbird, and bobolink",
      "choices": [
        {"text": "Rusty-brown edged feathers over black base, pale eye, found in wooded swamps and flooded woodlands in winter", "species": "rusty_blackbird", "photo": "rusty_blackbird"},
        {"text": "No rusty feather edging; plain black, brown-headed, or boldly patterned black-and-cream/streaky plumage in open habitats", "next": "pa6_openland", "photo": "red_winged_blackbird"}
      ]
    },
    "pa6_openland": {
      "q": "Does the male have a solid contrasting brown head on an otherwise glossy black body, with a short, thick, finch-like conical bill, often near livestock?",
      "tip": "Brown-headed Cowbird's brown head and stubby conical bill separate it from Red-winged Blackbird and Bobolink",
      "choices": [
        {"text": "Glossy black body with contrasting solid brown head, short thick conical bill, forages on ground near livestock; brood parasite", "species": "brown_headed_cowbird", "photo": "brown_headed_cowbird"},
        {"text": "No solid brown head; red-and-yellow shoulder patches or an 'upside-down' black-and-cream breeding pattern", "next": "pa6_marshfield", "photo": "red_winged_blackbird"}
      ]
    },
    "pa6_marshfield": {
      "q": "Does the male show red-and-yellow shoulder patches (epaulets) on an otherwise glossy black body, favoring marshes and wet fields?",
      "tip": "Red-winged Blackbird's epaulets are diagnostic; Bobolink instead shows an 'upside-down' pattern of black below with pale nape/back and prefers rice fields/grasslands",
      "choices": [
        {"text": "Glossy black male with red-and-yellow epaulets (sometimes just a thin yellow line); heavily brown-streaked, sparrow-like female; marshes, wet fields, and ditches", "species": "red_winged_blackbird", "photo": "red_winged_blackbird"},
        {"text": "Breeding male solid black below with creamy-yellow nape and large pale patches on back/wings ('upside-down' pattern); fall birds plain buffy-yellow and sparrow-like; found in rice fields, grasslands, and hayfields, migrant", "species": "bobolink", "photo": "bobolink"}
      ]
    },
    "pa7_root": {
      "q": "Is the bird active mainly at night/dusk with cryptic mottled brown-and-black plumage and a tiny bill with a wide gape, or is it a daytime-active flycatcher with a broader bill and upright perching posture?",
      "tip": "Nightjars (goatsuckers) roost silently on the ground by day and forage for insects on the wing at dusk/night; flycatchers perch upright and sally after insects in daylight.",
      "choices": [
        {"text": "Cryptic nocturnal nightjar with mottled bark-brown/gray/black camouflage plumage", "next": "pa7_nightjar1", "photo": "common_nighthawk"},
        {"text": "Daytime flycatcher, more solidly colored, perches upright and sallies for insects", "next": "pa7_fly1", "photo": "eastern_phoebe"}
      ]
    },
    "pa7_nightjar1": {
      "q": "Does the bird have long, pointed wings with a bold white wing patch and a shallowly forked tail, often seen flying over towns at dusk?",
      "tip": "Common Nighthawk is slimmer with pointed, white-patched wings and flies in open skies over cities; the two whip-poor-will-type nightjars have rounded wings with no white patches and stay low over woodland.",
      "choices": [
        {"text": "Pointed wings with bold white patch, forked tail, forages high over open areas/towns", "species": "common_nighthawk", "photo": "common_nighthawk"},
        {"text": "Rounded wings, no white wing patches, roosts on the ground/branches in woodland", "next": "pa7_nightjar2", "photo": "chuck_wills_widow"}
      ]
    },
    "pa7_nightjar2": {
      "q": "Is the bird very large and big-headed (12-13 in) with an enormous gape, resting lengthwise on branches or open sandy woodland floor, versus a smaller bird of deciduous/mixed woodland edges?",
      "tip": "Chuck-will's-widow is notably larger and heavier than Eastern Whip-poor-will, favors dry pine/pine-oak woods and bottomland edges, and gives a rolling 'chuck-will's-WID-ow' song; Whip-poor-will is smaller, found in deciduous/mixed woodlands and clearings, and gives a repeated 'whip-poor-will' call.",
      "choices": [
        {"text": "Large, big-headed, enormous gape, dry pine/pine-oak woodland or bottomland edge, 'chuck-will's-WID-ow' song", "species": "chuck_wills_widow", "photo": "chuck_wills_widow"},
        {"text": "Smaller, deciduous/mixed woodland and forest edges, repeated 'whip-poor-will' call", "species": "eastern_whip_poor_will", "photo": "eastern_whip_poor_will"}
      ]
    },
    "pa7_fly1": {
      "q": "Does the bird show any bold, unmistakable colors or patterns (bright red plumage, a black-and-white body with a white tail band, or an extremely long deeply forked salmon-pink tail), or is it a more subdued brown/gray/olive flycatcher?",
      "tip": "Vermilion Flycatcher, Eastern Kingbird, and Scissor-tailed Flycatcher are all visually striking and hard to confuse with anything else; the rest of this group is much plainer brown, gray, or olive.",
      "choices": [
        {"text": "Bold, highly distinctive coloration or tail shape", "next": "pa7_bold1", "photo": "vermilion_flycatcher"},
        {"text": "Plainer brown/gray/olive flycatcher, no bold red or strikingly patterned tail", "next": "pa7_plain1", "photo": "eastern_phoebe"}
      ]
    },
    "pa7_bold1": {
      "q": "Is the bird brilliant scarlet-red (male) or peachy-washed (female/immature), or does it instead show black-and-white body/tail-band or salmon-pink forked tail patterns?",
      "tip": "Vermilion Flycatcher's male is unmistakably scarlet-red with a blackish mask; no other Louisiana flycatcher shows this much red.",
      "choices": [
        {"text": "Brilliant scarlet-red crown/underparts (male) or peachy wash (female), blackish mask, low perches near water/open country", "species": "vermilion_flycatcher", "photo": "vermilion_flycatcher"},
        {"text": "Black-and-white body with white tail band, or pale gray body with extremely long forked salmon-pink tail", "next": "pa7_bold2", "photo": "eastern_kingbird"}
      ]
    },
    "pa7_bold2": {
      "q": "Does the bird have an extremely long, deeply forked pale gray tail with salmon-pink outer feathers, or is it black above and clean white below with a black tail tipped in a crisp white band and no long tail streamers?",
      "tip": "Scissor-tailed Flycatcher has an unmistakable long forked tail silhouette; Eastern Kingbird has a short black tail with a crisp white terminal band and aggressively mobs larger birds.",
      "choices": [
        {"text": "Extremely long, deeply forked gray tail with salmon-pink outer feathers, pale gray head/back", "species": "scissor_tailed_flycatcher", "photo": "scissor_tailed_flycatcher"},
        {"text": "Black above, clean white below, black tail with crisp white terminal band, aggressively chases crows/hawks", "species": "eastern_kingbird", "photo": "eastern_kingbird"}
      ]
    },
    "pa7_plain1": {
      "q": "Does the bird constantly pump/wag its tail while perched with a plain grayish head/back and no wing bars, or does it lack this tail-pumping habit and instead show wing bars and/or a crest?",
      "tip": "Phoebes (Sayornis) habitually pump their tails and lack bold wing bars, unlike the crested Myiarchus and the wing-barred Contopus/Empidonax flycatchers.",
      "choices": [
        {"text": "Constantly pumps tail, plain grayish head/back, all-dark bill, no strong wing bars", "next": "pa7_phoebe1", "photo": "eastern_phoebe"},
        {"text": "Does not habitually pump tail; shows wing bars and/or a bushy crest", "next": "pa7_crested1", "photo": "great_crested_flycatcher"}
      ]
    },
    "pa7_phoebe1": {
      "q": "Does the bird have a whitish belly with only a faint pale wash and a subtly darker/hooded head, found near water, bridges, and building eaves, or does it have a warm cinnamon-orange belly and undertail and prefer bare open fields?",
      "tip": "Eastern Phoebe has a whitish belly and nests under bridges/eaves near water; Say's Phoebe shows a warm orange belly and favors open fields and bare ground, and is only a rare visitor to Louisiana versus the regularly occurring Eastern Phoebe.",
      "choices": [
        {"text": "Whitish belly, faint or absent eye-ring, subtly hooded gray-brown head, perches near water/bridges/eaves", "species": "eastern_phoebe", "photo": "eastern_phoebe"},
        {"text": "Warm cinnamon-orange belly and undertail, gray-brown head/back, open fields and bare ground, rare visitor", "species": "says_phoebe", "photo": "says_phoebe"}
      ]
    },
    "pa7_crested1": {
      "q": "Is the bird notably large for a flycatcher with a lemon-yellow belly, rusty-orange edges in the wings and tail, and a bushy ragged crest, nesting in tree cavities, or is it smaller/mid-sized with pale wing bars and no yellow belly or crest?",
      "tip": "Great Crested Flycatcher stands out among this group with its yellow belly, rusty wing/tail edges, and shaggy crest; the remaining species (wood-pewee and the two Empidonax) are smaller, lack a crest, and lack yellow bellies.",
      "choices": [
        {"text": "Large flycatcher, lemon-yellow belly, rusty-orange wing/tail edges, bushy crest, nests in tree cavities", "species": "great_crested_flycatcher", "photo": "great_crested_flycatcher"},
        {"text": "Smaller/mid-sized flycatcher with pale wing bars, no crest, no yellow belly", "next": "pa7_pewee1", "photo": "eastern_wood_pewee"}
      ]
    },
    "pa7_pewee1": {
      "q": "Is the bird noticeably larger with an olive wash across the breast and no obvious eye-ring, giving a slow whistled 'pee-a-wee' song, or is it a smaller Empidonax flycatcher with a whitish throat/belly and a faint eye-ring?",
      "tip": "Eastern Wood-Pewee is larger than the Empidonax pair and lacks an obvious eye-ring, with a distinctive slow, plaintive 'pee-a-wee' song; Acadian and Willow Flycatchers are smaller, nearly identical Empidonax species.",
      "choices": [
        {"text": "Larger, grayish-olive, olive wash on breast, no obvious eye-ring, slow whistled 'pee-a-wee' song", "species": "eastern_wood_pewee", "photo": "eastern_wood_pewee"},
        {"text": "Small Empidonax flycatcher, whitish throat/belly, two pale wing bars, faint eye-ring — visually near-identical pair", "next": "pa7_empid1", "photo": "acadian_flycatcher"}
      ]
    },
    "pa7_empid1": {
      "q": "Does the bird give an explosive, emphatic 'pizza!' song and breed in shady, mature bottomland hardwood forest ravines near running water, or does it give a burry, sneezy 'fitz-bew' song and favor open, brushy wet thickets and willow tangles (only passing through Louisiana on migration)?",
      "tip": "Acadian and Willow Flycatchers are essentially identical in plumage — voice and habitat are the only reliable field marks. Acadian is olive-green and a summer breeder in shady forest interior; Willow is olive-brown and only a migrant favoring sunny, shrubby wet thickets.",
      "choices": [
        {"text": "Olive-green, explosive 'pizza!' song, shady mature bottomland forest ravines near running water, summer breeder", "species": "acadian_flycatcher", "photo": "acadian_flycatcher"},
        {"text": "Olive-brown, burry 'fitz-bew' song, open shrubby wet thickets and willow tangles, migrant only", "species": "willow_flycatcher", "photo": "willow_flycatcher"}
      ]
    },
    "pa8_root": {
      "q": "Is the bird tiny (3-4 in) with a needle-thin bill and hovering flight, or all-black/mostly blue with a heavier bill?",
      "tip": "Hummingbirds are unmistakably tiny with needle-thin bills; all other species here are larger songbirds.",
      "choices": [
        {"text": "Tiny (3–4 in), needle-thin straight bill, hovers at flowers", "next": "pa8_hummingbirds", "photo": "ruby_throated_hummingbird"},
        {"text": "Larger songbird, thicker conical or heavy bill", "next": "pa8_largebody", "photo": "northern_cardinal"}
      ]
    },
    "pa8_hummingbirds": {
      "q": "Is the back and flanks iridescent emerald-green, or bright rufous-orange?",
      "tip": "Ruby-throated shows a green back; Rufous shows rufous-orange on the back and flanks.",
      "choices": [
        {"text": "Iridescent emerald-green back and crown", "species": "ruby_throated_hummingbird", "photo": "ruby_throated_hummingbird"},
        {"text": "Bright rufous-orange back, flanks, and tail", "species": "rufous_hummingbird", "photo": "rufous_hummingbird"}
      ]
    },
    "pa8_largebody": {
      "q": "Is the plumage entirely glossy black or blue with black markings (corvid/jay), or is it a finch-like bird with red, blue, yellow, or streaked plumage (cardinalid)?",
      "tip": "Crows and jays are corvids with black bills and bold black-and-blue/black patterns; cardinals, grosbeaks, buntings, and tanagers have thick conical or cone-shaped bills.",
      "choices": [
        {"text": "Corvid: entirely black, or blue with black necklace/crest", "next": "pa8_corvids", "photo": "blue_jay"},
        {"text": "Cardinalid: thick conical bill, colorful or streaked plumage", "next": "pa8_cardinalids", "photo": "northern_cardinal"}
      ]
    },
    "pa8_corvids": {
      "q": "Does the bird have bright blue upperparts with a crest and black necklace, or is it entirely glossy black?",
      "tip": "Blue Jay is the only blue corvid in this group; crows are entirely black.",
      "choices": [
        {"text": "Bright blue upperparts, pointed crest, black necklace band", "species": "blue_jay", "photo": "blue_jay"},
        {"text": "Entirely glossy black plumage", "next": "pa8_crows", "photo": "american_crow"}
      ]
    },
    "pa8_crows": {
      "q": "Is it a large crow (17.5 in) with a heavy bill giving a flat 'caw-caw', or a smaller, slimmer-billed crow (14-16 in) giving a nasal two-syllable 'uh-uh' call, often near water?",
      "tip": "Fish Crow is noticeably smaller and slimmer-billed than American Crow, with a distinct nasal double call versus the American Crow's single flat caw.",
      "choices": [
        {"text": "Larger (17.5 in), heavy black bill, flat 'caw-caw' call", "species": "american_crow", "photo": "american_crow"},
        {"text": "Smaller (14–16 in), slimmer bill, nasal 'uh-uh' call, near water", "species": "fish_crow", "photo": "fish_crow"}
      ]
    },
    "pa8_cardinalids": {
      "q": "Is the plumage mostly or entirely red (or reddish with a crest/mask), or is it blue, yellow, black-and-white, or streaked?",
      "tip": "Northern Cardinal, Summer Tanager, and Scarlet Tanager are the reddest species in this group.",
      "choices": [
        {"text": "Mostly or entirely red-bodied", "next": "pa8_redbirds", "photo": "northern_cardinal"},
        {"text": "Blue, multicolored, yellow, or streaked plumage", "next": "pa8_other_cardinalids", "photo": "blue_grosbeak"}
      ]
    },
    "pa8_redbirds": {
      "q": "Does the bird have a pointed crest and a black face mask around the bill, or is it crestless without a face mask?",
      "tip": "Northern Cardinal is the only red bird here with a crest and black facial mask.",
      "choices": [
        {"text": "Prominent pointed crest, black mask around bill and eyes", "species": "northern_cardinal", "photo": "northern_cardinal"},
        {"text": "No crest, no black facial mask, plain red or rosy body", "next": "pa8_tanagers", "photo": "summer_tanager"}
      ]
    },
    "pa8_tanagers": {
      "q": "Is the bird entirely rosy-red with no black anywhere in the wings, or scarlet-red with contrasting jet-black wings and tail?",
      "tip": "Summer Tanager shows solid rosy-red with no black in the wings; Scarlet Tanager (a rare migrant) has jet-black wings and tail contrasting with its scarlet body.",
      "choices": [
        {"text": "Entirely rosy-red, no black in the wings, pale bulbous bill", "species": "summer_tanager", "photo": "summer_tanager"},
        {"text": "Scarlet-red body with jet-black wings and tail", "species": "scarlet_tanager", "photo": "scarlet_tanager"}
      ]
    },
    "pa8_other_cardinalids": {
      "q": "Is the bird primarily blue (or blue combined with red/green), or is it yellow with a black V-bib or streaky brown, or does it show a bold rose/black-and-white pattern?",
      "tip": "Blue Grosbeak, Painted Bunting, and Indigo Bunting are the blue/multicolored members; Rose-breasted Grosbeak and Dickcissel are the remaining patterned species.",
      "choices": [
        {"text": "Blue plumage (solid blue, or blue head with red/green)", "next": "pa8_blue_group", "photo": "blue_grosbeak"},
        {"text": "Yellow breast with black V-bib, or black head/white body with rose breast patch", "next": "pa8_grosbeak_dickcissel", "photo": "rose_breasted_grosbeak"}
      ]
    },
    "pa8_blue_group": {
      "q": "Does the bird show a blue head with red underparts and a green back (or an all lime-green female), or is it uniformly blue (or brown) without that tricolor pattern?",
      "tip": "Painted Bunting males are unmistakably tricolor (blue head, red underparts, green back); females/immatures are uniform lime-green, unlike any other blue-group species here.",
      "choices": [
        {"text": "Blue head, red underparts, green back (male); or uniform lime-green (female/imm.)", "species": "painted_bunting", "photo": "painted_bunting"},
        {"text": "Uniform blue overall (male) or plain brown (female), no tricolor pattern", "next": "pa8_grosbeak_indigo", "photo": "blue_grosbeak"}
      ]
    },
    "pa8_grosbeak_indigo": {
      "q": "Does the bird have a very large, thick silver-gray bill with chestnut-brown wing bars, or a smaller, slimmer bill with no wing bars?",
      "tip": "Blue Grosbeak is larger and bulkier with a noticeably bigger bill and chestnut wing bars; Indigo Bunting is smaller and slimmer with a smaller bill and no wing bars.",
      "choices": [
        {"text": "Very large thick bill, chestnut-brown wing bars, bulkier body", "species": "blue_grosbeak", "photo": "blue_grosbeak"},
        {"text": "Smaller slimmer bill, no wing bars, uniform blue (male) or plain brown (female)", "species": "indigo_bunting", "photo": "indigo_bunting"}
      ]
    },
    "pa8_grosbeak_dickcissel": {
      "q": "Does the bird have a black head and back with white underparts and a bold rose-red breast patch (massive pale bill), or a yellow breast with a black V-shaped throat bib and chestnut shoulder patch (meadowlark-like)?",
      "tip": "Rose-breasted Grosbeak shows a striking rose triangle on white underparts with a massive pale bill; Dickcissel resembles a small meadowlark with a yellow breast and black V-bib.",
      "choices": [
        {"text": "Black head/back, white underparts, rose-red breast patch, massive pale bill", "species": "rose_breasted_grosbeak", "photo": "rose_breasted_grosbeak"},
        {"text": "Yellow breast, black V-bib, chestnut shoulder patch, meadowlark-like", "species": "dickcissel", "photo": "dickcissel"}
      ]
    },
    "pa9_root": {
      "q": "Is the bird almost always seen flying, with a slim cigar-shaped body, curved narrow wings, and a very short spiny tail, never perching upright on branches?",
      "tip": "Look at overall body shape and whether it ever perches like a normal bird",
      "choices": [
        {"text": "Yes — cigar-shaped body, bowed wings, constantly on the wing, sooty gray-brown", "species": "chimney_swift", "photo": "chimney_swift"},
        {"text": "No — a more typical perching or tree-clinging bird shape", "next": "pa9_n2", "photo": "belted_kingfisher"}
      ]
    },
    "pa9_n2": {
      "q": "Does the bird have a long, heavy dagger-like bill and a big shaggy crest, and hunt by plunge-diving into water?",
      "tip": "Look for a stocky, big-headed fishing bird near water",
      "choices": [
        {"text": "Yes — blue-gray above, white collar, breast band, hovers/dives for fish", "species": "belted_kingfisher", "photo": "belted_kingfisher"},
        {"text": "No — bill is not adapted for fishing", "next": "pa9_n3", "photo": "yellow_billed_cuckoo"}
      ]
    },
    "pa9_n3": {
      "q": "Is the bird slim and long-tailed with a slightly curved bill (yellow on lower mandible) and a rufous flash in the flight feathers, rather than a stiff-tailed tree-clinging woodpecker?",
      "tip": "Look for a slender, secretive canopy bird versus a bark-clinging woodpecker",
      "choices": [
        {"text": "Yes — brownish-gray above, clean white below, long white-spotted undertail, rufous primaries", "species": "yellow_billed_cuckoo", "photo": "yellow_billed_cuckoo"},
        {"text": "No — a true woodpecker (Picidae) with a stiff tail and chisel bill for excavating bark/wood", "next": "pa9_n4", "photo": "pileated_woodpecker"}
      ]
    },
    "pa9_n4": {
      "q": "Is this a very large, crow-sized woodpecker with a tall flaming-red pointed crest and mostly black body?",
      "tip": "Consider overall size first — this species dwarfs the others",
      "choices": [
        {"text": "Yes — 16–19 in, black body, bold white neck stripes, red crest", "species": "pileated_woodpecker", "photo": "pileated_woodpecker"},
        {"text": "No — noticeably smaller than crow-sized", "next": "pa9_n5", "photo": "red_headed_woodpecker"}
      ]
    },
    "pa9_n5": {
      "q": "Does the bird have a solid, entirely crimson-red head (from throat to nape) contrasting with a solid black back and stark white body?",
      "tip": "Look for a fully red 'hood' versus red confined to a small crown/nape patch",
      "choices": [
        {"text": "Yes — whole head red both sexes, solid black back/tail, white body and rump, big white wing patch", "species": "red_headed_woodpecker", "photo": "red_headed_woodpecker"},
        {"text": "No — red is limited to crown/nape or absent, back is barred not solid black", "next": "pa9_n6", "photo": "red_bellied_woodpecker"}
      ]
    },
    "pa9_n6": {
      "q": "Does the bird show a fine black-and-white barred 'zebra-back' pattern, with red only on the crown/nape (not the whole head)?",
      "tip": "Check the back pattern and how much of the head is red",
      "choices": [
        {"text": "Yes — zebra-barred back, pale grayish-tan face, red from bill to nape (male) or nape only (female)", "species": "red_bellied_woodpecker", "photo": "red_bellied_woodpecker"},
        {"text": "No — back pattern is different (brown-barred, or solid white-striped)", "next": "pa9_n7", "photo": "northern_flicker"}
      ]
    },
    "pa9_n7": {
      "q": "Does the bird have a brown, black-barred back (not black-and-white) with a black breast crescent and yellow wing/tail shafts flashing in flight?",
      "tip": "Look for warm brown tones and a white rump patch as it flies away",
      "choices": [
        {"text": "Yes — brown barred back, black bib, yellow underwings/undertail, white rump, often feeds on the ground", "species": "northern_flicker", "photo": "northern_flicker"},
        {"text": "No — black-and-white plumage with a solid white back stripe or bold striped face", "next": "pa9_n8", "photo": "yellow_bellied_sapsucker"}
      ]
    },
    "pa9_n8": {
      "q": "Does the bird have a red forehead patch bordered by bold black-and-white striped face pattern, with a pale yellowish wash on the belly and neat rows of drilled sap wells nearby?",
      "tip": "Look for the striped face pattern and evidence of sap-well drilling, most likely in winter",
      "choices": [
        {"text": "Yes — red forehead, black-and-white face stripes, long white wing stripe, sap wells in bark", "species": "yellow_bellied_sapsucker", "photo": "yellow_bellied_sapsucker"},
        {"text": "No — plain black-and-white plumage with a solid white back stripe, no striped face pattern", "next": "pa9_n9", "photo": "downy_woodpecker"}
      ]
    },
    "pa9_n9": {
      "q": "Is the bill very short and stubby (much shorter than the depth of the head), with black spots/bars on the white outer tail feathers?",
      "tip": "This is the classic Downy vs. Hairy challenge — focus on bill length relative to head depth and tail pattern",
      "choices": [
        {"text": "Yes — tiny bird (5.5–7 in), stubby short bill, spotted outer tail feathers", "species": "downy_woodpecker", "photo": "downy_woodpecker"},
        {"text": "No — bill is long, about as long as the head is deep, and outer tail feathers are clean white with no spots", "species": "hairy_woodpecker", "photo": "hairy_woodpecker"}
      ]
    },
    "pa10_root": {
      "q": "Is this bird a swallow (aerial flier with pointed wings and forked/notched tail) or a wren (small skulking bird with a short, often-cocked tail)?",
      "tip": "Swallows have long pointed wings built for continuous aerial flight; wrens have short rounded wings and forage low in dense cover.",
      "choices": [
        {"text": "Long pointed wings, sleek streamlined body, forked or notched tail, seen flying over open water or fields", "next": "pa10_swallows", "photo": "barn_swallow"},
        {"text": "Small, chunky, short-winged bird that skulks low in vegetation, often cocking its tail upward", "next": "pa10_wrens", "photo": "carolina_wren"}
      ]
    },
    "pa10_swallows": {
      "q": "Does the tail show a deep fork with long streamers, or is it not deeply forked?",
      "tip": "Purple Martin and Barn Swallow both have glossy dark upperparts and a forked tail with streamers; the other four swallows have plain, notched, or square tails.",
      "choices": [
        {"text": "Tail forked, at least somewhat streamer-like; glossy dark upperparts", "next": "pa10_sw_forked", "photo": "purple_martin"},
        {"text": "Tail square, notched, or only shallowly forked with no streamers", "next": "pa10_sw_plain", "photo": "tree_swallow"}
      ]
    },
    "pa10_sw_forked": {
      "q": "Is the bird entirely glossy blue-black (or duller gray-brown female) and broad-chested, or does it have a rusty-orange throat and forehead with buffy underparts?",
      "tip": "Purple Martin is our largest swallow and lacks the rusty face of Barn Swallow; Barn Swallow shows a long deeply forked tail with obvious streamers.",
      "choices": [
        {"text": "Largest swallow, glossy blue-black male (duller gray-brown female/juvenile), broad-chested, tail only moderately forked, nests colonially in martin houses/gourds", "species": "purple_martin", "photo": "purple_martin"},
        {"text": "Deeply forked tail with long streamers, rusty-orange throat and forehead, buffy-orange underparts, steel-blue back, builds mud cup nests under eaves/bridges", "species": "barn_swallow", "photo": "barn_swallow"}
      ]
    },
    "pa10_sw_plain": {
      "q": "Is the tail square-tipped with a pale buffy-orange rump and chestnut throat, or is it a different shape/pattern?",
      "tip": "Cliff Swallow is the only one of this group with a square (not notched) tail, plus a distinctive orange rump patch and cream forehead patch.",
      "choices": [
        {"text": "Square-tipped tail, pale buffy-orange rump patch, dark chestnut throat, cream-colored forehead patch, builds gourd-shaped mud nests in colonies", "species": "cliff_swallow", "photo": "cliff_swallow"},
        {"text": "Slightly notched tail, no orange rump patch", "next": "pa10_sw_notched", "photo": "tree_swallow"}
      ]
    },
    "pa10_sw_notched": {
      "q": "Are the underparts clean immaculate white with glossy blue-green upperparts and no breast band, or is the bird plain brown with dingier underparts?",
      "tip": "Tree Swallow shows crisp white underparts and glossy blue-green upperparts with no chest markings; the remaining two species are plain brown above.",
      "choices": [
        {"text": "Glossy blue-green (can look blackish) upperparts, clean immaculate white underparts with no breast band, slightly notched tail; often forms huge winter flocks in coastal marshes", "species": "tree_swallow", "photo": "tree_swallow"},
        {"text": "Plain brown upperparts, no glossy blue-green sheen", "next": "pa10_sw_brown", "photo": "bank_swallow"}
      ]
    },
    "pa10_sw_brown": {
      "q": "Does the bird show a crisp, complete dark breast band contrasting sharply with a white throat, or a dingy grayish-brown throat/breast that fades gradually into the white belly with no distinct band?",
      "tip": "Bank Swallow has a bold complete breast band; Northern Rough-winged Swallow lacks any sharp band and looks uniformly dingy across the throat and breast.",
      "choices": [
        {"text": "Small and brown above, crisp complete dark breast band crossing a white throat and belly, fast fluttery flight, nests colonially in bank burrows", "species": "bank_swallow", "photo": "bank_swallow"},
        {"text": "Plain brown upperparts, dingy grayish-brown throat and breast fading gradually into white belly with no sharp band, nests solitarily in burrows/culverts/pipes", "species": "northern_rough_winged_swallow", "photo": "northern_rough_winged_swallow"}
      ]
    },
    "pa10_wrens": {
      "q": "Is the bird an unstreaked upland/dooryard wren, or does it show streaking/barring and favor wetland or dense-tangle habitat?",
      "tip": "Carolina and House Wrens are plain-backed birds of yards, gardens, and woodland edges; Winter, Sedge, and Marsh Wrens show streaking or barring and favor marshes, sedge meadows, or dense wet tangles.",
      "choices": [
        {"text": "Plain, unstreaked back; found in yards, gardens, thickets, or woodland understory", "next": "pa10_wr_upland", "photo": "carolina_wren"},
        {"text": "Streaked or barred plumage; found in marshes, sedge meadows, or dense tangles/root masses", "next": "pa10_wr_marsh", "photo": "winter_wren"}
      ]
    },
    "pa10_wr_upland": {
      "q": "Is the bird warm reddish-brown with a bold white eyebrow stripe and buffy-orange underparts, or plain grayish-brown with only a faint eyebrow stripe?",
      "tip": "Carolina Wren is richly colored with a bold white eyebrow and loud ringing 'teakettle' song; House Wren is plainer gray-brown with a much fainter eyebrow and a bubbly chattering song.",
      "choices": [
        {"text": "Warm reddish-brown upperparts, bold white eyebrow stripe, buffy-orange underparts, often cocks tail, loud ringing 'teakettle-teakettle-teakettle' song, year-round resident common near homes", "species": "carolina_wren", "photo": "carolina_wren"},
        {"text": "Plain grayish-brown, unstriped body, only a faint pale eyebrow stripe, bubbly chattering rapid song, mainly a winter resident/uncommon summer breeder", "species": "house_wren", "photo": "house_wren"}
      ]
    },
    "pa10_wr_marsh": {
      "q": "Is the bird tiny, very dark, with an extremely short stubby tail and belly barring, or a larger bird with streaking confined to the back/crown area found in grassy or cattail wetlands?",
      "tip": "Winter Wren is darker, tinier, and much shorter-tailed than the marsh-dwelling wrens, and forages mouse-like in dense tangles and root masses rather than open marsh vegetation.",
      "choices": [
        {"text": "Tiny and very dark rich brown, extremely short stubby tail often held straight up, faint dark barring on belly and flanks, skulks in dense tangles/root masses/downed logs", "species": "winter_wren", "photo": "winter_wren"},
        {"text": "Small buffy or streaked wren of grassy or cattail wetlands, larger than Winter Wren, short but not stub-like tail", "next": "pa10_wr_streaked", "photo": "marsh_wren"}
      ]
    },
    "pa10_wr_streaked": {
      "q": "Is the crown finely streaked like the back (buffy overall, favoring wet sedge/grass meadows), or is the crown unstreaked with a bold white eyebrow (favoring cattail/bulrush marsh)?",
      "tip": "Sedge Wren shows fine streaking on both crown and back and prefers drier sedge/grass habitat; Marsh Wren has an unstreaked crown, a bold white eyebrow, and streaking confined to the upper back, favoring cattail marsh.",
      "choices": [
        {"text": "Small and buffy overall, fine dark streaking on both crown and back, short often-cocked tail, secretive in wet sedge meadows/damp weedy fields/wet prairie", "species": "sedge_wren", "photo": "sedge_wren"},
        {"text": "Bold white eyebrow stripe, bold black-and-white streaking on the upper back only (crown unstreaked), larger than Sedge Wren, rapid gurgling rattling song, found in cattail/bulrush marsh", "species": "marsh_wren", "photo": "marsh_wren"}
      ]
    },
    "pa11_root": {
      "q": "Is this a tiny bird (under 5 in) with a black cap or crest, or a larger songbird (6.3 in or more)?",
      "tip": "Chickadees and titmice are noticeably smaller and rounder-bodied than thrushes, mockingbirds, catbirds, and thrashers.",
      "choices": [
        {"text": "Tiny (under 5 in), compact body, cap or crest on head", "next": "pa11_parid", "photo": "carolina_chickadee"},
        {"text": "Larger (6.3 in or more), slimmer or longer-bodied", "next": "pa11_thrush_mimid", "photo": "american_robin"}
      ]
    },
    "pa11_parid": {
      "q": "Does it have a solid black cap and black throat bib with clean white cheeks, or a pointed gray crest with rusty flanks?",
      "tip": "Both are common feeder birds, but the chickadee shows black on the head and throat while the titmouse shows a crest instead.",
      "choices": [
        {"text": "Black cap and black bib, white cheeks, gray back", "species": "carolina_chickadee", "photo": "carolina_chickadee"},
        {"text": "Pointed gray crest, rusty-orange flanks, large dark eye", "species": "tufted_titmouse", "photo": "tufted_titmouse"}
      ]
    },
    "pa11_thrush_mimid": {
      "q": "Is it a long-tailed skulker of thickets that mimics other birds' songs, or a rounder thrush of forest or open ground?",
      "tip": "Mockingbirds, catbirds, and thrashers (family Mimidae) are longer-tailed and often cock or flick the tail; true thrushes are more compact.",
      "choices": [
        {"text": "Long-tailed thicket bird, often mimics other species' songs", "next": "pa11_mimid", "photo": "northern_mockingbird"},
        {"text": "Compact thrush body, found in forest interior or open fields", "next": "pa11_turdid", "photo": "american_robin"}
      ]
    },
    "pa11_mimid": {
      "q": "Does it have rich reddish-brown upperparts with heavy dark streaking below and a long downcurved bill, or plain gray/slate plumage with no streaking?",
      "tip": "Brown Thrasher is richly colored and streaked below with a long curved bill and yellow eye, unlike the plain gray catbird and mockingbird.",
      "choices": [
        {"text": "Reddish-brown above, heavily streaked below, long downcurved bill, yellow eye", "species": "brown_thrasher", "photo": "brown_thrasher"},
        {"text": "Plain gray or slate-gray body, no streaking below", "next": "pa11_mock_catbird", "photo": "gray_catbird"}
      ]
    },
    "pa11_mock_catbird": {
      "q": "Does it show large white wing patches and white outer tail feathers, or a uniform slate-gray body with a black cap and rusty undertail?",
      "tip": "Northern Mockingbird flashes white in the wings and tail; Gray Catbird is uniformly slate-gray with a black cap and rust-colored undertail coverts.",
      "choices": [
        {"text": "Gray above, pale below, large white wing patches, white outer tail feathers, yellow eye", "species": "northern_mockingbird", "photo": "northern_mockingbird"},
        {"text": "Slate-gray overall, black cap, rusty-red undertail coverts, cat-like mewing call", "species": "gray_catbird", "photo": "gray_catbird"}
      ]
    },
    "pa11_turdid": {
      "q": "Does it have bold, solid coloring (blue or brick-orange) typical of open country, or a brown, spot-breasted plumage typical of forest interior?",
      "tip": "Eastern Bluebird and American Robin are strongly and solidly colored open-country birds; the remaining thrushes are brown-backed with spotted breasts and favor woods.",
      "choices": [
        {"text": "Solid blue or brick-orange coloring, favors open fields, pastures, or lawns", "next": "pa11_bluebird_robin", "photo": "eastern_bluebird"},
        {"text": "Brown or olive-brown above with a dark-spotted whitish breast, favors forest understory", "next": "pa11_spotted_thrush", "photo": "wood_thrush"}
      ]
    },
    "pa11_bluebird_robin": {
      "q": "Is the back and head blue, or is the breast brick-orange with a dark blackish head?",
      "tip": "Eastern Bluebird shows blue upperparts with a rusty throat/breast; American Robin is larger with a brick-orange breast and dark head, no blue.",
      "choices": [
        {"text": "Blue back, head, and wings; rusty-orange throat and breast; white belly", "species": "eastern_bluebird", "photo": "eastern_bluebird"},
        {"text": "Brick-orange breast and belly, gray-brown back, dark blackish head, yellow bill", "species": "american_robin", "photo": "american_robin"}
      ]
    },
    "pa11_spotted_thrush": {
      "q": "Is this the largest of the group with bold, large round black spots on the breast and a bright reddish head, or one of the smaller, more finely-spotted Catharus thrushes?",
      "tip": "Wood Thrush is the biggest and most boldly spotted Louisiana brown thrush, with its brightest reddish tones on the head and nape.",
      "choices": [
        {"text": "Plump, reddish-brown especially on head/nape, large bold round spots on white breast", "species": "wood_thrush", "photo": "wood_thrush"},
        {"text": "Smaller Catharus thrush with fainter, more uniform breast spotting", "next": "pa11_catharus", "photo": "hermit_thrush"}
      ]
    },
    "pa11_catharus": {
      "q": "Does the tail look reddish and contrasting against a duller olive-brown back (with a habit of slowly pumping the tail), or does the tail match the back color with no contrast?",
      "tip": "Hermit Thrush is the only one of these three that winters in Louisiana and shows a reddish tail against an olive-brown back, plus a tail-pumping habit; Veery and Swainson's show no such tail contrast.",
      "choices": [
        {"text": "Reddish tail contrasts with olive-brown back, plain grayish face, habitually pumps tail, present in winter", "species": "hermit_thrush", "photo": "hermit_thrush"},
        {"text": "Tail matches back color with no reddish contrast", "next": "pa11_veery_swainsons", "photo": "veery"}
      ]
    },
    "pa11_veery_swainsons": {
      "q": "Does it show a bold buffy eye-ring and buffy face, or a plain face with no strong eye-ring and more uniform warm reddish-brown upperparts?",
      "tip": "Swainson's Thrush has a distinctive bold buffy eye-ring and buffy face; Veery is the warmest, most uniformly reddish-brown above with only faint breast spotting and no strong eye-ring.",
      "choices": [
        {"text": "Bold buffy eye-ring and buffy face, olive-brown upperparts, breast clearly spotted", "species": "swainsons_thrush", "photo": "swainsons_thrush"},
        {"text": "Uniform warm reddish-brown above, plain face, only faint indistinct breast spotting", "species": "veery", "photo": "veery"}
      ]
    },
    "pa12_root": {
      "q": "Does the bird have a slim, slightly hooked bill and olive/gray plumage typical of a vireo, or is it one of the other songbird types (nuthatch, kinglet, or misc odds)?",
      "tip": "Vireos are plain, deliberate foragers with subtle spectacles/wing-bar patterns; the others have more distinctive shapes or behaviors.",
      "choices": [
        {"text": "Vireo-type: plain olive/gray bird with spectacles or eyebrow stripe, methodical canopy or thicket forager", "next": "pa12_vireo1", "photo": "red_eyed_vireo"},
        {"text": "Not a vireo: nuthatch, kinglet, shrike, starling, sparrow, gnatcatcher, creeper, waxwing, pipit, or lark", "next": "pa12_other1", "photo": "white_breasted_nuthatch"}
      ]
    },
    "pa12_vireo1": {
      "q": "Does the vireo have bold white or yellow 'spectacles' (eye-ring plus lores), or does it lack a strong facial pattern?",
      "tip": "Spectacled vireos (white-eyed, blue-headed, yellow-throated) show a ringed eye pattern; red-eyed and warbling vireos do not.",
      "choices": [
        {"text": "Bold spectacles (white or yellow eye-ring/lores) present", "next": "pa12_vireoSpec", "photo": "white_eyed_vireo"},
        {"text": "No strong spectacles; plain face or bold eyebrow stripe instead", "next": "pa12_vireoPlain", "photo": "red_eyed_vireo"}
      ]
    },
    "pa12_vireoSpec": {
      "q": "Are the spectacles yellow, or white?",
      "tip": "White-eyed Vireo has yellow spectacles and a white iris; Blue-headed and Yellow-throated Vireos differ in throat/head color.",
      "choices": [
        {"text": "Yellow spectacles, yellowish flanks, white iris (adult), skulks low in dense thickets", "species": "white_eyed_vireo", "photo": "white_eyed_vireo"},
        {"text": "White or yellow spectacles but head/throat pattern differs (blue-gray head or yellow throat)", "next": "pa12_vireoSpec2", "photo": "blue_headed_vireo"}
      ]
    },
    "pa12_vireoSpec2": {
      "q": "Does the vireo have a bright yellow throat and breast, or a blue-gray head with a white throat?",
      "tip": "Yellow-throated Vireo shows a bright yellow throat/breast and gray rump; Blue-headed Vireo shows a contrasting blue-gray head and white throat.",
      "choices": [
        {"text": "Bright yellow throat and breast contrasting with white belly, gray rump, bold yellow spectacles", "species": "yellow_throated_vireo", "photo": "yellow_throated_vireo"},
        {"text": "Blue-gray head sharply contrasting with olive back, bold white spectacles, white throat", "species": "blue_headed_vireo", "photo": "blue_headed_vireo"}
      ]
    },
    "pa12_vireoPlain": {
      "q": "Does the vireo have a red iris, gray cap, and bold black-and-white eyebrow stripe with no wing bars, or is it plain grayish-olive with no strong facial pattern at all?",
      "tip": "Red-eyed Vireo has a bold gray cap and eyebrow stripe; Warbling Vireo is the plainest, most nondescript vireo, often located by song alone.",
      "choices": [
        {"text": "Red iris, gray cap bordered by black-and-white eyebrow stripe, olive-green back, no wing bars, sings persistently in canopy", "species": "red_eyed_vireo", "photo": "red_eyed_vireo"},
        {"text": "Plain grayish-olive overall, faint pale eyebrow only, no wing bars, no strong facial pattern, best known by song", "species": "warbling_vireo", "photo": "warbling_vireo"}
      ]
    },
    "pa12_other1": {
      "q": "Is the bird a nuthatch or kinglet (tiny, tree-trunk or foliage forager with a specific crown/cap pattern), or one of the other miscellaneous species?",
      "tip": "Nuthatches creep on trunks; kinglets are tiny foliage gleaners with colorful crowns.",
      "choices": [
        {"text": "Nuthatch or kinglet", "next": "pa12_nuthKing", "photo": "white_breasted_nuthatch"},
        {"text": "Miscellaneous: shrike, starling, house sparrow, gnatcatcher, creeper, waxwing, pipit, or lark", "next": "pa12_misc1", "photo": "loggerhead_shrike"}
      ]
    },
    "pa12_nuthKing": {
      "q": "Does the bird creep headfirst down tree trunks with a stocky body and short tail (nuthatch), or is it a tiny, active foliage-gleaner with wing-flicking behavior (kinglet)?",
      "tip": "Nuthatches are trunk-climbers; kinglets stay in foliage and constantly flick their wings.",
      "choices": [
        {"text": "Nuthatch: creeps on trunks, stocky, short-tailed", "next": "pa12_nuthatch", "photo": "white_breasted_nuthatch"},
        {"text": "Kinglet: tiny, active foliage gleaner, flicks wings", "next": "pa12_kinglet", "photo": "ruby_crowned_kinglet"}
      ]
    },
    "pa12_nuthatch": {
      "q": "Does the nuthatch have a black cap with white face and breast in mature deciduous/mixed woodlands, or a tiny body with a brown cap tied to pine woods?",
      "tip": "White-breasted Nuthatch has a black cap and white face/breast in hardwoods; Brown-headed Nuthatch is tiny with a brown cap, restricted to pines.",
      "choices": [
        {"text": "Black cap (no black bib), white face and breast, blue-gray back, walks headfirst down trunks in deciduous/mixed woods", "species": "white_breasted_nuthatch", "photo": "white_breasted_nuthatch"},
        {"text": "Tiny size, brown cap, blue-gray back, squeaky rubber-duck call, climbs pine trunks in small chattering groups", "species": "brown_headed_nuthatch", "photo": "brown_headed_nuthatch"}
      ]
    },
    "pa12_kinglet": {
      "q": "Does the kinglet have a bold broken white eye-ring with a usually-hidden red crown patch, or a black-and-white striped face with an always-visible yellow-orange crown and no eye-ring?",
      "tip": "Ruby-crowned Kinglet shows a broken eye-ring and conceals its red crown; Golden-crowned Kinglet shows a bold striped face with an always-visible crown stripe.",
      "choices": [
        {"text": "Bold broken white eye-ring, plain olive-gray body, wing bars, male's red crown patch usually hidden", "species": "ruby_crowned_kinglet", "photo": "ruby_crowned_kinglet"},
        {"text": "Bold black-and-white striped face, yellow-orange crown patch bordered in black always visible, no eye-ring", "species": "golden_crowned_kinglet", "photo": "golden_crowned_kinglet"}
      ]
    },
    "pa12_misc1": {
      "q": "Is the bird a predatory-looking or human-associated species (shrike, starling, or house sparrow), or a small woodland/open-country species (gnatcatcher, creeper, waxwing, pipit, or lark)?",
      "tip": "Shrike, starling, and house sparrow are bold, common, human-tolerant species; the rest are more specialized woodland or field birds.",
      "choices": [
        {"text": "Shrike, starling, or house sparrow", "next": "pa12_boldGroup", "photo": "loggerhead_shrike"},
        {"text": "Gnatcatcher, creeper, waxwing, pipit, or lark", "next": "pa12_fieldWoodGroup", "photo": "blue_gray_gnatcatcher"}
      ]
    },
    "pa12_boldGroup": {
      "q": "Does the bird have a black facial mask and hooked bill and impale prey on thorns (a true predatory songbird), or is it an introduced species (starling or house sparrow)?",
      "tip": "Loggerhead Shrike is a predatory songbird with a hooked bill; starling and house sparrow are common introduced species.",
      "choices": [
        {"text": "Gray back, black mask through the eye, hook-tipped bill, impales prey on thorns/barbed wire, open country", "species": "loggerhead_shrike", "photo": "loggerhead_shrike"},
        {"text": "Introduced species: glossy speckled black bird or a sparrow-like bird near buildings", "next": "pa12_introduced", "photo": "european_starling"}
      ]
    },
    "pa12_introduced": {
      "q": "Is the bird glossy black with pale speckling and a yellow bill, or a stocky sparrow-like bird with a gray crown/black bib (male) or plain brown (female) found near buildings?",
      "tip": "European Starling is uniformly glossy/speckled black; House Sparrow is chunkier with a conical bill and sticks close to human structures.",
      "choices": [
        {"text": "Glossy black with iridescent sheen, pale spangled speckling, yellow bill (breeding), short square tail, struts on ground", "species": "european_starling", "photo": "european_starling"},
        {"text": "Stocky build, thick conical bill, male has gray crown/black bib/chestnut nape, female plain dingy brown; almost always near buildings", "species": "house_sparrow", "photo": "house_sparrow"}
      ]
    },
    "pa12_fieldWoodGroup": {
      "q": "Is the bird a woodland species (tiny gnatcatcher, bark-climbing creeper, or crested waxwing), or an open-field ground bird (pipit or lark)?",
      "tip": "Gnatcatcher, creeper, and waxwing live in trees/woodlands; pipit and lark are ground birds of open fields.",
      "choices": [
        {"text": "Woodland species: gnatcatcher, creeper, or waxwing", "next": "pa12_woodlandOdds", "photo": "blue_gray_gnatcatcher"},
        {"text": "Open-field ground bird: pipit or lark", "next": "pa12_openField", "photo": "american_pipit"}
      ]
    },
    "pa12_woodlandOdds": {
      "q": "Is the bird tiny and blue-gray with a long black-and-white tail (gnatcatcher), or brown/bark-colored climbing tree trunks (creeper), versus crested with a black mask and yellow-tipped tail (waxwing)?",
      "tip": "Gnatcatcher and creeper are drab and cryptic; waxwing is sleek and crested with bold color accents.",
      "choices": [
        {"text": "Tiny, slender, blue-gray or bark-colored, long tail or trunk-climbing behavior (gnatcatcher or creeper)", "next": "pa12_gnatCreeper", "photo": "blue_gray_gnatcatcher"},
        {"text": "Sleek crest, black facial mask, yellow-tipped tail, small red waxy wing tips, travels in tight flocks stripping berries", "species": "cedar_waxwing", "photo": "cedar_waxwing"}
      ]
    },
    "pa12_gnatCreeper": {
      "q": "Is the bird blue-gray above with white underparts and a long black-and-white tail often cocked upward, or bark-colored and camouflaged, spiraling up tree trunks?",
      "tip": "Blue-gray Gnatcatcher forages actively in foliage with a flicking tail; Brown Creeper spirals up trunks like a woodpecker, then flies to the base of the next tree.",
      "choices": [
        {"text": "Blue-gray upperparts, white underparts, thin white eye-ring, long black-and-white tail flicked upward, active foliage gleaner", "species": "blue_gray_gnatcatcher", "photo": "blue_gray_gnatcatcher"},
        {"text": "Tiny, bark-colored and camouflaged, thin downcurved bill, stiff tail braced against bark, spirals upward from the base of trunks", "species": "brown_creeper", "photo": "brown_creeper"}
      ]
    },
    "pa12_openField": {
      "q": "Does the bird constantly bob/wag its tail while walking with plain streaky brown-gray plumage, or does it have a bold black facial mask, black breast band, and tiny head 'horns'?",
      "tip": "American Pipit is streaky and tail-bobbing; Horned Lark has a unique black mask, breast band, and feather tufts.",
      "choices": [
        {"text": "Slender, streaky brown-gray body, thin bill, constantly bobs/wags tail, white outer tail feathers flash in flight", "species": "american_pipit", "photo": "american_pipit"},
        {"text": "Black facial mask and black breast band on pale face, small dark head 'horns', walks rather than hops, pale brown upperparts", "species": "horned_lark", "photo": "horned_lark"}
      ]
    },
    "conn_1": {
      "q": "Is the bird a warbler with waterthrush-like streaking or plain yellow-olive tones, or is it one of the remaining songbird groups?",
      "tip": "This splits the waterthrush-like and plain yellow-olive warblers from the remaining songbird groups.",
      "choices": [
        {"text": "Warbler with waterthrush-like streaking or plain yellow-olive tones", "next": "pa2_root", "photo": "louisiana_waterthrush"},
        {"text": "One of the remaining songbird groups", "next": "conn_2", "photo": "chuck_wills_widow"}
      ]
    },
    "conn_2": {
      "q": "Is the bird a warbler with bold color or pattern (gray hood, yellow head, chestnut streaks, or tiger stripes), or is it one of the remaining songbird groups?",
      "tip": "This splits the boldly colored or patterned warblers from the remaining non-warbler groups.",
      "choices": [
        {"text": "Warbler with bold color/pattern — gray hood, yellow head, chestnut streaks, or tiger stripes", "next": "pa3_root", "photo": "yellow_breasted_chat"},
        {"text": "One of the remaining songbird groups", "next": "conn_3", "photo": "chuck_wills_widow"}
      ]
    },
    "conn_3": {
      "q": "Is the bird a sparrow of open fields or thickets (Chipping, Song, White-throated, Savannah, Towhee, Vesper, Field, or Lincoln's), or is it one of the remaining groups?",
      "tip": "This splits the open-field and thicket sparrows from the remaining groups.",
      "choices": [
        {"text": "Sparrow of open fields or thickets (Chipping, Song, White-throated, Savannah, Towhee, Vesper, Field, or Lincoln's)", "next": "pa4_root", "photo": "eastern_towhee"},
        {"text": "One of the remaining groups", "next": "conn_4", "photo": "chuck_wills_widow"}
      ]
    },
    "conn_4": {
      "q": "Is the bird a sparrow of marsh or grassland specialty habitat (Swamp, Grasshopper, Henslow's, Seaside, Nelson's, LeConte's, Fox, or Clay-colored), or is it one of the remaining groups?",
      "tip": "This splits the marsh and grassland specialty sparrows from the remaining groups.",
      "choices": [
        {"text": "Sparrow of marsh or grassland specialty habitat (Swamp, Grasshopper, Henslow's, Seaside, Nelson's, LeConte's, Fox, or Clay-colored)", "next": "pa5_root", "photo": "nelsons_sparrow"},
        {"text": "One of the remaining groups", "next": "conn_5", "photo": "chuck_wills_widow"}
      ]
    },
    "conn_5": {
      "q": "Is the bird a blackbird, oriole, grackle, or finch, or is it one of the remaining groups?",
      "tip": "This splits the blackbirds, orioles, grackles, and finches from the remaining groups.",
      "choices": [
        {"text": "Blackbird, oriole, grackle, or finch", "next": "pa6_root", "photo": "american_goldfinch"},
        {"text": "One of the remaining groups", "next": "conn_6", "photo": "chuck_wills_widow"}
      ]
    },
    "conn_6": {
      "q": "Is the bird a flycatcher or nightjar, or is it one of the remaining groups?",
      "tip": "This splits the flycatchers and nightjars from the remaining groups.",
      "choices": [
        {"text": "Flycatcher or nightjar", "next": "pa7_root", "photo": "common_nighthawk"},
        {"text": "One of the remaining groups", "next": "conn_7", "photo": "chuck_wills_widow"}
      ]
    },
    "conn_7": {
      "q": "Is the bird a cardinal, grosbeak, bunting, tanager, corvid (jay/crow), or hummingbird, or is it one of the remaining groups?",
      "tip": "This splits the cardinals, grosbeaks, buntings, tanagers, corvids, and hummingbirds from the remaining groups.",
      "choices": [
        {"text": "Cardinal, grosbeak, bunting, tanager, corvid (jay/crow), or hummingbird", "next": "pa8_root", "photo": "ruby_throated_hummingbird"},
        {"text": "One of the remaining groups", "next": "conn_8", "photo": "chuck_wills_widow"}
      ]
    },
    "conn_8": {
      "q": "Is the bird a woodpecker, kingfisher, cuckoo, or swift, or is it one of the remaining groups?",
      "tip": "This splits the woodpeckers, kingfisher, cuckoo, and swift from the remaining groups.",
      "choices": [
        {"text": "Woodpecker, kingfisher, cuckoo, or swift", "next": "pa9_root", "photo": "chimney_swift"},
        {"text": "One of the remaining groups", "next": "conn_9", "photo": "chuck_wills_widow"}
      ]
    },
    "conn_9": {
      "q": "Is the bird a swallow or wren, or is it one of the remaining groups?",
      "tip": "This splits the swallows and wrens from the remaining groups.",
      "choices": [
        {"text": "Swallow or wren", "next": "pa10_root", "photo": "barn_swallow"},
        {"text": "One of the remaining groups", "next": "conn_10", "photo": "chuck_wills_widow"}
      ]
    },
    "conn_10": {
      "q": "Is the bird a thrush, mockingbird, catbird, thrasher, chickadee, or titmouse, or is it a vireo, nuthatch, kinglet, shrike, starling, house sparrow, gnatcatcher, creeper, waxwing, pipit, or lark?",
      "tip": "This splits the thrushes, mimics, chickadee, and titmouse from the vireos, nuthatches, kinglets, and remaining odds and ends.",
      "choices": [
        {"text": "Thrush, mockingbird, catbird, thrasher, chickadee, or titmouse", "next": "pa11_root", "photo": "carolina_chickadee"},
        {"text": "Vireo, nuthatch, kinglet, shrike, starling, house sparrow, gnatcatcher, creeper, waxwing, pipit, or lark", "next": "pa12_root", "photo": "red_eyed_vireo"}
      ]
    }
  }
};
