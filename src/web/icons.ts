import {
  mdiAccountCheck,
  mdiAccountClock,
  mdiAccountMultiple,
  mdiAccountQuestion,
  mdiAccountRemove,
  mdiAlertCircle,
  mdiArrowLeft,
  mdiCheck,
  mdiClose,
  mdiDialpad,
  mdiGate,
  mdiGateOpen,
  mdiGithub,
  mdiGoogleMaps,
  mdiHammerWrench,
  mdiHistory,
  mdiHomeMapMarker,
  mdiHomeVariant,
  mdiInformationOutline,
  mdiKeyVariant,
  mdiLogin,
  mdiLogout,
  mdiMapMarker,
  mdiMenu,
  mdiNoteText,
  mdiParking,
  mdiShareVariant,
  mdiShieldAccount,
  mdiStairs,
  mdiTag,
  mdiTranslate,
  mdiViewDashboard,
  mdiWaze,
  mdiWeatherNight,
  mdiWeatherSunny,
  mdiWeb,
} from '@mdi/js';

// Icons are Material Design Icons (Pictogrammers, Apache-2.0) taken as path data from `@mdi/js`
// and rendered as inline SVG: no icon font to download, no CDN request, nothing to wait for
// before the page paints, and the glyphs inherit `currentColor` like the rest of the UI.
// MDI dropped the brand logos, so the Telegram mark is the path the views used to inline.
const telegram =
  'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z';

// Keys name the icon in the views; each one maps to its `mdi*` path, so a missing icon is a
// compile error on this side and an explicit throw on the EJS side.
const icons = {
  accountCheck: mdiAccountCheck,
  accountClock: mdiAccountClock,
  accountMultiple: mdiAccountMultiple,
  accountQuestion: mdiAccountQuestion,
  accountRemove: mdiAccountRemove,
  alertCircle: mdiAlertCircle,
  arrowLeft: mdiArrowLeft,
  check: mdiCheck,
  close: mdiClose,
  dialpad: mdiDialpad,
  gate: mdiGate,
  gateOpen: mdiGateOpen,
  github: mdiGithub,
  googleMaps: mdiGoogleMaps,
  hammerWrench: mdiHammerWrench,
  history: mdiHistory,
  homeMapMarker: mdiHomeMapMarker,
  homeVariant: mdiHomeVariant,
  information: mdiInformationOutline,
  keyVariant: mdiKeyVariant,
  login: mdiLogin,
  logout: mdiLogout,
  mapMarker: mdiMapMarker,
  menu: mdiMenu,
  noteText: mdiNoteText,
  parking: mdiParking,
  shareVariant: mdiShareVariant,
  shieldAccount: mdiShieldAccount,
  stairs: mdiStairs,
  tag: mdiTag,
  telegram,
  translate: mdiTranslate,
  viewDashboard: mdiViewDashboard,
  waze: mdiWaze,
  weatherNight: mdiWeatherNight,
  weatherSunny: mdiWeatherSunny,
  web: mdiWeb,
} as const;

export type IconName = keyof typeof icons;

// Views pass names as plain strings (EJS is not type-checked), so an unknown name would render an
// empty path and look like a styling bug. Fail loudly instead: the screenshot run renders every
// page, so a typo cannot reach main.
export const renderIcon = (name: IconName, iconClass?: string): string => {
  const path: string | undefined = icons[name];

  if (!path) {
    throw new Error(`Unknown icon: ${name}`);
  }

  return `<svg class="icon${iconClass ? ` ${iconClass}` : ''}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${path}"/></svg>`;
};
