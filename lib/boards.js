// The three finger buffet menus. Used by the homepage, the menu pages, the cart and the
// order email; orders are re-priced from here, never from what the browser sends.
// `cover` is the photo on the homepage menu rows; `photo` is on each menu page.

export const SANDWICH_OPTIONS = [
  'Ham salad with mustard mayo',
  'Tuna and chive mayonnaise with cucumber',
  'Egg and cress mayonnaise',
  'Chicken mayonnaise',
  'Coronation chicken',
  'Falafel and hummus',
];

// Optional upgrade: swap one sandwich choice for chicken caesar wraps.
export const WRAP_UPGRADE = 'Chicken caesar wrap';
export const WRAP_UPGRADE_EXTRA = 1.5; // per head, added to the board price

// The old site's product pages had three sandwich dropdowns on every menu.
export const SANDWICH_PICKS = 3;

// All options shown in the sandwich dropdowns, including the paid wrap upgrade.
export const SANDWICH_CHOICES = [...SANDWICH_OPTIONS, WRAP_UPGRADE];

export const BOARDS = {
  'board-1': {
    id: 'board-1',
    no: 1,
    productId: '20682135',
    slug: 'finger-buffet-menu-1-8-50-per-head',
    name: 'Finger buffet menu 1',
    pricePerHead: 10,
    photo: { src: '/menus/img_2489.jpg', alt: 'Platter of sandwiches with a bowl of tortilla crisps' },
    cover: { src: '/gallery/eggs-hollandaise.jpg', alt: 'Two plated bites with hollandaise and edible flowers' },
    items: [
      'Traditional sandwich platter',
      'Home made sausage rolls',
      'Home made cheese and onion pasties',
      'Home made corned beef pasties',
      'Chicken skewer platter',
      'Selection of crisps and dips',
    ],
  },
  'board-2': {
    id: 'board-2',
    no: 2,
    productId: '20693592',
    slug: 'finger-buffet-menu-2-10-per-head',
    name: 'Finger buffet menu 2',
    pricePerHead: 12.5,
    photo: { src: '/menus/img_2382.jpg', alt: 'Finger buffet with sausage rolls, mini pizzas, bhajis and spring rolls' },
    cover: { src: '/photos/about-2.jpg', alt: 'Seared scallops served in their shells' },
    items: [
      'Traditional sandwich platter',
      'Home made sausage rolls',
      'Home made cheese and onion pasties',
      'Home made corned beef pasties',
      'Chicken skewer platter',
      'Selection of crisps and dips',
      'Chargrilled chicken breast platter',
      'Antipasti platter',
    ],
  },
  'board-3': {
    id: 'board-3',
    no: 3,
    productId: '20693597',
    slug: 'finger-buffet-menu-3-12-50-per-head',
    name: 'Finger buffet menu 3',
    pricePerHead: 15,
    photo: { src: '/menus/img_2385.jpg', alt: 'Three-tier stand of mini desserts' },
    cover: { src: '/gallery/meringue-strawberry.jpg', alt: 'Meringue with cream, strawberry and white chocolate' },
    items: [
      'Traditional sandwich platter',
      'Home made sausage rolls',
      'Home made cheese and onion pasties',
      'Home made corned beef pasties',
      'Chicken skewer platter',
      'Selection of crisps and dips',
      'Chargrilled chicken breast platter',
      'Antipasti platter',
      'Home made bara brith cake',
      'Salted butter portions',
    ],
  },
};

export const BOARD_ORDER = ['board-1', 'board-2', 'board-3'];

// Same address as the old site's product pages, so Google results and links keep working.
export const boardPath = (b) => `/product/${b.productId}/${b.slug}`;

export const money = (n) => `£${n.toFixed(2)}`;
// "£10", "£12.50", "£15" — how the old site wrote the per-head price.
export const shortMoney = (n) => (Number.isInteger(n) ? `£${n}` : money(n));

// Whether a line's sandwich picks include the chicken caesar wrap upgrade.
export const hasWrapUpgrade = (sandwiches = []) => sandwiches.includes(WRAP_UPGRADE);
// Effective per-head price for a board line, including the wrap surcharge if chosen.
export const linePricePerHead = (board, sandwiches = []) =>
  board ? board.pricePerHead + (hasWrapUpgrade(sandwiches) ? WRAP_UPGRADE_EXTRA : 0) : 0;
