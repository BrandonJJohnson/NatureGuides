/* Photos for LouisianaLizardsIdentificationKey.html, written by tools/update_photos.py. Do not edit by hand:
   change tools/photo_sources.json or the .jpg files and re-run the tool.
   PHOTO_META[key]: v (content hash), by, license, page (source), src.
   PHOTOS[key]: the image URL, photos/LouisianaLizardsIdentificationKey/<key>.jpg?v=<v>. */
var PHOTO_META = {
"broadhead_skink":{"v":"2a7e4621","by":"John Sullivan","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/531539","src":"inat-taxon"},
"brown_anole":{"v":"b4eabc06","by":"Jill Bazeley","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/22869683","src":"inat-taxon"},
"coal_skink":{"v":"b63aed55","by":"Dylan Cebulske","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/535693770","src":"inat-taxon"},
"eastern_glass":{"v":"f3a8149a","by":"Justin","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/296100975","src":"inat-taxon"},
"fence_lizard":{"v":"f44d194f","by":"redhat","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/448207427","src":"inat-taxon"},
"fivelined_skink":{"v":"40a6af05","by":"Ty Smith","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/260536296","src":"inat-taxon"},
"green_anole":{"v":"4c33aa48","by":"Roberto R. Calderón","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/2626904","src":"inat-taxon"},
"ground_skink":{"v":"967044f2","by":"Richard Coldiron","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/83827281","src":"inat-taxon"},
"horned_lizard":{"v":"0d14725f"},
"indopac_gecko":{"v":"0f0d5495"},
"med_gecko":{"v":"181a43b6","by":"Ty Smith","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/171801218","src":"inat-taxon"},
"prairie_lizard":{"v":"89d9ae1c","by":"johnwilliams","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/1988953","src":"inat-taxon"},
"racerunner":{"v":"83614061","by":"R Snyder","license":"cc-by-nc-sa","page":"https://www.inaturalist.org/photos/46936615","src":"inat-taxon"},
"se_fivelined_skink":{"v":"91a5fcdf","by":"Ty Smith","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/654185084","src":"inat-taxon"},
"slender_glass":{"v":"a97d45b4","by":"johnwilliams","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/1981470","src":"inat-taxon"},
"srilanka_gecko":{"v":"7af38415","by":"Hans Holbrook","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/13147099","src":"inat-taxon"}
};
var PHOTOS = (function (dir, meta) {
  var p = {};
  for (var k in meta) p[k] = dir + k + '.jpg?v=' + meta[k].v;
  return p;
})("photos/LouisianaLizardsIdentificationKey/", PHOTO_META);
