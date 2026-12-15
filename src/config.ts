// One place for everything you may want to change without touching the screens.
export const config = {
  // Your server's address, e.g. 'https://upanishad-api.onrender.com'.
  // Empty = offline mode: edits, flags and paywall settings stay on this phone,
  // and the Subscribe button says payments are not connected yet.
  apiUrl: '',

  // Opens editor mode while no server is connected. Once apiUrl is set,
  // the server's ADMIN_KEY is used instead and this PIN is ignored.
  localEditorPin: '1008',

  // Total verses in the Katha Upanishad, used for "57 / 119".
  totalVerses: 119,

  // Paywall defaults. Editor mode (and the server) can override these.
  paywall: {
    enabled: false,
    freeCards: 8, // how many feed cards are free before the paywall card
    priceLabel: '₹499 / year',
  },
};
