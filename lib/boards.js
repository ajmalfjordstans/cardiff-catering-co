// Server-side source of truth for finger buffet prices. Orders are re-priced from this,
// never from what the browser sends. Keep in step with the AddToOrder props in app/page.js.
export const BOARDS = {
  'board-1': { name: 'Finger buffet menu 1', pricePerHead: 8.5 },
  'board-2': { name: 'Finger buffet menu 2', pricePerHead: 10 },
  'board-3': { name: 'Finger buffet menu 3', pricePerHead: 12.5 },
};
