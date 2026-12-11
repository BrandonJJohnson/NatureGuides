/* Photos for LouisianaGameBirdsIdentificationKey.html, written by tools/update_photos.py. Do not edit by hand:
   change tools/photo_sources.json or the .jpg files and re-run the tool.
   PHOTO_META[key]: v (content hash), by, license, page (source), src.
   PHOTOS[key]: the image URL, photos/LouisianaGameBirdsIdentificationKey/<key>.jpg?v=<v>. */
var PHOTO_META = {
"common_ground_dove":{"v":"4e0562cc","by":"Cheryl Rosenfeld","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/205041251","src":"inat-taxon"},
"eurasian_collared_dove":{"v":"168a18ba","by":"Iruka","license":"cc-by-sa","page":"https://www.inaturalist.org/photos/72298521","src":"inat-taxon"},
"inca_dove":{"v":"5719799b","by":"Manuel Raab","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/623344261","src":"inat-taxon"},
"mourning_dove":{"v":"7c2b49ac","by":"Donna Pomeroy","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/14015355","src":"inat-taxon"},
"northern_bobwhite":{"v":"d30d2f77","by":"Andrej Chudý","license":"cc-by-nc-sa","page":"https://www.inaturalist.org/photos/188718574","src":"inat-taxon"},
"white_winged_dove":{"v":"f4c5138d","by":"Jeremy Gatten","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/163849435","src":"inat-taxon"},
"wild_turkey":{"v":"57d0c477","by":"Matt K","license":"cc-by-nc","page":"https://www.inaturalist.org/photos/31353610","src":"inat-taxon"}
};
var PHOTOS = (function (dir, meta) {
  var p = {};
  for (var k in meta) p[k] = dir + k + '.jpg?v=' + meta[k].v;
  return p;
})("photos/LouisianaGameBirdsIdentificationKey/", PHOTO_META);
