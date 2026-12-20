/* Underwing Moths of Louisiana: the dataset LouisianaUnderwingMothIdentificationKey.html is built from.
   Edit this file to change the guide (fields: GUIDES.md), then run
   python tools/sync_shared.py, which checks it and rebuilds the pages. It must stay
   valid JSON. */
window.GUIDE_DATA = {
  "id": "LouisianaUnderwingMothIdentificationKey",
  "pageTitle": "Louisiana Underwing Moth Identification Key",
  "description": "Interactive dichotomous key and photo field guide to 54 species of Louisiana underwing moths (genus Catocala), with habitats, features, and iNaturalist data.",
  "title": "Underwing Moths of Louisiana",
  "subtitle": "Interactive dichotomous key — answer questions step by step to identify any underwing moth you encounter",
  "tabLabel": "Key Out a Moth",
  "introTitle": "Identify Your Underwing Moth",
  "intro": "This key guides you through a series of binary choices — each question narrows down the possibilities until you reach a species identification. This guide covers 54 of Louisiana's underwing moths (genus Catocala, family Erebidae), a group of large, cryptically camouflaged moths that flash a brightly colored hindwing when startled. Underwings rest by day on tree bark with only the gray-brown forewing visible, so identification relies on flushing the moth for a glimpse of hindwing color and band pattern, plus forewing mottling and larval host tree.",
  "introNote": "All species in this guide are native. This is a large, difficult genus — many pairs and trios here share hindwing color, forewing pattern, and even host tree, and some are most reliably told apart by close, in-hand examination rather than a quick glance. A handful of the rarer species included have only a few Louisiana records.",
  "galleryNote": "click any card for full details · CC-licensed photos via iNaturalist",
  "filters": [
    {"label": "Pink / Red Hindwing", "group": "red_pink_hindwing"},
    {"label": "Orange Hindwing", "group": "orange_hindwing"},
    {"label": "Yellow Hindwing", "group": "yellow_hindwing"},
    {"label": "Gray / Black Hindwing", "group": "black_hindwing"}
  ],
  "againLabel": "Key Another Moth",
  "footer": "Photos: iNaturalist contributors (Creative Commons licenses; photographer and license shown on each species) · Identification key covers Louisiana Catocala species documented in the literature and iNaturalist records · Wing wear, individual variation, and lighting can affect apparent hindwing color",
  "headerPattern": "waves",
  "soundLabel": "Play Sound",
  "inaturalist": {"ancestor": 83842, "placeId": 27},
  "resources": ["bamona", "bugguide", "bugguidela"],
  "card": {
    "title": "Underwing Moths",
    "description": "Flush a resting Catocala moth for a flash of hindwing color and work through forewing pattern and host tree to identify 54 of Louisiana's underwing moth species.",
    "cover": "catocala_amatrix"
  },
  "seasonal": true,
  "seasonUpdated": "2026-12-18",
  "monthBaseline": [28991, 35921, 80740, 156102, 96640, 69775, 73248, 64212, 62557, 67923, 46684, 34628],
  "species": {
    "catocala_amatrix": {
      "name": "Sweetheart Underwing",
      "sci": "Catocala amatrix",
      "family": "Erebidae",
      "length": "3.0-3.7 in",
      "features": [
        "Forewing strikingly blackish-gray with strong, sharp mottling and a short dark basal dash near the body",
        "Hindwing deep pink-red with a wide, complete black median band",
        "Very skittish; often hides by day in caves, under bridges, and under loose bark, resting head-down",
        "One of the largest underwings in the state"
      ],
      "habitats": [
        "Caterpillars feed on willows and cottonwoods (Salicaceae), usually near rivers, bayous, and swamp edges",
        "Nocturnal; rests low on bark by day, often head-down, and comes to lights and sugar bait after dark",
        "One generation, adults flying July through September"
      ],
      "note": "Frequently confused with the Darling Underwing, its fellow willow-feeder. Sweetheart is distinguished by its darker, higher-contrast, boldly mottled forewing with a bold basal dash, versus Darling's plainer, more uniform gray forewing.",
      "groups": ["red_pink_hindwing"],
      "records": 3,
      "months": [0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0],
      "taxonId": 143030,
      "bugguide": "29697",
      "wiki": {
        "title": "Catocala amatrix",
        "url": "https://en.wikipedia.org/wiki/Catocala_amatrix",
        "summary": "Catocala amatrix, the sweetheart underwing, is a moth of the family Erebidae. The species can be found from Nova Scotia, south through Connecticut to Florida and west through Texas and Oklahoma to Arizona and north to Montana, Minnesota, and Ontario."
      }
    },
    "catocala_cara": {
      "name": "Darling Underwing",
      "sci": "Catocala cara",
      "family": "Erebidae",
      "length": "2.8-3.5 in",
      "features": [
        "Forewing an even, moderately mottled gray with subtler contrast than its willow-feeding relative",
        "Hindwing pink-red with a broad, fairly straight-edged black median band",
        "White hindwing fringe contrasts against the dark band",
        "Among the larger underwings found in Louisiana"
      ],
      "habitats": [
        "Caterpillars feed on willows and poplars/cottonwoods along streams and wetland edges",
        "Nocturnal; rests on bark near larval host trees by day, attracted to light traps and sugar bait at night",
        "One generation, adults flying August through October"
      ],
      "note": "Paired with the Sweetheart Underwing as look-alikes — both are large, pink-hindwinged, and feed on willows/poplars. Darling shows a plainer, softer gray forewing and a straighter hindwing band, while Sweetheart's forewing is notably darker and higher-contrast with a bold basal dash.",
      "groups": ["red_pink_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 1, 7, 58, 51, 21, 24, 9, 1, 0],
      "taxonId": 83841,
      "bugguide": "45120",
      "wiki": {
        "title": "Catocala cara",
        "url": "https://en.wikipedia.org/wiki/Catocala_cara",
        "summary": "Catocala cara, the darling underwing, is a moth of the family Erebidae. The species was first described by Achille Guenée in 1852. It can be found in the United States east of the Rocky Mountains; it occurs west at least to Oklahoma and north at least to Illinois."
      }
    },
    "catocala_carissima": {
      "name": "Precious Underwing",
      "sci": "Catocala carissima",
      "family": "Erebidae",
      "length": "2.8-3.3 in",
      "features": [
        "Distinct light grey-brown patch at the forewing apex, preceded just inside the postmedial line by a slightly darker patch",
        "Antemedial and postmedial lines sharp and dark",
        "Hindwing pink with a wide, complete inner black band that merges with extensive dark scaling along the inner margin",
        "Cream-colored hindwing fringe"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights and sugar bait at night; recorded throughout Louisiana",
        "One generation, adults flying in summer and early fall"
      ],
      "note": "One of the most frequently photographed underwings in the state on iNaturalist. Its sharp dark apical patch and cream hindwing fringe help separate it from the Sweetheart and Darling Underwings.",
      "groups": ["red_pink_hindwing"],
      "records": 166,
      "months": [0, 0, 0, 1, 7, 58, 51, 21, 24, 9, 1, 0],
      "taxonId": 216262,
      "bugguide": "45287",
      "wiki": {
        "title": "Catocala carissima",
        "url": "https://en.wikipedia.org/wiki/Catocala_carissima",
        "summary": "Catocala carissima, the carissima underwing, is a moth of the family Erebidae. The species can be found from Florida through Georgia to Texas."
      }
    },
    "catocala_pinicola": {
      "name": "Pine Underwing",
      "sci": "Catocala pinicola",
      "family": "Erebidae",
      "length": "2.6-3.0 in",
      "features": [
        "Forewing gray-brown with moderate mottling, camouflaged against pine bark",
        "Hindwing pink to orange-red with a black median band",
        "Closely tied to pine woodland habitat, unusual among Louisiana's mostly hardwood-feeding underwings",
        "Medium-sized, somewhat less boldly marked than its willow-feeding pink relatives"
      ],
      "habitats": [
        "Caterpillars feed on pine (Pinus species), a distinctive host among this guide's pink/red-hindwing species",
        "Nocturnal; rests on pine bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Its pine-feeding habit is the best clue separating it from the willow/cottonwood-feeding Sweetheart and Darling Underwings, which share a similar hindwing tone.",
      "groups": ["red_pink_hindwing"],
      "records": 3,
      "months": [0, 0, 0, 0, 0, 1, 2, 0, 0, 0, 0, 0],
      "taxonId": 1680533
    },
    "catocala_alabamae": {
      "name": "Alabama Underwing",
      "sci": "Catocala alabamae",
      "family": "Erebidae",
      "length": "1.2-1.6 in",
      "features": [
        "Forewing uniform greenish-gray, sometimes with thin but dark contrasting lines, sometimes nearly plain",
        "Often shows a short dash near the median/anal angle area",
        "Brown shading between the postmedial and subterminal lines",
        "Hindwing inner black band thin, outer band thick and truncated before a large black dot"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying May through June, uncommon"
      ],
      "note": "One of the smallest underwings in this guide. Its greenish-gray, often nearly plain forewing separates it from the more boldly marked small yellow-orange underwings nearby in this key.",
      "groups": ["yellow_hindwing"],
      "records": 6,
      "months": [0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 0],
      "taxonId": 216248,
      "bugguide": "145984",
      "wiki": {
        "title": "Catocala alabamae",
        "url": "https://en.wikipedia.org/wiki/Catocala_alabamae",
        "summary": "Catocala alabamae, the Alabama underwing or titan underwing, is a moth of the family Erebidae. It is found from Pennsylvania south to Florida, west to Texas and north to Missouri, Wisconsin, and Illinois."
      }
    },
    "catocala_jair": {
      "name": "Jair Underwing",
      "sci": "Catocala jair",
      "family": "Erebidae",
      "length": "1.4-1.6 in",
      "features": [
        "Very similar in appearance to the Girlfriend Underwing",
        "Broader, blunter forewings than the Girlfriend Underwing",
        "Postmedial line straighter and much less toothed than in the Girlfriend Underwing",
        "Hindwings essentially identical in the two species"
      ],
      "habitats": [
        "Caterpillars reported feeding on oak (Quercus species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Best told from the very similar Girlfriend Underwing by forewing shape (broader, blunter) and a straighter, less-toothed postmedial line — the hindwings themselves offer little help.",
      "groups": ["yellow_hindwing"],
      "records": 1,
      "months": [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
      "taxonId": 216284,
      "bugguide": "1044597",
      "wiki": {
        "title": "Catocala jair",
        "url": "https://en.wikipedia.org/wiki/Catocala_jair",
        "summary": "Catocala jair, the Jair underwing or Barrens underwing, is a moth of the family Erebidae. The species was first described by Strecker in 1897. It is found from the Pine Barrens of New Jersey, in the coastal plain in Bladen County, North Carolina and in the northern half of Florida."
      }
    },
    "catocala_amica": {
      "name": "Girlfriend Underwing",
      "sci": "Catocala amica",
      "family": "Erebidae",
      "length": "1.4-1.6 in",
      "features": [
        "Forewing gray-brown with moderate mottling",
        "Black postmedian band is absent from the upper surface of the hindwing but present on the underside",
        "Comes readily to both lights and bait",
        "Very similar to the Jair Underwing"
      ],
      "habitats": [
        "Caterpillars feed on oak (Quercus species)",
        "Nocturnal; rests on oak bark by day, comes to lights and sugar bait at night",
        "One generation, adults flying in summer"
      ],
      "note": "A pale, thin-lined form once treated as part of this species has since been elevated to its own species, the Little Lined Underwing.",
      "groups": ["yellow_hindwing"],
      "records": 18,
      "months": [0, 0, 0, 0, 14, 33, 12, 0, 0, 0, 0, 0],
      "taxonId": 1490837,
      "wiki": {
        "title": "Catocala amica",
        "url": "https://en.wikipedia.org/wiki/Catocala_amica",
        "summary": "Catocala amica, the girlfriend underwing, is a moth of the family Erebidae. The species was first described by Jacob Hübner in 1818. It is found from southern Canada through the United States east of the Rocky Mountains, ranging westward to Oklahoma and Arizona, northward to Minnesota and southwestward to Texas."
      }
    },
    "catocala_lineella": {
      "name": "Little Lined Underwing",
      "sci": "Catocala lineella",
      "family": "Erebidae",
      "length": "1.4-1.6 in",
      "features": [
        "Forewing lacks the hindwing marginal black band seen in its closest relative",
        "Pale, boldly black-outlined subreniform spot on the forewing",
        "Light brownish-gray patch in the upper half of the median area near the antemedial line",
        "Reniform spot dark and less distinct, set in a generally darker area"
      ],
      "habitats": [
        "Caterpillars reported feeding on oak (Quercus species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Formerly treated as a form of the Girlfriend Underwing before being elevated to full species status; separated mainly by the missing hindwing marginal band and distinct forewing spot pattern.",
      "groups": ["yellow_hindwing"],
      "records": 40,
      "months": [0, 0, 0, 0, 10, 22, 9, 0, 0, 0, 0, 0],
      "taxonId": 216291,
      "wiki": {
        "title": "Catocala lineella",
        "url": "https://en.wikipedia.org/wiki/Catocala_lineella",
        "summary": "Catocala lineella, the lineella underwing, little lined underwing or steely underwing, is a moth of the family Erebidae. The species was first described by Augustus Radcliffe Grote in 1872. It is found in North America from Ontario and Quebec south to Florida west to Texas and north to Ohio."
      }
    },
    "catocala_minuta": {
      "name": "Little Underwing",
      "sci": "Catocala minuta",
      "family": "Erebidae",
      "length": "1.4-1.8 in",
      "features": [
        "Forewing gray-brown, notably widened toward the tip, with a whitish subterminal line near the costa only",
        "Hindwing outer black band unbroken; inner band forms a complete loop",
        "Brown scaling along the inner margin of the hindwing",
        "Highly variable in forewing darkness from pale to nearly all-black individuals"
      ],
      "habitats": [
        "Caterpillars feed on hickory (Carya species)",
        "Nocturnal; rests on hickory bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Closely resembles the Similar Underwing; Little Underwing's hindwing inner band forms a complete loop, while Similar Underwing lacks this feature.",
      "groups": ["yellow_hindwing"],
      "records": 12,
      "months": [0, 0, 0, 0, 9, 2, 1, 0, 0, 0, 0, 0],
      "taxonId": 216299,
      "bugguide": "9770",
      "wiki": {
        "title": "Catocala minuta",
        "url": "https://en.wikipedia.org/wiki/Catocala_minuta",
        "summary": "Catocala minuta, the little underwing, is a moth of the family Erebidae. The species was first described by William Henry Edwards in 1864. It is found in the US from New York to Florida and west to Texas and north to South Dakota, Indiana and Michigan."
      }
    },
    "catocala_similis": {
      "name": "Similar Underwing",
      "sci": "Catocala similis",
      "family": "Erebidae",
      "length": "1.4-1.8 in",
      "features": [
        "Pale triangular patch running from the postmedial line along the costa, pointed at the forewing apex",
        "Light-colored, tear-shaped reniform spot",
        "Subreniform spot projects well beyond the reniform spot, at a right angle to the subreniform line",
        "Postmedial line almost straight for most of its length"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Named for its close resemblance to the Little Underwing; distinguished mainly by an incomplete (not looped) hindwing inner band and the distinctive pale apical patch.",
      "groups": ["yellow_hindwing"],
      "records": 2,
      "months": [0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216315,
      "bugguide": "105401",
      "wiki": {
        "title": "Catocala similis",
        "url": "https://en.wikipedia.org/wiki/Catocala_similis",
        "summary": "Catocala similis, the similar underwing, is a moth of the family Erebidae. The species was first described by William Henry Edwards in 1864. It is found in North America from Ontario and Quebec south through Maine and Connecticut to Florida, west to Texas and Oklahoma, and north to Minnesota."
      }
    },
    "catocala_charlottae": {
      "name": "Charlotte's Underwing",
      "sci": "Catocala charlottae",
      "family": "Erebidae",
      "length": "1.4-1.8 in",
      "features": [
        "Upper half of the antemedial line dark, thick, and oblique, turning at a slightly obtuse angle to the inner margin",
        "Postmedial line black, thin, but distinct, with a single pronounced tooth",
        "Reniform spot suggests a figure-eight shape",
        "Subreniform spot closed but weakly connected to the postmedial line"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights at night; recorded in St. Tammany Parish",
        "One generation, adults flying April through June"
      ],
      "note": "Described in honor of Charlotte Brou, a longtime student of Louisiana Lepidoptera; closely related to the Praeclara Underwing found elsewhere in this key.",
      "groups": ["yellow_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 234955,
      "wiki": {
        "title": "Catocala charlottae",
        "url": "https://en.wikipedia.org/wiki/Catocala_charlottae",
        "summary": "Catocala charlottae or Catocala praeclara charlottae is a moth of the family Erebidae. It is found in Louisiana."
      }
    },
    "catocala_micronympha": {
      "name": "Little Nymph Underwing",
      "sci": "Catocala micronympha",
      "family": "Erebidae",
      "length": "1.4-2.0 in",
      "features": [
        "Smallest underwing likely to be encountered among the medium yellow-hindwing group",
        "Forewing gray shaded with green, brown, black, and white tints, highly variable individual to individual",
        "Usually a darkened band passing from the costa through the reniform spot to the outer margin",
        "Hindwing yellow with a narrow, evenly straight black median band"
      ],
      "habitats": [
        "Caterpillars feed on oaks (Quercus species)",
        "Nocturnal; rests low on oak bark and leaf litter by day, comes to lights and sugar bait at night; common and widespread",
        "One generation, adults flying May through June"
      ],
      "note": "Extremely variable — some individuals show forewings washed almost entirely black, others nearly white in the median area — but its small size is the quickest tell against its larger relatives.",
      "groups": ["yellow_hindwing"],
      "records": 24,
      "months": [0, 0, 1, 3, 11, 8, 0, 1, 0, 0, 0, 0],
      "taxonId": 216298,
      "bugguide": "112873",
      "wiki": {
        "title": "Catocala micronympha",
        "url": "https://en.wikipedia.org/wiki/Catocala_micronympha",
        "summary": "Catocala micronympha, the little nymph underwing or little bride underwing, is a moth of the family Erebidae. The species was first described by Achille Guenée in 1852."
      }
    },
    "catocala_connubialis": {
      "name": "Connubial Underwing",
      "sci": "Catocala connubialis",
      "family": "Erebidae",
      "length": "1.4-2.0 in",
      "features": [
        "Forewing highly variable, from white ground color with sharply contrasting black lines to nearly all dark green-black melanic forms",
        "Brown shading between the postmedial and subterminal lines in typical forms",
        "Hindwing has a separate anal spot and an outer band that ends with a straight cut",
        "Several distinct named forms recorded"
      ],
      "habitats": [
        "Caterpillars reported feeding on blueberry and related shrubs (Vaccinium)",
        "Nocturnal; rests on bark near host shrubs by day, comes to lights at night; recorded in Caddo Parish",
        "One generation, adults flying in summer"
      ],
      "note": "Highly variable species — do not rely on forewing pattern alone, since typical, faint-marked, and melanic forms can all occur in the same population.",
      "groups": ["yellow_hindwing"],
      "records": 49,
      "months": [0, 0, 1, 3, 33, 12, 1, 0, 0, 0, 0, 0],
      "taxonId": 216267,
      "bugguide": "24234",
      "wiki": {
        "title": "Catocala connubialis",
        "url": "https://en.wikipedia.org/wiki/Catocala_connubialis",
        "summary": "Catocala connubialis, the connubial underwing, is a moth of the family Erebidae. The species was first described by Achille Guenée in 1852. It is found in North America from Ontario to Prince Edward Island, south to Florida and west to Texas, Oklahoma, and Missouri."
      }
    },
    "catocala_bastropi": {
      "name": "Bastrop Underwing",
      "sci": "Catocala bastropi",
      "family": "Erebidae",
      "length": "1.4-1.8 in",
      "features": [
        "Distinct white \"smile\" mark between the reniform and subreniform spots when the wings are spread",
        "Narrow but distinct white line immediately following the black postmedial line",
        "Hindwing deep yellow-orange with an outer black band that is interrupted and followed by a dot, ending before the inner margin",
        "Recently split from and now replaces the similar Louisa's Underwing in Louisiana's fauna"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "A taxonomically recent split — records once attributed to Louisa's Underwing in Louisiana are now assigned to this species.",
      "groups": ["yellow_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 1073621
    },
    "catocala_gracilis": {
      "name": "Graceful Underwing",
      "sci": "Catocala gracilis",
      "family": "Erebidae",
      "length": "1.6-1.8 in",
      "features": [
        "Closely resembles a similar species but its hindwing inner band loop is incomplete, rather than fully closed",
        "Tends to show a darker inner margin on the forewing",
        "Frequently, though not always, shows a basal dash near the wing base",
        "Forewing gray-brown with moderate mottling"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "The presence of a basal dash and an incomplete hindwing band loop are the most reliable marks separating it from its very similar relatives in this group.",
      "groups": ["yellow_hindwing"],
      "records": 2,
      "months": [0, 0, 0, 0, 2, 1, 0, 0, 0, 0, 0, 0],
      "taxonId": 205869,
      "bugguide": "39856",
      "wiki": {
        "title": "Catocala gracilis",
        "url": "https://en.wikipedia.org/wiki/Catocala_gracilis",
        "summary": "Catocala gracilis, the graceful underwing, is a moth of the family Erebidae. The species was first described by William Henry Edwards in 1864. It is found in North America from Manitoba to Nova Scotia and Maine, south through Connecticut, New Jersey to Florida and west to Mississippi and Missouri."
      }
    },
    "catocala_messalina": {
      "name": "Messalina Underwing",
      "sci": "Catocala messalina",
      "family": "Erebidae",
      "length": "1.6-1.8 in",
      "features": [
        "Forewing plain, dull grey-green, darkening toward the outer margin",
        "Hindwing pale orange-yellow, lacking the usual dark inner black band seen in most underwings",
        "Outer hindwing band quite wide",
        "Plainer and less contrastingly marked than most underwings in this guide"
      ],
      "habitats": [
        "Caterpillars reported feeding on oak (Quercus species)",
        "Nocturnal; rests on bark by day, comes to lights at night; common in the Kisatchie National Forest, Natchitoches Parish",
        "One generation, adults flying in summer"
      ],
      "note": "The hindwing's missing inner black band, unusual among Louisiana's underwings, is the quickest way to recognize this species.",
      "groups": ["yellow_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216297,
      "bugguide": "869862",
      "wiki": {
        "title": "Catocala messalina",
        "url": "https://en.wikipedia.org/wiki/Catocala_messalina",
        "summary": "Catocala messalina, the Messalina underwing, is a moth of the family Erebidae. The species was first described by Achille Guenée in 1852. It is found in the United States from Virginia south to Florida and west to Texas and north to Kansas."
      }
    },
    "catocala_pretiosa": {
      "name": "Precious Underwing (Texas-Arkansas form)",
      "sci": "Catocala pretiosa",
      "family": "Erebidae",
      "length": "1.6-2.0 in",
      "features": [
        "Median area quite light, with a wide whitish band paralleling the antemedial line from the costa almost to the inner margin",
        "Subreniform spot distinctly brown",
        "Hindwing inner black band forms a complete loop, mingling with dark scaling along the inner margin; outer band almost broken",
        "Orange-yellow fringe heavily checked with black"
      ],
      "habitats": [
        "Caterpillars feed on false indigo (Amorpha fruticosa), a shrub of floodplains and riverbanks — a distinctive host among Louisiana's underwings",
        "Nocturnal; rests on bark near false indigo thickets by day, comes to lights at night; recorded from northwest Louisiana",
        "One generation, adults flying in late May"
      ],
      "note": "Its tie to false indigo along river bottoms is the best habitat clue; the wide pale median band and heavily checkered fringe help confirm identification.",
      "groups": ["yellow_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 205871,
      "bugguide": "536125",
      "wiki": {
        "title": "Catocala pretiosa",
        "url": "https://en.wikipedia.org/wiki/Catocala_pretiosa",
        "summary": "Catocala pretiosa, the precious underwing, is a moth of the family Erebidae. The species was first described by Joseph Albert Lintner in 1876. It was included in Catocala crataegi by many authors, but recently it has been revalidated as a distinct species."
      }
    },
    "catocala_mira": {
      "name": "Wonderful Underwing",
      "sci": "Catocala mira",
      "family": "Erebidae",
      "length": "1.6-2.0 in",
      "features": [
        "Pale basal area on the forewing, distinguishing it from the darker-based Charming and Hawthorn Underwings",
        "Lacks the dark contrasting lines shown by the Hawthorn Underwing",
        "Considerable brown shading in the subterminal area; subreniform spot conspicuous and usually brown",
        "Hindwing deep orange with a complete, unbroken inner black band"
      ],
      "habitats": [
        "Caterpillars reported feeding on hawthorn and related trees",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Its pale forewing base separates it immediately from the similar Charming and Hawthorn Underwings, both of which have darker forewing bases.",
      "groups": ["orange_hindwing"],
      "records": 1,
      "months": [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 205215,
      "bugguide": "26746",
      "wiki": {
        "title": "Catocala mira",
        "url": "https://en.wikipedia.org/wiki/Catocala_mira",
        "summary": "Catocala mira, the wonderful underwing, is a species of moth in the family Erebidae. The species was first described by Augustus Radcliffe Grote in 1876."
      }
    },
    "catocala_blandula": {
      "name": "Charming Underwing",
      "sci": "Catocala blandula",
      "family": "Erebidae",
      "length": "1.6-2.0 in",
      "features": [
        "Pale basal area on the forewing, similar to the Wonderful Underwing but paired with dark contrasting lines",
        "Considerable brown shading in the subterminal area; subreniform spot conspicuous and usually brown",
        "Light area running obliquely from the costa to the subreniform spot",
        "Hindwing deep orange with a complete, unbroken inner black band"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on hickory bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Very similar to the Wonderful Underwing; Charming Underwing shows dark contrasting forewing lines that the Wonderful Underwing lacks.",
      "groups": ["orange_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216257,
      "bugguide": "40021",
      "wiki": {
        "title": "Catocala blandula",
        "url": "https://en.wikipedia.org/wiki/Catocala_blandula",
        "summary": "Catocala blandula, the charming underwing, is a moth of the family Erebidae. The species was first described by George Duryea Hulst in 1884. It is found in North America from Nova Scotia west to central Alberta, south to Pennsylvania and Wisconsin."
      }
    },
    "catocala_crataegi": {
      "name": "Hawthorn Underwing",
      "sci": "Catocala crataegi",
      "family": "Erebidae",
      "length": "1.6-2.0 in",
      "features": [
        "Dark (black) shading in the forewing basal area, continuing along the inner margin to the anal angle",
        "Brown shading beyond the postmedial line with a distinct greenish cast to the median area",
        "Hindwing outer black band broken near the anal angle, separating it from the similar Charming Underwing",
        "Medium-small, moderately mottled forewing"
      ],
      "habitats": [
        "Caterpillars feed specifically on hawthorn (Crataegus species)",
        "Nocturnal; rests on bark near hawthorn thickets by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "The dark forewing base and broken outer hindwing band separate it from the pale-based Wonderful and Charming Underwings.",
      "groups": ["orange_hindwing"],
      "records": 1,
      "months": [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 205214,
      "bugguide": "25793",
      "wiki": {
        "title": "Catocala crataegi",
        "url": "https://en.wikipedia.org/wiki/Catocala_crataegi",
        "summary": "Catocala crataegi, the hawthorn underwing or chokeberry underwing, is a moth of the family Erebidae. It is found from Ontario and Quebec to Prince Edward Island south from Maine through Connecticut to Georgia and west to Arkansas and north to Minnesota."
      }
    },
    "catocala_grynea": {
      "name": "Woody Underwing",
      "sci": "Catocala grynea",
      "family": "Erebidae",
      "length": "1.6-2.0 in",
      "features": [
        "Forewing a dull greenish-gray with orangey-brown shading along the inner margin",
        "Antemedial, median, and postmedial lines all rather faint",
        "Hindwing orange, more richly saturated than its close relative the Praeclara Underwing",
        "Fairly common and widespread"
      ],
      "habitats": [
        "Caterpillars feed on wild cherry and plum (Prunus species)",
        "Nocturnal; rests on bark of cherry and plum trees by day, comes readily to lights and sugar bait at night",
        "One generation, adults flying April through July, peaking in late May"
      ],
      "note": "Closely resembles the Praeclara Underwing; Woody Underwing has a more saturated orange hindwing and lacks the pale break in brown forewing shading that Praeclara shows.",
      "groups": ["orange_hindwing"],
      "records": 1,
      "months": [0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
      "taxonId": 216277,
      "bugguide": "26745",
      "wiki": {
        "title": "Catocala grynea",
        "url": "https://en.wikipedia.org/wiki/Catocala_grynea",
        "summary": "Catocala grynea, the woody underwing, is a moth of the family Erebidae. The species was first described by Pieter Cramer in 1780. It is found in North America from Ontario and Quebec through Maine and Connecticut, south to Florida, west to Texas and north through Iowa to Wisconsin and Minnesota."
      }
    },
    "catocala_praeclara": {
      "name": "Praeclara Underwing",
      "sci": "Catocala praeclara",
      "family": "Erebidae",
      "length": "1.6-2.0 in",
      "features": [
        "Forewing pale greenish-gray with considerable contrasting brown shading beyond the postmedial line",
        "Black basal dash close to the inner margin, plus a second dash higher in the median area",
        "Distinctively shaped reniform and subreniform spots, the reniform suggesting a figure-eight",
        "Hindwing paler orange than the similar Woody Underwing"
      ],
      "habitats": [
        "Caterpillars feed on shagbark hickory (Carya ovata)",
        "Nocturnal; rests on hickory bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Separated from the very similar Woody Underwing by its paler hindwing and a break in the brown forewing shading between the antemedial and postmedial lines.",
      "groups": ["orange_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216309,
      "bugguide": "68094",
      "wiki": {
        "title": "Catocala praeclara",
        "url": "https://en.wikipedia.org/wiki/Catocala_praeclara",
        "summary": "Catocala praeclara, the praeclara underwing, is a moth of the family Erebidae. The species was first described by Augustus Radcliffe Grote and Coleman Townsend Robinson in 1866. It is found in North America from Nova Scotia west to south-eastern Alberta, south to Florida and Kansas."
      }
    },
    "catocala_lincolnana": {
      "name": "Lincoln Underwing",
      "sci": "Catocala lincolnana",
      "family": "Erebidae",
      "length": "1.6-2.0 in",
      "features": [
        "Pale grey-brown forewing with a distinct dark curve running from the costa along the antemedial line to the inner margin, advancing to the anal angle",
        "Hindwing inner black band forms a complete loop",
        "Outer hindwing band broken and followed by a dot",
        "Rare; reportedly prefers sugar bait over light traps"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, more readily attracted to sugar/fermenting-fruit bait than to lights",
        "One generation, adults flying in summer"
      ],
      "note": "Genuinely uncommon in collections — its preference for bait over lights means it is under-recorded relative to its true abundance.",
      "groups": ["yellow_hindwing"],
      "records": 2,
      "months": [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216290,
      "bugguide": "869869",
      "wiki": {
        "title": "Catocala lincolnana",
        "url": "https://en.wikipedia.org/wiki/Catocala_lincolnana",
        "summary": "Catocala lincolnana, the Lincoln underwing, is a moth of the family Erebidae. The species was first described by Auburn Edmund Brower in 1976. It is found in the US from North Carolina south to Florida and west through Arkansas to Texas."
      }
    },
    "catocala_clintonii": {
      "name": "Clinton's Underwing",
      "sci": "Catocala clintonii",
      "family": "Erebidae",
      "length": "1.8-2.2 in",
      "features": [
        "Lacks the black basal dash shown by the similar Magdalen Underwing",
        "Forewing gray-brown with moderate, fairly even mottling",
        "Hindwing orange-yellow with a black median band",
        "Flies earliest of the underwings in this group, peaking in early May"
      ],
      "habitats": [
        "Caterpillars reported feeding on blueberry and related shrubs (Vaccinium)",
        "Nocturnal; rests on bark near host shrubs by day, comes to lights at night",
        "One generation, adults flying April through June, peaking in the first week of May"
      ],
      "note": "The absence of a black basal dash is the key mark separating it from the Magdalen Underwing, which otherwise looks quite similar.",
      "groups": ["orange_hindwing"],
      "records": 5,
      "months": [0, 0, 2, 5, 14, 8, 0, 1, 0, 0, 0, 0],
      "taxonId": 216264,
      "bugguide": "543178",
      "wiki": {
        "title": "Catocala clintoni",
        "url": "https://en.wikipedia.org/wiki/Catocala_clintoni",
        "summary": "Catocala clintoni, Clinton's underwing, is a moth of the family Erebidae. It is found from Ontario and Quebec, southward to Florida, west to Texas and north to Wisconsin."
      }
    },
    "catocala_ilia": {
      "name": "Ilia Underwing (Wife Underwing)",
      "sci": "Catocala ilia",
      "family": "Erebidae",
      "length": "2.6-3.2 in",
      "features": [
        "Forewing pattern highly variable — gray to gray-brown bark camouflage with a pale reniform spot often visible",
        "Hindwing orange-pink to red-orange with a broad black median band that is often irregular in width",
        "One of the most variable Catocala in forewing pattern from individual to individual",
        "White dots near the forewing outer margin add to its contrasting appearance"
      ],
      "habitats": [
        "Caterpillars feed on oaks (Quercus species), especially in mature oak-hickory woodlands",
        "Nocturnal; rests flat against tree trunks by day and comes readily to lights, sugar bait, and fermenting fruit at night; common and widespread",
        "One generation, adults flying July through September"
      ],
      "note": "Closely resembles the Epione Underwing in general size, but Epione has a black (not orange-pink) hindwing — check hindwing color first, then forewing variability, to confirm Ilia.",
      "groups": ["orange_hindwing"],
      "records": 96,
      "months": [0, 0, 7, 16, 45, 32, 4, 0, 0, 0, 0, 0],
      "taxonId": 128517,
      "bugguide": "24507",
      "wiki": {
        "title": "Catocala ilia",
        "url": "https://en.wikipedia.org/wiki/Catocala_ilia",
        "summary": "Catocala ilia, the Ilia underwing, beloved underwing or wife underwing, is a moth of the family Erebidae. The species was first described by Pieter Cramer in 1776. It can be found in the eastern part of the United States as well as southern Canada. Subspecies Catocala ilia zoe can be found in California and Arizona."
      }
    },
    "catocala_umbrosa": {
      "name": "Umber Underwing",
      "sci": "Catocala umbrosa",
      "family": "Erebidae",
      "length": "2.8-3.2 in",
      "features": [
        "Double brown antemedial line, the inward line fainter and filled with off-white",
        "Reniform spot brown-centered, outlined in black, then off-white, then black again",
        "Subreniform spot large, pale brown, and closed",
        "Postmedial line with two elongated upper teeth followed by a reduced tooth and two progressively longer, rounded lobes"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "A subtly marked, easily overlooked species best confirmed by its distinctive double antemedial line and multi-toothed postmedial line.",
      "groups": ["orange_hindwing"],
      "records": 8,
      "months": [0, 0, 0, 1, 3, 4, 0, 0, 0, 0, 0, 0],
      "taxonId": 216320,
      "bugguide": "166871",
      "wiki": {
        "title": "Catocala umbrosa",
        "url": "https://en.wikipedia.org/wiki/Catocala_umbrosa",
        "summary": "Catocala umbrosa is a moth of the family Erebidae first described by Vernon Antoine Brou Jr. in 2002. It is found from Arizona east to New Jersey and from Florida north to Canada."
      }
    },
    "catocala_piatrix": {
      "name": "Penitent Underwing",
      "sci": "Catocala piatrix",
      "family": "Erebidae",
      "length": "2.7-3.3 in",
      "features": [
        "Light-colored band running from the triangular subreniform spot along the antemedial line to the costa",
        "Brown, kidney-shaped reniform spot surrounded in pale gray and outlined in black",
        "Distinct black scaling along the wing veins in the dark area outside the reniform spot",
        "Hindwing orange, lighter in color than the deeper orange of some relatives, with a lightly barred fringe"
      ],
      "habitats": [
        "Caterpillars reported feeding on walnut and hickory (Juglandaceae)",
        "Nocturnal; rests on bark by day, comes to lights and sugar bait at night",
        "One generation, adults flying in summer"
      ],
      "note": "The pale band linking the subreniform spot to the costa, combined with heavy black veining outside the reniform spot, is diagnostic.",
      "groups": ["orange_hindwing"],
      "records": 12,
      "months": [0, 0, 0, 0, 1, 0, 9, 2, 3, 0, 0, 0],
      "taxonId": 143751,
      "bugguide": "12300",
      "wiki": {
        "title": "Catocala piatrix",
        "url": "https://en.wikipedia.org/wiki/Catocala_piatrix",
        "summary": "Catocala piatrix, the penitent underwing, is a moth from North America. The species was first described by Augustus Radcliffe Grote in 1864. It is placed in subfamily Catocalinae, either of the family Noctuidae, or – if the Noctuidae are circumscribed more strictly – of family Erebidae."
      }
    },
    "catocala_neogama": {
      "name": "Bride Underwing",
      "sci": "Catocala neogama",
      "family": "Erebidae",
      "length": "2.6-3.2 in",
      "features": [
        "Forewing gray-brown with well-defined, crisp bark-like mottling; brown head and thorax",
        "Hindwing rich yellow with a broad, evenly straight-edged black median band",
        "Larger overall than the similar Old Wife Underwing",
        "Distinguishing from the very similar Youthful Underwing requires close examination of the hind tibia"
      ],
      "habitats": [
        "Caterpillars feed on hickory (Carya species) in oak-hickory woodlands",
        "Nocturnal; rests on hickory and nearby tree bark by day, drawn to lights and sugar/fruit bait at night",
        "One generation, adults flying July through September"
      ],
      "note": "Often confused with the Betrothed Underwing — both show bright yellow hindwings. Bride has a broader, straighter black band and feeds on hickory, while Betrothed shows a narrower, slightly curved band and feeds almost exclusively on honey locust.",
      "groups": ["yellow_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216303,
      "bugguide": "30844",
      "wiki": {
        "title": "Catocala neogama",
        "url": "https://en.wikipedia.org/wiki/Catocala_neogama",
        "summary": "Catocala neogama, the bride, is a moth in the family Erebidae first described by James Edward Smith in 1797. It is found in North America east of the Rocky Mountains, from Maine and Quebec south to northern Florida and west to South Dakota, New Mexico, and into Arizona and Texas."
      }
    },
    "catocala_innubens": {
      "name": "Betrothed Underwing",
      "sci": "Catocala innubens",
      "family": "Erebidae",
      "length": "2.2-2.8 in",
      "features": [
        "Forewing pale gray-tan, mottled with white, gray, and brown",
        "Subreniform spot lighter, sometimes obscured by an indistinct blackish bar running from the base to below the paler apex",
        "Hindwing bright yellow with a narrower black median band that often looks slightly curved or constricted",
        "Tends to be on the wing later into autumn than most Louisiana underwings"
      ],
      "habitats": [
        "Caterpillars feed almost exclusively on honey locust (Gleditsia triacanthos), a distinctive host among Louisiana's underwings",
        "Nocturnal; rests on bark near honey locust trees by day, comes to lights and bait at night",
        "One generation, adults flying July through October, often the latest-flying species in this group"
      ],
      "note": "Paired with the Bride Underwing as a yellow-hindwing look-alike. Betrothed is smaller and paler with a narrower, curved hindwing band, and its caterpillars specialize on honey locust rather than hickory.",
      "groups": ["yellow_hindwing"],
      "records": 7,
      "months": [0, 0, 0, 0, 0, 5, 2, 0, 0, 0, 0, 0],
      "taxonId": 216281,
      "bugguide": "45175",
      "wiki": {
        "title": "Catocala innubens",
        "url": "https://en.wikipedia.org/wiki/Catocala_innubens",
        "summary": "Catocala innubens, the betrothed underwing, is a moth of the family Erebidae. The species was first described by Achille Guenée in 1852. It is found in North America from southern Ontario and Quebec south through Michigan, Connecticut, Tennessee to Florida and west to Texas and Oklahoma and north to Wisconsin."
      }
    },
    "catocala_illecta": {
      "name": "Magdalen Underwing",
      "sci": "Catocala illecta",
      "family": "Erebidae",
      "length": "2.4-2.8 in",
      "features": [
        "Forewing pale gray with faint black lines, pattern much like several other pale gray underwings",
        "Hindwing light yellow with an irregular inner black band that terminates well before reaching the inner margin",
        "Lacks the black basal dash shown by the similar Clinton's Underwing",
        "Distinct dark, kidney-shaped reniform spot"
      ],
      "habitats": [
        "Caterpillar host plant not well documented for this species",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying August through October"
      ],
      "note": "Its pale gray forewing pattern resembles several relatives in this key, but its light yellow (not black or orange) hindwing is a quick, reliable distinguishing feature.",
      "groups": ["yellow_hindwing"],
      "records": 4,
      "months": [0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0],
      "taxonId": 216280,
      "bugguide": "326398",
      "wiki": {
        "title": "Catocala illecta",
        "url": "https://en.wikipedia.org/wiki/Catocala_illecta",
        "summary": "Catocala illecta, the Magdalen underwing, is a moth of the family Erebidae. The species was first described by Francis Walker in 1858."
      }
    },
    "catocala_muliercula": {
      "name": "Little Wife Underwing",
      "sci": "Catocala muliercula",
      "family": "Erebidae",
      "length": "2.4-2.8 in",
      "features": [
        "Dark, distinct upper half of the antemedial line running obliquely toward the anal angle, turning in two lobes toward the inner margin",
        "Basal area dark brown",
        "Reniform spot kidney-shaped, outlined in black, then light, then black again",
        "Hindwing orange to yellow with thick dark bands and heavy dark scaling in the basal area"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights at night; fairly common, with occasional population explosions",
        "One generation, adults flying in summer"
      ],
      "note": "Its heavily dark-scaled hindwing base and distinctive two-lobed antemedial line separate it from other orange-hindwing underwings of similar size.",
      "groups": ["orange_hindwing"],
      "records": 17,
      "months": [0, 0, 0, 1, 8, 6, 2, 0, 0, 0, 0, 0],
      "taxonId": 216301,
      "bugguide": "23074",
      "wiki": {
        "title": "Catocala muliercula",
        "url": "https://en.wikipedia.org/wiki/Catocala_muliercula",
        "summary": "Catocala muliercula, the little wife underwing, is a moth of the family Erebidae. The species was first described by Achille Guenée in 1852. It is found in the US from Massachusetts and Connecticut south to Florida and west to Texas and New Mexico."
      }
    },
    "catocala_consors": {
      "name": "Consort Underwing",
      "sci": "Catocala consors",
      "family": "Erebidae",
      "length": "2.8-3.4 in",
      "features": [
        "Forewing with irregular antemedial and postmedial narrow black lines",
        "Dark patch outside the reniform and subreniform spots",
        "Hindwing orange-yellow with a postmedial band that is narrow and irregularly zigzagged (sometimes wider and less irregular)",
        "Large-bodied underwing"
      ],
      "habitats": [
        "Caterpillars reported feeding on oak (Quercus species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Its irregular, zigzagged orange-yellow hindwing band is distinctive among the state's larger underwings.",
      "groups": ["orange_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216268,
      "bugguide": "378287",
      "wiki": {
        "title": "Catocala consors",
        "url": "https://en.wikipedia.org/wiki/Catocala_consors",
        "summary": "Catocala consors, the consort underwing, is a moth of the family Erebidae. It is found from Maine and Connecticut south to Florida and west to Texas and eastern Oklahoma."
      }
    },
    "catocala_coccinata": {
      "name": "Scarlet Underwing",
      "sci": "Catocala coccinata",
      "family": "Erebidae",
      "length": "2.2-2.8 in",
      "features": [
        "Usually diffuse basal and anal dashes on an otherwise light gray, mottled forewing",
        "Dark bar crosses the thorax",
        "Reniform spot light, often with a greenish cast",
        "Hindwing scarlet-orange with a white fringe, often washed with salmon scaling and heavily checked with black"
      ],
      "habitats": [
        "Caterpillars feed on oak (Quercus species)",
        "Nocturnal; rests on oak bark by day, comes to lights and sugar bait at night",
        "One generation, adults flying in summer"
      ],
      "note": "Its heavily checkered white-and-salmon hindwing fringe over a scarlet ground is a good field mark distinguishing it from the more orange-hindwing relatives nearby in this key.",
      "groups": ["orange_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216265,
      "bugguide": "73522",
      "wiki": {
        "title": "Catocala coccinata",
        "url": "https://en.wikipedia.org/wiki/Catocala_coccinata",
        "summary": "Catocala coccinata, the scarlet underwing, is a moth of the family Erebidae. The species was first described by Augustus Radcliffe Grote in 1872. It is found in southern Canada and the eastern United States, following river valleys onto the Great Plains and down to Florida."
      }
    },
    "catocala_nebulosa": {
      "name": "Clouded Underwing",
      "sci": "Catocala nebulosa",
      "family": "Erebidae",
      "length": "3.0-3.4 in",
      "features": [
        "Forewing shows a prominent dark brown patch across the upper half of the base, extending to the antemedial line",
        "Apical area also darker brown, though not as dark as the basal patch",
        "Postmedial line distinct near the costa and inner margin but weak in between",
        "Hindwing yellow-orange with a broad, complete black median band"
      ],
      "habitats": [
        "Caterpillars feed on hickory in oak-hickory woodlands",
        "Nocturnal; rests on bark by day where its smoky forewing pattern blends with weathered lichen, comes to lights and sugar bait at night",
        "One generation, adults flying July through September"
      ],
      "note": "Distinguished from Bride and Epione Underwings mainly by its diffuse, softly blended 'clouded' forewing pattern rather than crisply outlined bark markings.",
      "groups": ["yellow_hindwing"],
      "records": 2,
      "months": [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      "taxonId": 216302,
      "bugguide": "26440",
      "wiki": {
        "title": "Catocala nebulosa",
        "url": "https://en.wikipedia.org/wiki/Catocala_nebulosa",
        "summary": "Catocala nebulosa, the clouded underwing, is a moth of the family Erebidae. The species was first described by William Henry Edwards in 1864. It is found in North America from southern Ontario south through Tennessee to Florida, west to Texas and eastern Oklahoma and north to Iowa, Michigan, Wisconsin and Minnesota."
      }
    },
    "catocala_marmorata": {
      "name": "Marbled Underwing",
      "sci": "Catocala marmorata",
      "family": "Erebidae",
      "length": "3.3-3.7 in",
      "features": [
        "Dark forewing arc runs from the costa down through the reniform spot to the outer margin just below the apex",
        "Subreniform spot light, bordered inwardly above by a white patch, and connected to the postmedial line by a thin line rather than being open",
        "Hindwing orange-salmon with a complete black median band",
        "One of the largest underwings in this guide"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Its large size and the white patch bordering the subreniform spot help separate it from the similarly large Ilia and Sad Underwings.",
      "groups": ["orange_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 143753,
      "bugguide": "416019",
      "wiki": {
        "title": "Catocala marmorata",
        "url": "https://en.wikipedia.org/wiki/Catocala_marmorata",
        "summary": "Catocala marmorata, the marbled underwing, is a moth of the family Erebidae. The species was first described by William Henry Edwards in 1864. It is found in the United States from Vermont to South Carolina and west to Indiana and Illinois."
      }
    },
    "catocala_ultronia": {
      "name": "Ultronia Underwing",
      "sci": "Catocala ultronia",
      "family": "Erebidae",
      "length": "2.0-2.6 in",
      "features": [
        "Smaller-bodied than most Louisiana underwings",
        "Forewing gray-brown with a distinct, very dark inner margin and a characteristic light brown patch underscored by a very dark arc near the wingtip",
        "Hindwing color ranges from yellow to orange to salmon depending on the individual",
        "Often among the earliest underwings on the wing each summer"
      ],
      "habitats": [
        "Caterpillars feed on wild cherry, plum, and other Prunus species — a distinctive host group among Louisiana's underwings",
        "Nocturnal; rests on bark of cherry and plum trees and nearby trunks by day, comes to lights and sugar bait at night; fairly common, widespread",
        "One generation, adults flying June through September"
      ],
      "note": "Distinguished from the larger oak- and hickory-feeding orange-hindwing species mainly by its smaller size, dark subapical arc, and Prunus host plants.",
      "groups": ["orange_hindwing"],
      "records": 59,
      "months": [0, 0, 0, 3, 32, 24, 0, 0, 0, 0, 0, 0],
      "taxonId": 132881,
      "bugguide": "11871",
      "wiki": {
        "title": "Catocala ultronia",
        "url": "https://en.wikipedia.org/wiki/Catocala_ultronia",
        "summary": "Catocala ultronia, the dark red underwing or ultronia underwing, is a moth of the family Erebidae. The species was first described by Jacob Hübner in 1823. It is found in most of eastern North America, south to Florida and Texas. It ranges west across the southern parts of Canada to extreme southeast British Columbia."
      }
    },
    "catocala_vidua": {
      "name": "Widow Underwing",
      "sci": "Catocala vidua",
      "family": "Erebidae",
      "length": "2.8-3.1 in",
      "features": [
        "Forewing light gray with a dark arc running through the top of the reniform spot to just below the apex",
        "Heavy, dark anal and basal dashes connecting to a dark median bar running parallel to the inner margin",
        "Reniform spot forms two almost concentric irregular ovals",
        "Hindwing black with a broad, only lightly interrupted white fringe"
      ],
      "habitats": [
        "Caterpillars feed on hickory and walnut in mature bottomland and upland hardwood forests",
        "Nocturnal; rests on bark of large hardwood trunks by day, strongly attracted to lights and sugar bait at night",
        "One generation, adults flying July through September"
      ],
      "note": "Very similar to the larger Sad Underwing; Widow shows a dark median bar parallel to the inner margin that Sad Underwing lacks.",
      "groups": ["black_hindwing"],
      "records": 8,
      "months": [0, 0, 0, 0, 0, 0, 3, 4, 1, 2, 1, 0],
      "taxonId": 147474,
      "bugguide": "9240",
      "wiki": {
        "title": "Catocala vidua",
        "url": "https://en.wikipedia.org/wiki/Catocala_vidua",
        "summary": "Catocala vidua, the widow underwing, is a moth of the family Erebidae. The species was first described by James Edward Smith in 1797."
      }
    },
    "catocala_maestosa": {
      "name": "Sad Underwing",
      "sci": "Catocala maestosa",
      "family": "Erebidae",
      "length": "3.1-3.9 in",
      "features": [
        "Forewing light gray with a dark arc running from the costa, above the reniform spot, to the outer margin just below the apex",
        "Reniform spot brown, with brown shading just outside the postmedial line",
        "Lacks the dark bar parallel to the inner margin that the similar Widow Underwing shows",
        "Hindwing black with a narrow, heavily barred white fringe"
      ],
      "habitats": [
        "Caterpillars feed on hickory in mature oak-hickory woodlands",
        "Nocturnal; rests on bark by day, blending into lichen-mottled trunks, and comes to lights and sugar bait at night",
        "One generation, adults flying August through October"
      ],
      "note": "One of the largest underwings in the state, and easily confused with the smaller Widow Underwing — Sad Underwing lacks Widow's dark bar paralleling the inner margin.",
      "groups": ["black_hindwing"],
      "records": 192,
      "months": [0, 0, 0, 1, 0, 24, 88, 60, 30, 21, 3, 2],
      "taxonId": 199169,
      "bugguide": "34547",
      "wiki": {
        "title": "Catocala maestosa",
        "url": "https://en.wikipedia.org/wiki/Catocala_maestosa",
        "summary": "Catocala maestosa, commonly known as the sad underwing, is a species of moth in the family Erebidae. The species was first described by George Duryea Hulst in 1884."
      }
    },
    "catocala_epione": {
      "name": "Epione Underwing",
      "sci": "Catocala epione",
      "family": "Erebidae",
      "length": "2.2-2.6 in",
      "features": [
        "Postmedial line squared, with a brown band followed by a lighter band just outside it",
        "Forewing gray-brown with fairly uniform, crisp mottling",
        "Hindwing black with a pure white, unbarred fringe",
        "Modest, medium-sized underwing"
      ],
      "habitats": [
        "Caterpillars feed on hickory (Carya species) in oak-hickory woodlands",
        "Nocturnal; rests on hickory bark by day, comes readily to lights, sugar bait, and fermenting fruit at night",
        "One generation, adults flying July through September"
      ],
      "note": "Despite superficially resembling the Ilia Underwing in size and forewing tone, Epione has a solid black hindwing rather than Ilia's orange-pink hindwing — hindwing color separates them instantly.",
      "groups": ["black_hindwing"],
      "records": 24,
      "months": [0, 0, 0, 1, 8, 11, 4, 0, 0, 0, 0, 0],
      "taxonId": 144080,
      "bugguide": "470",
      "wiki": {
        "title": "Catocala epione",
        "url": "https://en.wikipedia.org/wiki/Catocala_epione",
        "summary": "Catocala epione, the Epione underwing, is a moth of the family Erebidae. The species was first described by Dru Drury in 1773. It is found in North America from Quebec and Ontario south through Connecticut to Florida and west to Texas and Oklahoma."
      }
    },
    "catocala_judith": {
      "name": "Judith's Underwing",
      "sci": "Catocala judith",
      "family": "Erebidae",
      "length": "1.8-2.2 in",
      "features": [
        "One of the smaller black-hindwing underwings in this guide",
        "Forewing uniform light gray with thin, only slightly darkened antemedial, median, and postmedial lines",
        "No strong dashes or transverse lines; reniform area slightly darkened",
        "Hindwing black, notably lacking the white fringe shown by most other black-hindwing underwings"
      ],
      "habitats": [
        "Caterpillars feed on oaks (Quercus species)",
        "Nocturnal; rests on oak bark by day, comes to lights and sugar bait at night; rare in Louisiana",
        "One generation, adults flying late May through early June"
      ],
      "note": "The absence of a white hindwing fringe — present on almost every other black-hindwing underwing in this guide — is the quickest way to recognize this species.",
      "groups": ["black_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216287,
      "bugguide": "718573",
      "wiki": {
        "title": "Catocala judith",
        "url": "https://en.wikipedia.org/wiki/Catocala_judith",
        "summary": "Catocala judith, or Judith's underwing, is a moth of the family Erebidae. The species was first described by Strecker in 1874."
      }
    },
    "catocala_miranda": {
      "name": "Miranda Underwing",
      "sci": "Catocala miranda",
      "family": "Erebidae",
      "length": "1.5-1.8 in",
      "features": [
        "Forewing plain pale gray with very light, fine black lines, darker and wider near the costa",
        "Hindwing black with a white fringe at the apex, turning gray along the outer margin",
        "Smaller than the similar Orba Underwing",
        "Dark bar above the inner margin in the median area, projecting toward the anal angle"
      ],
      "habitats": [
        "Caterpillars reported feeding on oak (Quercus species)",
        "Nocturnal; rests on bark by day, comes to lights at night; recorded in St. Tammany Parish, rare",
        "One generation, flying late May to early June"
      ],
      "note": "Smaller overall size and a dark median bar near the inner margin separate it from the similar, slightly larger Orba Underwing.",
      "groups": ["black_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216300,
      "bugguide": "869867",
      "wiki": {
        "title": "Catocala miranda",
        "url": "https://en.wikipedia.org/wiki/Catocala_miranda",
        "summary": "Catocala miranda, the Miranda underwing, is a moth of the family Erebidae. The species was first described by Henry Edwards in 1881. It is found in the US from Illinois, Pennsylvania and Massachusetts to Florida and west to western North Carolina."
      }
    },
    "catocala_orba": {
      "name": "Orba Underwing",
      "sci": "Catocala orba",
      "family": "Erebidae",
      "length": "1.6-1.8 in",
      "features": [
        "Forewing uniform gray with light lines and poorly defined spots",
        "Hindwing underside completely black",
        "Hindwing fringe unbroken, slightly off-white to gray",
        "Larger than the similar Miranda Underwing"
      ],
      "habitats": [
        "Caterpillars reported feeding on oak (Quercus species)",
        "Nocturnal; rests on bark by day, comes to lights at night; peaks mid-May",
        "One generation, adults flying in spring"
      ],
      "note": "Larger than its close look-alike, the Miranda Underwing, and lacking Miranda's dark median bar near the inner margin.",
      "groups": ["black_hindwing"],
      "records": 9,
      "months": [0, 0, 0, 1, 7, 1, 0, 0, 0, 0, 0, 0],
      "taxonId": 216307,
      "bugguide": "777837",
      "wiki": {
        "title": "Catocala orba",
        "url": "https://en.wikipedia.org/wiki/Catocala_orba",
        "summary": "Catocala orba, the Orba underwing, is a moth of the family Erebidae. The species was first described by Nikolai Yakovlevich Kuznetsov in 1903. It is found from Massachusetts south to Georgia and Florida, west to Texas, and as far north as Mississippi."
      }
    },
    "catocala_andromedae": {
      "name": "Gloomy Underwing",
      "sci": "Catocala andromedae",
      "family": "Erebidae",
      "length": "1.6-2.0 in",
      "features": [
        "Black hindwing paired with a dark gray fringe",
        "Dark inner margin on the forewing",
        "Distinctive dark \"flying saucer\" shape adjoining the subreniform spot to the midpoint of the antemedial line",
        "Teeth of the postmedial line short and blunt, outwardly edged with white; subterminal line also edged with white"
      ],
      "habitats": [
        "Caterpillars reported feeding on ericaceous shrubs such as blueberry and leatherleaf, in wet, acidic habitats",
        "Nocturnal; rests on bark or shrubs near bog and pocosin edges by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "The dark 'flying saucer' mark linking the subreniform spot to the antemedial line, combined with a dark gray (not white) hindwing fringe, helps separate it from other black-hindwing underwings.",
      "groups": ["black_hindwing"],
      "records": 22,
      "months": [0, 0, 0, 1, 16, 5, 0, 0, 0, 0, 0, 0],
      "taxonId": 216252,
      "bugguide": "33192",
      "wiki": {
        "title": "Catocala andromedae",
        "url": "https://en.wikipedia.org/wiki/Catocala_andromedae",
        "summary": "Catocala andromedae, the Andromeda underwing or gloomy underwing, is a moth of the family Erebidae. The species was first described by Achille Guenée in 1852. It is found in the United States from Maine south through New Jersey to Florida and Alabama and west to Texas and Oklahoma."
      }
    },
    "catocala_ulalume": {
      "name": "Ulalume Underwing",
      "sci": "Catocala ulalume",
      "family": "Erebidae",
      "length": "2.4-2.8 in",
      "features": [
        "Forewing mottled light to dark gray without strongly contrasting lines, dashes, or bars",
        "Antemedial line ends at the inner margin in a very light crescent close to the postmedial line",
        "Open, comma-shaped subreniform spot with a triangular, somewhat bulbous head",
        "Hindwing black with a pure white, thinly checked, pointed fringe"
      ],
      "habitats": [
        "Caterpillars reported feeding on oak (Quercus species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Its subdued, low-contrast forewing pattern lacking bold dashes or bars is the best way to separate it from more sharply marked black-hindwing relatives.",
      "groups": ["black_hindwing"],
      "records": 7,
      "months": [0, 0, 0, 0, 0, 5, 1, 1, 0, 0, 0, 0],
      "taxonId": 216319,
      "bugguide": "1206440",
      "wiki": {
        "title": "Catocala ulalume",
        "url": "https://en.wikipedia.org/wiki/Catocala_ulalume",
        "summary": "Catocala ulalume, the Ulalume underwing, is a moth of the family Erebidae. The species was first described by Herman Strecker in 1878. It is found in the United States from Virginia through Georgia to Florida, west to Texas and Oklahoma and north to Illinois."
      }
    },
    "catocala_dejecta": {
      "name": "Dejected Underwing",
      "sci": "Catocala dejecta",
      "family": "Erebidae",
      "length": "2.2-2.9 in",
      "features": [
        "Pale gray patch from the reniform/subreniform juncture to the costal margin is diagnostic",
        "Open, light \"pork chop\"-shaped subreniform spot",
        "Two short, blunt teeth in the postmedial line just above the subreniform spot",
        "Hindwing black with a white fringe showing black wing-vein extensions like teeth"
      ],
      "habitats": [
        "Caterpillars reported feeding on oak (Quercus species)",
        "Nocturnal; rests on bark by day, comes to lights at night; recorded in Bossier Parish",
        "One generation, adults flying in summer"
      ],
      "note": "The pale gray patch connecting the reniform and subreniform spots to the costa is the most reliable identifying mark.",
      "groups": ["black_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 132706,
      "bugguide": "20760",
      "wiki": {
        "title": "Catocala dejecta",
        "url": "https://en.wikipedia.org/wiki/Catocala_dejecta",
        "summary": "Catocala dejecta, the dejected underwing, is a moth of the family Erebidae. It is found from Massachusetts and Connecticut south through New Jersey to Florida, west to Texas and Oklahoma and north to southern Ontario."
      }
    },
    "catocala_insolabilis": {
      "name": "Inconsolable Underwing",
      "sci": "Catocala insolabilis",
      "family": "Erebidae",
      "length": "2.6-3.0 in",
      "features": [
        "Forewing light gray with blackish shading along the inner margin",
        "Antemedial and postmedial lines thin",
        "Hindwing fringe very narrow and gray, becoming whiter toward the apex",
        "Ventral hindwing surface almost completely black except for some white in the basal area, unlike most relatives"
      ],
      "habitats": [
        "Caterpillars reported feeding on oak (Quercus species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "The nearly all-black ventral hindwing surface, visible when the moth is handled or photographed from below, is the most distinctive confirming mark.",
      "groups": ["black_hindwing"],
      "records": 9,
      "months": [0, 0, 0, 0, 3, 7, 1, 0, 0, 0, 0, 0],
      "taxonId": 216282,
      "bugguide": "343165",
      "wiki": {
        "title": "Catocala insolabilis",
        "url": "https://en.wikipedia.org/wiki/Catocala_insolabilis",
        "summary": "Catocala insolabilis, the inconsolable underwing, is a moth of the family Erebidae. The species was first described by Achille Guenée in 1852. It is found in North America from Ontario through Maine and Connecticut south to Florida, west through Arkansas to Texas and Oklahoma and north to South Dakota."
      }
    },
    "catocala_sappho": {
      "name": "Sappho Underwing",
      "sci": "Catocala sappho",
      "family": "Erebidae",
      "length": "2.4-3.0 in",
      "features": [
        "Forewing off-white with grey-black-brown peppering and yellow-beige lines",
        "Reniform spot brown; subreniform spot almost pure white",
        "Hindwing black with a white fringe",
        "Paler and more finely peppered overall than most other black-hindwing underwings in this guide"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on hickory bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Its pale, off-white, finely peppered forewing with a nearly pure white subreniform spot stands out among the generally grayer black-hindwing relatives nearby in this key.",
      "groups": ["black_hindwing"],
      "records": 64,
      "months": [0, 0, 0, 0, 3, 36, 24, 5, 0, 0, 0, 0],
      "taxonId": 216312,
      "bugguide": "546",
      "wiki": {
        "title": "Catocala sappho",
        "url": "https://en.wikipedia.org/wiki/Catocala_sappho",
        "summary": "Catocala sappho, the Sappho underwing, is a moth of the family Erebidae. The species was first described by Ferdinand Heinrich Hermann Strecker in 1874. It is found from Virginia and Tennessee south to Florida and west to Louisiana, Mississippi, Texas, Missouri and Illinois."
      }
    },
    "catocala_lacrymosa": {
      "name": "Tearful Underwing",
      "sci": "Catocala lacrymosa",
      "family": "Erebidae",
      "length": "2.4-3.2 in",
      "features": [
        "Forewing highly variable, mixing black, brown, and dark gray scaling",
        "Whitish crescents typically present along the inner margin at the base of the antemedial and postmedial lines",
        "Hindwing black with a white, checkered fringe that turns black near the anal angle",
        "Several distinct named forms occur, ranging from pale to heavily blackened"
      ],
      "habitats": [
        "Caterpillars feed on hickory (Carya species)",
        "Nocturnal; rests on hickory bark by day, comes to lights and sugar bait at night",
        "One generation, adults flying in summer"
      ],
      "note": "Extremely variable in forewing darkness — rely on the whitish crescents along the inner margin and the checkered (not plain) hindwing fringe rather than overall forewing tone.",
      "groups": ["black_hindwing"],
      "records": 2,
      "months": [0, 0, 0, 0, 0, 5, 3, 1, 0, 0, 0, 0],
      "taxonId": 216289,
      "bugguide": "513",
      "wiki": {
        "title": "Catocala lacrymosa",
        "url": "https://en.wikipedia.org/wiki/Catocala_lacrymosa",
        "summary": "Catocala lacrymosa, the tearful underwing, is a moth of the family Erebidae. It is found from Massachusetts and Connecticut south to Florida, west to Texas and eastern Oklahoma and north to Illinois and Michigan and into southern Ontario."
      }
    },
    "catocala_robinsonii": {
      "name": "Robinson's Underwing",
      "sci": "Catocala robinsonii",
      "family": "Erebidae",
      "length": "2.8-3.1 in",
      "features": [
        "Forewing relatively plain, pale gray",
        "Females typically show a basal dash, usually absent in males",
        "Hindwing black with a white fringe and prominent bands visible on the ventral surface",
        "Postmedial line thin from the costa to the inner margin"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Closely resembles a barred form of a similar hickory-feeding relative, but Robinson's Underwing shows a thinner postmedial line and lacks an upper black line inside the reniform spot.",
      "groups": ["black_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216311,
      "bugguide": "8480",
      "wiki": {
        "title": "Catocala robinsonii",
        "url": "https://en.wikipedia.org/wiki/Catocala_robinsonii",
        "summary": "Catocala robinsonii, or Robinson's underwing, is a moth of the family Erebidae. The species was first described by Augustus Radcliffe Grote in 1872."
      }
    },
    "catocala_atocala": {
      "name": "Atocala Underwing",
      "sci": "Catocala atocala",
      "family": "Erebidae",
      "length": "2.8-3.0 in",
      "features": [
        "Reniform spot more clearly defined than in the very similar Agrippina Underwing",
        "Closed subreniform spot (may be open or closed in Agrippina)",
        "Basal dash, distinct on female Agrippina Underwings, is nearly absent here",
        "Hindwing black with a discal bulge (spot) not present on the Agrippina Underwing"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on hickory bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "One of the trickiest pairs in this guide to separate from the Agrippina Underwing — check for the ventral hindwing discal bulge, present here but absent in Agrippina.",
      "groups": ["black_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216254,
      "bugguide": "869856",
      "wiki": {
        "title": "Catocala atocala",
        "url": "https://en.wikipedia.org/wiki/Catocala_atocala",
        "summary": "Catocala atocala, the Brou's underwing, is a moth of the family Erebidae. It is endemic to the United States. Its main distribution area is the lower Mississippi River drainage in Louisiana and Mississippi, with some records as far north as southern Illinois, as well as from Oklahoma, Texas, and Florida."
      }
    },
    "catocala_agrippina": {
      "name": "Agrippina Underwing",
      "sci": "Catocala agrippina",
      "family": "Erebidae",
      "length": "3.0-3.3 in",
      "features": [
        "Male forewing gray-black with some reddish-brown, a distinguishing characteristic",
        "Antemedial and postmedial lines black, darker toward the costa, lighter near the inner margin",
        "Reniform spot indistinct and brown; subreniform spot almost obsolete but lighter than surrounding areas",
        "Hindwing black with grayish hairs at the base and inner margin, fringe white and only partly cut with black"
      ],
      "habitats": [
        "Caterpillars reported feeding on hickory (Carya species)",
        "Nocturnal; rests on hickory bark by day, comes to lights at night",
        "One generation, adults flying in summer"
      ],
      "note": "Females typically show a distinct basal dash lacking in the very similar Atocala Underwing, which also lacks Agrippina's ventral hindwing discal bulge.",
      "groups": ["black_hindwing"],
      "records": 39,
      "months": [0, 0, 0, 0, 5, 17, 14, 6, 1, 0, 0, 0],
      "taxonId": 204066,
      "bugguide": "135462",
      "wiki": {
        "title": "Catocala agrippina",
        "url": "https://en.wikipedia.org/wiki/Catocala_agrippina",
        "summary": "Catocala agrippina, the Agrippina underwing, is a moth of the family Erebidae. The species was first described by Herman Strecker in 1874. It is found in the United States from southern New Jersey south to Florida, west to Texas and eastern Oklahoma and north to southern Indiana."
      }
    },
    "catocala_palaeogama": {
      "name": "Old Wife Underwing",
      "sci": "Catocala palaeogama",
      "family": "Erebidae",
      "length": "2.2-2.7 in",
      "features": [
        "Forewing gray-brown with a fairly typical, moderately crisp bark-like pattern",
        "Hindwing black to gray with a broad, complete median band",
        "Smaller-bodied than the similar Magdalen Underwing",
        "One of the more commonly encountered gray-hindwing underwings in the region"
      ],
      "habitats": [
        "Caterpillars feed on hickory (Carya species); some sources also cite ash (Fraxinus) as a host",
        "Nocturnal; rests on hickory bark by day, comes to lights and sugar bait at night",
        "One generation, adults flying August through October"
      ],
      "note": "Used as a size and pattern reference point against the very similar Bride Underwing in regional keys — smaller overall size is the quickest tell against Bride.",
      "groups": ["black_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 143474,
      "bugguide": "45164",
      "wiki": {
        "title": "Catocala palaeogama",
        "url": "https://en.wikipedia.org/wiki/Catocala_palaeogama",
        "summary": "Catocala palaeogama, the old wife underwing, is a moth of the family Erebidae. The species was first described by Achille Guenée in 1852."
      }
    },
    "catocala_retecta": {
      "name": "Yellow-gray Underwing",
      "sci": "Catocala retecta",
      "family": "Erebidae",
      "length": "2.3-2.7 in",
      "features": [
        "Forewing gray-brown with moderate mottling, similar to several other gray-hindwing relatives",
        "Hindwing gray but washed with a faint pale-yellow tint, especially near the band, unlike its purely gray relatives",
        "Medium-large body size",
        "The subtle yellow wash is the most reliable single field mark for this species"
      ],
      "habitats": [
        "Caterpillars feed on hickory (Carya species)",
        "Nocturnal; rests on hickory bark by day, comes to lights and sugar bait at night",
        "One generation, adults flying August through October"
      ],
      "note": "The only species in this gray-hindwing group with a yellowish wash to the hindwing color; without that tint it would be easily confused with the Old Wife or Obscure Underwing.",
      "groups": ["black_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 147353,
      "wiki": {
        "title": "Catocala retecta",
        "url": "https://en.wikipedia.org/wiki/Catocala_retecta",
        "summary": "Catocala retecta, the yellow-gray underwing, is a moth of the family Erebidae. The species was first described by Augustus Radcliffe Grote in 1872."
      }
    },
    "catocala_obscura": {
      "name": "Obscure Underwing",
      "sci": "Catocala obscura",
      "family": "Erebidae",
      "length": "2.0-2.4 in",
      "features": [
        "Forewing unusually plain and weakly patterned, lacking the crisper mottling typical of most underwings in this guide",
        "Hindwing gray to blackish with a moderate black median band",
        "Nondescript, low-contrast overall appearance gives the species its common name",
        "Medium-small body size"
      ],
      "habitats": [
        "Caterpillars feed on hickory and pecan (Carya species)",
        "Nocturnal; rests on bark by day, blending in via its plain pattern, comes to lights at night",
        "One generation, adults flying August through October"
      ],
      "note": "Its unusually plain, weakly marked forewing separates it from the more distinctly patterned Old Wife and Magdalen Underwings.",
      "groups": ["black_hindwing"],
      "records": 0,
      "months": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      "taxonId": 216305,
      "bugguide": "477642",
      "wiki": {
        "title": "Catocala obscura",
        "url": "https://en.wikipedia.org/wiki/Catocala_obscura",
        "summary": "Catocala obscura, the obscure underwing, is a moth of the family Erebidae. The species was first described by Ferdinand Heinrich Hermann Strecker in 1873."
      }
    }
  },
  "key": {
    "root": {
      "q": "Flush the moth or check a pinned/photographed specimen — is the hindwing black to dark gray (sometimes with a faint pale wash), or is it a brighter pink, red, orange, or yellow color?",
      "tip": "Underwings rest by day with only the camouflaged gray-brown forewing showing, but a startled moth flashes its hindwing color for an instant — that color is the single most useful first clue.",
      "choices": [
        {"text": "Hindwing bright pink, red, orange, or yellow", "next": "warm_root", "photo": "catocala_pinicola"},
        {"text": "Hindwing black to dark gray, at most a faint pale wash", "next": "bk1", "photo": "catocala_miranda"}
      ]
    },
    "warm_root": {
      "q": "Is the hindwing pink to red, or is it yellow, orange, or salmon?",
      "tip": "Pink/red-hindwing underwings in Louisiana are a small, distinctive group tied to willow, cottonwood, pine, or hickory.",
      "choices": [
        {"text": "Hindwing pink to red", "next": "pink_group", "photo": "catocala_pinicola"},
        {"text": "Hindwing yellow, orange, or salmon", "next": "yo_root", "photo": "catocala_alabamae"}
      ]
    },
    "yo_root": {
      "q": "Is this a smaller underwing under about 2.2 inches in wingspan, or a larger one, generally 2.2 inches or more?",
      "tip": "Size is a fast first cut among the yellow/orange underwings — the smaller species in this guide top out around 2.2 inches, while the larger group starts there and grows to nearly 4 inches.",
      "choices": [
        {"text": "Smaller, generally under 2.2 inches", "next": "yo_small_medium_root", "photo": "catocala_alabamae"},
        {"text": "Larger, generally 2.2 inches or more", "next": "yol1", "photo": "catocala_innubens"}
      ]
    },
    "yo_small_medium_root": {
      "q": "Is this one of the very smallest underwings (under about 1.7 inches), or a bit larger (up to about 2.2 inches)?",
      "tip": "This splits the smallest yellow-orange underwings from a slightly larger, more diverse medium-sized group.",
      "choices": [
        {"text": "Very small, under about 1.7 inches", "next": "yos1", "photo": "catocala_alabamae"},
        {"text": "Somewhat larger, up to about 2.2 inches", "next": "yom1", "photo": "catocala_micronympha"}
      ]
    },
    "pink_group": {
      "q": "Does the caterpillar feed on pine, or on willow/cottonwood/hickory?",
      "tip": "Pine-feeding is unusual among Louisiana's pink-hindwing underwings and quickly sets one species apart from the rest.",
      "choices": [
        {"text": "Feeds on pine", "species": "catocala_pinicola", "photo": "catocala_pinicola"},
        {"text": "Feeds on willow, cottonwood, or hickory", "next": "pink2", "photo": "catocala_carissima"}
      ]
    },
    "pink2": {
      "q": "Does the forewing show a sharp, dark apical patch just inside the postmedial line with a cream hindwing fringe, or not?",
      "tip": "This distinctive apical patch and cream-colored fringe belong to one specific hickory-feeding species and aren't shared by the willow/cottonwood feeders.",
      "choices": [
        {"text": "Sharp dark apical patch present; cream fringe; feeds on hickory", "species": "catocala_carissima", "photo": "catocala_carissima"},
        {"text": "No sharp apical patch; feeds on willow or cottonwood", "next": "pink3", "photo": "catocala_amatrix"}
      ]
    },
    "pink3": {
      "q": "Is the forewing strikingly dark blackish-gray with sharp mottling and a bold basal dash, or a plainer, more uniform gray?",
      "tip": "Both remaining species favor wetland trees, but one runs noticeably darker and higher-contrast on the forewing than the other.",
      "choices": [
        {"text": "Forewing strikingly dark, sharply mottled, with a bold basal dash", "species": "catocala_amatrix", "photo": "catocala_amatrix"},
        {"text": "Forewing plainer, more uniformly gray", "species": "catocala_cara", "photo": "catocala_cara"}
      ]
    },
    "yos1": {
      "q": "Is the forewing plain greenish-gray with a short basal dash, uncommon and among the smallest in this guide, or does the moth key out via later comparisons?",
      "tip": "The Alabama Underwing stands out from its relatives here by its plainer, greenish forewing.",
      "choices": [
        {"text": "Plain greenish-gray forewing with a short basal dash; uncommon, flies May-June", "species": "catocala_alabamae", "photo": "catocala_alabamae"},
        {"text": "Neither — proceed to the next comparison", "next": "yos2", "photo": "catocala_lineella"}
      ]
    },
    "yos2": {
      "q": "Does the forewing lack the black hindwing marginal band and show a pale, boldly outlined subreniform spot, or not?",
      "tip": "The Little Lined Underwing is a recent split from the Girlfriend Underwing, distinguished mainly by this missing marginal band.",
      "choices": [
        {"text": "Hindwing marginal band absent; pale, boldly outlined subreniform spot", "species": "catocala_lineella", "photo": "catocala_lineella"},
        {"text": "Hindwing marginal band present", "next": "yos3", "photo": "catocala_charlottae"}
      ]
    },
    "yos3": {
      "q": "Does the antemedial line turn at an oblique angle with a figure-eight reniform spot, recorded from St. Tammany Parish on hickory, or not?",
      "tip": "Charlotte's Underwing is named for Charlotte Brou, a longtime student of Louisiana moths.",
      "choices": [
        {"text": "Antemedial line obliquely angled; figure-eight reniform spot; feeds on hickory", "species": "catocala_charlottae", "photo": "catocala_charlottae"},
        {"text": "Neither — proceed to the next comparison", "next": "yos4", "photo": "catocala_jair"}
      ]
    },
    "yos4": {
      "q": "Is this species broader- and blunter-winged with a straighter postmedial line and oak host, or does the moth key out via wing-widening and hindwing loop shape instead?",
      "tip": "The Jair and Girlfriend Underwings are nearly identical — wing shape and postmedial line shape are the main clues, since their hindwings look essentially the same.",
      "choices": [
        {"text": "Broader, blunter forewings; straighter postmedial line; feeds on oak", "species": "catocala_jair", "photo": "catocala_jair"},
        {"text": "Neither — proceed to the next comparison", "next": "yos5", "photo": "catocala_minuta"}
      ]
    },
    "yos5": {
      "q": "Is the forewing greatly widened toward the tip with a complete hindwing inner band loop, feeding on hickory, or does the moth key out via the final comparison instead?",
      "tip": "The Little Underwing and Similar Underwing are close relatives told apart mainly by the shape of the hindwing's inner black band.",
      "choices": [
        {"text": "Forewing widened toward tip; hindwing inner band forms a complete loop; feeds on hickory", "species": "catocala_minuta", "photo": "catocala_minuta"},
        {"text": "Neither — proceed to the final comparison", "next": "yos6", "photo": "catocala_amica"}
      ]
    },
    "yos6": {
      "q": "Is the black postmedian band absent from the upper hindwing surface but present below, feeding on oak, or does the forewing show a pale triangular apical patch with an incomplete hindwing loop?",
      "tip": "This final pair — the Girlfriend Underwing and the Similar Underwing — are the two remaining small yellow-orange species in this group.",
      "choices": [
        {"text": "Black postmedian band absent from upper hindwing surface, present below; feeds on oak", "species": "catocala_amica", "photo": "catocala_amica"},
        {"text": "Pale triangular apical patch on forewing; hindwing inner band incomplete", "species": "catocala_similis", "photo": "catocala_similis"}
      ]
    },
    "yom1": {
      "q": "Is this the smallest underwing in the medium group, highly variable in forewing pattern from pale gray-green to nearly all black, common and widespread, or a larger species?",
      "tip": "The Little Nymph Underwing is common, widespread, and extremely variable — its small size is the quickest first cut.",
      "choices": [
        {"text": "Small, highly variable pale-to-black forewing; common and widespread on oak", "species": "catocala_micronympha", "photo": "catocala_micronympha"},
        {"text": "Larger, less variable", "next": "yom2", "photo": "catocala_connubialis"}
      ]
    },
    "yom2": {
      "q": "Is the forewing highly variable from white with sharp black lines to a nearly all-black melanic form, feeding on blueberry, or more uniformly patterned?",
      "tip": "The Connubial Underwing shows several very different-looking forms in the same population — don't rely on forewing pattern alone for this one.",
      "choices": [
        {"text": "Highly variable white-to-melanic forewing forms; feeds on blueberry", "species": "catocala_connubialis", "photo": "catocala_connubialis"},
        {"text": "More uniformly patterned forewing", "next": "yom3", "photo": "catocala_bastropi"}
      ]
    },
    "yom3": {
      "q": "Does the forewing show a distinct white \"smile\" mark between the reniform and subreniform spots, or not?",
      "tip": "The Bastrop Underwing is a recent taxonomic split — records once attributed to a similar species in Louisiana are now assigned here.",
      "choices": [
        {"text": "Distinct white \"smile\" mark between reniform and subreniform spots; feeds on hickory", "species": "catocala_bastropi", "photo": "catocala_bastropi"},
        {"text": "No white smile mark", "next": "yom4", "photo": "catocala_gracilis"}
      ]
    },
    "yom4": {
      "q": "Does the moth show a basal dash about 99% of the time with an incomplete hindwing band loop, feeding on hickory, or not?",
      "tip": "The Graceful Underwing nearly always shows a basal dash and an incomplete hindwing inner-band loop.",
      "choices": [
        {"text": "Basal dash usually present; hindwing inner band loop incomplete; feeds on hickory", "species": "catocala_gracilis", "photo": "catocala_gracilis"},
        {"text": "No consistent basal dash", "next": "yom5", "photo": "catocala_messalina"}
      ]
    },
    "yom5": {
      "q": "Is the hindwing missing its inner black band entirely, pale orange-yellow, feeding on oak, or does it show a normal inner band?",
      "tip": "The Messalina Underwing is unusual in lacking the hindwing's inner black band altogether — common in the Kisatchie National Forest.",
      "choices": [
        {"text": "Hindwing lacks an inner black band entirely; pale orange-yellow ground", "species": "catocala_messalina", "photo": "catocala_messalina"},
        {"text": "Hindwing shows a normal inner band", "next": "yom6", "photo": "catocala_pretiosa"}
      ]
    },
    "yom6": {
      "q": "Does the caterpillar feed on false indigo along a river floodplain, with a wide pale median band on the forewing, or does it feed on a different host?",
      "tip": "False indigo (Amorpha fruticosa) is a very distinctive host among Louisiana's underwings, growing along riverbanks and floodplains.",
      "choices": [
        {"text": "Feeds on false indigo; wide pale median forewing band; recorded from northwest Louisiana", "species": "catocala_pretiosa", "photo": "catocala_pretiosa"},
        {"text": "Feeds on a different host plant", "next": "yom7", "photo": "catocala_mira"}
      ]
    },
    "yom7": {
      "q": "Does the forewing have a pale basal area lacking dark contrasting lines, feeding on hawthorn or a related tree, or does it key out differently?",
      "tip": "The Wonderful Underwing has a pale forewing base and lacks the dark contrasting lines its close relatives show.",
      "choices": [
        {"text": "Pale forewing base; no dark contrasting lines", "species": "catocala_mira", "photo": "catocala_mira"},
        {"text": "Neither — proceed to the next comparison", "next": "yom8", "photo": "catocala_blandula"}
      ]
    },
    "yom8": {
      "q": "Does the forewing have a pale basal area WITH dark contrasting lines, feeding on hickory, or a dark basal area instead?",
      "tip": "The Charming Underwing looks much like the Wonderful Underwing but shows dark contrasting forewing lines.",
      "choices": [
        {"text": "Pale forewing base with dark contrasting lines; feeds on hickory", "species": "catocala_blandula", "photo": "catocala_blandula"},
        {"text": "Dark forewing basal area", "next": "yom9", "photo": "catocala_crataegi"}
      ]
    },
    "yom9": {
      "q": "Is the hindwing's outer black band broken near the anal angle with a greenish forewing cast, feeding on hawthorn, or does it key out by a different comparison?",
      "tip": "The Hawthorn Underwing's broken outer hindwing band and greenish forewing tint separate it from its close relatives.",
      "choices": [
        {"text": "Outer hindwing band broken near anal angle; greenish forewing cast; feeds on hawthorn", "species": "catocala_crataegi", "photo": "catocala_crataegi"},
        {"text": "Neither — proceed to the next comparison", "next": "yom10", "photo": "catocala_grynea"}
      ]
    },
    "yom10": {
      "q": "Is the hindwing a richly saturated orange with faint forewing lines, feeding on wild cherry or plum, or does the moth key out via later comparisons?",
      "tip": "The Woody Underwing has a more saturated orange hindwing than its close relative, the Praeclara Underwing.",
      "choices": [
        {"text": "Richly saturated orange hindwing; faint forewing lines; feeds on wild cherry or plum", "species": "catocala_grynea", "photo": "catocala_grynea"},
        {"text": "Neither — proceed to the next comparison", "next": "yom11", "photo": "catocala_praeclara"}
      ]
    },
    "yom11": {
      "q": "Is the hindwing a paler orange with a black basal dash and a break in the brown forewing shading, feeding on shagbark hickory, or does it key out via the final comparison?",
      "tip": "The Praeclara Underwing is paler-hindwinged than the similar Woody Underwing and ties specifically to shagbark hickory.",
      "choices": [
        {"text": "Paler orange hindwing; black basal dash; break in brown shading; feeds on shagbark hickory", "species": "catocala_praeclara", "photo": "catocala_praeclara"},
        {"text": "Neither — proceed to the final comparison", "next": "yom12", "photo": "catocala_lincolnana"}
      ]
    },
    "yom12": {
      "q": "Is this a rare underwing with a dark curved antemedial line that prefers sugar bait over lights, feeding on hickory, or does it fly earliest of this group (peaking in early May) on blueberry with no black basal dash?",
      "tip": "The Lincoln Underwing is genuinely uncommon and under-recorded, while Clinton's Underwing is one of the earliest-flying species in this guide.",
      "choices": [
        {"text": "Rare; dark curved antemedial line; prefers bait to lights; feeds on hickory", "species": "catocala_lincolnana", "photo": "catocala_lincolnana"},
        {"text": "No black basal dash; flies earliest, peaking in early May; feeds on blueberry", "species": "catocala_clintonii", "photo": "catocala_clintonii"}
      ]
    },
    "yol1": {
      "q": "Does the caterpillar feed on honey locust, or on a different host tree?",
      "tip": "Honey locust is a very distinctive host among Louisiana's larger yellow-hindwing underwings.",
      "choices": [
        {"text": "Feeds on honey locust; hindwing yellow with a narrower, slightly curved band; often the latest-flying species", "species": "catocala_innubens", "photo": "catocala_innubens"},
        {"text": "Feeds on a different host", "next": "yol2", "photo": "catocala_neogama"}
      ]
    },
    "yol2": {
      "q": "Is the hindwing bright yellow with a broad, straight-edged band, larger overall, feeding on hickory, or does it key out differently?",
      "tip": "The Bride Underwing is often confused with the smaller, honey-locust-feeding Betrothed Underwing.",
      "choices": [
        {"text": "Hindwing bright yellow, broad straight band; larger; feeds on hickory", "species": "catocala_neogama", "photo": "catocala_neogama"},
        {"text": "Neither — proceed to the next comparison", "next": "yol3", "photo": "catocala_nebulosa"}
      ]
    },
    "yol3": {
      "q": "Does the forewing show a prominent dark brown basal patch with a diffuse, 'clouded' overall pattern on hickory, or a more crisply outlined pattern?",
      "tip": "The Clouded Underwing gets its name from this soft, blended forewing pattern rather than sharp bark-like lines.",
      "choices": [
        {"text": "Diffuse, smoky 'clouded' forewing pattern; dark basal patch; feeds on hickory", "species": "catocala_nebulosa", "photo": "catocala_nebulosa"},
        {"text": "More crisply outlined forewing pattern", "next": "yol4", "photo": "catocala_ilia"}
      ]
    },
    "yol4": {
      "q": "Is the forewing highly variable gray to gray-brown with a pale reniform spot and an irregular orange-pink hindwing band on oak, or does it key out by other details?",
      "tip": "The Ilia Underwing is extremely variable in forewing pattern — check the orange-pink (not black) hindwing to confirm.",
      "choices": [
        {"text": "Highly variable gray-brown forewing; orange-pink hindwing with irregular band; feeds on oak", "species": "catocala_ilia", "photo": "catocala_ilia"},
        {"text": "Neither — proceed to the next comparison", "next": "yol4b", "photo": "catocala_illecta"}
      ]
    },
    "yol4b": {
      "q": "Does the hindwing show an irregular inner black band that stops well short of the inner margin, colored light yellow, or does it key out by other details?",
      "tip": "The Magdalen Underwing is one of the few species in this large group with a yellow (not orange) hindwing.",
      "choices": [
        {"text": "Hindwing light yellow; irregular inner band stops short of the margin", "species": "catocala_illecta", "photo": "catocala_illecta"},
        {"text": "Neither — proceed to the next comparison", "next": "yol5", "photo": "catocala_umbrosa"}
      ]
    },
    "yol5": {
      "q": "Does the forewing show a double, faint antemedial line with a complex multi-toothed postmedial line, or a simpler pattern?",
      "tip": "The Umber Underwing is subtly marked and easy to overlook — its doubled antemedial line is the best clue.",
      "choices": [
        {"text": "Double faint antemedial line; complex postmedial teeth", "species": "catocala_umbrosa", "photo": "catocala_umbrosa"},
        {"text": "Simpler forewing pattern", "next": "yol6", "photo": "catocala_piatrix"}
      ]
    },
    "yol6": {
      "q": "Does the forewing show a pale band linking the subreniform spot to the costa, with heavy black veining outside the reniform spot, feeding on walnut/hickory, or not?",
      "tip": "The Penitent Underwing's pale connecting band and heavy dark veining are distinctive once you know to look for them.",
      "choices": [
        {"text": "Pale band from subreniform spot to costa; heavy black veining outside reniform spot", "species": "catocala_piatrix", "photo": "catocala_piatrix"},
        {"text": "No such pale connecting band", "next": "yol7", "photo": "catocala_consors"}
      ]
    },
    "yol7": {
      "q": "Does the hindwing show an irregular, zigzagged orange-yellow postmedial band on a large-bodied moth feeding on oak, or a more evenly shaped band?",
      "tip": "The Consort Underwing's irregular, zigzagged hindwing band is distinctive among the state's larger underwings.",
      "choices": [
        {"text": "Irregular, zigzagged orange-yellow hindwing band; large-bodied; feeds on oak", "species": "catocala_consors", "photo": "catocala_consors"},
        {"text": "More evenly shaped hindwing band", "next": "yol8", "photo": "catocala_coccinata"}
      ]
    },
    "yol8": {
      "q": "Is the hindwing scarlet-orange with a white fringe heavily checked and washed with salmon scaling, feeding on oak, or a plainer orange?",
      "tip": "The Scarlet Underwing's heavily checkered, salmon-washed fringe over a scarlet ground is a strong field mark.",
      "choices": [
        {"text": "Hindwing scarlet-orange; fringe heavily checked with salmon scaling; feeds on oak", "species": "catocala_coccinata", "photo": "catocala_coccinata"},
        {"text": "Plainer orange hindwing", "next": "yol9", "photo": "catocala_muliercula"}
      ]
    },
    "yol9": {
      "q": "Does the forewing show a two-lobed dark antemedial line with heavy dark scaling at the hindwing base, feeding on hickory, or not?",
      "tip": "The Little Wife Underwing shows a distinctive two-lobed antemedial line and heavily dark-scaled hindwing base.",
      "choices": [
        {"text": "Two-lobed dark antemedial line; heavy dark hindwing-base scaling; feeds on hickory", "species": "catocala_muliercula", "photo": "catocala_muliercula"},
        {"text": "No such antemedial pattern", "next": "yol10", "photo": "catocala_marmorata"}
      ]
    },
    "yol10": {
      "q": "Is this an especially large moth (up to 3.7 in) with a white patch bordering the subreniform spot, feeding on hickory, or a smaller-bodied species (under 2.6 in) with Prunus hosts?",
      "tip": "The Marbled Underwing is one of the largest species in this guide, while the Ultronia Underwing runs notably smaller and favors wild cherry and plum.",
      "choices": [
        {"text": "Very large (up to 3.7 in); white patch bordering subreniform spot; feeds on hickory", "species": "catocala_marmorata", "photo": "catocala_marmorata"},
        {"text": "Smaller-bodied (under 2.6 in); dark inner margin; dark arc near wingtip; feeds on wild cherry or plum", "species": "catocala_ultronia", "photo": "catocala_ultronia"}
      ]
    },
    "bk1": {
      "q": "Is this a notably small underwing (under about 1.6 inches) with a dark median bar near the inner margin, recorded from St. Tammany Parish, or a larger species?",
      "tip": "The Miranda Underwing is one of the smallest black-hindwing underwings in this guide, with a distinctive dark bar near the inner margin.",
      "choices": [
        {"text": "Small (under 1.6 in); dark median bar near inner margin; feeds on oak", "species": "catocala_miranda", "photo": "catocala_miranda"},
        {"text": "Larger, or lacking that dark bar", "next": "bk2", "photo": "catocala_orba"}
      ]
    },
    "bk2": {
      "q": "Is this a small underwing (under 1.8 in) lacking a dark median bar, peaking in mid-May on oak, or does it key out via later comparisons?",
      "tip": "The Orba Underwing closely resembles the Miranda Underwing but is slightly larger and lacks Miranda's dark median bar.",
      "choices": [
        {"text": "Small (under 1.8 in); lacks dark median bar; peaks mid-May; feeds on oak", "species": "catocala_orba", "photo": "catocala_orba"},
        {"text": "Neither — proceed to the next comparison", "next": "bk3", "photo": "catocala_andromedae"}
      ]
    },
    "bk3": {
      "q": "Is the hindwing fringe dark gray rather than white, paired with a dark 'flying saucer' forewing mark, found near bogs or wet shrub habitat, or is the fringe white?",
      "tip": "Most black-hindwing underwings show a crisp white fringe — the Gloomy Underwing is a notable exception with a dark gray fringe instead.",
      "choices": [
        {"text": "Hindwing fringe dark gray; dark 'flying saucer' forewing mark; found near bogs/wet shrub habitat", "species": "catocala_andromedae", "photo": "catocala_andromedae"},
        {"text": "Hindwing fringe white", "next": "bk4", "photo": "catocala_judith"}
      ]
    },
    "bk4": {
      "q": "Is this one of the smaller black-hindwing underwings (under 2.3 in), essentially lacking a white hindwing fringe and rare in Louisiana, or does it have a normal white fringe?",
      "tip": "Judith's Underwing is unusual for lacking the white hindwing fringe nearly every other black-hindwing underwing shows.",
      "choices": [
        {"text": "White fringe essentially absent; rare; feeds on oak, flying late May-June", "species": "catocala_judith", "photo": "catocala_judith"},
        {"text": "Normal white hindwing fringe present", "next": "bk5", "photo": "catocala_ulalume"}
      ]
    },
    "bk5": {
      "q": "Is the forewing subdued, mottled light-to-dark gray without strong lines, dashes, or bars, with a comma-shaped open subreniform spot on oak, or more sharply patterned?",
      "tip": "The Ulalume Underwing's low-contrast, subdued forewing pattern sets it apart from its more boldly marked relatives.",
      "choices": [
        {"text": "Subdued, low-contrast forewing; comma-shaped subreniform spot; feeds on oak", "species": "catocala_ulalume", "photo": "catocala_ulalume"},
        {"text": "More sharply patterned forewing", "next": "bk6", "photo": "catocala_dejecta"}
      ]
    },
    "bk6": {
      "q": "Does a pale gray patch connect the reniform and subreniform spots to the costal margin, recorded from Bossier Parish on oak, or not?",
      "tip": "The Dejected Underwing's pale connecting patch running to the costa is diagnostic once you know where to look.",
      "choices": [
        {"text": "Pale gray patch connects reniform/subreniform spots to costa; feeds on oak", "species": "catocala_dejecta", "photo": "catocala_dejecta"},
        {"text": "No such connecting patch", "next": "bk7", "photo": "catocala_insolabilis"}
      ]
    },
    "bk7": {
      "q": "Is the hindwing's ventral (underside) surface almost entirely black except for some white in the basal area, feeding on oak, or does the ventral surface show more white overall?",
      "tip": "Checking the underside of the hindwing is the most reliable way to confirm the Inconsolable Underwing.",
      "choices": [
        {"text": "Ventral hindwing almost entirely black except basal white; feeds on oak", "species": "catocala_insolabilis", "photo": "catocala_insolabilis"},
        {"text": "Ventral hindwing shows more white overall", "next": "bk8", "photo": "catocala_sappho"}
      ]
    },
    "bk8": {
      "q": "Is the forewing off-white with fine gray-black-brown peppering and a nearly pure white subreniform spot, feeding on hickory, or grayer overall?",
      "tip": "The Sappho Underwing is noticeably paler and more finely peppered than most of its gray relatives.",
      "choices": [
        {"text": "Off-white, finely peppered forewing; nearly pure white subreniform spot; feeds on hickory", "species": "catocala_sappho", "photo": "catocala_sappho"},
        {"text": "Grayer overall forewing", "next": "bk9", "photo": "catocala_lacrymosa"}
      ]
    },
    "bk9": {
      "q": "Is the forewing highly variable (black, brown, gray) with whitish crescents along the inner margin and a checkered hindwing fringe that darkens near the anal angle, feeding on hickory, or more uniformly patterned?",
      "tip": "The Tearful Underwing has several distinct forms — rely on the whitish inner-margin crescents and checkered fringe rather than overall darkness.",
      "choices": [
        {"text": "Highly variable forewing; whitish inner-margin crescents; checkered fringe darkening near anal angle; feeds on hickory", "species": "catocala_lacrymosa", "photo": "catocala_lacrymosa"},
        {"text": "More uniformly patterned forewing", "next": "bk10", "photo": "catocala_robinsonii"}
      ]
    },
    "bk10": {
      "q": "Is this a plain pale gray, hickory-feeding underwing with females showing a basal dash (usually absent in males) and a thin postmedial line, or does it key out via the next comparison?",
      "tip": "Robinson's Underwing shows sexual variation in the basal dash and a thinner postmedial line than its closest hickory-feeding relatives.",
      "choices": [
        {"text": "Plain pale gray forewing; female basal dash; thin postmedial line; feeds on hickory", "species": "catocala_robinsonii", "photo": "catocala_robinsonii"},
        {"text": "Neither — proceed to the next comparison", "next": "bk11", "photo": "catocala_vidua"}
      ]
    },
    "bk11": {
      "q": "Does the forewing show a dark arc through the reniform spot to the outer margin with heavy anal/basal dashes and a dark median bar parallel to the inner margin, feeding on hickory/walnut, or does it key out via later comparisons?",
      "tip": "The Widow Underwing shows a dark median bar parallel to the inner margin that its larger relative, the Sad Underwing, lacks.",
      "choices": [
        {"text": "Dark median bar present, parallel to inner margin; smaller (under 3.1 in); feeds on hickory/walnut", "species": "catocala_vidua", "photo": "catocala_vidua"},
        {"text": "Neither — proceed to the next comparison", "next": "bk12", "photo": "catocala_maestosa"}
      ]
    },
    "bk12": {
      "q": "Does the forewing show a similar dark arc but lacks the dark median bar near the inner margin, notably larger (up to 3.9 in), feeding on hickory, or does it key out via later comparisons?",
      "tip": "The Sad Underwing is one of the largest species in this guide and is easily confused with the smaller Widow Underwing.",
      "choices": [
        {"text": "Dark median bar absent; larger, up to 3.9 in; feeds on hickory", "species": "catocala_maestosa", "photo": "catocala_maestosa"},
        {"text": "Neither — proceed to the next comparison", "next": "bk13", "photo": "catocala_agrippina"}
      ]
    },
    "bk13": {
      "q": "Does the male forewing show gray-black coloring with reddish-brown highlights, females with a distinct basal dash and no ventral hindwing discal bulge, feeding on hickory, or does it key out by the next comparison?",
      "tip": "Agrippina and Atocala Underwings are among the trickiest pairs in this guide — check for a ventral hindwing discal spot, present in Atocala but not Agrippina.",
      "choices": [
        {"text": "Male forewing gray-black with reddish-brown; female basal dash present; no ventral discal bulge; feeds on hickory", "species": "catocala_agrippina", "photo": "catocala_agrippina"},
        {"text": "Neither — proceed to the next comparison", "next": "bk14", "photo": "catocala_atocala"}
      ]
    },
    "bk14": {
      "q": "Is the reniform spot more clearly defined than in the Agrippina Underwing, with a closed subreniform spot, nearly absent basal dash, and a ventral hindwing discal bulge, feeding on hickory, or not?",
      "tip": "The Atocala Underwing is best separated from Agrippina by this ventral hindwing discal bulge.",
      "choices": [
        {"text": "Reniform spot clearly defined; closed subreniform spot; ventral hindwing discal bulge present; feeds on hickory", "species": "catocala_atocala", "photo": "catocala_atocala"},
        {"text": "Neither — proceed to the next comparison", "next": "bk15", "photo": "catocala_epione"}
      ]
    },
    "bk15": {
      "q": "Does the postmedial line look squared with a brown band followed by a lighter band, on a moth similar in size to the Ilia Underwing but with a solid black hindwing on hickory, or does it key out by the next comparison?",
      "tip": "The Epione Underwing is often confused with the orange-pink-hindwinged Ilia Underwing at a glance, but its hindwing is solid black.",
      "choices": [
        {"text": "Postmedial line squared with brown-then-light band; solid black hindwing; feeds on hickory", "species": "catocala_epione", "photo": "catocala_epione"},
        {"text": "Neither — proceed to the next comparison", "next": "bk16", "photo": "catocala_retecta"}
      ]
    },
    "bk16": {
      "q": "Is the hindwing black with only a faint pale-yellow wash near the band, feeding on hickory, or purely black/gray with no yellow wash at all?",
      "tip": "The Yellow-gray Underwing is the only species in this group with any yellow tint to the hindwing — every other species here is purely black or gray.",
      "choices": [
        {"text": "Faint pale-yellow wash near the hindwing band; feeds on hickory", "species": "catocala_retecta", "photo": "catocala_retecta"},
        {"text": "No yellow wash; purely black or gray", "next": "bk17", "photo": "catocala_obscura"}
      ]
    },
    "bk17": {
      "q": "Is the forewing unusually plain and weakly patterned, lacking strong mottling, feeding on hickory or pecan, or does it show a more typical, more distinctly mottled bark pattern?",
      "tip": "The Obscure Underwing looks almost featureless next to its relatives — plain enough that its common name refers directly to this lack of pattern.",
      "choices": [
        {"text": "Forewing plain and weakly patterned; feeds on hickory or pecan", "species": "catocala_obscura", "photo": "catocala_obscura"},
        {"text": "More distinctly mottled bark-like forewing pattern; feeds on hickory, sometimes ash", "species": "catocala_palaeogama", "photo": "catocala_palaeogama"}
      ]
    }
  }
};
