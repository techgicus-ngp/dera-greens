
const parseIds = (v) =>
  String(v ?? '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);

// Firestore document IDs (in the `maps` collection) that employees and
// guests are allowed to browse/open.
export const ALLOWED_MAP_IDS = parseIds(import.meta.env.VITE_ALLOWED_MAP_IDS);

// The "Garden + Clubhouse" map gets special colours for amenity/garden areas.
export const GARDEN_CLUBHOUSE_MAP_ID = (import.meta.env.VITE_GARDEN_CLUBHOUSE_MAP_ID ?? '').trim();

// Plot numbers that sit on a 12 m road (every other plot is treated as 9 m).
// Dera has no such list yet, so it is empty and the "Road" tile and "Road width"
// filter stay hidden. To use them, list the plot numbers here, e.g. new Set(['95', '96']).
export const PLOTS_ON_12M_ROAD = new Set([]);
export const HAS_ROAD_WIDTHS = PLOTS_ON_12M_ROAD.size > 0;

// Fixed booking/token tiers → days the plot is held. Must stay in sync with
// lotusvenconadmin's BookingService.kTokenTiers.
export const BOOKING_AMOUNT_TIERS = [
  [5000, 7],
  [11000, 11],
  [21000, 15],
  [50000, 30],
];

export const PAYMENT_MODES = ['Monthly', 'Seasonal'];
export const EMI_MONTH_OPTIONS = [6,9,12];
export const DOWN_PAYMENT_OPTIONS = [
  // ['10%', 'Down Payment  10%'],
  ['20%', '20% -Down Payment'],
  ['25%', '25% -Down Payment  '],
  ['30%', '30% -Down Payment'],
  ['50%', '50% -Down Payment'],
];

export const COLLECTIONS = {
  users: 'dera_user',
  maps: 'maps',
  quotations: 'quotations_dera',
  siteVisits: 'site_visits_dera',
};

export const SESSION_KEY = 'wr_session_user';
