// Jungle Gem Plant Co. — plant data
// Edit here, not in HTML. Four lists:
//
// GALLERY   — the shop's own photos (assets/gallery/), on the Gallery page and
//             the strip on Home. The shop
//             doesn't sell online (client decision 11/02/26), so no prices.
// PLANTS    — plants we talk about: give care sheets a photo, feed the
//             Home ticker, the "shop by space" care shortcuts and the
//             newsletter spotlight.
// GENERA    — care sheets, one per genus. QR tags link to care.html#<genus>
//             (meeting 9/17: "care sheet based on the plant's genus").
// SPOTLIGHT — the newsletter's plant of the issue; also shown on Home.
//
// photo:   an Unsplash photo ID (placeholder) OR a local path like
//          'assets/gallery/monstera-window.jpg' once the shop's photos are in
// light:   'low' | 'medium' | 'bright'
// petSafe: per ASPCA non-toxic list (cats & dogs)
// small:   fits a desk, dorm shelf, or apartment sill

// Gallery photos, shown in this order. caption and genus are optional —
// genus (a key from GENERA below) adds a "Care guide" link to that photo.
// To add the shop's photos: save them in assets/gallery/ (JPG, ~1600px on the
// long side is plenty), then add a line like:
//   { photo: 'assets/gallery/front-window.jpg', caption: 'Front window, October' },
window.GALLERY = [
  { photo: 'assets/gallery/upstairs.webp', caption: 'Plant racks and pots' },
  { photo: 'assets/gallery/anthurium-shelf.webp', caption: 'Anthuriums' },
  { photo: 'assets/gallery/begonia-racks.webp', caption: 'Begonias under the grow lights' },
  { photo: 'assets/gallery/makers-corner.webp', caption: 'Handmade goods from local makers' },
  { photo: 'assets/gallery/owner-wood-wall.webp', caption: 'The wood wall' },
  { photo: 'assets/gallery/downstairs.webp', caption: 'The shop floor' },
  { photo: 'assets/gallery/sign-wall.webp', caption: 'Rare plants under the sign' },
  { photo: 'assets/gallery/wood-wall.webp', caption: 'Rare plants, top shelf' },
  { photo: 'assets/gallery/storefront.webp', caption: '1035 Cambria St NE' },
  { photo: 'assets/gallery/sign-lamps.webp', caption: 'The sign' }
];

window.PLANTS = [
  { id: 'pothos', genus: 'epipremnum', photo: '1596724878582-76f1a8fdc24f',
    name: 'Pothos', botanical: 'Epipremnum aureum',
    light: 'low', lightLabel: 'Low–medium', waterLabel: 'Weekly', petSafe: false, small: true },
  { id: 'snake-plant', genus: 'dracaena', photo: '1599009944997-3544a939813c',
    name: 'Snake Plant', botanical: 'Dracaena trifasciata',
    light: 'low', lightLabel: 'Low light', waterLabel: 'Biweekly', petSafe: false, small: true },
  { id: 'monstera', genus: 'monstera', photo: '1636525653613-2a3a05c00759',
    name: 'Monstera Deliciosa', botanical: 'Monstera deliciosa',
    light: 'bright', lightLabel: 'Bright indirect', waterLabel: 'Weekly', petSafe: false, small: false },
  { id: 'fiddle-leaf-fig', genus: 'ficus', photo: '1545239705-1564e58b9e4a',
    name: 'Fiddle Leaf Fig', botanical: 'Ficus lyrata',
    light: 'bright', lightLabel: 'Bright indirect', waterLabel: 'Weekly', petSafe: false, small: false },
  { id: 'spider-plant', genus: 'chlorophytum', photo: '1611527664689-d430dd2a6774',
    name: 'Spider Plant', botanical: 'Chlorophytum comosum',
    light: 'medium', lightLabel: 'Medium', waterLabel: 'Weekly', petSafe: true, small: true },
  { id: 'zz-plant', genus: 'zamioculcas', photo: '1501004318641-b39e6451bec6',
    name: 'ZZ Plant', botanical: 'Zamioculcas zamiifolia',
    light: 'low', lightLabel: 'Low light', waterLabel: 'Biweekly', petSafe: false, small: true },
  { id: 'calathea', genus: 'goeppertia', photo: '1597306200021-f8e16b12fb45',
    name: 'Calathea', botanical: 'Goeppertia spp.',
    light: 'medium', lightLabel: 'Medium', waterLabel: 'Weekly', petSafe: true, small: true },
  { id: 'parlor-palm', genus: 'chamaedorea', photo: '1687269111857-3b398711c2f4',
    name: 'Parlor Palm', botanical: 'Chamaedorea elegans',
    light: 'low', lightLabel: 'Low–medium', waterLabel: 'Weekly', petSafe: true, small: false },
  { id: 'boston-fern', genus: 'nephrolepis', photo: '1610491536492-cee9f12c860f',
    name: 'Boston Fern', botanical: 'Nephrolepis exaltata',
    light: 'medium', lightLabel: 'Medium', waterLabel: '2× weekly', petSafe: true, small: false },
  { id: 'peperomia', genus: 'peperomia', photo: '1631038093177-b709a7048b44',
    name: 'Baby Rubber Plant', botanical: 'Peperomia obtusifolia',
    light: 'medium', lightLabel: 'Medium', waterLabel: 'Biweekly', petSafe: true, small: true },
  { id: 'pilea', genus: 'pilea', photo: '1742313028862-abdbc8f61827',
    name: 'Chinese Money Plant', botanical: 'Pilea peperomioides',
    light: 'bright', lightLabel: 'Bright indirect', waterLabel: 'Weekly', petSafe: true, small: true },
  { id: 'hoya', genus: 'hoya', photo: '1771169255018-170ea17f4acd',
    name: 'Wax Plant', botanical: 'Hoya carnosa',
    light: 'bright', lightLabel: 'Bright indirect', waterLabel: 'Biweekly', petSafe: true, small: true }
];

