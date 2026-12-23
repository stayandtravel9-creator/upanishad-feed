import * as A from 'astronomy-engine';

// The birth chart, calculated on the phone. No AI and no network: the planets' places come
// from the astronomy-engine library, and the rest is the standard arithmetic of jyotish:
//   - sidereal zodiac, Lahiri ayanamsa (the Indian government's standard)
//   - whole-sign houses counted from the lagna (or from the Moon when the birth time is unknown)
//   - mean lunar node for Rahu; Ketu opposite
//   - Vimshottari dasha from the Moon's nakshatra
// scripts/check_chart.py compares these numbers with the Swiss Ephemeris.

export type Graha = 'sun' | 'moon' | 'mars' | 'mercury' | 'jupiter' | 'venus' | 'saturn' | 'rahu' | 'ketu';
export const GRAHAS: Graha[] = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn', 'rahu', 'ketu'];

export type Birth = {
  year: number;
  month: number; // 1-12
  day: number;
  hour: number; // 0-23, local time at the birth place
  minute: number;
  timeKnown: boolean;
  place: string;
  lat: number; // north positive
  lon: number; // east positive
  utcOffset: number; // hours ahead of UTC at birth, e.g. 5.5 for India
};

export type Placement = { graha: Graha; lon: number; sign: number; house: number; degree: number; nakshatra: number; retro: boolean };
export type Dasha = { lord: Graha; start: number; end: number }; // times in ms
export type Chart = {
  birth: Birth;
  houseFrom: 'lagna' | 'moon'; // what the houses are counted from
  lagnaSign: number; // 0 = Aries ... 11 = Pisces (the Moon's sign when the time is unknown)
  lagnaDegree: number | null;
  moonSign: number;
  nakshatra: number; // 0 = Ashwini ... 26 = Revati
  pada: number; // 1-4
  placements: Record<Graha, Placement>;
  houseLords: Graha[]; // houseLords[0] = lord of the 1st house
  dashas: Dasha[]; // the mahadashas of a 120-year cycle from birth
};

const norm = (d: number) => ((d % 360) + 360) % 360;
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

export const SIGN_LORD: Graha[] = ['mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'saturn', 'jupiter'];
const DASHA_ORDER: Graha[] = ['ketu', 'venus', 'sun', 'moon', 'mars', 'rahu', 'jupiter', 'saturn', 'mercury'];
export const DASHA_YEARS: Record<Graha, number> = { ketu: 7, venus: 20, sun: 6, moon: 10, mars: 7, rahu: 18, jupiter: 16, saturn: 19, mercury: 17 };
const YEAR_MS = 365.25 * 86400000;
const NAK = 360 / 27;

// Lahiri ayanamsa in degrees; t = Julian centuries from J2000. (Fitted to the Swiss Ephemeris
// for 1900-2100; the difference stays under a hundredth of a degree.)
export function ayanamsa(t: number): number {
  return AYAN[0] + AYAN[1] * t + AYAN[2] * t * t;
}
const AYAN = [23.857092, 1.396888, 0.000307];

const BODY: Partial<Record<Graha, A.Body>> = { mars: A.Body.Mars, mercury: A.Body.Mercury, jupiter: A.Body.Jupiter, venus: A.Body.Venus, saturn: A.Body.Saturn };

// Tropical longitude (true equinox of date) of each graha at a moment.
function tropical(time: A.AstroTime, t: number): Record<Graha, number> {
  const rahu = norm(125.04452 - 1934.136261 * t + 0.0020708 * t * t + (t * t * t) / 450000);
  const out = { sun: A.SunPosition(time).elon, moon: A.EclipticGeoMoon(time).lon, rahu, ketu: norm(rahu + 180) } as Record<Graha, number>;
  (Object.keys(BODY) as Graha[]).forEach((g) => {
    out[g] = A.Ecliptic(A.GeoVector(BODY[g] as A.Body, time, true)).elon;
  });
  return out;
}

export function birthMoment(b: Birth): Date {
  const hour = b.timeKnown ? b.hour : 12;
  const minute = b.timeKnown ? b.minute : 0;
  return new Date(Date.UTC(b.year, b.month - 1, b.day, hour, minute) - b.utcOffset * 3600000);
}

export function makeChart(b: Birth): Chart {
  const date = birthMoment(b);
  const time = A.MakeTime(date);
  const t = time.tt / 36525;
  const ayan = ayanamsa(t);
  const trop = tropical(time, t);
  const later = A.MakeTime(new Date(date.getTime() + 3600000));
  const tropLater = tropical(later, later.tt / 36525);

  // The lagna: the point of the zodiac rising in the east at the birth place.
  const theta = rad(norm(A.SiderealTime(time) * 15 + b.lon));
  const eps = rad(23.4392911 - 0.0130042 * t);
  const asc = norm(deg(Math.atan2(Math.cos(theta), -(Math.sin(theta) * Math.cos(eps) + Math.tan(rad(b.lat)) * Math.sin(eps)))));
  const lagnaLon = norm(asc - ayan);

  const moonLon = norm(trop.moon - ayan);
  const moonSign = Math.floor(moonLon / 30);
  const lagnaSign = b.timeKnown ? Math.floor(lagnaLon / 30) : moonSign;

  const placements = {} as Record<Graha, Placement>;
  GRAHAS.forEach((g) => {
    const lon = norm(trop[g] - ayan);
    const sign = Math.floor(lon / 30);
    const moved = ((tropLater[g] - trop[g] + 540) % 360) - 180;
    placements[g] = { graha: g, lon, sign, house: ((sign - lagnaSign + 12) % 12) + 1, degree: lon % 30, nakshatra: Math.floor(lon / NAK), retro: g !== 'sun' && g !== 'moon' && moved < 0 };
  });

  // Vimshottari: the Moon's nakshatra names the first lord; how far the Moon has gone
  // through that nakshatra says how much of the first period was already over at birth.
  const nakshatra = Math.floor(moonLon / NAK);
  const gone = (moonLon % NAK) / NAK;
  const first = nakshatra % 9;
  const dashas: Dasha[] = [];
  let start = date.getTime() - gone * DASHA_YEARS[DASHA_ORDER[first]] * YEAR_MS;
  for (let i = 0; i < 9; i++) {
    const lord = DASHA_ORDER[(first + i) % 9];
    const end = start + DASHA_YEARS[lord] * YEAR_MS;
    dashas.push({ lord, start, end });
    start = end;
  }

  return {
    birth: b,
    houseFrom: b.timeKnown ? 'lagna' : 'moon',
    lagnaSign,
    lagnaDegree: b.timeKnown ? lagnaLon % 30 : null,
    moonSign,
    nakshatra,
    pada: Math.floor(((moonLon % NAK) / NAK) * 4) + 1,
    placements,
    houseLords: Array.from({ length: 12 }, (_, i) => SIGN_LORD[(lagnaSign + i) % 12]),
    dashas,
  };
}

// The mahadasha and the antardasha (sub-period) running at a moment.
export function runningDasha(chart: Chart, at: number): { maha: Dasha; antar: Dasha } | null {
  const maha = chart.dashas.find((d) => at >= d.start && at < d.end);
  if (!maha) return null;
  const from = DASHA_ORDER.indexOf(maha.lord);
  let start = maha.start;
  for (let i = 0; i < 9; i++) {
    const lord = DASHA_ORDER[(from + i) % 9];
    const end = start + ((DASHA_YEARS[maha.lord] * DASHA_YEARS[lord]) / 120) * YEAR_MS;
    if (at < end) return { maha, antar: { lord, start, end } };
    start = end;
  }
  return { maha, antar: maha };
}
