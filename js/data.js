/* KANSO demo store — product data */

const PRODUCTS = [
  {
    id: 'p1',
    name: 'Ergonomic Aluminum Laptop Riser',
    cat: 'Laptop & Tablet',
    price: 44.99,
    img: 'assets/01.svg',
    badge: 'Best Seller',
    desc: 'Lifts your screen to eye level with a sturdy, featherweight aluminum frame. Better posture, no clutter.',
    details: 'CNC-machined 6061 aluminum with an anodized matte finish. Raises your laptop by 11 cm and holds up to 8 kg. Silicone pads keep everything planted, and the open design lets heat escape naturally. Folds flat for the carry-on.'
  },
  {
    id: 'p2',
    name: 'Folding Desk Phone Mount',
    cat: 'Phone Stands',
    price: 24.99,
    img: 'assets/02.svg',
    badge: 'Best Seller',
    desc: 'A stable, pocketable stand that keeps calls, recipes and video chats at the perfect angle.',
    details: 'Folds to the size of a chocolate bar and opens in one motion. Weighted base with a soft-touch grip holds phones from 4.7" to 7.2". Works in portrait or landscape, with or without a case.'
  },
  {
    id: 'p3',
    name: 'Dual-Layer Vegan Leather Desk Pad',
    cat: 'Desk Organization',
    price: 54.99,
    img: 'assets/03.svg',
    badge: 'Best Seller',
    desc: 'A soft, structured surface for keyboard, mouse and coffee — with a second layer for the little things.',
    details: 'Two-layer construction: a cushioned writing surface on top, a slim catchall layer beneath for cables, clips and cards. Water-resistant vegan leather wipes clean. 80 × 40 cm, edge-stitched by hand.'
  },
  {
    id: 'p4',
    name: 'Desktop Tablet Cradle',
    cat: 'Laptop & Tablet',
    price: 32.99,
    img: 'assets/04.svg',
    badge: 'Best Seller',
    desc: 'A low-profile cradle that turns your tablet into a second screen or a bedside TV.',
    details: 'Adjustable backrest tilts from 15° to 60°. The deep front lip holds tablets 7.9"–12.9" safely, even in thick cases. Hollowed channels keep charging cables out of sight.'
  },
  {
    id: 'p5',
    name: 'Silicone Laptop Edge Cushions',
    cat: 'Laptop & Tablet',
    price: 12.99,
    img: 'assets/05.svg',
    badge: 'New',
    desc: 'Snap-on cushions that soften the front edge of your laptop against tired wrists.',
    details: 'Food-grade silicone, molded to fit most laptops and finished with an anti-slip grip. Two cushions per set, each 20 cm long. Remove and wash anytime — no adhesive, no residue.'
  },
  {
    id: 'p6',
    name: 'Laptop Stand Carry Sleeve',
    cat: 'Laptop & Tablet',
    price: 26.99,
    img: 'assets/06.svg',
    badge: 'New',
    desc: 'A slim felt sleeve with a built-in riser — protection and posture in one.',
    details: 'Wool-blend felt shell lined with microfleece. Fits laptops up to 16". The rigid base doubles as a riser: prop your laptop up anywhere in seconds.'
  },
  {
    id: 'p7',
    name: 'Wooden Tablet Reading Stand',
    cat: 'Laptop & Tablet',
    price: 36.99,
    img: 'assets/07.svg',
    badge: 'New',
    desc: 'A warm oak stand for reading, annotating and hands-free video.',
    details: 'Solid oak with an oiled, water-resistant finish. Four angle positions and a cork-lined backrest. Supports tablets and books up to 1.5 kg without a wobble.'
  },
  {
    id: 'p8',
    name: 'Fold-Flat Laptop Stand',
    cat: 'Laptop & Tablet',
    price: 34.99,
    img: 'assets/08.svg',
    badge: 'New',
    desc: 'A full-size riser that folds completely flat — made for the bag you already have.',
    details: 'Aluminum frame folds to 8 mm thick and unfolds into six height settings. Non-slip silicone at every contact point. Fits laptops from 11" to 17".'
  },
  {
    id: 'p9',
    name: 'Oak Desktop Catchall Tray',
    cat: 'Desk Organization',
    price: 44.99,
    img: 'assets/09.svg',
    badge: 'New',
    desc: 'A quiet landing spot for keys, earbuds, pens and the day\'s small debris.',
    details: 'Solid oak, hand-finished with natural oil. Two compartments — one deep, one shallow — and a soft cork base that won\'t scratch the desk. 24 × 12 × 3.5 cm.'
  },
  {
    id: 'p10',
    name: 'Microfiber Cleaning Cloth Set',
    cat: 'Lifestyle Accessories',
    price: 12.99,
    img: 'assets/10.svg',
    badge: 'New',
    desc: 'Three ultra-soft cloths that keep screens, lenses and glasses spotless.',
    details: 'Three 30 × 30 cm cloths in different weaves — one for screens, one for lenses, one for surfaces. Machine washable, lint-free, and gentle enough for coated glass.'
  }
];

function byId(id) { return PRODUCTS.find(p => p.id === id); }
function fmt(price) { return '$' + price.toFixed(2) + ' USD'; }