// Care sheets by genus. `common` lists the everyday names people search for.
window.GENERA = {
  epipremnum: { name: 'Epipremnum', common: 'Pothos', petSafe: false,
    light: 'Low to bright indirect. Variegation fades in low light.',
    water: 'When the top inch is dry. Droops when thirsty, perks up fast.',
    humidity: 'Average is fine.',
    local: 'Handles a north-facing apartment window through a Christiansburg winter.',
    trouble: 'Yellow leaves: too wet. Crispy brown: too dry or too much sun.' },
  dracaena: { name: 'Dracaena', common: 'Snake plant, corn plant, dragon tree', petSafe: false,
    light: 'Low to bright indirect. Tolerates fluorescent office light.',
    water: 'Let it dry out well. Every 2–3 weeks; less in winter.',
    humidity: 'Dry air is fine.',
    local: 'Good pick for dorms and rooms with forced-air heat.',
    trouble: 'Mushy base: overwatered. Brown tips: fluoride or dry soil.' },
  monstera: { name: 'Monstera', common: 'Swiss cheese plant', petSafe: false,
    light: 'Bright indirect. A few feet back from an east or south window.',
    water: 'When the top 2 inches are dry.',
    humidity: '40%+ helps. Mist or group with other plants in winter.',
    local: 'Keep it off cold glass Dec–Feb — leaves touching the window will scorch.',
    trouble: 'No splits in new leaves: needs more light.' },
  ficus: { name: 'Ficus', common: 'Fiddle leaf fig, rubber plant, weeping fig', petSafe: false,
    light: 'Bright, consistent. Pick a spot and leave it there.',
    water: 'When the top 2 inches are dry. Water thoroughly, then drain.',
    humidity: 'Average to high.',
    local: 'Drops leaves when moved inside in October. Normal — give it two weeks.',
    trouble: 'Brown spots mid-leaf: overwatering. Brown edges: dry air.' },
  chlorophytum: { name: 'Chlorophytum', common: 'Spider plant', petSafe: true,
    light: 'Medium to bright indirect.',
    water: 'Keep lightly moist spring–fall. Less in winter.',
    humidity: 'Average.',
    local: 'Brown tips are common on hard tap water — rainwater or filtered helps.',
    trouble: 'Brown tips: water minerals or dry air. Trim and move on.' },
  zamioculcas: { name: 'Zamioculcas', common: 'ZZ plant', petSafe: false,
    light: 'Low to bright indirect.',
    water: 'Every 2–3 weeks. Stores water in its rhizomes.',
    humidity: 'Dry air is fine.',
    local: 'Survives winter break unwatered — the student pick.',
    trouble: 'Yellowing stems: overwatered.' },
  goeppertia: { name: 'Goeppertia', common: 'Calathea, prayer plant', petSafe: true,
    light: 'Medium indirect. No direct sun.',
    water: 'Keep evenly moist, never soggy. Filtered water preferred.',
    humidity: 'High. 50%+ or the edges crisp.',
    local: 'Run a humidifier once the heat kicks on in November.',
    trouble: 'Curling leaves: thirsty. Crispy edges: dry air.' },
  chamaedorea: { name: 'Chamaedorea', common: 'Parlor palm, bamboo palm', petSafe: true,
    light: 'Low to medium indirect.',
    water: 'When the top inch is dry.',
    humidity: 'Average to high.',
    local: 'Pet-safe floor plant for a shaded living room.',
    trouble: 'Brown tips: dry air. Webbing under fronds: spider mites.' },
  nephrolepis: { name: 'Nephrolepis', common: 'Boston fern, sword fern', petSafe: true,
    light: 'Medium indirect.',
    water: 'Keep consistently moist.',
    humidity: 'High. Bathrooms work.',
    local: 'Porch fern May–Sept; bring it in before the mid-October frost.',
    trouble: 'Shedding fronds: too dry. Mist, or move to the bathroom.' },
  peperomia: { name: 'Peperomia', common: 'Baby rubber plant, radiator plant', petSafe: true,
    light: 'Medium to bright indirect.',
    water: 'When mostly dry. Thick leaves hold water.',
    humidity: 'Average.',
    local: 'Desk-sized and pet-safe.',
    trouble: 'Limp leaves with wet soil: root rot. Let it dry out.' },
  pilea: { name: 'Pilea', common: 'Chinese money plant, friendship plant', petSafe: true,
    light: 'Bright indirect. Rotate weekly or it leans.',
    water: 'When the top inch is dry.',
    humidity: 'Average.',
    local: 'Makes pups — bring extras back to share.',
    trouble: 'Curling leaves: too much light. Drooping: thirsty.' },
  hoya: { name: 'Hoya', common: 'Wax plant', petSafe: true,
    light: 'Bright indirect. More light, more blooms.',
    water: 'When fully dry.',
    humidity: 'Average.',
    local: 'Hang it in a south window for winter.',
    trouble: 'No flowers: more light, and don’t cut old flower spurs.' }
};

// Newsletter plant spotlight (meeting 9/17). Change each issue; Home
// shows it, and newsletter/spotlight-template.html mirrors it for email.
window.SPOTLIGHT = {
  plant: 'calathea',
  issue: 'November 2026',
  // optional: a shop photo instead of the plant's stock photo
  photo: 'assets/gallery/owner-wood-wall.webp',
  note: 'Patterned leaves that fold up at night. Pet-safe. Wants humidity once the heat comes on.'
};
