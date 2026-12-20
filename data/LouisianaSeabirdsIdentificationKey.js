/* Seabirds of Louisiana: the dataset LouisianaSeabirdsIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaSeabirdsIdentificationKey",
  "pageTitle": "Louisiana Seabirds Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 23 species of Louisiana gulls, terns, pelicans, cormorants, loons, and grebes, with seasonal occurrence, habitats, features, and iNaturalist data.",
  "title": "Seabirds of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any gull, tern, pelican, or other waterbird you encounter",
  "tabLabel": "Key Out a Bird",
  "introTitle": "Identify Your Bird",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 23 Louisiana gulls, terns, pelicans, cormorants, anhingas, loons, grebes, and the skimmer — from common species to less-frequent migrants, winter visitors, and specialty species. Each species lists its typical Louisiana season alongside habitat, silhouette, bill shape, and behavior.",
  "introNote": "Several gulls and terns look very similar at a distance — pay close attention to bill color and pattern, leg color, and back shading (pale gray vs. dark slate) to separate look-alikes.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Cormorants, Pelicans & Loons", "group": "waterbird"},
    {"label": "Gulls & Terns", "group": "gull_tern"},
    {"label": "Other Seabirds", "group": "seabird"},
    {"label": "Rare / Notable", "group": "rare"}
  ],
  "againLabel": "Key Another Bird",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers all regularly occurring Louisiana species · Juveniles may differ substantially from adult descriptions",
  "headerPattern": "waves",
  "soundLabel": "Play Call",
  "inaturalist": {"ancestor": 3, "placeId": 27},
  "resources": ["ebird", "ebirdmap", "allaboutbirds", "macaulay"],
  "card": {
    "title": "Seabirds",
    "description": "Gulls, terns, pelicans, cormorants, loons, and grebes — identify 23 Louisiana seabird and open-water species.",
    "cover": "brown_pelican"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "double_crested_cormorant": {
      "name": "Double-crested Cormorant",
      "sci": "Nannopterum auritum",
      "family": "Phalacrocoracidae",
      "length": "28–35 in",
      "features": [
        "Overall blackish plumage with a long neck and stout, hook-tipped bill",
        "Bare orange-yellow skin on the face and throat (lores and gular pouch)",
        "Bright turquoise eye visible at close range",
        "Swims low in the water with bill tilted slightly upward; dives from the surface to pursue fish",
        "Often perches upright on snags, pilings, or wires with wings spread open to dry"
      ],
      "habitats": [
        "Lakes, rivers, bayous, coastal bays, and reservoirs statewide",
        "Common year-round resident and winter visitor, often in large communal roosts"
      ],
      "groups": ["waterbird"],
      "season": "Year-round resident",
      "records": 1114,
      "months": [201, 194, 208, 69, 15, 10, 13, 9, 24, 104, 156, 196],
      "taxonId": 1454382,
      "ebird": "doccor",
      "status": {"iucn": "LC", "louisiana": "S2S3B,S4N"},
      "wiki": {
        "title": "Double-crested cormorant",
        "url": "https://en.wikipedia.org/wiki/Double-crested_cormorant",
        "summary": "The double-crested cormorant is a member of the cormorant family of water birds. It is found near rivers and lakes and in coastal areas and is widely distributed across North America, from the Aleutian Islands in Alaska down to Florida and Mexico."
      }
    },
    "anhinga": {
      "name": "Anhinga",
      "sci": "Anhinga anhinga",
      "family": "Anhingidae",
      "length": "32–36 in",
      "features": [
        "Long, thin snake-like neck and a perfectly straight, sharply pointed dagger bill (no hook)",
        "Male: glossy black body with striking silvery-white streaking on the wing coverts and back",
        "Female/immature: buffy tan head, neck, and breast contrasting with a dark body",
        "Swims with only the head and slender neck above the water, giving rise to the nickname 'snakebird'",
        "Perches with wings and long fan-shaped tail spread wide to dry, often for extended periods"
      ],
      "habitats": [
        "Cypress swamps, forested wetlands, quiet bayous, and freshwater marshes",
        "Common warm-season resident in southern and central Louisiana swamps; some remain year-round in the south"
      ],
      "groups": ["waterbird"],
      "season": "Summer resident (year-round in south LA)",
      "records": 1901,
      "months": [220, 157, 165, 186, 124, 115, 166, 127, 164, 216, 233, 265],
      "taxonId": 5063,
      "ebird": "anhing",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Anhinga",
        "url": "https://en.wikipedia.org/wiki/Anhinga",
        "summary": "The anhinga, sometimes called darter, American darter, snakebird, or water turkey, is a water bird of the warmer parts of the Americas. The word anhinga comes from a'ñinga in the Brazilian Tupi language and means \"devil bird\" or \"snake bird\"."
      }
    },
    "american_white_pelican": {
      "name": "American White Pelican",
      "sci": "Pelecanus erythrorhynchos",
      "family": "Pelecanidae",
      "length": "50–65 in",
      "features": [
        "Enormous white body with bold black flight feathers visible only in flight",
        "Massive orange-yellow bill and pouch, and orange-yellow feet",
        "Feeds cooperatively by dipping the bill into the water while swimming in coordinated groups, does not plunge-dive",
        "Soars on very broad wings in tight flocks, often in a line or V, alternating flapping and gliding",
        "One of the heaviest flying birds in North America, with a wingspan up to 9 feet"
      ],
      "habitats": [
        "Large lakes, reservoirs, coastal bays, and expansive marshes",
        "Common winter visitor across Louisiana; does not breed in the state"
      ],
      "groups": ["waterbird"],
      "season": "Winter resident",
      "records": 800,
      "months": [146, 116, 105, 62, 24, 23, 9, 14, 9, 86, 124, 141],
      "taxonId": 4334,
      "ebird": "amwpel",
      "status": {"iucn": "LC", "louisiana": "S3N"},
      "wiki": {
        "title": "American white pelican",
        "url": "https://en.wikipedia.org/wiki/American_white_pelican",
        "summary": "The American white pelican is a large aquatic soaring bird from the order Pelecaniformes. It breeds in interior North America, moving south and to the coasts, as far as Costa Rica, in winter."
      }
    },
    "brown_pelican": {
      "name": "Brown Pelican",
      "sci": "Pelecanus occidentalis",
      "family": "Pelecanidae",
      "length": "39–54 in",
      "features": [
        "Grayish-brown body with silvery-gray upperwing coverts and a dark brownish belly",
        "Breeding adult shows a white/yellow head with a dark reddish-brown hindneck; non-breeding head is whiter",
        "Long bill with an extensible throat pouch, held bill-down against the chest in flight",
        "Feeds by spectacular plunge-diving headfirst from the air into the water",
        "Flies low over waves in lines, alternating slow wingbeats and glides"
      ],
      "habitats": [
        "Coastal bays, beaches, barrier islands, and estuaries along the Louisiana Gulf Coast",
        "Common year-round resident along the coast; Louisiana's state bird, and a conservation success story after DDT-era declines"
      ],
      "groups": ["waterbird"],
      "season": "Year-round resident",
      "records": 1416,
      "months": [197, 147, 128, 248, 108, 86, 34, 44, 53, 113, 170, 201],
      "taxonId": 4328,
      "ebird": "brnpel",
      "status": {"iucn": "LC", "louisiana": "S3?"},
      "wiki": {
        "title": "Brown pelican",
        "url": "https://en.wikipedia.org/wiki/Brown_pelican",
        "summary": "The brown pelican is a bird of the pelican family, Pelecanidae, one of three species found in the Americas and one of two that feed by diving into water."
      }
    },
    "laughing_gull": {
      "name": "Laughing Gull",
      "sci": "Leucophaeus atricilla",
      "family": "Laridae",
      "length": "15.4–18.1 in",
      "features": [
        "Smallest, slimmest common gull in Louisiana",
        "Long, pointed wings that are dark gray to blackish beneath and toward the tips",
        "Full black hood in breeding plumage; dusky gray head smudge in winter",
        "Drooping, medium-length reddish-black bill",
        "Loud, laughing 'ha-ha-ha' call, giving the species its name"
      ],
      "habitats": [
        "Beaches, piers, parking lots, and coastal waters",
        "Very common around fishing docks, boat landings, and marshes",
        "Often follows boats and forages in large mixed flocks"
      ],
      "groups": ["gull_tern"],
      "season": "Year-round resident (coastal)",
      "records": 1910,
      "months": [100, 124, 219, 555, 183, 140, 141, 112, 92, 162, 102, 110],
      "taxonId": 144514,
      "ebird": "laugul",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Laughing gull",
        "url": "https://en.wikipedia.org/wiki/Laughing_gull",
        "summary": "The laughing gull is a medium-sized gull of North and South America. Named from its laugh-like call, it is an opportunistic omnivore and scavenger. It breeds in large colonies mostly along the Atlantic coast of North America, the Caribbean, and northern South America."
      }
    },
    "ring_billed_gull": {
      "name": "Ring-billed Gull",
      "sci": "Larus delawarensis",
      "family": "Laridae",
      "length": "16.9–21.3 in",
      "features": [
        "Medium-sized gull, smaller and slimmer than Herring Gull",
        "Yellow legs and yellow bill with a complete black ring near the tip",
        "Pale gray back, white head and underparts (head streaked brownish in winter)",
        "Pale eye with a red orbital ring",
        "Common in large loafing flocks away from water, including parking lots"
      ],
      "habitats": [
        "Beaches, lakeshores, rivers, parking lots, and agricultural fields",
        "Very common in winter across Louisiana, including far from the coast"
      ],
      "groups": ["gull_tern"],
      "season": "Winter resident",
      "records": 702,
      "months": [154, 143, 56, 57, 7, 0, 3, 2, 1, 35, 128, 185],
      "taxonId": 4364,
      "ebird": "ribgul",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Ring-billed gull",
        "url": "https://en.wikipedia.org/wiki/Ring-billed_gull",
        "summary": "The ring-billed gull is a medium-sized gull native to North America, breeding in Canada and the northern Contiguous United States, and wintering mainly in the United States and northern Mexico. The genus name is from Latin Larus which appears to have referred to a gull or other large seabird."
      }
    },
    "herring_gull": {
      "name": "Herring Gull",
      "sci": "Larus argentatus",
      "family": "Laridae",
      "length": "22.8–26 in",
      "features": [
        "Large, bulky gull, noticeably bigger than Ring-billed Gull",
        "Pink legs (not yellow) and a stout yellow bill with a red spot near the tip of the lower mandible",
        "Pale gray back with black wingtips showing white spots ('mirrors')",
        "Streaked brownish head and neck in winter",
        "Takes 4 years to reach full adult plumage; immatures are mottled brown"
      ],
      "habitats": [
        "Coastal beaches, jetties, large lakes, and landfills",
        "Less numerous than Ring-billed and Laughing Gulls in Louisiana, mainly a winter visitor"
      ],
      "groups": ["gull_tern"],
      "season": "Winter resident",
      "records": 409,
      "months": [61, 59, 72, 82, 28, 5, 5, 3, 1, 31, 34, 46],
      "taxonId": 204533,
      "ebird": "euhgul1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Herring gull",
        "url": "https://en.wikipedia.org/wiki/Herring_gull",
        "summary": "Herring gull is a common name for several birds in the genus Larus, all formerly treated as a single species."
      }
    },
    "royal_tern": {
      "name": "Royal Tern",
      "sci": "Thalasseus maximus",
      "family": "Laridae",
      "length": "18.1–21.3 in",
      "features": [
        "Large tern with a slender, bright orange bill (not blood-red)",
        "Shaggy black crest on the crown, often ragged or incomplete (not a full solid cap) outside breeding season",
        "Pale gray upperparts, white underparts, deeply forked tail",
        "No obvious dark wedge on the underside of the wingtip in flight",
        "Plunge-dives for fish from moderate height over coastal waters"
      ],
      "habitats": [
        "Beaches, sandbars, jetties, and coastal bays",
        "Nests in dense colonies on barrier islands and dredge-spoil islands"
      ],
      "note": "Separated from the very similar Caspian Tern by its slimmer orange (not thick blood-red) bill, shaggier/more ragged black crest, and lack of a dark underwing tip patch.",
      "groups": ["gull_tern"],
      "season": "Year-round resident (coastal)",
      "records": 770,
      "months": [37, 21, 55, 229, 92, 103, 56, 47, 44, 73, 41, 31],
      "taxonId": 144539,
      "ebird": "royter1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Royal tern",
        "url": "https://en.wikipedia.org/wiki/Royal_tern",
        "summary": "The royal tern is a tern in the family Laridae. The species is endemic to the Americas, though vagrants have been identified in Europe."
      }
    },
    "caspian_tern": {
      "name": "Caspian Tern",
      "sci": "Hydroprogne caspia",
      "family": "Laridae",
      "length": "19.7–22.8 in",
      "features": [
        "Largest tern in Louisiana, bulkier and heavier-bodied than Royal Tern",
        "Thick, heavy, blood-red to deep orange-red bill",
        "Solid black cap (more complete than Royal Tern's shaggy crest) in breeding plumage",
        "Dark, blackish wedge visible on the underside of the wingtips in flight",
        "Deep, harsh croaking call, unlike other terns"
      ],
      "habitats": [
        "Large lakes, coastal bays, beaches, and estuaries",
        "Less colonial than Royal Tern, often seen singly or in small groups"
      ],
      "note": "Told from Royal Tern by its thicker, more blood-red bill, darker underwing tips in flight, and heavier overall build.",
      "groups": ["gull_tern"],
      "season": "Year-round resident (coastal)",
      "records": 309,
      "months": [21, 25, 31, 80, 36, 14, 3, 8, 30, 55, 21, 19],
      "taxonId": 144537,
      "ebird": "caster1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Caspian tern",
        "url": "https://en.wikipedia.org/wiki/Caspian_tern",
        "summary": "The Caspian tern is the world's largest species of tern, with a subcosmopolitan but scattered distribution. Despite its extensive range, it is monotypic of its genus, and has no accepted subspecies. The genus name is from Ancient Greek hudro-, \"water-\", and Latin progne, \"swallow\"."
      }
    },
    "forsters_tern": {
      "name": "Forster's Tern",
      "sci": "Sterna forsteri",
      "family": "Laridae",
      "length": "13–14.2 in",
      "features": [
        "Medium-small tern, slimmer and lighter than Royal or Caspian Tern",
        "Thin orange-red bill with a black tip in winter (mostly orange in summer)",
        "Black cap in breeding plumage; distinctive black patch through and behind the eye ('bandit mask') in winter",
        "Pale, frosty-white wingtips, paler than most other terns",
        "Deeply forked tail, described as 'marsh tern' habits"
      ],
      "habitats": [
        "Coastal marshes, bays, and estuaries year-round",
        "Also found on inland lakes and impoundments during migration and winter"
      ],
      "groups": ["gull_tern"],
      "season": "Year-round resident (coastal), more in winter",
      "records": 542,
      "months": [41, 41, 52, 156, 37, 13, 31, 26, 42, 72, 36, 53],
      "taxonId": 4457,
      "ebird": "forter",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Forster's tern",
        "url": "https://en.wikipedia.org/wiki/Forster's_tern",
        "summary": "Forster's tern is a tern in the family Laridae. The genus name Sterna is derived from Old English \"stearn\", \"tern\", and forsteri commemorates the naturalist Johann Reinhold Forster."
      }
    },
    "black_skimmer": {
      "name": "Black Skimmer",
      "sci": "Rynchops niger",
      "family": "Laridae",
      "length": "16.1–19.7 in",
      "features": [
        "Unique knife-like bill with the lower mandible distinctly longer than the upper — diagnostic, unlike any other LA bird",
        "Bright orange-red bill base fading to black at the tip",
        "Black upperparts and cap contrasting sharply with white underparts and forehead",
        "Long wings and low, buoyant flight while skimming the water's surface with the lower bill",
        "Short red-orange legs; often rests in tight lines on sandbars"
      ],
      "habitats": [
        "Sandy beaches, sandbars, and coastal lagoons",
        "Feeds by flying low over calm water, bill agape, slicing the surface",
        "Nests in colonies on open sand and shell beaches"
      ],
      "groups": ["gull_tern"],
      "season": "Summer resident (year-round in south coastal)",
      "records": 220,
      "months": [3, 7, 10, 48, 31, 28, 24, 29, 17, 18, 12, 10],
      "taxonId": 4496,
      "ebird": "blkski",
      "status": {"iucn": "LC", "louisiana": "S3"},
      "wiki": {
        "title": "Black skimmer",
        "url": "https://en.wikipedia.org/wiki/Black_skimmer",
        "summary": "The black skimmer is a tern-like seabird, one of three similar bird species in the skimmer genus Rynchops in the gull family Laridae. It breeds in North and South America."
      }
    },
    "pied_billed_grebe": {
      "name": "Pied-billed Grebe",
      "sci": "Podilymbus podiceps",
      "family": "Podicipedidae",
      "length": "12–15 in",
      "features": [
        "Small, chunky, brownish diving waterbird",
        "Stubby chicken-like bill",
        "Black ring on bill in breeding season",
        "Virtually tailless",
        "Lobed toes, not webbed feet",
        "Often sinks slowly underwater instead of diving"
      ],
      "habitats": ["Ponds, marshes, sloughs, and quiet backwaters"],
      "note": "Not a duck — grebes have lobed toes; its stubby bill separates it from the thin-billed Horned Grebe.",
      "groups": ["waterbird"],
      "season": "Year-round resident",
      "records": 691,
      "months": [139, 88, 74, 45, 8, 8, 8, 12, 19, 82, 129, 141],
      "taxonId": 4246,
      "ebird": "pibgre",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Pied-billed grebe",
        "url": "https://en.wikipedia.org/wiki/Pied-billed_grebe",
        "summary": "The pied-billed grebe is a species of the grebe family of water birds primarily found in ponds throughout the Americas."
      }
    },
    "horned_grebe": {
      "name": "Horned Grebe",
      "sci": "Podiceps auritus",
      "family": "Podicipedidae",
      "length": "12–15 in",
      "features": [
        "Slim grebe with a straight, thin bill",
        "Red eyes",
        "Winter plumage crisply black-and-white: dark cap/nape, white cheek/throat/foreneck",
        "Rides low in the water",
        "Lobed toes, not webbed feet"
      ],
      "habitats": ["Open lakes, ponds, and coastal bays in winter"],
      "note": "Distinguished from Pied-billed Grebe by its thin straight bill and crisp black-and-white winter head pattern.",
      "groups": ["waterbird", "rare"],
      "season": "Winter resident",
      "records": 58,
      "months": [9, 11, 4, 0, 0, 1, 0, 0, 0, 1, 14, 20],
      "taxonId": 4209,
      "ebird": "horgre",
      "status": {"iucn": "VU"},
      "wiki": {
        "title": "Horned grebe",
        "url": "https://en.wikipedia.org/wiki/Horned_grebe",
        "summary": "The horned grebe or Slavonian grebe is a relatively small and threatened species of waterbird in the family Podicipedidae. There are two subspecies, P. a. auritus, which breeds in Eurasia, and P. a. cornutus, which breeds in North America."
      }
    },
    "common_loon": {
      "name": "Common Loon",
      "sci": "Gavia immer",
      "family": "Gaviidae",
      "length": "26–36 in",
      "features": [
        "Large, heavy-bodied diving waterbird",
        "Thick, straight dagger bill held horizontally",
        "Sits low in the water",
        "Winter plumage: dark gray-brown above, white below",
        "Distinct white flank patch"
      ],
      "habitats": ["Large lakes and coastal waters in winter"],
      "note": "Much larger and heavier-billed than either grebe; unrelated to ducks but useful as a large diving-waterbird comparison.",
      "groups": ["waterbird", "rare"],
      "season": "Winter resident",
      "records": 203,
      "months": [36, 35, 38, 24, 11, 7, 0, 0, 0, 1, 18, 33],
      "taxonId": 4626,
      "ebird": "comloo",
      "status": {"iucn": "LC", "louisiana": "S4N"},
      "wiki": {
        "title": "Common loon",
        "url": "https://en.wikipedia.org/wiki/Common_loon",
        "summary": "The common loon or great northern diver is a large member of the loon, or diver, family of birds."
      }
    },
    "bonapartes_gull": {
      "name": "Bonaparte's Gull",
      "sci": "Chroicocephalus philadelphia",
      "family": "Laridae",
      "length": "12–14 in",
      "features": [
        "Small, delicate gull with buoyant, tern-like flight",
        "Black hood in breeding plumage; small dark ear spot in winter",
        "Thin black bill",
        "Pale pinkish legs",
        "White leading edge of the wing visible in flight"
      ],
      "habitats": ["Coastal bays and lakes", "Large inland lakes and reservoirs", "Sometimes flooded fields"],
      "note": "Much daintier and more buoyant in flight than the common Laughing or Ring-billed Gulls; often forages in tight flocks picking food from the water's surface.",
      "groups": ["gull_tern"],
      "season": "Winter resident",
      "records": 84,
      "months": [25, 18, 14, 5, 2, 0, 0, 0, 0, 0, 2, 23],
      "taxonId": 144502,
      "ebird": "bongul",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Bonaparte's gull",
        "url": "https://en.wikipedia.org/wiki/Bonaparte's_gull",
        "summary": "Bonaparte's gull is a gull found mainly in northern North America. At 28 to 38 cm in length, it is one of the smallest species of gull. Its plumage is mainly white with grey upperparts. During breeding season, Bonaparte's gull gains a slaty-black hood. The sexes are similar in appearance."
      }
    },
    "lesser_black_backed_gull": {
      "name": "Lesser Black-backed Gull",
      "sci": "Larus fuscus",
      "family": "Laridae",
      "length": "20–23 in",
      "features": [
        "Large gull with dark slate-gray to blackish back and wings",
        "Sharp contrast between dark upperparts and white head/underparts",
        "Yellow legs (unlike most large dark-backed gulls)",
        "Yellow bill with red spot on lower mandible",
        "Long wings extending well past the tail at rest"
      ],
      "habitats": [
        "Beaches and coastal waters",
        "Large lakes and reservoirs",
        "Landfills and parking lots with gull flocks"
      ],
      "note": "An increasingly regular but still uncommon winter visitor to the Gulf Coast; larger and noticeably darker-backed than any regularly occurring Louisiana gull, and told from similar dark-backed gulls by its yellow (not pink) legs.",
      "groups": ["gull_tern", "rare"],
      "season": "Winter resident, rare/local",
      "records": 217,
      "months": [15, 38, 38, 22, 5, 9, 2, 4, 15, 29, 37, 40],
      "taxonId": 4381,
      "ebird": "lbbgul",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Lesser black-backed gull",
        "url": "https://en.wikipedia.org/wiki/Lesser_black-backed_gull",
        "summary": "The lesser black-backed gull is a large gull that breeds on the Atlantic and Arctic coasts of Europe. It is migratory, wintering from the British Isles south to West Africa. However, it has increased dramatically in North America, especially along the east coast."
      }
    },
    "gull_billed_tern": {
      "name": "Gull-billed Tern",
      "sci": "Gelochelidon nilotica",
      "family": "Laridae",
      "length": "13–15 in",
      "features": [
        "Thick, short, all-black gull-like bill (not slender/pointed)",
        "Pale gray upperparts, white underparts",
        "Black cap in breeding plumage",
        "Long dark legs",
        "Broad-winged, buoyant flight"
      ],
      "habitats": ["Coastal marshes and beaches", "Agricultural fields and pastures", "Dredge-spoil islands for nesting"],
      "note": "Unlike other terns, forages mainly by hawking insects over marshes and fields rather than plunge-diving for fish.",
      "groups": ["gull_tern"],
      "season": "Summer resident (coastal breeder)",
      "records": 152,
      "months": [0, 3, 3, 44, 30, 13, 14, 11, 13, 20, 7, 4],
      "taxonId": 144536,
      "ebird": "gubter2",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Gull-billed tern",
        "url": "https://en.wikipedia.org/wiki/Gull-billed_tern",
        "summary": "The gull-billed tern is a tern in the family Laridae. It is widely distributed and breeds in scattered localities in Europe, Asia, northwest Africa, and the Americas. The Australian gull-billed tern was previously considered a subspecies."
      }
    },
    "least_tern": {
      "name": "Least Tern",
      "sci": "Sternula antillarum",
      "family": "Laridae",
      "length": "8.3–9.1 in",
      "features": [
        "Smallest tern in North America",
        "Yellow bill with a black tip",
        "White forehead patch contrasting with black cap",
        "Rapid, whirring wingbeats",
        "Pale gray upperparts, white underparts"
      ],
      "habitats": ["Sandy beaches and barrier islands", "Sandbars and gravel bars along rivers", "Coastal lagoons"],
      "groups": ["gull_tern"],
      "season": "Summer resident (coastal breeder)",
      "records": 330,
      "months": [0, 0, 0, 104, 84, 83, 48, 40, 13, 0, 0, 0],
      "taxonId": 144530,
      "ebird": "leater1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Least tern",
        "url": "https://en.wikipedia.org/wiki/Least_tern",
        "summary": "The least tern is a species of tern that breeds in North America and locally in northern South America. It is closely related to, and was formerly often considered conspecific with, the little tern of the Old World. Other close relatives include the yellow-billed tern and Peruvian tern, both from South America."
      }
    },
    "sandwich_tern": {
      "name": "Sandwich Tern",
      "sci": "Thalasseus sandvicensis",
      "family": "Laridae",
      "length": "14–15 in",
      "features": [
        "Slender black bill tipped bright yellow (\"dipped in mustard\")",
        "Shaggy black crest, often disheveled-looking",
        "Pale gray upperparts, white underparts",
        "Black legs",
        "Often found mixed in with Royal Tern flocks"
      ],
      "habitats": ["Coastal beaches and barrier islands", "Nearshore Gulf waters", "Tidal passes and inlets"],
      "groups": ["gull_tern"],
      "season": "Summer resident (coastal breeder)",
      "records": 290,
      "months": [0, 0, 9, 135, 43, 64, 32, 19, 8, 9, 2, 0],
      "taxonId": 144541,
      "ebird": "santer1",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Sandwich tern",
        "url": "https://en.wikipedia.org/wiki/Sandwich_tern",
        "summary": "The Sandwich tern is a tern in the family Laridae. It is very closely related to the lesser crested tern, Chinese crested tern, Cabot's tern, and elegant tern and has been known to interbreed with both elegant and lesser crested terns."
      }
    },
    "black_tern": {
      "name": "Black Tern",
      "sci": "Chlidonias niger",
      "family": "Laridae",
      "length": "9.1–10.2 in",
      "features": [
        "Breeding adults strikingly all sooty-black on head and body",
        "Pale gray wings and tail contrast with dark body",
        "Small, buoyant, floppy flight",
        "Non-breeding/winter plumage is gray-and-white with a dark cap patch and dark shoulder smudge",
        "Short, only slightly forked tail"
      ],
      "habitats": [
        "Freshwater marshes",
        "Rice fields and flooded agricultural land",
        "Lakes and impoundments during migration"
      ],
      "note": "Unlike any other Louisiana tern, breeding-plumaged birds are entirely dark-bodied; look for migrants over freshwater rice fields and marshes rather than the coast.",
      "groups": ["gull_tern"],
      "season": "Migrant (spring & fall)",
      "records": 153,
      "months": [0, 0, 0, 15, 51, 16, 39, 38, 19, 5, 0, 0],
      "taxonId": 4512,
      "ebird": "blkter",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Black tern",
        "url": "https://en.wikipedia.org/wiki/Black_tern",
        "summary": "The black tern is a small tern generally found in or near inland water that breeds in Europe, Western Asia and North America. In winter the birds migrate to coastal areas of Africa and South America."
      }
    },
    "franklins_gull": {
      "name": "Franklin's Gull",
      "sci": "Leucophaeus pipixcan",
      "family": "Laridae",
      "length": "13–15 in",
      "features": [
        "Full black hood in breeding plumage",
        "Bold white eye crescents above and below eye",
        "Dark red bill, short and slim",
        "Rosy blush on breast in breeding season"
      ],
      "habitats": ["Agricultural fields", "Lake shores and marshes", "Coastal areas during migration"],
      "note": "Distinguished from the similar, more common Laughing Gull by fuller black hood, complete white eye crescents, shorter bill, and rosy breast tinge; Franklin's Gull is a passage migrant while Laughing Gull breeds along the coast.",
      "groups": ["seabird"],
      "season": "Migrant (spring & fall)",
      "records": 86,
      "months": [1, 0, 1, 5, 7, 0, 0, 0, 0, 18, 56, 21],
      "taxonId": 144515,
      "ebird": "fragul",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Franklin's gull",
        "url": "https://en.wikipedia.org/wiki/Franklin's_gull",
        "summary": "Franklin's gull is a small gull. The genus name Leucophaeus is from Ancient Greek leukos, \"white\", and phaios, \"dusky\". The specific pipixcan is a Nahuatl name for a type of gull."
      }
    },
    "great_black_backed_gull": {
      "name": "Great Black-backed Gull",
      "sci": "Larus marinus",
      "family": "Laridae",
      "length": "28–31 in",
      "features": [
        "Largest gull species in the world",
        "Blackish-slate back and upperwings",
        "White head, neck, and underparts",
        "Massive bill and pink legs"
      ],
      "habitats": ["Coastal beaches", "Jetties and piers", "Large lakes and river mouths"],
      "note": "Much larger and darker-backed than the more common Herring Gull, with a bulkier build and heavier bill.",
      "groups": ["seabird"],
      "season": "Winter resident",
      "records": 3,
      "months": [1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      "taxonId": 4368,
      "ebird": "gbbgul",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Great black-backed gull",
        "url": "https://en.wikipedia.org/wiki/Great_black-backed_gull",
        "summary": "The great black-backed gull is the largest member of the gull and tern family Laridae. It is a very aggressive hunter, pirate and scavenger which breeds on the North Atlantic coasts and islands of northern Europe and northeastern North America."
      }
    },
    "common_tern": {
      "name": "Common Tern",
      "sci": "Sterna hirundo",
      "family": "Laridae",
      "length": "12–15 in",
      "features": [
        "Orange-red bill with black tip",
        "Pale gray underparts and back",
        "Dark wedge on outer primaries",
        "Deeply forked tail with dark outer edges"
      ],
      "habitats": ["Coastal beaches and mudflats", "Bays and estuaries", "Large lakes during migration"],
      "note": "Compare to Forster's Tern, which has an all-orange bill without a black tip (breeding), paler primaries, and a longer tail; also compare to Least Tern's much smaller size and yellow bill.",
      "groups": ["seabird"],
      "season": "Migrant (spring & fall)",
      "records": 83,
      "months": [0, 0, 1, 24, 39, 10, 2, 3, 1, 3, 2, 1],
      "taxonId": 4450,
      "ebird": "comter",
      "status": {"iucn": "LC"},
      "wiki": {
        "title": "Common tern",
        "url": "https://en.wikipedia.org/wiki/Common_tern",
        "summary": "The common tern is a seabird in the family Laridae. This bird has a circumpolar distribution, its four subspecies breeding in temperate and subarctic regions of Europe, Asia and North America. It is strongly migratory, wintering in coastal tropical and subtropical regions."
      }
    }
  },
  "key": {
    "root": {
      "q": "Is the bird a cormorant, anhinga, pelican, grebe, loon, or one of the larger gulls, or is it a tern, skimmer, or one of the smaller gulls?",
      "tip": "This splits the cormorants, pelicans, loons, grebes, and larger gulls from the terns, skimmer, and smaller gulls.",
      "choices": [
        {"text": "Cormorant, anhinga, pelican, grebe, loon, or one of the larger gulls", "next": "sb1_root", "photo": "laughing_gull"},
        {"text": "Tern, skimmer, or one of the smaller gulls", "next": "sb2_root", "photo": "black_skimmer"}
      ]
    },
    "sb1_root": {
      "q": "Is the bird a gull (medium-sized, gray-and-white, hook-tipped bill, often in loafing flocks) or a different type of waterbird?",
      "tip": "Gulls have thick, hooked bills and gray-and-white plumage; the other group includes pelicans, cormorants, anhingas, grebes, and loons.",
      "choices": [
        {"text": "Gull with gray back, white head/underparts, hook-tipped bill", "next": "sb1_gulls", "photo": "laughing_gull"},
        {"text": "Pelican, cormorant, anhinga, grebe, or loon", "next": "sb1_large_or_small", "photo": "double_crested_cormorant"}
      ]
    },
    "sb1_large_or_small": {
      "q": "Is the bird very large (over 3 feet long) with a huge bill/pouch, or smaller with a slender neck or compact diving body?",
      "tip": "Pelicans and cormorants/anhingas are large fish-eaters with pouched or hooked bills; grebes and loons are smaller diving waterbirds.",
      "choices": [
        {"text": "Very large body, massive bill or throat pouch", "next": "sb1_pelican_or_cormorant", "photo": "american_white_pelican"},
        {"text": "Smaller diving waterbird with straight thin bill", "next": "sb1_grebe_loon", "photo": "pied_billed_grebe"}
      ]
    },
    "sb1_pelican_or_cormorant": {
      "q": "Does the bird have an enormous throat pouch used for scoop-feeding or plunge-diving, or a slender hook-tipped bill without an obvious pouch?",
      "tip": "Pelicans have huge distensible throat pouches; cormorants and anhingas have narrower, hook-tipped or dagger bills.",
      "choices": [
        {"text": "Huge throat pouch, massive bill", "next": "sb1_pelicans", "photo": "american_white_pelican"},
        {"text": "Slender bill (hooked or dagger-straight), no obvious pouch", "next": "sb1_cormorant_anhinga", "photo": "double_crested_cormorant"}
      ]
    },
    "sb1_pelicans": {
      "q": "Is the plumage mostly white with black flight feathers, or mostly grayish-brown overall?",
      "tip": "American White Pelican is huge and white with black wingtips; Brown Pelican is dark grayish-brown all over.",
      "choices": [
        {"text": "Mostly white body, black flight feathers, huge orange-yellow bill", "species": "american_white_pelican", "photo": "american_white_pelican"},
        {"text": "Grayish-brown body, plunge-dives headfirst into water", "species": "brown_pelican", "photo": "brown_pelican"}
      ]
    },
    "sb1_cormorant_anhinga": {
      "q": "Does the bird have a stout, hook-tipped bill with bare orange-yellow facial skin, or a perfectly straight, sharply pointed dagger bill and snake-like neck?",
      "tip": "Cormorant bills are hook-tipped with orange facial skin; Anhinga has a straight pointed bill and very thin neck, often swimming with only head/neck showing.",
      "choices": [
        {"text": "Stout hook-tipped bill, orange-yellow face/throat skin, turquoise eye", "species": "double_crested_cormorant", "photo": "double_crested_cormorant"},
        {"text": "Straight dagger bill, thin snake-like neck, silvery streaking on back (male)", "species": "anhinga", "photo": "anhinga"}
      ]
    },
    "sb1_grebe_loon": {
      "q": "Is the bird large and heavy-bodied (26-36 in) with a thick straight dagger bill held horizontally, or small and compact (12-15 in)?",
      "tip": "Common Loon is much larger and heavier-billed than either grebe.",
      "choices": [
        {"text": "Large, heavy-bodied, thick dagger bill, white flank patch", "species": "common_loon", "photo": "common_loon"},
        {"text": "Small, compact diving bird with lobed toes", "next": "sb1_grebes", "photo": "pied_billed_grebe"}
      ]
    },
    "sb1_grebes": {
      "q": "Does the bird have a stubby, chicken-like bill, or a slim, straight, thin bill with red eyes?",
      "tip": "Pied-billed Grebe has a stubby bill (with a black ring in breeding season); Horned Grebe has a thin straight bill and crisp black-and-white winter head pattern.",
      "choices": [
        {"text": "Stubby chicken-like bill, chunky brownish body, virtually tailless", "species": "pied_billed_grebe", "photo": "pied_billed_grebe"},
        {"text": "Thin straight bill, red eyes, crisp black-and-white winter plumage", "species": "horned_grebe", "photo": "horned_grebe"}
      ]
    },
    "sb1_gulls": {
      "q": "Does the bird have a dark slate-gray to blackish back, or a pale gray back?",
      "tip": "Great Black-backed and Lesser Black-backed Gulls have dark backs; Laughing, Ring-billed, and Herring Gulls have pale gray backs.",
      "choices": [
        {"text": "Dark slate-gray to blackish back and upperwings", "next": "sb1_dark_backed", "photo": "great_black_backed_gull"},
        {"text": "Pale gray back", "next": "sb1_pale_backed", "photo": "laughing_gull"}
      ]
    },
    "sb1_dark_backed": {
      "q": "Are the legs yellow, or pink?",
      "tip": "Lesser Black-backed Gull has yellow legs; Great Black-backed Gull has pink legs and is the largest gull in the world.",
      "choices": [
        {"text": "Yellow legs, yellow bill with red spot, sharp contrast dark back/white head", "species": "lesser_black_backed_gull", "photo": "lesser_black_backed_gull"},
        {"text": "Pink legs, massive bill, blackish-slate back, white head/underparts", "species": "great_black_backed_gull", "photo": "great_black_backed_gull"}
      ]
    },
    "sb1_pale_backed": {
      "q": "Is the bird small and slim with a black hood or dusky head smudge and reddish-black bill, or larger without a black hood?",
      "tip": "Laughing Gull is the smallest, slimmest common gull with a drooping reddish-black bill and dark wingtips beneath; Ring-billed and Herring Gulls lack a black hood and have yellow or pink legs.",
      "choices": [
        {"text": "Small, slim, drooping reddish-black bill, dark hood or head smudge", "species": "laughing_gull", "photo": "laughing_gull"},
        {"text": "Larger, no black hood, yellow or pink legs", "next": "sb1_ringbill_herring", "photo": "ring_billed_gull"}
      ]
    },
    "sb1_ringbill_herring": {
      "q": "Does the bird have yellow legs with a black-ringed yellow bill, or pink legs with a yellow bill showing a red spot on the lower mandible?",
      "tip": "Ring-billed Gull is smaller/slimmer with yellow legs and a black ring on the bill; Herring Gull is larger and bulkier with pink legs and a red spot on the bill.",
      "choices": [
        {"text": "Yellow legs, yellow bill with complete black ring near tip", "species": "ring_billed_gull", "photo": "ring_billed_gull"},
        {"text": "Pink legs, stout yellow bill with red spot near tip, larger/bulkier", "species": "herring_gull", "photo": "herring_gull"}
      ]
    },
    "sb2_root": {
      "q": "Does the bird have a uniquely knife-like bill with the lower mandible distinctly longer than the upper?",
      "tip": "Look at the bill shape first — one species is unmistakable.",
      "choices": [
        {"text": "Yes, bizarre elongated lower mandible, orange-red base fading to black tip", "species": "black_skimmer", "photo": "black_skimmer"},
        {"text": "No, bill is a normal tern/gull shape", "next": "sb2_gullshape", "photo": "royal_tern"}
      ]
    },
    "sb2_gullshape": {
      "q": "Does the bird have a stocky gull body/flight (broader wings, less buoyant) with a hooded head pattern, rather than a slender pointed-wing tern shape?",
      "tip": "True gulls (Bonaparte's, Franklin's) vs. all the terns.",
      "choices": [
        {"text": "Yes, gull-shaped with hood", "next": "sb2_gullsize", "photo": "bonapartes_gull"},
        {"text": "No, slender tern shape with long pointed wings", "next": "sb2_ternbody", "photo": "least_tern"}
      ]
    },
    "sb2_gullsize": {
      "q": "Is it a small, delicate gull with a thin black bill and pale pinkish legs, lacking bold white eye crescents?",
      "tip": "Bonaparte's is daintier; Franklin's shows bold white eye crescents and a dark red bill.",
      "choices": [
        {"text": "Small, thin black bill, pale pink legs, small dark ear spot in winter", "species": "bonapartes_gull", "photo": "bonapartes_gull"},
        {"text": "Bold white eye crescents above and below eye, short dark red bill, rosy breast blush in breeding", "species": "franklins_gull", "photo": "franklins_gull"}
      ]
    },
    "sb2_ternbody": {
      "q": "Is the bird's body entirely sooty-black (breeding) or gray-and-white with a dark cap patch and shoulder smudge (non-breeding), found mainly over freshwater marshes/rice fields rather than the coast?",
      "tip": "Black Tern is the only tern with an all-dark body and freshwater habit.",
      "choices": [
        {"text": "Sooty-black body with pale gray wings/tail, short slightly forked tail, freshwater marsh migrant", "species": "black_tern", "photo": "black_tern"},
        {"text": "Pale gray upperparts with white underparts, coastal or mixed habitat", "next": "sb2_billcolor", "photo": "gull_billed_tern"}
      ]
    },
    "sb2_billcolor": {
      "q": "Is the bill thick, short, and entirely black (not slender or pointed, not colored orange/red/yellow)?",
      "tip": "Gull-billed Tern has a stubby all-black gull-like bill and hawks insects over fields.",
      "choices": [
        {"text": "Thick, short, all-black bill; long dark legs; forages over marshes and fields for insects", "species": "gull_billed_tern", "photo": "gull_billed_tern"},
        {"text": "Slender or pointed bill with orange, red, black-and-yellow, or yellow coloring", "next": "sb2_size", "photo": "least_tern"}
      ]
    },
    "sb2_size": {
      "q": "Is this the smallest tern present, under 9.5 inches, with rapid whirring wingbeats?",
      "tip": "Least Tern is the smallest North American tern with a yellow bill and black tip.",
      "choices": [
        {"text": "Tiny (8.3–9.1 in), yellow bill with black tip, white forehead patch contrasting with black cap", "species": "least_tern", "photo": "least_tern"},
        {"text": "Larger tern, 12 in or more", "next": "sb2_crest", "photo": "royal_tern"}
      ]
    },
    "sb2_crest": {
      "q": "Does the bird show a shaggy black crest on the crown (often ragged/disheveled), typical of the larger crested terns?",
      "tip": "Royal, Caspian, and Sandwich all show shaggy crests; Forster's and Common do not.",
      "choices": [
        {"text": "Shaggy black crest present, large-bodied crested tern", "next": "sb2_crestbill", "photo": "royal_tern"},
        {"text": "Smooth rounded black cap (no shaggy crest), medium-small tern", "next": "sb2_midtern", "photo": "forsters_tern"}
      ]
    },
    "sb2_crestbill": {
      "q": "Is the bill slender and black, tipped bright yellow ('dipped in mustard')?",
      "tip": "Sandwich Tern is the only crested tern with a black bill tipped yellow; Royal and Caspian have orange/red bills.",
      "choices": [
        {"text": "Slender black bill tipped bright yellow, black legs, smaller (14–15 in)", "species": "sandwich_tern", "photo": "sandwich_tern"},
        {"text": "Bill entirely orange or blood-red, no yellow tip", "next": "sb2_royalcaspian", "photo": "royal_tern"}
      ]
    },
    "sb2_royalcaspian": {
      "q": "Is the bill thick and heavy blood-red to deep orange-red, with a dark blackish wedge visible on the underside of the wingtips in flight?",
      "tip": "Caspian is bulkier with a thick blood-red bill and dark underwing tips; Royal has a slimmer orange bill and no dark underwing wedge.",
      "choices": [
        {"text": "Thick, heavy blood-red bill, dark underwing wingtip wedge, bulkiest tern, harsh croaking call", "species": "caspian_tern", "photo": "caspian_tern"},
        {"text": "Slender bright orange bill, no dark underwing tip patch, shaggier/more ragged crest", "species": "royal_tern", "photo": "royal_tern"}
      ]
    },
    "sb2_midtern": {
      "q": "Is the bill orange-red with a solid black tip (not just a dark tip appearing only in winter), and are the outer primaries dark-wedged with a longer, more deeply forked tail with dark outer edges?",
      "tip": "Common Tern has a black-tipped orange-red bill year-round look and dark primary wedge; Forster's has frosty pale wingtips and only shows a black tip in winter, with a bandit eye-mask.",
      "choices": [
        {"text": "Orange-red bill with black tip, dark wedge on outer primaries, deeply forked tail with dark outer edges", "species": "common_tern", "photo": "common_tern"},
        {"text": "Thin orange-red bill (black tip only in winter), frosty pale wingtips, black eye-patch 'bandit mask' in winter", "species": "forsters_tern", "photo": "forsters_tern"}
      ]
    }
  }
};
