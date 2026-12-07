// The three finger buffet menus. Used by the homepage, the menu pages, the cart and the
// order email; orders are re-priced from here, never from what the browser sends.
// Names, prices, item lists, photos and sandwich choices are the old site's own.
// `cover` is the photo on the homepage menu rows; `photo` (the old site's) is on each menu page.

export const SANDWICH_OPTIONS = [
  'Ham salad',
  'Cheese & onion',
  'Tuna mayonnaise',
  'Chicken mayonnaise',
  'Coronation chicken',
  'Falafel and hummus',
];

// The old site's product pages had three sandwich dropdowns on every menu.
export const SANDWICH_PICKS = 3;

export const BOARDS = {
  'board-1': {
    id: 'board-1',
    no: 1,
    productId: '20682135',
    slug: 'finger-buffet-menu-1-8-50-per-head',
    name: 'Finger buffet menu 1',
    pricePerHead: 8.5,
    photo: { src: '/menus/img_2489.jpg', alt: 'Platter of sandwiches with a bowl of tortilla crisps' },
    cover: { src: '/gallery/eggs-hollandaise.jpg', alt: 'Two plated bites with hollandaise and edible flowers' },
    items: [
      'Selection of 3 types of sandwich',
      'Sausage rolls',
      'Crisp selection',
      'Mini pizza platter',
      'Mixed chicken bites platter with sweet chilli',
      'Fruit platter',
    ],
  },
  'board-2': {
    id: 'board-2',
    no: 2,
    productId: '20693592',
    slug: 'finger-buffet-menu-2-10-per-head',
    name: 'Finger buffet menu 2',
    pricePerHead: 10,
    photo: { src: '/menus/img_2382.jpg', alt: 'Finger buffet with sausage rolls, mini pizzas, bhajis and spring rolls' },
    cover: { src: '/photos/about-2.jpg', alt: 'Seared scallops served in their shells' },
    items: [
      'Selection of sandwiches',
      'Sausage rolls',
      'Crisp selection',
      'Mini pizza platter',
      'Mixed chicken bites platter with sweet chilli dip',
      'Mixed Indian platter with mango chutney dip',
      'Mixed Chinese platter',
      'Fruit platter',
    ],
  },
  'board-3': {
    id: 'board-3',
    no: 3,
    productId: '20693597',
    slug: 'finger-buffet-menu-3-12-50-per-head',
    name: 'Finger buffet menu 3',
    pricePerHead: 12.5,
    photo: { src: '/menus/img_2385.jpg', alt: 'Three-tier stand of mini desserts' },
    cover: { src: '/gallery/meringue-strawberry.jpg', alt: 'Meringue with cream, strawberry and white chocolate' },
    items: [
      'Selection of sandwiches',
      'Sausage rolls',
      'Crisp selection',
      'Mini pizza platter',
      'Tandoori or peri peri Chicken platter',
      'Mixed chicken bites platter with sweet chilli dip',
      'Cheese and pineapple skewers',
      'Mixed Indian platter with mango chutney dip',
      'Mixed Chinese platter',
      'Fruit platter',
      'Mini desserts platter',
    ],
  },
};

export const BOARD_ORDER = ['board-1', 'board-2', 'board-3'];

// Same address as the old site's product pages, so Google results and links keep working.
export const boardPath = (b) => `/product/${b.productId}/${b.slug}`;

export const money = (n) => `£${n.toFixed(2)}`;
// "£8.50", "£10", "£12.50" — how the old site wrote the per-head price.
export const shortMoney = (n) => (Number.isInteger(n) ? `£${n}` : money(n));
