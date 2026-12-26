// ==========================================================================
// Houtly Production Frontend (Supabase Auth + Authenticated Server API)
// Cleaned, modularized, and formatted for maintainability
// ==========================================================================

'use strict';

/* --------------------------------------------------------------------------
   1. Constants & Icons
   -------------------------------------------------------------------------- */
const ICON_PATHS = {
  bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.6l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.7a1.5 1.5 0 0 0 1.5-1.2L20.8 8H6.1"/>',
  cleaningBottle: '<path d="M10 3h4v3h-4zM9 6h6l1 3v12H8V9l1-3Z"/><path d="M14 3h3l2 2M11 12h2m-2 3h2"/>',
  mousePad: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M5 8h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  minus: '<path d="M5 12h14"/>',
  barcode: '<path d="M4 5v14M8 5v14M11 5v14M15 5v14M18 5v14M21 5v14"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14"/><path d="M12 17h.01"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  chev: '<path d="m7 10 5 5 5-5"/>',
  x: '<path d="m18 6-12 12M6 6l12 12"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  bookmark: '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9.7 9.7 0 0 1-4-.8L3 21l1.8-4.5A8.2 8.2 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1"/>',
  arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  car: '<path d="m5 17-1 2v2h2v-2h12v2h2v-2l-1-2"/><path d="m4 17 1.5-6h13L20 17M7 11l1.5-4h7L17 11M7 17h.01M17 17h.01"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1Z"/>',
  shirt: '<path d="m16 4 5 3-3 4-2-1v10H8V10l-2 1-3-4 5-3 2 2h4z"/>',
  sofa: '<path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M3 12a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v5H3zM5 17v3m14-3v3"/>',
  user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/>',
  camera: '<path d="M14 5 12.5 3h-5L6 5H3v14h18V5z"/><circle cx="12" cy="12" r="3.5"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.4"/>',
  store: '<path d="M3 10h18l-1 11H4L3 10Z"/><path d="m3 10 2-7h14l2 7M8 10v3m8-3v3"/>',
  wallet: '<path d="M4 6h15a2 2 0 0 1 2 2v11H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14"/><path d="M21 11h-5a2 2 0 0 0 0 4h5"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m4 4v7m6-7v7"/>',
  edit: '<path d="m16 4 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z"/>',
  checkcircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  xcircle: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  logout: '<path d="M10 17l5-5-5-5m5 5H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2Z"/>',
  call: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  userplus: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M19 8v6M16 11h6"/>',
  usercheck: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 11l2 2 4-4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  refresh: '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
  package: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"/>',
  mouse: '<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 2v6m-6 0h12"/>',
  mouseWired: '<rect x="6" y="2" width="12" height="17" rx="6"/><path d="M12 2v6m-6 0h12M12 19v2m0 0 3 2"/>',
  mouseWireless: '<rect x="6" y="2" width="12" height="17" rx="6"/><path d="M12 2v6m-6 0h12M4 4a11 11 0 0 0 0 13m16-13a11 11 0 0 1 0 13"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M9 9h.01M12 9h.01M15 9h.01M18 9h.01M6 12h.01M9 12h.01M12 12h.01M15 12h.01M18 12h.01M8 15h8"/>',
  headphones: '<path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="2" y="13" width="5" height="8" rx="2"/><rect x="17" y="13" width="5" height="8" rx="2"/>',
  usb: '<path d="M12 2v15m0-15 3 3m-3-3-3 3m3 12 4 3m-4-3-4 3"/><circle cx="12" cy="19" r="1.5"/>',
  charger: '<path d="M8 2v5m8-5v5M6 7h12v5a6 6 0 0 1-12 0V7Zm6 11v4"/>',
  speaker: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="9" r="2"/><circle cx="12" cy="16" r="3"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  giftbag: '<path d="M4 8h16l-1 13H5L4 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  truck: '<path d="M3 6h11v12H3zM14 10h4l3 3v5h-7z"/><circle cx="7.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  play: '<path d="m8 5 11 7-11 7z"/>',
  volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
  volumeOff: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/>',
  sliders: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
  maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/>',
  clipboard: '<path d="M9 4h6a2 2 0 0 1 2 2v1h3v14H4V7h3V6a2 2 0 0 1 2-2Z"/><path d="M9 4v3h6V4M8 12h8M8 16h8"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z"/>',
  archive: '<rect x="3" y="4" width="18" height="4" rx="1.5"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2"/>',
  arrowUpRight: '<path d="M7 17 17 7M7 7h10v10"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronUp: '<path d="m18 15-6-6-6 6"/>',
  wrench: '<path d="m14.7 6.3 3 3M4 20l6.5-6.5m-1.2-1.2 4.8-4.8a4 4 0 0 0 5.3-5.3l-2.2 2.2-2.8-.7-.7-2.8L16 0.7a4 4 0 0 0-5.3 5.3L5.9 10.8a2.8 2.8 0 0 0 0 4L9.2 18a2.8 2.8 0 0 0 4 0l1.1-1.1"/>',
  flag: '<path d="M4 21V5"/><path d="M4 5c5-4 8 4 16 0v10c-8 4-11-4-16 0"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4m0 4h.01"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'external-link': '<path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
  pencil: '<path d="m16 4 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z"/>',
  'refresh-cw': '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  'shield-check': '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  flag: '<path d="M4 22V4m0 0h12l-2 4 2 4H4"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  'user-check': '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
  images: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21M7 3v-1h14v14h-1"/>',
  'trash-2': '<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m4 4v7m6-7v7"/>',
  laptop: '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20l-1.5-4h-17Z"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
  backpack: '<path d="M6 9a6 6 0 0 1 12 0v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1Z"/><path d="M9 4.5V3h6v1.5M9 14h6v4H9z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  tablet: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
  gamepad: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3m-1.5-1.5h3M15 12h.01M18 13h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  printer: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>',
  motorbike: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 10h5l4.5 6.5M14 10l-1.5-4H15M9 10l3 6.5h3"/>',
  tuktuk: '<path d="M3 16V9a3 3 0 0 1 3-3h7l3 5h4v5"/><path d="M3 9h10v7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
  bike: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 9h6l3.5 7.5M12 16.5 9 9m6 0-1.5-3H11"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01M10 21v-3h4v3"/>',
  land: '<path d="M3 20h18"/><path d="M8 20v-5M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 20v-3M17 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>',
  door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18M14 12h.01"/>',
  handshake: '<path d="m11 17 2 2a1.5 1.5 0 0 0 2-2l-2-2m2 2 1 1a1.5 1.5 0 0 0 2-2l-4-4-1.5 1.5a2 2 0 0 1-3-3L12 9l2-1 3 1 4 4M3 13l4-4 3-1"/><path d="m7 15 2 2a1.5 1.5 0 0 0 2-2"/>',
  dress: '<path d="M9 3h6l-1 5 5 13H5l5-13Z"/><path d="M10 8h4"/>',
  baby: '<circle cx="12" cy="8" r="4"/><path d="M6 21v-1a6 6 0 0 1 12 0v1M10.5 8h.01M13.5 8h.01"/>',
  shoe: '<path d="M3 17V8l4 1 2 3 7 2a4 4 0 0 1 4 3v1Z"/><path d="M3 20h18"/>',
  handbag: '<path d="M5 9h14l-1 12H6Z"/><path d="M9 9a3 3 0 0 1 6 0"/>',
  watch: '<circle cx="12" cy="12" r="5"/><path d="M12 10v2l1.5 1M9 7.5 9.5 3h5l.5 4.5M9 16.5l.5 4.5h5l.5-4.5"/>',
  bed: '<path d="M3 20v-9h18v9M3 16h18M7 11V8h4v3"/>',
  utensils: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2 1-3 4-3 7h3"/>',
  chair: '<path d="M7 3h10v9H7zM5 12h14M7 12v9m10-9v9M7 17h10"/>',
  frame: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="m3 17 5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  basket: '<path d="M3 10h18l-2 10H5Z"/><path d="m8 10 4-6 4 6M9 14v3m6-3v3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  searchHome: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'
};

const CATEGORIES = {
  computer_accessories: 'Accessories'
};

const DEFAULT_MAINTENANCE_MSG = 'ប្រព័ន្ធកំពុងធ្វើការអភិវឌ្ឍន៍ និងបន្ថែមមុខងារថ្មីៗ សូមអធ្យាស្រ័យចំពោះការរំខាន!';
const PRODUCT_DESC_SEPARATOR = '\n<!--HOUTLY:MORE-->\n';
// The marker splits the short caption from the full description. Edits and trimming can leave it with
// different spacing or repeated, so read it loosely and never show it to people.
const PRODUCT_DESC_MARKER_PATTERN = /\s*<!--\s*(?:HOUTLY:)?MORE\s*-->\s*/g;
function stripProductDescMarkers(text) { return String(text || '').replace(PRODUCT_DESC_MARKER_PATTERN, '\n').trim(); }
function composeProductDescription(short, full) {
  const head = stripProductDescMarkers(short), body = stripProductDescMarkers(full);
  return head ? head + PRODUCT_DESC_SEPARATOR + body : body;
}
const MARKETPLACE_UI_MESSAGES = Object.freeze({
  "រកមិនឃើញប្រភេទឬផ្នែករងនេះទេ។ សូមពិនិត្យតំណភ្ជាប់ ឬត្រឡប់ទៅទំព័រដើម។": { en: "This category was not found. Check the link or go back to Home.", 'zh-CN': "找不到该分类。请检查链接或返回首页。" },
  "សូមសរសេរឈ្មោះអ្នកទទួល។": { en: "Please enter the receiver’s name.", 'zh-CN': "请填写收货人姓名。" },
  "សូមសរសេរលេខទូរស័ព្ទឱ្យត្រឹមត្រូវ។": { en: "Please enter a valid phone number.", 'zh-CN': "请填写正确的电话号码。" },
  "សូមសរសេរអាសយដ្ឋានដឹកជញ្ជូនឱ្យច្បាស់។": { en: "Please enter a clear delivery address.", 'zh-CN': "请填写详细的收货地址。" },
  "ទំនិញនេះមានជម្រើស។ សូមបើកទំព័រទំនិញ ហើយជ្រើសរើសជម្រើសជាមុន។": { en: "This product has options. Open its page and choose one first.", 'zh-CN': "该商品有多个规格，请打开商品页面先选择。" },
  "ទំនិញខ្លះអស់ស្តុក ឬនៅសល់មិនគ្រប់។ សូមពិនិត្យកន្ត្រកម្ដងទៀត។": { en: "Some items are out of stock or not enough are left. Please check your cart.", 'zh-CN': "部分商品缺货或库存不足，请检查购物车。" },
  "ទំនិញខ្លះលែងមានលក់ហើយ។ សូមដកវាចេញពីកន្ត្រក។": { en: "Some items are no longer sold. Please remove them from your cart.", 'zh-CN': "部分商品已下架，请从购物车中移除。" },
  "មិនអាចបញ្ជាទិញបានទេ។ សូមព្យាយាមម្ដងទៀត។": { en: "The order could not be placed. Please try again.", 'zh-CN': "无法下单，请重试。" },
  "បង្ហោះរូបញឹកញាប់ពេក។ សូមរង់ចាំបន្តិច។": { en: "Too many uploads. Please wait a moment.", 'zh-CN': "上传过于频繁，请稍候。" },
  "ទំនិញបានរក្សាទុកហើយ ប៉ុន្តែប្រភេទ និងព័ត៌មានលម្អិតមិនទាន់ចូល។ សូមចុច «រក្សាទុក» ម្តងទៀត។": { en: "The product is saved, but its category and details are not. Press Save again.", 'zh-CN': "商品已保存，但分类和详细信息未保存。请再次点击“保存”。" },
  "ព័ត៌មានទំនិញបានរក្សាទុកហើយ ប៉ុន្តែរូបភាពមិនទាន់ចូលគ្រប់។ សូមចុច «រក្សាទុក» ម្ដងទៀត។": { en: "The details are saved, but not all photos are in. Press Save again.", 'zh-CN': "商品信息已保存，但图片尚未全部上传。请再次点击保存。" },
  "មិនទាន់ផ្ទៀងផ្ទាត់ថាមិនមែនជា Bot ទេ។ សូមសាកម្ដងទៀត។": { en: "The robot check did not pass. Please try again.", 'zh-CN': "人机验证未通过，请重试。" },
  "បញ្ជាទិញញឹកញាប់ពេក។ សូមរង់ចាំ ឬទាក់ទងហាងតាមលេខ 010 33 33 38។": { en: "Too many orders. Please wait, or call the shop on 010 33 33 38.", 'zh-CN': "下单过于频繁。请稍候，或致电店铺 010 33 33 38。" },
  "ផ្ញើសារញឹកញាប់ពេក។ សូមរង់ចាំមួយនាទី។": { en: "Too many messages. Please wait a minute.", 'zh-CN': "消息发送过于频繁，请等待一分钟。" },
  "វាយលេខកូដខុសច្រើនពេក។ សូមព្យាយាមម្ដងទៀតក្រោយ ២៤ ម៉ោង។": { en: "Too many wrong codes. Please try again after 24 hours.", 'zh-CN': "验证码错误次数过多，请在 24 小时后重试。" },
  "តាមដាន ហ៊ួត លី": { en: "Follow Hout Ly", 'zh-CN': "关注发利" },
  "សេវាកម្មអតិថិជន": { en: "Customer service", 'zh-CN': "客户服务" },
  "បញ្ជាទិញរបស់ខ្ញុំ": { en: "My orders", 'zh-CN': "我的订单" },
  "គណនីរបស់ខ្ញុំ": { en: "My account", 'zh-CN': "我的账户" },
  "មករកហាង": { en: "Visit the shop", 'zh-CN': "到店购买" },
  "យើងទទួលយក៖": { en: "We accept:", 'zh-CN': "支持付款：" },
  "ផ្លូវកម្ពុជាក្រោម (St.128) ផ្ទះលេខ 431Eo": { en: "No. 431Eo, Kampuchea Krom Blvd (St. 128)", 'zh-CN': "甘布亚克隆大道（128 街）431Eo 号" },
  "ជាប់ BRED BANK ភ្នំពេញ": { en: "Next to BRED Bank, Phnom Penh", 'zh-CN': "金边，BRED 银行旁" },
  "ធនាគារដែលទទួលយក": { en: "Accepted payments", 'zh-CN': "支持的付款方式" },
  "ទំហំរូប៖ 240 × 150 px": { en: "Picture size: 240 \u00d7 150 px", 'zh-CN': "图片尺寸：240 × 150 px" },
  "រូបផ្តេក PNG, JPG ឬ WEBP · ដាក់បានដល់ 6": { en: "Wide picture, PNG, JPG or WEBP \u00b7 up to 6", 'zh-CN': "横向图片，PNG、JPG 或 WEBP · 最多 6 张" },
  "{n} / 6 រូប": { en: "{n} / 6 pictures", 'zh-CN': "{n} / 6 张图片" },
  "បង្ហាញខាងក្រោមគេហទំព័រ។ ដាក់តែអ្វីដែលហាងទទួល។": { en: "Shown at the bottom of the site. Add only what the shop accepts.", 'zh-CN': "显示在网站底部。只添加本店支持的付款方式。" },
  "ទិញគ្រឿងបន្លាស់សម្រាប់ទូរស័ព្ទ និងកុំព្យូទ័រ": { en: "Shop accessories for phones and computers", 'zh-CN': "选购手机和电脑配件" },
  "ត្រូវនឹងម៉ូដែល": { en: "Fits model", 'zh-CN': "适用型号" },
  "មើលម៉ាកទាំងអស់": { en: "All brands", 'zh-CN': "查看所有品牌" },
  "$ ពី": { en: "$ from", 'zh-CN': "$ 最低" },
  "$ ដល់": { en: "$ to", 'zh-CN': "$ 最高" },
  "តម្លៃពី": { en: "Price from", 'zh-CN': "最低价" },
  "តម្លៃដល់": { en: "Price to", 'zh-CN': "最高价" },
  "រក": { en: "Go", 'zh-CN': "筛选" },
  "ការបញ្ចុះតម្លៃ": { en: "Discount", 'zh-CN': "折扣" },
  "ផ្ទៃងងឹត": { en: "Dark mode", 'zh-CN': "深色模式" },
  "ផ្ទៃភ្លឺ": { en: "Light mode", 'zh-CN': "浅色模式" },
  "គ្រឿងកុំព្យូទ័រ": { en: "Accessories", 'zh-CN': "电脑配件" },
  "សូមបញ្ជាក់មូលហេតុដែលអ្នកចង់រាយការណ៍ ដើម្បីឱ្យអ្នកលក់អាចពិនិត្យបានត្រឹមត្រូវ។": { en: "Explain why you are reporting this so the seller can review it properly.", 'zh-CN': "请说明举报原因，以便卖家准确审核。" },
  "បានផ្ញើរបាយការណ៍ទៅអ្នកលក់រួចរាល់។": { en: "Report sent to the seller.", 'zh-CN': "举报已发送给卖家。" },
  "ប្រព័ន្ធ Login មិនទាន់ភ្ជាប់ Supabase ទេ។ សូមទាក់ទងអ្នកលក់។": { en: "Sign-in is not available yet. Please contact the seller.", 'zh-CN': "登录功能暂不可用，请联系卖家。" },
  // Storefront cards, categories and filters (2026-12-22)
  "មានបញ្ចុះតម្លៃ": { en: "On sale", 'zh-CN': "有折扣" },
  "ទំនិញទាំងអស់": { en: "All products", 'zh-CN': "全部商品" },
  "មករកយើង": { en: "Find us", 'zh-CN': "联系我们" },
  "ផែនទី": { en: "Map", 'zh-CN': "地图" },
  "រូបនឹងមកដល់": { en: "Photo coming soon", 'zh-CN': "图片即将上传" },
  "ត្រូវនឹងម៉ូដែល / ទំហំ": { en: "Fits model / size", 'zh-CN': "适用型号 / 尺寸" },
  "មើលស្កុត": { en: "See skins", 'zh-CN': "查看贴膜" },
  "← ទំនិញទាំងអស់": { en: "← All products", 'zh-CN': "← 全部商品" },
  "ប្រភេទផលិតផល": { en: "Product categories", 'zh-CN': "商品分类" },
  "បិតស្គ្រីន និងអ៊ុតស្កុតកុំព្យូទ័រ គ្រប់ប្រភេទ": { en: "Screen protectors and computer skins of every kind", 'zh-CN': "各类屏幕保护膜与电脑贴膜" },
  "ចូលគណនីមិនបានសម្រេចទេ។ សូមសាកល្បងម្ដងទៀត។": { km: "ចូលគណនីមិនបានសម្រេចទេ។ សូមសាកល្បងម្ដងទៀត។", 'zh-CN': "登录未完成，请重试。", en: "Sign-in was not completed. Please try again." },
  // Account page (Note.md 13.21)
  "ម៉ឺនុយគណនី": { km: "ម៉ឺនុយគណនី", 'zh-CN': "账户菜单", en: "Account menu" },
  "ផុសស្កុត": { km: "ផុសស្កុត", 'zh-CN': "发布贴皮", en: "Post a skin" },
  "ផុសផលិតផល": { km: "ផុសផលិតផល", 'zh-CN': "发布商品", en: "Post a product" },
  "ដឹកទៅ": { km: "ដឹកទៅ", 'zh-CN': "送货地址", en: "Deliver to" },
  "បានបញ្ជាទិញ": { km: "បានបញ្ជាទិញ", 'zh-CN': "已下单", en: "Ordered" },
  "សួរអ្នកលក់": { en: "Ask the seller", 'zh-CN': "咨询卖家" },
  "មើលទំនិញ": { km: "មើលទំនិញ", 'zh-CN': "浏览商品", en: "Browse products" },
  "មិនទាន់មានការបញ្ជាទិញ": { km: "មិនទាន់មានការបញ្ជាទិញ", 'zh-CN': "还没有订单", en: "No orders yet" },
  "ពេលអ្នកបញ្ជាទិញ ជំហានដឹកជញ្ជូននឹងបង្ហាញនៅទីនេះ។": { km: "ពេលអ្នកបញ្ជាទិញ ជំហានដឹកជញ្ជូននឹងបង្ហាញនៅទីនេះ។", 'zh-CN': "下单后，配送进度会显示在这里。", en: "When you order, the delivery steps appear here." },
  "មិនអាចផ្ទុកការបញ្ជាទិញបានទេ": { km: "មិនអាចផ្ទុកការបញ្ជាទិញបានទេ", 'zh-CN': "无法加载订单", en: "Orders could not be loaded" },
  "សូមពិនិត្យអ៊ីនធឺណិត រួចបើកទំព័រនេះម្ដងទៀត។": { km: "សូមពិនិត្យអ៊ីនធឺណិត រួចបើកទំព័រនេះម្ដងទៀត។", 'zh-CN': "请检查网络，然后重新打开此页面。", en: "Check your connection, then open this page again." },
  "មិនទាន់មានអាសយដ្ឋាន": { km: "មិនទាន់មានអាសយដ្ឋាន", 'zh-CN': "还没有地址", en: "No address yet" },
  "បន្ថែម ដើម្បីបញ្ជាទិញលឿន": { km: "បន្ថែម ដើម្បីបញ្ជាទិញលឿន", 'zh-CN': "添加后下单更快", en: "Add one to order faster" },
  "មិនមានការបញ្ជាទិញក្នុងស្ថានភាពនេះទេ": { km: "មិនមានការបញ្ជាទិញក្នុងស្ថានភាពនេះទេ", 'zh-CN': "此状态下没有订单", en: "No orders with this status" },
  "មិនទាន់រក្សាទុកទំនិញ": { km: "មិនទាន់រក្សាទុកទំនិញ", 'zh-CN': "还没有收藏商品", en: "Nothing saved yet" },
  "ចុចបេះដូងលើទំនិញ ដើម្បីទុកមើលពេលក្រោយ។": { km: "ចុចបេះដូងលើទំនិញ ដើម្បីទុកមើលពេលក្រោយ។", 'zh-CN': "点击商品上的爱心，稍后查看。", en: "Tap the heart on a product to keep it here." },
  "ទំនិញដែលបានទទួលរួច នឹងបង្ហាញនៅទីនេះ។": { km: "ទំនិញដែលបានទទួលរួច នឹងបង្ហាញនៅទីនេះ។", 'zh-CN': "已收到的商品会显示在这里。", en: "Items you have received appear here." },
  // Signboard storefront (houtly-signboard.js)
  "សូមបញ្ចូលអក្សរ Watermark។": { en: "Please enter the watermark text.", 'zh-CN': "请输入水印文字。" },
  "ទំហំអក្សរត្រូវនៅចន្លោះ 8 ដល់ 96។": { en: "Font size must be between 8 and 96.", 'zh-CN': "文字大小必须在 8 到 96 之间。" },
  "Watermark មិនទាន់រក្សាទុក": { en: "Watermark not saved", 'zh-CN': "水印尚未保存" },
  "ការកែ Watermark នឹងបាត់ បើចាកចេញឥឡូវ។ ចាកចេញដោយមិនរក្សាទុក?": { en: "Your watermark changes will be lost if you leave now. Leave without saving?", 'zh-CN': "现在离开将丢失水印修改。不保存直接离开？" },
  "ចាកចេញដោយមិនរក្សាទុក": { en: "Leave without saving", 'zh-CN': "不保存离开" },
  "បានរក្សាទុក Watermark ជោគជ័យ។": { en: "Watermark saved.", 'zh-CN': "水印已保存。" },
  "មិនអាចរក្សាទុក Watermark បានទេ។": { en: "Could not save the watermark.", 'zh-CN': "无法保存水印。" },
  "មិនអាចផ្ទុកការកំណត់ Watermark បានទេ។": { en: "Could not load the watermark settings.", 'zh-CN': "无法加载水印设置。" },
  "ចំនួន:": { km: "ចំនួន:", 'zh-CN': "数量：", en: "Quantity:" },
  "ការទិញ": { km: "ការទិញ", 'zh-CN': "购物", en: "shopping" },
  "ដឹកជញ្ជូនលឿន": { km: "ដឹកជញ្ជូនលឿន", 'zh-CN': "快速配送", en: "Fast delivery" },
  "ទូទាំងប្រទេស": { km: "ទូទាំងប្រទេស", 'zh-CN': "全国", en: "Nationwide" },
  "ជំនួយអតិថិជន": { km: "ជំនួយអតិថិជន", 'zh-CN': "客户支持", en: "Customer support" },
  "ព័ត៌មានទំនិញ": { km: "ព័ត៌មានទំនិញ", 'zh-CN': "商品信息", en: "Product info" },
  "គ្រឿងបន្លាស់កុំព្យូទ័រ": { km: "គ្រឿងបន្លាស់កុំព្យូទ័រ", 'zh-CN': "电脑配件", en: "Computer accessories" },
  "គុណភាពល្អ • តម្លៃសមរម្យ": { km: "គុណភាពល្អ • តម្លៃសមរម្យ", 'zh-CN': "品质好 • 价格实惠", en: "Good quality • Fair price" },
  "ភ្លឺ": { km: "ភ្លឺ", 'zh-CN': "浅色", en: "Light" },
  "ប្ដូរទៅភ្លឺ": { km: "ប្ដូរទៅភ្លឺ", 'zh-CN': "切换到浅色主题", en: "Switch to light theme" },
  "ដាក់កន្ត្រក": { km: "ដាក់កន្ត្រក", 'zh-CN': "加入购物车", en: "Add to cart" },
  "ស្វែងរកឈ្មោះ ឬកូដទំនិញ...": { km: "ស្វែងរកឈ្មោះ ឬកូដទំនិញ...", 'zh-CN': "搜索名称或商品编号...", en: "Search name or product code..." },
  "លក់អស់": { km: "លក់អស់", 'zh-CN': "已售完", en: "Sold out" },
  "ដាក់លក់វិញ": { km: "ដាក់លក់វិញ", 'zh-CN': "重新上架", en: "Put back on sale" },
  "មិនអាចផ្ទុកទំនិញបានទេ។": { km: "មិនអាចផ្ទុកទំនិញបានទេ។", 'zh-CN': "无法加载商品。", en: "Could not load products." },
  "រកមិនឃើញទំនិញទេ។": { km: "រកមិនឃើញទំនិញទេ។", 'zh-CN': "未找到商品。", en: "No products found." },
  "មិនទាន់មានទំនិញនៅទីនេះទេ។": { km: "មិនទាន់មានទំនិញនៅទីនេះទេ។", 'zh-CN': "这里还没有商品。", en: "No products here yet." },
  "ទំនិញនេះមិនកំពុងលក់ទេ។ សូមដាក់លក់វិញជាមុនសិន ទើបកែបាន។": { km: "ទំនិញនេះមិនកំពុងលក់ទេ។ សូមដាក់លក់វិញជាមុនសិន ទើបកែបាន។", 'zh-CN': "该商品未在售。请先重新上架再编辑。", en: "This product is not on sale. Put it back on sale first, then edit it." },
  "បានដាក់លក់វិញ។": { km: "បានដាក់លក់វិញ។", 'zh-CN': "已重新上架。", en: "Back on sale." },
  "មិនអាចធ្វើបានទេ។": { km: "មិនអាចធ្វើបានទេ។", 'zh-CN': "无法完成。", en: "Could not do that." },
  "ទំនិញដែលធ្លាប់មានការបញ្ជាទិញ នឹងត្រូវដកចេញពីហាង ជំនួសការលុប។": { km: "ទំនិញដែលធ្លាប់មានការបញ្ជាទិញ នឹងត្រូវដកចេញពីហាង ជំនួសការលុប។", 'zh-CN': "有过订单的商品将被下架，而不是删除。", en: "A product with orders is taken off the shop instead of deleted." },
  "គ្រប់គ្រងទំនិញ": { km: "គ្រប់គ្រងទំនិញ", 'zh-CN': "管理商品", en: "Manage product" },
  "ចំណងជើង": { km: "ចំណងជើង", 'zh-CN': "标题", en: "Title" },
  "អក្សរតូច": { km: "អក្សរតូច", 'zh-CN': "副标题", en: "Subtitle" },
  "ទំហំអក្សរ": { km: "ទំហំអក្សរ", 'zh-CN': "字号", en: "Text size" },
  "កម្ពស់ Slide": { km: "កម្ពស់ Slide", 'zh-CN': "轮播图高度", en: "Slide height" },
  "ទាប": { km: "ទាប", 'zh-CN': "矮", en: "Short" },
  "មធ្យម": { km: "មធ្យម", 'zh-CN': "中", en: "Medium" },
  "ខ្ពស់": { km: "ខ្ពស់", 'zh-CN': "高", en: "Tall" },
  "Title ផ្នែក": { km: "Title ផ្នែក", 'zh-CN': "栏目标题", en: "Section titles" },
  "ឈ្មោះប្រភេទ": { km: "ឈ្មោះប្រភេទ", 'zh-CN': "分类名称", en: "Category name" },
  "បង្ហាញ": { km: "បង្ហាញ", 'zh-CN': "显示", en: "Show" },
  "App និងផ្ទាំងបើក": { km: "App និងផ្ទាំងបើក", 'zh-CN': "App 与启动画面", en: "App and opening screen" },
  "Link ទំនាក់ទំនង": { km: "Link ទំនាក់ទំនង", 'zh-CN': "联系链接", en: "Contact links" },
  "Logo និងឈ្មោះហាង": { km: "Logo និងឈ្មោះហាង", 'zh-CN': "标志与店名", en: "Logo and shop name" },
  "Logo ហាង": { km: "Logo ហាង", 'zh-CN': "店铺标志", en: "Shop logo" },
  "{n} / 3 រូប": { km: "{n} / 3 រូប", 'zh-CN': "{n} / 3 张图", en: "{n} / 3 pictures" },
  "{n} link": { km: "{n} link", 'zh-CN': "{n} 个链接", en: "{n} links" },
  "{n} ទំនិញ": { km: "{n} ទំនិញ", 'zh-CN': "{n} 件商品", en: "{n} products" },
  "{n} ទំនិញ មិនទាន់ប្តូរឈ្មោះម៉ាកបានទេ។": { km: "{n} ទំនិញ មិនទាន់ប្តូរឈ្មោះម៉ាកបានទេ។", 'zh-CN': "{n} 件商品的品牌名尚未更改。", en: "{n} products still have the old brand name." },
  "{n} ប្រភេទរង": { km: "{n} ប្រភេទរង", 'zh-CN': "{n} 个子类", en: "{n} types" },
  "កែម៉ាក": { km: "កែម៉ាក", 'zh-CN': "编辑品牌", en: "Edit brand" },
  "កំពុងប្តូរទំនិញ…": { km: "កំពុងប្តូរទំនិញ…", 'zh-CN': "正在更新商品…", en: "Updating products…" },
  "គ្មានទំនិញប្រើម៉ាកនេះទេ។": { km: "គ្មានទំនិញប្រើម៉ាកនេះទេ។", 'zh-CN': "没有商品使用此品牌。", en: "No product uses this brand." },
  "គ្មានរូប ប្រើ Logo ហាង": { km: "គ្មានរូប ប្រើ Logo ហាង", 'zh-CN': "无图片时使用店铺标志", en: "No picture: the shop logo is used" },
  "ចាកចេញដោយមិនរក្សាទុកការកែនេះ?": { km: "ចាកចេញដោយមិនរក្សាទុកការកែនេះ?", 'zh-CN': "不保存更改就离开吗？", en: "Leave without saving these changes?" },
  "ឈ្មោះ": { km: "ឈ្មោះ", 'zh-CN': "名称", en: "Name" },
  "ឈ្មោះ App និងរូបពេលបើក": { km: "ឈ្មោះ App និងរូបពេលបើក", 'zh-CN': "App 名称和启动图片", en: "App name and opening picture" },
  "ឈ្មោះក្រោមរូប App": { km: "ឈ្មោះក្រោមរូប App", 'zh-CN': "App 图标下的名称", en: "Name under the app icon" },
  "ដក Logo ចេញ": { km: "ដក Logo ចេញ", 'zh-CN': "移除标志", en: "Remove logo" },
  "ដាក់ Logo": { km: "ដាក់ Logo", 'zh-CN': "添加标志", en: "Add logo" },
  "ដាក់ Watermark": { km: "ដាក់ Watermark", 'zh-CN': "添加水印", en: "Add watermark" },
  "ដាក់រូប": { km: "ដាក់រូប", 'zh-CN': "添加图片", en: "Add picture" },
  "ទីតាំង Watermark": { km: "ទីតាំង Watermark", 'zh-CN': "水印位置", en: "Watermark position" },
  "ទុកទទេ ដើម្បីប្រើឈ្មោះដើម": { km: "ទុកទទេ ដើម្បីប្រើឈ្មោះដើម", 'zh-CN': "留空则使用默认名称", en: "Leave empty to use the default name" },
  "ទុកទទេ ដើម្បីមិនបង្ហាញ": { km: "ទុកទទេ ដើម្បីមិនបង្ហាញ", 'zh-CN': "留空则不显示", en: "Leave empty to hide" },
  "បង្ហាញខាងក្រោមគេហទំព័រ។ ទុកទទេ ដើម្បីលាក់។": { km: "បង្ហាញខាងក្រោមគេហទំព័រ។ ទុកទទេ ដើម្បីលាក់។", 'zh-CN': "显示在网站底部。留空则隐藏。", en: "Shown at the bottom of the site. Leave empty to hide." },
  "បង្ហាញឱ្យអតិថិជន": { km: "បង្ហាញឱ្យអតិថិជន", 'zh-CN': "对顾客显示", en: "Show to customers" },
  "Slide ទំព័រដើម": { km: "Slide ទំព័រដើម", 'zh-CN': "首页轮播图", en: "Home slides" },
  "បន្ថែមម៉ាក": { km: "បន្ថែមម៉ាក", 'zh-CN': "添加品牌", en: "Add brand" },
  "មិនទាន់ស្គាល់ពាក្យនេះ៖ English និង 中文 នឹងឃើញជាខ្មែរ": { en: "This word is not known yet: English and Chinese visitors will see Khmer", 'zh-CN': "暂不认识这个词：英文和中文页面将显示高棉文" },
  "ស្វ័យប្រវត្តិ": { en: "auto", 'zh-CN': "自动" },
  "បានរក្សាទុក «{name}»": { km: "បានរក្សាទុក «{name}»", 'zh-CN': "已保存“{name}”", en: "«{name}» saved" },
  "បានរក្សាទុក «{name}»។ ប្រព័ន្ធដាក់ប្រភេទទៅកន្លែងត្រឹមត្រូវឱ្យហើយ។": { en: "Saved “{name}”. Categories were put in their right places.", 'zh-CN': "已保存“{name}”，分类已自动归位。" },
  "បានរក្សាទុកលំដាប់": { km: "បានរក្សាទុកលំដាប់", 'zh-CN': "顺序已保存", en: "Order saved" },
  "ប្តូរ Logo": { km: "ប្តូរ Logo", 'zh-CN': "更换标志", en: "Change logo" },
  "ប្តូរឈ្មោះ ទំនិញទាំងនេះប្តូរតាម": { km: "ប្តូរឈ្មោះ ទំនិញទាំងនេះប្តូរតាម", 'zh-CN': "改名后这些商品也会随之更改", en: "Renaming also changes these products" },
  "ប្រភេទដើម៖": { km: "ប្រភេទដើម៖", 'zh-CN': "原分类：", en: "Original category:" },
  "ពណ៌ App": { km: "ពណ៌ App", 'zh-CN': "App 颜色", en: "App colour" },
  "ពណ៌ផ្ទៃ": { km: "ពណ៌ផ្ទៃ", 'zh-CN': "背景颜色", en: "Background colour" },
  "ពណ៌អក្សរ": { km: "ពណ៌អក្សរ", 'zh-CN': "文字颜色", en: "Text colour" },
  "ភាពដិត": { km: "ភាពដិត", 'zh-CN': "浓度", en: "Strength" },
  "មាន {count} ទំនិញប្រើម៉ាកនេះ។ ទំនិញមិនប្តូរទេ គ្រាន់តែលែងមានម៉ាកនេះឱ្យជ្រើស។": { km: "មាន {count} ទំនិញប្រើម៉ាកនេះ។ ទំនិញមិនប្តូរទេ គ្រាន់តែលែងមានម៉ាកនេះឱ្យជ្រើស។", 'zh-CN': "有 {count} 件商品使用此品牌。商品不会改变，只是不再提供此品牌供选择。", en: "{count} products use this brand. They stay as they are; the brand is only no longer offered." },
  "មាន {n} ទំនិញ៖": { km: "មាន {n} ទំនិញ៖", 'zh-CN': "{n} 件商品：", en: "{n} products:" },
  "មិនទាន់មានទំនិញក្នុងនេះ": { km: "មិនទាន់មានទំនិញក្នុងនេះ", 'zh-CN': "这里还没有商品", en: "No products here yet" },
  "មិនទាន់រក្សាទុក": { km: "មិនទាន់រក្សាទុក", 'zh-CN': "尚未保存", en: "Not saved yet" },
  "មិនអាចរក្សាទុករូបបានទេ។": { km: "មិនអាចរក្សាទុករូបបានទេ។", 'zh-CN': "无法保存图片。", en: "Could not save the picture." },
  "រកមិនឃើញម៉ាកនេះទេ។": { km: "រកមិនឃើញម៉ាកនេះទេ។", 'zh-CN': "未找到该品牌。", en: "Brand not found." },
  "រូប {n}": { km: "រូប {n}", 'zh-CN': "图片 {n}", en: "Picture {n}" },
  "រូបការ៉េ ល្អបំផុត": { km: "រូបការ៉េ ល្អបំផុត", 'zh-CN': "正方形最佳", en: "Square works best" },
  "រូបតូចលើ tab Browser និង App": { km: "រូបតូចលើ tab Browser និង App", 'zh-CN': "浏览器标签和 App 小图标", en: "Small icon for the browser tab and app" },
  "រូប Slide (រហូតដល់ 3)": { km: "រូប Slide (រហូតដល់ 3)", 'zh-CN': "轮播图（最多 3 张）", en: "Slide pictures (up to 3)" },
  "រូបពេលបើក App": { km: "រូបពេលបើក App", 'zh-CN': "App 启动图片", en: "Picture when the app opens" },
  "ស្វែងរកម៉ាក": { km: "ស្វែងរកម៉ាក", 'zh-CN': "搜索品牌", en: "Search brands" },
  "Slide & Title": { km: "Slide & Title", 'zh-CN': "轮播图与标题", en: "Slides & titles" },
  "អក្សរ": { km: "អក្សរ", 'zh-CN': "文字", en: "Text" },
  "អក្សរតូចក្រោមឈ្មោះ": { km: "អក្សរតូចក្រោមឈ្មោះ", 'zh-CN': "名称下的小字", en: "Small text under the name" },
  "អក្សរតូចលើ Slide": { km: "អក្សរតូចលើ Slide", 'zh-CN': "轮播图小字", en: "Small slide text" },
  "អក្សរធំលើ Slide": { km: "អក្សរធំលើ Slide", 'zh-CN': "轮播图大字", en: "Large slide text" },
  "អូសប្តូរលំដាប់": { km: "អូសប្តូរលំដាប់", 'zh-CN': "拖动排序", en: "Drag to reorder" },
  "អូសអក្សរលើរូប ដើម្បីដាក់ទីតាំង។ Watermark ដាក់តែលើរូបដែលអតិថិជនទាញយក។": { km: "អូសអក្សរលើរូប ដើម្បីដាក់ទីតាំង។ Watermark ដាក់តែលើរូបដែលអតិថិជនទាញយក។", 'zh-CN': "在图片上拖动文字以定位。水印只加在顾客下载的图片上。", en: "Drag the text on the picture to place it. The watermark is only added to pictures customers download." },
  "ឧ. Xiaomi": { km: "ឧ. Xiaomi", 'zh-CN': "例如 Xiaomi", en: "e.g. Xiaomi" },
  "ឧ. ស្រោមការពារ": { km: "ឧ. ស្រោមការពារ", 'zh-CN': "例如 保护套", en: "e.g. Case" },
  "ផលិតផលបញ្ចុះតម្លៃ": { km: "ផលិតផលបញ្ចុះតម្លៃ", 'zh-CN': "折扣商品", en: "Discounted products" },
  "ស្កុតទើបមកដល់": { km: "ស្កុតទើបមកដល់", 'zh-CN': "新到贴皮", en: "New skins" },
  "សូមភ្ជាប់ Telegram ជាមួយគណនីនេះជាមុនសិន។": { km: "សូមភ្ជាប់ Telegram ជាមួយគណនីនេះជាមុនសិន។", 'zh-CN': "请先将 Telegram 绑定到此账户。", en: "Link Telegram to this account first." },
  "ស្កុត": { km: "ស្កុត", 'zh-CN': "贴皮", en: "Skin" },
  "អ៊ុតស្កុតកុំព្យូទ័រ ជាមួយរូបពិត": { km: "អ៊ុតស្កុតកុំព្យូទ័រ ជាមួយរូបពិត", 'zh-CN': "电脑贴皮，附实拍照片", en: "Laptop skins with real photos" },
  "ផុសតាម Telegram Bot": { km: "ផុសតាម Telegram Bot", 'zh-CN': "通过 Telegram 机器人发布", en: "Post with the Telegram bot" },
  "ផ្ញើរូបទៅ Bot រួចឆ្លើយឈ្មោះ និងតម្លៃ": { km: "ផ្ញើរូបទៅ Bot រួចឆ្លើយឈ្មោះ និងតម្លៃ", 'zh-CN': "把照片发给机器人，再回复名称和价格", en: "Send photos to the bot, then reply with a name and price" },
  "ផុសផលិតផលថ្មី": { km: "ផុសផលិតផលថ្មី", 'zh-CN': "发布新商品", en: "Post a new product" },
  "ឧ. ស្កុតក្រមា MacBook Air 13\"": { km: "ឧ. ស្កុតក្រមា MacBook Air 13\"", 'zh-CN': "例如：格罗麻贴皮 MacBook Air 13\"", en: "e.g. Krama skin MacBook Air 13\"" },
  "ឧ. ខ្សែសាក USB-C 65W": { km: "ឧ. ខ្សែសាក USB-C 65W", 'zh-CN': "例如：USB-C 充电线 65W", en: "e.g. USB-C cable 65W" },
  "ទូរស័ព្ទ": { km: "ទូរស័ព្ទ", 'zh-CN': "手机", en: "Phone" },
  "ថេប្លេត": { km: "ថេប្លេត", 'zh-CN': "平板电脑", en: "Tablet" },
  "កុំព្យូទ័រ": { km: "កុំព្យូទ័រ", 'zh-CN': "电脑", en: "Computer" },
  "ទំនាក់ទំនង Houtly": { km: "ទំនាក់ទំនង Houtly", 'zh-CN': "联系 Houtly", en: "Contact Houtly" },
  "មានបិតស្គ្រីន និង អ៊ុតស្កុតកុំព្យូទ័រគ្រប់ប្រភេទ": { km: "មានបិតស្គ្រីន និង អ៊ុតស្កុតកុំព្យូទ័រគ្រប់ប្រភេទ", 'zh-CN': "各类屏幕贴膜和电脑贴皮。", en: "Screen protectors and computer skins for all types." },
  "ទូរស័ព្ទមកយើង": { km: "ទូរស័ព្ទមកយើង", 'zh-CN': "联系电话", en: "Call us" },
  "មកហាងយើង": { km: "មកហាងយើង", 'zh-CN': "到店选购", en: "Visit our shop" },
  "ទំព័រ Facebook": { km: "ទំព័រ Facebook", 'zh-CN': "Facebook 主页", en: "Facebook page" },
  "ហាងលក់គ្រឿងកុំព្យូទ័រ": { en: "Computer accessories store", 'zh-CN': "电脑配件商店" },
  "អ្នក": { km: "អ្នក", 'zh-CN': "我", en: "You" },
  "ស្កុតទើបមកដល់ថ្មី": { km: "ស្កុតទើបមកដល់ថ្មី", 'zh-CN': "新到贴皮", en: "New skins just in" },
  "ទំនិញទើបមកដល់ថ្មី": { km: "ទំនិញទើបមកដល់ថ្មី", 'zh-CN': "新到商品", en: "Just arrived" },
  "ផុសស្កុតថ្មី": { km: "ផុសស្កុតថ្មី", 'zh-CN': "发布新贴皮", en: "Post a new skin" },
  "សាកបិត": { km: "សាកបិត", 'zh-CN': "试贴", en: "Try on" },
  "អូសដើម្បីសាកបិត": { km: "អូសដើម្បីសាកបិត", 'zh-CN': "拖动试贴", en: "Drag to try it on" },
  "ឡូហ្គោ Houtly": { km: "ឡូហ្គោ Houtly", 'zh-CN': "Houtly 标志", en: "Houtly logo" },
  "ក្រមា": { km: "ក្រមា", 'zh-CN': "格罗麻格纹", en: "Krama" },
  "កាបូន": { km: "កាបូន", 'zh-CN': "碳纤维", en: "Carbon" },
  "អុចៗ": { km: "អុចៗ", 'zh-CN': "波点", en: "Dots" },
  "រលក": { km: "រលក", 'zh-CN': "波浪", en: "Waves" },
  "ថ្លា": { km: "ថ្លា", 'zh-CN': "高清", en: "Clear" },
  "ម៉ាត់": { km: "ម៉ាត់", 'zh-CN': "磨砂", en: "Matte" },
  "ការពារការលួចមើល": { km: "ការពារការលួចមើល", 'zh-CN': "防窥", en: "Privacy" },
  "គំនូសសង្ខេប មិនតាមមាត្រដ្ឋាន": { km: "គំនូសសង្ខេប មិនតាមមាត្រដ្ឋាន", 'zh-CN': "示意图，非按比例", en: "Sketch, not to scale" },
  "ស្តុប D.N. (iBC)": { km: "ស្តុប D.N. (iBC)", 'zh-CN': "D.N. 红绿灯 (iBC)", en: "D.N. lights (iBC)" },
  "ប្រហែល 250 ម៉ែត្រ": { km: "ប្រហែល 250 ម៉ែត្រ", 'zh-CN': "约250米", en: "About 250 m" },
  "ផ្លូវកម្ពុជាក្រោម (St.128)": { km: "ផ្លូវកម្ពុជាក្រោម (St.128)", 'zh-CN': "甘布亚克隆大道（128路）", en: "Kampuchea Krom Blvd (St.128)" },
  "សួរអំពីទំនិញ ម៉ូដែល ឬការបញ្ជាទិញ": { km: "សួរអំពីទំនិញ ម៉ូដែល ឬការបញ្ជាទិញ", 'zh-CN': "咨询商品、型号或订单", en: "Ask about a product, model or order" },
  "ខ្ញុំចង់សួរអំពី៖ ": { km: "ខ្ញុំចង់សួរអំពី៖ ", 'zh-CN': "我想咨询：", en: "I would like to ask about: " },
  "DEVICE MATCH": { km: "ការផ្គូផ្គងឧបករណ៍", 'zh-CN': "设备匹配", en: "DEVICE MATCH" },
  "DEVICE ACCESSORIES": { km: "គ្រឿងបន្លាស់ឧបករណ៍", 'zh-CN': "设备配件", en: "DEVICE ACCESSORIES" },
  "Find accessories for your device": { km: "ស្វែងរកគ្រឿងបន្លាស់សម្រាប់ឧបករណ៍របស់អ្នក", 'zh-CN': "为您的设备寻找配件", en: "Find accessories for your device" },
  "Choose a device type and enter its model.": { km: "ជ្រើសរើសប្រភេទឧបករណ៍ រួចវាយឈ្មោះម៉ូដែល។", 'zh-CN': "选择设备类型并输入型号。", en: "Choose a device type and enter its model." },
  "Device type": { km: "ប្រភេទឧបករណ៍", 'zh-CN': "设备类型", en: "Device type" },
  "Phone": { km: "ទូរស័ព្ទ", 'zh-CN': "手机", en: "Phone" },
  "Tablet": { km: "ថេប្លេត", 'zh-CN': "平板电脑", en: "Tablet" },
  "Computer": { km: "កុំព្យូទ័រ", 'zh-CN': "电脑", en: "Computer" },
  "Search a device model...": { km: "ស្វែងរកម៉ូដែលឧបករណ៍...", 'zh-CN': "搜索设备型号...", en: "Search a device model..." },
  "Find accessories": { km: "ស្វែងរកគ្រឿងបន្លាស់", 'zh-CN': "查找配件", en: "Find accessories" },
  "សម្រាប់ {model}": { km: "គ្រឿងបន្លាស់សម្រាប់ {model}", 'zh-CN': "{model} 适用配件", en: "Accessories for {model}" },
  "មានតែ Admin Houtly ប៉ុណ្ណោះដែលអាចប្រកាសផលិតផលបាន។": { km: "មានតែ Admin Houtly ប៉ុណ្ណោះដែលអាចប្រកាសផលិតផលបាន។", 'zh-CN': "只有 Houtly 管理员可以发布商品。", en: "Only Houtly Admin can publish products." },
  "ផលិតផលត្រូវបានឆ្លើយតបដោយគ្មានលេខសម្គាល់។ សូមពិនិត្យទំព័រ Accessories ម្ដងទៀត។": { km: "ផលិតផលត្រូវបានឆ្លើយតបដោយគ្មានលេខសម្គាល់។ សូមពិនិត្យទំព័រ Accessories ម្ដងទៀត។", 'zh-CN': "保存响应未包含商品编号。请再次检查配件页面。", en: "The save response did not include a product ID. Please check the Accessories page again." },
  "ផលិតផលបានរក្សាទុករួច ប៉ុន្តែមិនបង្ហាញនៅទំព័រ Accessories ទេ ព្រោះស្ថានភាពអស់ស្តុក។ សូមប្ដូរទៅ «មានស្តុក» ដើម្បីបង្ហាញ។": { km: "ផលិតផលបានរក្សាទុករួច ប៉ុន្តែមិនបង្ហាញនៅទំព័រ Accessories ទេ ព្រោះស្ថានភាពអស់ស្តុក។ សូមប្ដូរទៅ «មានស្តុក» ដើម្បីបង្ហាញ។", 'zh-CN': "商品已保存，但因库存状态为缺货，不会显示在配件页面。请改为“有货”后再显示。", en: "The product was saved but is hidden from Accessories because it is out of stock. Set it to In stock to display it." },
  "HOUTLY ADMIN": { km: "អ្នកគ្រប់គ្រង HOUTLY", 'zh-CN': "HOUTLY 管理员", en: "HOUTLY ADMIN" },
  "HOUTLY STORE": { km: "ហាង HOUTLY", 'zh-CN': "HOUTLY 商店", en: "HOUTLY STORE" },
  "ព័ត៌មានមូលដ្ឋាន": { km: "ព័ត៌មានមូលដ្ឋាន", 'zh-CN': "基本信息", en: "Basic information" },
  "តម្លៃ និងស្តុក": { km: "តម្លៃ និងស្តុក", 'zh-CN': "价格与库存", en: "Pricing & stock" },
  "ការពិពណ៌នា": { km: "ការពិពណ៌នា", 'zh-CN': "商品描述", en: "Description" },
  "រូបភាពផលិតផល": { km: "រូបភាពផលិតផល", 'zh-CN': "商品图片", en: "Product images" },
  "ឧ. ខ្សែសាក USB-C 65W / កាបូបដាក់ Laptop": { km: "ឧ. ខ្សែសាក USB-C 65W / កាបូបដាក់ Laptop", 'zh-CN': "例如：USB-C 65W 充电线 / 笔记本电脑包", en: "e.g. USB-C 65W charging cable / laptop bag" },
  "ត្រឡប់ទៅខាងលើ": { 'zh-CN': "返回顶部", en: "Back to top" },
  "ដំឡើងកម្មវិធី": { km: "ដំឡើងកម្មវិធី", 'zh-CN': "安装应用", en: "Install app" },
  "Invalid demo card settings.": { km: "ព័ត៌មានកាត Demo មិនត្រឹមត្រូវទេ។", 'zh-CN': "Demo 卡片设置无效。", en: "Invalid demo card settings." },
  "Could not save demo card settings.": { km: "មិនអាចរក្សាទុកព័ត៌មានកាត Demo បានទេ។", 'zh-CN': "无法保存 Demo 卡片设置。", en: "Could not save demo card settings." },
  "Could not update demo card image.": { km: "មិនអាចប្តូររូបភាពកាត Demo បានទេ។", 'zh-CN': "无法更新 Demo 卡片图片。", en: "Could not update demo card image." },
  "Could not load demo card settings.": { km: "មិនអាចទាញយកព័ត៌មានកាត Demo បានទេ។", 'zh-CN': "无法加载 Demo 卡片设置。", en: "Could not load demo card settings." },
  "Demo card settings are unavailable.": { km: "ព័ត៌មានកាត Demo មិនអាចប្រើបានទេ។", 'zh-CN': "Demo 卡片设置暂不可用。", en: "Demo card settings are unavailable." },
  "ប្រភេទទាំងអស់": { 'zh-CN': "所有类别", en: "All categories" },
  "ប្រភេទ": { 'zh-CN': "类别", en: "Categories" },
  "មើលទាំងអស់": { 'zh-CN': "查看全部", en: "View all" },
  "ម៉ាស៊ីនរបស់អ្នក": { 'zh-CN': "您的设备", en: "Your device" },
  "ប្រភេទស្គ្រីន": { 'zh-CN': "贴膜类型", en: "Film type" },
  "គុណភាព": { 'zh-CN': "质量", en: "Quality" },
  "ធម្មតា": { 'zh-CN': "普通", en: "Standard" },
  "ល្អ (Premium)": { 'zh-CN': "优质", en: "Premium" },
  "ឧបករណ៍": { 'zh-CN': "设备", en: "Device" },
  "ផុស Screen": { 'zh-CN': "发布屏幕膜", en: "Post a screen film" },
  "ទំហំផ្សេង": { 'zh-CN': "其他尺寸", en: "Other size" },
  "ម៉ូដែលដែលមានស្រាប់": { 'zh-CN': "现货型号", en: "Models in stock" },
  "ឧ. បិទស្គ្រីន Laptop Matte": { 'zh-CN': "例如：笔记本磨砂屏幕膜", en: "e.g. Laptop matte screen film" },
  "សូមជ្រើសប្រភេទស្គ្រីន។": { 'zh-CN': "请选择贴膜类型。", en: "Choose the film type." },
  "សូមធីកការកាត់ យ៉ាងតិច ១។": { 'zh-CN': "请至少勾选一种裁切方式。", en: "Tick at least one cut." },
  "សូមធីកទំហំ Laptop យ៉ាងតិច ១។": { 'zh-CN': "请至少勾选一个笔记本尺寸。", en: "Tick at least one laptop size." },
  "ការកាត់": { 'zh-CN': "裁切方式", en: "Cut" },
  "ទំហំ (អ៊ីញ)": { 'zh-CN': "尺寸（英寸）", en: "Size (inches)" },
  "ទំហំស្រាប់": { 'zh-CN': "现成尺寸", en: "Ready size" },
  "កាត់តាមតម្រូវ": { 'zh-CN': "定制裁切", en: "Cut to fit" },
  "ស្ថានភាព": { 'zh-CN': "状态", en: "Condition" },
  "ថ្មី": { 'zh-CN': "全新", en: "New" },
  "ចាស់": { 'zh-CN': "二手", en: "Used" },
  "ទើបមកដល់": { 'zh-CN': "最新到货", en: "Just arrived" },
  "ប្រភេទទាំងអស់": { 'zh-CN': "所有类型", en: "All types" },
  "Free": { 'zh-CN': "免费", en: "Free" },
  "Pay": { 'zh-CN': "付费", en: "Paid" },
  // «ស្តុក» page
  "កំពុងរក្សាទុក...": { 'zh-CN': "正在保存…", en: "Saving…" },
  "កំពុងបង្កើត...": { 'zh-CN': "正在创建…", en: "Creating…" },
  "កំពុងកែស្តុក...": { 'zh-CN': "正在更新库存…", en: "Updating stock…" },
  "កំពុងលុប...": { 'zh-CN': "正在删除…", en: "Deleting…" },
  "ទីតាំង": { 'zh-CN': "地点", en: "Location" },
  "ចំនួន": { 'zh-CN': "数量", en: "Quantity" },
  "នាំចូល": { 'zh-CN': "采购入库", en: "Purchase / import" },
  "លក់ចេញ": { 'zh-CN': "销售出库", en: "Sale" },
  "ត្រឡប់ពីអតិថិជន": { 'zh-CN': "客户退货", en: "Customer return" },
  "ប្រគល់ទៅអ្នកផ្គត់ផ្គង់": { 'zh-CN': "退回供应商", en: "Supplier return" },
  "ខូចខាត": { 'zh-CN': "损坏", en: "Damaged" },
  "បាត់បង់": { 'zh-CN': "丢失", en: "Loss" },
  "ផុតកំណត់": { 'zh-CN': "过期", en: "Expired" },
  "ប្រភេទចលនា": { 'zh-CN': "变动类型", en: "Movement reason" },
  "ប្រភេទចលនាមិនត្រូវនឹងប៊ូតុងដែលបានជ្រើសទេ។": { 'zh-CN': "变动类型与所选按钮不匹配。", en: "The movement reason does not match the selected direction." },
  "កែចំនួនទទួល": { 'zh-CN': "更正收货数量", en: "Receipt quantity correction" },
  "ផ្ទេរចេញ": { 'zh-CN': "调出", en: "Transfer out" },
  "ផ្ទេរចូល": { 'zh-CN': "调入", en: "Transfer in" },
  "ខ្វះពេលផ្ទេរ": { 'zh-CN': "调拨途中短少", en: "Transfer shortage" },
  "លើសពេលផ្ទេរ": { 'zh-CN': "调拨收货超额", en: "Transfer overage" },
  "បានកែចំនួនស្តុក។": { 'zh-CN': "库存数量已更新。", en: "Stock quantity updated." },
  "ស្តុកមិនអាចតិចជាង 0 បានទេ។": { 'zh-CN': "库存不能低于 0。", en: "Stock cannot go below 0." },
  "ចលនាស្តុក": { 'zh-CN': "库存变动", en: "Stock moves" },
  "ចលនា": { 'zh-CN': "变动", en: "Moves" },
  "ស្កេន": { 'zh-CN': "扫描", en: "Scan" },
  "ក្រុម": { 'zh-CN': "团队", en: "Team" },
  "Dashboard ហាង": { 'zh-CN': "店铺后台", en: "Shop dashboard" },
  "មិនទាន់មានចលនាស្តុកទេ": { 'zh-CN': "还没有库存变动", en: "No stock moves yet" },
  "ផ្ទេរស្តុក": { 'zh-CN': "库存调拨", en: "Stock transfers" },
  "ផ្ទេរ": { 'zh-CN': "调拨", en: "Transfer" },
  "ដកចេញ": { 'zh-CN': "移除", en: "Remove" },
  "Received quantity must be a whole number of 0 or more.": { km: "ចំនួនទទួលត្រូវជាចំនួនគត់ចាប់ពី 0 ឡើងទៅ។", 'zh-CN': "收货数量必须为 0 或以上的整数。", en: "Received quantity must be a whole number of 0 or more." },
  "Could not save transfer items.": { km: "មិនអាចរក្សាទុកទំនិញក្នុងការផ្ទេរបានទេ។", 'zh-CN': "无法保存调拨商品。", en: "Could not save transfer items." },
  "បង្កើតការផ្ទេរ": { 'zh-CN': "创建调拨", en: "New transfer" },
  "ឃ្លាំងដើម": { 'zh-CN': "调出仓库", en: "From location" },
  "ឃ្លាំងគោលដៅ": { 'zh-CN': "调入仓库", en: "To location" },
  "ជ្រើសទំនិញ": { 'zh-CN': "选择商品", en: "Choose item" },
  "បន្ថែមក្នុងបញ្ជី": { 'zh-CN': "添加到清单", en: "Add item" },
  "បរិមាណផ្ទេរ": { 'zh-CN': "调拨数量", en: "Transfer quantity" },
  "មូលហេតុ / កំណត់ចំណាំ": { 'zh-CN': "原因 / 备注", en: "Reason / note" },
  "មិនទាន់មានការផ្ទេរទេ": { 'zh-CN': "暂无库存调拨", en: "No transfers yet" },
  "កំពុងដឹកជញ្ជូន": { 'zh-CN': "运输中", en: "In transit" },
  "ទទួលបានខ្លះ": { 'zh-CN': "部分收货", en: "Partially received" },
  "បានបញ្ចប់": { 'zh-CN': "已完成", en: "Completed" },
  "ព្រាង": { 'zh-CN': "草稿", en: "Draft" },
  "បានបោះបង់": { 'zh-CN': "已取消", en: "Cancelled" },
  "បញ្ជូនចេញ": { 'zh-CN': "发出调拨", en: "Dispatch" },
  "ទទួលស្តុក": { 'zh-CN': "接收库存", en: "Receive stock" },
  "ចំនួនផ្ញើ": { 'zh-CN': "发出数量", en: "Qty sent" },
  "ចំនួនទទួល": { 'zh-CN': "实际收货数量", en: "Qty received" },
  "មូលហេតុខុសចំនួន": { 'zh-CN': "数量差异原因", en: "Discrepancy reason" },
  "រក្សាទុកការទទួល": { 'zh-CN': "保存收货", en: "Save receipt" },
  "បញ្ចប់ការទទួល": { 'zh-CN': "完成收货", en: "Finalize receipt" },
  "បន្ថែមទំនិញមួយយ៉ាងហោចណាស់": { 'zh-CN': "请至少添加一个商品", en: "Add at least one item" },
  "បានបង្កើតការផ្ទេរ។": { 'zh-CN': "调拨已创建。", en: "Transfer created." },
  "បានបញ្ជូនស្តុកចេញ។": { 'zh-CN': "库存已发出。", en: "Stock dispatched." },
  "បានរក្សាទុកការទទួល។": { 'zh-CN': "收货已保存。", en: "Receipt saved." },
  "ទំនិញនេះមានក្នុងបញ្ជីរួចហើយ": { 'zh-CN': "该商品已在清单中", en: "This item is already on the list" },
  "ជ្រើសឃ្លាំងពីរផ្សេងគ្នា": { 'zh-CN': "请选择两个不同的仓库", en: "Choose two different locations" },
  "Choose two different locations.": { km: "សូមជ្រើសរើសទីតាំងពីរផ្សេងគ្នា។", 'zh-CN': "请选择两个不同的地点。", en: "Choose two different locations." },
  "Add at least one item to the transfer.": { km: "សូមបន្ថែមទំនិញយ៉ាងតិចមួយមុខសម្រាប់ផ្ទេរ។", 'zh-CN': "请至少添加一个调拨商品。", en: "Add at least one item to the transfer." },
  "Each item needs a unique item and a quantity above zero.": { km: "ទំនិញនីមួយៗត្រូវមានតែមួយជួរ និងចំនួនធំជាងសូន្យ។", 'zh-CN': "每种商品只能添加一次，数量必须大于零。", en: "Each item needs a unique item and a quantity above zero." },
  "Location not found.": { km: "រកទីតាំងមិនឃើញទេ។", 'zh-CN': "未找到地点。", en: "Location not found." },
  "One or more items could not be found.": { km: "រកទំនិញមួយ ឬច្រើនមុខមិនឃើញទេ។", 'zh-CN': "未找到一个或多个商品。", en: "One or more items could not be found." },
  "Not enough stock for this transfer.": { km: "ស្តុកមិនគ្រប់គ្រាន់សម្រាប់ផ្ទេរទេ។", 'zh-CN': "库存不足，无法调拨。", en: "Not enough stock for this transfer." },
  "This transfer has already been dispatched.": { km: "ការផ្ទេរនេះបានបញ្ជូនចេញរួចហើយ។", 'zh-CN': "此调拨已发出。", en: "This transfer has already been dispatched." },
  "Enter a valid received quantity for every item.": { km: "សូមបញ្ចូលចំនួនទទួលត្រឹមត្រូវសម្រាប់ទំនិញនីមួយៗ។", 'zh-CN': "请为每种商品输入有效的收货数量。", en: "Enter a valid received quantity for every item." },
  "This transfer cannot be received in its current status.": { km: "ស្ថានភាពបច្ចុប្បន្នមិនអាចទទួលការផ្ទេរនេះបានទេ។", 'zh-CN': "当前状态无法接收此调拨。", en: "This transfer cannot be received in its current status." },
  "Transfer not found.": { km: "រកការផ្ទេរមិនឃើញទេ។", 'zh-CN': "未找到调拨单。", en: "Transfer not found." },
  "Cannot reduce the received quantity because some of that stock is no longer available.": { km: "មិនអាចបន្ថយចំនួនទទួលបានទេ ព្រោះស្តុកមួយចំនួនត្រូវបានប្រើ ឬលក់រួចហើយ។", 'zh-CN': "部分已收货库存已被使用或售出，无法减少收货数量。", en: "Cannot reduce the received quantity because some of that stock is no longer available." },
  "Could not load transfers.": { km: "មិនអាចផ្ទុកការផ្ទេរស្តុកបានទេ។", 'zh-CN': "无法加载库存调拨。", en: "Could not load transfers." },
  "Could not create the transfer.": { km: "មិនអាចបង្កើតការផ្ទេរបានទេ។", 'zh-CN': "无法创建调拨。", en: "Could not create the transfer." },
  "Could not dispatch the transfer.": { km: "មិនអាចបញ្ជូនស្តុកចេញបានទេ។", 'zh-CN': "无法发出调拨。", en: "Could not dispatch the transfer." },
  "Could not receive the transfer.": { km: "មិនអាចទទួលស្តុកបានទេ។", 'zh-CN': "无法接收库存。", en: "Could not receive the transfer." },
  "Add a reason for any quantity difference before completing.": { km: "សូមបញ្ចូលមូលហេតុ នៅពេលចំនួនទទួលខុសពីចំនួនផ្ញើ។", 'zh-CN': "收货数量与发货数量不同时，请填写原因。", en: "Add a reason for any quantity difference before completing." },
  "ពេលស្តុកចូល ចេញ ឬកែចំនួន វានឹងបង្ហាញនៅទីនេះ។": { 'zh-CN': "入库、出库或修改数量后会显示在这里。", en: "Stock in, out and count changes show up here." },
  "ឯកតា": { 'zh-CN': "件", en: "units" },
  "ប្តូរឈ្មោះ": { 'zh-CN': "重命名", en: "Rename" },
  "ឈ្មោះទីតាំង": { 'zh-CN': "地点名称", en: "Location name" },
  "បានប្តូរឈ្មោះទីតាំង។": { 'zh-CN': "地点已重命名。", en: "Location renamed." },
  "ទំនិញនេះត្រូវបានលុបហើយ។": { 'zh-CN': "此商品已被删除。", en: "This item was deleted." },
  // «ស្តុក» team (inventory part 2) + inventory server messages
  "កែចំនួនស្តុក": { 'zh-CN': "修改库存数量", en: "Change stock" },
  "កំណត់ខ្លួនឯង": { 'zh-CN': "自定义", en: "Custom" },
  "កំពុងរង់ចាំការទទួល": { 'zh-CN': "等待接受", en: "Waiting to accept" },
  "ក្រុមការងារ": { 'zh-CN': "团队", en: "Team" },
  "ក្រុមការងារហាង": { 'zh-CN': "店铺团队", en: "Shop team" },
  "គ្រប់គ្រងក្រុមការងារ": { 'zh-CN': "管理团队", en: "Manage team" },
  "គ្រប់គ្រងទីតាំង": { 'zh-CN': "管理地点", en: "Manage locations" },
  "ចូល / ចេញ / កែលេខ": { 'zh-CN': "入库 / 出库 / 改数量", en: "In / out / edit count" },
  "ចូលគណនី Houtly ជាមុនសិន ដើម្បីទទួលការអញ្ជើញ។": { 'zh-CN': "请先登录 Houtly 账户以接受邀请。", en: "Sign in to Houtly first to accept the invite." },
  "ចូលរួម": { 'zh-CN': "加入", en: "Join" },
  "ចូលរួមក្រុមការងារហាង": { 'zh-CN': "加入店铺团队", en: "Join a shop team" },
  "ជ្រើសសមាជិកម្នាក់ ដើម្បីមើលសិទ្ធិ": { 'zh-CN': "选择成员以查看权限", en: "Pick a member to see their permissions" },
  "ឈ្មោះសម្គាល់ (មិនចាំបាច់)": { 'zh-CN': "备注名称（可选）", en: "Nickname (optional)" },
  "ដកសមាជិកនេះចេញពីក្រុម?": { 'zh-CN': "将此成员移出团队？", en: "Remove this member from the team?" },
  "តួនាទី": { 'zh-CN': "角色", en: "Role" },
  "តំណនេះផុតកំណត់ហើយ · សុំតំណថ្មីពីហាង": { 'zh-CN': "链接已过期 · 请向店铺索取新链接", en: "This link has expired · ask the shop for a new one" },
  "តំណផុតកំណត់": { 'zh-CN': "链接已过期", en: "Link expired" },
  "តំណអញ្ជើញ": { 'zh-CN': "邀请链接", en: "Invite link" },
  "តំណអញ្ជើញនេះមិនត្រឹមត្រូវទេ។": { 'zh-CN': "此邀请链接无效。", en: "This invite link is not valid." },
  "ទីតាំងដែលអាចចូល": { 'zh-CN': "可访问的地点", en: "Locations they can use" },
  "ទីតាំងទាំងអស់": { 'zh-CN': "所有地点", en: "All locations" },
  "បង្កើតតំណថ្មី": { 'zh-CN': "生成新链接", en: "New link" },
  "បង្កើតតំណអញ្ជើញ": { 'zh-CN': "生成邀请链接", en: "Create invite link" },
  "បន្ថែម / កែទំនិញ": { 'zh-CN': "添加 / 编辑商品", en: "Add / edit items" },
  "បន្ថែម ឬប្តូរឈ្មោះឃ្លាំង": { 'zh-CN': "添加或重命名仓库", en: "Add or rename warehouses" },
  "បានចម្លងតំណ។": { 'zh-CN': "链接已复制。", en: "Link copied." },
  "បានដកចេញ។": { 'zh-CN': "已移除。", en: "Removed." },
  "បានបង្កើតតំណថ្មី។": { 'zh-CN': "已生成新链接。", en: "New link created." },
  "បានបង្កើតតំណអញ្ជើញ។": { 'zh-CN': "邀请链接已生成。", en: "Invite link created." },
  "បានរក្សាទុកសិទ្ធិ។": { 'zh-CN': "权限已保存。", en: "Permissions saved." },
  "បិទ = មើលតែតម្លៃលក់": { 'zh-CN': "关闭 = 只看售价", en: "Off = selling price only" },
  "បុគ្គលិកស្តុក": { 'zh-CN': "库存员", en: "Stock staff" },
  "ផ្ញើតំណនេះទៅសមាជិក · គេត្រូវចូលគណនី Houtly ហើយចុច «ចូលរួម»": { 'zh-CN': "把链接发给成员 · 对方登录 Houtly 后点「加入」", en: "Send this link to the member · they sign in to Houtly and tap «Join»" },
  "មិនអាចចូលរួមបានទេ។": { 'zh-CN': "无法加入。", en: "Could not join." },
  "មិនអាចរក្សាទុកសិទ្ធិបានទេ។": { 'zh-CN': "无法保存权限。", en: "Could not save permissions." },
  "មើលតម្លៃដើម": { 'zh-CN': "查看成本价", en: "See cost price" },
  "មើលស្តុក": { 'zh-CN': "查看库存", en: "View stock" },
  "ម្ចាស់ហាង": { 'zh-CN': "店主", en: "Shop owner" },
  "ម្ចាស់ហាងមានសិទ្ធិទាំងអស់ ហើយមិនអាចដកសិទ្ធិបានទេ។": { 'zh-CN': "店主拥有全部权限，无法限制。", en: "The shop owner has every permission and cannot be limited." },
  "លុបការអញ្ជើញ": { 'zh-CN': "删除邀请", en: "Delete invite" },
  "លុបការអញ្ជើញនេះ?": { 'zh-CN': "删除此邀请？", en: "Delete this invite?" },
  "សមាជិកថ្មី": { 'zh-CN': "新成员", en: "New member" },
  "សិទ្ធិ": { 'zh-CN': "权限", en: "Permissions" },
  "សុំតំណអញ្ជើញពីម្ចាស់ហាង ហើយបើកវានៅលើទូរសព្ទ ឬកុំព្យូទ័រនេះ។": { 'zh-CN': "请向店主索取邀请链接，并在此手机或电脑上打开。", en: "Ask the shop owner for an invite link and open it on this phone or computer." },
  "ស្តុកហាង": { 'zh-CN': "店铺库存", en: "Shop stock" },
  "អញ្ជើញ ឬដកសមាជិក": { 'zh-CN': "邀请或移除成员", en: "Invite or remove members" },
  "អញ្ជើញតាមតំណ": { 'zh-CN': "通过链接邀请", en: "Invite by link" },
  "អញ្ជើញសមាជិក": { 'zh-CN': "邀请成员", en: "Invite member" },
  "អ្នកជាម្ចាស់ហាងនេះរួចហើយ": { 'zh-CN': "您已是此店店主", en: "You already own this shop" },
  "អ្នកបានចូលរួមក្រុមការងារ។": { 'zh-CN': "您已加入团队。", en: "You joined the team." },
  "អ្នកមិនទាន់នៅក្នុងក្រុមការងារហាងណាទេ": { 'zh-CN': "您还不在任何店铺团队中", en: "You are not in any shop team yet" },
  "ឧ. Sokha": { 'zh-CN': "例如 Sokha", en: "e.g. Sokha" },
  "A shop can have up to 10 locations.": { km: "ហាងមួយអាចមានទីតាំងរហូតដល់ 10។", 'zh-CN': "每个店铺最多 10 个地点。", en: "A shop can have up to 10 locations." },
  "A shop can have up to 20 team members.": { km: "ហាងមួយអាចមានសមាជិករហូតដល់ 20 នាក់។", 'zh-CN': "每个店铺最多 20 名团队成员。", en: "A shop can have up to 20 team members." },
  "Another item already uses this barcode or SKU.": { km: "ទំនិញផ្សេងប្រើ barcode ឬ SKU នេះរួចហើយ។", 'zh-CN': "已有其他商品使用此条码或 SKU。", en: "Another item already uses this barcode or SKU." },
  "Could not add the location.": { km: "មិនអាចបន្ថែមទីតាំងបានទេ។", 'zh-CN': "无法添加地点。", en: "Could not add the location." },
  "Could not create the invite.": { km: "មិនអាចបង្កើតការអញ្ជើញបានទេ។", 'zh-CN': "无法生成邀请。", en: "Could not create the invite." },
  "Could not delete the item.": { km: "មិនអាចលុបទំនិញបានទេ។", 'zh-CN': "无法删除商品。", en: "Could not delete the item." },
  "Could not join the team.": { km: "មិនអាចចូលរួមក្រុមការងារបានទេ។", 'zh-CN': "无法加入团队。", en: "Could not join the team." },
  "Could not leave the team.": { km: "មិនអាចចាកចេញពីក្រុមការងារបានទេ។", 'zh-CN': "无法退出团队。", en: "Could not leave the team." },
  "Could not load inventory.": { km: "មិនអាចផ្ទុកស្តុកបានទេ។", 'zh-CN': "无法加载库存。", en: "Could not load inventory." },
  "Could not load the history.": { km: "មិនអាចផ្ទុកប្រវត្តិបានទេ។", 'zh-CN': "无法加载记录。", en: "Could not load the history." },
  "Could not load the team.": { km: "មិនអាចផ្ទុកក្រុមការងារបានទេ។", 'zh-CN': "无法加载团队。", en: "Could not load the team." },
  "Could not open inventory.": { km: "មិនអាចបើកស្តុកបានទេ។", 'zh-CN': "无法打开库存。", en: "Could not open inventory." },
  "Could not remove the member.": { km: "មិនអាចដកសមាជិកបានទេ។", 'zh-CN': "无法移除成员。", en: "Could not remove the member." },
  "Could not renew the invite.": { km: "មិនអាចបង្កើតតំណថ្មីបានទេ។", 'zh-CN': "无法生成新链接。", en: "Could not renew the invite." },
  "Could not save permissions.": { km: "មិនអាចរក្សាទុកសិទ្ធិបានទេ។", 'zh-CN': "无法保存权限。", en: "Could not save permissions." },
  "Could not save the item.": { km: "មិនអាចរក្សាទុកទំនិញបានទេ។", 'zh-CN': "无法保存商品。", en: "Could not save the item." },
  "Could not save the item. Please try again.": { km: "មិនអាចរក្សាទុកទំនិញបានទេ។ សូមព្យាយាមម្តងទៀត។", 'zh-CN': "无法保存商品，请重试。", en: "Could not save the item. Please try again." },
  "Could not search.": { km: "មិនអាចស្វែងរកបានទេ។", 'zh-CN': "无法搜索。", en: "Could not search." },
  "Could not update stock.": { km: "មិនអាចកែស្តុកបានទេ។", 'zh-CN': "无法更新库存。", en: "Could not update stock." },
  "Enter a barcode.": { km: "សូមបញ្ចូល barcode។", 'zh-CN': "请输入条码。", en: "Enter a barcode." },
  "Enter a location name.": { km: "សូមបញ្ចូលឈ្មោះទីតាំង។", 'zh-CN': "请输入地点名称。", en: "Enter a location name." },
  "Could not save the location.": { km: "មិនអាចរក្សាទុកទីតាំងបានទេ។", 'zh-CN': "无法保存地点。", en: "Could not save the location." },
  "Enter a whole number.": { km: "សូមបញ្ចូលចំនួនគត់។", 'zh-CN': "请输入整数。", en: "Enter a whole number." },
  "Enter the item name.": { km: "សូមបញ្ចូលឈ្មោះទំនិញ។", 'zh-CN': "请输入商品名称。", en: "Enter the item name." },
  "Invalid starting stock.": { km: "ស្តុកដំបូងមិនត្រឹមត្រូវ។", 'zh-CN': "初始库存无效。", en: "Invalid starting stock." },
  "Invalid stock change.": { km: "ការកែស្តុកមិនត្រឹមត្រូវ។", 'zh-CN': "库存变动无效。", en: "Invalid stock change." },
  "Inventory is free for verified shops. Verify your shop to use it.": { km: "ស្តុកឥតគិតថ្លៃសម្រាប់ហាងដែលបានផ្ទៀងផ្ទាត់។ សូមផ្ទៀងផ្ទាត់ហាងដើម្បីប្រើ។", 'zh-CN': "库存功能对已认证店铺免费。请先认证店铺。", en: "Inventory is free for verified shops. Verify your shop to use it." },
  "Inventory is limited to 5000 items.": { km: "ស្តុកអាចមានទំនិញរហូតដល់ 5000។", 'zh-CN': "库存最多 5000 件商品。", en: "Inventory is limited to 5000 items." },
  "Invite not found.": { km: "រកមិនឃើញការអញ្ជើញ។", 'zh-CN': "找不到邀请。", en: "Invite not found." },
  "Item not found.": { km: "រកមិនឃើញទំនិញ។", 'zh-CN': "找不到商品。", en: "Item not found." },
  "Location not found.": { km: "រកមិនឃើញទីតាំង។", 'zh-CN': "找不到地点。", en: "Location not found." },
  "Not enough stock for this change.": { km: "ស្តុកមិនគ្រប់គ្រាន់សម្រាប់ការកែនេះទេ។", 'zh-CN': "库存不足。", en: "Not enough stock for this change." },
  "Nothing to save.": { km: "គ្មានអ្វីត្រូវរក្សាទុកទេ។", 'zh-CN': "没有需要保存的内容。", en: "Nothing to save." },
  "Only the shop owner can change this member.": { km: "មានតែម្ចាស់ហាងទេ ដែលអាចកែសមាជិកនេះបាន។", 'zh-CN': "只有店主可以修改此成员。", en: "Only the shop owner can change this member." },
  "Only the shop owner can remove this member.": { km: "មានតែម្ចាស់ហាងទេ ដែលអាចដកសមាជិកនេះបាន។", 'zh-CN': "只有店主可以移除此成员。", en: "Only the shop owner can remove this member." },
  "Open a shop to use inventory.": { km: "បើកហាងជាមុនសិន ដើម្បីប្រើស្តុក។", 'zh-CN': "请先开店再使用库存。", en: "Open a shop to use inventory." },
  "Prices must be numbers of 0 or more.": { km: "តម្លៃត្រូវជាលេខចាប់ពី 0។", 'zh-CN': "价格必须是 0 或以上的数字。", en: "Prices must be numbers of 0 or more." },
  "Starting stock must be whole numbers of 0 or more.": { km: "ស្តុកដំបូងត្រូវជាចំនួនគត់ចាប់ពី 0។", 'zh-CN': "初始库存必须是 0 或以上的整数。", en: "Starting stock must be whole numbers of 0 or more." },
  "Stock must be whole numbers of 0 or more.": { km: "ស្តុកត្រូវជាចំនួនគត់ចាប់ពី 0។", 'zh-CN': "库存必须是 0 或以上的整数。", en: "Stock must be whole numbers of 0 or more." },
  "Team member not found.": { km: "រកមិនឃើញសមាជិក។", 'zh-CN': "找不到成员。", en: "Team member not found." },
  "The low-stock level must be a whole number of 0 or more.": { km: "កម្រិតជូនដំណឹងត្រូវជាចំនួនគត់ចាប់ពី 0។", 'zh-CN': "低库存提醒必须是 0 或以上的整数。", en: "The low-stock level must be a whole number of 0 or more." },
  "This invite link has expired. Ask the shop for a new one.": { km: "តំណអញ្ជើញនេះផុតកំណត់ហើយ។ សុំតំណថ្មីពីហាង។", 'zh-CN': "邀请链接已过期，请向店铺索取新链接。", en: "This invite link has expired. Ask the shop for a new one." },
  "This invite link is not valid.": { km: "តំណអញ្ជើញនេះមិនត្រឹមត្រូវទេ។", 'zh-CN': "此邀请链接无效。", en: "This invite link is not valid." },
  "This shop is blocked.": { km: "ហាងនេះត្រូវបានបិទ។", 'zh-CN': "此店铺已被封禁。", en: "This shop is blocked." },
  "You already own this shop.": { km: "អ្នកជាម្ចាស់ហាងនេះរួចហើយ។", 'zh-CN': "您已是此店店主。", en: "You already own this shop." },
  "You are already in this shop team.": { km: "អ្នកនៅក្នុងក្រុមការងារហាងនេះរួចហើយ។", 'zh-CN': "您已在此店铺团队中。", en: "You are already in this shop team." },
  "You no longer have access to this shop.": { km: "អ្នកលែងមានសិទ្ធិចូលហាងនេះហើយ។", 'zh-CN': "您已无权访问此店铺。", en: "You no longer have access to this shop." },
  "You don't have permission for this.": { km: "អ្នកមិនមានសិទ្ធិធ្វើការនេះទេ។", 'zh-CN': "您没有此操作的权限。", en: "You don't have permission for this." },
  "កំណត់ Watermark": { 'zh-CN': "设置水印", en: "Watermark settings" },
  "បិទ": { 'zh-CN': "关闭", en: "Close" },
  "ពង្រីករូបភាព": { 'zh-CN': "放大图片", en: "Zoom in" },
  "បង្រួមរូបភាព": { 'zh-CN': "缩小图片", en: "Zoom out" },
  "កំណត់ទំហំដើម": { 'zh-CN': "恢复原始大小", en: "Reset zoom" },

  "កំណត់ Watermark សម្រាប់រូបភាពដែលអ្នកប្រើទាញយក": { 'zh-CN': "设置用户下载图片的水印", en: "Set the watermark for images users download" },
  "អក្សរ Watermark": { 'zh-CN': "水印文字", en: "Watermark text" },
  "ទំហំអក្សរ (គោល 1440px)": { 'zh-CN': "文字大小（以短边 1440px 为基准）", en: "Font size (1440px reference)" },
  "ពណ៌": { 'zh-CN': "颜色", en: "Color" },
  "រក្សាទុក Watermark": { 'zh-CN': "保存水印", en: "Save watermark" },
  "ប្រកាសដែលបានបិទ/លក់រួច មិនអាច Renew បានទេ។": { 'zh-CN': "已售出、已出租或已关闭的帖子无法续期。", en: "Sold, rented, or closed listings cannot be renewed." },
  "តម្លៃដើម មុនបញ្ចុះ ត្រូវតែធំជាងតម្លៃលក់។": { 'zh-CN': "原价必须高于售价。", en: "The original price must be higher than the selling price." },
  "មិនអាចរក្សាទុកតម្លៃដើម មុនបញ្ចុះ បានទេ។": { 'zh-CN': "无法保存原价。", en: "Could not save the original price." },
  "តម្លៃដើម មុនបញ្ចុះ ($)": { 'zh-CN': "原价（折扣前）($)", en: "Original price before discount ($)" },
  "បានស្ដារសេចក្តីព្រាងដែលបានរក្សាទុក។": { 'zh-CN': "已恢复保存的草稿。", en: "Your saved draft has been restored." },
  "រូបភាពដែលបានជ្រើសរើសមុន មិនអាចស្ដារឡើងវិញបានទេ។ សូមជ្រើសរើសម្ដងទៀត។": { 'zh-CN': "之前选择的图片无法恢复，请重新选择。", en: "Previously selected images couldn't be restored. Please select them again." },
  "លុបសេចក្តីព្រាង": { 'zh-CN': "删除草稿", en: "Delete draft" },
  "តើអ្នកប្រាកដថាចង់លុបសេចក្តីព្រាងនេះមែនទេ?": { 'zh-CN': "确定要删除此草稿吗？", en: "Are you sure you want to delete this draft?" },
  "បានលុបសេចក្តីព្រាង។": { 'zh-CN': "草稿已删除。", en: "Draft deleted." },
  "ចំនួនបុគ្គលិក": { 'zh-CN': "招聘人数", en: "Positions" },
  "ថ្ងៃប្រកាស": { 'zh-CN': "发布日期", en: "Posted on" },
  "អ្នកចូលមើល": { 'zh-CN': "浏览量", en: "Views" },
  "មានក្នុងកន្ត្រក": { 'zh-CN': "已在购物车", en: "In cart" },
  "មានក្នុងកន្ត្រក · បើកកន្ត្រក": { 'zh-CN': "已在购物车 · 打开购物车", en: "In cart · open cart" },
  "បានមើល": { 'zh-CN': "浏览", en: "Viewed" },
  "បានមើលថ្មីៗ": { 'zh-CN': "最近浏览", en: "Recently viewed" },
  "ថ្ងៃនេះ": { 'zh-CN': "今天", en: "Today" },
  "ម្សិលមិញ": { 'zh-CN': "昨天", en: "Yesterday" },
  "មុននេះ": { 'zh-CN': "更早", en: "Earlier" },
  "មិនទាន់មានអ្វីដែលបានមើលទេ។": { 'zh-CN': "还没有浏览记录。", en: "Nothing viewed yet." },
  "ទំនិញ និងអចលនទ្រព្យដែលអ្នកបើកមើល នឹងបង្ហាញនៅទីនេះ។": { 'zh-CN': "您打开过的商品、职位和房产会显示在这里。", en: "Products, jobs and properties you open will show here." },
  "សម្អាតបញ្ជីដែលបានមើល?": { 'zh-CN': "清空浏览记录？", en: "Clear recently viewed?" },
  "បញ្ជីនេះនឹងត្រូវលុបចេញពីគណនីរបស់អ្នក។": { 'zh-CN': "此记录将从您的账户中删除。", en: "This list will be removed from your account." },
  "មិនអាចផ្ទុកបញ្ជីដែលបានមើលបានទេ។": { 'zh-CN': "无法加载浏览记录。", en: "Couldn't load recently viewed." },
  "មិនអាចកត់ត្រាការមើលបានទេ។": { 'zh-CN': "无法记录浏览。", en: "Couldn't record the view." },
  "មិនអាចដកចេញបានទេ។": { 'zh-CN': "无法移除。", en: "Couldn't remove it." },
  "មិនអាចសម្អាតបញ្ជីបានទេ។": { 'zh-CN': "无法清空记录。", en: "Couldn't clear the list." },
  "មិនទាន់មានការជូនដំណឹងថ្មីទេ។": { 'zh-CN': "暂无新通知。", en: "No new notifications." },
  "ចង់លក់? អាចបើកហាងពេលក្រោយបាន។": { 'zh-CN': "想卖东西？之后可以随时开店。", en: "Want to sell? You can open a shop later." },
  "អ្នកបានជ្រើស «អ្នកលក់» ពេលបង្កើតគណនី។": { 'zh-CN': "您在创建账户时选择了“卖家”。", en: "You chose “Seller” when creating your account." },
  "មិនទាន់ចង់បើកហាងទេ? គណនីនៅជាអ្នកទិញ ហើយអាចបើកហាងពេលក្រោយបាន។": { 'zh-CN': "还不想开店？账户将保持为买家，之后可以再开店。", en: "Not ready to open a shop? Your account stays a buyer and you can open one later." },
  "ពេលក្រោយ": { 'zh-CN': "以后再说", en: "Later" },
  "បានបង្កើតគណនីអ្នកទិញ។ ចង់លក់? អាចបើកហាងបាននៅក្នុងគណនី។": { 'zh-CN': "买家账户已创建。想卖东西？可在账户中开店。", en: "Buyer account created. Want to sell? Open a shop from your account." },
  "ប្រភេទគណនី": { 'zh-CN': "账户类型", en: "Account type" },
  "ទិញ និងឆាតជាមួយហាង": { 'zh-CN': "购物并与店铺聊天", en: "Shop and chat with stores" },
  "បើកហាង និងលក់ទំនិញ": { 'zh-CN': "开店并销售商品", en: "Open a shop and sell" },
  "បង្កើតគណនី Houtly": { 'zh-CN': "创建 Houtly 账户", en: "Create a Houtly account" },
  "មានស្តុក": { 'zh-CN': "有货", en: "In stock" },
  "ឆាត": { 'zh-CN': "聊天", en: "Chat" },
  "កន្ត្រក": { 'zh-CN': "购物车", en: "Cart" },
  "កន្ត្រកទំនិញ": { 'zh-CN': "购物车", en: "Shopping cart" },
  "បញ្ចូលកន្ត្រក": { 'zh-CN': "加入购物车", en: "Add to cart" },
  "បានបញ្ចូលក្នុងកន្ត្រក": { 'zh-CN': "已加入购物车", en: "Added to cart" },
  "បន្តទៅទូទាត់": { 'zh-CN': "去结算", en: "Checkout" },
  "កន្ត្រករបស់អ្នកនៅទទេ": { 'zh-CN': "您的购物车是空的", en: "Your cart is empty" },
  "បន្តទិញទំនិញ": { 'zh-CN': "继续购物", en: "Keep shopping" },
  "តម្លៃ និងស្តុកនឹងត្រូវបានពិនិត្យម្ដងទៀតពេលបញ្ជាទិញ។": { 'zh-CN': "下单时将再次核对价格和库存。", en: "Price and stock are checked again when you order." },
  "ដកចេញ": { 'zh-CN': "移除", en: "Remove" },
  "បន្ថយ": { 'zh-CN': "减少", en: "Decrease" },
  "បន្ថែម": { 'zh-CN': "添加", en: "Add" },
  // Post form
  "ជ្រើសរើស": { 'zh-CN': "请选择", en: "Choose" },
  "ផុសទំនិញថ្មី": { 'zh-CN': "发布新商品", en: "Post a new item" },
  "កែទំនិញ": { 'zh-CN': "编辑商品", en: "Edit item" },
  "តម្លៃមុនបញ្ចុះ": { 'zh-CN': "折扣前价格", en: "Price before discount" },
  "ការពិពណ៌នា និងវីដេអូ": { 'zh-CN': "描述和视频", en: "Description and video" },
  "ពិពណ៌នាខ្លី": { 'zh-CN': "简短描述", en: "Short description" },
  "ពិពណ៌នាលម្អិត": { 'zh-CN': "详细描述", en: "Full description" },
  "តំណ YouTube": { 'zh-CN': "YouTube 链接", en: "YouTube link" },
  "រក្សាទុក ហើយផុសមួយទៀត": { 'zh-CN': "保存并再发一个", en: "Save and post another" },
  "រក្សាទុក និងបន្ត": { 'zh-CN': "保存并继续", en: "Save and next" },
  "លក្ខណៈ": { 'zh-CN': "属性", en: "Details" },
  "កែប្រអប់": { 'zh-CN': "编辑字段", en: "Edit fields" },
  "កែជម្រើស": { 'zh-CN': "编辑选项", en: "Edit choices" },
  "ជម្រើសថ្មី": { 'zh-CN': "新选项", en: "New choice" },
  "ប្រអប់ថ្មី ឧ. ប្រវែងខ្សែ": { 'zh-CN': "新字段，如 线长", en: "New field, e.g. cable length" },
  "ដកប្រអប់": { 'zh-CN': "移除字段", en: "Remove field" },
  "ទុក «{name}» ក្នុងបញ្ជី": { 'zh-CN': "将「{name}」加入列表", en: "Keep “{name}” in the list" },
  "បានទុក «{name}»": { 'zh-CN': "已添加「{name}」", en: "“{name}” added" },
  "បានលុប «{name}»": { 'zh-CN': "已删除「{name}」", en: "“{name}” deleted" },
  "បានកែជា «{name}»": { 'zh-CN': "已改为「{name}」", en: "Changed to “{name}”" },
  "បានបន្ថែមប្រអប់ «{name}»": { 'zh-CN': "已添加字段「{name}」", en: "Field “{name}” added" },
  "បានដកប្រអប់ «{name}»": { 'zh-CN': "已移除字段「{name}」", en: "Field “{name}” removed" },
  "បានផុស «{name}»។ បន្តដាក់រូបថ្មី។": { 'zh-CN': "已发布「{name}」。请继续添加新图片。", en: "“{name}” is posted. Add photos for the next one." },
  "មិនអាចរក្សាទុកជម្រើសបានទេ។": { 'zh-CN': "无法保存选项。", en: "Could not save the choices." },
  "ការភ្ជាប់": { 'zh-CN': "连接方式", en: "Connection" },
  "រហូតដល់ ១០ រូប": { 'zh-CN': "最多 10 张", en: "Up to 10 photos" },
  "រូបមេ": { 'zh-CN': "主图", en: "Main photo" },
  "អូសដើម្បីប្តូរលំដាប់ ចុចដើម្បីធ្វើជារូបមេ": { 'zh-CN': "拖动可调整顺序，点击可设为主图", en: "Drag to reorder, click to make it the main photo" },
  "កំណត់ជារូបមេ": { 'zh-CN': "设为主图", en: "Make main photo" },
  // Admin › ទំព័រដើម › ប្រភេទ
  "ឈ្មោះប្រភេទរងថ្មី": { 'zh-CN': "新子分类名称", en: "New sub-category name" },
  "ឈ្មោះថ្មី ក្នុង {name}": { 'zh-CN': "{name} 下的新名称", en: "New name in {name}" },
  "កំពុងបញ្ជូនរូប…": { 'zh-CN': "正在上传图片…", en: "Sending picture…" },
  "លុប «{name}»?": { 'zh-CN': "删除「{name}」？", en: "Delete “{name}”?" },
  "មាន «{name}» រួចហើយ": { 'zh-CN': "「{name}」已存在", en: "“{name}” already exists" },
  "មានទំនិញ {count} ក្នុងប្រភេទនេះ។ ទំនិញមិនលុបទេ វានឹងចូលក្នុង «ផ្សេងៗ» ដោយខ្លួនឯង។": { 'zh-CN': "此分类有 {count} 件商品。商品不会被删除，将自动归入「其他配件」。", en: "This category has {count} items. They are not deleted and move to “Other Accessories” by themselves." },
  "«ផ្សេងៗ» មានទំនិញ {count} មិនទាន់លុបបានទេ។": { 'zh-CN': "「其他配件」还有 {count} 件商品，暂时不能删除。", en: "“Other Accessories” still has {count} items, so it cannot be deleted yet." },
  "គ្មានទំនិញក្នុងប្រភេទនេះទេ។": { 'zh-CN': "此分类没有商品。", en: "There are no items in this category." },
  "សរុប": { 'zh-CN': "合计", en: "Total" },
  "ដកចេញពីបញ្ជីរក្សាទុក": { 'zh-CN': "从收藏中移除", en: "Remove from saved" },
  "បានដកចេញពីបញ្ជីរក្សាទុក": { 'zh-CN': "已从收藏中移除", en: "Removed from saved" },
  "មិនអាចរក្សាទុកបានទេ។ សូមព្យាយាមម្តងទៀត។": { 'zh-CN': "无法收藏，请重试。", en: "Couldn't save. Try again." },
  "ទិដ្ឋភាពទូទៅ": { 'zh-CN': "概览", en: "Overview" },
  "សុវត្ថិភាព": { 'zh-CN': "安全", en: "Security" },
  "ចាកចេញ": { 'zh-CN': "退出登录", en: "Log out" },
  "កែប្រវត្តិរូប": { 'zh-CN': "编辑资料", en: "Edit profile" },
  "កំពុងដំណើរការ": { 'zh-CN': "进行中", en: "In progress" },
  "ការបញ្ជាទិញថ្មីៗ": { 'zh-CN': "最近订单", en: "Recent orders" },
  "បានរក្សាទុកថ្មីៗ": { 'zh-CN': "最近收藏", en: "Recently saved" },
  "មើលទាំងអស់": { 'zh-CN': "查看全部", en: "View all" },
  "ម៉ាស៊ីនរបស់អ្នក": { 'zh-CN': "您的设备", en: "Your device" },
  "ប្រភេទស្គ្រីន": { 'zh-CN': "贴膜类型", en: "Film type" },
  "គុណភាព": { 'zh-CN': "质量", en: "Quality" },
  "ធម្មតា": { 'zh-CN': "普通", en: "Standard" },
  "ល្អ (Premium)": { 'zh-CN': "优质", en: "Premium" },
  "ឧបករណ៍": { 'zh-CN': "设备", en: "Device" },
  "ផុស Screen": { 'zh-CN': "发布屏幕膜", en: "Post a screen film" },
  "ទំហំផ្សេង": { 'zh-CN': "其他尺寸", en: "Other size" },
  "ម៉ូដែលដែលមានស្រាប់": { 'zh-CN': "现货型号", en: "Models in stock" },
  "ឧ. បិទស្គ្រីន Laptop Matte": { 'zh-CN': "例如：笔记本磨砂屏幕膜", en: "e.g. Laptop matte screen film" },
  "សូមជ្រើសប្រភេទស្គ្រីន។": { 'zh-CN': "请选择贴膜类型。", en: "Choose the film type." },
  "សូមធីកការកាត់ យ៉ាងតិច ១។": { 'zh-CN': "请至少勾选一种裁切方式。", en: "Tick at least one cut." },
  "សូមធីកទំហំ Laptop យ៉ាងតិច ១។": { 'zh-CN': "请至少勾选一个笔记本尺寸。", en: "Tick at least one laptop size." },
  "ការកាត់": { 'zh-CN': "裁切方式", en: "Cut" },
  "ទំហំ (អ៊ីញ)": { 'zh-CN': "尺寸（英寸）", en: "Size (inches)" },
  "ទំហំស្រាប់": { 'zh-CN': "现成尺寸", en: "Ready size" },
  "កាត់តាមតម្រូវ": { 'zh-CN': "定制裁切", en: "Cut to fit" },
  "ការបញ្ជាទិញ និងសំណើតថ្លៃ": { 'zh-CN': "订单与议价", en: "Orders and offers" },
  "ទំនិញដែលអ្នកទិញនឹងបង្ហាញនៅទីនេះ។": { 'zh-CN': "您购买的商品会显示在这里。", en: "Items you buy will show up here." },
  "ស្វែងរកទំនិញ": { 'zh-CN': "浏览商品", en: "Browse items" },
  "មិនអាចផ្ទុកការបញ្ជាទិញបានទេ។": { 'zh-CN': "无法加载订单。", en: "Couldn't load orders." },
  "ប្ដូររូបគម្រប": { 'zh-CN': "更换封面", en: "Change cover" },
  "រង់ចាំ": { 'zh-CN': "待处理", en: "Pending" },
  "បានបង់ប្រាក់": { 'zh-CN': "已付款", en: "Paid" },
  "កំពុងរៀបចំ": { 'zh-CN': "备货中", en: "Processing" },
  "កំពុងដឹក": { 'zh-CN': "配送中", en: "Shipping" },
  "បានទទួល": { 'zh-CN': "已收货", en: "Delivered" },
  "បានលុបចោល": { 'zh-CN': "已取消", en: "Cancelled" },
  "មុខងារនេះសម្រាប់អ្នកគ្រប់គ្រងប៉ុណ្ណោះ។": { 'zh-CN': "此功能仅限管理员使用。", en: "This feature is for Admins only." },
  "មិនអាចចម្លងលេខសម្គាល់ទំនិញបានទេ។": { 'zh-CN': "无法复制商品 ID。", en: "Could not copy Product ID." },
  "សូមជ្រើសរើសរូបភាព Story។": { 'zh-CN': "请选择动态图片。", en: "Please select a Story image." },
  "សូមប្រើរូប JPG, PNG ឬ WEBP ដែលមានទំហំមិនលើស 20MB។": { 'zh-CN': "请使用不超过 20MB 的 JPG、PNG 或 WEBP 图片。", en: "Use a JPG, PNG, or WEBP image no larger than 20MB." },
  "សូមជ្រើសរើសរូបភាពជាមុនសិន។": { 'zh-CN': "请先选择图片。", en: "Please select an image first." },
  "មិនមានលេខសម្គាល់ទំនិញទេ។": { 'zh-CN': "缺少商品 ID。", en: "Product ID is missing." },
  "Google Maps តំណ មិនត្រឹមត្រូវ។": { 'zh-CN': "Google Maps 链接无效。", en: "The Google Maps link is invalid." },
  "បើកផែនទី": { 'zh-CN': "打开地图", en: "Open map" },
  "បានចម្លង តំណ រួចរាល់!": { 'zh-CN': "链接已复制！", en: "Link copied!" },
  "បានរក្សាទុកប្រកាស!": { 'zh-CN': "帖子已保存！", en: "Post saved!" },
  "បានផ្ញើរបាយការណ៍ទៅអ្នកគ្រប់គ្រងរួចរាល់។": { 'zh-CN': "举报已发送给管理员。", en: "Report sent to Admin." },
  "បានផ្ញើការវាយតម្លៃរួចរាល់។": { 'zh-CN': "评价已提交。", en: "Review submitted." },
  "មិនមានព័ត៌មានហាងនេះទេ។": { 'zh-CN': "未找到该店铺信息。", en: "Shop information is unavailable." },
  "សូមប្រើ JPG / PNG / WEBP មិនលើស ២០MB ក្នុងមួយរូប។": { 'zh-CN': "请使用 JPG、PNG 或 WEBP 图片，每张不超过 20MB。", en: "Use JPG, PNG, or WEBP images up to 20MB each." },
  "បានរក្សាទុកការកែប្រែផលិតផល។": { 'zh-CN': "商品修改已保存。", en: "Product changes saved." },
  "ហាងនេះត្រូវបានបិទដោយអ្នកគ្រប់គ្រង។": { 'zh-CN': "该店铺已被管理员停用。", en: "This shop has been disabled by Admin." },
  "សូមប្រើ JPG, PNG ឬ WEBP ប៉ុណ្ណោះ។": { 'zh-CN': "仅支持 JPG、PNG 或 WEBP 格式。", en: "Only JPG, PNG, or WEBP files are allowed." },
  "រូបភាពនីមួយៗមិនអាចធំជាង 20MB បានទេ។": { 'zh-CN': "每张图片不能超过 20MB。", en: "Each image must be no larger than 20MB." },
  "អាចដាក់រូបភាពបានអតិបរមា ១០ រូប។": { 'zh-CN': "最多可上传 10 张图片。", en: "You can upload up to 10 images." },
  "បានដកទីតាំងលំនាំដើមចេញ។": { 'zh-CN': "默认位置已移除。", en: "Default location removed." },
  "សូមជ្រើសរើសទីតាំងដល់កម្រិតភូមិជាមុនសិន។": { 'zh-CN': "请先选择到村级的位置。", en: "Please select a location down to the village level first." },
  "បានរក្សាទុកទីតាំងលំនាំដើមជោគជ័យ!": { 'zh-CN': "默认位置保存成功！", en: "Default location saved successfully!" },
  "បានរក្សាទុក ជម្រើស។": { 'zh-CN': "变体已保存。", en: "Variant saved." },
  "សូមបញ្ចូលឈ្មោះ ជម្រើស និងតម្លៃលក់។": { 'zh-CN': "请输入变体名称和售价。", en: "Enter the variant name and selling price." },
  "ទំនិញនេះអស់ស្តុកហើយ។": { 'zh-CN': "该商品已售罄。", en: "This product is out of stock." },
  "សូមចូលគណនី Houtly ជាមុនសិន។": { 'zh-CN': "请先登录 Houtly 账户。", en: "Please sign in to your Houtly account first." },
  "បានចាកចេញពីគណនីរួចរាល់។": { 'zh-CN': "已成功退出账户。", en: "Signed out successfully." },
  "បានចូលគណនីជោគជ័យ!": { 'zh-CN': "登录成功！", en: "Signed in successfully!" },
  "បានរក្សាទុកទំនិញជោគជ័យ!": { 'zh-CN': "商品保存成功！", en: "Product saved successfully!" },
  "បានលុបទំនិញរួចរាល់។": { 'zh-CN': "商品已删除。", en: "Product deleted." },
  "បានផ្ញើសំណើតម្លៃជោគជ័យ!": { 'zh-CN': "报价请求已发送！", en: "Price request sent successfully!" },
  "បានដាក់ពាក្យស្នើសុំអ្នកលក់ជោគជ័យ!": { 'zh-CN': "卖家申请已提交！", en: "Seller application submitted successfully!" },
  "បានរក្សាទុកព័ត៌មានប្រវត្តិរូបជោគជ័យ!": { 'zh-CN': "个人资料保存成功！", en: "Profile saved successfully!" },
  "បានប្ដូររូបភាពប្រវត្តិរូបជោគជ័យ!": { 'zh-CN': "头像更换成功！", en: "Profile photo updated successfully!" },
  "ព័ត៌មានបន្ថែមមិនត្រឹមត្រូវទេ។": { 'zh-CN': "补充信息无效。", en: "Additional information is invalid." },
  "បានកែប្រែប្រកាសជោគជ័យ។": { 'zh-CN': "帖子更新成功。", en: "Post updated successfully." },
  "បានផ្ញើ OTP តាម Telegram។": { 'zh-CN': "验证码已通过 Telegram 发送。", en: "OTP sent via Telegram." },
  "បានប្ដូរពាក្យសម្ងាត់ជោគជ័យ!": { 'zh-CN': "密码修改成功！", en: "Password changed successfully!" },
  "បានសង្គ្រោះពាក្យសម្ងាត់ជោគជ័យ។ សូមចូលគណនីម្ដងទៀត។": { 'zh-CN': "密码重置成功。请重新登录。", en: "Password reset successfully. Please sign in again." },
  "បានធ្វើបច្ចុប្បន្នភាពសំណើតម្លៃ។": { 'zh-CN': "报价请求已更新。", en: "Price request updated." },
  "បានធ្វើបច្ចុប្បន្នភាពការបញ្ជាទិញ។": { 'zh-CN': "订单已更新。", en: "Order updated." },
  "បានរក្សាទុកព័ត៌មានហាង។": { 'zh-CN': "店铺信息已保存。", en: "Shop information saved." },
  "បានរក្សាទុក Brand ជោគជ័យ!": { 'zh-CN': "品牌保存成功！", en: "Brand saved successfully!" },
  "បានបង្កើតផលិតផលអ្នកផ្គត់ផ្គង់ជោគជ័យ។": { 'zh-CN': "供应商商品创建成功。", en: "Supplier product created successfully." },
  "បានធ្វើបច្ចុប្បន្នភាពពាក្យស្នើសុំ។": { 'zh-CN': "申请已更新。", en: "Application updated." },
  "មិនអាចភ្ជាប់ប្រព័ន្ធបានទេ៖ ": { 'zh-CN': "系统连接失败：", en: "Could not connect to the system: " },
  "មិនអាចទាញការកំណត់ប្រព័ន្ធបានទេ៖ ": { 'zh-CN': "无法加载系统设置：", en: "Could not load system settings: " },
  "មិនអាចផ្ទុក Dashboard៖ ": { 'zh-CN': "无法加载控制面板：", en: "Could not load dashboard: " },
  "មិនអាចផ្ទុកអ្នកគ្រប់គ្រង៖ ": { 'zh-CN': "无法加载管理后台：", en: "Could not load Admin: " },
  "មិនអាចទាញយកការងារបានទេ៖ ": { 'zh-CN': "无法加载职位：", en: "Could not load jobs: " },
  "មិនអាចទាញយកប្រកាសបានទេ៖ ": { 'zh-CN': "无法加载帖子：", en: "Could not load posts: " },
  "មូលហេតុ": { 'zh-CN': "原因", en: "Reason" },
  "យល់ព្រម": { 'zh-CN': "确认", en: "Confirm" },
  "ផ្ញើរបាយការណ៍": { 'zh-CN': "提交举报", en: "Submit report" },
  "សរសេរមូលហេតុនៅទីនេះ...": { 'zh-CN': "请在此填写原因...", en: "Write the reason here..." },
  "បញ្ជាក់សកម្មភាព": { 'zh-CN': "确认操作", en: "Confirm action" },
  "បិទ": { 'zh-CN': "关闭", en: "Close" },
  "ទិញឥឡូវនេះ": { 'zh-CN': "立即购买", en: "Buy now" },
  "មិនបានបញ្ជាក់": { 'zh-CN': "未注明", en: "Not specified" },
  "រក្សាទុករូបភាព": { 'zh-CN': "保存图片", en: "Save image" },
  "ពង្រីករូបភាព": { 'zh-CN': "放大图片", en: "Zoom image" },
  "ចូលគណនី និងទិញទំនិញពីហាងនេះ ដើម្បីអាចវាយតម្លៃអ្នកលក់បាន។": { 'zh-CN': "请登录并购买该店铺的商品后，才能评价卖家。", en: "Sign in and purchase from this shop to review the seller." },
  "ចូលគណនី": { 'zh-CN': "登录", en: "Sign in" },
  "ការវាយតម្លៃផ្កាយ": { 'zh-CN': "星级评价", en: "Star rating" },
  "សរសេរអំពីគុណភាពទំនិញ និងសេវាកម្មរបស់ហាង...": { 'zh-CN': "请描述商品质量和店铺服务...", en: "Describe the product quality and shop service..." },
  "អ្នកបានវាយតម្លៃការបញ្ជាទិញដែលមានរួចហើយ។": { 'zh-CN': "您已评价过现有订单。", en: "You have already reviewed an existing order." },
  "អាចវាយតម្លៃបានក្រោយពេលការបញ្ជាទិញពីហាងនេះត្រូវបានបញ្ចប់។": { 'zh-CN': "该店铺订单完成后即可评价。", en: "You can review after an order from this shop is completed." },
  "ទំនិញ": { 'zh-CN': "商品", en: "Product" },
  "សំណើតថ្លៃ": { 'zh-CN': "议价请求", en: "Price offer" },
  "អ្នកលក់": { 'zh-CN': "卖家", en: "Seller" },
  "អ្នកលក់បានផ្ទៀងផ្ទាត់": { 'zh-CN': "已认证卖家", en: "Verified seller" },
  "ប្រភេទ": { 'zh-CN': "类别", en: "Category" },
  "ស្ថានភាព": { 'zh-CN': "状态", en: "Condition" },
  "កាលបរិច្ឆេទបង្ហោះ": { 'zh-CN': "发布日期", en: "Date posted" },
  "រូបភាពផលិតផល": { 'zh-CN': "商品图片", en: "Product image" },
  "ហាងអ្នកលក់": { 'zh-CN': "卖家店铺", en: "Seller shop" },
  "ទាំងអស់": { 'zh-CN': "全部", en: "All" },
  "គ្រប់ផ្នែករង": { 'zh-CN': "所有子类别", en: "All subcategories" },
  "ស្តុក ": { 'zh-CN': "库存 ", en: "In stock " },
  "អស់ស្តុក": { 'zh-CN': "缺货", en: "Out of stock" },
  "កែប្រែ": { 'zh-CN': "编辑", en: "Edit" },
  "បង្ហាញផលិតផលនៅលើហាង": { 'zh-CN': "在店铺中显示商品", en: "Show product in shop" },
  "កំពុងផ្ទុកព័ត៌មានហាង": { 'zh-CN': "正在加载店铺信息", en: "Loading shop information" },
  "មិនទាន់មានពិន្ទុ": { 'zh-CN': "暂无评分", en: "Not rated yet" },
  "មុខទំនិញ": { 'zh-CN': "件商品", en: "products" },
  "ពិនិត្យ": { 'zh-CN': "条评价", en: "reviews" },
  "ស្វែងរកទំនិញក្នុងហាង": { 'zh-CN': "搜索店铺商品", en: "Search shop products" },
  "ស្វែងរកក្នុងហាងនេះ...": { 'zh-CN': "搜索此店铺...", en: "Search this shop..." },
  "មិនអាចផ្ទុកទំនិញបន្ថែមបានទេ។ សូមព្យាយាមម្តងទៀត។": { 'zh-CN': "无法加载更多商品。请重试。", en: "Could not load more products. Please try again." },
  "មិនទាន់មានការបញ្ជាទិញ។": { 'zh-CN': "暂无订单。", en: "No orders yet." },
  "មិនទាន់មានសំណើតម្លៃ។": { 'zh-CN': "暂无报价请求。", en: "No price offers yet." },
  "ស្វែងរកប្រកាស...": { 'zh-CN': "搜索帖子...", en: "Search posts..." },
  "មុខតំណែង / Job Title": { 'zh-CN': "职位名称", en: "Job title" },
  "ចំណងជើងអចលនទ្រព្យ": { 'zh-CN': "房产标题", en: "Property title" },
  "ចំនួនត្រូវជ្រើសរើស": { 'zh-CN': "招聘人数", en: "Number of vacancies" },
  "ប្រភេទការងារ": { 'zh-CN': "工作类型", en: "Employment type" },
  "ប្រាក់ខែចាប់ពី (USD)": { 'zh-CN': "最低薪资 (USD)", en: "Salary from (USD)" },
  "ប្រាក់ខែដល់ (USD)": { 'zh-CN': "最高薪资 (USD)", en: "Salary up to (USD)" },
  "ជំនាញ (បំបែកដោយក្បៀស)": { 'zh-CN': "技能（用逗号分隔）", en: "Skills (comma-separated)" },
  "ភាសា (បំបែកដោយក្បៀស)": { 'zh-CN': "语言（用逗号分隔）", en: "Languages (comma-separated)" },
  "អត្ថប្រយោជន៍ (បំបែកដោយក្បៀស)": { 'zh-CN': "福利（用逗号分隔）", en: "Benefits (comma-separated)" },
  "មិនទាន់មានរូបភាព": { 'zh-CN': "暂无图片", en: "No images yet" },
  "រក្សារូបនេះ": { 'zh-CN': "保留此图片", en: "Keep this image" },
  "ជ្រើសរើសរូបថ្មី (JPG / PNG / WEBP · 20MB)": { 'zh-CN': "选择新图片（JPG / PNG / WEBP · 20MB）", en: "Choose new image (JPG / PNG / WEBP · 20MB)" },
  "ប្រចាំថ្ងៃ": { 'zh-CN': "每日", en: "Daily" },
  "ប្រចាំឆ្នាំ": { 'zh-CN': "每年", en: "Yearly" },
  "ប្រភេទអចលនទ្រព្យលម្អិត": { 'zh-CN': "详细房产类型", en: "Detailed property type" },
  "កុំព្យូទ័រ (Computers)": { 'zh-CN': "电脑", en: "Computers" },
  "គ្រឿងបន្លាស់កុំព្យូទ័រ (Accessories)": { 'zh-CN': "电脑配件", en: "Computer accessories" },
  "ទូរស័ព្ទ & អេឡិចត្រូនិក": { 'zh-CN': "手机与电子产品", en: "Phones & electronics" },
  "រថយន្ត & ម៉ូតូ": { 'zh-CN': "汽车与摩托车", en: "Cars & motorbikes" },
  "អចលនទ្រព្យ": { 'zh-CN': "房地产", en: "Real estate" },
  "សម្លៀកបំពាក់": { 'zh-CN': "服装", en: "Fashion" },
  "គ្រឿងសង្ហារិម": { 'zh-CN': "家具", en: "Furniture" },
  "ភ្នំពេញ": { 'zh-CN': "金边", en: "Phnom Penh" },
  "សមាជិក Houtly": { 'zh-CN': "Houtly 会员", en: "Houtly member" },
  "អ្នកគ្រប់គ្រង": { 'zh-CN': "管理员", en: "Administrator" },
  "អ្នកលក់ទូទៅ": { 'zh-CN': "普通卖家", en: "Regular seller" },
  "មើលស្ថានភាពហាង": { 'zh-CN': "查看店铺状态", en: "View shop status" },
  "បើកហាងលក់នៅ Houtly": { 'zh-CN': "在 Houtly 开设店铺", en: "Open a shop on Houtly" },
  "មិនទាន់មានសំណើតថ្លៃទេ": { 'zh-CN': "暂无议价请求", en: "No price offers yet" },
  "មិនទាន់មានការបញ្ជាទិញទេ": { 'zh-CN': "暂无订单", en: "No orders yet" },
  "ទទួលយក": { 'zh-CN': "接受", en: "Accept" },
  "បដិសេធ": { 'zh-CN': "拒绝", en: "Reject" },
  "ដឹកជញ្ជូន": { 'zh-CN': "发货", en: "Ship" },
  "បញ្ចប់": { 'zh-CN': "完成", en: "Complete" },
  "អ្នកទិញ": { 'zh-CN': "买家", en: "Buyer" },
  "ប្រវត្តិការបញ្ជាទិញ": { 'zh-CN': "订单历史", en: "Order history" },
  "ប្រវត្តិសំណើតថ្លៃ": { 'zh-CN': "报价请求历史", en: "Price offer history" },
  "មើលបន្ថែម": { 'zh-CN': "View more", en: "View more" },
  "ស្នើ": { 'zh-CN': "报价", en: "Offer" },
  "មុខ": { 'zh-CN': "件", en: "items" },
  "ការបញ្ជាទិញ": { 'zh-CN': "订单", en: "Orders" },
  "សំណើ": { 'zh-CN': "请求", en: "Offers" },
  "មើលស្ថានភាព": { 'zh-CN': "查看状态", en: "View status" },
  "កំពុងផ្ទុកព័ត៌មាន": { 'zh-CN': "正在加载信息", en: "Loading information" },
  "មិនទាន់មានទំនិញទេ": { 'zh-CN': "暂无商品", en: "No products yet" },
  "មិនមានទិន្នន័យទេ": { 'zh-CN': "暂无数据", en: "No data available" },
  "ព្យាយាមម្តងទៀត": { 'zh-CN': "请重试", en: "Try again" },
  "ផ្ទុកបន្ថែម": { 'zh-CN': "加载更多", en: "Load more" },
  "សូមជ្រើសរើសទីតាំងរហូតដល់កម្រិតភូមិ។": { 'zh-CN': "请选择到村级的位置。", en: "Please select a location down to the village level." },
  "សូមជ្រើសរើសទីតាំងដល់កម្រិតភូមិ។": { 'zh-CN': "请选择到村级的位置。", en: "Please select a location down to the village level." },
  "បានទាញ និងរក្សាទុករូប ": { 'zh-CN': "已下载并保存图片 ", en: "Downloaded and saved image " },
  "មិនអាចកំណត់ទំនិញសម្រាប់សំណើតម្លៃបានទេ។": { 'zh-CN': "无法为报价请求指定商品。", en: "Could not select a product for the price offer." },
  "សូមជ្រើសរើសឯកសាររូបភាព។": { 'zh-CN': "请选择图片文件。", en: "Please select an image file." },
  "បានបង្កើតគណនី។ សូមពិនិត្យ Email ឬ SMS ដើម្បីផ្ទៀងផ្ទាត់ មុនចូលប្រើ។": { 'zh-CN': "账户创建成功。请先检查电子邮件或短信并完成验证，然后再登录。", en: "Account created. Check your email or SMS and verify before signing in." },
  "បានចូលគណនី ប៉ុន្តែព័ត៌មានប្រវត្តិរូបមិនទាន់អាចទាញបានទេ។": { 'zh-CN': "登录成功，但暂时无法加载个人资料。", en: "Signed in, but profile information could not be loaded yet." },
  "រូបភាពនីមួយៗមិនអាចធំជាង ២០MB បានទេ។": { 'zh-CN': "每张图片不能超过 20MB。", en: "Each image must not exceed 20MB." },
  "អាចដាក់រូបភាពបានអតិបរមា ១០ រូបប៉ុណ្ណោះ។": { 'zh-CN': "最多只能上传 10 张图片。", en: "You can upload a maximum of 10 images." },
  "សូមប្រើ JPG / PNG / WEBP ហើយរូបនីមួយៗមិនលើស ២០MB។": { 'zh-CN': "请使用 JPG、PNG 或 WEBP 格式，每张图片不超过 20MB。", en: "Use JPG, PNG, or WEBP images up to 20MB each." },
  "បានភ្ជាប់ Telegram Login ជាមួយគណនីនេះរួចរាល់។": { 'zh-CN': "Telegram 登录已成功关联到此账户。", en: "Telegram Login is now linked to this account." },
  "YouTube Video តំណ មិនត្រឹមត្រូវទេ។": { 'zh-CN': "YouTube 视频链接无效。", en: "The YouTube video link is invalid." },
  "បានបង្កើតតំណភ្ជាប់ Telegram។": { 'zh-CN': "Telegram 链接已创建。", en: "Telegram link created." },
  "បានស្នើសុំ OTP សង្គ្រោះតាម Telegram។": { 'zh-CN': "已通过 Telegram 请求恢复验证码。", en: "Recovery OTP requested via Telegram." },
  "កំពុងផ្ទុកទំនិញ...": { 'zh-CN': "正在加载商品...", en: "Loading products..." },
  "មិនអាចផុសរូបភាពបានទេ។": { 'zh-CN': "无法发布图片。", en: "Could not post the image." },
  "មិនអាចបើកព័ត៌មានប្រកាសបានទេ។": { 'zh-CN': "无法打开帖子详情。", en: "Could not open listing details." },
  "បានរក្សាទុក": { 'zh-CN': "已收藏", en: "Saved" },
  "មិនអាចរក្សាទុកបានទេ។": { 'zh-CN': "无法保存。", en: "Could not save." },
  "រាយការណ៍ប្រកាស": { 'zh-CN': "举报帖子", en: "Report post" },
  "សូមបញ្ជាក់មូលហេតុដែលអ្នកចង់រាយការណ៍ ដើម្បីឱ្យអ្នកគ្រប់គ្រងអាចពិនិត្យបានត្រឹមត្រូវ។": { 'zh-CN': "请说明举报原因，以便管理员准确审核。", en: "Explain why you are reporting this so Admin can review it properly." },
  "ឧ. ព័ត៌មានមិនត្រឹមត្រូវ ឬសង្ស័យថាបោកប្រាស់...": { 'zh-CN': "例如：信息不实或疑似诈骗...", en: "E.g. incorrect information or suspected fraud..." },
  "មិនអាចរាយការណ៍បានទេ។": { 'zh-CN': "无法提交举报。", en: "Could not submit the report." },
  "មិនអាចផ្ញើការវាយតម្លៃបានទេ។": { 'zh-CN': "无法提交评价。", en: "Could not submit the review." },
  "មិនអាចរក្សាទុកផលិតផលបានទេ។": { 'zh-CN': "无法保存商品。", en: "Could not save the product." },
  "មិនអាចដកទីតាំងលំនាំដើមបានទេ។": { 'zh-CN': "无法移除默认位置。", en: "Could not remove the default location." },
  "មិនអាចរក្សាទុកទីតាំងលំនាំដើមបានទេ។": { 'zh-CN': "无法保存默认位置。", en: "Could not save the default location." },
  "មិនអាចផ្ទុកទីតាំងកម្ពុជាបានទេ។": { 'zh-CN': "无法加载柬埔寨地区位置。", en: "Could not load Cambodia locations." },
  "មិនអាចបង្ហោះប្រកាសបានទេ។": { 'zh-CN': "无法发布帖子。", en: "Could not publish the listing." },
  "មិនអាចផ្ទុកផលិតផលបានទេ។": { 'zh-CN': "无法加载商品。", en: "Could not load products." },
  "មិនអាចរក្សាទុក ជម្រើស បានទេ។": { 'zh-CN': "无法保存变体。", en: "Could not save the variant." },
  "មិនអាចបន្ថែម ជម្រើស បានទេ។": { 'zh-CN': "无法添加变体。", en: "Could not add the variant." },
  "រក្សាទុកផលិតផល": { 'zh-CN': "保存商品", en: "Save product" },
  "មិនអាចរក្សាទុកព័ត៌មានហាងបានទេ។": { 'zh-CN': "无法保存店铺信息。", en: "Could not save shop information." },
  "មិនអាចឆាតជាមួយអ្នកផុសបានទេ។": { 'zh-CN': "无法与发布者聊天。", en: "Could not chat with the poster." },
  "មិនអាចឆាតជាមួយហាងបានទេ។": { 'zh-CN': "无法与店铺聊天。", en: "Could not chat with the shop." },
  "បានទទួលការបញ្ជាទិញ។ ស្ថានភាពទូទាត់កំពុងរង់ចាំការផ្ទៀងផ្ទាត់។": { 'zh-CN': "订单已收到。付款状态正在等待确认。", en: "Order received. Payment status is pending verification." },
  "បានបញ្ជាទិញជោគជ័យ!": { 'zh-CN': "下单成功！", en: "Order placed successfully!" },
  "មិនអាចចូលតាម Telegram បានទេ។": { 'zh-CN': "无法通过 Telegram 登录。", en: "Could not sign in with Telegram." },
  "មិនអាចភ្ជាប់ Telegram បានទេ។": { 'zh-CN': "无法连接 Telegram。", en: "Could not connect to Telegram." },
  "មិនអាចចូលគណនីបានទេ។": { 'zh-CN': "无法登录账户。", en: "Could not sign in." },
  "មិនអាចរក្សាទុកទំនិញបានទេ។": { 'zh-CN': "无法保存商品。", en: "Could not save the item." },
  "លុបទំនិញ": { 'zh-CN': "删除商品", en: "Delete product" },
  "តើអ្នកពិតជាចង់លុបទំនិញនេះមែនទេ? សកម្មភាពនេះមិនអាចត្រឡប់ក្រោយបានទេ។": { 'zh-CN': "确定要删除此商品吗？此操作无法撤销。", en: "Are you sure you want to delete this product? This action cannot be undone." },
  "មិនអាចផ្ញើសំណើតម្លៃបានទេ។": { 'zh-CN': "无法发送报价请求。", en: "Could not send the price offer." },
  "មិនអាចដាក់ពាក្យបានទេ។": { 'zh-CN': "无法提交申请。", en: "Could not submit the application." },
  "មិនអាចរក្សាទុកប្រវត្តិរូបបានទេ។": { 'zh-CN': "无法保存个人资料。", en: "Could not save the profile." },
  "មិនអាចបង្ហោះរូបភាពបានទេ។": { 'zh-CN': "无法上传图片。", en: "Could not upload the image." },
  "លុបប្រកាស": { 'zh-CN': "删除帖子", en: "Delete listing" },
  "បន្តសុពលភាពប្រកាស": { 'zh-CN': "续期帖子", en: "Renew listing" },
  "បញ្ចប់សុពលភាពប្រកាស": { 'zh-CN': "结束帖子有效期", en: "End listing" },
  "តើអ្នកចង់បន្តសកម្មភាពនេះមែនទេ?": { 'zh-CN': "确定要继续此操作吗？", en: "Do you want to continue this action?" },
  "បញ្ជាក់": { 'zh-CN': "确认", en: "Confirm" },
  "ប្រកាសនេះមានប្រវត្តិលក់ ដូច្នេះបានដាក់ Archive។": { 'zh-CN': "此帖子有销售记录，因此已归档。", en: "This listing has sales history, so it was archived." },
  "បានលុបប្រកាសរួចរាល់។": { 'zh-CN': "帖子已删除。", en: "Listing deleted." },
  "បានបន្តសុពលភាពប្រកាសជោគជ័យ។": { 'zh-CN': "帖子续期成功。", en: "Listing renewed successfully." },
  "បានបញ្ចប់សុពលភាពប្រកាស។": { 'zh-CN': "帖子有效期已结束。", en: "Listing has expired." },
  "មិនអាចធ្វើសកម្មភាពបានទេ។": { 'zh-CN': "无法执行此操作。", en: "Could not complete the action." },
  "មិនអាចកែប្រែប្រកាសបានទេ។": { 'zh-CN': "无法编辑帖子。", en: "Could not edit the listing." },
  "មិនអាចផ្ញើ OTP បានទេ។": { 'zh-CN': "无法发送验证码。", en: "Could not send the OTP." },
  "មិនអាចកែស្ថានភាពសំណើបានទេ។": { 'zh-CN': "无法更新请求状态。", en: "Could not update the request status." },
  "មិនអាចកែស្ថានភាពការបញ្ជាទិញបានទេ។": { 'zh-CN': "无法更新订单状态。", en: "Could not update the order status." },
  "ស្ថានភាពបច្ចុប្បន្ន៖ការថែទាំ": { 'zh-CN': "当前状态：维护中", en: "Current status: Maintenance" },
  "ស្ថានភាពបច្ចុប្បន្ន៖ កំពុងដំណើរការ": { 'zh-CN': "当前状态：运行中", en: "Current status: Operational" },
  "បានរក្សាទុកការកំណត់ការថែទាំ។": { 'zh-CN': "维护设置已保存。", en: "Maintenance settings saved." },
  "មិនអាចរក្សាទុកការកំណត់ការថែទាំបានទេ។": { 'zh-CN': "无法保存维护设置。", en: "Could not save maintenance settings." },
  "មិនអាចនាំចូលផលិតផលបានទេ។": { 'zh-CN': "无法导入商品。", en: "Could not import products." },
  "មិនអាចស្វែងរករូបបានទេ។": { 'zh-CN': "无法搜索图片。", en: "Could not search for images." },
  "មិនអាចរក្សាទុកការសម្រេចបានទេ។": { 'zh-CN': "无法保存审核决定。", en: "Could not save the decision." },
  "មិនអាចបង្កើតផលិតផលបានទេ។": { 'zh-CN': "无法创建商品。", en: "Could not create the product." },
  "ផលិតផលមានប្រវត្តិបញ្ជាទិញ ដូច្នេះបានលាក់ជំនួសការលុប។": { 'zh-CN': "该商品有订单记录，因此已隐藏而非删除。", en: "This product has order history, so it was hidden instead of deleted." },
  "បានលុបផលិតផលរួចរាល់។": { 'zh-CN': "商品已删除。", en: "Product deleted." },
  "មិនអាចលុបផលិតផលបានទេ។": { 'zh-CN': "无法删除商品。", en: "Could not delete the product." },
  "មិនអាចពិនិត្យពាក្យស្នើសុំបានទេ។": { 'zh-CN': "无法审核申请。", en: "Could not review the application." },
  "ទំនិញដែលបានរក្សាទុក": { 'zh-CN': "已收藏商品", en: "Saved items" },
  "តម្រងទំនិញ": { 'zh-CN': "商品筛选", en: "Product filters" },
  "ការងារទាំងអស់": { 'zh-CN': "所有职位", en: "All jobs" },
  "ការិយាល័យ និង រដ្ឋបាល": { 'zh-CN': "办公室与行政", en: "Office & Administration" },
  "លក់ និង ទីផ្សារ": { 'zh-CN': "销售与市场营销", en: "Sales & Marketing" },
  "ភោជនីយដ្ឋាន និង សណ្ឋាគារ": { 'zh-CN': "餐饮与酒店", en: "Restaurant & Hotel" },
  "សំណង់ និង វិស្វកម្ម": { 'zh-CN': "建筑与工程", en: "Construction & Engineering" },
  "អប់រំ": { 'zh-CN': "教育", en: "Education" },
  "សុខាភិបាល": { 'zh-CN': "医疗保健", en: "Healthcare" },
  "រោងចក្រ និង ផលិតកម្ម": { 'zh-CN': "工厂与制造", en: "Factory & Manufacturing" },
  "កសិកម្ម": { 'zh-CN': "农业", en: "Agriculture" },
  "សម្រស់ និង សេវាកម្ម": { 'zh-CN': "美容与服务", en: "Beauty & Services" },
  "ការងារផ្សេងៗ": { 'zh-CN': "其他职位", en: "Other jobs" },
  "ប្រភេទអចលនទ្រព្យ": { 'zh-CN': "房产类别", en: "Property types" },
  "អចលនទ្រព្យទាំងអស់": { 'zh-CN': "所有房产", en: "All properties" },
  "ផ្ទះលក់": { 'zh-CN': "待售房屋", en: "Houses for sale" },
  "ផ្ទះជួល": { 'zh-CN': "出租房屋", en: "Houses for rent" },
  "ខុនដូសម្រាប់លក់": { 'zh-CN': "待售公寓", en: "Condos for sale" },
  "អាផាតមិនសម្រាប់ជួល": { 'zh-CN': "出租公寓", en: "Apartments for rent" },
  "ដីលក់": { 'zh-CN': "待售土地", en: "Land for sale" },
  "ដីសម្រាប់ជួល": { 'zh-CN': "出租土地", en: "Land for rent" },
  "អចលនទ្រព្យពាណិជ្ជកម្មសម្រាប់លក់": { 'zh-CN': "待售商业地产", en: "Commercial property for sale" },
  "អចលនទ្រព្យពាណិជ្ជកម្មសម្រាប់ជួល": { 'zh-CN': "出租商业地产", en: "Commercial property for rent" },
  "បន្ទប់ជួល": { 'zh-CN': "出租房间", en: "Rooms for rent" },
  "ត្រូវការអចលនទ្រព្យ": { 'zh-CN': "求购房产", en: "Property wanted" },
  "សេវាកម្មភ្នាក់ងារ": { 'zh-CN': "中介服务", en: "Agent services" },
  "ផ្សេងទៀត": { 'zh-CN': "其他", en: "Other" },
  "មួយទឹក / ប្រើរួច": { 'zh-CN': "二手", en: "Used" },
  "ថ្មី": { 'zh-CN': "全新", en: "New" },
  "តម្រងលក្ខណៈបច្ចេកទេស": { 'zh-CN': "规格筛选", en: "Specification filters" },
  "តម្រៀបតម្លៃ": { 'zh-CN': "价格排序", en: "Sort by price" },
  "តម្លៃទាបទៅខ្ពស់": { 'zh-CN': "价格从低到高", en: "Price: low to high" },
  "តម្លៃខ្ពស់ទៅទាប": { 'zh-CN': "价格从高到低", en: "Price: high to low" },
  "បង្ហោះថ្មីៗ": { 'zh-CN': "最新发布", en: "Newest first" },
  "រកមិនឃើញទំនិញទេ": { 'zh-CN': "未找到商品", en: "No products found" },
  "សាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។": { 'zh-CN': "请尝试其他搜索词或类别。", en: "Try another search term or category." },
  "បង្ហាញទំនិញទាំងអស់": { 'zh-CN': "显示所有商品", en: "Show all products" },
  "តម្រៀបការងារ": { 'zh-CN': "职位排序", en: "Sort jobs" },
  "មិនទាន់មានការងារបង្ហោះទេ": { 'zh-CN': "暂无职位发布", en: "No jobs posted yet" },
  "ទំព័រដើម": { 'zh-CN': "首页", en: "Home" },
  "ព័ត៌មានលម្អិត": { 'zh-CN': "详情", en: "Details" },
  "ហាង": { 'zh-CN': "店铺", en: "Shop" },
  "កែរូបគម្រប": { 'zh-CN': "编辑封面图片", en: "Edit cover photo" },
  "គណនីអ្នកប្រើប្រាស់": { 'zh-CN': "用户账户", en: "User account" },
  "ចុះឈ្មោះក្លាយជាអ្នកលក់": { 'zh-CN': "注册成为卖家", en: "Register as a seller" },
  "ផលិតផលដែលអ្នកចាប់អារម្មណ៍": { 'zh-CN': "您感兴趣的商品", en: "Products you're interested in" },
  "ការទិញ និងសំណើតថ្លៃ": { 'zh-CN': "购买与议价请求", en: "Purchases & price offers" },
  "ស្ថានភាពហាង": { 'zh-CN': "店铺状态", en: "Shop status" },
  "គ្រប់គ្រងការផ្ទៀងផ្ទាត់អ្នកលក់": { 'zh-CN': "管理卖家验证", en: "Manage seller verification" },
  "ការកំណត់គណនី": { 'zh-CN': "账户设置", en: "Account settings" },
  "ព័ត៌មានផ្ទាល់ខ្លួន": { 'zh-CN': "个人资料", en: "Personal information" },
  "សុវត្ថិភាពគណនី": { 'zh-CN': "账户安全", en: "Account security" },
  "ភ្ជាប់ Telegram, ទទួល OTP និងប្ដូរពាក្យសម្ងាត់": { 'zh-CN': "关联 Telegram、接收验证码并更改密码", en: "Connect Telegram, receive OTP and change password" },
  "កែប្រែបាន": { 'zh-CN': "可编辑", en: "Editable" },
  "ឈ្មោះពេញ": { 'zh-CN': "姓名", en: "Full name" },
  "លេខទូរស័ព្ទ": { 'zh-CN': "电话号码", en: "Phone number" },
  "PERSONAL INFORMATION": { km: "ព័ត៌មានផ្ទាល់ខ្លួន", 'zh-CN': "个人资料", en: "PERSONAL INFORMATION" },
  "ACCOUNT SECURITY": { km: "សុវត្ថិភាពគណនី", 'zh-CN': "账户安全", en: "ACCOUNT SECURITY" },
  "ACCOUNT ACTIVITY": { km: "សកម្មភាពគណនី", 'zh-CN': "账户活动", en: "ACCOUNT ACTIVITY" },
  "SELLER CENTER": { km: "មជ្ឈមណ្ឌលអ្នកលក់", 'zh-CN': "卖家中心", en: "SELLER CENTER" },
  "ADMIN CONTROL CENTER": { km: "មជ្ឈមណ្ឌលគ្រប់គ្រងអ្នកគ្រប់គ្រង", 'zh-CN': "管理控制中心", en: "ADMIN CONTROL CENTER" },
  "SMART PRODUCT GALLERY": { km: "វិចិត្រសាលផលិតផលឆ្លាតវៃ", 'zh-CN': "智能商品图库", en: "SMART PRODUCT GALLERY" },
  "OFFICIAL SHOP MANAGEMENT": { km: "ការគ្រប់គ្រងហាងផ្លូវការ", 'zh-CN': "官方店铺管理", en: "OFFICIAL SHOP MANAGEMENT" },
  "SELLER REGISTRATION": { km: "ការចុះឈ្មោះអ្នកលក់", 'zh-CN': "卖家注册", en: "SELLER REGISTRATION" },
  "SELLER STUDIO": { km: "ផ្ទាំងការងារអ្នកលក់", 'zh-CN': "卖家工作室", en: "SELLER STUDIO" },
  "ភ្ជាប់ Telegram និងប្ដូរពាក្យសម្ងាត់": { 'zh-CN': "关联 Telegram 并更改密码", en: "Connect Telegram & change password" },
  "Telegram Login មិនទាន់ភ្ជាប់": { 'zh-CN': "Telegram 登录尚未关联", en: "Telegram Login not connected" },
  "ភ្ជាប់ Telegram ID ដើម្បីចូលគណនី Houtly នៅពេលក្រោយ។": { 'zh-CN': "关联 Telegram ID，以便日后登录 Houtly 账户。", en: "Connect your Telegram ID to sign in to Houtly later." },
  "Telegram បូតមិនទាន់ភ្ជាប់": { 'zh-CN': "Telegram 机器人尚未连接", en: "Telegram Bot not connected" },
  "ភ្ជាប់បូត Chat ដើម្បីទទួល OTP និងសារសុវត្ថិភាព។": { 'zh-CN': "连接机器人聊天以接收验证码和安全通知。", en: "Connect the Bot chat to receive OTPs and security messages." },
  "បើក Telegram បូតដើម្បីចុច Start": { 'zh-CN': "打开 Telegram Bot 并点击 Start", en: "Open the Telegram Bot and press Start" },
  "ពិនិត្យស្ថានភាពឡើងវិញ": { 'zh-CN': "重新检查状态", en: "Refresh status" },
  "ផ្ញើ OTP តាម Telegram": { 'zh-CN': "通过 Telegram 发送验证码", en: "Send OTP via Telegram" },
  "OTP ៦ ខ្ទង់": { 'zh-CN': "6 位验证码", en: "6-digit OTP" },
  "បញ្ចូលលេខកូដពី Telegram": { 'zh-CN': "输入 Telegram 中的验证码", en: "Enter the code from Telegram" },
  "ពាក្យសម្ងាត់ថ្មី": { 'zh-CN': "新密码", en: "New password" },
  "យ៉ាងតិច ៨ តួអក្សរ": { 'zh-CN': "至少 8 个字符", en: "At least 8 characters" },
  "ផ្ទៀងផ្ទាត់ និងប្ដូរពាក្យសម្ងាត់": { 'zh-CN': "验证并更改密码", en: "Verify & change password" },
  "សកម្មភាព និងការគ្រប់គ្រង": { 'zh-CN': "活动与管理", en: "Activity & management" },
  "ប្រវត្តិទិញ/តថ្លៃ": { 'zh-CN': "购买/议价记录", en: "Purchase/offer history" },
  "ប្រកាសរបស់ខ្ញុំ": { 'zh-CN': "我的帖子", en: "My listings" },
  "ហាងរបស់ខ្ញុំ": { 'zh-CN': "我的店铺", en: "My shop" },
  "គ្រប់គ្រងហាង & ទំនិញ": { 'zh-CN': "管理店铺和商品", en: "Manage shop & products" },
  "គ្រប់គ្រងការផ្សាយ និងតាមដានលទ្ធផលហាងរបស់អ្នក": { 'zh-CN': "管理商品发布并跟踪店铺表现", en: "Manage listings and track your shop performance" },
  "មើលផ្សារ": { 'zh-CN': "查看商城", en: "View marketplace" },
  "ហាងរបស់អ្នកមិនទាន់បានផ្ទៀងផ្ទាត់ទេ": { 'zh-CN': "您的店铺尚未通过验证", en: "Your shop is not verified yet" },
  "សូមដាក់ពាក្យស្នើសុំ ហើយរង់ចាំអ្នកគ្រប់គ្រងពិនិត្យឯកសារ។": { 'zh-CN': "请提交申请并等待管理员审核文件。", en: "Please submit an application and wait for Admin to review your documents." },
  "ចុះឈ្មោះអ្នកលក់": { 'zh-CN': "注册卖家", en: "Register as seller" },
  "ហាងរបស់អ្នកមិនទាន់បានផ្ទៀងផ្ទាត់": { 'zh-CN': "您的店铺尚未验证", en: "Your shop is not verified" },
  "អ្នកអាចបន្តដាក់លក់បានធម្មតា។ ផ្ទៀងផ្ទាត់ដោយស្ម័គ្រចិត្ត ដើម្បីបង្កើនទំនុកចិត្ត។": { 'zh-CN': "您可以继续正常销售。自愿完成验证可提升买家信任。", en: "You can continue selling as usual. Voluntary verification can increase buyer trust." },
  "ស្នើសុំផ្ទៀងផ្ទាត់": { 'zh-CN': "申请验证", en: "Request verification" },
  "ទំនិញកំពុងលក់": { 'zh-CN': "在售商品", en: "Active listings" },
  "ចំនួនអ្នកមើល": { 'zh-CN': "浏览量", en: "Views" },
  "ពិន្ទុផ្កាយមធ្យម": { 'zh-CN': "平均星级", en: "Average rating" },
  "លក់បានជោគជ័យ": { 'zh-CN': "成功销售", en: "Successful sales" },
  "ផលិតផលរបស់ខ្ញុំ": { 'zh-CN': "我的商品", en: "My products" },
  "ព័ត៌មានហាង": { 'zh-CN': "店铺信息", en: "Shop information" },
  "ស្វែងរកតាមឈ្មោះទំនិញ...": { 'zh-CN': "按商品名称搜索...", en: "Search by product name..." },
  "កំពុងលក់": { 'zh-CN': "在售", en: "Active" },
  "ត្រូវការបន្តសុពលភាព": { 'zh-CN': "需要续期", en: "Needs renewal" },
  "លក់រួច": { 'zh-CN': "已售出", en: "Sold" },
  "បន្ថែមទំនិញ": { 'zh-CN': "添加商品", en: "Add product" },
  "តម្លៃ": { 'zh-CN': "价格", en: "Price" },
  "ស្តុក & អ្នកមើល": { 'zh-CN': "库存和浏览量", en: "Stock & views" },
  "ស្ថានភាព & សុពលភាព": { 'zh-CN': "状态和有效期", en: "Status & validity" },
  "សកម្មភាព": { 'zh-CN': "操作", en: "Actions" },
  "ការបញ្ជាទិញ និងការដឹកជញ្ជូន": { 'zh-CN': "订单与配送", en: "Orders & delivery" },
  "សំណើតថ្លៃពីអ្នកទិញ": { 'zh-CN': "买家的议价请求", en: "Offers from buyers" },
  "រូបគម្របហាង": { 'zh-CN': "店铺封面", en: "Shop cover" },
  "រូបគម្របហាង (JPG / PNG / WEBP)": { 'zh-CN': "店铺封面图片（JPG / PNG / WEBP）", en: "Shop cover image (JPG / PNG / WEBP)" },
  "រូបសញ្ញាហាង (JPG / PNG / WEBP)": { 'zh-CN': "店铺 Logo（JPG / PNG / WEBP）", en: "Shop logo (JPG / PNG / WEBP)" },
  "ឈ្មោះហាង *": { 'zh-CN': "店铺名称 *", en: "Shop name *" },
  "ទីតាំងហាង": { 'zh-CN': "店铺位置", en: "Shop location" },
  "ឧ. បឹងកេងកង ភ្នំពេញ": { 'zh-CN': "例如：金边 BKK 区", en: "e.g. BKK, Phnom Penh" },
  "សរសេរអំពីហាងរបស់អ្នក ទំនិញដែលមានលក់ សេវាកម្ម និងអ្វីដែលអតិថិជនគួរដឹង...": { 'zh-CN': "介绍您的店铺、在售商品、服务以及客户需要了解的信息...", en: "Describe your shop, products, services, and what customers should know..." },
  "រក្សាទុកព័ត៌មានហាង": { 'zh-CN': "保存店铺信息", en: "Save shop information" },
  "ផ្ទាំងគ្រប់គ្រងប្រព័ន្ធ & អ្នកលក់": { 'zh-CN': "系统与卖家管理面板", en: "System & seller dashboard" },
  "សិទ្ធិអ្នកគ្រប់គ្រង": { 'zh-CN': "管理员权限", en: "Administrator access" },
  "ស្ថានភាពប្រព័ន្ធ (របៀបថែទាំ)": { 'zh-CN': "系统状态（维护模式）", en: "System status (Maintenance Mode)" },
  "បើកមុខងារកំពុងអភិវឌ្ឍន៍": { 'zh-CN': "启用维护模式", en: "Enable maintenance mode" },
  "ពេលបើក អ្នកទិញ និងអ្នកលក់មិនអាចប្រើផ្សារបានទេ។": { 'zh-CN': "启用后，买家和卖家将无法使用 Marketplace。", en: "When enabled, buyers and sellers cannot use the Marketplace." },
  "សារជូនដំណឹង": { 'zh-CN': "通知消息", en: "Notice message" },
  "រក្សាទុកស្ថានភាព": { 'zh-CN': "保存状态", en: "Save status" },
  "ផ្សារអនឡាញ": { 'zh-CN': "网上商城", en: "Online marketplace" },
  "ទិញលក់ងាយៗ នៅជិតអ្នក": { 'zh-CN': "轻松买卖，就在您身边", en: "Easy buying and selling near you" },
  "Poster ផ្ដេក ១": { 'zh-CN': "横向海报 1", en: "Horizontal poster 1" },
  "Poster ផ្ដេក ២": { 'zh-CN': "横向海报 2", en: "Horizontal poster 2" },
  "Poster បញ្ឈរ": { 'zh-CN': "竖版海报", en: "Vertical poster" },
  "តំណ ពេលចុច https://...": { 'zh-CN': "点击时打开的链接 https://...", en: "Link to open when clicked https://..." },
  "បង្ហាញ Poster": { 'zh-CN': "显示海报", en: "Show poster" },
  "លុប Poster": { 'zh-CN': "删除海报", en: "Remove poster" },
  "រក្សាទុកការកំណត់ Brand & បដា": { 'zh-CN': "保存品牌和横幅设置", en: "Save brand & banner settings" },
  "ស្ថានភាព Telegram បូត": { 'zh-CN': "Telegram Bot 状态", en: "Telegram Bot status" },
  "ពិនិត្យបូត, ឆានែលនិងសិទ្ធិផ្ទុករូបភាព។": { 'zh-CN': "检查 Bot、频道和图片上传权限。", en: "Check the Bot, channel, and image upload permissions." },
  "ពិនិត្យស្ថានភាព": { 'zh-CN': "检查状态", en: "Check status" },
  "ចុច «ពិនិត្យស្ថានភាព» ដើម្បីពិនិត្យការភ្ជាប់ Telegram។": { 'zh-CN': "点击“检查状态”以检查 Telegram 连接。", en: "Click “Check status” to test the Telegram connection." },
  "ផ្ទុកឡើងវិញ": { 'zh-CN': "刷新", en: "Refresh" },
  "ស្កេនឥឡូវនេះ": { 'zh-CN': "立即扫描", en: "Scan now" },
  "ការផ្លាស់ប្តូរដែលត្រូវការអ្នកគ្រប់គ្រងពិនិត្យ": { 'zh-CN': "需要管理员审核的变更", en: "Changes requiring Admin review" },
  "កំពុងផ្ទុក...": { 'zh-CN': "加载中...", en: "Loading..." },
  "＋ បន្ថែមផលិតផលថ្មី": { 'zh-CN': "＋ 添加新商品", en: "＋ Add new product" },
  "បង្កើតផលិតផលថ្មី": { 'zh-CN': "创建新商品", en: "Create new product" },
  "ឈ្មោះផលិតផល *": { 'zh-CN': "商品名称 *", en: "Product name *" },
  "តម្លៃលក់ដំបូង ($) *": { 'zh-CN': "初始售价 ($) *", en: "Initial sale price ($) *" },
  "ស្តុកដំបូង": { 'zh-CN': "初始库存", en: "Initial stock" },
  "ពិពណ៌នា": { 'zh-CN': "描述", en: "Description" },
  "ឈ្មោះអ្នកផ្គត់ផ្គង់": { 'zh-CN': "供应商名称", en: "Supplier name" },
  "បង្កើតផលិតផល": { 'zh-CN': "创建商品", en: "Create product" },
  "ស្វែងរកផលិតផល": { 'zh-CN': "搜索商品", en: "Search products" },
  "ស្វែងរកតាមឈ្មោះ ឬប្រភេទ...": { 'zh-CN': "按名称或类别搜索...", en: "Search by name or category..." },
  "ស្វែងរករូបផលិតផលបន្ថែម": { 'zh-CN': "搜索更多商品图片", en: "Find more product images" },
  "ស្វែងរកតាមឈ្មោះផលិតផល រួចពិនិត្យម៉ូដែល និងរូបភាពមុនអនុម័ត។ រូបដែលអនុម័តនឹងបង្ហោះទៅ Telegram មុនបង្ហាញក្នុងវិចិត្រសាលរូបភាព។": { 'zh-CN': "按商品名称搜索，然后在批准前核对型号和图片。获批图片会先上传到 Telegram，再显示在图库中。", en: "Search by product name, then verify the model and image before approval. Approved images are uploaded to Telegram before appearing in the gallery." },
  "ស្វែងរកឈ្មោះផលិតផល...": { 'zh-CN': "搜索商品名称...", en: "Search product name..." },
  "គ្រប់គ្រងហាងផ្លូវការ": { 'zh-CN': "管理官方店铺", en: "Manage official shop" },
  "មើលទំព័រហាង": { 'zh-CN': "查看店铺页面", en: "View shop page" },
  "កំពុងផ្ទុកព័ត៌មានហាង...": { 'zh-CN': "正在加载店铺信息...", en: "Loading shop information..." },
  "ការពិពណ៌នាហាង": { 'zh-CN': "店铺描述", en: "Shop description" },
  "មិនទាន់មានរូបសញ្ញា": { 'zh-CN': "尚无 Logo", en: "No logo yet" },
  "មិនទាន់មានគម្រប": { 'zh-CN': "尚无封面", en: "No cover yet" },
  "កំពុងរង់ចាំ": { km: "កំពុងរង់ចាំ", 'zh-CN': "待处理", en: "Pending" },
  "បានអនុម័ត": { km: "បានអនុម័ត", 'zh-CN': "已批准", en: "Approved" },
  "បានបដិសេធ": { km: "បានបដិសេធ", 'zh-CN': "已拒绝", en: "Rejected" },
  "ពាក្យស្នើសុំអ្នកលក់": { 'zh-CN': "卖家申请", en: "Seller applications" },
  "សូមស្វាគមន៍មកកាន់ Houtly": { 'zh-CN': "欢迎来到 Houtly", en: "Welcome to Houtly" },
  "បង្កើតគណនី": { 'zh-CN': "创建账户", en: "Create account" },
  "ឈ្មោះរបស់អ្នក": { 'zh-CN': "您的姓名", en: "Your name" },
  "លេខទូរស័ព្ទ ឬ អ៊ីមែល": { 'zh-CN': "电话号码或电子邮件", en: "Phone number or email" },
  "ពាក្យសម្ងាត់": { 'zh-CN': "密码", en: "Password" },
  "បញ្ចូលពាក្យសម្ងាត់": { 'zh-CN': "输入密码", en: "Enter password" },
  "លេខកូដផ្ទៀងផ្ទាត់ SMS": { 'zh-CN': "短信验证码", en: "SMS verification code" },
  "បញ្ចូលលេខកូដ SMS": { 'zh-CN': "输入短信验证码", en: "Enter SMS code" },
  "ឬ ចូលគណនីតាម Telegram": { 'zh-CN': "或使用 Telegram 登录", en: "Or sign in with Telegram" },
  "ប្រើលេខទូរស័ព្ទ ឬអ៊ីមែលដែលភ្ជាប់ជាមួយគណនី Houtly របស់អ្នក។": { 'zh-CN': "使用与您的 Houtly 账户关联的电话号码或电子邮件。", en: "Use the phone number or email linked to your Houtly account." },
  "ភ្លេចពាក្យសម្ងាត់? សង្គ្រោះតាម Telegram": { 'zh-CN': "忘记密码？通过 Telegram 找回", en: "Forgot password? Recover via Telegram" },
  "Email គណនី Houtly": { 'zh-CN': "Houtly 账户邮箱", en: "Houtly account email" },
  "អ្នកគ្រប់គ្រងមិនទាន់ភ្ជាប់ Telegram?": { 'zh-CN': "管理员尚未连接 Telegram？", en: "Admin Telegram not connected yet?" },
  "Admin Recovery Key": { km: "សោសង្គ្រោះអ្នកគ្រប់គ្រង", 'zh-CN': "管理员恢复密钥", en: "Admin recovery key" },
  "ភ្ជាប់ Telegram ទៅអ្នកគ្រប់គ្រង": { 'zh-CN': "将 Telegram 连接到管理员", en: "Connect Telegram to Admin" },
  "បើក Telegram បូតហើយចុច Start": { 'zh-CN': "打开 Telegram Bot 并点击 Start", en: "Open Telegram Bot and press Start" },
  "ផ្ញើ OTP ទៅ Telegram": { 'zh-CN': "将验证码发送到 Telegram", en: "Send OTP to Telegram" },
  "បញ្ចូលលេខកូដ Telegram": { 'zh-CN': "输入 Telegram 验证码", en: "Enter Telegram code" },
  "ផ្ទៀងផ្ទាត់ និងសង្គ្រោះគណនី": { 'zh-CN': "验证并恢复账户", en: "Verify & recover account" },
  "ត្រឡប់ទៅចូលគណនី": { 'zh-CN': "返回登录", en: "Back to sign in" },
  "លេខទូរស័ព្ទ / Telegram *": { 'zh-CN': "电话号码 / Telegram *", en: "Phone number / Telegram *" },
  "អាសយដ្ឋានហាង *": { 'zh-CN': "店铺地址 *", en: "Shop address *" },
  "ឯកសារផ្ទៀងផ្ទាត់ (ជាជម្រើសសម្រាប់អ្នកចុះឈ្មោះថ្មី)": { 'zh-CN': "验证文件（新注册用户可选）", en: "Verification document (optional for new sellers)" },
  "ចុចដើម្បីបង្ហោះឯកសារ": { 'zh-CN': "点击上传文件", en: "Click to upload document" },
  "បង្កើតហាង / ដាក់ស្នើផ្ទៀងផ្ទាត់": { 'zh-CN': "创建店铺 / 提交验证", en: "Create shop / submit verification" },
  "បន្ថែមទំនិញថ្មី": { 'zh-CN': "添加新商品", en: "Add new product" },
  "ឈ្មោះទំនិញ *": { 'zh-CN': "商品名称 *", en: "Product name *" },
  "តម្លៃ (USD) *": { 'zh-CN': "价格 (USD) *", en: "Price (USD) *" },
  "ប្រភេទ *": { 'zh-CN': "类别 *", en: "Category *" },
  "ជ្រើសរើសប្រភេទ": { 'zh-CN': "选择类别", en: "Select category" },
  "ផ្នែករង / Subcategory": { 'zh-CN': "子类别 / Subcategory", en: "Subcategory" },
  "ជ្រើសរើសផ្នែករង": { 'zh-CN': "选择子类别", en: "Select subcategory" },
  "ប្រភេទលម្អិត / Detailed Type": { 'zh-CN': "详细类型 / Detailed Type", en: "Detailed type" },
  "ជ្រើសរើសប្រភេទលម្អិត": { 'zh-CN': "选择详细类型", en: "Select detailed type" },
  "ជ្រើសរើសរាជធានី/ខេត្ត": { 'zh-CN': "选择首都/省", en: "Select province" },
  "ជ្រើសរើសស្រុក/ខណ្ឌ": { 'zh-CN': "选择县/区", en: "Select district" },
  "ជ្រើសរើសឃុំ/សង្កាត់": { 'zh-CN': "选择乡/分区", en: "Select commune" },
  "ជ្រើសរើសភូមិ": { 'zh-CN': "选择村", en: "Select village" },
  "កំណត់ទីតាំងនេះជាលំនាំដើម": { 'zh-CN': "将此位置设为默认位置", en: "Set this as the default location" },
  "Google Maps តំណ (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "Google Maps 链接（选填）", en: "Google Maps link (optional)" },
  "YouTube Video តំណ (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "YouTube 视频链接（选填）", en: "YouTube video link (optional)" },
  "ប្រើរួចស្អាត": { 'zh-CN': "二手，状态良好", en: "Used, in good condition" },
  "ថ្មី ១០០%": { 'zh-CN': "全新 100%", en: "Brand new" },
  "ល្អដូចថ្មី": { 'zh-CN': "近乎全新", en: "Like new" },
  "ការពិពណ៌នាលម្អិត": { 'zh-CN': "详细描述", en: "Detailed description" },
  "សរសេរព័ត៌មានលម្អិតពេញលេញអំពីទំនិញ...": { 'zh-CN': "填写商品的完整详细信息...", en: "Write full details about the product..." },
  "ជ្រើសរើសរូបភាពផលិតផល": { 'zh-CN': "选择商品图片", en: "Choose product images" },
  "JPG / PNG / WEBP · រូបនីមួយៗមិនលើស ២០MB": { 'zh-CN': "JPG / PNG / WEBP · 每张图片不超过 20MB", en: "JPG / PNG / WEBP · Each image up to 20MB" },
  "បន្ថែមរូប": { 'zh-CN': "添加图片", en: "Add image" },
  "ចុច «កំណត់ជារូបមេ» លើរូបដែលអ្នកចង់ឲ្យបង្ហាញមុនគេ។ អាចដាក់បានអតិបរមា ១០ រូប។": { 'zh-CN': "点击“设为主图”以选择首先显示的图片。最多可上传 10 张。", en: "Click “Set as main image” to choose the first image shown. Up to 10 images allowed." },
  "រក្សាទុកទំនិញ": { 'zh-CN': "保存商品", en: "Save product" },
  "ជ្រើសរើសប្រភេទប្រកាស ដើម្បីបន្ត": { 'zh-CN': "选择帖子类型以继续", en: "Choose a listing type to continue" },
  "ផលិតផល": { 'zh-CN': "商品", en: "Product" },
  "ទំនិញថ្មី និងមួយទឹក": { 'zh-CN': "全新和二手商品", en: "New and used items" },
  "ការងារ": { 'zh-CN': "职位", en: "Jobs" },
  "ផ្ទះ ដី ខុនដូ និងអចលនទ្រព្យផ្សេងៗ": { 'zh-CN': "房屋、土地、公寓及其他房产", en: "Houses, land, condos and other properties" },
  "បង្ហោះប្រកាសការងារ": { 'zh-CN': "发布招聘信息", en: "Post a job" },
  "មុខតំណែង / Job Title *": { 'zh-CN': "职位名称 / Job Title *", en: "Job title *" },
  "ក្រុមហ៊ុន / អ្នកជ្រើសរើស": { 'zh-CN': "公司 / 招聘方", en: "Company / Recruiter" },
  "ឈ្មោះក្រុមហ៊ុន": { 'zh-CN': "公司名称", en: "Company name" },
  "ទីតាំងការងារ * (ជ្រើសរើសដល់កម្រិតភូមិ)": { 'zh-CN': "工作地点 *（请选择到村级）", en: "Job location * (select down to village level)" },
  "ផ្នែករង": { 'zh-CN': "子类别", en: "Subcategory" },
  "ជ្រើសរើសមុខតំណែង": { 'zh-CN': "选择职位", en: "Select position" },
  "ពេញម៉ោង": { 'zh-CN': "全职", en: "Full-time" },
  "ក្រៅម៉ោង": { 'zh-CN': "兼职", en: "Part-time" },
  "កិច្ចសន្យា": { 'zh-CN': "合同制", en: "Contract" },
  "ហាត់ការ": { 'zh-CN': "实习", en: "Internship" },
  "ម៉ោងធ្វើការ": { 'zh-CN': "工作时间", en: "Work schedule" },
  "ប្រាក់ខែអប្បបរមា (USD)": { 'zh-CN': "最低薪资 (USD)", en: "Minimum salary (USD)" },
  "ប្រាក់ខែអតិបរមា (USD)": { 'zh-CN': "最高薪资 (USD)", en: "Maximum salary (USD)" },
  "របៀបបង្ហាញប្រាក់ខែ": { 'zh-CN': "薪资周期", en: "Salary period" },
  "ប្រចាំខែ": { 'zh-CN': "每月", en: "Monthly" },
  "ប្រចាំម៉ោង": { 'zh-CN': "每小时", en: "Hourly" },
  "ចរចា": { 'zh-CN': "面议", en: "Negotiable" },
  "បទពិសោធន៍": { 'zh-CN': "工作经验", en: "Experience" },
  "កម្រិតសិក្សា": { 'zh-CN': "学历要求", en: "Education level" },
  "ឧ. 1-2 ឆ្នាំ / មិនទាមទារ": { 'zh-CN': "例如：1-2 年 / 不限", en: "e.g. 1–2 years / Not required" },
  "ព័ត៌មានលម្អិត និងតួនាទីការងារ *": { 'zh-CN': "职位详情和工作职责 *", en: "Job details and responsibilities *" },
  "ជំនាញដែលត្រូវការ (បំបែកដោយសញ្ញាក្បៀស)": { 'zh-CN': "所需技能（用逗号分隔）", en: "Required skills (comma-separated)" },
  "អត្ថប្រយោជន៍ (បំបែកដោយសញ្ញាក្បៀស)": { 'zh-CN': "福利待遇（用逗号分隔）", en: "Benefits (comma-separated)" },
  "ជ្រើសរើសរូបភាពច្រើន": { 'zh-CN': "选择多张图片", en: "Select multiple images" },
  "0 / ១០ រូបបានជ្រើសរើស": { 'zh-CN': "已选择 0 / 10 张图片", en: "0 / 10 images selected" },
  "មិនទាន់មានរូបភាពទេ": { 'zh-CN': "暂无图片", en: "No images yet" },
  "ជ្រើសរើសរូបភាពរហូតដល់ ១០ រូប": { 'zh-CN': "最多选择 10 张图片", en: "Select up to 10 images" },
  "រូបទី១ ជារូបមេ · អាចប្តូររូបមេ លុបរូប និងរៀបលំដាប់បាន": { 'zh-CN': "第 1 张为主图 · 可更换主图、删除图片和调整顺序", en: "Image 1 is the main image · Change the main image, delete and reorder images" },
  "បង្ហោះការងារ": { 'zh-CN': "发布职位", en: "Post job" },
  "បង្ហោះអចលនទ្រព្យ": { 'zh-CN': "发布房产", en: "Post property" },
  "ប្រភេទអចលនទ្រព្យ *": { 'zh-CN': "房产类别 *", en: "Property type *" },
  "ចំណងជើងប្រកាស *": { 'zh-CN': "帖子标题 *", en: "Listing title *" },
  "តម្លៃ (USD)": { 'zh-CN': "价格 (USD)", en: "Price (USD)" },
  "រយៈពេល / ប្រភេទតម្លៃ": { 'zh-CN': "价格周期 / 类型", en: "Price period / type" },
  "តម្លៃសរុប": { 'zh-CN': "总价", en: "Total price" },
  "ទំហំ (m²)": { 'zh-CN': "面积 (m²)", en: "Area (m²)" },
  "បន្ទប់គេង": { 'zh-CN': "卧室", en: "Bedrooms" },
  "បន្ទប់ទឹក": { 'zh-CN': "浴室", en: "Bathrooms" },
  "បង្ហាញត្រឹមភូមិ": { 'zh-CN': "显示到村级", en: "Shown down to village level" },
  "ការពិពណ៌នាលម្អិត *": { 'zh-CN': "详细描述 *", en: "Detailed description *" },
  "ពិពណ៌នាព័ត៌មានលម្អិត...": { 'zh-CN': "填写详细信息...", en: "Describe the details..." },
  "ស្នើសុំតម្លៃរបស់អ្នក": { 'zh-CN': "提交您的报价", en: "Make your offer" },
  "តម្លៃដែលអ្នកចង់ទិញ (USD)": { 'zh-CN': "您的购买报价 (USD)", en: "Your offer price (USD)" },
  "សារជូនអ្នកលក់": { 'zh-CN': "给卖家的留言", en: "Message to seller" },
  "សួស្តី ខ្ញុំចាប់អារម្មណ៍លើទំនិញនេះ...": { 'zh-CN': "您好，我对这件商品感兴趣...", en: "Hello, I'm interested in this item..." },
  "ផ្ញើសំណើតម្លៃ": { 'zh-CN': "发送报价", en: "Send offer" },
  "ឆាតអ្នកទិញ និងអ្នកលក់": { 'zh-CN': "买家与卖家聊天", en: "Buyer & seller chat" },
  "ត្រឡប់ទៅឆាតទាំងអស់": { 'zh-CN': "返回所有聊天", en: "Back to all chats" },
  "បិទសំឡេង": { 'zh-CN': "静音", en: "Mute" },
  "បង្រួមឆាត": { 'zh-CN': "收起聊天", en: "Minimize chat" },
  "ប្រអប់សារ": { 'zh-CN': "收件箱", en: "Inbox" },
  "ធ្វើបច្ចុប្បន្នភាព": { 'zh-CN': "刷新", en: "Refresh" },
  "មិនអាចផ្ទុកសន្ទនាបានទេ។": { 'zh-CN': "无法加载对话。", en: "Couldn't load the conversation." },
  "កំពុងផ្ទុកសារ": { 'zh-CN': "正在加载消息", en: "Loading messages" },
  "ត្រឡប់ទៅប្រអប់សារ": { 'zh-CN': "返回收件箱", en: "Back to inbox" },
  "ជ្រើសរើសសន្ទនា": { 'zh-CN': "选择对话", en: "Select a conversation" },
  "ព័ត៌មានផលិតផលនឹងបង្ហាញនៅទីនេះ": { 'zh-CN': "商品信息将在此显示", en: "Product information will appear here" },
  "ជ្រើសរើសសន្ទនាមួយ ដើម្បីចាប់ផ្ដើម។": { 'zh-CN': "选择一个对话以开始。", en: "Select a conversation to start." },
  "ផ្ញើរូបភាព": { 'zh-CN': "发送图片", en: "Send image" },
  "ផ្ញើ": { 'zh-CN': "发送", en: "Send" },
  "ជ្រើសរើសទីតាំង": { 'zh-CN': "选择地点", en: "Choose location" },
  "ស្រុក/ខណ្ឌ": { 'zh-CN': "县/区", en: "District" },
  "រកមិនឃើញ": { 'zh-CN': "未找到", en: "Not found" },
  "លក្ខខណ្ឌ និងអត្ថប្រយោជន៍": { 'zh-CN': "要求与福利", en: "Requirements & benefits" },
  "ទំនាក់ទំនង និងតំណ": { 'zh-CN': "联系方式与链接", en: "Contact & links" },
  "វីដេអូ និងផែនទី": { 'zh-CN': "视频与地图", en: "Video & map" },
  "Google Maps តំណ": { 'zh-CN': "Google 地图链接", en: "Google Maps link" },
  "YouTube Video តំណ": { 'zh-CN': "YouTube 视频链接", en: "YouTube video link" },
  "សូមផ្ញើរូប JPG, PNG ឬ WEBP ត្រឹមត្រូវ។": { 'zh-CN': "请发送有效的 JPG、PNG 或 WEBP 图片。", en: "Please send a valid JPG, PNG or WEBP image." },
  "រូបភាពមិនអាចលើស 8MB បានទេ។": { 'zh-CN': "图片不能超过 8MB。", en: "The image cannot be larger than 8MB." },
  "សរសេរសារ…": { 'zh-CN': "输入消息...", en: "Write a message..." },
  "ផ្ញើសារ": { 'zh-CN': "发送消息", en: "Send message" },
  "មើលវីដេអូ YouTube": { 'zh-CN': "观看 YouTube 视频", en: "Watch YouTube video" },
  "វីដេអូប្រកាស": { 'zh-CN': "帖子视频", en: "Listing video" },
  "បិទវីដេអូ": { 'zh-CN': "关闭视频", en: "Close video" },
  "បិទរូបភាព": { 'zh-CN': "关闭图片", en: "Close image" },
  "រូបមុន": { 'zh-CN': "上一张", en: "Previous image" },
  "រូបបន្ទាប់": { 'zh-CN': "下一张", en: "Next image" },
  "រូបភាពទំនិញពង្រីក": { 'zh-CN': "放大的商品图片", en: "Enlarged product image" },
  "ប្រព័ន្ធកំពុងអភិវឌ្ឍន៍": { 'zh-CN': "系统正在维护", en: "System under maintenance" },
  "ទម្រង់អភិវឌ្ឍន៍ (មើលជាមុនសម្រាប់អ្នកគ្រប់គ្រង)": { 'zh-CN': "维护模式（管理员预览）", en: "Maintenance mode (Admin preview)" },
  "ម៉ាក / Brand": { 'zh-CN': "品牌", en: "Brand" },
  "ពណ៌": { 'zh-CN': "颜色", en: "Color" },
  "ម៉ូដែល / Model": { 'zh-CN': "型号", en: "Model" },
  "ផ្ទះល្វែង": { 'zh-CN': "公寓", en: "Apartment" },
  "ផ្ទះអាជីវកម្ម": { 'zh-CN': "商业房屋", en: "Commercial property" },
  "ដីពាណិជ្ជកម្ម": { 'zh-CN': "商业用地", en: "Commercial land" },
  "ចំនួនជាន់": { 'zh-CN': "楼层数", en: "Number of floors" },
  "ចរចាប្រាក់ខែ": { 'zh-CN': "薪资面议", en: "Salary negotiable" },
  "ការិយាល័យ": { 'zh-CN': "办公室", en: "Office" },
  "ឃ្លាំង": { 'zh-CN': "仓库", en: "Warehouse" },
  "វីឡា": { 'zh-CN': "别墅", en: "Villa" },
  "ជំនាញបច្ចេកទេស": { 'zh-CN': "技术技能", en: "Technical skills" },
  "ភាសា": { 'zh-CN': "语言", en: "Language" },
  "វេនការងារ": { 'zh-CN': "工作班次", en: "Work shift" },
  "ប្លង់កម្មសិទ្ធិ": { 'zh-CN': "产权证", en: "Ownership title" },
  "ប្រាក់កក់": { 'zh-CN': "押金", en: "Deposit" },
  "ជាន់ទី": { 'zh-CN': "楼层", en: "Floor" },
  "ទាក់ទងសួរតម្លៃ": { 'zh-CN': "请联系询价", en: "Contact for price" },
  "មិនទាមទារ": { 'zh-CN': "不要求", en: "Not required" },
  "មិនទាមទារបទពិសោធន៍": { 'zh-CN': "无需经验", en: "No experience required" },
  "ប្រភេទរង": { 'zh-CN': "子类别", en: "Subcategory" },
  "ទំហំ": { 'zh-CN': "尺寸", en: "Size" },
  "មិនទាន់មានការពិពណ៌នាលម្អិតទេ។": { 'zh-CN': "暂无详细说明。", en: "No detailed description yet." },
  "ចម្លងលេខសម្គាល់ទំនិញ": { 'zh-CN': "复制商品 ID", en: "Copy Product ID" },
  "ផ្សេងៗ": { 'zh-CN': "其他", en: "Other" },
  "កំពុងរក្សាទុក...": { 'zh-CN': "正在保存...", en: "Saving..." },
  "កំពុងបង្ហោះ...": { 'zh-CN': "正在上传...", en: "Uploading..." },
  "ផ្ទះ": { 'zh-CN': "房屋", en: "House" },
  "ដី": { 'zh-CN': "土地", en: "Land" },
  "ខុនដូ": { 'zh-CN': "公寓楼", en: "Condominium" },
  "ទំហំដី (m²)": { 'zh-CN': "土地面积 (m²)", en: "Land area (m²)" },
  "ទំហំសំណង់ (m²)": { 'zh-CN': "建筑面积 (m²)", en: "Building area (m²)" },
  "ប្រភេទប្លង់": { 'zh-CN': "产权类型", en: "Title type" },
  "សម្ភារៈ": { 'zh-CN': "家具", en: "Furnishing" },
  "ដីកសិកម្ម": { 'zh-CN': "农业用地", en: "Agricultural land" },
  "ដីឧស្សាហកម្ម": { 'zh-CN': "工业用地", en: "Industrial land" },
  "ដីចម្ការ": { 'zh-CN': "种植园土地", en: "Plantation land" },
  "វិញ្ញាបនបត្រ": { 'zh-CN': "证书", en: "Certificate" },
  "ប្រភេទផ្ទះ": { 'zh-CN': "房屋类型", en: "House type" },
  "ចំណតរថយន្ត": { 'zh-CN': "停车位", en: "Parking space" },
  "ទំហំមុខដី": { 'zh-CN': "土地临街宽度", en: "Land frontage" },
  "ទំហំបណ្តោយ": { 'zh-CN': "土地长度", en: "Land length" },
  "ផ្លូវចូល": { 'zh-CN': "通道", en: "Access road" },
  "ប្រភេទអាជីវកម្ម": { 'zh-CN': "业务类型", en: "Business type" },
  "ទំហំសំណង់": { 'zh-CN': "建筑面积", en: "Building size" },
  "ចំណត": { 'zh-CN': "停车位", en: "Parking" },
  "មិនអាចបើកសន្ទនាបានទេ។": { 'zh-CN': "无法打开聊天。", en: "Could not open the chat." },
  "ផលិតផលស្រដៀង": { 'zh-CN': "相似商品", en: "Similar products" },
  "ការតភ្ជាប់បង្ហោះត្រូវបានផ្អាក។": { 'zh-CN': "上传连接已暂停。", en: "The upload connection has been paused." },
  "ការបញ្ចូលរូបភាពត្រូវបានបោះបង់។": { 'zh-CN': "图片上传已取消。", en: "Image upload was cancelled." },
  "គម្របរបស់គណនី": { 'zh-CN': "账户封面", en: "Account cover" },
  "អ្នកលក់ផ្ទៀងផ្ទាត់": { 'zh-CN': "已认证卖家", en: "Verified seller" },
  "អ្នកលក់ទូទៅ · អាចផ្ទៀងផ្ទាត់ដោយស្ម័គ្រចិត្ត": { 'zh-CN': "普通卖家 · 可自愿申请认证", en: "Regular seller · Verification is optional" },
  "មិនទាន់មានការផុសទេ។ ចាប់ផ្ដើមចែករំលែកមុនគេ!": { 'zh-CN': "还没有帖子。来分享第一条吧！", en: "No posts yet. Be the first to share!" },
  "រូបភាពដែលបានផុស": { 'zh-CN': "已发布的图片", en: "Posted images" },
  "ផុស Story": { 'zh-CN': "发布动态", en: "Post a Story" },
  "ផុសរូបភាព": { 'zh-CN': "发布图片", en: "Post an image" },
  "ប្រើរួច": { 'zh-CN': "二手", en: "Used" },
  "ប្រកាសថ្មីៗទាំងអស់": { 'zh-CN': "所有最新帖子", en: "All recent posts" },
  "ពណ៌ស្រស់": { km: "ពណ៌ស្រស់", en: "Colorful", 'zh-CN': "彩色模式" },
  "Favorite Deals": { km: "ការផ្តល់ជូនដែលអ្នកចូលចិត្ត", en: "Favorite Deals", 'zh-CN': "精选优惠" },
  "Brand Store": { km: "ហាងម៉ាកផ្លូវការ", en: "Brand Store", 'zh-CN': "品牌店铺" },
  "Limited Offers": { km: "ការផ្តល់ជូនមានកំណត់", en: "Limited Offers", 'zh-CN': "限时优惠" },
  "Grocery Mart": { km: "ផ្សារទំនិញប្រើប្រាស់ប្រចាំថ្ងៃ", en: "Grocery Mart", 'zh-CN': "日用杂货" },
  "By Platform": { km: "តាមវេទិកា", en: "By Platform", 'zh-CN': "按平台浏览" },
  "Style 25% Off": { km: "បញ្ចុះតម្លៃ ២៥% លើម៉ូដ", en: "Style 25% Off", 'zh-CN': "时尚商品优惠 25%" },
  "Delivery & Coupons": { km: "ការដឹកជញ្ជូន និងគូប៉ុង", en: "Delivery & Coupons", 'zh-CN': "配送与优惠券" },
  "Special Offers": { km: "ការផ្តល់ជូនពិសេស", en: "Special Offers", 'zh-CN': "特别优惠" },
  "CATEGORIES": { km: "ប្រភេទ", en: "Categories", 'zh-CN': "分类" },
  "Home": { km: "ទំព័រដើម", en: "Home", 'zh-CN': "首页" },
  "Category": { km: "ប្រភេទ", en: "Category", 'zh-CN': "分类" },
  "IT & Technology": { km: "បច្ចេកវិទ្យាព័ត៌មាន និងបច្ចេកវិទ្យា", en: "IT & Technology", 'zh-CN': "信息技术与科技" },
  "សម្អាតតម្រងទាំងអស់": { km: "សម្អាតតម្រងទាំងអស់", en: "Clear all filters", 'zh-CN': "清除所有筛选" },
  "HOUTLY CAREERS": { km: "ការងារ HOUTLY", en: "HOUTLY CAREERS", 'zh-CN': "HOUTLY 招聘" },
  "Office & Administration": { km: "ការិយាល័យ និងរដ្ឋបាល", en: "Office & Administration", 'zh-CN': "办公室与行政" },
  "Sales & Marketing": { km: "ការលក់ និងទីផ្សារ", en: "Sales & Marketing", 'zh-CN': "销售与市场营销" },
  "Transport & Delivery": { km: "ដឹកជញ្ជូន និងចែកចាយ", en: "Transport & Delivery", 'zh-CN': "运输与配送" },
  "Restaurant & Hotel": { km: "ភោជនីយដ្ឋាន និងសណ្ឋាគារ", en: "Restaurant & Hotel", 'zh-CN': "餐饮与酒店" },
  "Construction & Engineering": { km: "សំណង់ និងវិស្វកម្ម", en: "Construction & Engineering", 'zh-CN': "建筑与工程" },
  "Education": { km: "អប់រំ", en: "Education", 'zh-CN': "教育" },
  "Healthcare": { km: "សុខាភិបាល", en: "Healthcare", 'zh-CN': "医疗健康" },
  "Factory & Manufacturing": { km: "រោងចក្រ និងផលិតកម្ម", en: "Factory & Manufacturing", 'zh-CN': "工厂与制造" },
  "Agriculture": { km: "កសិកម្ម", en: "Agriculture", 'zh-CN': "农业" },
  "Beauty & Services": { km: "សម្រស់ និងសេវាកម្ម", en: "Beauty & Services", 'zh-CN': "美容与服务" },
  "Other Jobs": { km: "ការងារផ្សេងៗ", en: "Other Jobs", 'zh-CN': "其他工作" },
  "0 ការងារ": { km: "0 ការងារ", en: "0 jobs", 'zh-CN': "0 个职位" },
  "HOUTLY MEMBER": { km: "សមាជិក HOUTLY", en: "HOUTLY MEMBER", 'zh-CN': "HOUTLY 会员" },
  "ACCOUNT PROFILE": { km: "ប្រវត្តិរូបគណនី", en: "ACCOUNT PROFILE", 'zh-CN': "账户资料" },
  "ACCOUNT SETTINGS": { km: "ការកំណត់គណនី", en: "ACCOUNT SETTINGS", 'zh-CN': "账户设置" },
  "ទីតាំង / ខេត្ត": { km: "ទីតាំង / ខេត្ត", en: "Location / Province", 'zh-CN': "位置 / 省份" },
  "សៀមរាប": { km: "សៀមរាប", en: "Siem Reap", 'zh-CN': "暹粒" },
  "បាត់ដំបង": { km: "បាត់ដំបង", en: "Battambang", 'zh-CN': "马德望" },
  "ព្រះសីហនុ": { km: "ព្រះសីហនុ", en: "Preah Sihanouk", 'zh-CN': "西哈努克" },
  "កំពង់ចាម": { km: "កំពង់ចាម", en: "Kampong Cham", 'zh-CN': "磅 Cham" },
  "កំពត": { km: "កំពត", en: "Kampot", 'zh-CN': "贡布" },
  "តាកែវ": { km: "តាកែវ", en: "Takeo", 'zh-CN': "茶胶" },
  "កណ្តាល": { km: "កណ្តាល", en: "Kandal", 'zh-CN': "干丹" },
  "អំពីខ្ញុំ": { km: "អំពីខ្ញុំ", en: "About me", 'zh-CN': "关于我" },
  "រក្សាទុកការកែប្រែ": { km: "រក្សាទុកការកែប្រែ", en: "Save changes", 'zh-CN': "保存更改" },
  "LOGIN": { km: "ចូលគណនី", en: "LOGIN", 'zh-CN': "登录" },
  "Connect Bot": { km: "ភ្ជាប់បូត", en: "Connect Bot", 'zh-CN': "连接机器人" },
  "Brand & Hero Banner": { km: "ម៉ាកយីហោ និងបដាមេ", en: "Brand & Hero Banner", 'zh-CN': "品牌与主横幅" },
  "Official Shop Management": { km: "ការគ្រប់គ្រងហាងផ្លូវការ", en: "Official Shop Management", 'zh-CN': "官方店铺管理" },
  "Seller Verification": { km: "ការផ្ទៀងផ្ទាត់អ្នកលក់", en: "Seller Verification", 'zh-CN': "卖家认证" },
  "Header Logo": { km: "រូបសញ្ញា Header", en: "Header Logo", 'zh-CN': "页眉标志" },
  "Browser Favicon": { km: "រូបសញ្ញា Browser", en: "Browser Favicon", 'zh-CN': "浏览器图标" },
  "Hero Badge": { km: "ស្លាកបដាមេ", en: "Hero Badge", 'zh-CN': "主横幅标签" },
  "Preview": { km: "មើលជាមុន", en: "Preview", 'zh-CN': "预览" },
  "កែព័ត៌មានហាង": { km: "កែព័ត៌មានហាង", en: "Edit shop information", 'zh-CN': "编辑店铺信息" },
  "កែព័ត៌មានហាងផ្លូវការ": { km: "កែព័ត៌មានហាងផ្លូវការ", en: "Edit official shop information", 'zh-CN': "编辑官方店铺信息" },
  "Shop ID": { km: "លេខសម្គាល់ហាង", en: "Shop ID", 'zh-CN': "店铺 ID" },
  "Official Shop": { km: "ហាងផ្លូវការ", en: "Official Shop", 'zh-CN': "官方店铺" },
  "ឈ្មោះហាង": { km: "ឈ្មោះហាង", en: "Shop name", 'zh-CN': "店铺名称" },
  "រូបសញ្ញាហាង": { km: "រូបសញ្ញាហាង", en: "Shop logo", 'zh-CN': "店铺标志" },
  "គម្របហាង": { km: "រូបភាពគម្របហាង", en: "Shop cover", 'zh-CN': "店铺封面" },
  "SELLER VERIFICATION": { km: "ការផ្ទៀងផ្ទាត់អ្នកលក់", en: "SELLER VERIFICATION", 'zh-CN': "卖家认证" },
  "ពិនិត្យ និងគ្រប់គ្រងសំណើចុះឈ្មោះអ្នកលក់": { km: "ពិនិត្យ និងគ្រប់គ្រងសំណើចុះឈ្មោះអ្នកលក់", en: "Review and manage seller registration requests", 'zh-CN': "审核和管理卖家注册申请" },
  "OpenCart Adapter": { km: "អាដាប់ទ័រ OpenCart", en: "OpenCart Adapter", 'zh-CN': "OpenCart 适配器" },
  "Category *": { km: "ប្រភេទទំនិញ *", en: "Category *", 'zh-CN': "商品分类 *" },
  "Supplier URL (Admin only)": { km: "URL របស់អ្នកផ្គត់ផ្គង់ (សម្រាប់អ្នកគ្រប់គ្រងប៉ុណ្ណោះ)", en: "Supplier URL (Admin only)", 'zh-CN': "供应商网址（仅管理员）" },
  "Supplier Price ($)": { km: "តម្លៃអ្នកផ្គត់ផ្គង់ ($)", en: "Supplier Price ($)", 'zh-CN': "供应商价格（美元）" },
  "Supplier Product Code": { km: "លេខកូដផលិតផលរបស់អ្នកផ្គត់ផ្គង់", en: "Supplier Product Code", 'zh-CN': "供应商商品编号" },
  "ផលិតផលបានផុសរួច": { km: "ផលិតផលដែលបានផុសរួច", en: "Published products", 'zh-CN': "已发布商品" },
  "ផលិតផលរង់ចាំពិនិត្យ": { km: "ផលិតផលរង់ចាំពិនិត្យ", en: "Products pending review", 'zh-CN': "待审核商品" },
  "មិនមានផលិតផលរង់ចាំអ្នកគ្រប់គ្រងពិនិត្យទេ។": { en: "No products are pending Admin review.", 'zh-CN': "没有待管理员审核的商品。" },
  "កំពុងផ្ទុកផលិតផល...": { km: "កំពុងផ្ទុកផលិតផល...", en: "Loading products...", 'zh-CN': "正在加载商品..." },
  "គណនី": { km: "គណនី", en: "Account", 'zh-CN': "账户" },
  "ហាងខ្ញុំ": { km: "ហាងរបស់ខ្ញុំ", en: "My shop", 'zh-CN': "我的店铺" },
  "សារ": { km: "សារ", en: "Messages", 'zh-CN': "消息" },
  "HOUTLY ACCOUNT": { km: "គណនី HOUTLY", en: "HOUTLY ACCOUNT", 'zh-CN': "HOUTLY 账户" },
  "បន្តជាមួយ Google": { km: "បន្តជាមួយ Google", en: "Continue with Google", 'zh-CN': "使用 Google 继续" },
  "ឬ ប្រើអ៊ីមែល / លេខទូរស័ព្ទ": { km: "ឬប្រើអ៊ីមែល / លេខទូរស័ព្ទ", en: "Or use email / phone number", 'zh-CN': "或使用电子邮箱 / 手机号码" },
  "JPG, PNG ឬ WEBP · ទំហំអតិបរមា 20MB": { km: "JPG, PNG ឬ WEBP · ទំហំអតិបរមា 20MB", en: "JPG, PNG, or WEBP · Maximum size 20MB", 'zh-CN': "JPG、PNG 或 WEBP · 最大 20MB" },
  "0/140 · 1/3 ជួរ": { km: "0/140 · ជួរទី 1 ក្នុងចំណោម 3", en: "0/140 · Row 1 of 3", 'zh-CN': "0/140 · 第 1/3 行" },
  "JOB LISTING": { km: "ប្រកាសការងារ", en: "JOB LISTING", 'zh-CN': "招聘信息" },
  "ប្រភេទការងារ *": { km: "ប្រភេទការងារ *", en: "Job category *", 'zh-CN': "工作类别 *" },
  "មុខតំណែងលម្អិត": { km: "មុខតំណែងលម្អិត", en: "Specific position", 'zh-CN': "具体职位" },
  "Freelance": { km: "ការងារឯករាជ្យ", en: "Freelance", 'zh-CN': "自由职业" },
  "+ បន្ថែមរូប": { km: "+ បន្ថែមរូបភាព", en: "+ Add image", 'zh-CN': "+ 添加图片" },
  "REAL ESTATE LISTING": { km: "ប្រកាសអចលនទ្រព្យ", en: "REAL ESTATE LISTING", 'zh-CN': "房产信息" },
  "ប្រភេទលម្អិត": { km: "ប្រភេទលម្អិត", en: "Specific type", 'zh-CN': "具体类型" },
  "PRICE OFFER": { km: "ការស្នើសុំតម្លៃ", en: "PRICE OFFER", 'zh-CN': "价格报价" },
  "កំពុងផ្ទុកសារ...": { km: "កំពុងផ្ទុកសារ...", en: "Loading messages...", 'zh-CN': "正在加载消息..." },
  "HOUTLY · SYSTEM UPDATE": { km: "HOUTLY · ការធ្វើបច្ចុប្បន្នភាពប្រព័ន្ធ", en: "HOUTLY · SYSTEM UPDATE", 'zh-CN': "HOUTLY · 系统更新" },
  "Admin Login": { km: "ចូលគណនីអ្នកគ្រប់គ្រង", en: "Admin Login", 'zh-CN': "管理员登录" },
  "កំពុងស្ថិតក្នុងទម្រង់អភិវឌ្ឍន៍ (មើលជាមុនសម្រាប់អ្នកគ្រប់គ្រង)": { km: "កំពុងស្ថិតក្នុងទម្រង់សាកល្បងសម្រាប់អ្នកគ្រប់គ្រង", en: "Development mode (Admin Preview)", 'zh-CN': "当前处于开发模式（管理员预览）" },
  "HOUTLY PICKS": { km: "ជម្រើសពិសេសពី HOUTLY", en: "HOUTLY PICKS", 'zh-CN': "HOUTLY 精选" },
  "Marketplace highlights": { km: "ចំណុចពិសេសនៃផ្សារ", en: "Marketplace highlights", 'zh-CN': "市场亮点" },
  "Featured banners": { km: "បដាពិសេស", en: "Featured banners", 'zh-CN': "精选横幅" },
  "Houtly — បិតស្គ្រីនកុំព្យូទ័រ ទូរស័ព្ទ អ៊ុតស្កុត និងគ្រឿង Accessories ភ្នំពេញ": { en: "Houtly — computer and phone screen protectors, skins and accessories in Phnom Penh", 'zh-CN': "Houtly — 金边电脑和手机屏幕膜、电脑贴皮及配件" },
  "New arrivals placeholder": { km: "រូបភាពជំនួសសម្រាប់ទំនិញថ្មី", en: "New arrivals placeholder", 'zh-CN': "新品占位图" },
  "Special offers placeholder": { km: "រូបភាពជំនួសសម្រាប់ការផ្តល់ជូនពិសេស", en: "Special offers placeholder", 'zh-CN': "特惠占位图" },
  "Previous banner": { km: "បដាមុន", en: "Previous banner", 'zh-CN': "上一个横幅" },
  "Next banner": { km: "បដាបន្ទាប់", en: "Next banner", 'zh-CN': "下一个横幅" },
  "Banner 1": { km: "បដា១", en: "Banner 1", 'zh-CN': "横幅 1" },
  "Banner 2": { km: "បដា២", en: "Banner 2", 'zh-CN': "横幅 2" },
  "Banner 3": { km: "បដា៣", en: "Banner 3", 'zh-CN': "横幅 3" },
  "Shop new arrivals placeholder": { km: "រូបភាពជំនួសសម្រាប់ទំនិញថ្មី", en: "Shop new arrivals placeholder", 'zh-CN': "新品店铺占位图" },
  "Featured deals placeholder": { km: "រូបភាពជំនួសសម្រាប់ការផ្តល់ជូន", en: "Featured deals placeholder", 'zh-CN': "精选优惠占位图" },
  "New arrivals": { km: "ទំនិញថ្មីៗ", en: "New arrivals", 'zh-CN': "新品上架" },
  "Featured finds": { km: "ទំនិញពិសេស", en: "Featured finds", 'zh-CN': "精选好物" },
  "HOUTLY MARKETPLACE": { km: "ទីផ្សារអនឡាញ HOUTLY", en: "HOUTLY MARKETPLACE", 'zh-CN': "HOUTLY 网上商城" },
  "Discover something you’ll love.": { km: "ស្វែងរកអ្វីដែលអ្នកនឹងពេញចិត្ត។", en: "Discover something you’ll love.", 'zh-CN': "发现心仪好物。" },
  "Explore trusted shops and great finds.": { km: "ស្វែងរកហាងដែលគួរឱ្យទុកចិត្ត និងទំនិញល្អៗ។", en: "Explore trusted shops and great finds.", 'zh-CN': "探索值得信赖的店铺与精选好物。" },
  "NEW ARRIVALS": { km: "ទំនិញថ្មីៗ", en: "NEW ARRIVALS", 'zh-CN': "新品上架" },
  "Find your next favorite thing.": { km: "ស្វែងរកទំនិញដែលអ្នកចូលចិត្តបន្ទាប់។", en: "Find your next favorite thing.", 'zh-CN': "发现下一件心仪好物。" },
  "Browse new products from local sellers.": { km: "មើលទំនិញថ្មីៗពីអ្នកលក់ក្នុងស្រុក។", en: "Browse new products from local sellers.", 'zh-CN': "浏览本地卖家的新品。" },
  "Good finds. One marketplace.": { km: "ទំនិញល្អៗ នៅក្នុងផ្សារតែមួយ។", en: "Good finds. One marketplace.", 'zh-CN': "好物汇聚，一站购齐。" },
  "Shop across categories in one place.": { km: "ទិញទំនិញគ្រប់ប្រភេទនៅកន្លែងតែមួយ។", en: "Shop across categories in one place.", 'zh-CN': "一个平台，选购多个品类。" },
  "EXPLORE MORE": { km: "ស្វែងយល់បន្ថែម", en: "EXPLORE MORE", 'zh-CN': "探索更多" },
  // Shared multi-store inventory interface
  "គ្រប់គ្រងស្តុក": { km: "គ្រប់គ្រងស្តុក", en: "Stock Management", 'zh-CN': "库存管理" },
  "INVENTORY MANAGEMENT": { km: "គ្រប់គ្រងស្តុក", en: "INVENTORY MANAGEMENT", 'zh-CN': "库存管理" },
  "ការបន្តសុពលភាព": { km: "ការបន្តសុពលភាព", en: "Renewals", 'zh-CN': "商品续期" },
  "បន្ថែមផលិតផល": { km: "បន្ថែមផលិតផល", en: "Add product", 'zh-CN': "添加商品" },
  "ផលិតផលសរុប": { km: "ផលិតផលសរុប", en: "Total products", 'zh-CN': "商品总数" },
  "ដល់ពេល Renew": { km: "ដល់ពេល Renew", en: "Due to renew", 'zh-CN': "待续期" },
  "ផុតសុពលភាព": { km: "ផុតសុពលភាព", en: "Expired", 'zh-CN': "已过期" },
  "ទិដ្ឋភាពស្តុក": { km: "ទិដ្ឋភាពស្តុក", en: "Inventory overview", 'zh-CN': "库存概览" },
  "សង្ខេបស្ថានភាពផលិតផលក្នុងហាងរបស់អ្នក": { km: "សង្ខេបស្ថានភាពផលិតផលក្នុងហាងរបស់អ្នក", en: "A summary of your shop's products", 'zh-CN': "您店铺商品状态摘要" },
  "មើលផលិតផល": { km: "មើលផលិតផល", en: "View products", 'zh-CN': "查看商品" },
  "ស្តុកជិតអស់": { km: "ស្តុកជិតអស់", en: "Low stock", 'zh-CN': "库存不足" },
  "ត្រូវការយកចិត្តទុកដាក់": { km: "ត្រូវការយកចិត្តទុកដាក់", en: "Needs attention", 'zh-CN': "需要关注" },
  "ជ្រើសរើសផលិតផលដែលអាច Renew ទាំងអស់": { km: "ជ្រើសរើសផលិតផលដែលអាច Renew ទាំងអស់", en: "Select all renewable products", 'zh-CN': "选择所有可续期商品" },
  "Renew ដែលបានជ្រើស": { km: "Renew ដែលបានជ្រើស", en: "Renew selected", 'zh-CN': "续期所选商品" },
  "មិនមានផលិតផលដល់ពេល Renew ទេ": { km: "មិនមានផលិតផលដល់ពេល Renew ទេ", en: "No products are due for renewal", 'zh-CN': "目前没有到期商品" },
  "Renew ផលិតផលជាក្រុម": { km: "Renew ផលិតផលជាក្រុម", en: "Bulk renew products", 'zh-CN': "批量续期商品" },
  "សូមជ្រើសរើសផលិតផលដែលអាច Renew បាន។": { km: "សូមជ្រើសរើសផលិតផលដែលអាច Renew បាន។", en: "Select products that are eligible for renewal.", 'zh-CN': "请选择符合续期条件的商品。" },
  "ផលិតផលអាច Renew បាន": { km: "ផលិតផលអាច Renew បាន", en: "Products eligible for renewal", 'zh-CN': "符合续期条件的商品" },
  "ជ្រើសរើសផលិតផលអាច Renew ក្នុងបញ្ជីនេះទាំងអស់": { km: "ជ្រើសរើសផលិតផលអាច Renew ក្នុងបញ្ជីនេះទាំងអស់", en: "Select all renewable products in this view", 'zh-CN': "选择此列表中所有可续期商品" },
  "មិនកំណត់ចំនួន": { km: "មិនកំណត់ចំនួន", en: "Unlimited quantity", 'zh-CN': "不限数量" },
  // Stock, store catalogue, buyer reviews
  "ស្តុក": { 'zh-CN': "库存", en: "Stock" },
  "វីដេអូ YouTube": { en: "YouTube video", 'zh-CN': "YouTube 视频" },
  "មិនកំណត់ (មានស្តុក)": { en: "Not set (in stock)", 'zh-CN': "不限（有货）" },
  "ទុកទទេ = មានស្តុក · 0 = អស់ស្តុក": { en: "Leave empty = in stock · 0 = out of stock", 'zh-CN': "留空 = 有货 · 0 = 缺货" },
  "ចំនួនស្តុក": { 'zh-CN': "库存数量", en: "Stock quantity" },
  "ចំនួនស្តុក (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "库存数量（可选）", en: "Stock quantity (optional)" },
  "មិនកំណត់": { 'zh-CN': "不限", en: "Unlimited" },
  "ចុចដើម្បីបើកសន្ទនា": { 'zh-CN': "点击打开对话", en: "Tap to open the conversation" },
  "ប្រភេទមេ": { 'zh-CN': "主类别", en: "Main categories" },
  "តម្រងទំនិញក្នុងហាង": { 'zh-CN': "店铺筛选", en: "Shop filters" },
  "ទំនិញក្នុងហាង": { 'zh-CN': "店铺商品", en: "Shop products" },
  "តម្លៃខ្ពស់បំផុត": { 'zh-CN': "最高价格", en: "Maximum price" },
  "មិនមានទំនិញដែលត្រូវនឹងការស្វែងរកទេ": { 'zh-CN': "没有符合搜索的商品", en: "No products match your search" },
  "សូមសាកល្បងពាក្យស្វែងរក ឬតម្រងផ្សេង។": { 'zh-CN': "请尝试其他搜索词或筛选条件。", en: "Try another search or filter." },
  "កម្ពុជា": { 'zh-CN': "柬埔寨", en: "Cambodia" },
  "រូបពីអ្នកទិញ": { 'zh-CN': "买家图片", en: "Buyer photos" },
  "មានរូបភាព": { 'zh-CN': "有图片", en: "With photos" },
  "បានទិញ": { 'zh-CN': "已购买", en: "Purchased" },
  "មិនទាន់មានការវាយតម្លៃ": { 'zh-CN': "暂无评价", en: "No reviews yet" },
  "មិនមានការវាយតម្លៃតាមតម្រងនេះទេ": { 'zh-CN': "没有符合此筛选的评价", en: "No reviews match this filter" },
  "សាកជ្រើសតម្រងផ្សេង។": { 'zh-CN': "请尝试其他筛选。", en: "Try another filter." },
  "អ្នកទិញដំបូងគេ អាចចែករំលែកបទពិសោធន៍ និងរូបភាពនៅទីនេះ។": { 'zh-CN': "成为第一位在这里分享体验和图片的买家。", en: "Be the first buyer to share your experience and photos here." },
  "ចែករំលែកបទពិសោធន៍ទិញទំនិញ": { 'zh-CN': "分享您的购物体验", en: "Share your buying experience" },
  "ជ្រើសរើសផ្កាយ ១ ដល់ ៥ និងសរសេរមតិយោបល់របស់អ្នក។": { 'zh-CN': "选择 1 至 5 星并写下您的评价。", en: "Choose 1 to 5 stars and write your review." },
  "ការបញ្ជាទិញដែលបានបញ្ចប់": { 'zh-CN': "已完成的订单", en: "Completed order" },
  "មតិយោបល់ (មិនចាំបាច់)": { 'zh-CN': "评价（可选）", en: "Review (optional)" },
  "រូបភាព (មិនចាំបាច់ · អតិបរមា ៥)": { 'zh-CN': "图片（可选 · 最多 5 张）", en: "Photos (optional · up to 5)" },
  "បន្ថែមរូបភាព": { 'zh-CN': "添加图片", en: "Add photos" },
  "ដករូបនេះចេញ": { 'zh-CN': "移除此图片", en: "Remove this photo" },
  "ផ្ញើការវាយតម្លៃ": { 'zh-CN': "提交评价", en: "Submit review" },
  "អាចដាក់រូបបានអតិបរមា ៥ រូប។": { 'zh-CN': "最多可添加 5 张图片。", en: "You can add up to 5 photos." },
  "សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។": { 'zh-CN': "请使用不超过 10MB 的 JPG / PNG / WEBP。", en: "Use JPG / PNG / WEBP up to 10MB." },
  "រូបភាពត្រូវជា JPG, PNG ឬ WEBP មិនលើស ៥ រូប និងមិនលើស 20MB ក្នុងមួយរូប។": { 'zh-CN': "图片须为 JPG、PNG 或 WEBP，最多 5 张，每张不超过 10MB。", en: "Photos must be JPG, PNG or WEBP, up to 5 photos and 10MB each." },
  "មិនអាចផ្ទុករូបភាពបានទេ។ សូមព្យាយាមម្តងទៀត។": { 'zh-CN': "无法上传图片，请重试。", en: "Could not upload the photos. Please try again." },
  // Chat: online + archive
  "អនឡាញ": { 'zh-CN': "在线", en: "Online" },
  "បណ្ណសារ": { 'zh-CN': "归档", en: "Archive" },
  "← ប្រអប់សារ": { 'zh-CN': "← 收件箱", en: "← Inbox" },
  "ដាក់ក្នុងបណ្ណសារ": { 'zh-CN': "归档", en: "Archive" },
  "យកចេញពីបណ្ណសារ": { 'zh-CN': "取消归档", en: "Unarchive" },
  "មិនមានសន្ទនាក្នុងបណ្ណសារទេ។": { 'zh-CN': "没有已归档的对话。", en: "No archived conversations." },
  "បានដាក់សន្ទនាក្នុងបណ្ណសារ។": { 'zh-CN': "对话已归档。", en: "Conversation archived." },
  "បានយកសន្ទនាចេញពីបណ្ណសារ។": { 'zh-CN': "对话已移回收件箱。", en: "Conversation moved back to the inbox." },
  "មិនអាចរក្សាទុកសន្ទនាក្នុងបណ្ណសារបានទេ។": { 'zh-CN': "无法归档对话。", en: "Could not archive the conversation." },
  "សួរអំពីផលិតផលនេះ": { 'zh-CN': "咨询此商品", en: "Ask about this product" },
  // Product types (3rd level)
  "Gaming Laptop": { 'zh-CN': "游戏本", en: "Gaming Laptop" },
  "Office / Business": { 'zh-CN': "办公 / 商务", en: "Office / Business" },
  "សម្រាប់សិស្ស": { 'zh-CN': "学生适用", en: "For students" },
  "Design & Creator": { 'zh-CN': "设计 / 创作", en: "Design & Creator" },
  "Thin & Light": { 'zh-CN': "轻薄本", en: "Thin & Light" },
  "2-in-1 / Touch": { 'zh-CN': "二合一 / 触屏", en: "2-in-1 / Touch" },
  "Workstation": { 'zh-CN': "工作站", en: "Workstation" },
  "Gaming PC": { 'zh-CN': "游戏主机", en: "Gaming PC" },
  "Office PC": { 'zh-CN': "办公主机", en: "Office PC" },
  "Mini PC": { 'zh-CN': "迷你主机", en: "Mini PC" },
  "Server": { 'zh-CN': "服务器", en: "Server" },
  "Office AIO": { 'zh-CN': "办公一体机", en: "Office AIO" },
  "Home AIO": { 'zh-CN': "家用一体机", en: "Home AIO" },
  "Touch AIO": { 'zh-CN': "触屏一体机", en: "Touch AIO" },
  "Gaming Monitor": { 'zh-CN': "电竞显示器", en: "Gaming Monitor" },
  "Office Monitor": { 'zh-CN': "办公显示器", en: "Office Monitor" },
  "Design Monitor (4K)": { 'zh-CN': "设计显示器 (4K)", en: "Design Monitor (4K)" },
  "Curved Monitor": { 'zh-CN': "曲面显示器", en: "Curved Monitor" },
  "Portable Monitor": { 'zh-CN': "便携显示器", en: "Portable Monitor" },
  "CPU": { 'zh-CN': "处理器", en: "CPU" },
  "RAM": { 'zh-CN': "内存", en: "RAM" },
  "GPU / VGA": { 'zh-CN': "显卡", en: "GPU / VGA" },
  "Motherboard": { 'zh-CN': "主板", en: "Motherboard" },
  "HDD": { 'zh-CN': "机械硬盘", en: "HDD" },
  "SATA SSD": { 'zh-CN': "SATA 固态硬盘", en: "SATA SSD" },
  "NVMe / M.2 SSD": { 'zh-CN': "NVMe / M.2 固态硬盘", en: "NVMe / M.2 SSD" },
  "External SSD": { 'zh-CN': "移动固态硬盘", en: "External SSD" },
  "USB Flash Drive": { 'zh-CN': "U 盘", en: "USB Flash Drive" },
  "Power Supply": { 'zh-CN': "电源", en: "Power Supply" },
  "Case & Cooling": { 'zh-CN': "机箱 / 散热", en: "Case & Cooling" },
  "Backpack": { 'zh-CN': "双肩包", en: "Backpack" },
  "Sleeve": { 'zh-CN': "内胆包", en: "Sleeve" },
  "Computer Bag": { 'zh-CN': "电脑包", en: "Computer Bag" },
  "Hard Case": { 'zh-CN': "硬壳包", en: "Hard Case" },
  "សម្ភារៈផលិត": { 'zh-CN': "材质", en: "Material" },
  "Nylon": { 'zh-CN': "尼龙", en: "Nylon" },
  "Polyester": { 'zh-CN': "聚酯纤维", en: "Polyester" },
  "Neoprene": { 'zh-CN': "氯丁橡胶", en: "Neoprene" },
  "Messenger Bag": { 'zh-CN': "单肩包", en: "Messenger Bag" },
  "Mechanical Keyboard": { 'zh-CN': "机械键盘", en: "Mechanical Keyboard" },
  "Wireless Keyboard": { 'zh-CN': "无线键盘", en: "Wireless Keyboard" },
  "Gaming Keyboard": { 'zh-CN': "游戏键盘", en: "Gaming Keyboard" },
  "Office Keyboard": { 'zh-CN': "办公键盘", en: "Office Keyboard" },
  "Wireless Mouse": { 'zh-CN': "无线鼠标", en: "Wireless Mouse" },
  "Gaming Mouse": { 'zh-CN': "游戏鼠标", en: "Gaming Mouse" },
  "Office Mouse": { 'zh-CN': "办公鼠标", en: "Office Mouse" },
  "Trackpad": { 'zh-CN': "触控板", en: "Trackpad" },
  "Laptop Charger": { 'zh-CN': "笔记本充电器", en: "Laptop Charger" },
  "USB-C / PD Charger": { 'zh-CN': "USB-C / PD 充电器", en: "USB-C / PD Charger" },
  "Power Bank": { 'zh-CN': "充电宝", en: "Power Bank" },
  "HDMI / DisplayPort": { 'zh-CN': "HDMI / DP 线", en: "HDMI / DisplayPort" },
  "USB-C Hub": { 'zh-CN': "USB-C 扩展坞", en: "USB-C Hub" },
  "Adapter": { 'zh-CN': "转接头", en: "Adapter" },
  "Network Cable": { 'zh-CN': "网线", en: "Network Cable" },
  "Webcam": { 'zh-CN': "摄像头", en: "Webcam" },
  "Microphone": { 'zh-CN': "麦克风", en: "Microphone" },
  "Headphones": { 'zh-CN': "头戴耳机", en: "Headphones" },
  "Earbuds": { 'zh-CN': "入耳式耳机", en: "Earbuds" },
  "Gaming Headset": { 'zh-CN': "游戏耳机", en: "Gaming Headset" },
  "Speaker": { 'zh-CN': "音箱", en: "Speaker" },
  "Laptop Stand": { 'zh-CN': "笔记本支架", en: "Laptop Stand" },
  "Mouse Pad": { 'zh-CN': "鼠标垫", en: "Mouse Pad" },
  "Cooling Pad": { 'zh-CN': "散热垫", en: "Cooling Pad" },
  "Other Accessories": { km: "ផ្សេងៗ", 'zh-CN': "其他配件", en: "Other Accessories" },
  "iPhone": { 'zh-CN': "iPhone", en: "iPhone" },
  "Samsung Galaxy": { 'zh-CN': "三星 Galaxy", en: "Samsung Galaxy" },
  "Xiaomi / Redmi": { 'zh-CN': "小米 / 红米", en: "Xiaomi / Redmi" },
  "OPPO": { 'zh-CN': "OPPO", en: "OPPO" },
  "Vivo": { 'zh-CN': "vivo", en: "Vivo" },
  "Huawei": { 'zh-CN': "华为", en: "Huawei" },
  "ទូរស័ព្ទផ្សេងៗ": { 'zh-CN': "其他手机", en: "Other phones" },
  "iPad": { 'zh-CN': "iPad", en: "iPad" },
  "Android Tablet": { 'zh-CN': "安卓平板", en: "Android Tablet" },
  "Kids Tablet": { 'zh-CN': "儿童平板", en: "Kids Tablet" },
  "Laptop": { 'zh-CN': "笔记本电脑", en: "Laptop" },
  "Desktop PC": { 'zh-CN': "台式电脑", en: "Desktop PC" },
  "Case & Cover": { 'zh-CN': "手机壳", en: "Case & Cover" },
  "Screen Protector": { 'zh-CN': "屏幕保护膜", en: "Screen Protector" },
  "Charger & Cable": { 'zh-CN': "充电器 / 数据线", en: "Charger & Cable" },
  "Phone Holder": { 'zh-CN': "手机支架", en: "Phone Holder" },
  "Mirrorless": { 'zh-CN': "无反相机", en: "Mirrorless" },
  "DSLR": { 'zh-CN': "单反相机", en: "DSLR" },
  "Action Camera": { 'zh-CN': "运动相机", en: "Action Camera" },
  "Camera Lens": { 'zh-CN': "镜头", en: "Camera Lens" },
  "Security Camera": { 'zh-CN': "监控摄像头", en: "Security Camera" },
  "Gaming Console": { 'zh-CN': "游戏机", en: "Gaming Console" },
  "Controller": { 'zh-CN': "手柄", en: "Controller" },
  "Games": { 'zh-CN': "游戏", en: "Games" },
  "Router": { 'zh-CN': "路由器", en: "Router" },
  "Switch": { 'zh-CN': "交换机", en: "Switch" },
  "Wi-Fi Extender": { 'zh-CN': "Wi-Fi 扩展器", en: "Wi-Fi Extender" },
  "4G / 5G Modem": { 'zh-CN': "4G / 5G 随身WiFi", en: "4G / 5G Modem" },
  "Printer": { 'zh-CN': "打印机", en: "Printer" },
  "Scanner": { 'zh-CN': "扫描仪", en: "Scanner" },
  "Ink & Toner": { 'zh-CN': "墨水 / 碳粉", en: "Ink & Toner" },
  "Software License": { 'zh-CN': "软件授权", en: "Software License" },
  "Antivirus": { 'zh-CN': "杀毒软件", en: "Antivirus" },
  "Microsoft Office": { 'zh-CN': "Microsoft Office", en: "Microsoft Office" },
  "Smartwatch": { 'zh-CN': "智能手表", en: "Smartwatch" },
  "Smart Home": { 'zh-CN': "智能家居", en: "Smart Home" },
  "TV": { 'zh-CN': "电视", en: "TV" },
  "Other Electronics": { 'zh-CN': "其他电子产品", en: "Other Electronics" },
  "Sedan": { 'zh-CN': "轿车", en: "Sedan" },
  "SUV": { 'zh-CN': "SUV", en: "SUV" },
  "Crossover": { 'zh-CN': "跨界车", en: "Crossover" },
  "Pickup": { 'zh-CN': "皮卡", en: "Pickup" },
  "Van": { 'zh-CN': "面包车", en: "Van" },
  "Luxury Car": { 'zh-CN': "豪华车", en: "Luxury Car" },
  "Electric Car": { 'zh-CN': "电动车", en: "Electric Car" },
  "Hybrid Car": { 'zh-CN': "混动车", en: "Hybrid Car" },
  "Scooter": { 'zh-CN': "踏板车", en: "Scooter" },
  "Underbone": { 'zh-CN': "弯梁摩托", en: "Underbone" },
  "Sport Motorcycle": { 'zh-CN': "跑车摩托", en: "Sport Motorcycle" },
  "Electric Motorcycle": { 'zh-CN': "电动摩托", en: "Electric Motorcycle" },
  "Tuk Tuk": { 'zh-CN': "嘟嘟车", en: "Tuk Tuk" },
  "Remork": { 'zh-CN': "摩托拖车", en: "Remork" },
  "Truck": { 'zh-CN': "卡车", en: "Truck" },
  "Mini Truck": { 'zh-CN': "小货车", en: "Mini Truck" },
  "Bus": { 'zh-CN': "客车", en: "Bus" },
  "Bicycle": { 'zh-CN': "自行车", en: "Bicycle" },
  "Mountain Bike": { 'zh-CN': "山地车", en: "Mountain Bike" },
  "E-Bike": { 'zh-CN': "电动自行车", en: "E-Bike" },
  "Kids Bike": { 'zh-CN': "儿童自行车", en: "Kids Bike" },
  "Engine Parts": { 'zh-CN': "发动机配件", en: "Engine Parts" },
  "Tires & Wheels": { 'zh-CN': "轮胎 / 轮毂", en: "Tires & Wheels" },
  "Battery": { 'zh-CN': "电瓶", en: "Battery" },
  "Helmet": { 'zh-CN': "头盔", en: "Helmet" },
  "Accessories": { 'zh-CN': "配件", en: "Accessories" },
  "អាវ": { 'zh-CN': "上衣", en: "Tops" },
  "ខោ": { 'zh-CN': "裤子", en: "Pants" },
  "អាវក្រៅ": { 'zh-CN': "外套", en: "Jackets" },
  "ឈុតកីឡា": { 'zh-CN': "运动服", en: "Sportswear" },
  "ឈុតផ្លូវការ": { 'zh-CN': "正装", en: "Formal wear" },
  "រ៉ូប": { 'zh-CN': "连衣裙", en: "Dresses" },
  "សំពត់": { 'zh-CN': "半身裙", en: "Skirts" },
  "ក្មេងប្រុស": { 'zh-CN': "男童", en: "Boys" },
  "ក្មេងស្រី": { 'zh-CN': "女童", en: "Girls" },
  "ទារក": { 'zh-CN': "婴儿", en: "Baby" },
  "ស្បែកជើងកីឡា": { 'zh-CN': "运动鞋", en: "Sneakers" },
  "ស្បែកជើងផ្លូវការ": { 'zh-CN': "正装鞋", en: "Formal shoes" },
  "ស្បែកជើងផ្ទាត់": { 'zh-CN': "凉拖鞋", en: "Sandals" },
  "ស្បែកជើងកែងចោត": { 'zh-CN': "高跟鞋", en: "High heels" },
  "កាបូបដៃ": { 'zh-CN': "手提包", en: "Handbags" },
  "កាបូបស្ពាយ": { 'zh-CN': "挎包", en: "Shoulder bags" },
  "កាបូបលុយ": { 'zh-CN': "钱包", en: "Wallets" },
  "វ៉ាលី": { 'zh-CN': "行李箱", en: "Luggage" },
  "នាឡិកា": { 'zh-CN': "手表", en: "Watches" },
  "វ៉ែនតា": { 'zh-CN': "眼镜", en: "Glasses" },
  "គ្រឿងអលង្ការ": { 'zh-CN': "首饰", en: "Jewelry" },
  "គ្រែ": { 'zh-CN': "床", en: "Beds" },
  "ពូក": { 'zh-CN': "床垫", en: "Mattresses" },
  "ទូខោអាវ": { 'zh-CN': "衣柜", en: "Wardrobes" },
  "តុតុបតែងមុខ": { 'zh-CN': "梳妆台", en: "Dressing tables" },
  "សាឡុង": { 'zh-CN': "沙发", en: "Sofas" },
  "តុកាហ្វេ": { 'zh-CN': "茶几", en: "Coffee tables" },
  "ទូទូរទស្សន៍": { 'zh-CN': "电视柜", en: "TV stands" },
  "ធ្នើរ": { 'zh-CN': "置物架", en: "Shelves" },
  "តុបាយ": { 'zh-CN': "餐桌", en: "Dining tables" },
  "កៅអី": { 'zh-CN': "椅子", en: "Chairs" },
  "ទូចាន": { 'zh-CN': "碗柜", en: "Kitchen cabinets" },
  "គ្រឿងប្រើប្រាស់ផ្ទះបាយ": { 'zh-CN': "厨房用品", en: "Kitchenware" },
  "តុការិយាល័យ": { 'zh-CN': "办公桌", en: "Office desks" },
  "កៅអីការិយាល័យ": { 'zh-CN': "办公椅", en: "Office chairs" },
  "ទូឯកសារ": { 'zh-CN': "文件柜", en: "File cabinets" },
  "ភ្លើងបំភ្លឺ": { 'zh-CN': "灯具", en: "Lighting" },
  "វាំងនន": { 'zh-CN': "窗帘", en: "Curtains" },
  "កំរាល": { 'zh-CN': "地毯", en: "Rugs" },
  "គ្រឿងតុបតែង": { 'zh-CN': "装饰品", en: "Decor" },
  // Product tags
  "តម្លៃសមរម្យ": { 'zh-CN': "实惠", en: "Budget" },
  "ថ្មីក្នុងប្រអប់": { 'zh-CN': "全新未拆", en: "New in box" },
  "មានធានា": { 'zh-CN': "有保修", en: "Warranty" },
  "ដឹកជញ្ជូនដល់ផ្ទះ": { 'zh-CN': "送货上门", en: "Home delivery" },
  "ស្រាល ងាយកាន់": { 'zh-CN': "轻薄便携", en: "Lightweight" },
  "ថ្មប្រើបានយូរ": { 'zh-CN': "长续航", en: "Long battery life" },
  "សម្រាប់ Laptop": { 'zh-CN': "笔记本适用", en: "For laptops" },
  "កាមេរ៉ាល្អ": { 'zh-CN': "拍照好", en: "Great camera" },
  "ពីរស៊ីម": { 'zh-CN': "双卡", en: "Dual SIM" },
  "សន្សំប្រេង": { 'zh-CN': "省油", en: "Fuel saving" },
  "ក្រដាសពន្ធគ្រប់": { 'zh-CN': "手续齐全", en: "Full papers" },
  "សម្រាប់គ្រួសារ": { 'zh-CN': "家用", en: "For families" },
  "បុរស": { 'zh-CN': "男士", en: "Men" },
  "នារី": { 'zh-CN': "女士", en: "Women" },
  "កុមារ": { 'zh-CN': "儿童", en: "Kids" },
  "ទៅធ្វើការ": { 'zh-CN': "通勤", en: "Workwear" },
  "កីឡា": { 'zh-CN': "运动", en: "Sports" },
  "បន្ទប់ទទួលភ្ញៀវ": { 'zh-CN': "客厅", en: "Living room" },
  "ផ្ទះបាយ": { 'zh-CN': "厨房", en: "Kitchen" },
  "កន្លែងតូច": { 'zh-CN': "小空间", en: "Small spaces" },
  "ជិតសាលារៀន": { 'zh-CN': "近学校", en: "Near schools" },
  "ជិតផ្សារ": { 'zh-CN': "近市场", en: "Near markets" },
  "មានចំណត": { 'zh-CN': "有停车位", en: "Parking" },
  "ស្លាក": { 'zh-CN': "标签", en: "Tags" },
  "វាយស្លាក ហើយចុច Enter": { 'zh-CN': "输入标签后按回车", en: "Type a tag and press Enter" },
  "បន្ថែមស្លាក": { 'zh-CN': "添加标签", en: "Add tag" },
  "ដកស្លាកចេញ": { 'zh-CN': "移除标签", en: "Remove tag" },
  // Home jobs box
  "ការងារថ្មីៗ": { 'zh-CN': "最新职位", en: "Latest jobs" },
  "មិនទាន់មានការងារថ្មីទេ": { 'zh-CN': "暂无新职位", en: "No new jobs yet" },
  // Job detail + location labels
  "ការពិពណ៌នាការងារ": { 'zh-CN': "职位描述", en: "Job description" },
  "ព័ត៌មានសង្ខេប": { 'zh-CN': "概要", en: "Summary" },
  "អ្នកផុសប្រកាសនេះ": { 'zh-CN': "发布者", en: "Posted by" },
  "ឆាតជាមួយអ្នកផុស": { 'zh-CN': "联系发布者", en: "Chat with poster" },
  "រូបភាព": { 'zh-CN': "图片", en: "Photos" },
  "មើលផែនទី": { 'zh-CN': "查看地图", en: "View map" },
  "រាជធានី/ខេត្ត": { 'zh-CN': "省 / 首都", en: "Province" },
  "ស្រុក/ក្រុង/ខណ្ឌ": { 'zh-CN': "区 / 县 / 市", en: "District" },
  "ឃុំ/សង្កាត់": { 'zh-CN': "乡 / 分区", en: "Commune" },
  "ភូមិ": { 'zh-CN': "村", en: "Village" },
  "ខណ្ឌ": { 'zh-CN': "区", en: "District" },
  "សង្កាត់": { 'zh-CN': "分区", en: "Commune" },
  "អាសយដ្ឋាន": { 'zh-CN': "地址", en: "Address" },
  // Jobs page
  "ប្រាក់ខែចាប់ពី ($)": { 'zh-CN': "薪资起 ($)", en: "Salary from ($)" },
  "ទីតាំង (រាជធានី/ខេត្ត)": { 'zh-CN': "地点（省）", en: "Location (province)" },
  "តាមកិច្ចសន្យា": { 'zh-CN': "合同", en: "Contract" },
  "កម្មសិក្សា": { 'zh-CN': "实习", en: "Internship" },
  "បណ្តោះអាសន្ន": { 'zh-CN': "临时", en: "Temporary" },
  "ឧ. 300": { 'zh-CN': "例如 300", en: "e.g. 300" },
  "ទម្រង់ការងារ": { 'zh-CN': "工作形式", en: "Employment type" },
  "គ្រប់រាជធានី/ខេត្ត": { 'zh-CN': "所有省份", en: "All provinces" },
  "គ្រប់ស្រុក/ក្រុង/ខណ្ឌ": { 'zh-CN': "所有区县", en: "All districts" },
  "គ្រប់ខណ្ឌ": { 'zh-CN': "所有区", en: "All khans" },
  "គ្រប់សង្កាត់": { 'zh-CN': "所有分区", en: "All sangkats" },
  "គ្រប់ឃុំ/សង្កាត់": { 'zh-CN': "所有乡/分区", en: "All communes" },
  "គ្រប់ភូមិ": { 'zh-CN': "所有村", en: "All villages" },
  "បញ្ចប់ត្រឹមនេះ": { 'zh-CN': "到此为止", en: "Stop here" },
  "សូមជ្រើសរើសទីតាំងយ៉ាងហោចណាស់ដល់ស្រុក/ខណ្ឌ។": { 'zh-CN': "请至少选择到县/区。", en: "Please choose at least the district." },
  "សូមជ្រើសរើសរាជធានី/ខេត្ត → ស្រុក/ខណ្ឌ (ឃុំ និងភូមិ មិនចាំបាច់)": { 'zh-CN': "请选择首都/省 → 县/区（乡和村可不选）", en: "Choose province → district (commune and village are optional)" },
  "ទីតាំងផលិតផល *": { 'zh-CN': "商品位置 *", en: "Product location *" },
  "ទីតាំងការងារ *": { 'zh-CN': "工作地点 *", en: "Job location *" },
  "ទីតាំងអចលនទ្រព្យ *": { 'zh-CN': "房产位置 *", en: "Property location *" },
  "ការងារផ្សេងទៀត": { 'zh-CN': "其他工作", en: "More jobs" },
  "ជំនាញដែលត្រូវការ": { 'zh-CN': "所需技能", en: "Required skills" },
  "អត្ថប្រយោជន៍": { 'zh-CN': "福利", en: "Benefits" },
  "ភ្លេចពាក្យសម្ងាត់?": { 'zh-CN': "忘记密码？", en: "Forgot password?" },
  "ឬ": { 'zh-CN': "或", en: "or" },
  "ដំណឹង": { 'zh-CN': "通知", en: "Alerts" },
  "ហាងពេញនិយម": { 'zh-CN': "热门店铺", en: "Popular stores" },
  "មិនទាន់មានហាងទេ": { 'zh-CN': "暂无店铺", en: "No stores yet" },
  "លក់ដាច់": { 'zh-CN': "热销", en: "Best sellers" },
  "បញ្ចុះតម្លៃ": { 'zh-CN': "折扣", en: "Deals" },
  "លក់ដាច់ និងបញ្ចុះតម្លៃ": { 'zh-CN': "热销与折扣", en: "Best sellers and deals" },
  "មិនទាន់មានទំនិញបញ្ចុះតម្លៃទេ": { 'zh-CN': "暂无折扣商品", en: "No deals yet" },
  "តម្លៃដើម មុនបញ្ចុះ (USD)": { 'zh-CN': "原价（折扣前，USD）", en: "Original price before discount (USD)" },
  "មិនចាំបាច់": { 'zh-CN': "可不填", en: "Optional" },
  "បន្ទប់ជួល និងអចលនទ្រព្យ": { 'zh-CN': "出租房与房产", en: "Rentals & property" },
  "មិនទាន់មានអចលនទ្រព្យទេ": { 'zh-CN': "暂无房产", en: "No properties yet" },
  "ប្តូររូប": { 'zh-CN': "更换图片", en: "Change picture" },
  "ដករូបចេញ": { 'zh-CN': "移除图片", en: "Remove picture" },
  "សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។": { 'zh-CN': "请使用不超过 3MB 的 JPG / PNG / WEBP。", en: "Please use JPG / PNG / WEBP up to 3MB." },
  "សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។": { 'zh-CN': "请使用不超过 20MB 的 JPG / PNG / WEBP。", en: "Please use JPG / PNG / WEBP up to 20MB." },
  "ព័ត៌មានអចលនទ្រព្យ": { 'zh-CN': "房产信息", en: "Property details" },
  "អចលនទ្រព្យស្រដៀងគ្នា": { 'zh-CN': "类似房产", en: "Similar properties" },
  "ប្រាក់ខែ": { 'zh-CN': "薪资", en: "Salary" },
  "ផុសដោយ": { 'zh-CN': "发布者", en: "Posted by" },
  "លេខទូរស័ព្ទ (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "电话（可不填）", en: "Phone (optional)" },
  "Telegram (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "Telegram（可不填）", en: "Telegram (optional)" },
  "ទំនាក់ទំនង": { 'zh-CN': "联系方式", en: "Contact" },
  "ហៅទូរស័ព្ទ": { 'zh-CN': "拨打电话", en: "Call" },
  "លេខទូរស័ព្ទមិនត្រឹមត្រូវទេ។": { 'zh-CN': "电话号码无效。", en: "Invalid phone number." },
  "Telegram username មិនត្រឹមត្រូវទេ។": { 'zh-CN': "Telegram 用户名无效。", en: "Invalid Telegram username." },  "Product Studio": { km: "Product Studio", 'zh-CN': "产品工作室", en: "Product Studio" },
  "ផ្ទាំងអ្នកគ្រប់គ្រង": { 'zh-CN': "管理后台", en: "Admin dashboard" },
  "ម៉ឺនុយអ្នកគ្រប់គ្រង": { 'zh-CN': "管理菜单", en: "Admin menu" },
  "ប្រព័ន្ធ": { 'zh-CN': "系统", en: "System" },
  "ស្ថានភាពប្រព័ន្ធ": { 'zh-CN': "系统状态", en: "System status" },
  "ការផុស": { 'zh-CN': "帖子", en: "Posts" },
  "ពិនិត្យការផុស": { 'zh-CN': "帖子审核", en: "Review posts" },
  "ហាងផ្លូវការ": { 'zh-CN': "官方店铺", en: "Official shop" },
  "គេហទំព័រ": { 'zh-CN': "网站", en: "Website" },
  "ការណែនាំសុវត្ថិភាព": { 'zh-CN': "安全提示", en: "Safety tips" },
  "ពាក្យស្នើសុំ": { 'zh-CN': "申请", en: "Applications" },
  "បដា": { 'zh-CN': "横幅", en: "Banners" },
  "Watermark": { 'zh-CN': "水印", en: "Watermark" },
  "បានបដិសេធ / បិទ": { 'zh-CN': "已拒绝 / 已关闭", en: "Rejected / closed" },
  "មិនទាន់ដាក់ឯកសារ": { 'zh-CN': "未上传文件", en: "No document yet" },
  "ឯកសារមិនគ្រប់": { 'zh-CN': "文件不全", en: "Missing documents" },
  "ឯកសារមិនទាន់គ្រប់ ៣ ដូច្នេះមិនទាន់អាចអនុម័តបានទេ។": { 'zh-CN': "三份文件尚未齐全，暂时无法批准。", en: "Not all three documents are in yet, so it cannot be approved." },
  "ម្ចាស់កាន់អត្តសញ្ញាណប័ណ្ណនៅហាង": { 'zh-CN': "店主在店内手持身份证", en: "Owner holding ID at the shop" },
  "មុខហាង": { 'zh-CN': "店面", en: "Shop front" },
  "មូលហេតុបដិសេធ · ចុចដើម្បីបន្ថែមអត្ថបទគំរូ": { 'zh-CN': "拒绝原因 · 点击添加模板文字", en: "Reason · tap to add a ready-made message" },
  "ឯកសារដែលបានជ្រើស នឹងត្រូវដាក់ម្តងទៀត · អ្នកលក់ឃើញសារនេះ": { 'zh-CN': "所选文件需重新上传 · 卖家会看到此消息", en: "Chosen documents must be sent again · the seller sees this message" },
  "កែចំនួន": { 'zh-CN': "调整数量", en: "Adjusted" },
  "កែព័ត៌មាន": { 'zh-CN': "编辑", en: "Edit" },
  "កែព័ត៌មានទំនិញ": { 'zh-CN': "编辑商品", en: "Edit item" },
  "កំណត់សម្គាល់ ឧ. ទិញពីអ្នកផ្គត់ផ្គង់": { 'zh-CN': "备注，例如：从供应商进货", en: "Note, e.g. bought from supplier" },
  "គ្រប់គ្រងទំនិញក្នុងហាង និងឃ្លាំង ជំនួស Excel — ឯកជន មើលឃើញតែអ្នក។": { 'zh-CN': "用它代替 Excel 管理店铺和仓库的商品——私密，仅您可见。", en: "Manage stock in your shop and warehouses instead of Excel — private, only you can see it." },
  "ចាប់ផ្តើមស្តុករបស់អ្នក": { 'zh-CN': "开始建立您的库存", en: "Start your stock" },
  "ចូល": { 'zh-CN': "入库", en: "In" },
  "ចេញ": { 'zh-CN': "出库", en: "Out" },
  "ច្រើនឃ្លាំង · ជូនដំណឹងស្តុកជិតអស់": { 'zh-CN': "多仓库 · 低库存提醒", en: "Several warehouses · low-stock alerts" },
  "ជិតអស់": { 'zh-CN': "库存不足", en: "Low" },
  "ជូនដំណឹងពេលនៅសល់": { 'zh-CN': "低于此数量时提醒", en: "Alert when stock is at" },
  "ឈ្មោះទីតាំងថ្មី ឧ. ឃ្លាំង ទួលគោក": { 'zh-CN': "新地点名称，例如：Toul Kork 仓库", en: "New location name, e.g. Toul Kork warehouse" },
  "ឈ្មោះទំនិញ": { 'zh-CN': "商品名称", en: "Item name" },
  "ដកមួយ": { 'zh-CN': "减一", en: "Remove one" },
  "ដាក់ barcode ក្នុងប្រអប់": { 'zh-CN': "将条码对准框内", en: "Put the barcode inside the frame" },
  "តម្លៃ និងចំនួនត្រូវជាលេខចាប់ពី 0។": { 'zh-CN': "价格和数量必须是 0 或以上的数字。", en: "Prices and amounts must be numbers of 0 or more." },
  "តម្លៃដើម": { 'zh-CN': "成本价", en: "Cost" },
  "តម្លៃដើម ($)": { 'zh-CN': "成本价 ($)", en: "Cost ($)" },
  "តម្លៃលក់": { 'zh-CN': "售价", en: "Price" },
  "តម្លៃលក់ ($)": { 'zh-CN': "售价 ($)", en: "Price ($)" },
  "ទូរសព្ទនេះមិនអាចបើកភ្លើងបានទេ។": { 'zh-CN': "此手机无法开启闪光灯。", en: "This phone can't turn on the light." },
  "ទំនិញបានកែ": { 'zh-CN': "个商品已修改", en: "items changed" },
  "នាំចូល": { 'zh-CN': "导入", en: "Imported" },
  "បង្កើតទំនិញថ្មីជាមួយ barcode នេះ?": { 'zh-CN': "用此条码创建新商品？", en: "Create a new item with this barcode?" },
  "បន្ថែមទីតាំង": { 'zh-CN': "添加地点", en: "Add location" },
  "+ បន្ថែមទីតាំង": { 'zh-CN': "+ 添加地点", en: "+ Add location" },
  "បន្ថែមទំនិញដំបូង ឬស្កេន barcode ដើម្បីបន្ថែមលឿន។": { 'zh-CN': "添加第一个商品，或扫描条码快速添加。", en: "Add your first item, or scan a barcode to add it quickly." },
  "បន្ថែមមួយ": { 'zh-CN': "加一", en: "Add one" },
  "បានកាត់ស្តុក។": { 'zh-CN': "已出库。", en: "Stock taken out." },
  "បានបញ្ចូលស្តុក។": { 'zh-CN': "已入库。", en: "Stock added." },
  "បានបន្ថែមទីតាំង។": { 'zh-CN': "已添加地点。", en: "Location added." },
  "បានបន្ថែមទំនិញ។": { 'zh-CN': "已添加商品。", en: "Item added." },
  "បានរក្សាទុកទំនិញ។": { 'zh-CN': "商品已保存。", en: "Item saved." },
  "បានរក្សាទុកស្តុក។": { 'zh-CN': "库存已保存。", en: "Stock saved." },
  "បានលុបទំនិញ។": { 'zh-CN': "商品已删除。", en: "Item deleted." },
  "បោះបង់ការកែដែលមិនទាន់រក្សាទុក?": { 'zh-CN': "放弃未保存的修改？", en: "Discard unsaved changes?" },
  "ប្រវត្តិ": { 'zh-CN': "记录", en: "History" },
  "ភ្លើង": { 'zh-CN': "闪光灯", en: "Light" },
  "មានក្នុងដៃ": { 'zh-CN': "现有库存", en: "On hand" },
  "មិនចាំបាច់ · JPG, PNG, WEBP": { 'zh-CN': "可选 · JPG、PNG、WEBP", en: "Optional · JPG, PNG, WEBP" },
  "មិនទាន់មានប្រវត្តិ": { 'zh-CN': "暂无记录", en: "No history yet" },
  "មិនអាចកែស្តុកបានទេ។": { 'zh-CN': "无法更新库存。", en: "Couldn't update stock." },
  "មិនអាចបន្ថែមទីតាំងបានទេ។": { 'zh-CN': "无法添加地点。", en: "Couldn't add the location." },
  "មិនអាចបើកកាមេរ៉ាបានទេ · ចុច «វាយលេខ»": { 'zh-CN': "无法打开相机 · 请点「输入号码」", en: "Couldn't open the camera · tap «Type number»" },
  "មិនអាចផ្ទុកប្រវត្តិបានទេ។": { 'zh-CN': "无法加载记录。", en: "Couldn't load the history." },
  "មិនអាចផ្ទុកស្តុកបានទេ។": { 'zh-CN': "无法加载库存。", en: "Couldn't load stock." },
  "មិនអាចរក្សាទុកស្តុកបានទេ។": { 'zh-CN': "无法保存库存。", en: "Couldn't save stock." },
  "មិនអាចលុបទំនិញបានទេ។": { 'zh-CN': "无法删除商品。", en: "Couldn't delete the item." },
  "រកមិនឃើញ barcode នេះ": { 'zh-CN': "找不到此条码", en: "Barcode not found" },
  "រកមិនឃើញទំនិញ": { 'zh-CN': "找不到商品", en: "No items found" },
  "រូបទំនិញ": { 'zh-CN': "商品图片", en: "Item photo" },
  "លក់លើហាង": { 'zh-CN': "网店售出", en: "Sold online" },
  "លុបទំនិញនេះពីស្តុក?": { 'zh-CN': "从库存中删除此商品？", en: "Delete this item from stock?" },
  "វាយលេខ": { 'zh-CN': "输入号码", en: "Type number" },
  "វាយលេខ barcode": { 'zh-CN': "输入条码号码", en: "Type the barcode number" },
  "សូមបញ្ចូលឈ្មោះទំនិញ។": { 'zh-CN': "请输入商品名称。", en: "Enter the item name." },
  "សូមវាយចំនួនចាប់ពី 1": { 'zh-CN': "请输入 1 或以上的数量", en: "Enter an amount of 1 or more" },
  "ស្កេន barcode": { 'zh-CN': "扫描条码", en: "Scan barcode" },
  "ស្កេន barcode ដោយកាមេរ៉ាទូរសព្ទ": { 'zh-CN': "用手机相机扫描条码", en: "Scan barcodes with your phone camera" },
  "ស្តុកចូល / ចេញ": { 'zh-CN': "入库 / 出库", en: "Stock in / out" },
  "ស្តុកចូល/ចេញ និងប្រវត្តិគ្រប់ការផ្លាស់ប្តូរ": { 'zh-CN': "入库/出库，每次变动都有记录", en: "Stock in/out with a history of every change" },
  "ស្តុកតាមទីតាំង": { 'zh-CN': "各地点库存", en: "Stock by location" },
  "ស្តុកឥតគិតថ្លៃ សម្រាប់ហាងដែលបានផ្ទៀងផ្ទាត់": { 'zh-CN': "已认证店铺可免费使用库存管理", en: "Free stock management for verified shops" },
  "ស្វែងរកឈ្មោះ SKU ឬ barcode": { 'zh-CN': "搜索名称、SKU 或条码", en: "Search name, SKU or barcode" },
  "ស្វែងរកស្តុក": { 'zh-CN': "搜索库存", en: "Search stock" },
  "អ្នកផ្គត់ផ្គង់": { 'zh-CN': "供应商", en: "Supplier" },
  "ឯកជន": { 'zh-CN': "私密", en: "Private" },
  "ចាប់ពី": { 'zh-CN': "起", en: "from" },
  "ដាក់ស្នើ": { 'zh-CN': "提交", en: "Submit" },
  "កែឯកសារ": { 'zh-CN': "修改文件", en: "Fix documents" },
  "កំពុងពិនិត្យ": { 'zh-CN': "审核中", en: "Under review" },
  "ពាក្យស្នើសុំមិនទាន់ឆ្លងកាត់": { 'zh-CN': "申请未通过", en: "Application not approved yet" },
  "កែតាមសារខាងលើ ហើយដាក់ស្នើម្តងទៀត។": { 'zh-CN': "请按上述说明修改后重新提交。", en: "Fix what the message above says, then submit again." },
  "ដាក់ម្តងទៀត": { 'zh-CN': "重新上传", en: "Send again" },
  "បញ្ជាក់ការបដិសេធ": { 'zh-CN': "确认拒绝", en: "Confirm rejection" },
  "សារទៅអ្នកលក់": { 'zh-CN': "给卖家的消息", en: "Message to the seller" },
  "សូមជ្រើសមូលហេតុ ឬសរសេរសារទៅអ្នកលក់។": { 'zh-CN': "请选择原因或给卖家写一条消息。", en: "Choose a reason or write a message to the seller." },
  "រូបម្ចាស់កាន់អត្តសញ្ញាណប័ណ្ណមិនច្បាស់": { 'zh-CN': "店主手持身份证照片不清晰", en: "Owner-with-ID photo unclear" },
  "អត្តសញ្ញាណប័ណ្ណមិនច្បាស់": { 'zh-CN': "身份证不清晰", en: "ID card unclear" },
  "ឈ្មោះមិនត្រូវនឹងគណនី": { 'zh-CN': "姓名与账户不符", en: "Name doesn't match account" },
  "រូបមុខហាងមិនច្បាស់": { 'zh-CN': "店面照片不清晰", en: "Shop front photo unclear" },
  "ព័ត៌មានហាងមិនត្រឹមត្រូវ": { 'zh-CN': "店铺信息不正确", en: "Shop details incorrect" },
  "មើលពេញអេក្រង់": { 'zh-CN': "全屏查看", en: "View full screen" },
  "មិនអាចបង្ហាញ PDF នេះបានទេ។": { 'zh-CN': "无法显示此 PDF。", en: "Couldn't show this PDF." },
  "មិនទាន់ដាក់": { 'zh-CN': "未上传", en: "Not uploaded" },
  "រូបម្ចាស់កាន់អត្តសញ្ញាណប័ណ្ណនៅហាង": { 'zh-CN': "店主在店内手持身份证的照片", en: "Photo of the owner holding their ID card at the shop" },
  "អត្តសញ្ញាណប័ណ្ណ": { 'zh-CN': "身份证", en: "ID card" },
  "រូបមុខហាង": { 'zh-CN': "店面照片", en: "Shop front photo" },
  "រូបភាព · ឲ្យឃើញមុខ និងហាង": { 'zh-CN': "图片 · 需看清人脸和店铺", en: "Photo · face and shop clearly visible" },
  "រូបភាព ឬ PDF · ឲ្យអានអក្សរបានច្បាស់": { 'zh-CN': "图片或 PDF · 文字清晰可读", en: "Photo or PDF · text clearly readable" },
  "រូបភាព · ឲ្យឃើញស្លាកហាង": { 'zh-CN': "图片 · 需看清店铺招牌", en: "Photo · shop sign visible" },
  "ដាក់គ្រប់ទាំង ៣ ដើម្បីស្នើផ្ទៀងផ្ទាត់ · ហាងថ្មីអាចដាក់ពេលក្រោយ · ទំហំអតិបរមា 20MB": { 'zh-CN': "提交全部 3 份文件以申请验证 · 新店铺可稍后提交 · 最大 20MB", en: "Upload all 3 to request verification · new shops can add them later · max 20MB" },
  "ជ្រើស": { 'zh-CN': "选择", en: "Choose" },
  "បានដាក់រួច": { 'zh-CN': "已上传", en: "On file" },
  "រួចរាល់": { 'zh-CN': "已选择", en: "Ready" },
  "សូមដាក់ឯកសារគ្រប់ទាំង ៣។": { 'zh-CN': "请上传全部 3 份文件。", en: "Please upload all 3 documents." },
  "រូបភាព (JPG, PNG, WEBP) ឬ PDF · ទំហំអតិបរមា 20MB": { 'zh-CN': "图片（JPG、PNG、WEBP）或 PDF · 最大 20MB", en: "Image (JPG, PNG, WEBP) or PDF · Maximum size 20MB" },
  "ឯកសារ PDF": { 'zh-CN': "PDF 文件", en: "PDF document" },
  "បើកមើល": { 'zh-CN': "打开查看", en: "Open" },
  "សូមជ្រើសរើសរូបភាព ឬឯកសារ PDF។": { 'zh-CN': "请选择图片或 PDF 文件。", en: "Please choose an image or a PDF file." },
  "ឯកសារត្រូវមានទំហំមិនលើស 20MB។": { 'zh-CN': "文件不能超过 20MB。", en: "The file must be 20MB or smaller." },
  "ស្វែងរក ID ហាង ឈ្មោះ ឬលេខទូរសព្ទ...": { 'zh-CN': "搜索店铺 ID、名称或电话...", en: "Search shop ID, name or phone..." },
  "ស្វែងរកពាក្យស្នើសុំ": { 'zh-CN': "搜索申请", en: "Search applications" },
  "រកមិនឃើញពាក្យស្នើសុំដែលត្រូវនឹងការស្វែងរកទេ។": { 'zh-CN': "没有符合搜索的申请。", en: "No applications match your search." },
  "ព័ត៌មានពាក្យស្នើសុំ": { 'zh-CN': "申请详情", en: "Application details" },
  "មើលព័ត៌មាន": { 'zh-CN': "查看详情", en: "View details" },
  "ID ហាង": { 'zh-CN': "店铺 ID", en: "Shop ID" },
  "លេខទូរសព្ទ": { 'zh-CN': "电话", en: "Phone" },
  "ម្ចាស់គណនី": { 'zh-CN': "账户所有者", en: "Account owner" },
  "ថ្ងៃស្នើសុំ": { 'zh-CN': "申请日期", en: "Applied on" },
  "ថ្ងៃពិនិត្យ": { 'zh-CN': "审核日期", en: "Reviewed on" },
  "កំណត់សម្គាល់": { 'zh-CN': "备注", en: "Note" },
  "ឯកសារផ្ទៀងផ្ទាត់": { 'zh-CN': "验证文件", en: "Verification documents" },
  "កំពុងផ្ទុកឯកសារ...": { 'zh-CN': "正在加载文件...", en: "Loading document..." },
  "មិនអាចបើកឯកសារបានទេ។": { 'zh-CN': "无法打开文件。", en: "Could not open the document." },
  "បើកក្នុងផ្ទាំងថ្មី": { 'zh-CN': "在新标签页打开", en: "Open in new tab" },
  "ហាងនេះមិនទាន់ដាក់ឯកសារ ដូច្នេះមិនទាន់អាចអនុម័តបានទេ។": { 'zh-CN': "该店铺尚未上传文件，暂时无法批准。", en: "This shop has not uploaded a document yet, so it cannot be approved." },
  "កំណត់សម្គាល់ (មិនចាំបាច់)": { 'zh-CN': "备注（可选）", en: "Note (optional)" },
  "បានបិទ": { 'zh-CN': "已关闭", en: "Closed" },
  "ឯកសារ": { 'zh-CN': "文件", en: "Document" },
  "មើលឯកសារ": { 'zh-CN': "查看文件", en: "View document" },
  "គ្មានឯកសារ": { 'zh-CN': "无文件", en: "No document" },
  "អនុម័ត": { 'zh-CN': "批准", en: "Approve" },
  "មិនមានពាក្យស្នើសុំក្នុងផ្នែកនេះទេ។": { 'zh-CN': "此处没有申请。", en: "No applications here." },
  "វាយ ID ហាង ឬកូដផុស...": { 'zh-CN': "输入店铺 ID 或帖子编号...", en: "Type a shop ID or post code..." },
  "ស្វែងរក ID ហាង ឬកូដផុស": { 'zh-CN': "搜索店铺 ID 或帖子编号", en: "Search a shop ID or post code" },
  "ស្វែងរក": { 'zh-CN': "搜索", en: "Search" },
  "ID ហាង ឧ.": { 'zh-CN': "店铺 ID 例如", en: "Shop ID e.g." },
  "កូដផុស ឧ.": { 'zh-CN': "帖子编号 例如", en: "post code e.g." },
  "(មាននៅលើទំព័រផុសនីមួយៗ)": { 'zh-CN': "（显示在每个帖子页面）", en: "(shown on every post page)" },
  "ឬឈ្មោះហាង": { 'zh-CN': "或店铺名称", en: "or a shop name" },
  "ការផុសដែលអ្នកប្រើរាយការណ៍": { 'zh-CN': "用户举报的帖子", en: "Posts reported by users" },
  "គ្មានការរាយការណ៍ថ្មីទេ 🎉": { 'zh-CN': "没有新举报 🎉", en: "No new reports 🎉" },
  "រកមិនឃើញហាង ឬការផុសនេះទេ។": { 'zh-CN': "未找到店铺或帖子。", en: "No shop or post found." },
  "រកមិនឃើញការផុសដែលមានកូដនេះទេ។": { 'zh-CN': "没有此编号的帖子。", en: "No post with this code." },
  "ហាងនេះមិនទាន់មានការផុសទេ។": { 'zh-CN': "该店铺还没有帖子。", en: "This shop has no posts yet." },
  "ជ្រើសទាំងអស់": { 'zh-CN': "全选", en: "Select all" },
  "លុបដែលបានជ្រើស": { 'zh-CN': "删除所选", en: "Delete selected" },
  "មើល": { 'zh-CN': "查看", en: "View" },
  "មិនអីទេ": { 'zh-CN': "忽略", en: "Dismiss" },
  "លុបភ្លាម": { 'zh-CN': "立即删除", en: "Delete now" },
  "លុប": { 'zh-CN': "删除", en: "Delete" },
  "បិទហាង": { 'zh-CN': "关闭店铺", en: "Close shop" },
  "បើកហាងវិញ": { 'zh-CN': "重新开放店铺", en: "Reopen shop" },
  "លុបការផុស": { 'zh-CN': "删除帖子", en: "Delete post" },
  "ពាក្យណែនាំទៅម្ចាស់ (មិនចាំបាច់)": { 'zh-CN': "给发布者的建议（可选）", en: "Advice for the owner (optional)" },
  "ឧ. សូមប្រើរូបថតពិតរបស់ទំនិញ": { 'zh-CN': "例如：请使用商品的真实照片", en: "e.g. please use real photos of the item" },
  "លុប និងជូនដំណឹង": { 'zh-CN': "删除并通知", en: "Delete and notify" },
  "ព័ត៌មានក្លែងក្លាយ / បោកប្រាស់": { 'zh-CN': "虚假信息 / 诈骗", en: "Fake info / scam" },
  "ទំនិញហាមឃាត់": { 'zh-CN': "违禁物品", en: "Prohibited item" },
  "រូបភាពមិនសមរម្យ": { 'zh-CN': "不当图片", en: "Inappropriate image" },
  "ផុសស្ទួន / Spam": { 'zh-CN': "重复 / 垃圾信息", en: "Duplicate / spam" },
  "បានលុបការផុស": { 'zh-CN': "帖子已删除", en: "Post deleted" },
  "បានបិទហាង": { 'zh-CN': "店铺已关闭", en: "Shop closed" },
  "បានបើកហាងវិញ": { 'zh-CN': "店铺已重新开放", en: "Shop reopened" },
  "ហាងនេះនឹងលែងបង្ហាញ ហើយមិនអាចលក់បានទៀតទេ។ បន្តដែរឬទេ?": { 'zh-CN': "该店铺将被隐藏且无法再销售。继续吗？", en: "This shop will be hidden and can no longer sell. Continue?" },
  "មិនអាចស្វែងរកបានទេ។": { 'zh-CN': "无法搜索。", en: "Search failed." },
  "មិនអាចផ្ទុករបាយការណ៍បានទេ។": { 'zh-CN': "无法加载举报。", en: "Could not load reports." },
  "មិនអាចលុបការផុសបានទេ។": { 'zh-CN': "无法删除帖子。", en: "Could not delete the post." },
  "សូមវាយ ID ហាង ឬកូដផុស។": { 'zh-CN': "请输入店铺 ID 或帖子编号。", en: "Type a shop ID or post code." },
  "សូមជ្រើសការផុស។": { 'zh-CN': "请选择帖子。", en: "Select a post." },
  "សូមដំណើរការ SQL migration សម្រាប់ការពិនិត្យការផុសជាមុនសិន។": { 'zh-CN': "请先运行帖子审核的 SQL 迁移。", en: "Please run the moderation SQL migration first." },
  "គណនីរបស់អ្នកត្រូវបានបិទមិនឲ្យផុស ព្រោះបំពានច្បាប់ការផុស។ សូមទាក់ទង Admin។": { km: "គណនីរបស់អ្នកត្រូវបានបិទមិនឲ្យផុស ព្រោះបំពានច្បាប់ការផុស។ សូមទាក់ទងអ្នកលក់។", 'zh-CN': "您的账户因违反发帖规则已被禁止发帖。请联系卖家。", en: "Your account can no longer post because it broke the posting rules. Please contact the seller." },
  "ផលិតផលអ្នកផ្គត់ផ្គង់": { 'zh-CN': "供应商商品", en: "Supplier products" },
  "កូដ": { 'zh-CN': "编号", en: "Code" },
  "ចម្លងកូដផុស": { 'zh-CN': "复制帖子编号", en: "Copy post code" },
  "គណនីរបស់អ្នក": { 'zh-CN': "您的账户", en: "Your account" },
  "ប្រើឈ្មោះ និងលេខទូរស័ព្ទពិត ហើយកុំប្រាប់ពាក្យសម្ងាត់ដល់អ្នកដទៃ។ ហាងអាចបិទគណនីដែលបញ្ជាទិញលេង ឬប្រើពាក្យប្រមាថ។": { 'zh-CN': "请使用真实姓名和电话，不要把密码告诉他人。恶意下单或辱骂他人的账户，本店可以关闭。", en: "Use your real name and phone number, and never share your password. The shop may close accounts that place fake orders or use abusive language." },
  "ទំនិញ និងតម្លៃ": { 'zh-CN': "商品与价格", en: "Products and prices" },
  "តម្លៃគិតជាដុល្លារ (USD)។ តម្លៃ និងស្តុកអាចប្តូរបាន។ ពណ៌លើអេក្រង់អាចខុសពីទំនិញពិតបន្តិច។": { 'zh-CN': "价格以美元 (USD) 计算。价格和库存可能变动。屏幕上的颜色可能与实物略有差异。", en: "Prices are in US dollars (USD). Prices and stock can change. Colours on screen may differ slightly from the real item." },
  "ជ្រើសឱ្យត្រូវម៉ូដែល": { 'zh-CN': "选对型号", en: "Choose the right model" },
  "មុនបញ្ជាទិញអេក្រង់ការពារ ស្កុត ស្រោម ឬឆ្នាំងសាក សូមពិនិត្យម៉ូដែល និងទំហំឧបករណ៍របស់អ្នក។ បើមិនច្បាស់ សូមសួរហាងតាមឆាត។": { 'zh-CN': "订购保护膜、贴膜、保护套或充电器前，请核对您设备的型号和尺寸。不确定时，请通过聊天咨询本店。", en: "Before ordering a screen protector, skin, sleeve or charger, check the model and size of your device. If you are not sure, ask the shop in chat." },
  "ហាងពិនិត្យស្តុកមុនរៀបចំទំនិញ។ បើអស់ស្តុក ឬតម្លៃខុស ហាងនឹងទាក់ទងអ្នក។ ចង់កែ ឬបោះបង់ សូមប្រាប់ហាងមុនពេលទំនិញចេញដំណើរ។": { 'zh-CN': "备货前本店会核对库存。如缺货或价格有误，本店会联系您。如需修改或取消，请在发货前告知本店。", en: "The shop checks stock before preparing your order and will contact you if an item is sold out or its price is wrong. To change or cancel, tell the shop before the order is sent." },
  "បង់ពេលទទួលទំនិញ ឬតាម KHQR / ផ្ទេរប្រាក់។ សូមពិនិត្យឈ្មោះអ្នកទទួលមុនផ្ទេរ។ ហាងមិនដែលសុំពាក្យសម្ងាត់ ឬលេខកូដ OTP របស់អ្នកទេ។": { 'zh-CN': "可货到付款，或使用 KHQR / 银行转账。转账前请核对收款人姓名。本店绝不会索要您的密码或验证码。", en: "Pay on delivery, or by KHQR / bank transfer. Check the recipient's name before you transfer. The shop never asks for your password or OTP code." },
  "ការដឹកជញ្ជូន": { 'zh-CN': "配送", en: "Delivery" },
  "សូមដាក់អាសយដ្ឋាន និងលេខទូរស័ព្ទឱ្យត្រឹមត្រូវ។ ថ្លៃដឹក និងពេលវេលាអាស្រ័យលើទីតាំង ហាងនឹងប្រាប់អ្នកមុនផ្ញើ។": { 'zh-CN': "请填写正确的地址和电话。运费和时间视地点而定，本店会在发货前告知您。", en: "Give the correct address and phone number. The delivery fee and time depend on your location; the shop will tell you before sending." },
  "ពេលទទួល និងការធានា": { 'zh-CN': "收货与保修", en: "Receiving and warranty" },
  "សូមពិនិត្យទំនិញពេលទទួល។ បើខុស ឬខូច សូមផ្ញើរូបមកហាងឱ្យបានឆាប់។ ការធានាអនុវត្តតាមអ្វីដែលសរសេរលើទំព័រទំនិញ។ អេក្រង់ការពារ និងស្កុតដែលបិទរួច មិនអាចប្តូរបានទេ លើកលែងតែខូចពីហាង។": { 'zh-CN': "收货时请检查商品。如发错或损坏，请尽快把照片发给本店。保修以商品页面所写为准。已贴上的保护膜和贴膜不能更换，本店造成的问题除外。", en: "Check the item when you receive it. If it is wrong or damaged, send the shop a photo soon. The warranty is what the product page says. Screen protectors and skins already applied cannot be exchanged, unless the fault is the shop's." },
  "ហាងប្រើឈ្មោះ លេខទូរស័ព្ទ និងអាសយដ្ឋានរបស់អ្នក សម្រាប់ការបញ្ជាទិញ ដឹកជញ្ជូន និងទាក់ទងអ្នកប៉ុណ្ណោះ។ ហាងមិនលក់ព័ត៌មានរបស់អ្នកទេ។": { 'zh-CN': "您的姓名、电话和地址仅用于订单、配送和与您联系。本店不会出售您的信息。", en: "The shop uses your name, phone number and address only for orders, delivery and contacting you. It does not sell your information." },
  "សម្រាប់អតិថិជនរបស់ហាង Houtly": { 'zh-CN': "适用于 Houtly 的顾客", en: "For customers of the Houtly shop" },
  "បុគ្គលិក": { 'zh-CN': "员工", en: "Staff" },
  "បន្ថែមបុគ្គលិក": { 'zh-CN': "添加员工", en: "Add staff" },
  "ព័ត៌មានដឹកជញ្ជូន និងទូទាត់": { 'zh-CN': "配送与付款信息", en: "Delivery and payment" },
  "ជ្រើសរើសវិធីទូទាត់": { 'zh-CN': "选择付款方式", en: "Choose how to pay" },
  "ទូទាត់ពេលទទួលទំនិញ": { 'zh-CN': "货到付款", en: "Pay on delivery" },
  "KHQR / ផ្ទេរប្រាក់តាមធនាគារ": { 'zh-CN': "KHQR / 银行转账", en: "KHQR / bank transfer" },
  "Bank Transfer · រង់ចាំការផ្ទៀងផ្ទាត់": { 'zh-CN': "银行转账 · 等待核实", en: "Bank Transfer · waits for verification" },
  "បញ្ជាក់ការបញ្ជាទិញ": { 'zh-CN': "确认订单", en: "Place order" },
  "កំពុងបញ្ជាទិញ...": { 'zh-CN': "正在下单...", en: "Placing order..." },
  "ការបញ្ជាទិញនឹងរង់ចាំការផ្ទៀងផ្ទាត់។ ប្រព័ន្ធមិនទាន់មាន QR Code របស់អ្នកលក់ក្នុងព័ត៌មានហាងទេ។ សូមទាក់ទងអ្នកលក់ដើម្បីទទួល KHQR ឬព័ត៌មានគណនីផ្ទេរប្រាក់។": { 'zh-CN': "订单将等待核实。店铺信息中暂无收款二维码，请联系商家获取 KHQR 或转账账户。", en: "The order waits for verification. The shop has no QR code here yet. Please contact the shop for its KHQR or bank account." },
  "លេខបញ្ជាទិញ": { 'zh-CN': "订单号", en: "Order number" },
  "ស្ថានភាពទូទាត់កំពុងរង់ចាំការផ្ទៀងផ្ទាត់។": { 'zh-CN': "付款状态正在等待核实。", en: "Your payment is waiting for verification." },
  "រយៈពេលដឹកជញ្ជូន": { 'zh-CN': "配送时间", en: "Delivery time" },
  "ក្នុងក្រុង": { 'zh-CN': "市内", en: "In the city" },
  "១ ថ្ងៃ": { 'zh-CN': "1 天", en: "1 day" },
  "តាមបណ្តាលខេត្ត": { 'zh-CN': "各省", en: "In the provinces" },
  "យូរបំផុត ២ ថ្ងៃ": { 'zh-CN': "最多 2 天", en: "Up to 2 days" },
  "អាស្រ័យលើម៉ោងធ្វើការ": { 'zh-CN': "视工作时间而定", en: "Depending on working hours" },
  "មើលការបញ្ជាទិញ": { 'zh-CN': "查看订单", en: "View my order" },
  "សួរ": { 'zh-CN': "咨询", en: "Ask" },
  "សួរអំពីការបញ្ជាទិញ": { 'zh-CN': "咨询订单", en: "Asking about order" },
  "ដុំ": { 'zh-CN': "个", en: "pcs" },
  "ស្ថានភាពទូទាត់": { 'zh-CN': "付款状态", en: "Payment status" },
  "ចំណាំ": { 'zh-CN': "备注", en: "Note" },
  "ទំនិញផ្សេងទៀត": { 'zh-CN': "更多商品", en: "More products" },
  "រកមិនឃើញការបញ្ជាទិញនេះទេ។": { 'zh-CN': "找不到此订单。", en: "This order was not found." },
  "@username, Telegram ID ឬអ៊ីមែល": { 'zh-CN': "@username、Telegram ID 或邮箱", en: "@username, Telegram ID or e-mail" },
  "ឈ្មោះ (មិនចាំបាច់)": { 'zh-CN': "姓名（可选）", en: "Name (optional)" },
  "គាត់ត្រូវចូលគណនី Houtly ម្តងជាមុនសិន។ បើប្រើ @username ត្រូវចូលដោយ Telegram។": { 'zh-CN': "对方需先登录一次 Houtly。使用 @username 时，须用 Telegram 登录。", en: "They must sign in to Houtly once first. For @username, sign in with Telegram." },
  "មិនទាន់មានបុគ្គលិកទេ។": { 'zh-CN': "还没有员工。", en: "No staff yet." },
  "ដកបុគ្គលិកនេះចេញ?": { 'zh-CN': "移除这位员工？", en: "Remove this person?" },
  "គាត់នឹងលែងអាចផុស តបឆាត និងមើលការបញ្ជាទិញ។": { 'zh-CN': "对方将无法再发布、回复聊天或查看订单。", en: "They will no longer be able to post, answer the chat or see orders." },
  "បានបន្ថែមបុគ្គលិក": { 'zh-CN': "已添加员工", en: "Staff added" },
  "ចេញដឹក": { 'zh-CN': "发货", en: "Send out" },
  "បោះបង់ការបញ្ជាទិញនេះ?": { 'zh-CN': "取消此订单？", en: "Cancel this order?" },
  "ទំនិញនឹងចូលស្តុកវិញ ហើយអ្នកទិញនឹងដឹង។": { 'zh-CN': "商品将退回库存，买家会收到通知。", en: "The items go back in stock and the buyer is told." },
  "មិនទាន់មានការបញ្ជាទិញនៅទីនេះទេ។": { 'zh-CN': "这里还没有订单。", en: "No orders here yet." },
  "ប្តូរជា បានបង់": { 'zh-CN': "标为已付款", en: "Mark as paid" },
  "ប្តូរជា មិនទាន់បង់": { 'zh-CN': "标为未付款", en: "Mark as unpaid" },
  "បានកត់ថា បង់ប្រាក់រួច": { 'zh-CN': "已标记为已付款", en: "Marked as paid" },
  "បានកត់ថា មិនទាន់បង់": { 'zh-CN': "已标记为未付款", en: "Marked as unpaid" },
  "ស្វែងរកឈ្មោះ លេខទូរស័ព្ទ ឬលេខបញ្ជាទិញ...": { 'zh-CN': "搜索姓名、电话或订单号…", en: "Search name, phone or order number…" },
  "ស្វែងរកការបញ្ជាទិញ": { 'zh-CN': "搜索订单", en: "Search orders" },
  "ការបញ្ជាទិញនេះបានបោះបង់រួចហើយ។": { 'zh-CN': "此订单已取消。", en: "This order is already cancelled." },
  "មាននរណាម្នាក់បានធ្វើជំហាននេះរួចហើយ។": { 'zh-CN': "已有人完成此步骤。", en: "Someone has already done this step." },
  "ទំនិញចេញដំណើរហើយ មិនអាចបោះបង់បានទេ។": { 'zh-CN': "商品已发出，无法取消。", en: "The items are already on their way, so it cannot be cancelled." },
  "ការបញ្ជាទិញនេះបានប្តូររួចហើយ។ សូមផ្ទុកឡើងវិញ។": { 'zh-CN': "此订单已更改，请重新加载。", en: "This order has changed. Please reload." },
  "មិនអាចផ្ទុកបញ្ជីបុគ្គលិកបានទេ។": { 'zh-CN': "无法加载员工名单。", en: "Couldn't load the staff list." },
  "សូមបញ្ចូល Telegram ID, @username ឬអ៊ីមែល។": { 'zh-CN': "请输入 Telegram ID、@username 或邮箱。", en: "Enter a Telegram ID, @username or e-mail." },
  "មានគណនីច្រើនប្រើ username នេះ។ សូមប្រើ Telegram ID វិញ។": { 'zh-CN': "有多个账户使用此 username，请改用 Telegram ID。", en: "More than one account has this username. Use the Telegram ID instead." },
  "រកមិនឃើញ username នេះទេ។ សូមឱ្យគាត់ចូល Houtly ដោយ Telegram ម្តងជាមុនសិន។": { 'zh-CN': "找不到此 username。请让对方先用 Telegram 登录一次 Houtly。", en: "This username was not found. Ask them to sign in to Houtly with Telegram once first." },
  "រកមិនឃើញគណនីនេះទេ។ សូមឱ្យគាត់ចូលគណនី Houtly ម្តងជាមុនសិន។": { 'zh-CN': "找不到该账户。请让对方先登录一次 Houtly。", en: "This account was not found. Ask them to sign in to Houtly once first." },
  "គាត់មានក្នុងបញ្ជីរួចហើយ។": { 'zh-CN': "对方已在名单中。", en: "They are already on the list." },
  "បុគ្គលិកពេញហើយ។": { 'zh-CN': "员工人数已满。", en: "The staff list is full." },
  "មិនអាចបន្ថែមបុគ្គលិកបានទេ។": { 'zh-CN': "无法添加员工。", en: "Couldn't add staff." },
  "មិនអាចដកបុគ្គលិកបានទេ។": { 'zh-CN': "无法移除员工。", en: "Couldn't remove staff." },
  "Admin ពេញ": { 'zh-CN': "完整管理员", en: "Full Admin" },
  "ផុសទំនិញ": { 'zh-CN': "发布商品", en: "Post products" },
  "គ្រប់គ្រងការបញ្ជាទិញ": { 'zh-CN': "处理订单", en: "Handle orders" },
  "តបឆាតអតិថិជន": { 'zh-CN': "回复顾客聊天", en: "Answer the chat" },
  "កែការកំណត់ហាង": { 'zh-CN': "修改店铺设置", en: "Change shop settings" },
  "ធ្វើបានគ្រប់យ៉ាង លើកលែងតែបន្ថែម ឬដកបុគ្គលិក។": { 'zh-CN': "除添加或移除员工外，可执行所有操作。", en: "Can do everything except add or remove staff." },
  "ធីកអ្វីដែលគាត់អាចធ្វើ។": { 'zh-CN': "勾选对方可以执行的操作。", en: "Tick what they may do." },
  "ដាក់ជា Admin ពេញ?": { 'zh-CN': "设为完整管理员？", en: "Make this person a full Admin?" },
  "គាត់នឹងអាចប្តូរការកំណត់ទាំងអស់ លុបទំនិញ និងបិទវេបសាយបណ្តោះអាសន្ន។": { 'zh-CN': "对方将可以更改所有设置、删除商品并暂时关闭网站。", en: "They will be able to change every setting, delete products and put the site in maintenance." },
  "បានរក្សាទុកសិទ្ធិ": { 'zh-CN': "权限已保存", en: "Rights saved" },
  "កែសិទ្ធិ": { 'zh-CN': "编辑权限", en: "Edit rights" },
  "សូមធីកសិទ្ធិយ៉ាងតិចមួយ។": { 'zh-CN': "请至少勾选一项权限。", en: "Tick at least one right." },
  "អ្នកមិនមានសិទ្ធិធ្វើការនេះទេ។": { 'zh-CN': "您没有权限执行此操作。", en: "You are not allowed to do this." },
  "មានតែម្ចាស់ហាងទេដែលអាចកែបុគ្គលិក។": { 'zh-CN': "只有店主可以管理员工。", en: "Only the shop owner can manage staff." },
  "គណនីនេះជាម្ចាស់ហាងរួចហើយ។": { 'zh-CN': "该账户已是店主。", en: "This account is already the shop owner." },
  "គាត់លែងមានក្នុងបញ្ជីហើយ។": { 'zh-CN': "对方已不在名单中。", en: "They are no longer on the list." },
  "ខ្ញុំបានអាន និងយល់ព្រមលើ": { 'zh-CN': "我已阅读并同意", en: "I have read and agree to the" },
  "លក្ខខណ្ឌប្រើប្រាស់": { 'zh-CN': "使用条款", en: "Terms of Use" },
  "សូមអាន និងយល់ព្រមលើលក្ខខណ្ឌប្រើប្រាស់ជាមុនសិន។": { 'zh-CN': "请先阅读并同意使用条款。", en: "Please read and accept the Terms of Use first." },
  "ឯកជនភាព": { 'zh-CN': "隐私", en: "Privacy" },
  "មានសំណួរ? សួរអ្នកលក់តាមឆាត": { en: "Questions? Ask the seller in chat", 'zh-CN': "有疑问？请通过聊天咨询卖家" },
  "ខ្ញុំយល់ព្រម": { 'zh-CN': "我同意", en: "I agree" },
  "យល់ហើយ": { 'zh-CN': "知道了", en: "Got it" },
  "ការផុសរបស់អ្នកត្រូវបានលុប": { 'zh-CN': "您的帖子已被删除", en: "Your post was removed" },
  "ហាង/គណនីរបស់អ្នកត្រូវបានបិទ": { 'zh-CN': "您的店铺/账户已被关闭", en: "Your shop/account was closed" },
  "អានលក្ខខណ្ឌប្រើប្រាស់": { 'zh-CN': "阅读使用条款", en: "Read the Terms of Use" },
  "ឈប់តាមដាន": { 'zh-CN': "取消关注", en: "Unfollow" },
  "តម្រង": { 'zh-CN': "筛选", en: "Filters" },
  "មើលលទ្ធផល": { 'zh-CN': "查看结果", en: "Show results" },
  "ប្រភេទការផុស": { 'zh-CN': "帖子类型", en: "Post type" },
  "មិនមានការផុសដែលត្រូវនឹងការស្វែងរកទេ": { 'zh-CN': "没有符合搜索的帖子", en: "No posts match your search" },
  "កំពុងតាមដាន": { 'zh-CN': "已关注", en: "Following" },
  "តាមដាន": { 'zh-CN': "关注", en: "Follow" },
  "ម៉ាក": { 'zh-CN': "品牌", en: "Brand" },
  "ស្វែងរកក្នុងហាងនេះ": { 'zh-CN': "搜索本店", en: "Search this shop" },
  "ផ្ទាំងគ្រប់គ្រងហាង": { 'zh-CN': "店铺管理", en: "Shop dashboard" },
  "សាកល្បងផ្ទាល់": { en: "Live demo", 'zh-CN': "在线演示" },
  "មិនប៉ះពាល់ទិន្នន័យហាងពិត": { en: "Does not affect real shop data", 'zh-CN': "不会影响真实店铺数据" },
  "បើក Demo": { en: "Open demo", 'zh-CN': "打开演示" },
  "POS ម៉ាត": { en: "Mart POS", 'zh-CN': "超市 POS" },
  "POS ក្លឹប": { en: "Club POS", 'zh-CN': "俱乐部 POS" },
  "POS A": { en: "POS A", 'zh-CN': "POS A" },
  "POS B": { en: "POS B", 'zh-CN': "POS B" },
  "កែព័ត៌មានកាត": { 'zh-CN': "编辑卡片信息", en: "Edit card details" },
  "រូបភាពកាត": { 'zh-CN': "卡片图片", en: "Card image" },
  "ប្តូររូបភាព": { 'zh-CN': "更换图片", en: "Change image" },
  "ចំណងជើងលើកាត": { 'zh-CN': "卡片标题", en: "Card title" },
  "ព័ត៌មានសង្ខេបលើកាត": { 'zh-CN': "卡片简介", en: "Card summary" },
  "ជ្រើសរើសរូបភាព": { 'zh-CN': "选择图片", en: "Choose image" },
  "រូបភាពបច្ចុប្បន្ន": { 'zh-CN': "当前图片", en: "Current image" },
  "បានរក្សាទុកព័ត៌មានកាត។": { 'zh-CN': "卡片信息已保存。", en: "Card details saved." },
  "រូបភាពបានរក្សាទុក។": { 'zh-CN': "图片已保存。", en: "Image saved." },
  "រូបភាពបានរក្សាទុក ប៉ុន្តែព័ត៌មានផ្សេងទៀតមិនទាន់រក្សាទុកទេ។": { 'zh-CN': "图片已保存，但其他信息尚未保存。", en: "The image was saved, but the other details were not saved yet." },
  "មិនអាចរក្សាទុកព័ត៌មានកាតបានទេ។": { 'zh-CN': "无法保存卡片信息。", en: "Could not save card details." },
  "សូមជ្រើសរើសរូបភាព JPG, PNG ឬ WEBP។": { 'zh-CN': "请选择 JPG、PNG 或 WEBP 图片。", en: "Choose a JPG, PNG or WEBP image." },
  "កែប្រែព័ត៌មានកាត": { 'zh-CN': "编辑卡片", en: "Edit card" },
  "សម្រាប់ Admin ប៉ុណ្ណោះ។": { 'zh-CN': "仅限管理员。", en: "Admin only." },
  "អាចប្តូររូបភាព ចំណងជើង ព័ត៌មានសង្ខេប និងតម្លៃ។": { 'zh-CN': "可更换图片、标题、简介和价格。", en: "Change the image, title, summary and price." },
  "ចំណងជើងត្រូវមានយ៉ាងតិច ២ តួអក្សរ។": { 'zh-CN': "标题至少需要 2 个字符。", en: "The title must be at least 2 characters." },
  "តម្លៃមិនត្រឹមត្រូវទេ។": { 'zh-CN': "请输入有效价格。", en: "Enter a valid price." },
  "Admin only": { km: "សម្រាប់ Admin ប៉ុណ្ណោះ។", 'zh-CN': "仅限管理员。", en: "Admin only" },
  "Could not verify System Sale product.": { km: "មិនអាចផ្ទៀងផ្ទាត់ផលិតផល System Sale បានទេ។", 'zh-CN': "无法验证销售系统商品。", en: "Could not verify System Sale product." },
  "System Sale product not found.": { km: "រកមិនឃើញផលិតផល System Sale ទេ។", 'zh-CN': "未找到销售系统商品。", en: "System Sale product not found." },
  "Title must be at least 2 characters.": { km: "ចំណងជើងត្រូវមានយ៉ាងតិច ២ តួអក្សរ។", 'zh-CN': "标题至少需要 2 个字符。", en: "Title must be at least 2 characters." },
  "Invalid price.": { km: "តម្លៃមិនត្រឹមត្រូវទេ។", 'zh-CN': "价格无效。", en: "Invalid price." },
  "No card fields supplied.": { km: "មិនមានព័ត៌មានកាតសម្រាប់រក្សាទុកទេ។", 'zh-CN': "没有可保存的卡片字段。", en: "No card fields supplied." },
  "Could not update System Sale card.": { km: "មិនអាចកែព័ត៌មានកាត System Sale បានទេ។", 'zh-CN': "无法更新销售系统卡片。", en: "Could not update System Sale card." },
  "Could not read current product image.": { km: "មិនអាចអានរូបភាពផលិតផលបច្ចុប្បន្នបានទេ។", 'zh-CN': "无法读取当前商品图片。", en: "Could not read current product image." },
  "Could not update System Sale cover image.": { km: "មិនអាចប្តូររូបភាពកាត System Sale បានទេ។", 'zh-CN': "无法更新销售系统卡片图片。", en: "Could not update System Sale cover image." },
  "No image": { km: "មិនមានរូបភាព", 'zh-CN': "暂无图片", en: "No image" },

  "រក្សាទុក": { 'zh-CN': "保存", en: "Save" },
  "បោះបង់": { 'zh-CN': "取消", en: "Cancel" },
  "កំពុងបង្ហោះរូបភាព...": { 'zh-CN': "正在上传图片…", en: "Uploading image…" },
  // Telegram-style chat (list + conversation)
  "ស្វែងរកសន្ទនា": { 'zh-CN': "搜索对话", en: "Search chats" },
  "បើកសំឡេង": { 'zh-CN': "开启声音", en: "Unmute" },
  "សរសេរសារទៅអ្នកលក់": { 'zh-CN': "给卖家写消息", en: "Write a message to the seller" },
  "ជ្រើសរើសរូបភាពសម្រាប់ផ្ញើក្នុងសារ": { 'zh-CN': "选择要发送的图片", en: "Choose an image to send" },
  "ឆាតបណ្ណសារ": { 'zh-CN': "已归档聊天", en: "Archived chats" },
  "ដកចេញ": { 'zh-CN': "取消归档", en: "Unarchive" },
  "រកមិនឃើញសន្ទនា។": { 'zh-CN': "未找到对话。", en: "No chats found." },
  "មិនទាន់មានសន្ទនាទេ។": { 'zh-CN': "还没有对话。", en: "No conversations yet." },
  "ផលិតផលកំពុងសួរ": { 'zh-CN': "正在咨询的商品", en: "Product in question" },
  "មិនទាន់មានសារទេ។ សូមចាប់ផ្ដើមសន្ទនា។": { 'zh-CN': "还没有消息。开始对话吧。", en: "No messages yet. Start the conversation." },
  "ផលិតផលដែលបានសួរ": { 'zh-CN': "咨询的商品", en: "Product asked about" },
  "អ្នកប្រើប្រាស់": { 'zh-CN': "用户", en: "User" },
  "រូបភាពក្នុងសារ": { 'zh-CN': "消息中的图片", en: "Image in message" },
  "មើលរូបភាពធំ": { 'zh-CN': "查看大图", en: "View larger image" },
  "កំពុងផ្ទុកទីតាំង…": { 'zh-CN': "正在加载地点…", en: "Loading locations…" },
  "ផ្សារ": { en: "Market", 'zh-CN': "市场" },
  "បញ្ជី": { en: "List", 'zh-CN': "列表" },
  "ទុក": { en: "Save", 'zh-CN': "收藏" },
  "បានទុក": { en: "Saved", 'zh-CN': "已收藏" },
  "បានដកចេញ": { en: "Removed", 'zh-CN': "已取消收藏" },
  "អាន": { en: "Read", 'zh-CN': "阅读" },
  "ឧបករណ៍នេះមិនគាំទ្រ 3D · បង្ហាញជាបញ្ជី": { en: "3D is not supported on this device · showing a list", 'zh-CN': "此设备不支持 3D · 以列表显示" },
  "ច្រកចូល": { en: "Entrance", 'zh-CN': "入口" },
  "តុអាន": { en: "Reading tables", 'zh-CN': "阅读桌" },
  "គិតលុយ · ជំនួយ": { en: "Checkout · Help", 'zh-CN': "结账 · 咨询" },
  "បុគ្គលិក · ចុចដើម្បីសួរ": { en: "Staff · click to ask", 'zh-CN': "工作人员 · 点击询问" },
  // account home (app style)
  "ការជូនដំណឹង": { en: "Notifications", 'zh-CN': "通知" },
  "ហាងតាមដាន": { en: "Following", 'zh-CN': "关注的店铺" },
  "ការបញ្ជាទិញរបស់ខ្ញុំ": { en: "My orders", 'zh-CN': "我的订单" },
  "ត្រូវវាយតម្លៃ": { en: "To review", 'zh-CN': "待评价" },
  "សេវាកម្មរបស់ខ្ញុំ": { en: "My services", 'zh-CN': "我的服务" },
  "គ្រប់គ្រងហាង": { en: "Manage shop", 'zh-CN': "管理店铺" },
  "សម្រាប់អ្នក": { en: "For you", 'zh-CN': "为你推荐" },
  "ស្ថានភាពការបញ្ជាទិញ": { en: "Order status", 'zh-CN': "订单状态" },
  "ប្ដូររូបប្រវត្តិរូប": { en: "Change profile photo", 'zh-CN': "更换头像" },
  "រូបប្រវត្តិរូប": { en: "Profile photo", 'zh-CN': "头像" },
  "សំណើច្រើនពេក។ សូមរង់ចាំបន្តិច រួចសាកម្ដងទៀត។": { en: "Too many requests. Please wait a moment and try again.", 'zh-CN': "请求过多，请稍候再试。" },
  "ត្រឡប់ក្រោយ": { en: "Back", 'zh-CN': "返回" },
  "បច្ចេកវិទ្យា": { en: "Technology", 'zh-CN': "科技" },
  "សៀវភៅ": { en: "Books", 'zh-CN': "书籍" },
  "អានបន្ត": { en: "Continue reading", 'zh-CN': "继续阅读" },
  "ពណ៌ផ្ទៃអាន": { en: "Reading colour", 'zh-CN': "阅读背景色" },
  "ពណ៌ក្រដាសចាស់": { en: "Sepia (easy on the eyes)", 'zh-CN': "护眼米黄" },
  "ក្រដាសស": { en: "White paper", 'zh-CN': "白纸" },
  "បៃតងការពារភ្នែក": { en: "Eye-care green", 'zh-CN': "护眼绿" },
  "យប់": { en: "Night", 'zh-CN': "夜间" },
  "របៀបបង្ហាញ": { en: "Page view", 'zh-CN': "显示方式" },
  "បន្ថយអក្សរ": { en: "Smaller text", 'zh-CN': "缩小文字" },
  "ពង្រីកអក្សរ": { en: "Larger text", 'zh-CN': "放大文字" },
  "អ្នកនិពន្ធ": { en: "Author", 'zh-CN': "作者" },
  "ឯកសារ Word តាមភាសា": { en: "Word files by language", 'zh-CN': "按语言上传 Word 文件" },
  "បង្រួម": { en: "Zoom out", 'zh-CN': "缩小" },
  "ពង្រីក": { en: "Zoom in", 'zh-CN': "放大" },
  "កំពុងផុស…": { en: "Posting…", 'zh-CN': "正在发布…" },
  "ហាយឡាយ": { en: "Highlight", 'zh-CN': "高亮" },
  "កែប្រភេទ": { en: "Edit categories", 'zh-CN': "编辑分类" },
  "បន្ថែមប្រភេទ": { en: "Add category", 'zh-CN': "添加分类" },
  "រើសរូប": { en: "Choose picture", 'zh-CN': "选择图片" },
  "គ្មានរូប": { en: "No picture", 'zh-CN': "无图片" },
  "ប្ដូរ": { en: "Change", 'zh-CN': "更换" },
  "បង្កើតអ្នកនិពន្ធ": { en: "Create author", 'zh-CN': "创建作者" },
  "ទំហំដើម": { en: "Original size", 'zh-CN': "原始大小" },
  "មិនទាន់មាន": { en: "Not added", 'zh-CN': "未添加" },
  "ចុច ឬទម្លាក់ឯកសារ .docx": { en: "Click or drop a .docx file", 'zh-CN': "点击或拖放 .docx 文件" },
  "កំពុងរក្សាទុក…": { en: "Saving…", 'zh-CN': "正在保存…" },
  "ចប់": { en: "The end", 'zh-CN': "完" },

  "មិនចាំបាច់": { km: "មិនចាំបាច់", en: "Optional", 'zh-CN': "选填" },
  "៣ ខែ": { km: "៣ ខែ", en: "3 months", 'zh-CN': "3 个月" },
  "រក្សាទុកការកំណត់": { km: "រក្សាទុកការកំណត់", en: "Save settings", 'zh-CN': "保存设置" },
  "ផ្ទុកឡើងវិញ": { km: "ផ្ទុកឡើងវិញ", en: "Refresh", 'zh-CN': "刷新" },
  "អនុម័ត": { km: "អនុម័ត", en: "Approve", 'zh-CN': "批准" },
  "បដិសេធ": { km: "បដិសេធ", en: "Reject", 'zh-CN': "拒绝" },
  "សូមចូលគណនី Houtly ជាមុនសិន។": { km: "សូមចូលគណនី Houtly ជាមុនសិន។", en: "Please sign in to your Houtly account first.", 'zh-CN': "请先登录您的 Houtly 账户。" },
  "ខែ": { km: "ខែ", en: "month(s)", 'zh-CN': "个月" },

  "បញ្ចូលមូលហេតុបដិសេធ": { km: "បញ្ចូលមូលហេតុបដិសេធ", 'zh-CN': "输入拒绝原因", en: "Enter a rejection reason" },
  "មិនអាចផ្ទុកបានទេ។": { km: "មិនអាចផ្ទុកបានទេ។", 'zh-CN': "无法加载信息。", en: "Could not load the information." },

  "ផ្ញើសារ": { km: "ផ្ញើសារ", en: "Send message", 'zh-CN': "发送消息" },
  "មិនទាន់មានសារទេ។": { km: "មិនទាន់មានសារទេ។", en: "No messages yet.", 'zh-CN': "暂无消息。" },
  "មិនអាចផ្ទុកប្រវត្តិឆាតបានទេ។": { km: "មិនអាចផ្ទុកប្រវត្តិឆាតបានទេ។", en: "Could not load chat history.", 'zh-CN': "无法加载聊天记录。" },
  "មិនអាចផ្ញើសារបានទេ។": { km: "មិនអាចផ្ញើសារបានទេ។", en: "Could not send the message.", 'zh-CN': "无法发送消息。" },

  "មូលហេតុ៖": { km: "មូលហេតុ៖", en: "Reason:", 'zh-CN': "原因：" },

});
// Register the full Marketplace runtime dictionary with the shared locale gate.
// This ensures setLanguage() cannot switch to a partially translated locale.
(function registerMarketplaceRuntimeCatalogs() {
  const catalogs = { km: Object.create(null), 'zh-CN': Object.create(null), en: Object.create(null) };
  Object.entries(MARKETPLACE_UI_MESSAGES).forEach(([source, translations]) => {
    catalogs.km[source] = translations.km || source;
    catalogs['zh-CN'][source] = translations['zh-CN'] || '';
    catalogs.en[source] = translations.en || (/[\u1780-\u17FF]/.test(source) ? '' : source);  // an English source text is its own English
  });
  if (window.SiteI18n) {
    Object.entries(catalogs).forEach(([locale, catalog]) => window.SiteI18n.registerCatalog(locale, catalog));
    window.SiteI18n.registerRequiredKeys(Object.keys(MARKETPLACE_UI_MESSAGES));
  }
})();

// Extra UI strings found by scanning every view in English/Chinese. Keys are the
// exact Khmer source text; user content (titles, names, messages) is never listed.
const MARKETPLACE_EXTRA_MESSAGES = Object.freeze({
  "ប្រព័ន្ធសម្រាប់លក់": { en: "Systems for Sale", 'zh-CN': "销售系统" },
  "ផលិតផលឌីជីថល": { en: "Digital Products", 'zh-CN': "数字产品" },
  "ជ្រើសរើសប្រព័ន្ធអាជីវកម្មដែលអ្នកត្រូវការ។": { en: "Choose the business system you need.", 'zh-CN': "选择您需要的商业系统。" },
  "ប្រព័ន្ធ Website": { en: "Website System", 'zh-CN': "网站系统" },
  "ប្រព័ន្ធគ្រប់គ្រងស្តុក": { en: "Stock Management System", 'zh-CN': "库存管理系统" },
  "ប្រព័ន្ធភោជនីយដ្ឋាន": { en: "Restaurant System", 'zh-CN': "餐饮管理系统" },
  "ប្រព័ន្ធកក់សេវាកម្ម": { en: "Booking System", 'zh-CN': "预约系统" },
  "កម្មវិធីអាជីវកម្ម": { en: "Business Software", 'zh-CN': "商业软件" },
  "ប្រព័ន្ធអាជីវកម្ម": { en: "Business Systems", 'zh-CN': "商业系统" },
  "ប្រព័ន្ធគ្រប់គ្រងអាជីវកម្ម": { en: "Business Management System", 'zh-CN': "业务管理系统" },

  "ចុចអានមុនដាក់ពាក្យ": { en: "Tap to read before applying", 'zh-CN': "申请前请阅读" },
  "ព័ត៌មានសុវត្ថិភាពសម្រាប់អ្នកដាក់ពាក្យ": { en: "Safety tips for applicants", 'zh-CN': "求职者安全提示" },
  "ព័ត៌មានបន្ថែម": { en: "More info", 'zh-CN': "更多信息" },
  "ឆាតសួរព័ត៌មាន": { en: "Ask in chat", 'zh-CN': "聊天咨询" },
  "តំណ": { en: "Link", 'zh-CN': "链接" },
  "បានចម្លងតំណ · បិទភ្ជាប់ក្នុង WeChat": { en: "Link copied · paste it in WeChat", 'zh-CN': "链接已复制 · 请粘贴到微信" },
  "ចម្លងតំណ": { en: "Copy link", 'zh-CN': "复制链接" },
  "ហៅ": { en: "Call", 'zh-CN': "致电" },
  "ចុចអានមុនទិញ": { en: "Tap to read before buying", 'zh-CN': "购买前请阅读" },
  "ព័ត៌មានសុវត្ថិភាពសម្រាប់អ្នកទិញ": { en: "Safety tips for buyers", 'zh-CN': "买家安全提示" },
  "ដាក់ពាក្យឥឡូវនេះ": { en: "Apply now", 'zh-CN': "立即申请" },
  "រូបភាព ១ (មិនបាច់ដាក់ក៏បាន · JPG/PNG/WEBP · 20MB)": { en: "Photo (optional · JPG/PNG/WEBP · 20MB)", 'zh-CN': "图片（可选 · JPG/PNG/WEBP · 20MB）" },
  "ជ្រើសរើសរូបភាព": { en: "Choose a photo", 'zh-CN': "选择图片" },
  "+ ដាក់រូប": { en: "+ Add photo", 'zh-CN': "+ 添加图片" },
  "មិនទាន់មានរូប": { en: "No photo yet", 'zh-CN': "尚无图片" },
  "បានជ្រើសរើស ១ រូប": { en: "1 photo selected", 'zh-CN': "已选择 1 张图片" },
  "ហាងរបស់អ្នកមិនទាន់មានផលិតផលទេ។": { en: "Your shop has no products yet.", 'zh-CN': "你的店铺还没有商品。" },
  "ដាក់លក់ផលិតផល": { en: "Sell a product", 'zh-CN': "发布商品" },
  "អំពីហាង": { en: "About the shop", 'zh-CN': "关于店铺" },
  "ត្រូវបានបដិសេធ": { en: "Rejected", 'zh-CN': "已拒绝" },
  "ត្រូវបានបិទ": { en: "Blocked", 'zh-CN': "已封禁" },
  "ប្រកាសសកម្ម": { en: "Active posts", 'zh-CN': "在售帖子" },
  "អ្នកមើលសរុប": { en: "Total views", 'zh-CN': "总浏览量" },
  "មើលហាងរបស់ខ្ញុំ": { en: "View my shop", 'zh-CN': "查看我的店铺" },
  "គ្រប់គ្រងហាង": { en: "Manage shop", 'zh-CN': "管理店铺" },
  "សូមជ្រើសរើសជម្រើសមួយ": { en: "Please choose an option", 'zh-CN': "请选择一个选项" },
  // Admin: buyer safety tips
  "សូមសរសេរយ៉ាងហោចណាស់ ១ បន្ទាត់។": { en: "Please write at least 1 line.", 'zh-CN': "请至少填写 1 行。" },
  "អាចដាក់បានអតិបរមា ៨ បន្ទាត់។": { en: "You can add up to 8 lines.", 'zh-CN': "最多可填写 8 行。" },
  "បានរក្សាទុកការណែនាំសុវត្ថិភាព។": { en: "Safety tips saved.", 'zh-CN': "安全提示已保存。" },
  "បានប្រើអត្ថបទដើមវិញ។": { en: "Default text restored.", 'zh-CN': "已恢复默认文字。" },
  "មិនអាចរក្សាទុកការណែនាំសុវត្ថិភាពបានទេ។": { en: "Could not save the safety tips.", 'zh-CN': "无法保存安全提示。" },
  "ការណែនាំនីមួយៗ ១ បន្ទាត់ (អតិបរមា ៨) · បង្ហាញលើទំព័រផលិតផលទាំងអស់": { en: "One tip per line (up to 8) · shown on every product page", 'zh-CN': "每行一条提示（最多 8 条）· 显示在所有商品页面" },
  "ប្រើអត្ថបទដើម": { en: "Use default text", 'zh-CN': "使用默认文字" },
  "រក្សាទុកការណែនាំ": { en: "Save tips", 'zh-CN': "保存提示" },
  "វាយលេខកូដបន្ត ឧ. 34U ឬ 500H (មិនដឹងកូដ ទុកដូច្នេះក៏បាន)": { en: "Type the rest of the code, e.g. 34U or 500H (or leave it if you don't know)", 'zh-CN': "继续输入型号代码，例如 34U 或 500H（不知道可留空）" },
  // Product spec labels (form + product page)
  "Battery (Wh)": { en: "Battery (Wh)", 'zh-CN': "电池 (Wh)" },
  "ម៉ូដែល": { en: "Model", 'zh-CN': "型号" },
  "ស៊េរី": { en: "Series", 'zh-CN': "系列" },
  "អេក្រង់": { en: "Display", 'zh-CN': "屏幕" },
  "កម្រិតបង្ហាញ": { en: "Resolution", 'zh-CN': "分辨率" },
  "ក្រាហ្វិក (GPU)": { en: "Graphics (GPU)", 'zh-CN': "显卡 (GPU)" },
  "ថ្ម": { en: "Battery", 'zh-CN': "电池" },
  "សុខភាពថ្ម": { en: "Battery health", 'zh-CN': "电池健康度" },
  "អាយុកាលថ្ម": { en: "Battery life", 'zh-CN': "续航时间" },
  "ប្រព័ន្ធប្រតិបត្តិការ": { en: "Operating system", 'zh-CN': "操作系统" },
  "ការតភ្ជាប់": { en: "Connectivity", 'zh-CN': "连接" },
  "កាមេរ៉ា": { en: "Camera", 'zh-CN': "摄像头" },
  "ធន់នឹងទឹក": { en: "Water resistance", 'zh-CN': "防水" },
  "វិមាត្រ": { en: "Dimensions", 'zh-CN': "尺寸" },
  "ទំហំផ្ទុក": { en: "Storage capacity", 'zh-CN': "存储容量" },
  "ប្រើជាមួយ": { en: "Compatibility", 'zh-CN': "兼容性" },
  "ម៉ាស៊ីន": { en: "Engine", 'zh-CN': "发动机" },
  "ចម្ងាយបើកបរ": { en: "Mileage", 'zh-CN': "行驶里程" },
  "សម្រាប់ភេទ": { en: "Gender", 'zh-CN': "性别" },
  // Product spec dropdown values
  "បង្ហាញជម្រើស": { en: "Show options", 'zh-CN': "显示选项" },
  "ខ្មៅ": { en: "Black", 'zh-CN': "黑色" },
  "ស": { en: "White", 'zh-CN': "白色" },
  "ប្រផេះ": { en: "Gray", 'zh-CN': "灰色" },
  "ប្រាក់": { en: "Silver", 'zh-CN': "银色" },
  "មាស": { en: "Gold", 'zh-CN': "金色" },
  "ខៀវ": { en: "Blue", 'zh-CN': "蓝色" },
  "ក្រហម": { en: "Red", 'zh-CN': "红色" },
  "បៃតង": { en: "Green", 'zh-CN': "绿色" },
  "ផ្កាឈូក": { en: "Pink", 'zh-CN': "粉色" },
  "គ្មានធានា": { en: "No warranty", 'zh-CN': "无保修" },
  "៣ ខែ": { en: "3 months", 'zh-CN': "3 个月" },
  "៦ ខែ": { en: "6 months", 'zh-CN': "6 个月" },
  "១ ឆ្នាំ": { en: "1 year", 'zh-CN': "1 年" },
  "២ ឆ្នាំ": { en: "2 years", 'zh-CN': "2 年" },
  "នៅធានា": { en: "Under warranty", 'zh-CN': "在保修期内" },
  "អស់ធានា": { en: "Warranty expired", 'zh-CN': "已过保" },
  "ធានា ៦ ខែ": { en: "6-month warranty", 'zh-CN': "保修 6 个月" },
  "ធានា ១ ឆ្នាំ": { en: "1-year warranty", 'zh-CN': "保修 1 年" },
  "អូតូ": { en: "Automatic", 'zh-CN': "自动挡" },
  "លេខដៃ": { en: "Manual", 'zh-CN': "手动挡" },
  "សាំង": { en: "Petrol", 'zh-CN': "汽油" },
  "ម៉ាស៊ូត": { en: "Diesel", 'zh-CN': "柴油" },
  "អគ្គិសនី": { en: "Electric", 'zh-CN': "电动" },
  "ពន្ធគ្រប់": { en: "Tax paid", 'zh-CN': "已缴税" },
  "មានផ្លាកលេខ": { en: "Has plate number", 'zh-CN': "有车牌" },
  "មិនទាន់មានពន្ធ": { en: "Tax not paid", 'zh-CN': "未缴税" },
  "ប្លង់រឹង": { en: "Hard title", 'zh-CN': "硬地契" },
  "ប្លង់ទន់": { en: "Soft title", 'zh-CN': "软地契" },
  "ឈើ": { en: "Wood", 'zh-CN': "木材" },
  "ដែក": { en: "Metal", 'zh-CN': "金属" },
  "ប្លាស្ទិក": { en: "Plastic", 'zh-CN': "塑料" },
  "កញ្ចក់": { en: "Glass", 'zh-CN': "玻璃" },
  "ក្រណាត់": { en: "Fabric", 'zh-CN': "布料" },
  "ស្បែក": { en: "Leather", 'zh-CN': "皮革" },
  "កប្បាស": { en: "Cotton", 'zh-CN': "棉" },
  // Posting forms: spec fields, job categories, salary check
  "ចម្ងាយបើកបរ (km)": { en: "Mileage (km)", 'zh-CN': "行驶里程 (km)" },
  "ចំណុះម៉ាស៊ីន (cc)": { en: "Engine capacity (cc)", 'zh-CN': "发动机排量 (cc)" },
  "ឆ្នាំផលិត": { en: "Year of manufacture", 'zh-CN': "生产年份" },
  "តុ": { en: "Tables", 'zh-CN': "桌子" },
  "ទម្ងន់": { en: "Weight", 'zh-CN': "重量" },
  "ទីតាំងលម្អិត": { en: "Detailed location", 'zh-CN': "详细位置" },
  "ទូដាក់ឥវ៉ាន់": { en: "Cabinets & wardrobes", 'zh-CN': "柜子与衣柜" },
  "ទូរទស្សន៍": { en: "TVs", 'zh-CN': "电视" },
  "ទំហំ (បណ្តោយ × ទទឹង × កម្ពស់)": { en: "Dimensions (L × W × H)", 'zh-CN': "尺寸 (长 × 宽 × 高)" },
  "ទំហំ / Capacity": { en: "Capacity", 'zh-CN': "容量" },
  "ទំហំ / Size": { en: "Size", 'zh-CN': "尺码" },
  "ទំហំអេក្រង់": { en: "Screen size", 'zh-CN': "屏幕尺寸" },
  "ប្រភេទ Connection": { en: "Connection type", 'zh-CN': "连接方式" },
  "ប្រភេទប្រេង": { en: "Fuel type", 'zh-CN': "燃料类型" },
  "ប្រអប់លេខ": { en: "Transmission", 'zh-CN': "变速箱" },
  "លក្ខណៈសម្បត្តិផលិតផល": { en: "Product specifications", 'zh-CN': "商品规格" },
  "សម្រាប់ភេទ / Gender": { en: "Gender", 'zh-CN': "性别" },
  "ស្ថានភាពធានា": { en: "Warranty status", 'zh-CN': "保修状态" },
  "អគារពាណិជ្ជកម្ម": { en: "Commercial buildings", 'zh-CN': "商业楼" },
  "អាផាតមិន": { en: "Apartments", 'zh-CN': "公寓" },
  "ឯកសារពន្ធ": { en: "Tax documents", 'zh-CN': "税务文件" },
  "បច្ចេកវិទ្យាព័ត៌មាន": { en: "IT & Technology", 'zh-CN': "信息技术" },
  "ការិយាល័យ និងរដ្ឋបាល": { en: "Office & Administration", 'zh-CN': "办公与行政" },
  "លក់ និងទីផ្សារ": { en: "Sales & Marketing", 'zh-CN': "销售与市场" },
  "ភោជនីយដ្ឋាន និងសណ្ឋាគារ": { en: "Restaurants & Hotels", 'zh-CN': "餐饮与酒店" },
  "សំណង់ និងវិស្វកម្ម": { en: "Construction & Engineering", 'zh-CN': "建筑与工程" },
  "រោងចក្រ និងផលិតកម្ម": { en: "Factory & Manufacturing", 'zh-CN': "工厂与制造" },
  "សម្រស់ និងសេវាកម្ម": { en: "Beauty & Services", 'zh-CN': "美容与服务" },
  "ប្រាក់ខែអតិបរមា ត្រូវតែធំជាង ឬស្មើប្រាក់ខែអប្បបរមា។": { en: "Maximum salary must be greater than or equal to the minimum salary.", 'zh-CN': "最高薪资必须大于或等于最低薪资。" },
  "ចែករំលែក": { en: "Share", 'zh-CN': "分享" },
  "ការពិពណ៌នា": { en: "Description", 'zh-CN': "描述" },
  "លុប": { en: "Delete", 'zh-CN': "删除" },
  "មើលលទ្ធផលទាំងអស់": { en: "See all results", 'zh-CN': "查看全部结果" },
  "សាកឈ្មោះ លេខ ID ឬប្រភេទផ្សេង ឬសួរអ្នកលក់។": { en: "Try another name, ID or category, or ask the seller.", 'zh-CN': "请尝试其他名称、编号或类别，或咨询卖家。" },
  "លទ្ធផលស្វែងរក": { en: "Search results", 'zh-CN': "搜索结果" },
  "ពណ៌វេបសាយ": { en: "Theme", 'zh-CN': "主题" },
  "ងងឹត": { en: "Dark", 'zh-CN': "深色" },
  "ពណ៌ស្រស់": { en: "Light", 'zh-CN': "浅色" },
  "អតិថិជន": { en: "Customer", 'zh-CN': "顾客" },
  "ឆាតអតិថិជន": { en: "Customer chats", 'zh-CN': "顾客聊天" },
  "សួរអំពី": { en: "Asking about", 'zh-CN': "咨询" },
  "មិនទាន់មានសារទេ": { en: "No messages yet", 'zh-CN': "暂无消息" },
  "មិនទាន់មានសារពីអតិថិជនទេ": { en: "No customer messages yet", 'zh-CN': "暂无顾客消息" },
  "រកមិនឃើញសន្ទនា": { en: "No conversation found", 'zh-CN': "未找到对话" },
  "មិនទាន់ផ្ញើ · ចុចដើម្បីផ្ញើម្តងទៀត": { en: "Not sent · tap to try again", 'zh-CN': "未发送 · 点击重试" },
  "មិនអាចផ្ទុកបញ្ជី Chat បានទេ។": { en: "Could not load the chat list.", 'zh-CN': "无法加载聊天列表。" },
  "ចាកចេញពីគណនី?": { en: "Log out of your account?", 'zh-CN': "退出账户？" },
  "អ្នកត្រូវចូលគណនីម្តងទៀត ដើម្បីមើលការបញ្ជាទិញ និងទំនិញដែលបានរក្សាទុក។": { en: "You will need to sign in again to see your orders and saved items.", 'zh-CN': "您需要重新登录才能查看订单和收藏的商品。" },
  "នៅបន្ត": { en: "Stay", 'zh-CN': "留在此处" },
  "ទំនិញដែលអ្នកបើកមើល នឹងបង្ហាញនៅទីនេះ។": { en: "Items you open will appear here.", 'zh-CN': "您浏览过的商品会显示在这里。" },
  "រក្សាសិទ្ធិដោយ ហ៊ួត លី": { en: "Hout Ly", 'zh-CN': "发利 版权所有" },
  "ផ្លូវកម្ពុជាក្រោម St.128 ហួសស្តុប DN ~250m": { en: "St. 128, ~250 m past DN lights", 'zh-CN': "128路，过DN红绿灯约250米" },
  "ផែនទី (Google Maps)": { en: "Map (Google Maps)", 'zh-CN': "地图（Google Maps）" },
  "Link ទំនាក់ទំនងហាងមិនត្រឹមត្រូវ។ សូមប្រើ link ពេញរបស់ Telegram, Google Maps ឬ Facebook។": { en: "A shop contact link is not valid. Use the full Telegram, Google Maps or Facebook link.", 'zh-CN': "店铺联系链接无效。请使用完整的 Telegram、Google Maps 或 Facebook 链接。" },
  "ប្ដូរទៅងងឹត": { en: "Switch to dark theme", 'zh-CN': "切换到深色主题" },
  "ប្ដូរទៅពណ៌ស្រស់": { en: "Switch to light theme", 'zh-CN': "切换到浅色主题" },
  "ការវាយតម្លៃពីអ្នកទិញ": { en: "Buyer reviews", 'zh-CN': "买家评价" },
  "ការធានា": { en: "Warranty", 'zh-CN': "保修" },
  "ត្រឡប់ក្រោយ": { en: "Back", 'zh-CN': "返回" },
  "ការវាយតម្លៃ": { en: "Reviews", 'zh-CN': "评价" },
  "វាយតម្លៃ": { en: "Rate", 'zh-CN': "评价" },
  "ឆាតជាមួយអ្នកលក់": { en: "Chat with seller", 'zh-CN': "联系卖家" },
  "ទំនិញស្រដៀងគ្នា": { en: "Similar items", 'zh-CN': "相似商品" },
  "ផលិតផលដែលបានសួរ": { en: "Product asked about", 'zh-CN': "咨询的商品" },
  "ព័ត៌មានបច្ចេកទេសសំខាន់ៗ": { en: "Key specifications", 'zh-CN': "主要规格" },
  "លក្ខណៈបច្ចេកទេស": { en: "Specifications", 'zh-CN': "规格参数" },
  "មានទំនិញក្នុងស្តុក": { en: "In stock", 'zh-CN': "有货" },
  "អស់ពីស្តុក": { en: "Out of stock", 'zh-CN': "缺货" },
  "មើលហាង": { en: "View shop", 'zh-CN': "查看店铺" },
  "ម៉ាក": { en: "Brand", 'zh-CN': "品牌" },
  "ម៉ាក :": { en: "Brand:", 'zh-CN': "品牌：" },
  "រាយការណ៍": { en: "Report", 'zh-CN': "举报" },
  "កំពុងលក់": { en: "On sale", 'zh-CN': "在售" },
  "លក់ដាច់": { en: "Sold", 'zh-CN': "已售出" },
  "រង់ចាំពិនិត្យ": { en: "Pending review", 'zh-CN': "待审核" },
  "បានបដិសេធ": { en: "Rejected", 'zh-CN': "已拒绝" },
  "បានរក្សាទុក": { en: "Archived", 'zh-CN': "已归档" },
  "លាក់": { en: "Hidden", 'zh-CN': "已隐藏" },
  "អ្នកមើល": { en: "views", 'zh-CN': "浏览" },
  "ថ្មីៗ": { en: "Just now", 'zh-CN': "刚刚" },
  "បានផ្ទៀងផ្ទាត់": { en: "Verified", 'zh-CN': "已认证" },
  "ចំនួនអ្នកកំពុងអនឡាញ": { en: "People online", 'zh-CN': "在线人数" },
  "ទីតាំងរបស់អ្នក ប្រទេសកម្ពុជា": { en: "Your location: Cambodia", 'zh-CN': "您的位置：柬埔寨" },
  "ចាប់ផ្តើម៖ ": { en: "Started: ", 'zh-CN': "开始：" },
  "ផុតកំណត់៖ ": { en: "Expires: ", 'zh-CN': "到期：" },
  "រូបសញ្ញាហាង": { en: "Shop logo", 'zh-CN': "店铺标志" },
  "រូបប្រវត្តិរូប": { en: "Profile photo", 'zh-CN': "头像" },
  "រូបអ្នកប្រើ": { en: "User photo", 'zh-CN': "用户头像" },
  "សរសេរសារទៅអ្នកលក់": { en: "Write a message to the seller", 'zh-CN': "给卖家写消息" },
  "ស្ថិតិហាង": { en: "Shop statistics", 'zh-CN': "店铺统计" },
  "ស្វែងរកទំនិញ": { en: "Search products", 'zh-CN': "搜索商品" },
  "ស្វែងរកឈ្មោះផលិតផលក្នុងវិចិត្រសាលរូបភាព": { en: "Search product names in the gallery", 'zh-CN': "在图库中搜索商品名称" },
  "អាសយដ្ឋានវេបសាយអ្នកផ្គត់ផ្គង់": { en: "Supplier website address", 'zh-CN': "供应商网站地址" },
  "ជ្រើសរើសកម្មវិធីភ្ជាប់អ្នកផ្គត់ផ្គង់": { en: "Choose supplier adapter", 'zh-CN': "选择供应商适配器" },
  "supplier_key ឧ. new_supplier": { en: "supplier_key, e.g. new_supplier", 'zh-CN': "supplier_key，例如 new_supplier" },
  "មិនទាន់មានផលិតផលដែលបានផុសទេ។": { en: "No published products yet.", 'zh-CN': "暂无已发布的商品。" },
  "រូបភាពមុន": { en: "Previous image", 'zh-CN': "上一张图片" },
  "រូបភាពបន្ទាប់": { en: "Next image", 'zh-CN': "下一张图片" },
  "ចំនួនអ្នកមើល": { en: "Views", 'zh-CN': "浏览量" },
  "ទំព័រដើម Houtly": { en: "Houtly home", 'zh-CN': "Houtly 首页" },
  "តំណរហ័ស": { en: "Quick links", 'zh-CN': "快捷链接" },
  "ទីតាំងទំព័រ": { en: "Breadcrumb", 'zh-CN': "页面路径" },
  "លទ្ធផលតាមប្រភេទ": { en: "Category results", 'zh-CN': "分类结果" },
  "ចន្លោះតម្លៃ ($)": { en: "Price range ($)", 'zh-CN': "价格区间（$）" },
  "តិចបំផុត": { en: "Min", 'zh-CN': "最低" },
  "ច្រើនបំផុត": { en: "Max", 'zh-CN': "最高" },
  "លេខសម្គាល់ទំនិញ": { en: "Product ID", 'zh-CN': "商品编号" },
  "ចម្លងលេខសម្គាល់ទំនិញ": { en: "Copy product ID", 'zh-CN': "复制商品编号" },
  "នាក់អនឡាញ": { en: "online", 'zh-CN': "人在线" },
  "ត្រូវការបន្តសុពលភាព": { en: "Needs renewal", 'zh-CN': "需要续期" },
  "លេខកូដអ្នកផ្គត់ផ្គង់": { en: "Supplier key", 'zh-CN': "供应商代码" },
  "ប្រភេទទំនិញ": { en: "Product categories", 'zh-CN': "商品分类" },
  "ការងារ Houtly": { en: "Houtly jobs", 'zh-CN': "Houtly 招聘" },
  "បញ្ជីការងារ": { en: "Job listings", 'zh-CN': "职位列表" },
  "សរសេរព័ត៌មានខ្លីៗអំពីខ្លួនអ្នក...": { en: "Write a short bio about yourself...", 'zh-CN': "简单介绍一下自己..." },
  "បិទ Popup": { en: "Close", 'zh-CN': "关闭" },
  "បញ្ចូលរូប Poster ផ្ដេក ១": { en: "Upload horizontal poster 1", 'zh-CN': "上传横幅海报 1" },
  "តំណភ្ជាប់ Poster ផ្ដេក ១": { en: "Horizontal poster 1 link", 'zh-CN': "横幅海报 1 链接" },
  "បញ្ចូលរូប Poster ផ្ដេក ២": { en: "Upload horizontal poster 2", 'zh-CN': "上传横幅海报 2" },
  "តំណភ្ជាប់ Poster ផ្ដេក ២": { en: "Horizontal poster 2 link", 'zh-CN': "横幅海报 2 链接" },
  "បញ្ចូលរូប Poster បញ្ឈរ": { en: "Upload vertical poster", 'zh-CN': "上传竖版海报" },
  "តំណភ្ជាប់ Poster បញ្ឈរ": { en: "Vertical poster link", 'zh-CN': "竖版海报链接" },
  "ផ្ទុកព័ត៌មានហាងឡើងវិញ": { en: "Reload shop information", 'zh-CN': "重新加载店铺信息" },
  "ម៉ឺនុយ": { en: "Menu", 'zh-CN': "菜单" },
  "012 345 678 ឬ name@email.com": { en: "012 345 678 or name@email.com", 'zh-CN': "012 345 678 或 name@email.com" },
  "ឧ. ហាងទូរស័ព្ទ សុភា": { en: "e.g. Sophea Phone Shop", 'zh-CN': "例如：Sophea 手机店" },
  "ផ្ទះលេខ... ផ្លូវ... ខណ្ឌ... រាជធានី/ខេត្ត": { en: "House no... Street... District... City/Province", 'zh-CN': "门牌号... 街道... 区... 城市/省" },
  "ជ្រើសរើសរាជធានី ឬខេត្ត": { en: "Choose city or province", 'zh-CN': "选择城市或省份" },
  "ជ្រើសរើសស្រុក ឬខណ្ឌ": { en: "Choose district", 'zh-CN': "选择区县" },
  "ជ្រើសរើសឃុំ ឬសង្កាត់": { en: "Choose commune", 'zh-CN': "选择乡镇" },
  "https://maps.app.goo.gl/... ឬ https://www.google.com/maps/...": { en: "https://maps.app.goo.gl/... or https://www.google.com/maps/...", 'zh-CN': "https://maps.app.goo.gl/... 或 https://www.google.com/maps/..." },
  "ឧ. IT Support": { en: "e.g. IT Support", 'zh-CN': "例如：IT 支持" },
  "ជ្រើសរើសរូបភាពសម្រាប់ប្រកាស": { en: "Choose images for the post", 'zh-CN': "选择帖子图片" },
  "ឧ. ផ្ទះវីឡាលក់នៅបុរី...": { en: "e.g. Villa for sale in Borey...", 'zh-CN': "例如：Borey 别墅出售..." },
  "ទំហំផ្ទៃក្រឡា": { en: "Area size", 'zh-CN': "面积" },
  "ចំនួន": { en: "Quantity", 'zh-CN': "数量" },
  "ជ្រើសរើសរូបភាពសម្រាប់ផ្ញើក្នុងសារ": { en: "Choose an image to send", 'zh-CN': "选择要发送的图片" },
  "ថែមកាដូសម្រាប់អ្នក": { en: "Free gift for you", 'zh-CN': "赠品" },
  "កំពុងផ្ទុកព័ត៌មានលម្អិត": { en: "Loading details", 'zh-CN': "正在加载详情" },
  "ផែនទីទីតាំងផលិតផល": { en: "Product location map", 'zh-CN': "商品位置地图" },
  "ការណែនាំសុវត្ថិភាពអ្នកទិញ": { en: "Buyer safety tips", 'zh-CN': "买家安全提示" },
  "ហាងបានផ្ទៀងផ្ទាត់ មានសុវត្ថិភាពនិងធានាត្រឹមត្រូវ": { en: "This shop is verified; its identity and details have been checked.", 'zh-CN': "该店铺已通过验证，身份及资料已核实。" },
  "ស្នើសុំរូបភាព ឬព័ត៌មានបន្ថែម ប្រសិនបើមិនច្បាស់": { en: "Ask for more photos or details if anything is unclear.", 'zh-CN': "如有不清楚之处，请索取更多图片或信息。" },
  "មិនទទួលខុសត្រូវទៅលើគណនីដែលមិនមានផ្ទៀងផ្ទាត់": { en: "We are not responsible for accounts that have not been verified.", 'zh-CN': "对于未经验证的账户，我们不承担责任。" },
  "បើហាងបានផ្ទៀងផ្ទាត់មិនផ្ញើផលិតផលឱ្យ អាចរាយការណ៍មក Admin ដើម្បីធ្វើការលើករណីនេះ": { en: "If a verified shop does not deliver the product, report it to the admin for review.", 'zh-CN': "如果已验证店铺未发货，请向管理员举报以便处理。" },
  "សកម្មភាពប្រកាស": { en: "Post actions", 'zh-CN': "帖子操作" },
  "ប្រូម៉ូសិន": { en: "Promotions", 'zh-CN': "促销" },
  "លុបរូបភាព": { en: "Remove image", 'zh-CN': "删除图片" },
  "ឧ. monitor_arm": { en: "e.g. monitor_arm", 'zh-CN': "例如：monitor_arm" },
  "ឧ. Monitor Arm": { en: "e.g. Monitor Arm", 'zh-CN': "例如：Monitor Arm" },
  "លុបផលិតផល": { en: "Delete product", 'zh-CN': "删除商品" },
  "ទំព័រផលិតផល": { en: "Product page", 'zh-CN': "商品页面" },
  "ដកផលិតផលចេញ": { en: "Remove product", 'zh-CN': "移除商品" },
  "មើលរូបភាពធំ": { en: "View large image", 'zh-CN': "查看大图" },
  "កំពុងផ្ទុកសន្ទនា": { en: "Loading conversation", 'zh-CN': "正在加载对话" },
  "ឈ្មោះអ្នកទទួល": { en: "Recipient name", 'zh-CN': "收件人姓名" },
  "អាសយដ្ឋានដឹកជញ្ជូន": { en: "Delivery address", 'zh-CN': "收货地址" },
  "ចាក់វីដេអូ": { en: "Play video", 'zh-CN': "播放视频" },
  "ទីតាំងវីដេអូ": { en: "Video position", 'zh-CN': "视频进度" },
  "ចាក់ / ផ្អាក": { en: "Play / pause", 'zh-CN': "播放 / 暂停" },
  "ថយក្រោយ 10 វិនាទី": { en: "Back 10 seconds", 'zh-CN': "后退 10 秒" },
  "ទៅមុខ 10 វិនាទី": { en: "Forward 10 seconds", 'zh-CN': "前进 10 秒" },
  "បើក/បិទ Caption": { en: "Captions on/off", 'zh-CN': "字幕开/关" },
  "កម្រិតសំឡេង": { en: "Volume", 'zh-CN': "音量" },
  "ការកំណត់": { en: "Settings", 'zh-CN': "设置" },
  "ពេញអេក្រង់": { en: "Full screen", 'zh-CN': "全屏" },
  "ល្បឿនចាក់": { en: "Playback speed", 'zh-CN': "播放速度" },
  "គ្រប់ទីតាំង": { en: "All locations", 'zh-CN': "所有地点" },
  "ទីតាំង": { en: "Location", 'zh-CN': "地点" },
  "បង្ហាញបន្ថែម": { en: "Show more", 'zh-CN': "显示更多" },
  "ថ្មីបំផុត": { en: "Newest", 'zh-CN': "最新" },
  "តម្រង": { en: "Filters", 'zh-CN': "筛选" },
  "តម្រៀប": { en: "Sort", 'zh-CN': "排序" },
  "តម្លៃ ($)": { en: "Price ($)", 'zh-CN': "价格（$）" },
  "ប្រភេទរង": { en: "Sub-categories", 'zh-CN': "子分类" },
  "របៀបបង្ហាញ": { en: "View mode", 'zh-CN': "显示方式" },
  "បង្ហាញជាក្រឡា": { en: "Grid view", 'zh-CN': "网格视图" },
  "បង្ហាញជាបញ្ជី": { en: "List view", 'zh-CN': "列表视图" },
  "សម្អាតទាំងអស់": { en: "Clear all", 'zh-CN': "全部清除" },
  "តម្លៃតិចបំផុត": { en: "Minimum price", 'zh-CN': "最低价格" },
  "តម្លៃច្រើនបំផុត": { en: "Maximum price", 'zh-CN': "最高价格" },
  "Laptop, Desktop, Monitor និង Computer Hardware": { en: "Laptops, desktops, monitors and computer hardware", 'zh-CN': "笔记本、台式机、显示器和电脑硬件" },
  "Keyboard, Mouse, Chargers និង Accessories": { en: "Keyboards, mice, chargers and accessories", 'zh-CN': "键盘、鼠标、充电器和配件" },
  "Smartphones, Tablets, Cameras និង Electronics": { en: "Smartphones, tablets, cameras and electronics", 'zh-CN': "智能手机、平板、相机和电子产品" },
  "Cars, Motorcycles និង Vehicle Accessories": { en: "Cars, motorcycles and vehicle accessories", 'zh-CN': "汽车、摩托车和汽车配件" },
  "ផ្ទះ ដី ខុនដូ និងអចលនទ្រព្យផ្សេងៗ": { en: "Houses, land, condos and other property", 'zh-CN': "房屋、土地、公寓及其他房产" },
  "សម្លៀកបំពាក់ ស្បែកជើង និងគ្រឿងតុបតែង": { en: "Clothing, shoes and accessories", 'zh-CN': "服装、鞋类和配饰" },
  "គ្រឿងសង្ហារិមសម្រាប់គេហដ្ឋាន និងការិយាល័យ": { en: "Furniture for home and office", 'zh-CN': "家居和办公家具" },
  "ហាងផ្ទៀងផ្ទាត់រួច": { en: "Verified shop", 'zh-CN': "认证店铺" },
  "ប្តូររូបគម្រប": { en: "Change cover", 'zh-CN': "更换封面" },
  "ប្តូររូបសញ្ញាហាង": { en: "Change shop logo", 'zh-CN': "更换店铺标志" },
  "JPG / PNG / WEBP · ចុចលើរូបដើម្បីប្តូរ": { en: "JPG / PNG / WEBP · tap the picture to change it", 'zh-CN': "JPG / PNG / WEBP · 点击图片更换" },
  "តាមដាន": { en: "Follow", 'zh-CN': "关注" },
  "កំពុងតាមដាន": { en: "Following", 'zh-CN': "已关注" },
  "អ្នកតាមដាន": { en: "Followers", 'zh-CN': "粉丝" },
  "បានតាមដានហាង": { en: "You are following this shop", 'zh-CN': "已关注店铺" },
  "បានឈប់តាមដានហាង": { en: "You unfollowed this shop", 'zh-CN': "已取消关注" },
  "មិនអាចតាមដានហាងបានទេ សូមព្យាយាមម្តងទៀត។": { en: "Could not follow the shop. Please try again.", 'zh-CN': "无法关注店铺，请重试。" },
  "អ្នកមិនអាចតាមដានហាងខ្លួនឯងបានទេ។": { en: "You cannot follow your own shop.", 'zh-CN': "不能关注自己的店铺。" },
  "មិនទាន់ផ្ទៀងផ្ទាត់": { en: "Not verified", 'zh-CN': "未认证" },
  "កែព័ត៌មានហាង": { en: "Edit shop info", 'zh-CN': "编辑店铺信息" },
  "មិនទាន់មានការណែនាំហាង · ចុច «កែព័ត៌មានហាង» ដើម្បីសរសេរ": { en: "No shop description yet · tap «Edit shop info» to add one", 'zh-CN': "暂无店铺介绍 · 点击「编辑店铺信息」添加" },
  "ផ្កាយ": { en: "rating", 'zh-CN': "评分" },
  "អ្នកមើល": { en: "views", 'zh-CN': "浏览" },
  "លក់បាន": { en: "sold", 'zh-CN': "已售" },
  "សម័យចូលគណនីបានផុតកំណត់ សូមចូលគណនីម្តងទៀត។": { en: "Your session has expired. Please log in again.", 'zh-CN': "登录已过期，请重新登录。" },
  "ផ្ទាំងដើម": { en: "Dashboard", 'zh-CN': "概览" },
  "ការលក់": { en: "Sales", 'zh-CN': "销售" },
  "បន្តសុពលភាព": { en: "Renewals", 'zh-CN': "续期" },
  "ចែករំលែកហាង": { en: "Share shop", 'zh-CN': "分享店铺" },
  "បញ្ជាទិញ": { en: "Orders", 'zh-CN': "订单" },
  "តម្រៀប៖": { en: "Sort:", 'zh-CN': "排序：" },
  "អ្នកមើលច្រើន": { en: "Most viewed", 'zh-CN': "浏览最多" },
  "ជិតផុតកំណត់": { en: "Expiring soon", 'zh-CN': "即将到期" },
  "ផុតកំណត់": { en: "Expires", 'zh-CN': "到期" },
  "ផ្ទៀងផ្ទាត់": { en: "Verify", 'zh-CN': "认证" },
  "ម៉ឺនុយហាង": { en: "Shop menu", 'zh-CN': "店铺菜单" },
  "ផ្នែក": { en: "Sections", 'zh-CN': "分区" },
  "ទូទៅ": { en: "General", 'zh-CN': "常规" },
  "ការប្រកាស": { en: "Posts", 'zh-CN': "帖子" },
  "មិនទាន់មានការងារទេ": { en: "No jobs yet", 'zh-CN': "暂无职位" },
  "តើអ្នកចង់លុបប្រកាសនេះមែនទេ?": { en: "Delete this post?", 'zh-CN': "确定删除此帖子吗？" },
  "បានលុបប្រកាស": { en: "Post deleted", 'zh-CN': "帖子已删除" },
  "មិនអាចលុបប្រកាសបានទេ": { en: "Could not delete the post", 'zh-CN': "无法删除帖子" },
  "កំពុងផ្សាយ": { en: "Active", 'zh-CN': "发布中" },
  "ជួលរួច": { en: "Rented", 'zh-CN': "已出租" },
  "បានបិទ": { en: "Closed", 'zh-CN': "已关闭" },
  "តាមការចរចា": { en: "Negotiable", 'zh-CN': "面议" },
  "មើល": { en: "View", 'zh-CN': "查看" },
  "ប្រភេទ៖": { en: "Category:", 'zh-CN': "分类：" },
  "ស្វែងរកការងារ...": { en: "Search jobs...", 'zh-CN': "搜索职位..." },
  "ស្វែងរកអចលនទ្រព្យ...": { en: "Search real estate...", 'zh-CN': "搜索房产..." },
  "ថ្មីថ្ងៃនេះ": { en: "New today", 'zh-CN': "今日新订单" },
  "ត្រូវរៀបចំ/ដឹក": { en: "To prepare/ship", 'zh-CN': "待备货/配送" },
  "បញ្ចប់ខែនេះ": { en: "Completed this month", 'zh-CN': "本月完成" },
  "ចំណូលខែនេះ": { en: "Revenue this month", 'zh-CN': "本月收入" },
  "ស្វែងរកលេខបញ្ជាទិញ ឈ្មោះ ឬទូរស័ព្ទ...": { en: "Search order no., name or phone...", 'zh-CN': "搜索订单号、姓名或电话..." },
  "រយៈពេល៖": { en: "Period:", 'zh-CN': "期间：" },
  "7 ថ្ងៃចុងក្រោយ": { en: "Last 7 days", 'zh-CN': "最近7天" },
  "30 ថ្ងៃចុងក្រោយ": { en: "Last 30 days", 'zh-CN': "最近30天" },
  "90 ថ្ងៃចុងក្រោយ": { en: "Last 90 days", 'zh-CN': "最近90天" },
  "ការទូទាត់៖": { en: "Payment:", 'zh-CN': "付款：" },
  "បានបង់": { en: "Paid", 'zh-CN': "已付款" },
  "មិនទាន់បង់": { en: "Unpaid", 'zh-CN': "未付款" },
  "បង់ពេលទទួល": { en: "Pay on delivery", 'zh-CN': "货到付款" },
  "រង់ចាំផ្ទៀងផ្ទាត់": { en: "Awaiting check", 'zh-CN': "待核实" },
  "បានសងវិញ": { en: "Refunded", 'zh-CN': "已退款" },
  "លេខ": { en: "No.", 'zh-CN': "编号" },
  "ការទូទាត់": { en: "Payment", 'zh-CN': "付款" },
  "ទាញយក Excel": { en: "Download Excel", 'zh-CN': "下载 Excel" },
  "KHQR / ផ្ទេរប្រាក់": { en: "KHQR / bank transfer", 'zh-CN': "KHQR / 银行转账" },
  "ប្រាក់សុទ្ធពេលទទួល": { en: "Cash on delivery", 'zh-CN': "货到付款" },
  "ថែម៖": { en: "Gift:", 'zh-CN': "赠品：" },
  "វិធី": { en: "Method", 'zh-CN': "方式" },
  "ថ្ងៃបញ្ជាទិញ": { en: "Order date", 'zh-CN': "下单日期" },
  "បោះពុម្ព": { en: "Print", 'zh-CN': "打印" },
  "ចម្លង": { en: "Copy", 'zh-CN': "复制" },
  "ចម្លងលេខ": { en: "Copy number", 'zh-CN': "复制号码" },
  "បានចម្លង": { en: "Copied", 'zh-CN': "已复制" },
  "បោះបង់ការបញ្ជាទិញ": { en: "Cancel order", 'zh-CN': "取消订单" },
  "តើអ្នកចង់បោះបង់ការបញ្ជាទិញនេះមែនទេ?": { en: "Cancel this order?", 'zh-CN': "确定取消此订单吗？" },
  "មិនមានការបញ្ជាទិញក្នុងបញ្ជីនេះទេ": { en: "No orders in this list", 'zh-CN': "此列表中没有订单" },
  "សាកប្តូរតម្រង ឬរយៈពេល": { en: "Try another filter or period", 'zh-CN': "请尝试其他筛选或期间" },
  "ភ្ជាប់តាំងពី": { en: "Linked since", 'zh-CN': "关联于" },
  "បានភ្ជាប់": { en: "Connected", 'zh-CN': "已连接" },
  "ជូនដំណឹងតាម Telegram": { en: "Telegram notifications", 'zh-CN': "Telegram 通知" },
  "ការបញ្ជាទិញរបស់ខ្ញុំ": { en: "My orders", 'zh-CN': "我的订单" },
  "បញ្ជាក់ការបញ្ជាទិញ · ទទួលយក · កំពុងដឹក · បានបញ្ចប់": { en: "Confirmation · accepted · shipping · completed", 'zh-CN': "下单确认 · 已接受 · 配送中 · 已完成" },
  "ការបញ្ជាទិញថ្មីក្នុងហាងខ្ញុំ": { en: "New orders in my shop", 'zh-CN': "我店铺的新订单" },
  "មានប៊ូតុង «ទទួលយក» ក្នុង Telegram ភ្លាម": { en: "With an «Accept» button right in Telegram", 'zh-CN': "在 Telegram 中直接「接受」" },
  "សំណើតថ្លៃថ្មី": { en: "New price offers", 'zh-CN': "新的议价" },
  "ពេលអ្នកទិញស្នើតថ្លៃ": { en: "When a buyer makes an offer", 'zh-CN': "买家议价时" },
  "បើក Bot ក្នុង Telegram": { en: "Open the bot in Telegram", 'zh-CN': "在 Telegram 中打开机器人" },
  "ផ្តាច់": { en: "Disconnect", 'zh-CN': "断开" },
  "តាមដានការបញ្ជាទិញតាម Telegram": { en: "Track orders on Telegram", 'zh-CN': "在 Telegram 跟踪订单" },
  "ទទួលដំណឹងភ្លាមៗ គ្រប់ពេលការបញ្ជាទិញប្តូរស្ថានភាព": { en: "Get an instant message whenever an order changes", 'zh-CN': "订单状态变化时立即通知" },
  "ភ្ជាប់ Telegram": { en: "Connect Telegram", 'zh-CN': "连接 Telegram" },
  "សូមចុច Start ក្នុង Telegram ដើម្បីបញ្ចប់ការភ្ជាប់។": { en: "Tap Start in Telegram to finish connecting.", 'zh-CN': "请在 Telegram 中点 Start 完成连接。" },
  "បានភ្ជាប់ Telegram រួចរាល់": { en: "Telegram connected", 'zh-CN': "Telegram 已连接" },
  "ផ្តាច់ Telegram": { en: "Disconnect Telegram", 'zh-CN': "断开 Telegram" },
  "អ្នកនឹងលែងទទួលដំណឹងការបញ្ជាទិញតាម Telegram។ បន្តដែរឬទេ?": { en: "You will stop getting order messages on Telegram. Continue?", 'zh-CN': "您将不再在 Telegram 收到订单消息。继续吗？" },
  "បានផ្តាច់ Telegram": { en: "Telegram disconnected", 'zh-CN': "已断开 Telegram" },
  "មិនអាចផ្តាច់បានទេ": { en: "Could not disconnect", 'zh-CN': "无法断开" },
  "មិនអាចរក្សាទុកបានទេ": { en: "Could not save", 'zh-CN': "无法保存" },
  "Bot តាមដានការបញ្ជាទិញមិនទាន់កំណត់នៅ Render ទេ។": { en: "The order bot is not set up yet.", 'zh-CN': "订单机器人尚未配置。" },
  "សូមដំណើរការ SQL migration សម្រាប់ Bot ការបញ្ជាទិញជាមុនសិន។": { en: "Please run the order bot SQL migration first.", 'zh-CN': "请先运行订单机器人的 SQL 迁移。" },
  "ផ្ទាំងអ្នកគ្រប់គ្រង": { en: "Admin dashboard", 'zh-CN': "管理员后台" },
  "មិនទាន់មានអ្វីបានរក្សាទុកទេ": { en: "Nothing saved yet", 'zh-CN': "还没有收藏" },
  "ចុច ♡ លើទំនិញ ការងារ ឬអចលនទ្រព្យ ដើម្បីរក្សាទុកនៅទីនេះ": { en: "Tap ♡ on a product, job or property to save it here", 'zh-CN': "点击商品、职位或房产上的 ♡ 即可收藏到这里" },
  "មិនអាចផ្ទុកបានទេ": { en: "Could not load", 'zh-CN': "无法加载" },
  "ត្រូវវាយតម្លៃ": { en: "To review", 'zh-CN': "待评价" },
  "ហាងដែលខ្ញុំតាមដាន": { en: "Shops I follow", 'zh-CN': "我关注的店铺" },
  "រៀបចំ": { en: "Preparing", 'zh-CN': "备货" },
  "🚚 កំពុងដំណើរការ": { en: "🚚 In progress", 'zh-CN': "🚚 进行中" },
  "⭐ ត្រូវវាយតម្លៃ": { en: "⭐ To review", 'zh-CN': "⭐ 待评价" },
  "🔁 ទិញម្តងទៀត": { en: "🔁 Buy again", 'zh-CN': "🔁 再次购买" },
  "🆕 ថ្មីពីហាងដែលខ្ញុំតាមដាន": { en: "🆕 New from shops I follow", 'zh-CN': "🆕 关注店铺的新品" },
  "ការបញ្ជាទិញទាំងអស់": { en: "All orders", 'zh-CN': "全部订单" },
  "ហាងទាំងអស់": { en: "All shops", 'zh-CN': "全部店铺" },
  "ទិញម្តងទៀត": { en: "Buy again", 'zh-CN': "再次购买" },
  "គ្មានអ្វីត្រូវវាយតម្លៃទេ": { en: "Nothing to review", 'zh-CN': "暂无待评价" },
  "ទំនិញដែលបានទទួលរួច នឹងបង្ហាញនៅទីនេះ ដើម្បីវាយតម្លៃហាង។": { en: "Items you received will show here so you can review the shop.", 'zh-CN': "已收货的商品会显示在这里，方便评价店铺。" },
  "កន្លែងធ្វើការ": { en: "Work", 'zh-CN': "公司" },
  "ផ្ទះលេខ ផ្លូវ សង្កាត់ ខណ្ឌ ខេត្ត": { en: "House no., street, commune, district, province", 'zh-CN': "门牌、街道、区、省" },
  "ចំណាំសម្រាប់អ្នកដឹក (មិនចាំបាច់)": { en: "Note for the courier (optional)", 'zh-CN': "给快递员的备注（可选）" },
  "ឧ. ទូរស័ព្ទមុនដឹក": { en: "e.g. call before delivery", 'zh-CN': "例如：送货前来电" },
  "លំនាំដើម": { en: "Default", 'zh-CN': "默认" },
  "ដាក់លំនាំដើម": { en: "Set as default", 'zh-CN': "设为默认" },
  "កែ": { en: "Edit", 'zh-CN': "编辑" },
  "បន្ថែមអាសយដ្ឋាន": { en: "Add address", 'zh-CN': "添加地址" },
  "រក្សាទុកអាសយដ្ឋាន ដើម្បីរើសម្តងបាន ពេលបញ្ជាទិញ។": { en: "Save an address to pick it in one tap at checkout.", 'zh-CN': "保存地址，下单时一键选择。" },
  "មិនទាន់តាមដានហាងណាទេ": { en: "You don't follow any shops yet", 'zh-CN': "还没有关注任何店铺" },
  "ចុច «តាមដាន» នៅទំព័រហាង ដើម្បីឃើញទំនិញថ្មីៗរបស់ហាងនោះនៅទីនេះ។": { en: "Tap «Follow» on a shop page to see its new products here.", 'zh-CN': "在店铺页点「关注」，即可在这里看到新品。" },
  "ទំនិញក្នុងការបញ្ជាទិញនេះលែងមានលក់ ឬអស់ស្តុកហើយ។": { en: "The items in this order are no longer for sale or out of stock.", 'zh-CN': "此订单的商品已下架或缺货。" },
  "បានដាក់ចូលកន្ត្រក": { en: "Added to cart", 'zh-CN': "已加入购物车" },
  "លុបអាសយដ្ឋាន": { en: "Delete address", 'zh-CN': "删除地址" },
  "តើអ្នកចង់លុបអាសយដ្ឋាននេះមែនទេ?": { en: "Delete this address?", 'zh-CN': "确定删除此地址吗？" },
  "បានលុបអាសយដ្ឋាន": { en: "Address deleted", 'zh-CN': "地址已删除" },
  "បានរក្សាទុកអាសយដ្ឋាន": { en: "Address saved", 'zh-CN': "地址已保存" },
  "មិនអាចរក្សាទុកអាសយដ្ឋានបានទេ។": { en: "Could not save the address.", 'zh-CN': "无法保存地址。" },
  "អាសយដ្ឋានដែលបានរក្សាទុក": { en: "Saved addresses", 'zh-CN': "已保存的地址" },
  "ចំណាំសម្រាប់អ្នកដឹក (មិនចាំបាច់)": { en: "Note for the courier (optional)", 'zh-CN': "给快递员的备注（可选）" },
  "សូមបញ្ចូលឈ្មោះអ្នកទទួល។": { en: "Please enter the recipient name.", 'zh-CN': "请输入收件人姓名。" },
  "លេខទូរស័ព្ទមិនត្រឹមត្រូវ។": { en: "Invalid phone number.", 'zh-CN': "电话号码无效。" },
  "សូមបញ្ចូលអាសយដ្ឋានឲ្យបានច្បាស់។": { en: "Please enter a clear address.", 'zh-CN': "请填写详细地址。" },
  "រក្សាទុកអាសយដ្ឋានបានច្រើនបំផុត 3 ប៉ុណ្ណោះ។": { en: "You can save up to 3 addresses.", 'zh-CN': "最多保存 3 个地址。" },
  "រកមិនឃើញអាសយដ្ឋាននេះទេ។": { en: "Address not found.", 'zh-CN': "找不到该地址。" },
  "សូមដំណើរការ SQL migration សម្រាប់អាសយដ្ឋានជាមុនសិន។": { en: "Please run the address SQL migration first.", 'zh-CN': "请先运行地址的 SQL 迁移。" },
  "មិនអាចធ្វើបានទេ": { en: "Could not do that", 'zh-CN': "无法完成" },
  "បើក Bot": { en: "Open bot", 'zh-CN': "打开机器人" },
  "ភ្ជាប់": { en: "Connect", 'zh-CN': "连接" },
  "ការជូនដំណឹង": { en: "Notifications", 'zh-CN': "通知" },
  "កែប្រែប្រកាស": { en: "Edit post", 'zh-CN': "编辑帖子" },
  "មិនទាន់មាន": { en: "Not set", 'zh-CN': "未设置" },
  "ការណែនាំហាង": { en: "About the shop", 'zh-CN': "店铺介绍" },
  "សូមបញ្ចូលឈ្មោះហាង។": { en: "Please enter the shop name.", 'zh-CN': "请输入店铺名称。" },
  "ផ្ទាំងគ្រប់គ្រងហាង": { en: "Shop dashboard", 'zh-CN': "店铺管理" },
  "ហាងរបស់ខ្ញុំ": { en: "My shop", 'zh-CN': "我的店铺" },
  "ត្រូវធ្វើ": { en: "To do", 'zh-CN': "待办" },
  "ស្ថានភាពស្តុក": { en: "Stock status", 'zh-CN': "库存状态" },
  "ផលិតផលមានអ្នកមើលច្រើន": { en: "Most viewed products", 'zh-CN': "浏览最多的商品" },
  "ការបញ្ជាទិញថ្មី": { en: "New orders", 'zh-CN': "新订单" },
  "សំណើតថ្លៃរង់ចាំឆ្លើយ": { en: "Offers waiting for reply", 'zh-CN': "待回复的议价" },
  "គ្មានអ្វីត្រូវធ្វើទេ · ហាងរបស់អ្នករៀបរយ": { en: "Nothing to do · your shop is all set", 'zh-CN': "暂无待办 · 店铺一切正常" },
  "ជ្រើសទាំងអស់ដែលអាច Renew": { en: "Select all renewable", 'zh-CN': "全选可续期商品" },
  "រង់ចាំឆ្លើយ": { en: "Waiting", 'zh-CN': "待回复" },
  "កំពុងរៀបចំ": { en: "Preparing", 'zh-CN': "备货中" },
  "កំពុងដឹក": { en: "Shipping", 'zh-CN': "配送中" },
  "បានបញ្ចប់": { en: "Completed", 'zh-CN': "已完成" },
  "បានបោះបង់": { en: "Cancelled", 'zh-CN': "已取消" },
  "មិនទាន់មានសំណើតថ្លៃទេ": { en: "No offers yet", 'zh-CN': "暂无议价" },
  "ពេលអ្នកទិញស្នើតថ្លៃ វានឹងបង្ហាញនៅទីនេះ": { en: "Offers from buyers will show here", 'zh-CN': "买家的议价会显示在这里" },
  "មិនទាន់មានការបញ្ជាទិញទេ": { en: "No orders yet", 'zh-CN': "暂无订单" },
  "ការបញ្ជាទិញថ្មីនឹងបង្ហាញនៅទីនេះ": { en: "New orders will show here", 'zh-CN': "新订单会显示在这里" },
  "មិនមានទំនិញក្នុងបញ្ជីនេះទេ": { en: "No products in this list", 'zh-CN': "此列表中没有商品" },
  "មិនទាន់មានផលិតផលទេ": { en: "No products yet", 'zh-CN': "暂无商品" },
  "សាកប្តូរតម្រង ឬពាក្យស្វែងរក": { en: "Try another filter or search", 'zh-CN': "请尝试其他筛选或搜索词" },
  "ចុច «បន្ថែមផលិតផល» ដើម្បីចាប់ផ្តើមលក់": { en: "Tap «Add product» to start selling", 'zh-CN': "点击「添加商品」开始销售" },
  "អ្នកអាចបន្តដាក់លក់បានធម្មតា។ ផ្ទៀងផ្ទាត់ ដើម្បីទទួលបានសញ្ញា ✓ និងការទុកចិត្តពីអ្នកទិញ។": { en: "You can keep selling. Verify to get the ✓ badge and more buyer trust.", 'zh-CN': "您可以继续销售。完成认证可获得 ✓ 标志和买家信任。" },
  "ពិន្ទុផ្កាយមធ្យម": { en: "Average rating", 'zh-CN': "平均评分" },
  "លក់បានជោគជ័យ": { en: "Completed sales", 'zh-CN': "成交数" },
  "បន្តសុពលភាព · ៧ ថ្ងៃ": { en: "Renew · 7 days", 'zh-CN': "续期 · 7 天" },

});

// Taxonomy labels (categories / sub-categories) are registered at startup from
// MARKETPLACE_TAXONOMY using its English labels and this Chinese table.
const MARKETPLACE_DYNAMIC_MESSAGES = Object.create(null);
const MARKETPLACE_ZH_BY_EN = {
  'Accessories':'配件',
  'Phone & Tablet Screen Protectors':'手机和平板保护膜',
  'Computer Skins & Wraps':'电脑外壳贴膜',
  'Phone Accessories':'手机配件',
  'Computers':'电脑','Computer Accessories':'电脑配件','Phones & Electronics':'手机与电子产品','Systems for Sale':'销售系统','Website System':'网站系统','Stock Management System':'库存管理系统','Restaurant System':'餐饮管理系统','Booking System':'预约系统','Vehicles':'汽车与摩托车','Property':'房地产','Fashion':'服装','Furniture':'家具',
  'Laptops':'笔记本电脑','Desktop PCs':'台式电脑','All-in-One PCs':'一体机','Monitors':'显示器','Computer Hardware':'电脑硬件',
  'Laptop Bags':'电脑包','Keyboards':'键盘','Computer Mice':'鼠标','Chargers':'充电器','Cables & Adapters':'线材与转接头','Webcams':'摄像头','Headphones & Speakers':'耳机与音箱','Other Accessories':'其他配件',
  'Smartphones':'智能手机','Tablets & iPad':'平板与 iPad','Computers & Laptops':'电脑与笔记本','Phone Accessories':'手机配件','Cameras':'相机','Audio':'音频设备','Gaming':'游戏','Network & Internet':'网络设备','Printers & Scanners':'打印机与扫描仪','Software & Licenses':'软件与授权','Other Electronics':'其他电子产品',
  'Cars':'汽车','Motorcycles':'摩托车','Tuk-Tuks':'嘟嘟车','Trucks':'卡车','Bicycles':'自行车','Vehicle Parts & Accessories':'汽车配件',
  'Houses for Sale':'房屋出售','Houses for Rent':'房屋出租','Condos for Sale':'公寓出售','Apartments for Rent':'公寓出租','Land for Sale':'土地出售','Land for Rent':'土地出租','Commercial Property for Sale':'商业地产出售','Commercial Property for Rent':'商业地产出租','Rooms for Rent':'房间出租','Property Wanted':'求购房产','Agent Services':'中介服务','Other Properties':'其他房产',
  'Men’s Clothing':'男装','Women’s Clothing':'女装','Kids’ Clothing':'童装','Shoes':'鞋类','Bags':'包袋','Watches & Jewelry':'手表与珠宝',
  'Bedroom':'卧室','Living Room':'客厅','Kitchen':'厨房','Office':'办公室','Home Decor':'家居装饰'
};
function registerTaxonomyTranslations(label_km, label_en) {
  const km = String(label_km || '').trim(), en = String(label_en || '').trim();
  if (!km || !en || km === en || MARKETPLACE_DYNAMIC_MESSAGES[km]) return;
  MARKETPLACE_DYNAMIC_MESSAGES[km] = { en, 'zh-CN': MARKETPLACE_ZH_BY_EN[en] || en };
}

// Strings built with numbers or names: translate the template, keep the values.
const MARKETPLACE_MESSAGE_PATTERNS = [
  [/^1–(\d+) ក្នុង (\d+) លទ្ធផល$/, (m, l) => l === 'en' ? `1–${m[1]} of ${m[2]} results` : `${m[2]} 个结果，显示 1–${m[1]}`],
  [/^(\d+) លទ្ធផល$/, (m, l) => l === 'en' ? `${m[1]} results` : `${m[1]} 个结果`],
  [/^(មើលម៉ាកទាំងអស់|មើលទាំងអស់) \((\d+)\)$/, (m, l) => (l === 'en' ? (m[1].includes('ម៉ាក') ? 'All brands' : 'View all') : (m[1].includes('ម៉ាក') ? '查看所有品牌' : '查看全部')) + ` (${m[2]})`],
  [/^(\d+)ម៉ោង$/, (m, l) => l === 'en' ? `${m[1]}h` : `${m[1]}小时`],
  [/^(\d+)ថ្ងៃ$/, (m, l) => l === 'en' ? `${m[1]}d` : `${m[1]}天`],
  [/^(\d+)ខែ$/, (m, l) => l === 'en' ? `${m[1]}mo` : `${m[1]}个月`],
  [/^(\d+)ឆ្នាំ$/, (m, l) => l === 'en' ? `${m[1]}y` : `${m[1]}年`],
  [/^(\d+) ទំព័រ$/, (m, l) => l === 'en' ? `${m[1]} pages` : `${m[1]} 页`],
  [/^បានទុក (\d+)$/, (m, l) => l === 'en' ? `Saved ${m[1]}` : `已收藏 ${m[1]}`],
  [/^បានអាន (\d+)%$/, (m, l) => l === 'en' ? `${m[1]}% read` : `已读 ${m[1]}%`],
  [/^ទំព័រ (\d+)\/(\d+)$/, (m, l) => l === 'en' ? `Page ${m[1]}/${m[2]}` : `第 ${m[1]}/${m[2]} 页`],
  [/^✓ (\d+) ទំព័រ$/, (m, l) => l === 'en' ? `✓ ${m[1]} pages` : `✓ ${m[1]} 页`],
  [/^កំពុងផុស (.+) · ទំព័រ (\d+)\/(\d+)$/, (m, l) => { const n = (l === 'en' ? { 'ខ្មែរ': 'Khmer' } : { 'ខ្មែរ': '高棉语', English: '英语' })[m[1]] || m[1]; return l === 'en' ? `Posting ${n} · page ${m[2]}/${m[3]}` : `正在发布${n} · 第 ${m[2]}/${m[3]} 页`; }],
  [/^កំពុងផុស (.+) · (\d+)%$/, (m, l) => { const n = (l === 'en' ? { 'ខ្មែរ': 'Khmer' } : { 'ខ្មែរ': '高棉语', English: '英语' })[m[1]] || m[1]; return l === 'en' ? `Posting ${n} · ${m[2]}%` : `正在发布${n} · ${m[2]}%`; }],
  [/^កំពុងផុស (.+)…$/, (m, l) => { const n = (l === 'en' ? { 'ខ្មែរ': 'Khmer' } : { 'ខ្មែរ': '高棉语', English: '英语' })[m[1]] || m[1]; return l === 'en' ? `Posting ${n}…` : `正在发布${n}…`; }],
  [/^([\d,]+) មុខទំនិញ$/, (m, l) => l === 'en' ? m[1] + ' items' : m[1] + ' 件商品'],
  [/^(\d+) ការងារ$/, (m, l) => l === 'en' ? m[1] + ' jobs' : m[1] + ' 个工作'],
  [/^(\d+) ការផុស$/, (m, l) => l === 'en' ? m[1] + ' posts' : m[1] + ' 个帖子'],
  [/^([^()]+) \((\d+)\)$/, (m, l) => { const label = marketplaceUiTextForLocale(m[1], l); return (label && label !== m[1] ? label : m[1]) + ' (' + m[2] + ')'; }],
  [/^ការព្រមាន (\d+)\/(\d+)$/, (m, l) => l === 'en' ? 'Warning ' + m[1] + '/' + m[2] : '警告 ' + m[1] + '/' + m[2]],
  [/^(\d+) ផុស$/, (m, l) => l === 'en' ? m[1] + ' posts' : m[1] + ' 个帖子'],
  [/^(\d+) រាយការណ៍$/, (m, l) => l === 'en' ? m[1] + ' reports' : m[1] + ' 次举报'],
  [/^រកឃើញការផុស (\d+)$/, (m, l) => l === 'en' ? 'Found ' + m[1] + ' post(s)' : '找到 ' + m[1] + ' 个帖子'],
  [/^រកឃើញហាង (\d+)$/, (m, l) => l === 'en' ? 'Found ' + m[1] + ' shops' : '找到 ' + m[1] + ' 家店铺'],
  [/^លុបការផុស (\d+)$/, (m, l) => l === 'en' ? 'Delete ' + m[1] + ' posts' : '删除 ' + m[1] + ' 个帖子'],
  [/^(\d+) ការផុស$/, (m, l) => l === 'en' ? m[1] + ' posts' : m[1] + ' 个帖子'],
  [/^ហាង (.+)$/, (m, l) => (l === 'en' ? 'Shop ' : '店铺 ') + m[1]],
  [/^គណនី (.+)$/, (m, l) => (l === 'en' ? 'Account ' : '账户 ') + m[1]],
  [/^មូលហេតុ៖ (.+)$/, (m, l) => (l === 'en' ? 'Reason: ' : '原因：') + m[1]],
  [/^បានចម្លងកូដ (.+)$/, (m, l) => (l === 'en' ? 'Copied ' : '已复制 ') + m[1]],
  [/^ចម្លងកូដផុស (.+)$/, (m, l) => (l === 'en' ? 'Copy post code ' : '复制帖子编号 ') + m[1]],
  [/^បានលុប និងជូនដំណឹង · ការព្រមាន (\d+)\/(\d+)$/, (m, l) => l === 'en' ? 'Deleted and notified · warning ' + m[1] + '/' + m[2] : '已删除并通知 · 警告 ' + m[1] + '/' + m[2]],
  [/^បានលុប · ហាង\/គណនីត្រូវបានបិទ \(លើកទី (\d+)\)$/, (m, l) => l === 'en' ? 'Deleted · shop/account closed (' + m[1] + ' strikes)' : '已删除 · 店铺/账户已关闭（第 ' + m[1] + ' 次）'],
  [/^⚠️ ការព្រមាន (\d+)\/(\d+) · បើបំពានដល់ (\d+) ដង ហាងនឹងត្រូវបិទ$/, (m, l) => l === 'en' ? '⚠️ Warning ' + m[1] + '/' + m[2] + ' · at ' + m[3] + ' violations your shop will be closed' : '⚠️ 警告 ' + m[1] + '/' + m[2] + ' · 违规 ' + m[3] + ' 次店铺将被关闭'],
  [/^⛔ បំពានច្បាប់ (\d+) ដង · សូមទាក់ទងអ្នកលក់$/, (m, l) => l === 'en' ? '⛔ ' + m[1] + ' violations · please contact admin' : '⛔ 违规 ' + m[1] + ' 次 · 请联系管理员'],
  [/^នេះជាការព្រមានលើកទី (\d+)\/(\d+) · លើកទី (\d+) ហាងនឹងត្រូវបិទ$/, (m, l) => l === 'en' ? 'This is warning ' + m[1] + '/' + m[2] + ' · at ' + m[3] + ' the shop will be closed' : '这是第 ' + m[1] + '/' + m[2] + ' 次警告 · 第 ' + m[3] + ' 次店铺将被关闭'],
  [/^លើកទី (\d+) — ហាង\/គណនីនឹងត្រូវបិទដោយស្វ័យប្រវត្តិ$/, (m, l) => l === 'en' ? 'Strike ' + m[1] + ' — the shop/account will be closed automatically' : '第 ' + m[1] + ' 次 — 店铺/账户将被自动关闭'],
  [/^([\d,]+) កំពុងលក់ · ([\d,]+) អ្នកមើល · ([\d,]+) អ្នកតាមដាន$/, (m, l) => l === 'en' ? m[1] + ' on sale · ' + m[2] + ' views · ' + m[3] + ' followers' : m[1] + ' 在售 · ' + m[2] + ' 浏览 · ' + m[3] + ' 关注者'],
  [/^@(\S+) · ([\d,]+) កំពុងលក់ · ([\d,]+) អ្នកមើល · ([\d,]+) អ្នកតាមដាន$/, (m, l) => '@' + m[1] + ' · ' + (l === 'en' ? m[2] + ' on sale · ' + m[3] + ' views · ' + m[4] + ' followers' : m[2] + ' 在售 · ' + m[3] + ' 浏览 · ' + m[4] + ' 关注者')],
  [/^ទទួលបាន (.+)$/, (m, l) => (l === 'en' ? 'Received ' : '收货于 ') + m[1]],
  [/^បានបញ្ចប់ (.+)$/, (m, l) => (l === 'en' ? 'Completed ' : '完成于 ') + m[1]],
  [/^(\d+) ហាង$/, (m, l) => l === 'en' ? m[1] + ' shops' : m[1] + ' 家店铺'],
  [/^(\d+) ថ្មី$/, (m, l) => l === 'en' ? m[1] + ' new' : m[1] + ' 新品'],
  [/^បានដាក់ចូលកន្ត្រក · (\d+) មុខអស់ស្តុក$/, (m, l) => l === 'en' ? 'Added to cart · ' + m[1] + ' out of stock' : '已加入购物车 · ' + m[1] + ' 件缺货'],
  [/^ភ្ជាប់តាំងពី (.+)$/, (m, l) => (l === 'en' ? 'Linked since ' : '关联于 ') + m[1]],
  [/^\+(\d+) មុខទៀត$/, (m, l) => l === 'en' ? '+' + m[1] + ' more' : '另 ' + m[1] + ' 件'],
  [/^ថ្ងៃនេះ (\d\d:\d\d)$/, (m, l) => (l === 'en' ? 'Today ' : '今天 ') + m[1]],
  [/^ម្សិលមិញ (\d\d:\d\d)$/, (m, l) => (l === 'en' ? 'Yesterday ' : '昨天 ') + m[1]],
  [/^ថែម៖ (.+)$/, (m, l) => (l === 'en' ? 'Gift: ' : '赠品：') + m[1]],
  [/^ទាំងអស់ \((\d+)\)$/, (m, l) => (l === 'en' ? 'All (' : '全部 (') + m[1] + ')'],
  [/^Renew (\d+) មុខ$/, (m, l) => l === 'en' ? 'Renew ' + m[1] + ' items' : '续期 ' + m[1] + ' 件'],
  [/^បទពិសោធន៍ (.+)$/, (m, l) => (l === 'en' ? 'Experience ' : '经验 ') + m[1].replace(' ឆ្នាំ', l === 'en' ? ' yrs' : ' 年')],
  [/^(\d+) ការណែនាំ$/, (m, l) => m[1] + (l === 'en' ? ' tips' : ' 条提示')],
  [/^([\d,០-៩]+) ផលិតផល$/, (m, l) => m[1] + (l === 'en' ? ' products' : ' 件商品')],
  [/^មើលទាំង ([\d,០-៩]+) ផលិតផល$/, (m, l) => l === 'en' ? 'View all ' + m[1] + ' products' : '查看全部 ' + m[1] + ' 件商品'],
  [/^([\d,០-៩]+) ប្រកាសសកម្ម$/, (m, l) => m[1] + (l === 'en' ? ' active posts' : ' 个在售帖子')],
  [/^សូមជ្រើសរើស (.+)$/, (m, l) => (l === 'en' ? 'Please choose ' : '请选择') + marketplaceUiTextForLocale(m[1], l)],
  // Spec labels on the product page end in " :" (e.g. "ថ្ម :"); translate the label, keep the colon.
  [/^([^:：]+?) :$/, (m, l) => { const label = marketplaceUiTextForLocale(m[1], l); return (label === m[1] && /[\u1780-\u17FF]/.test(m[1])) ? m[0] : label + (l === 'en' ? ':' : '：'); }],
  [/^៣ បន្ទាត់ · (.+) · កំណត់តាមទំហំកាត$/, (m, l) => {
    const lines = m[1].replace(/បន្ទាត់ (\d+): (\d+)/g, (_, n, c) => l === 'en' ? `Line ${n}: ${c}` : `第 ${n} 行：${c}`);
    return l === 'en' ? `3 lines · ${lines} · fits the card` : `3 行 · ${lines} · 按卡片尺寸限制`;
  }],
  [/^(\d[\d,]*) ទំនិញ$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'item' : 'items'}` : `${m[1]} 件商品`],
  [/^(\d[\d,]*) ការងារ$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'job' : 'jobs'}` : `${m[1]} 个职位`],
  [/^ត្រូវការ (\d+) នាក់$/, (m, l) => l === 'en' ? `Hiring ${m[1]}` : `招聘 ${m[1]} 人`],
  [/^\$([\d,.]+) \/ (ម៉ោង|ថ្ងៃ|ខែ|ឆ្នាំ)$/, (m, l) => '$' + m[1] + ' / ' + (l === 'en' ? ({ម៉ោង:'hour',ថ្ងៃ:'day',ខែ:'month',ឆ្នាំ:'year'})[m[2]] : ({ម៉ោង:'小时',ថ្ងៃ:'天',ខែ:'月',ឆ្នាំ:'年'})[m[2]])],
  [/^\$([\d,]+) - \$([\d,]+)( \/ (ម៉ោង|ថ្ងៃ|ខែ))?$/, (m, l) => '$' + m[1] + ' - $' + m[2] + (m[4] ? (l === 'en' ? ' / ' + ({ម៉ោង:'hour',ថ្ងៃ:'day',ខែ:'month'})[m[4]] : ' / ' + ({ម៉ោង:'小时',ថ្ងៃ:'天',ខែ:'月'})[m[4]]) : '')],
  [/^បណ្ណសារ \((\d+)\)$/, (m, l) => l === 'en' ? `Archive (${m[1]})` : `归档 (${m[1]})`],
  [/^នៅសល់ (\d+)$/, (m, l) => l === 'en' ? `${m[1]} left` : `剩余 ${m[1]}`],
  [/^នៅសល់ត្រឹម (\d+) ប៉ុណ្ណោះ។$/, (m, l) => l === 'en' ? `Only ${m[1]} left.` : `仅剩 ${m[1]} 件。`],
  [/^(\d+) ការវាយតម្លៃ$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'review' : 'reviews'}` : `${m[1]} 条评价`],
  [/^(\d+) ក្នុង 5 ផ្កាយ$/, (m, l) => l === 'en' ? `${m[1]} out of 5 stars` : `${m[1]} / 5 星`],
  [/^កំពុងផ្ញើ (\d+)%$/, (m, l) => l === 'en' ? `Sending ${m[1]}%` : `正在发送 ${m[1]}%`],
  [/^កំពុងបង្ហោះរូបភាព (?:(\d+) រូប · )?(\d+)%$/, (m, l) => {
    if (m[1]) return l === 'en'
      ? `Uploading ${m[1]} ${m[1] === '1' ? 'image' : 'images'} · ${m[2]}%`
      : `正在上传 ${m[1]} 张图片 · ${m[2]}%`;
    return l === 'en' ? `Uploading ${m[2]}%` : `正在上传 ${m[2]}%`;
  }],
  [/^រើស (\d+) នាក់$/, (m, l) => l === 'en' ? `Hiring ${m[1]}` : `招聘 ${m[1]} 人`],
  [/^(\d+) នាក់$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'person' : 'people'}` : `${m[1]} 人`],
  [/^(\d+) នាទីមុន$/, (m, l) => l === 'en' ? `${m[1]} min ago` : `${m[1]} 分钟前`],
  [/^បានជ្រើសរើស (\d+)$/, (m, l) => l === 'en' ? `${m[1]} selected` : `已选择 ${m[1]} 项`],
  [/^ស្តុកនៅសល់ (\d+)$/, (m, l) => l === 'en' ? `${m[1]} left in stock` : `库存剩余 ${m[1]}`],
  [/^Renew បាន (\d+)\/(\d+) ផលិតផល(?: · បរាជ័យ (\d+) មុខ)?$/, (m, l) => l === 'en' ? `Renewed ${m[1]} of ${m[2]} products${m[3] ? ` · ${m[3]} failed` : ""}` : `已续期 ${m[1]}/${m[2]} 件商品${m[3] ? ` · ${m[3]} 件失败` : ""}`],
  [/^តើអ្នកចង់ Renew ផលិតផលចំនួន (\d+) មុខ រយៈពេល ៧ ថ្ងៃទៀតមែនទេ\?$/, (m, l) => l === 'en' ? `Renew ${m[1]} products for another 7 days?` : `要将 ${m[1]} 件商品再续期 7 天吗？`],
  [/^Renew (\d+) ផលិតផល$/, (m, l) => l === 'en' ? `Renew ${m[1]} products` : `续期 ${m[1]} 件商品`],
  [/^(\d+) ម៉ោងមុន$/, (m, l) => l === 'en' ? `${m[1]} h ago` : `${m[1]} 小时前`],
  [/^(\d+) (នាទី|ម៉ោង|ថ្ងៃ)$/, (m, l) => l === 'en' ? m[1] + ({ 'នាទី': 'm', 'ម៉ោង': 'h', 'ថ្ងៃ': 'd' })[m[2]] : m[1] + ({ 'នាទី': '分钟', 'ម៉ោង': '小时', 'ថ្ងៃ': '天' })[m[2]]],
  [/^(\d+) មុខ$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'item' : 'items'}` : `${m[1]} 件`],
  [/^មើល (\d+) មុខ$/, (m, l) => l === 'en' ? `Show ${m[1]} ${m[1] === '1' ? 'item' : 'items'}` : `查看 ${m[1]} 件`],
  [/^(\d+) ថ្ងៃមុន$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'day' : 'days'} ago` : `${m[1]} 天前`],
  [/^(\d+) សប្តាហ៍មុន$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'week' : 'weeks'} ago` : `${m[1]} 周前`],
  [/^(\d+) ស្តុក$/, (m, l) => l === 'en' ? `${m[1]} in stock` : `库存 ${m[1]}`],
  [/^(\d+) មុខ$/, (m, l) => l === 'en' ? `${m[1]} items` : `${m[1]} 件`],
  [/^នៅសល់ (\d+) ថ្ងៃ$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'day' : 'days'} left` : `剩余 ${m[1]} 天`],
  [/^ផ្អែកលើ (\d+) នាក់$/, (m, l) => l === 'en' ? `Based on ${m[1]} ${m[1] === '1' ? 'review' : 'reviews'}` : `基于 ${m[1]} 条评价`],
  [/^បង្ហាញ (\d+) ក្នុង (\d+) ផលិតផល$/, (m, l) => l === 'en' ? `Showing ${m[1]} of ${m[2]} products` : `显示 ${m[1]} / ${m[2]} 件商品`],
  [/^↻ បន្តសុពលភាព · ([០-៩\d]+) ថ្ងៃ$/, (m, l) => { const n = m[1].replace(/[០-៩]/g, d => '០១២៣៤៥៦៧៨៩'.indexOf(d)); return l === 'en' ? `↻ Renew · ${n} days` : `↻ 续期 · ${n} 天`; }],
  [/^(\d[\d,]*) (ផលិតផល|ប្រកាស)$/, (m, l) => l === 'en' ? `${m[1]} ${m[2] === 'ប្រកាស' ? 'listings' : (m[1] === '1' ? 'product' : 'products')}` : `${m[1]} ${m[2] === 'ប្រកាស' ? '条信息' : '件商品'}`],
  [/^(.+) · (\d[\d,]*) (ផលិតផល|ប្រកាស)$/, (m, l) => marketplaceUiTextForLocale(m[1], l) + ' · ' + marketplaceUiTextForLocale(m[2] + ' ' + m[3], l)],
  [/^\+ (\d+) ទៀត$/, (m, l) => l === 'en' ? `+ ${m[1]} more` : `+ 还有 ${m[1]} 个`],
  [/^ជ្រើសរើស (.+)$/, (m, l) => (l === 'en' ? 'Choose ' : '选择 ') + marketplaceUiTextForLocale(m[1], l)],
  [/^ការបញ្ជាទិញ #(.+)$/, (m, l) => (l === 'en' ? 'Order #' : '订单 #') + m[1]],
  [/^មើល (.+)$/, (m, l) => (l === 'en' ? 'View ' : '查看 ') + m[1]],
  [/^\+ (.+)$/, (m, l) => '+ ' + marketplaceUiTextForLocale(m[1], l)],
  [/^#(.+)$/, (m, l) => '#' + marketplaceUiTextForLocale(m[1], l)],
];

function marketplaceUiText(value) {
  const source = String(value ?? '');
  const locale = window.SiteI18n?.locale || 'km';
  return marketplaceUiTextForLocale(source, locale);
}

/* --------------------------------------------------------------------------
   2. Application State
   -------------------------------------------------------------------------- */
const CATEGORY_PAGE_SIZE = 20;
// Products appear 20 at a time; scrolling near the end shows the next 20.
const PRODUCT_PAGE_SIZE = 30;  // fills whole rows of 5 or 6 (owner 2026-12-21)
const state = {
  activeLocation: '',
  activeLocationDistrict: '',
  categoryVisibleCount: 20,
  restoreCategoryVisibleCount: false,
  supabase: null,
  session: null,
  sessionRefreshPromise: null,
  authRevision: 0,
  me: null,
  routeAccessReady: false,
  routeSyncGuardKey: '',
  routeSyncGuardTimer: null,
  routeSyncNavigationId: 0,
  scrollSaveTimer: null,

  // Marketplace
  products: [],
  productsRequestId: 0,
  productsAbortController: null,
  savedIds: new Set(),
  savedListingKeys: new Set(),
  savedListings: [],
  favoritePending: new Set(),
  activeCategory: 'computer_accessories',
  activeListingType: 'product',
  activeCondition: 'all',
  categoryStatus: 'all',
  activePriceType: 'all',
  marketplaceSort: 'newest',
  searchTerm: '',
  currentProduct: null,
  currentVendor: null,
  detailRequestId: 0,
  detailHydratedKey: null,
  currentVariantId: null,
  activeSpecFilters: {},
  activeSubcategory: 'all',
  activeDetailType: 'all',
  specPriceMin: '',
  specPriceMax: '',
  currentMarketplaceListing: null,
  productGalleryIndex: 0,
  productGalleryVideoActive: false,
  productLightboxOpen: false,
  productLightboxZoom: 1,
  productLightboxPanX: 0,
  productLightboxPanY: 0,

  // Storefront
  currentStoreId: null,
  currentStoreData: null,
  currentStoreProducts: [],
  currentStoreCategoryData: [],
  currentStoreCategory: 'all',
  currentStoreSubcategory: 'all',
  currentStoreSearch: '',
  currentStorePage: 1,
  currentStoreLimit: 50,
  currentStoreTotal: 0,
  currentStoreLoading: false,
  currentStoreSkeletonVisible: false,
  currentStoreLoadError: false,
  currentStoreMoreLoading: false,
  currentStoreMoreError: false,

  // Profile & Auth
  profileTab: 'overview',
  authMode: 'login',
  pendingPhone: null,
  telegramBotUsername: '',
  telegramLoginWidgetMounted: false,
  telegramProfileWidgetMounted: false,
  telegramAuthPending: false,
  myOrders: [],
  myPosts: [],

  // Seller
  sellerProductCache: [],
  sellerActiveFilter: 'all',
  sellerSelectedProductIds: [],
  sellerInventoryView: 'overview',
  sellerActiveTab: 'shop',
  currentOfferProduct: null,
  selectedProductImages: [],
  sellerDocPreviewUrl: null,

  // Branding & Maintenance
  maintenanceMode: false,
  maintenanceMessage: DEFAULT_MAINTENANCE_MSG,
  faviconUrl: '',
  siteBranding: {
    siteTitle: 'Houtly',
    siteSubtitle: 'ផ្សារទិញលក់កម្ពុជា',
    heroBadge: 'ផ្សារអនឡាញសម្រាប់អ្នកទាំងអស់គ្នា',
    heroTitle: 'ទិញលក់ងាយៗ នៅជិតអ្នក',
    heroSubtitle: 'ស្វែងរកទំនិញដែលអ្នកស្រឡាញ់ ឬដាក់លក់របស់ដែលអ្នកមិនប្រើ។ ភ្ជាប់អ្នកទិញ និងអ្នកលក់នៅទូទាំងប្រទេសកម្ពុជា។',
    siteLogoUrl: '',
    faviconUrl: '',
    heroImages: []
  },
  brandingLogoPreviewUrl: null,
  brandingFaviconPreviewUrl: null,
  brandingHeroPreviewUrls: [],
  siteBrandingRefreshTimer: null,

  // Presence & Realtime
  sitePresenceStarted: false,
  homeVendorMediaTimer: null,
  sitePresenceTimer: null,
  sitePresenceVisitorId: '',
  vendorPresenceIds: new Set(),
  vendorPresenceAnnouncedId: null,
  vendorPresencePollTimer: null,
  vendorPresenceHeartbeatTimer: null,
  vendorPresenceStarted: false,
  vendorPresenceTabId: (() => {
    try { return crypto.randomUUID(); }
    catch { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); }
  })(),
  productRealtimeChannel: null,
  productRealtimeRefreshTimer: null,
  productRealtimeFallbackTimer: null,
  productRealtimePendingRefresh: false,

  // Unified Chat
  chatChannel: null,
  chatPollTimer: null,
  chatInboxPollTimer: null,
  sellerInboxPollTimer: null,
  chatConversationId: null,
  chatMode: 'buyer',
  chatInbox: [],
  chatMuted: false,
  chatLastMessageId: null,
  chatInboxUnreadSnapshot: {},
  chatInboxInitialized: false,
  chatInboxUserId: null,
  chatLoadedMessages: [],
  chatPendingMedia: [],
  chatThreadCache: {},
  chatOutbox: [],
  chatLoadSeq: 0,
  chatAppliedSeq: 0,
  chatSearch: '',
  chatDraftProduct: null,
  chatConversation: null
};

// Every sign-in path sets state.session, so the account and admin screens return to the page here, before anything uses them.
{
  let session = state.session;
  Object.defineProperty(state, 'session', { enumerable: true, configurable: true, get: () => session, set(value) { session = value; if (value) window.HoutlyPrivate.attach(); } });
}

/* --------------------------------------------------------------------------
   3. DOM & Formatting Utilities
   -------------------------------------------------------------------------- */
const $ = (id) => window.HoutlyPrivate.byId(id);  // also finds the account and admin screens while they are out of the page

const ic = (name, size = 17, extra = '') =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${extra}">${ICON_PATHS[name] || ICON_PATHS.spark}</svg>`;

// Category/sub-category emoji are kept in the data for readability but rendered
// as monochrome line icons (same style as the notification bell).
const EMOJI_LINE_ICONS = {
  '💻':'laptop','🖥️':'monitor','🧩':'cpu','🎒':'backpack','⌨️':'keyboard','🖱️':'mouse','🔌':'charger','🔗':'link',
  '📷':'camera','🎧':'headphones','📱':'phone','📲':'tablet','🎮':'gamepad','🌐':'globe','🖨️':'printer','💿':'disc',
  '🚗':'car','🏍️':'motorbike','🛺':'tuktuk','🚚':'truck','🚲':'bike','⚙️':'settings',
  '🏠':'home','🏘️':'home','🏢':'building','🏬':'store','🏡':'home','🌳':'land','🚪':'door','🔎':'searchHome','🤝':'handshake',
  '👔':'shirt','👗':'dress','🧒':'baby','👟':'shoe','👜':'handbag','⌚':'watch',
  '🛏️':'bed','🛋️':'sofa','🍽️':'utensils','🪑':'chair','🖼️':'frame'
};
const lineIcon = (glyph, size = 22) => {
  const name = EMOJI_LINE_ICONS[glyph] || (ICON_PATHS[glyph] ? glyph : 'grid');
  return ic(name, size);
};

const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

const renderTelegramDiagnostics = (payload) => {
  const data = payload && typeof payload === 'object' ? payload : {};
  const readPath = (source, path) => path.split('.').reduce((value, key) => value && typeof value === 'object' ? value[key] : undefined, source);
  const findValue = (paths) => {
    for (const path of paths) {
      const value = readPath(data, path);
      if (value !== undefined && value !== null) return value;
    }
    return undefined;
  };
  const statusInfo = (value) => {
    if (typeof value === 'boolean') return { ok: value, text: value ? 'ភ្ជាប់រួចរាល់' : 'មិនទាន់ភ្ជាប់' };
    if (typeof value === 'string') {
      const normalized = value.toLowerCase();
      const ok = /^(ok|success|connected|active|ready|available|running|healthy|true)$/i.test(value) || /connected|ready|active|success|running|ដំណើរការ|រួចរាល់/.test(normalized);
      const failed = /^(error|failed|disconnected|inactive|false|unavailable)$/i.test(value) || /error|fail|disconnect|inactive|unavailable|មិនដំណើរការ|បរាជ័យ/.test(normalized);
      return { ok: failed ? false : ok ? true : null, text: value };
    }
    if (value && typeof value === 'object') {
      const flag = value.ok ?? value.success ?? value.connected ?? value.available ?? value.active ?? value.running;
      const detail = value.status ?? value.message ?? value.name ?? value.title;
      if (typeof flag === 'boolean') return { ok: flag, text: detail ? String(detail) : flag ? 'ភ្ជាប់រួចរាល់' : 'មិនទាន់ភ្ជាប់' };
      if (typeof detail === 'string') return statusInfo(detail);
    }
    return { ok: null, text: 'មិនមានព័ត៌មាន' };
  };
  const rows = [
    { label: 'Bot Status', value: findValue(['bot.status','botStatus','bot_status','bot_connected','botConnected','bot']) },
    { label: 'Channel', value: findValue(['channel.status','channelStatus','channel_status','channel_accessible','channelAccessible','channel']) },
    { label: 'សិទ្ធិផ្ញើរូបភាព', value: findValue(['photoUpload','photo_upload','canSendPhotos','can_send_photos','permissions.can_send_photos','permissions.photos']) }
  ];
  const availableRows = rows.map((row) => ({ ...row, status: statusInfo(row.value) }));
  const details = findValue(['message','detail','description']);
  return '<div class="admin-telegram-diagnostics-list">' +
    availableRows.map((row) => {
      const status = row.status;
      const icon = status.ok === true ? '✓' : status.ok === false ? '✕' : '•';
      const stateClass = status.ok === true ? 'is-success' : status.ok === false ? 'is-error' : 'is-neutral';
      return '<div class="admin-telegram-diagnostics-row ' + stateClass + '"><span class="admin-telegram-diagnostics-label">' + esc(row.label) + '</span><strong><span class="admin-telegram-diagnostics-icon" aria-hidden="true">' + icon + '</span>' + esc(status.text) + '</strong></div>';
    }).join('') +
    (details ? '<p class="admin-telegram-diagnostics-note">' + esc(details) + '</p>' : '') +
    '</div>';
};

const money = (v) => '$' + Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

const fmtDate = (v) => v ? new Date(v).toLocaleDateString('km-KH', { year: 'numeric', month: 'short', day: 'numeric' }) : '—';

function timeAgoKm(dateStr) {
  if (!dateStr) return 'ថ្មីៗ';
  const timestamp = new Date(dateStr).getTime();
  if (!Number.isFinite(timestamp)) return 'ថ្មីៗ';
  const diff = Math.max(1, Math.floor((Date.now() - timestamp) / 60000));
  if (diff < 60) return `${diff} នាទីមុន`;
  const hrs = Math.floor(diff / 60);
  if (hrs < 24) return `${hrs} ម៉ោងមុន`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} ថ្ងៃមុន`;
  return `${Math.floor(days / 7)} សប្តាហ៍មុន`;
}

// Translate exact UI-owned text and accessible labels after dynamic views render.
// User-entered product, shop, profile, and chat content is intentionally excluded.
// Preserve each UI node's original source so locale changes can move in both directions.
const marketplaceOriginalText = new WeakMap();
const marketplaceOriginalAttributes = new WeakMap();
const marketplaceAppliedText = new WeakMap();
const MARKETPLACE_USER_CONTENT_SELECTOR = '[data-user-content], [contenteditable="true"], .product-title, .product-description, .storefront-title, .profile-display-name, .chat-message, .post-user-content, .user-generated';

function applyMarketplaceDynamicTranslations(root = document) {
  const locale = window.SiteI18n?.locale || 'km';
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (node.parentElement?.closest(MARKETPLACE_USER_CONTENT_SELECTOR)) return;
    // If the app rewrote this node after our last pass, its new text is the source.
    if (!marketplaceOriginalText.has(node) || marketplaceAppliedText.get(node) !== node.nodeValue) marketplaceOriginalText.set(node, node.nodeValue || '');
    const original = marketplaceOriginalText.get(node);
    const trimmed = original.trim();
    if (!trimmed) return;
    const translated = marketplaceUiTextForLocale(trimmed, locale);
    const next = original.replace(trimmed, translated);
    if (node.nodeValue !== next) node.nodeValue = next; // avoid self-triggering characterData loops
    marketplaceAppliedText.set(node, next);
  });

  const attributeSelector = '[placeholder], [title], [aria-label]';
  const elements = [];
  if (root.nodeType === Node.ELEMENT_NODE && root.matches(attributeSelector)) elements.push(root);
  root.querySelectorAll?.(attributeSelector).forEach(el => elements.push(el));
  elements.forEach(el => {
    if (el.closest(MARKETPLACE_USER_CONTENT_SELECTOR)) return;
    let originals = marketplaceOriginalAttributes.get(el);
    if (!originals) {
      originals = Object.create(null);
      marketplaceOriginalAttributes.set(el, originals);
    }
    ['placeholder', 'title', 'aria-label'].forEach(attr => {
      const current = el.getAttribute(attr);
      if (current === null) return;
      // A value we did not write ourselves is a new source string from the app.
      if (!Object.prototype.hasOwnProperty.call(originals, attr) || originals['applied:' + attr] !== current) originals[attr] = current;
      const original = originals[attr];
      const translated = marketplaceUiTextForLocale(original, locale);
      originals['applied:' + attr] = translated;
      if (translated !== current) el.setAttribute(attr, translated);
    });
  });
}

function marketplaceUiTextForLocale(value, locale) {
  const source = String(value ?? '');
  const direct = MARKETPLACE_UI_MESSAGES[source]?.[locale];
  if (typeof direct === 'string' && direct) return direct;
  // The extra/taxonomy/pattern tables translate Khmer source text into en/zh only;
  // Khmer itself still goes through the registered catalog below (English keys -> Khmer).
  if (locale !== 'km') {
    const extra = MARKETPLACE_EXTRA_MESSAGES[source]?.[locale] || MARKETPLACE_DYNAMIC_MESSAGES[source]?.[locale];
    if (typeof extra === 'string' && extra) return extra;
    for (const [pattern, render] of MARKETPLACE_MESSAGE_PATTERNS) {
      const match = source.match(pattern);
      if (match) return render(match, locale);
    }
  }
  try {
    const registered = window.SiteI18n?.t(source, undefined, locale);
    if (typeof registered === 'string' && registered) return registered;
  } catch (_) {}
  const prefixSources = locale === 'km' ? [MARKETPLACE_UI_MESSAGES] : [MARKETPLACE_UI_MESSAGES, MARKETPLACE_EXTRA_MESSAGES];
  for (const dict of prefixSources) {
    const prefix = Object.keys(dict).find(key => key.endsWith('៖ ') && source.startsWith(key));
    if (prefix) return (dict[prefix][locale] || prefix) + marketplaceUiTextForLocale(source.slice(prefix.length), locale);
  }
  return source;
}

function installMarketplaceDynamicTranslations() {
  const run = () => {
    applyMarketplaceDynamicTranslations(document.body);
    if (window.__houtlyLocaleObserver) window.__houtlyLocaleObserver.disconnect();
    window.__houtlyLocaleObserver = new MutationObserver(records => {
      records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) applyMarketplaceDynamicTranslations(node);
          else if (node.nodeType === Node.TEXT_NODE && !node.parentElement?.closest('[data-user-content], [contenteditable="true"], .product-title, .product-description, .storefront-title, .profile-display-name, .chat-message, .post-user-content, .user-generated')) {
            if (!marketplaceOriginalText.has(node)) marketplaceOriginalText.set(node, node.nodeValue || '');
            const original = marketplaceOriginalText.get(node);
            const trimmed = original.trim();
            const locale = window.SiteI18n?.locale || 'km';
            const translated = marketplaceUiTextForLocale(trimmed, locale);
            if (trimmed) { const next = original.replace(trimmed, translated); if (node.nodeValue !== next) node.nodeValue = next; marketplaceAppliedText.set(node, next); }
          }
        });
      });
    });
    window.__houtlyLocaleObserver.observe(document.body, { childList: true, subtree: true });
    // aria-label/title/placeholder set after render (e.g. Save toggles) and text
    // rewritten in place must be translated too.
    if (window.__houtlyLocaleAttrObserver) window.__houtlyLocaleAttrObserver.disconnect();
    window.__houtlyLocaleAttrObserver = new MutationObserver(records => {
      const seen = new Set();
      records.forEach(record => {
        const el = record.type === 'characterData' ? record.target.parentElement : record.target;
        if (el && !seen.has(el)) { seen.add(el); applyMarketplaceDynamicTranslations(el); }
      });
    });
    window.__houtlyLocaleAttrObserver.observe(document.body, { subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder'] });
  };
  if (document.body) run();
  else document.addEventListener('DOMContentLoaded', run, { once: true });
}
window.addEventListener('houtly:locale-change', () => {
  applyMarketplaceDynamicTranslations(document.body);
  const languageSelect = $('siteLanguageSelect');
  if (languageSelect && window.SiteI18n) languageSelect.value = window.SiteI18n.locale;
});
installMarketplaceDynamicTranslations();
// Names the Admin typed are translated while drawing (shopNameText), so what shows them is drawn again.
window.addEventListener('houtly:locale-change', () => queueMicrotask(() => {
  const view = document.querySelector('.view.active')?.id;
  if (view === 'view-category') {
    const crumb = $('categoryPageBreadcrumbSub'), name = window.HoutlySignboard?.nameOfCategory?.(state.activeSubcategory);
    if (crumb && name) crumb.textContent = name;
    renderProducts();
  } else if (view === 'view-product' && state.currentProduct?.title) { const y = window.scrollY; renderProductDetail(); window.scrollTo({ top: y, behavior: 'instant' }); }
  syncSeoHead();
}));

// One message at a time: a new one takes the place of the last instead of stacking (owner 2026-12-22).
// Phones: a small pill just above the bottom bar, so it never covers the photo. Errors stay longer and can be closed.
let toastTimer = 0;
function toast(message, type = 'success') {
  const area = $('toastArea');
  if (!area) return;
  const top = document.querySelector('.hs-acc-sheet[open]') || document.body;  // stay visible above the account drawer
  if (!top.contains(area) || (top === document.body && area.parentElement !== top)) top.append(area);
  const kind = type === 'error' ? 'error' : type === 'warning' ? 'warning' : 'success';
  const icon = kind === 'error' ? 'x' : kind === 'warning' ? 'alert' : 'check';
  const shown = area.querySelector('.toast:not(.is-leaving)');
  const el = shown || document.createElement('div');
  el.className = 'toast toast--' + kind + (shown ? ' is-again' : '');
  el.innerHTML = `<span class="toast-icon" aria-hidden="true">${ic(icon, 14)}</span><span class="toast-text">${esc(marketplaceUiText(message))}</span>${kind === 'error' ? `<button type="button" class="toast-close" aria-label="${esc(marketplaceUiText('បិទ'))}">${ic('x', 14)}</button>` : ''}`;
  const leave = () => { clearTimeout(toastTimer); el.classList.add('is-leaving'); setTimeout(() => { if (el.classList.contains('is-leaving')) el.remove(); }, 240); };
  el.querySelector('.toast-close')?.addEventListener('click', leave);
  if (!shown) area.replaceChildren(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(leave, kind === 'error' ? 4800 : 2000);
}

// Home photos: hidden (frame shimmers) until loaded, then fade in. Images already in the cache are shown at once.
function markImageWaiting(img) {
  if (!(img instanceof HTMLImageElement) || img.classList.contains('img-ready') || !img.closest?.('#view-home')) return;
  if (img.complete && img.naturalWidth) { img.classList.add('img-ready', 'img-shown'); return; }  // cached: no fade
  img.classList.add('img-wait');
}
function markImageDone(event) {
  const img = event.target;
  if (!(img instanceof HTMLImageElement)) return;
  const frame = img.parentElement?.classList.contains('home-category-image') ? img.parentElement : null;
  if (event.type === 'error' && frame) { frame.classList.add('is-broken'); img.remove(); return; }
  if (!img.classList.contains('img-wait')) return;
  img.classList.remove('img-wait'); img.classList.add('img-ready');
}
// A CSS animation plays again every time a hidden page is shown again (display:none → block),
// so once a photo has faded in, mark it shown: coming back to Home must not fade every photo again.
document.addEventListener('animationend', event => {
  if (event.animationName === 'imgFadeIn') event.target.classList?.add('img-shown');
  if (event.animationName === 'homeSkIn') $('view-home')?.classList.add('home-revealed');
  if (event.target.classList?.contains('cd') || event.target.classList?.contains('product-card')) event.target.classList.add('cd-shown');  // product cards: enter once (cardIn / productCardEnter), not on every return
}, true);
document.addEventListener('load', markImageDone, true);
document.addEventListener('error', markImageDone, true);  // a broken photo must not shimmer forever
new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'attributes') { if (record.target.classList?.contains('img-ready')) { record.target.classList.remove('img-ready', 'img-shown'); } markImageWaiting(record.target); continue; }
    record.addedNodes.forEach(node => {
      if (node.nodeType !== 1) return;
      if (node.tagName === 'IMG') markImageWaiting(node); else node.querySelectorAll?.('img').forEach(markImageWaiting);
    });
  }
}).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
document.querySelectorAll('#view-home img').forEach(markImageWaiting);

// Phone Back button closes a full-screen viewer (photo viewer, PDF, dialog) instead of leaving the page.
// Each open overlay pushes one history entry; Back pops it and closes the top overlay.
const overlayBackStack = [];
let overlayBackSkip = 0;
function overlayBackGuard(close) {
  const entry = { close, active: true };
  overlayBackStack.push(entry);
  try { history.pushState({ ...(history.state || {}), overlayGuard: true }, '', location.href); } catch {}
  // Call when the overlay is closed by its own button / Escape: drop our history entry quietly.
  return () => {
    if (!entry.active) return;
    entry.active = false;
    const i = overlayBackStack.indexOf(entry); if (i >= 0) overlayBackStack.splice(i, 1);
    if (history.state?.overlayGuard) { overlayBackSkip += 1; history.back(); }
  };
}
window.addEventListener('popstate', event => {
  if (overlayBackSkip > 0) { overlayBackSkip -= 1; event.stopImmediatePropagation(); return; }
  const entry = overlayBackStack.pop();
  if (!entry) return;
  event.stopImmediatePropagation();
  entry.active = false;
  entry.close();
});

function syncBodyScrollLock() {
  const shouldLock = Boolean(document.querySelector(
    '.modal.open, #view-category.active.filter-drawer-open, dialog[open]:not(#homeShortsPopup), .product-lightbox.open, .seller-chat-image-preview, .chat-photo-sheet, .loc-sheet, .pv-viewer'
  ));
  document.body.classList.toggle('overflow-hidden', shouldLock);
}

// Optional groups in posting forms open by themselves when they already hold a value (draft, edit).
function openFilledPostMore(root) {
  root?.querySelectorAll?.('.post-more').forEach(group => {
    if ([...group.querySelectorAll('input:not([type="hidden"]),textarea')].some(input => String(input.value || '').trim())) group.open = true;
  });
}
// Phone Back closes the cart or the checkout instead of leaving the page. They share one history step,
// so going from the cart to the checkout does not add or drop one in between.
const BACK_CLOSED_SHEETS = ['cartDrawer', 'checkoutModal'];
let sheetBackRelease = null;
function releaseSheetBack() {
  queueMicrotask(() => {
    if (!sheetBackRelease || BACK_CLOSED_SHEETS.some(id => $(id)?.classList.contains('open'))) return;
    const release = sheetBackRelease; sheetBackRelease = null; release();
  });
}
function openModal(id) {
  closeDropdowns();
  const modal = $(id);
  if (!modal) return;
  if (!modal.isConnected) window.HoutlyPrivate.attach();
  // The cart and checkout show what was added themselves; a passing «added» message would cover their totals.
  if (id === 'cartDrawer' || id === 'checkoutModal') $('toastArea')?.querySelector('.toast--success')?.remove();
  openFilledPostMore(modal);
  setTimeout(() => openFilledPostMore(modal), 0);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  syncBodyScrollLock();
  if (BACK_CLOSED_SHEETS.includes(id) && !sheetBackRelease) sheetBackRelease = overlayBackGuard(() => { sheetBackRelease = null; BACK_CLOSED_SHEETS.forEach(closeModal); });
}

function closeModal(id) {
  const el = $(id);
  if (!el) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  syncBodyScrollLock();
  if (BACK_CLOSED_SHEETS.includes(id)) releaseSheetBack();
}

function appDialog({ mode = 'confirm', title = 'បញ្ជាក់សកម្មភាព', message = '', placeholder = 'សរសេរមូលហេតុនៅទីនេះ...', confirmLabel, confirmIcon = '', danger = false } = {}) {
  title = marketplaceUiText(title);
  message = marketplaceUiText(message);
  placeholder = marketplaceUiText(placeholder);
  confirmLabel = confirmLabel ? marketplaceUiText(confirmLabel) : confirmLabel;
  return new Promise(resolve => {
    const id = 'appDialogModal';
    const previous = $(id);
    if (previous) previous.remove();
    const wrap = document.createElement('div');
    wrap.id = id;
    wrap.className = 'modal app-dialog-modal';
    wrap.setAttribute('aria-hidden', 'true');
    const isPrompt = mode === 'prompt';
    const field = isPrompt
      ? `<label class="app-dialog-field"><span>${esc(marketplaceUiText('មូលហេតុ'))}</span><textarea id="appDialogInput" class="field" rows="4" maxlength="1200" placeholder="${esc(placeholder)}"></textarea></label>`
      : '';
    wrap.innerHTML = `<section class="modal-box app-dialog-box" role="dialog" aria-modal="true" aria-labelledby="appDialogTitle" aria-describedby="appDialogMessage">
      <div class="app-dialog-heading"><span class="app-dialog-icon">${ic(isPrompt ? 'flag' : 'alert', 19)}</span><div><h2 id="appDialogTitle">${esc(title)}</h2><p id="appDialogMessage">${esc(message)}</p></div></div>
      <form id="appDialogForm" class="app-dialog-form" novalidate>${field}
        <div class="app-dialog-actions">
          <button type="button" class="app-dialog-cancel" id="appDialogCancel">${esc(marketplaceUiText('បោះបង់'))}</button>
          <button type="submit" class="app-dialog-submit ${danger ? 'is-danger' : ''}${confirmIcon ? ' has-icon' : ''}">${confirmIcon ? ic(confirmIcon, 18) : ''}${esc(confirmLabel || marketplaceUiText(isPrompt ? 'ផ្ញើរបាយការណ៍' : 'យល់ព្រម'))}</button>
        </div>
      </form>
    </section>`;
    // The account drawer is in the browser's top layer: a question asked from it must be inside it.
    (document.querySelector('.hs-acc-sheet[open]') || document.body).appendChild(wrap);
    let settled = false;
    const finish = value => {
      if (settled) return;
      settled = true;
      closeModal(id);
      wrap.remove();
      document.removeEventListener('keydown', onKeyDown);
      resolve(value);
    };
    const onKeyDown = event => {
      if (event.key === 'Escape') finish(isPrompt ? null : false);
    };
    $('appDialogCancel').addEventListener('click', () => finish(isPrompt ? null : false));
    $('appDialogForm').addEventListener('submit', event => {
      event.preventDefault();
      const value = isPrompt ? $('appDialogInput').value.trim() : true;
      if (isPrompt && value.length < 3) { $('appDialogInput').setAttribute('aria-invalid','true'); $('appDialogInput').focus(); return; }
      finish(value);
    });
    wrap.addEventListener('click', event => {
      if (event.target === wrap) finish(isPrompt ? null : false);
    });
    document.addEventListener('keydown', onKeyDown);
    openModal(id);
    if (isPrompt) $('appDialogInput')?.focus();
  });
}

function closeDropdowns() {
  document.querySelectorAll('.dropdown').forEach((x) => x.classList.remove('open'));
}

function toggleDrop(id) {
  const el = $(id);
  if (!el) return;
  const open = el.classList.contains('open');
  closeDropdowns();
  if (!open) el.classList.add('open');
}

/* --------------------------------------------------------------------------
   4. API & Authentication Helpers
   -------------------------------------------------------------------------- */
// ---- Action feedback («ប្រតិកម្ម»): every save/upload/delete shows a spinner on the button the person
// pressed, then ✓ (or a shake on error). Works for every api() call that changes something.
const uxAction = { el: null, at: 0 };
document.addEventListener('pointerdown', event => { const el = event.target.closest?.('button, a[href], [role="button"]'); if (el) { uxAction.el = el; uxAction.at = performance.now(); } }, true);
document.addEventListener('click', event => { const el = event.target.closest?.('button, a[href], [role="button"]'); if (el) { uxAction.el = el; uxAction.at = performance.now(); } }, true);
document.addEventListener('submit', event => { const el = event.submitter || event.target.querySelector?.('[type="submit"]'); if (el) { uxAction.el = el; uxAction.at = performance.now(); } }, true);
const uxReduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
// Inline, so it wins over any button's own colour rule; uxShowLabel() puts it back.
function uxHideLabel(el) {
  if (el.dataset.uxColor !== undefined) return;
  el.style.setProperty('--ux-ink', getComputedStyle(el).color);
  el.dataset.uxColor = el.style.color; el.style.color = 'transparent';
}
function uxShowLabel(el) {
  if (el.dataset.uxColor === undefined) return;
  el.style.color = el.dataset.uxColor; delete el.dataset.uxColor; el.style.removeProperty('--ux-ink');
}
function uxBusy(el) {
  if (!el?.isConnected || el.classList.contains('ux-busy')) return null;
  // The spinner and the ✓ take the colour of the button's own label (--ux-ink).
  uxHideLabel(el);
  if (getComputedStyle(el).position === 'static') { el.style.position = 'relative'; el.dataset.uxPos = '1'; }
  el.classList.add('ux-busy'); el.setAttribute('aria-busy', 'true');
  return el;
}
function uxDone(el, ok = true) {
  if (!el) return;
  el.classList.remove('ux-busy'); el.removeAttribute('aria-busy');
  if (!el.isConnected) return;
  if (ok && el.tagName === 'BUTTON') uxHideLabel(el); else uxShowLabel(el);
  el.classList.remove('ux-ok', 'ux-fail'); void el.offsetWidth;
  el.classList.add(ok ? 'ux-ok' : 'ux-fail');
  // The table row / list row the button sits in gets a light tint.
  if (ok) { const row = el.closest('tr, [data-ux-row], .inv-row'); if (row && row !== el) uxFlash(row); }
  setTimeout(() => { el.classList.remove('ux-ok', 'ux-fail'); if (!el.classList.contains('ux-busy')) uxShowLabel(el); if (el.dataset.uxPos) { el.style.position = ''; delete el.dataset.uxPos; } }, ok ? 750 : 500);
}
// A heart answers by itself: it fills at once with a small beat. No spinner, no ✓, no message (owner 2026-12-22).
const UX_HEART = '[data-action="save"], [data-action="save-listing"], [data-detail-action="save"], [data-product-action="save"], .saved-item-remove';
function uxBeat(nodes) {
  nodes.forEach(node => { node.classList.remove('ux-beat'); void node.offsetWidth; node.classList.add('ux-beat'); setTimeout(() => node.classList.remove('ux-beat'), 400); });
}
// Soft highlight on a row/card that just changed.
function uxFlash(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  el.classList.remove('ux-flash'); void el.offsetWidth; el.classList.add('ux-flash');
  setTimeout(() => el.classList.remove('ux-flash'), 1400);
}
// Fade a row out before it is removed.
function uxRemove(el) {
  return new Promise(resolve => {
    if (!el || uxReduced()) { resolve(); return; }
    el.style.height = el.offsetHeight + 'px'; void el.offsetWidth;
    el.classList.add('ux-out'); setTimeout(resolve, 260);
  });
}
// New content (a tab, a list) eases in instead of popping.
function uxIn(el) { if (!el || uxReduced()) return; el.classList.remove('ux-in'); void el.offsetWidth; el.classList.add('ux-in'); }
// Taps that only open something (a card, a link, the logo, a nav item) never get the ✓:
// a background save that happens to follow them (view count, «បានមើល») is not their action.
const UX_NAV = 'a[href], .site-brand-lockup, [data-view], [data-home-product], [data-home-property], [data-action="view-listing"], [data-action="open-product"], [data-sd-go], [data-stk-go], [data-inv-open], .product-card, .cd, .home-hl-item, .home-store-row';
async function api(path, options = {}) {
  const method = String(options.method || 'GET').toUpperCase();
  const fresh = method !== 'GET' && !options.silent && uxAction.el && performance.now() - uxAction.at < 1200 && !uxAction.el.closest?.(UX_NAV) && !uxAction.el.closest?.(UX_HEART);
  const busy = fresh ? uxBusy(uxAction.el) : null;
  if (fresh) uxAction.el = null;
  try { const result = await apiRequest(path, options); uxDone(busy, true); return result; }
  catch (error) { uxDone(busy, false); throw error; }
}
// «Too many requests» (429): the server says when to come back. Reading waits for that and asks again by itself.
const RATE_LIMIT_MESSAGE = 'សំណើច្រើនពេក។ សូមរង់ចាំបន្តិច រួចសាកម្ដងទៀត។';
function rateLimitWait(response, signal) {
  const seconds = Math.min(60, Math.max(1, Number(response.headers.get('retry-after')) || 5));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, seconds * 1000 + Math.random() * 1500);
    signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('Aborted', 'AbortError')); }, { once: true });
  });
}
async function fetchPatiently(path, options = {}) {
  const reading = String(options.method || 'GET').toUpperCase() === 'GET';
  let response = await fetch(path, options);
  for (let tries = 0; reading && response.status === 429 && tries < 2 && !options.signal?.aborted; tries++) {
    await rateLimitWait(response, options.signal);
    response = await fetch(path, options);
  }
  return response;
}
async function apiRequest(path, options = {}) {
  const { authToken, silent, ...fetchOptions } = options;
  const sessionAtRequest = state.session;
  const headers = new Headers(fetchOptions.headers || {});
  const requestToken = authToken !== undefined ? authToken : sessionAtRequest?.access_token;
  if (requestToken) headers.set('Authorization', 'Bearer ' + requestToken);
  else headers.delete('Authorization');

  if (fetchOptions.body && !(fetchOptions.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const requestOptions = { ...fetchOptions, headers, cache: 'no-store' };
  let response = await fetchPatiently(path, requestOptions);
  let payload = {};
  try { payload = await response.json(); } catch {}

  if (response.status === 401 && sessionAtRequest?.refresh_token && state.supabase &&
      state.session?.user?.id === sessionAtRequest.user?.id &&
      (authToken === undefined || authToken === sessionAtRequest.access_token)) {
    try {
      if (!state.sessionRefreshPromise) {
        // The Supabase client may already have refreshed the token in the background (e.g. after the
        // phone woke up); refreshing again with the old refresh token then fails as «already used».
        // So: use the client's current session if it is newer, else refresh, else re-read the session.
        const currentSession = async () => {
          const { data } = await state.supabase.auth.getSession();
          const s = data?.session;
          return s?.access_token && s.access_token !== sessionAtRequest.access_token ? s : null;
        };
        state.sessionRefreshPromise = (async () => {
          let next = await currentSession().catch(() => null);
          if (!next) {
            const { data, error } = await state.supabase.auth.refreshSession();
            next = !error && data.session?.access_token ? data.session : await currentSession().catch(() => null);
          }
          if (!next) throw new Error('Invalid refreshed session');
          state.session = next;
          return next;
        })().finally(() => { state.sessionRefreshPromise = null; });
      }
      const refreshed = await state.sessionRefreshPromise;
      headers.set('Authorization', 'Bearer ' + refreshed.access_token);
      response = await fetch(path, requestOptions);
      payload = {};
      try { payload = await response.json(); } catch {}
    } catch (err) {
      console.warn('Session refresh failed:', err.message);
    }
  }

  if (response.status === 401 && requestToken) throw new Error('សម័យចូលគណនីបានផុតកំណត់ សូមចូលគណនីម្តងទៀត។');
  if (response.status === 429 && !payload.error) throw new Error(RATE_LIMIT_MESSAGE);
  if (!response.ok) throw new Error(payload.error || `សំណើមិនជោគជ័យ (${response.status})`);
  return payload;
}

async function apiUploadWithProgress(path, formData, onProgress, allowRefresh = true) {
  const busy = allowRefresh && uxAction.el && performance.now() - uxAction.at < 1200 && !uxAction.el.closest?.(UX_NAV) ? uxBusy(uxAction.el) : null;
  if (busy) uxAction.el = null;
  try { const result = await apiUploadRequest(path, formData, onProgress, allowRefresh); uxDone(busy, true); return result; }
  catch (error) { uxDone(busy, false); throw error; }
}
async function apiUploadRequest(path, formData, onProgress, allowRefresh = true) {
  const send = () => new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', path, true);
    if (state.session?.access_token) xhr.setRequestHeader('Authorization', 'Bearer ' + state.session.access_token);
    xhr.upload.addEventListener('progress', event => { if (event.lengthComputable && typeof onProgress === 'function') onProgress(Math.min(100, Math.round(event.loaded / event.total * 100))); });
    xhr.onload = () => { let payload = {}; try { payload = JSON.parse(xhr.responseText || '{}'); } catch {} resolve({ status: xhr.status, payload }); };
    xhr.onerror = () => reject(new Error('ការតភ្ជាប់បង្ហោះត្រូវបានផ្អាក។'));
    xhr.onabort = () => reject(new Error('ការបញ្ចូលរូបភាពត្រូវបានបោះបង់។'));
    xhr.send(formData);
  });
  let response = await send();
  if (response.status === 401 && allowRefresh && state.session?.refresh_token && state.supabase) {
    try { const { data, error } = await state.supabase.auth.refreshSession(); if (!error && data.session?.access_token) { state.session = data.session; response = await send(); } }
    catch (error) { console.warn('Upload session refresh failed:', error.message); }
  }
  if (response.status < 200 || response.status >= 300) throw new Error(response.payload.error || `បង្ហោះមិនជោគជ័យ (${response.status})`);
  return response.payload;
}

const isAdmin = () => state.me?.isAdmin === true || state.me?.profile?.role === 'admin';
// The team (Note.md 13.36, 13.37): the owner, full Admins, and staff with the rights the owner ticked. The server checks every request again.
const isStaff = () => isAdmin() || state.me?.isStaff === true;
const isOwner = () => state.me?.isOwner === true;
const TEAM_PERMS = ['post', 'edit', 'delete', 'orders', 'chat', 'settings'];
const can = perm => isAdmin() || (state.me?.perms || []).includes(perm);
const PANEL_PERMS = { orders: ['orders'], products: ['post', 'edit', 'delete'], settings: ['settings'] };
const canOpenPanel = key => isAdmin() || Boolean(PANEL_PERMS[key]?.some(can));
const isSellerAccount = () => false;
// An account that opened a shop is shown as the shop (name, logo, cover), not as a person.
// Admins are an admin account, not a shop account (their shop is in «ផ្ទាំងគ្រប់គ្រងហាង»).
const shopAccount = () => null;
const accountDisplayName = () => shopAccount()?.store_name || profileName();
const accountAvatarUrl = () => { const shop = shopAccount(); return shop ? (shop.store_logo_url || '') : (state.me?.profile?.avatar_url || ''); };
const isVerifiedSeller = () => state.me?.vendor?.status === 'approved';
const isInternalAuthEmail = (email) => /@auth\.houtly\.invalid$/i.test(String(email || '').trim());
const profileName = () => state.me?.profile?.display_name || state.session?.user?.user_metadata?.display_name || (isInternalAuthEmail(state.session?.user?.email) ? '' : state.session?.user?.email?.split('@')[0]) || 'គណនីអ្នកប្រើប្រាស់';

function requireLogin() {
  if (state.session) return true;
  openAuth();
  return false;
}

let identityLoad = null;
async function loadIdentity(sessionSnapshot = state.session, revision = state.authRevision) {
  if (!sessionSnapshot?.access_token) {
    if (revision === state.authRevision) state.me = null;
    return null;
  }

  // The start of the page asks from two places at once (refreshSession, onAuthStateChange): one request serves both.
  const token = sessionSnapshot.access_token;
  if (identityLoad?.token !== token) {
    const load = identityLoad = { token, promise: api('/api/me', { authToken: token }) };
    const done = () => { if (identityLoad === load) identityLoad = null; };
    load.promise.then(done, done);
  }
  const res = await identityLoad.promise;
  // Ignore a delayed profile response after the user switches accounts or signs out.
  if (revision !== state.authRevision ||
      state.session?.user?.id !== sessionSnapshot.user?.id) return null;

  state.me = res.data;
  // Cards may already be rendered before the Admin profile finishes loading.
  // Use route state rather than the active DOM view: category navigation moves
  // the shared product grid between views, so the active-view check can miss this race.
  if (state.activeCategory === 'systems' && $('productGrid')) {
    renderProducts();
  }
  return res.data;
}

function withTimeout(promise, timeoutMs, message) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = window.setTimeout(() => reject(new Error(message)), timeoutMs);
  });
  return Promise.race([Promise.resolve(promise), timeout]).finally(() => {
    window.clearTimeout(timeoutId);
  });
}

// onSession runs as soon as it is known who is signed in, before the profile is loaded.
async function refreshSession(onSession) {
  if (!state.supabase) {
    state.session = null; state.chatInboxLoaded = false;
    state.me = null;
    syncHeader();
    applyMaintenanceUI();
    onSession?.();
    return false;
  }

  // Do not let a slower getSession() result overwrite a newer auth event
  // (notably the OAuth callback's SIGNED_IN session).
  const authRevisionBeforeRestore = state.authRevision;
  try {
    const { data, error } = await withTimeout(
      state.supabase.auth.getSession(),
      8000,
      'Session restoration timed out after 8 seconds'
    );
    if (error) throw error;
    if (authRevisionBeforeRestore === state.authRevision) {
      state.session = data.session || null;
    }
  } catch (error) {
    if (authRevisionBeforeRestore === state.authRevision) {
      console.warn('Could not restore Supabase session:', error.message);
      state.session = null; state.chatInboxLoaded = false;
    } else {
      console.warn('Supabase auth changed while session restoration was pending; keeping the latest auth state.');
    }
  }

  // Keep the current revision so an auth event's deferred identity/progress work
  // is not invalidated by this follow-up session refresh.
  const revision = state.authRevision;
  const sessionSnapshot = state.session;
  onSession?.();

  if (sessionSnapshot) {
    try {
      await withTimeout(
        loadIdentity(sessionSnapshot, revision),
        8000,
        'Profile restoration timed out after 8 seconds'
      );
    } catch (error) {
      // A profile/API hiccup must not invalidate a valid Supabase login or block the storefront.
      if (revision === state.authRevision &&
          state.session?.user?.id === sessionSnapshot.user?.id) {
        console.warn('Could not load account profile:', error.message);
        state.me = {
          user: {
            id: sessionSnapshot.user?.id,
            email: sessionSnapshot.user?.email || null,
            phone: sessionSnapshot.user?.phone || null
          },
          profile: {
            display_name: sessionSnapshot.user?.user_metadata?.display_name
              || (isInternalAuthEmail(sessionSnapshot.user?.email) ? '' : sessionSnapshot.user?.email?.split('@')[0])
              || 'គណនីអ្នកប្រើប្រាស់'
          },
          vendor: null,
          isAdmin: false
        };
      }
    }
  } else {
    state.me = null;
  }

  syncHeader();
  applyMaintenanceUI();
  invAfterSession();
  if (state.session && state.sitePresenceStarted) void sendSitePresence();  // signed in: count this person now
  return Boolean(state.session);
}

/* --------------------------------------------------------------------------
   5. Navigation & Routing
   -------------------------------------------------------------------------- */
function restoreCategoryLayoutToHome() {
  const root = $('marketplaceCategoryPage');
  const mount = $('categoryViewMount');
  const anchor = $('homeCategoryReturnPoint');
  const layout = mount?.querySelector('.home-layout-shell')
    || document.querySelector('#view-home > .home-layout-shell');

  // Category navigation moves the shared Home layout into categoryViewMount.
  // Always put it back before showing Home, including Detail -> Home history navigation.
  if (root && anchor?.parentElement) {
    anchor.after(root);
    if (layout) root.after(layout);
  }

  if (root) root.hidden = true;
  if (layout) {
    layout.hidden = false;
    layout.classList.remove('is-category-results');
  }
  document.querySelector('.home-top-sections')?.classList.remove('is-category-hidden');
  state.activeCategory = 'computer_accessories';
  state.activeSubcategory = 'all';
}

const ROUTE_STATE_SNAPSHOT_KEY = 'houtly.routeStateSnapshot';

// Supabase returns from Google (and from e-mailed or Telegram sign-in links) with the session or an error
// after «#». That is not a page route: it must stay in the address until the Supabase client has read it.
function isAuthReturnHash(hash = window.location.hash) {
  return /^#(?:.*&)?(?:access_token|refresh_token|error|error_code|error_description)=/.test(String(hash || ''));
}
function appRouteFromLocation() {
  const pathname = String(window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const hashRoute = isAuthReturnHash() ? '' : String(window.location.hash || '').replace(/^#/, '');
  const legacyPath = pathname === '/marketplace/index.html' || pathname === '/marketplace';
  // Old links of the removed book pages open the accessories page.
  const oldBooks = route => {
    if (!/^(library|category\/books)(\/|$)/.test(route)) return route;
    window.history.replaceState(window.history.state, '', '/category/computer_accessories' + window.location.search);
    return 'category/computer_accessories';
  };
  if ((pathname === '/' || legacyPath) && hashRoute) return oldBooks(hashRoute);
  const parts = pathname.split('/').filter(Boolean);
  if (!parts.length) return 'home';
  if (parts[0] === 'shop') return ['store', ...parts.slice(1)].join('/');
  if (parts[0] === 'account') return 'profile';
  if (parts[0] === 'library' || (parts[0] === 'category' && parts[1] === 'books')) return oldBooks(parts.join('/'));
  if (['category', 'product', 'join', 'seller', 'admin', 'stock'].includes(parts[0])) return parts.join('/');
  if (legacyPath) return 'home';
  return oldBooks(hashRoute) || 'home';
}
function appPathForRoute(route) {
  const value = String(route || 'home').replace(/^#/, '').replace(/^\/+|\/+$/g, '');
  if (!value || value === 'home') return '/';
  const parts = value.split('/').filter(Boolean);
  if (parts[0] === 'store') parts[0] = 'shop';
  if (parts[0] === 'profile') return '/account';
  return '/' + parts.map(part => encodeURIComponent(decodeURIComponent(part))).join('/');
}
function syncAppRoute(route, options = {}) {
  const path = appPathForRoute(route) + String(window.location.search || '');
  const method = options.replace ? 'replaceState' : 'pushState';
  try { history[method]({ ...(history.state || {}) }, '', path); } catch {}
}

function readRouteStateSnapshot(routeHash = appRouteFromLocation()) {
  try {
    const navigation = performance.getEntriesByType?.('navigation')?.[0];
    if (navigation && navigation.type !== 'reload') return null;
    const snapshot = JSON.parse(sessionStorage.getItem(ROUTE_STATE_SNAPSHOT_KEY) || 'null');
    const route = String(routeHash || 'home').replace(/^#/, '');
    return snapshot && snapshot.version === 1 && snapshot.route === route ? snapshot : null;
  } catch { return null; }
}
function saveRouteStateSnapshot() {
  try {
    const route = appRouteFromLocation();
    // Left again before it was ready: the place kept from before still counts (the page itself stands at the top then).
    if (pageLeaving && !pageLeaving.ready && JSON.parse(sessionStorage.getItem(ROUTE_STATE_SNAPSHOT_KEY) || 'null')?.route === route) return;
    const view = document.querySelector('.view.active')?.id?.replace(/^view-/, '') || 'home';
    const snapshot = {
      version: 1, route, view, scrollY: Math.max(0, Math.round(window.scrollY || 0)),
      savedAt: Date.now()
    };
    if (view === 'category') {
      snapshot.category = {
        activeCategory: state.activeCategory,
        activeSubcategory: state.activeSubcategory,
        activeListingType: state.activeListingType,
        activeCondition: state.activeCondition,
        categoryStatus: state.categoryStatus,
        activePriceType: state.activePriceType,
        marketplaceSort: state.marketplaceSort,
        searchTerm: state.searchTerm,
        activeSpecFilters: state.activeSpecFilters || {},
        activeDetailType: state.activeDetailType,
        specPriceMin: state.specPriceMin,
        specPriceMax: state.specPriceMax,
        activeLocation: state.activeLocation,
        activeLocationDistrict: state.activeLocationDistrict,
        categoryVisibleCount: state.categoryVisibleCount
      };
    }
    sessionStorage.setItem(ROUTE_STATE_SNAPSHOT_KEY, JSON.stringify(snapshot));
  } catch {}
}
function restoreRouteScroll(snapshot) {
  if (!snapshot || !Number.isFinite(Number(snapshot.scrollY))) return;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    window.scrollTo({ top: Math.max(0, Number(snapshot.scrollY)), behavior: 'instant' });
  }));
}
function restoreCategoryRouteState(snapshot, category, subcategory) {
  const saved = snapshot?.category;
  if (!saved || saved.activeCategory !== category || (saved.activeSubcategory || 'all') !== subcategory) return false;
  const allowedSorts = ['newest', 'low', 'high'];
  state.activeListingType = 'product';
  state.activeCondition = saved.activeCondition || 'all';
  state.categoryStatus = saved.categoryStatus || 'all';
  state.activePriceType = saved.activePriceType || 'all';
  state.marketplaceSort = allowedSorts.includes(saved.marketplaceSort) ? saved.marketplaceSort : 'newest';
  state.searchTerm = String(saved.searchTerm || '');
  state.activeSpecFilters = saved.activeSpecFilters && typeof saved.activeSpecFilters === 'object' && !Array.isArray(saved.activeSpecFilters) ? saved.activeSpecFilters : {};
  state.activeDetailType = saved.activeDetailType || 'all';
  state.specPriceMin = String(saved.specPriceMin || '');
  state.specPriceMax = String(saved.specPriceMax || '');
  state.activeLocation = String(saved.activeLocation || '');
  state.activeLocationDistrict = String(saved.activeLocationDistrict || '');
  state.categoryVisibleCount = Math.max(CATEGORY_PAGE_SIZE, Math.min(5000, Number(saved.categoryVisibleCount) || CATEGORY_PAGE_SIZE));
  if ($('searchInput')) $('searchInput').value = state.searchTerm;
  document.querySelectorAll('[data-price-type-filter]').forEach(input => { input.checked = input.value === state.activePriceType; });
  document.querySelectorAll('[data-spec-filter]').forEach(input => {
    input.checked = (state.activeSpecFilters[input.dataset.key] || []).includes(input.value);
  });
  document.querySelectorAll('[data-price-filter]').forEach(input => {
    if (input.dataset.priceFilter === 'min') input.value = state.specPriceMin;
    if (input.dataset.priceFilter === 'max') input.value = state.specPriceMax;
  });
  if ($('categorySortSelect')) $('categorySortSelect').value = state.marketplaceSort;
  return true;
}
const viewScroll = {};
// The app puts the scroll back itself (in showView); the browser doing it a moment later made the page blink.
try { history.scrollRestoration = 'manual'; } catch {}
window.addEventListener('scroll', () => {
  if (state.scrollSaveTimer) clearTimeout(state.scrollSaveTimer);
  state.scrollSaveTimer = setTimeout(() => {
    state.scrollSaveTimer = null;
    saveRouteStateSnapshot();
  }, 140);
}, { passive: true });
// Leaving stops every request, and their errors arrive before the page is gone. They must not open the home page,
// so how the page stood is noted first (capture: before the other listeners).
let pageLeaving = null;
window.addEventListener('pagehide', () => { pageLeaving = { ready: document.documentElement.classList.contains('document-refresh-ready') }; }, true);
window.addEventListener('pageshow', event => {
  pageLeaving = null;
  // Back from the browser's memory while a product was still opening: ask for it again.
  if (event.persisted && document.querySelector('#view-product.active .pd-sk-page') && state.currentProduct?.id) void openProduct(state.currentProduct.id, { fromHistory: true });
});
window.addEventListener('pagehide', saveRouteStateSnapshot);
document.addEventListener('input', event => {
  if (event.target?.closest?.('#view-category')) {
    if (state.scrollSaveTimer) clearTimeout(state.scrollSaveTimer);
    state.scrollSaveTimer = setTimeout(() => { state.scrollSaveTimer = null; saveRouteStateSnapshot(); }, 120);
  }
}, true);
document.addEventListener('change', event => {
  if (event.target?.closest?.('#view-category')) saveRouteStateSnapshot();
}, true);
document.addEventListener('click', event => {
  if (!event.target?.closest?.('#view-category')) return;
  if (state.scrollSaveTimer) clearTimeout(state.scrollSaveTimer);
  state.scrollSaveTimer = setTimeout(() => { state.scrollSaveTimer = null; saveRouteStateSnapshot(); }, 100);
}, true);
function showView(name, options = {}) {
  if (name === 'seller' || name === 'store') name = 'home';  // one shop: no seller pages (13.18)
  if (PRIVATE_VIEWS.includes(name) && (state.session || options.optimistic)) window.HoutlyPrivate.attach();
  const previousView = document.querySelector('.view.active')?.id?.replace(/^view-/, '') || '';
  if (name !== 'product' && typeof closeProductSheet === 'function') closeProductSheet();
  if (name !== 'profile') closeAccSheet({ now: true });
  const leavingCategoryPage = name === 'home' && document.querySelector('.view.active')?.id === 'view-category';
  if (name === 'home') {
    // A job-category page can be left open underneath a detail route.
    // Clear that stale state whenever Home is shown, not only on Category -> Home.
    // Also when a category filter is still set after a Category -> Product -> Home trip:
    // restoreCategoryLayoutToHome() below only resets the state, it does not reload the product list.
    const homeFilterDirty = leavingCategoryPage
      || state.activeCategory !== 'all' || state.activeSubcategory !== 'all' || state.activeListingType !== 'all'
      || state.categoryUnsortedOnly || state.activeDetailType !== 'all'
      || state.specPriceMin || state.specPriceMax || Object.keys(state.activeSpecFilters || {}).length > 0;
    if (homeFilterDirty) {
      // Search results live on the category page; home always shows everything.
      state.searchTerm = ''; if ($('searchInput')) $('searchInput').value = '';
      state.categoryUnsortedOnly = false;
      $('view-category')?.classList.remove('is-subcategory-page');
    }
    // Also restore the Home layout when returning from a product/detail route.
    restoreCategoryLayoutToHome();
  }
  const allowed = ['home', 'profile', 'seller', 'admin', 'product', 'store', 'category', 'stock'];
  if (!allowed.includes(name)) name = 'home';

  if (!options.optimistic) {
    if (['profile', 'seller', 'stock'].includes(name) && !state.session) {
      openAuth();
      return Promise.resolve(false);
    }
    if (name === 'admin' && !isStaff()) {
      if (options.fromHistory) name = 'home';
      else { toast('មុខងារនេះសម្រាប់អ្នកគ្រប់គ្រងប៉ុណ្ណោះ។', 'error'); return Promise.resolve(false); }
    }
  }

  // Remember where each page was scrolled, so Back can put it back exactly (see below).
  const leaving = document.querySelector('.view.active');
  if (leaving && previousView !== name) viewScroll[leaving.id] = window.scrollY;
  if (leaving?.id === 'view-category' && previousView !== name) closeCategoryFilterDrawer({ immediate: true });
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  const entering = $('view-' + name);
  // Back / Forward: no fade-in and no frame at the top — the page is simply there again, where it was.
  const restoreY = options.fromHistory && previousView !== name ? viewScroll['view-' + name] : undefined;
  entering?.classList.toggle('is-restored', restoreY != null);
  entering?.classList.add('active');
  if (restoreY != null) window.scrollTo({ top: restoreY, behavior: 'instant' });
  document.querySelectorAll('#mobileMarketNav [data-view]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === name);
  });
  document.documentElement.dataset.initialView = name;
  // Results that come back (Forward) show the words they were searched with.
  if (name === 'category' && state.searchTerm && $('searchInput')) $('searchInput').value = state.searchTerm;
  syncHomeHeader(true);
  const routeHash = name === 'category'
    ? categoryRoute(state.activeCategory, state.activeSubcategory)
    : name === 'product'
      ? (state.currentProduct?.id ? 'product/' + encodeURIComponent(state.currentProduct.id) : (options.optimistic ? appRouteFromLocation() : 'product'))
      : name;

  try {
    sessionStorage.setItem('houtly.activeView', name);
    if (name === 'product' && state.currentProduct?.id) sessionStorage.setItem('houtly.currentProductId', String(state.currentProduct.id));
    if (name === 'store' && state.currentStoreId) sessionStorage.setItem('houtly.currentStoreId', String(state.currentStoreId));
    if (name === 'category' && state.activeCategory) sessionStorage.setItem('houtly.currentCategory', String(state.activeCategory));
  } catch {}

  if (!options.fromHistory && appRouteFromLocation() !== routeHash) syncAppRoute(routeHash);
  syncSeoHead();

  closeDropdowns();
  if (!options.preserveScroll) window.scrollTo({ top: 0, behavior: (name === 'store' || name === 'product') ? 'instant' : 'smooth' });

  const tasks = [];
  if (!options.deferLoad) {
    if (name === 'profile') tasks.push(renderProfile());
    if (name === 'stock') tasks.push(renderStockApp());
    if (name === 'admin') tasks.push(renderAdmin());
    if (name === 'product') tasks.push(Promise.resolve().then(() => renderProductDetail()));
  }
  return Promise.all(tasks).then(() => true);
}

/* --------------------------------------------------------------------------
   6. Header, Branding & Maintenance UI
   -------------------------------------------------------------------------- */
function avatarFallbackMarkup(name = '') {
  const initial = Array.from(String(name || '').trim())[0] || '7';
  // One id per drawing: a gradient inside a hidden copy (the phone header) does not paint.
  const gradient = 'themeAvatar' + (state.avatarGradients = (state.avatarGradients || 0) + 1);
  return `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${gradient}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--theme-accent-strong)"/><stop offset="1" stop-color="var(--theme-accent)"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="url(#${gradient})"/><circle cx="50" cy="36" r="17" fill="var(--theme-surface-raised)"/><path d="M16 94c3-21 16-32 34-32s31 11 34 32" fill="var(--theme-surface-soft)"/><text x="50" y="91" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="800" fill="var(--theme-on-accent)">${esc(initial)}</text></svg>`;
}

function setAvatar(target, url, name = '') {
  if (!target) return;
  const fallback = () => {
    target.classList.remove('shimmer-scan', 'is-loaded');
    target.classList.add('is-failed');
    target.innerHTML = avatarFallbackMarkup(name);
  };
  if (!url) { fallback(); return; }
  target.classList.add('img-scan-wrap', 'shimmer-scan');
  target.classList.remove('is-loaded', 'is-failed');
  target.innerHTML = `<img src="${esc(url)}" alt="" class="h-full w-full object-contain">`;
  const img = target.querySelector('img');
  if (img) {
    img.addEventListener('load', () => {
      target.classList.remove('shimmer-scan');
      target.classList.add('is-loaded');
    }, { once: true });
    img.addEventListener('error', fallback, { once: true });
    if (img.complete && img.naturalWidth > 0) {
      target.classList.remove('shimmer-scan');
      target.classList.add('is-loaded');
    }
  }
}

function setProfileCover(target, url = '') {
  if (!target) return;
  const current = target.querySelector(':scope > .profile-cover-image');
  if (!url) {
    current?.remove();
    target.style.backgroundImage = '';
    target.style.backgroundSize = '';
    target.style.backgroundPosition = '';
    target.style.backgroundRepeat = '';
    target.classList.remove('has-profile-cover');
    return;
  }
  target.style.backgroundImage = 'none';
  target.classList.add('has-profile-cover');
  const img = document.createElement('img');
  img.className = 'profile-cover-image';
  img.alt = 'គម្របរបស់គណនី';
  img.decoding = 'async';
  img.loading = 'eager';
  img.src = String(url);
  img.addEventListener('load', () => target.classList.add('has-profile-cover'), { once: true });
  img.addEventListener('error', () => {
    img.remove();
    target.style.backgroundImage = '';
    target.classList.remove('has-profile-cover');
    console.warn('Profile cover image failed to load:', String(url).slice(0, 180));
  }, { once: true });
  if (current) current.replaceWith(img);
  else target.insertBefore(img, target.firstChild);
}

function syncHeader() {
  void loadNotices();
  // Opened straight on #admin: the page showed before the session was known, so load it now.
  if (isStaff() && document.querySelector('#view-admin.active') && state.adminLoadedFor !== state.session?.user?.id) void renderAdmin();
  const logged = Boolean(state.session);
  const seller = isSellerAccount();
  const verified = isVerifiedSeller();
  const admin = isStaff();   // who works in the shop sees its tools
  document.body.classList.toggle('is-site-admin', admin);
  document.body.classList.toggle('is-site-staff', admin && !isAdmin());
  TEAM_PERMS.forEach(perm => document.body.classList.toggle('no-' + perm, admin && !can(perm)));
  document.body.classList.toggle('no-products', admin && !canOpenPanel('products'));
  const mayPost = can('post');

  window.HoutlySignboard?.syncMenu?.();
  // Seller chat is retired: the customer-to-Admin chat opens from the header, the phone bar and product pages.
  document.body.classList.toggle('is-shop-account', Boolean(logged && shopAccount()));
  $('navName').textContent = logged ? accountDisplayName() : 'ភ្ញៀវ';
  $('menuUserName').textContent = logged ? accountDisplayName() : 'សួស្តី!';
  $('menuUserStatus').textContent = admin && !isAdmin() ? 'បុគ្គលិក' : admin ? 'អ្នកគ្រប់គ្រង' : verified ? 'អ្នកលក់ផ្ទៀងផ្ទាត់' : seller ? 'អ្នកលក់ទូទៅ · អាចផ្ទៀងផ្ទាត់ដោយស្ម័គ្រចិត្ត' : logged ? 'អ្នកទិញ' : 'មិនទាន់ចូលគណនី';
  $('navRole').textContent = admin ? (isAdmin() ? 'Admin' : 'Staff') : seller ? 'Seller' : logged ? 'Buyer' : 'Guest';
  setAvatar($('navAvatar'), accountAvatarUrl(), accountDisplayName());

  const postTriggers = [
    $('postAdBtn'),
    $('mobilePostBtn'),
    $('floatingPostBtn'),
    document.querySelector('#mobileMarketNav [data-action="post-ad"]')
  ];
  postTriggers.forEach(element => {
    if (!element) return;
    element.hidden = !mayPost;
    if ('disabled' in element) element.disabled = !mayPost;
    element.classList.toggle('hidden', !mayPost);
  });

  const menu = $('profileMenu');
  // Shop accounts: «គណនីរបស់ខ្ញុំ» is already the shop (with «គ្រប់គ្រងហាង» on the account page), so no second item.
  menu.querySelector('[data-action="admin"]')?.classList.toggle('hidden', !admin);
  menu.querySelector('[data-action="profile"]').classList.toggle('hidden', !logged);

  const accountAction = menu.querySelector('[data-action="login"],[data-action="logout"]');
  if (accountAction) {
    accountAction.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (logged ? 'M9 21H5V3h4M15 16l4-4-4-4M19 12H9' : 'M15 3h4v18h-4M10 16l4-4-4-4M14 12H4') + '"/></svg><span>' + (logged ? 'ចាកចេញ' : 'ចូលគណនី') + '</span>';
    accountAction.dataset.action = logged ? 'logout' : 'login';
  }
  syncCartToAccount();
}
function syncCartToAccount() {
  const owner = state.session?.user?.id || null;
  if (state.cartOwner === owner && state.cart) return;
  state.cartOwner = owner;
  state.cart = loadCart();
  updateCartCount();
  if ($('cartDrawer')?.classList.contains('open')) { if (owner) renderCart(); else closeModal('cartDrawer'); }
}

function applyMaintenanceUI() {
  if (state.maintenanceMode) window.HoutlyPrivate.attach('maintenance'); else window.HoutlyPrivate.detach('maintenance');
  const adminPreview = state.maintenanceMode && isStaff();
  const blocked = state.maintenanceMode && !isStaff();
  document.body.classList.toggle('maintenance-active', blocked);
  $('maintenanceOverlay').classList.toggle('hidden', !blocked);
  $('maintenanceOverlay').setAttribute('aria-hidden', String(!blocked));
  $('maintenanceOverlayMessage').textContent = state.maintenanceMessage;
  $('maintenanceAdminPill').classList.toggle('hidden', !adminPreview);
  document.body.classList.add('maintenance-ready');
}

const DEFAULT_FAVICON_URL = new URL('/marketplace/icons/houtly-icon-192.png', location.href).href;

function applyFavicon(url) {
  let link = document.querySelector('link[data-site-favicon]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    link.dataset.siteFavicon = 'true';
    document.head.appendChild(link);
  }

  // Keep an immediate local fallback while the Admin-configured icon loads.
  if (!url) {
    link.type = 'image/png';
    link.href = DEFAULT_FAVICON_URL;
    return;
  }

  state.faviconUrl = url;
  if (link.href === new URL(url, location.href).href) return;  // already showing it: do not reload (no blink)
  link.onerror = () => {
    if (link.href !== DEFAULT_FAVICON_URL) {
      link.type = 'image/png';
      link.href = DEFAULT_FAVICON_URL;
    }
  };
  link.removeAttribute('type');
  link.href = url;
}

// Shop links (Admin › ការកំណត់): footer icons and the «ទីតាំង» tab. An empty link hides its icon.
function applyContactLinks(root = document) {
  const links = state.siteBranding.contactLinks; if (!links) return;
  ['telegram', 'map', 'facebook'].forEach(key => root.querySelectorAll('[data-foot-' + key + ']').forEach(a => {
    a.hidden = !links[key];
    if (links[key]) a.href = links[key];
  }));
}
// Footer «យើងទទួលយក៖»: logos of the banks and payments the shop takes, chosen by the Admin (Admin › ការកំណត់ › ហាង).
const PAY_LOGO_KEYS = [1, 2, 3, 4, 5, 6].map(number => 'pay-' + number);
function renderPayLogos() {
  const root = $('hsFootPay'); if (!root) return;
  const urls = PAY_LOGO_KEYS.map(key => state.siteBranding.categoryImages?.['sub:' + key]).filter(Boolean);
  root.hidden = !urls.length;
  const html = urls.map(url => `<img src="${esc(url)}" alt="" width="42" height="26" loading="lazy" decoding="async">`).join('');
  if (root.dataset.html !== html) { root.lastElementChild.innerHTML = html; root.dataset.html = html; }
}
// Title, canonical address and robots follow the open page. The home page keeps the words written in index.html.
const SEO_ORIGIN = 'https://houtly.com';
const SEO_HOME = { title: 'Houtly — បិតស្គ្រីនកុំព្យូទ័រ ទូរស័ព្ទ អ៊ុតស្កុត និងគ្រឿង Accessories ភ្នំពេញ', description: document.querySelector('meta[name="description"]')?.content || '' };
const PRIVATE_VIEWS = ['profile', 'seller', 'admin', 'stock'];
function syncSeoHead() {
  const view = document.querySelector('.view.active')?.id?.replace(/^view-/, '') || 'home', route = appRouteFromLocation().split('/')[0];
  const priv = PRIVATE_VIEWS.includes(view) || route === 'join';
  let { title, description } = SEO_HOME;
  if (priv) title = 'Houtly';
  else if (view === 'category' && state.activeSubcategory !== 'all') {
    const item = resolveMarketplaceSubcategory(state.activeCategory, state.activeSubcategory);
    title = (window.HoutlySignboard?.nameOfCategory?.(state.activeSubcategory) || item?.label || state.activeSubcategory) + ' — Houtly ភ្នំពេញ';
  } else if (view === 'product' && state.currentProduct?.title) {
    title = state.currentProduct.title + ' — Houtly ភ្នំពេញ';
    description = productDescriptionParts(state.currentProduct).short || description;
  }
  const url = SEO_ORIGIN + (view === 'home' ? '/' : location.pathname);
  document.title = title;
  const put = (selector, attribute, value) => document.head.querySelector(selector)?.setAttribute(attribute, value);
  put('meta[name="description"]', 'content', description);
  put('meta[name="robots"]', 'content', priv ? 'noindex, nofollow' : 'index, follow');
  put('link[rel="canonical"]', 'href', url);
  put('meta[property="og:title"]', 'content', title);
  put('meta[property="og:description"]', 'content', description);
  put('meta[property="og:url"]', 'content', url);
}
function applySiteBranding(data = {}) {
  state.siteBranding = { ...state.siteBranding, ...data };
  const b = state.siteBranding;
  const title = String(b.siteTitle || 'Houtly');
  const subtitle = String(b.siteSubtitle || 'ហាងលក់គ្រឿងកុំព្យូទ័រ');

  syncSeoHead();
  renderPayLogos();
  applyContactLinks(); applyContactLinks($('houtlyPlace').content);
  if ($('siteTitle')) $('siteTitle').textContent = title;
  if ($('siteSubtitle')) $('siteSubtitle').textContent = subtitle;

  // Remember the brand so the next visit paints it at once (see index.html).
  try { localStorage.setItem('houtly:brand', JSON.stringify({ title, subtitle, logo: b.siteLogoUrl || '', favicon: b.faviconUrl || '', splashScreenUrl: b.splashScreenUrl || '', splashTitle: b.splashTitle || '', splashSubtitle: b.splashSubtitle || '', splashBackgroundColor: b.splashBackgroundColor && b.splashBackgroundColor.toLowerCase() !== '#171a21' ? b.splashBackgroundColor : '', splashTextColor: b.splashTextColor && b.splashTextColor.toLowerCase() !== '#ffffff' ? b.splashTextColor : '' })); } catch {}
  const mark = $('siteLogoMark');
  // The round badge in the header is the Admin's «Header Logo» when one is uploaded; otherwise the drawn badge.
  const lockup = document.querySelector('.site-brand-lockup');
  lockup?.classList.toggle('has-custom-logo', Boolean(b.siteLogoUrl));
  const shown = mark?.querySelector('img');
  if (mark && b.siteLogoUrl && shown && shown.src === new URL(b.siteLogoUrl, location.href).href) {
    // the saved logo is already on screen
  } else if (mark) {
    if (b.siteLogoUrl) {
      mark.innerHTML = `<img src="${esc(b.siteLogoUrl)}" alt="" class="h-full w-full object-contain">`;
      mark.querySelector('img')?.addEventListener('error', () => { mark.innerHTML = ic('bag', 20); lockup?.classList.remove('has-custom-logo'); }, { once: true });
    } else {
      mark.innerHTML = ic('bag', 20);
    }
  }

  const footerMark = $('footerLogoMark');
  if (footerMark) {
    footerMark.innerHTML = b.siteLogoUrl ? `<img src="${esc(b.siteLogoUrl)}" alt="" class="h-full w-full object-contain">` : 'H';
  }

  if (b.faviconUrl) applyFavicon(b.faviconUrl);
  const themeMeta = document.querySelector('meta[data-pwa-theme-color]');
  if (themeMeta) {
    const selectedTheme = document.documentElement.dataset.theme;
    const hasCustomPwaThemeColor = /^#[0-9a-f]{6}$/i.test(b.pwaThemeColor || '') && b.pwaThemeColor.toLowerCase() !== '#1b2838';
    themeMeta.content = hasCustomPwaThemeColor ? b.pwaThemeColor : (selectedTheme === 'colorful' ? '#F5F7FF' : '#1B2838');
  }

  // No banner picture from the Admin: the shop's own drawn banner says what the shop does.
  if (Array.isArray(data.heroImages)) window.HoutlySignboard?.setShopBanner?.(!data.heroImages.some(item => typeof item === 'string' ? item : item?.url || item?.image_url));
  syncHomeHeroImagesFromProducts();
  renderHomeSidePosters();
}

// Shown wherever the shop logo is needed and the Admin has not uploaded one.
const DEFAULT_BRAND_LOGO = '/marketplace/icons/houtly-logo.webp';

async function renderAppSplashScreen() {
  const b = state.siteBranding || {};
  const screen = $('appSplashScreen');
  if (!screen) return;
  const splashUrl = String(b.splashScreenUrl || '');
  const logoUrl = String(b.siteLogoUrl || '');
  const preloadImage = url => new Promise(resolve => {
    if (!url) return resolve();
    const image = new Image();
    let settled = false;
    const finish = () => { if (settled) return; settled = true; resolve(); };
    image.onload = finish;
    image.onerror = finish;
    image.src = url;
    if (typeof image.decode === 'function') image.decode().then(finish, finish);
    window.setTimeout(finish, 3500);
  });
  const renderVersion = (window.__houtlySplashRenderVersion || 0) + 1;
  window.__houtlySplashRenderVersion = renderVersion;
  await Promise.all([preloadImage(splashUrl), preloadImage(logoUrl)]);
  if (renderVersion !== window.__houtlySplashRenderVersion) return;

  const themeStyles = getComputedStyle(document.documentElement);
  const themePage = themeStyles.getPropertyValue('--theme-page').trim() || '#F5F8FF';
  const themeText = themeStyles.getPropertyValue('--theme-text').trim() || '#2C3852';
  const hasCustomBackground = /^#[0-9a-f]{6}$/i.test(b.splashBackgroundColor || '') && b.splashBackgroundColor.toLowerCase() !== '#171a21';
  const hasCustomText = /^#[0-9a-f]{6}$/i.test(b.splashTextColor || '') && b.splashTextColor.toLowerCase() !== '#ffffff';
  const background = hasCustomBackground ? b.splashBackgroundColor : themePage;
  const color = hasCustomText ? b.splashTextColor : (hasCustomBackground ? '#FFFFFF' : themeText);
  screen.style.backgroundColor = background;
  screen.style.color = color;
  screen.style.backgroundImage = splashUrl ? `linear-gradient(rgba(0,0,0,.22),rgba(0,0,0,.22)),url("${splashUrl.replace(/["\\]/g, '')}")` : 'none';
  screen.style.backgroundSize = 'cover';
  screen.style.backgroundPosition = 'center';
  screen.classList.toggle('has-sign', window.houtlySplashUsesSign(b, b.splashTitle || b.siteTitle || 'Houtly'));
  if ($('appSplashTitle')) $('appSplashTitle').textContent = b.splashTitle || b.siteTitle || 'Houtly';
  const logo = $('appSplashLogo');
  if (logo) {
    const source = new URL(logoUrl || DEFAULT_BRAND_LOGO, location.href).href;
    if (logo.querySelector('img')?.src !== source) {
      const image = document.createElement('img');
      image.src = source;
      image.alt = '';
      logo.replaceChildren(image);
    }
  }
}

function renderHomeSidePosters() {
  const rail = $('homePromoRail');
  if (!rail) return;

  ['top', 'middle', 'tall'].forEach((slot) => {
    const target = rail.querySelector('[data-promo-slot="' + slot + '"]');
    if (!target) return;

    const item = state.siteBranding.sidePosters?.[slot];
    if (!item?.url || item.enabled === false) {
      target.hidden = true;
      target.replaceChildren();
      return;
    }

    const content = `<img src="${esc(item.url)}" alt="${esc(item.alt || 'Houtly promotion')}" loading="lazy" />`;
    target.innerHTML = item.link
      ? `<a href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">${content}</a>`
      : content;
    target.hidden = false;
    target.querySelector('img')?.addEventListener('error', () => {
      target.hidden = true;
    }, { once: true });
  });
}

/* --------------------------------------------------------------------------
   7. Marketplace & Product Cards
   -------------------------------------------------------------------------- */
function productImage(p) {
  return (p.product_images || []).slice().sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0)).find((x) => x.image_url)?.image_url || '';
}

function productDescriptionParts(product = {}) {
  const raw = String(product.description || '');
  if (/<!--\s*(?:HOUTLY:)?MORE\s*-->/.test(raw)) {
    const parts = raw.split(PRODUCT_DESC_MARKER_PATTERN).map(part => part.trim());
    const head = parts[0];
    const rest = parts.slice(1).filter(Boolean).join('\n\n');
    return {
      short: stripProductDescMarkers(product.short_description || head),
      full: rest
    };
  }
  const legacyShort = String(product.short_description || raw.split(/\r?\n/).map(line => line.trim()).filter(Boolean).slice(0, 3).join('\n')).trim();
  const chars = Array.from(legacyShort);
  if (chars.length <= 140) return { short: legacyShort, full: raw };
  // Cut on a word/line boundary instead of mid-word, and mark the cut.
  const clipped = chars.slice(0, 140).join('');
  const boundary = Math.max(clipped.lastIndexOf(' '), clipped.lastIndexOf('\n'));
  const short = (boundary > 80 ? clipped.slice(0, boundary) : clipped).replace(/[\s,;:|\-–—]+$/u, '') + '…';
  return { short, full: raw };
}

// Skins have one description (owner 2026-12-25): the short text is joined in front, unless the long one already holds it.
function oneDescription(short, full) {
  const flat = value => String(value || '').replace(/…$/, '').replace(/\s+/g, ' ').trim();
  return flat(full).includes(flat(short)) ? String(full || '') : [short, full].filter(value => String(value || '').trim()).join('\n\n');
}

function normalizedProductSpecs(product = {}) {
  const listingSpecs = product.listing_details?.specifications && typeof product.listing_details.specifications === 'object'
    ? product.listing_details.specifications : {};
  const productSpecs = product.specifications && typeof product.specifications === 'object' ? product.specifications : {};
  const specs = { ...listingSpecs, ...productSpecs };
  const detailType = typeRoot(product.detail_type || product.listing_details?.detail_type);
  const legacyKeys = detailType === 'Laptop'
    ? { cpu_model:'spec_0', ram_type_capacity:'spec_1', gpu_model_vram:'spec_2', storage_type_capacity:'spec_3', screen_size:'spec_4', battery_health:'spec_5' }
    : detailType === 'Desktop PC'
      ? { cpu_model:'spec_0', ram_type_capacity:'spec_1', gpu_model_vram:'spec_2', storage_type_capacity:'spec_3' }
      : {};
  for (const [key, legacy] of Object.entries(legacyKeys)) if (specs[key] == null && specs[legacy] != null) specs[key] = specs[legacy];
  // Category fields used to be saved as spec_<index> only; give them their named key so they show.
  if (!PRODUCT_DETAIL_SPEC_FIELDS[detailType]) {
    (PRODUCT_SPEC_FIELDS[String(product.category || '')] || []).forEach((label, index) => {
      const key = PRODUCT_SPEC_KEYS[label];
      if (key && specs[key] == null && specs['spec_' + index] != null && String(specs['spec_' + index]).trim()) specs[key] = specs['spec_' + index];
    });
  }
  return specs;
}

function productDetailSpecEntries(product = {}) {
  // Technical specifications must come from explicit structured fields only.
  // Do not infer specs from the narrative description or supplier marketing copy.
  const raw = {
    ...normalizedProductSpecs(product),
    ...(product.listing_details?.specifications || {}),
    ...(product.specifications || {})
  };
  const aliases = {
    condition:'condition', brand:'brand', manufacturer:'brand', make:'brand',
    model:'model', productmodel:'model', series:'series',
    cpu:'cpu', processor:'cpu', cpumodel:'cpu', processormodel:'cpu',
    ram:'ram', memory:'ram', memoryram:'ram', ramtypecapacity:'ram',
    storage:'storage', ssd:'storage', hdd:'storage', harddrive:'storage',
    storagetypecapacity:'storage', storagecapacity:'storage',
    display:'display', screen:'display', screensize:'display', displaysize:'display',
    resolution:'resolution', displayresolution:'resolution',
    gpu:'gpu', graphics:'gpu', graphicscard:'gpu', graphicsprocessor:'gpu',
    gpumodel:'gpu', gpumodelvram:'gpu',
    battery:'battery', batterycapacity:'battery', batterylife:'battery_life',
    batteryhealth:'battery_health', weight:'weight', color:'color', colour:'color',
    os:'os', operatingsystem:'os', warranty:'warranty', warrantyperiod:'warranty',
    dimensions:'dimensions', size:'size', connectivity:'connectivity',
    camera:'camera', cameras:'camera', material:'material', waterresistance:'water_resistance',
    capacity:'capacity', compatibility:'compatibility', year:'year', engine:'engine', transmission:'transmission',
    fueltype:'fuel_type', mileage:'mileage', taxdocuments:'tax_documents', gender:'gender'
  };
  const cleanKey = key => String(key || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const values = new Map();
  for (const [key, value] of Object.entries(raw)) {
    if (value == null || typeof value === 'object' ||
        ['fullspecs','fullspecification','specificationsfull','description'].includes(cleanKey(key))) continue;
    const canonical = aliases[cleanKey(key)];
    if (!canonical) continue;
    const parts = String(value).split(/\s*[|｜]\s*/);
    let parsedPair = false;
    for (const part of parts) {
      const pair = part.match(/^([^:：=]+)\s*[:：=]\s*(.+)$/);
      const pairKey = pair ? aliases[cleanKey(pair[1])] : '';
      const text = String(pair?.[2] ?? '').trim().replace(/^[:：=\-\s]+|[,;\s]+$/g, '');
      if (pairKey && text && !/^(?:n\/a|none|null|undefined|មិនបានបញ្ជាក់|not specified)$/i.test(text) && !values.has(pairKey)) {
        values.set(pairKey, text);
        parsedPair = true;
      }
    }
    const text = String(value).trim().replace(/^[:：=\-\s]+|[,;\s]+$/g, '');
    if (!parsedPair && text && !/^(?:n\/a|none|null|undefined|មិនបានបញ្ជាក់|not specified)$/i.test(text) && !values.has(canonical)) {
      values.set(canonical, text);
    }
  }
  const labels = {
    condition:'ស្ថានភាព', brand:'ម៉ាក', model:'ម៉ូដែល', series:'ស៊េរី',
    cpu:'CPU', ram:'RAM', storage:'SSD', display:'អេក្រង់',
    resolution:'កម្រិតបង្ហាញ', gpu:'ក្រាហ្វិក (GPU)', battery:'ថ្ម',
    battery_health:'សុខភាពថ្ម', battery_life:'អាយុកាលថ្ម', weight:'ទម្ងន់',
    color:'ពណ៌', os:'ប្រព័ន្ធប្រតិបត្តិការ', connectivity:'ការតភ្ជាប់',
    camera:'កាមេរ៉ា', water_resistance:'ធន់នឹងទឹក', material:'សម្ភារៈផលិត',
    warranty:'ការធានា', dimensions:'វិមាត្រ', size:'ទំហំ', capacity:'ទំហំផ្ទុក', compatibility:'ប្រើជាមួយ',
    year:'ឆ្នាំផលិត', engine:'ម៉ាស៊ីន', transmission:'ប្រអប់លេខ', fuel_type:'ប្រភេទប្រេង', mileage:'ចម្ងាយបើកបរ',
    tax_documents:'ឯកសារពន្ធ', gender:'សម្រាប់ភេទ'
  };
  const order = [
    'condition','brand','model','series','cpu','ram','storage','display',
    'resolution','gpu','battery','battery_health','battery_life','weight',
    'capacity','year','engine','transmission','fuel_type','mileage','tax_documents',
    'size','gender','color','os','connectivity','compatibility','camera','water_resistance','material',
    'dimensions','warranty'
  ];
  const seen = new Set();
  return order.filter(key => {
    const value = values.get(key);
    if (!value || seen.has(value.toLowerCase())) return false;
    seen.add(value.toLowerCase());
    return true;
  }).map(key => [labels[key], values.get(key)])
    // Fields the Admin added to the post form.
    .concat(Object.entries(raw).filter(([key, value]) => postOptions.labels[key] && String(value ?? '').trim()).map(([key, value]) => [postOptions.labels[key], String(value).trim()]));
}

function productDetailContentParts(description = '') {
  const narrative = [];
  const promotions = [];
  const freeGifts = [];
  const warranty = [];
  const lines = String(description || '').replace(/\r/g, '').split('\n');
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) { narrative.push(''); continue; }
    const clean = line.replace(/^[-•*]\s*/, '').replace(/^\*\*(.*?)\*\*\s*/, '$1 ').trim();
    const freeMatch = clean.match(/^(?:free|free gift|gift|កាដូ|អំណោយ|ឈុតពិសេសក្នុងប្រអប់|របស់មានក្នុងប្រអប់|included in (?:the )?box)\s*[:：-]\s*(.+)$/i);
    const promotionMatch = clean.match(/^(?:promotion|offer|upgrade|ប្រូម៉ូសិន|ការផ្តល់ជូន|ការដំឡើងបន្ថែម)\s*[:：-]\s*(.+)$/i);
    const warrantyMatch = clean.match(/^(?:warranty|ការធានា|រយៈពេលធានា)\s*[:：-]\s*(.+)$/i);
    if (freeMatch) freeGifts.push(freeMatch[1].trim());
    else if (promotionMatch) promotions.push(promotionMatch[1].trim());
    else if (warrantyMatch) warranty.push(warrantyMatch[1].trim());
    else narrative.push(rawLine);
  }
  return {
    narrative: narrative.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
    promotions: [...new Set(promotions.filter(Boolean))],
    freeGifts: [...new Set(freeGifts.filter(Boolean))],
    warranty: [...new Set(warranty.filter(Boolean))]
  };
}

/* Right side of the specifications card: free gifts only. */
function renderProductSpecSidePanel(product = {}, gifts = []) {
  // Only free gifts here; the "Upgrade & Expandability" panel was removed from the product page.
  const giftCard = renderProductGiftCard(gifts);
  return giftCard ? `<aside class="product-spec-side">${giftCard}</aside>` : '';
}
function renderProductGiftCard(gifts = []) {
  if (!Array.isArray(gifts) || !gifts.length) return '';
  const expandedGifts = gifts.flatMap(gift => {
    const value = String(gift || '').trim();
    if (!value) return [];
    const combo = value.match(/^(.*?)\b(Keyboard)\s*&\s*(Mouse)$/i);
    if (combo) {
      const sharedPrefix = combo[1];
      return [sharedPrefix + combo[2], sharedPrefix + combo[3]];
    }
    return value
      .split(/[,;|\n]+/)
      .flatMap(part => part.trim().split(/(?=Cleaning\s*Kit\b|Mouse\s*Pad\b)/i))
      .map(part => part.trim())
      .filter(Boolean);
  });
  const items = expandedGifts.map((gift, index) => {
    const item = '<span class="product-gift-entry">' +
      '<span class="product-gift-name">' + esc(gift) + '</span></span>';
    const plus = index < expandedGifts.length - 1
      ? '<span class="product-gift-plus" aria-hidden="true">' + ic('plus', 13) + '</span>'
      : '';
    return item + plus;
  }).join('');
  const animatedGiftBox = '<svg class="product-gift-heading-icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">' +
    '<path class="gift-box-body" d="M4.5 12.2h19v12h-19zM3.5 9h21v4h-21z" />' +
    '<path class="gift-box-ribbon" d="M14 9v15M14 8.8C10.2 8.8 7.8 7.5 7.8 5.5c0-1.4 1.1-2.3 2.5-2.3 2.2 0 3.7 2.4 3.7 5.6ZM14 8.8c3.8 0 6.2-1.3 6.2-3.3 0-1.4-1.1-2.3-2.5-2.3-2.2 0-3.7 2.4-3.7 5.6Z" />' +
    '<path class="gift-box-lid" d="M3.5 8.8 6 5.8l8 2.8 8-2.8 2.5 3" />' +
    '</svg>';
  return '<section class="product-short-gift-card" aria-label="ថែមកាដូសម្រាប់អ្នក"><h3>' +
    animatedGiftBox + ' ថែមកាដូសម្រាប់អ្នក</h3><div class="product-gift-flow">' + items + '</div></section>';
}
function renderProductDescriptionHtml(value = '') {
  const lines = String(value || '').replace(/\r/g, '').split('\n');
  const renderInline = text => esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const blocks = [];
  let paragraph = [];
  let bullets = [];
  const flushParagraph = () => {
    if (paragraph.length) blocks.push('<p>' + paragraph.map(renderInline).join('<br>') + '</p>');
    paragraph = [];
  };
  const flushBullets = () => {
    if (bullets.length) blocks.push('<ul>' + bullets.map(item => '<li>' + renderInline(item) + '</li>').join('') + '</ul>');
    bullets = [];
  };
  for (const line of lines) {
    const trimmed = line.trim();
    const bullet = trimmed.match(/^[-•]\s+(.+)$/);
    if (!trimmed) { flushParagraph(); flushBullets(); continue; }
    if (bullet) { flushParagraph(); bullets.push(bullet[1]); }
    else { flushBullets(); paragraph.push(trimmed); }
  }
  flushParagraph();
  flushBullets();
  return blocks.join('');
}

function specFilterValue(product, keys) {
  const specs = normalizedProductSpecs(product);
  const normalized = Object.fromEntries(Object.entries(specs).map(([key, value]) => [String(key).toLowerCase().replace(/[^a-z0-9]/g, ''), value]));
  for (const key of keys) {
    const value = normalized[key.replace(/[^a-z0-9]/gi, '').toLowerCase()];
    if (value !== undefined && value !== null && String(value).trim()) return String(value).trim();
  }
  return '';
}
// One field may list several values («iPhone 15, iPhone 14»): each one is a filter choice.
const SPEC_FILTER_KEYS = { color: ['color', 'colour'], fit: ['compatibility'] };
function specFilterValues(item, key, aliases) {
  if (key === 'brand') return [productBrandOf(item)].filter(Boolean);
  if (key === 'discount') return discountPercent(item.original_price, item.display_price ?? item.price) ? ['yes'] : [];
  return specFilterValue(item, SPEC_FILTER_KEYS[key] || aliases || [key]).split(/[,;|\n]+/).map(value => value.trim()).filter(Boolean);
}
// Brands: seller-entered brand, or recognised from the product name.
const KNOWN_BRANDS = {
  computers: ['ASUS', 'Acer', 'Apple', 'Dell', 'HP', 'Lenovo', 'MSI', 'Microsoft', 'Samsung', 'LG', 'Gigabyte', 'Huawei', 'Razer', 'Intel', 'AMD', 'NVIDIA', 'Kingston', 'Corsair', 'Western Digital', 'Seagate', 'Crucial', 'ADATA', 'ViewSonic', 'BenQ', 'AOC'],
  computer_accessories: ['Logitech', 'Razer', 'HyperX', 'SteelSeries', 'Corsair', 'ASUS', 'Anker', 'Ugreen', 'Baseus', 'JBL', 'Sony', 'Apple', 'Microsoft', 'Targus', 'Rapoo', 'Fantech', 'Edifier'],
  phones: ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Vivo', 'Huawei', 'Realme', 'Honor', 'Google', 'OnePlus', 'Nokia', 'Tecno', 'Infinix', 'Canon', 'Nikon', 'Sony', 'Fujifilm', 'GoPro', 'DJI', 'JBL', 'TP-Link', 'Epson', 'Brother', 'Nintendo', 'PlayStation'],
  vehicles: ['Toyota', 'Lexus', 'Honda', 'Ford', 'Hyundai', 'Kia', 'Mazda', 'Nissan', 'Mitsubishi', 'Suzuki', 'Isuzu', 'Yamaha', 'BYD', 'Tesla', 'Mercedes-Benz', 'BMW', 'Audi', 'Range Rover', 'Kawasaki', 'Vespa', 'Giant', 'Trek'],
  fashion: ['Nike', 'Adidas', 'Puma', 'New Balance', 'Converse', 'Vans', 'Uniqlo', 'Zara', 'H&M', 'Gucci', 'Louis Vuitton', 'Chanel', 'Coach', 'Casio', 'Seiko', 'Rolex', 'Fossil', 'Ray-Ban'],
  furniture: ['IKEA', 'Index Living Mall', 'SB Furniture', 'Ashley', 'Philips', 'Xiaomi']
};
const BRAND_HINTS = [[/\b(macbook|iphone|ipad|imac|airpods)\b/, 'Apple'], [/\b(rog|tuf|zenbook|vivobook|expertbook|proart)\b/, 'ASUS'], [/\b(thinkpad|ideapad|legion|yoga)\b/, 'Lenovo'], [/\b(pavilion|omen|victus|elitebook|probook|envy|spectre)\b/, 'HP'], [/\b(xps|inspiron|latitude|alienware|vostro|precision)\b/, 'Dell'], [/\b(predator|nitro|aspire|swift)\b/, 'Acer'], [/\b(galaxy)\b/, 'Samsung'], [/\b(redmi|poco)\b/, 'Xiaomi'], [/\b(surface)\b/, 'Microsoft'], [/\b(ps5|ps4)\b/, 'PlayStation']];
function productBrandOf(item) {
  const list = KNOWN_BRANDS[String(item?.category || '')] || [];
  const all = [...new Set(Object.values(KNOWN_BRANDS).flat())];
  const entered = specFilterValue(item, ['brand', 'manufacturer', 'spec_0']);
  if (entered) return all.find(b => b.toLowerCase() === entered.toLowerCase()) || entered;
  const title = ' ' + String(item?.title || '').toLowerCase() + ' ';
  const match = [...list, ...all].find(b => new RegExp('(^|[^a-z0-9])' + b.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)').test(title));
  if (match) return match;
  for (const [pattern, brand] of BRAND_HINTS) if (pattern.test(title)) return brand;
  return '';
}

// Category location filter: two dropdowns, province then district (it stops at district).
function listingProvinceDistrict(item) {
  const loc = parseCambodiaLocation(item?.location);
  return { province: String(loc.province || '').trim(), district: String(loc.district || '').trim() };
}
// The left column of the category page and the phone's «តម្រង» drawer (owner 2026-12-23): plain lists, no boxes, no folding.
const FILTER_SPECS = [
  ['brand', 'ម៉ាក', ['brand', 'manufacturer']], ['ram', 'RAM', ['ram', 'memory', 'memory_ram', 'ram_type_capacity']],
  ['storage', 'Storage', ['storage', 'ssd', 'hard_drive', 'capacity', 'storage_type_capacity']], ['cpu', 'CPU', ['cpu', 'processor', 'cpu_model', 'processor_model']],
  ['display', 'Display Size', ['display', 'display_size', 'screen', 'screen_size']], ['gpu', 'GPU', ['gpu', 'graphics', 'graphics_card', 'graphics_processor', 'gpu_model_vram']],
  ['fit', 'ត្រូវនឹងម៉ូដែល', ['compatibility']], ['color', 'ពណ៌', ['color', 'colour']], ['resolution', 'Resolution', ['resolution', 'display_resolution']], ['os', 'Operating System', ['operating_system', 'os']]
];
const BRANDS_SHOWN = 6;
const productIsNew = item => /new|ថ្មី/i.test(String(item.condition || ''));
const productIsUsed = item => /used|old|second|ចាស់|មួយទឹក|ប្រើរួច/i.test(String(item.condition || ''));
function renderCategoryFilters() {
  const root = $('hcFilters');
  if (!root) return;
  const sub = state.activeSubcategory || 'all', category = state.activeCategory;
  const goods = state.products.filter(item => item.listing_type === 'product' && !isRetiredPosSystemListing(item));
  const inSub = sub === 'all' ? goods : goods.filter(item => inferMarketplaceSubcategory(item) === sub);
  const screenPage = sub !== 'all' && sub === screenSubcategory();
  // The screen page hides nothing by device, so its counts are of every film.
  const scoped = screenPage || state.activeDetailType === 'all' ? inSub : inSub.filter(item => isProductOfType(item, state.activeDetailType));
  const link = (attrs, name, count, { on = false, kid = '', own = false } = {}) => `<li><button type="button" class="hf-link${kid}" ${attrs} aria-pressed="${on}"><span${own ? ' data-user-content' : ''}>${name}</span>${count === '' ? '' : `<small>(${count})</small>`}</button></li>`;
  const block = (title, body) => `<section><h3>${title}</h3>${body}</section>`;
  // Every category stays in the list; the chosen one opens its types under it (owner 2026-12-23). Clicking it again folds them.
  const counts = new Map(), names = window.HoutlySignboard?.categoryNames?.() || [], place = `data-home-category data-category="${esc(category)}" data-home-subcategory`;
  goods.forEach(item => { const value = inferMarketplaceSubcategory(item); counts.set(value, (counts.get(value) || 0) + 1); });
  let kids = '';
  if (sub !== 'all') {
    const open = typeRoot(state.activeDetailType), ofType = new Map();
    inSub.forEach(item => ofType.set(productTypeOf(item), (ofType.get(productTypeOf(item)) || 0) + 1));
    const under = subcategoryTypeKids(category, sub, open).map(kid => ({ value: open + TYPE_MARK + kid, name: shopNameText(kid) })).map(kid => ({ ...kid, count: inSub.filter(item => isProductOfType(item, kid.value)).length })).filter(kid => kid.count || kid.value === state.activeDetailType);
    kids = subcategoryTypes(category, sub).filter(type => ofType.get(type) || type === open).map(type => link(`data-category-type="${esc(type)}"`, esc((screenPage && SCREEN_TYPES.find(([, value]) => value === type)?.[0]) || shopNameText(type)), ofType.get(type) || 0, { on: state.activeDetailType === type, kid: ' is-kid', own: screenPage })
      + (type === open ? under.map(kid => link(`data-category-type="${esc(kid.value)}"`, esc(kid.name), kid.count, { on: state.activeDetailType === kid.value, kid: ' is-kid is-kid-2' })).join('') : '')).join('');
  }
  // A category hidden by the Admin can still be open through its address.
  if (sub !== 'all' && !names.some(item => item.value === sub)) names.push({ value: sub, name: window.HoutlySignboard?.nameOfCategory?.(sub) || sub, own: false });
  const list = link(`${place}="all"`, 'ទំនិញទាំងអស់', goods.length, { on: sub === 'all' }) + names.map(item => {
    const on = item.value === sub;
    return link(`${place}="${esc(item.value)}"${on && kids ? ` aria-expanded="${!state.categoryTypesClosed}"` : ''}`, esc(item.name), counts.get(item.value) || 0, { on, own: item.own }) + (on && !state.categoryTypesClosed ? kids : '');
  }).join('');
  let html = block('ប្រភេទ', `<ul>${list}</ul>`) + (screenPage ? screenFilterHtml() : '');
  FILTER_SPECS.forEach(([key, label, aliases]) => {
    // Machines and sizes are already listed above on the screen page.
    if (key === 'fit' && screenPage) return;
    const counts = new Map(), chosen = new Set(state.activeSpecFilters[key] || []);
    // «Fits» only makes sense inside one category.
    if (key !== 'fit' || sub !== 'all') scoped.forEach(item => specFilterValues(item, key, aliases).forEach(value => counts.set(value, (counts.get(value) || 0) + 1)));
    chosen.forEach(value => { if (!counts.has(value)) counts.set(value, 0); });
    const values = [...counts.keys()].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    // One brand still tells what the shop has; one colour or model is not a choice.
    if (!values.length || (values.length < 2 && key !== 'brand' && !chosen.size)) return;
    const option = value => {
      const logo = key === 'brand' ? state.siteBranding?.categoryImages?.['sub:' + brandImageSlug(value)] : '';
      return `<li><label class="hf-check"><input type="checkbox" data-spec-filter="${key}" value="${esc(value)}"${chosen.has(value) ? ' checked' : ''}>${logo ? `<img class="hc-brand-logo" src="${esc(logo)}" alt="" loading="lazy">` : ''}<span${key === 'color' ? '' : ' data-user-content'}>${esc(value)}</span><small>(${counts.get(value)})</small></label></li>`;
    };
    const more = values.length - BRANDS_SHOWN, open = state.filterMoreOpen?.[key] || values.slice(BRANDS_SHOWN).some(value => chosen.has(value));
    html += block(label, `<ul>${(more > 0 && !open ? values.slice(0, BRANDS_SHOWN) : values).map(option).join('')}</ul>` + (more > 0 && !open ? `<button type="button" class="hf-more" data-filter-more="${key}">${key === 'brand' ? 'មើលម៉ាកទាំងអស់' : 'មើលទាំងអស់'} (${values.length})</button>` : ''));
  });
  if (scoped.length || state.specPriceMin || state.specPriceMax) html += block('តម្លៃ', `<div class="hf-price"><input type="number" min="0" inputmode="decimal" data-price-filter="min" placeholder="$ ពី" aria-label="តម្លៃពី" value="${esc(state.specPriceMin)}"><input type="number" min="0" inputmode="decimal" data-price-filter="max" placeholder="$ ដល់" aria-label="តម្លៃដល់" value="${esc(state.specPriceMax)}"><button type="button" data-price-go>រក</button></div>`);
  const onSale = scoped.filter(item => specFilterValues(item, 'discount').length).length, wantsSale = Boolean(state.activeSpecFilters.discount?.length);
  if (onSale || wantsSale) html += block('ការបញ្ចុះតម្លៃ', `<ul><li><label class="hf-check"><input type="checkbox" data-spec-filter="discount" value="yes"${wantsSale ? ' checked' : ''}><span>មានបញ្ចុះតម្លៃ</span><small>(${onSale})</small></label></li></ul>`);
  if (scoped.length) html += block('ស្ថានភាព', `<ul>${[['all', 'ទាំងអស់', ''], ['new', 'ថ្មី', scoped.filter(productIsNew).length], ['used', 'ប្រើរួច', scoped.filter(productIsUsed).length]].map(([value, name, count]) => link(`data-condition-pick="${value}"`, name, count, { on: state.activeCondition === value })).join('')}</ul>`);
  // Rewriting the same markup would drop the focus of the field in use.
  if (root.dataset.html === html) return;
  const held = root.contains(document.activeElement) ? document.activeElement : null;
  const attr = held && ['data-screen-pick', 'data-spec-filter', 'data-price-filter', 'data-price-go', 'data-condition-pick', 'data-category-type', 'data-home-subcategory'].find(name => held.hasAttribute(name));
  const again = attr ? `[${attr}="${CSS.escape(held.getAttribute(attr))}"]` + (attr === 'data-spec-filter' ? `[value="${CSS.escape(held.value)}"]` : attr === 'data-screen-pick' ? `[data-value="${CSS.escape(held.dataset.value)}"]` : '') : '';
  root.innerHTML = html; root.dataset.html = html;
  if (again) root.querySelector(again)?.focus({ preventScroll: true });
}
// The path «ទំព័រដើម › …» stands on top of the filters on wide screens, so the products start right under the header.
const wideCategory = window.matchMedia('(min-width: 1024px)');
function placeCategoryPath() {
  const path = document.querySelector('#view-category .category-page-breadcrumb'), side = $('hcFilters'), page = $('marketplaceCategoryPage');
  if (!path || !side || !page) return;
  if (wideCategory.matches) { if (path.nextElementSibling !== side) side.before(path); }
  else if (path.parentElement !== page) page.prepend(path);
}
wideCategory.addEventListener('change', placeCategoryPath);

function displayProductCode(product = {}) {
  const savedCode=String(product.product_code||'').trim();
  if(savedCode)return savedCode;
  const compact=String(product.id||'').replace(/-/g,'').toUpperCase();
  return compact ? 'P-'+compact.slice(0,12) : 'P-UNKNOWN';
}
async function copyProductCode(button) {
  const code=String(button?.dataset.copyProductCode||'').trim();
  if(!code)return;
  try{
    if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(code);
    else{
      const field=document.createElement('textarea');field.value=code;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();
      const copied=document.execCommand('copy');field.remove();if(!copied)throw new Error('Copy unavailable');
    }
    const original=button.innerHTML;
    const originalLabel=button.getAttribute('aria-label');
    const originalTitle=button.getAttribute('title');
    const mark=button.querySelector('svg');  // the code itself stays; only the icon turns into a tick
    if(mark)mark.outerHTML=ic('check',14);else button.innerHTML=ic('check',14);
    button.setAttribute('aria-label','បានចម្លងលេខសម្គាល់ទំនិញ');
    button.setAttribute('title','បានចម្លង');
    button.classList.add('is-copied');
    setTimeout(()=>{
      if(!button.isConnected)return;
      button.innerHTML=original;
      if(originalLabel===null)button.removeAttribute('aria-label');else button.setAttribute('aria-label',originalLabel);
      if(originalTitle===null)button.removeAttribute('title');else button.setAttribute('title',originalTitle);
      button.classList.remove('is-copied');
    },1200);
  }catch{toast('មិនអាចចម្លងលេខសម្គាល់ទំនិញបានទេ។','error')}
}

// Handle marketplace card image states without inline HTML event attributes.
document.addEventListener('load', (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.matches('.cd-main, .cd-secondary')) return;
  image.parentElement?.classList.add('is-loaded');
}, true);

document.addEventListener('error', (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.matches('.cd-main, .cd-secondary')) return;
  // The image server can be busy when a whole page of cards loads at once:
  // try again 3 times (after 2s, 5s, 10s) before giving up, then show a picture icon.
  const tries = Number(image.dataset.retryCount || 0);
  if (tries < 3) {
    image.dataset.retryCount = String(tries + 1);
    setTimeout(() => {
      if (!image.isConnected) return;
      const base = image.src.replace(/([?&])r=\d+(&|$)/, '$1').replace(/[?&]$/, '');
      image.src = base + (base.includes('?') ? '&' : '?') + 'r=' + (tries + 1);
    }, [2000, 5000, 10000][tries]);
    return;
  }
  const wrap = image.parentElement;
  wrap?.classList.add('is-failed', 'image-failed');
  image.style.display = 'none';
  if (wrap && image.matches('.cd-main') && !wrap.querySelector('.cd-failed-icon')) wrap.insertAdjacentHTML('beforeend', '<span class="cd-failed-icon" aria-hidden="true">' + ic('image', 32) + '</span>');
}, true);

// Whole percent off when original_price is higher than the selling price (else 0).
function discountPercent(original, price) {
  const o = Number(original), p = Number(price);
  return Number.isFinite(o) && Number.isFinite(p) && o > p && p >= 0 ? Math.round((1 - p / o) * 100) : 0;
}
// Drawing of the item's category, used where a product has no photo.
function productArt(p) {
  const value = inferMarketplaceSubcategory(p), sub = getMarketplaceSubcategories(p?.category).find(item => item.value === value);
  return window.HoutlySignboard?.tileArt?.(sub?.slug || 'other-accessories') || ic('image', 36);
}
// Search (owner 2026-12-23): by name, by product ID and by category, in any word order. Seller tags count too.
// Other words buyers type for a category, in Khmer and English (its own name in the three languages always counts).
const SEARCH_CATEGORY_WORDS = {
  'បិតស្គ្រីនទូរស័ព្ទ និង Tablet': 'screen protector film tempered glass ហ្វីល កញ្ចក់ការពារ បិទស្គ្រីន',
  'អ៊ុតស្កុតកុំព្យូទ័រ (Computer Skins)': 'laptop skin wrap sticker ស្កុត ស្ទីកឃ័រ',
  'គ្រឿងបន្លាស់ទូរស័ព្ទ': 'phone case accessories ស្រោមទូរស័ព្ទ',
  'កាបូប Laptop': 'laptop bag backpack sleeve កាបូបកុំព្យូទ័រ',
  'Keyboard': 'ក្តារចុច ឃីបត',
  'Mouse': 'mice កណ្តុរ ម៉ៅស៍',
  'Chargers': 'power adapter ឆ្នាំងសាក ដុំសាក',
  'Cables & Adapters': 'cord hub usb hdmi ខ្សែ ខ្សែសាក',
  'Webcams': 'camera កាមេរ៉ា',
  'Headphones & Speakers': 'earphone headset audio កាស ឧបករណ៍បំពងសំឡេង'
};
// ្ដ and ្ត look the same, and pasted Khmer often carries zero-width spaces.
const searchText = value => String(value ?? '').normalize('NFC').toLowerCase().replace(/[\u200b-\u200d\ufeff]/g, '').replace(/\u17d2\u178a/g, '\u17d2\u178f').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
const searchCategoryText = value => value ? searchText([value, marketplaceUiTextForLocale(value, 'en'), marketplaceUiTextForLocale(value, 'zh-CN'), SEARCH_CATEGORY_WORDS[value]].join(' ')) : '';
// 0 = this very ID, 1 = name starts with it, 2 = in the name, 3 = every word is in the name, 4 = category (or tag) helps, -1 = no match.
function productSearchRank(item, term) {
  const query = searchText(term);
  if (!query) return 4;
  const id = String(term).toLowerCase().replace(/[^0-9a-z]/g, ''), code = displayProductCode(item).toLowerCase().replace(/[^0-9a-z]/g, '');
  if (/^p[0-9a-f]{3,}$/.test(id) ? code.startsWith(id) : /^(?=.*\d)[0-9a-f]{4,}$/.test(id) && code.startsWith('p' + id.slice(0, 12))) return 0;
  const title = searchText(item.title);
  if (title.startsWith(query)) return 1;
  if (title.includes(query)) return 2;
  const words = query.split(' ');
  if (words.every(word => title.includes(word))) return 3;
  const all = [title, searchCategoryText(inferMarketplaceSubcategory(item)), searchText((item.tags || []).join(' '))].join(' ');
  return words.every(word => all.includes(word)) ? 4 : -1;
}
// The one product card of the shop: home rows, shelf, category, search, similar items and account feed (owner 2026-12-22).
// No surface and no border: the whole photo, the name on up to two lines, the price (owner 2026-12-23). Styles: «Product card» in houtly-signboard.css.
// The name the Admin gave a category, wherever a product shows its own.
const shownCategoryName = item => { const value = inferMarketplaceSubcategory(item); return window.HoutlySignboard?.nameOfCategory?.(value) || value || CATEGORIES[item.category] || ''; };
function productCard(p, index = 0) {
  const image = (p.product_images || []).filter(item => item.image_url).sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0))[0]?.image_url || '';
  const price = p.display_price ?? p.price;
  const off = parseInt(discountPercent(p.original_price, price), 10) || 0;
  const soldOut = !isInStock(p.stock, stockQuantityOf(p));
  const saved = isItemSaved('product', p.id);
  const canEditSystemSaleCard = isAdmin() && state.activeCategory === 'systems';
  return `
  <article class="hc"${canEditSystemSaleCard ? ` data-system-sale-card="${esc(p.id)}"` : ''} style="animation-delay:${Math.min(Number(index) || 0, 12) * 30}ms">
    <button class="hc-photo" type="button" data-action="view" data-id="${esc(p.id)}" aria-label="មើល ${esc(p.title)}">
      ${image ? `<span class="hc-img"><img class="cd-main" src="${esc(image)}" alt="" loading="lazy" decoding="async"></span>` : `<span class="hc-art">${productArt(p)}</span><span class="hc-soon">រូបនឹងមកដល់</span>`}
      ${soldOut ? '<span class="hc-out">អស់ស្តុក</span>' : ''}
    </button>
    ${canEditSystemSaleCard ? `<button type="button" class="system-sale-card-edit" data-system-sale-edit data-id="${esc(p.id)}" aria-label="${esc(marketplaceUiText('កែប្រែព័ត៌មានកាត'))}">${ic('pencil', 14)}</button>` : ''}
    <h3 class="hc-name" data-action="view" data-id="${esc(p.id)}" title="${esc(p.title)}" data-user-content>${esc(p.title)}</h3>
    <div class="hc-foot">
      <span class="hc-price"><b>${money(price)}</b>${off ? `<s>${money(p.original_price)}</s><em class="hc-off">−${off}%</em>` : ''}</span>
      <span class="hc-acts"><button type="button" class="hc-save${saved ? ' is-saved' : ''}" data-action="save" data-id="${esc(p.id)}" aria-pressed="${saved}" aria-label="${saved ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក'}" title="${saved ? 'បានរក្សាទុក' : 'រក្សាទុក'}">${ic('heart', 20)}</button><button type="button" class="hc-cart" data-hs-cart="${esc(p.id)}" aria-label="បញ្ចូលកន្ត្រក" title="បញ្ចូលកន្ត្រក"${soldOut ? ' disabled' : ''}>${ic('cart', 20)}</button></span>
    </div>
  </article>`;
}

let systemSaleEditorPreviewUrl = '';
function closeSystemSaleCardEditor() {
  const overlay = document.querySelector('.system-sale-editor-backdrop');
  if (!overlay) return;
  document.removeEventListener('keydown', overlay._systemSaleEscapeHandler);
  if (systemSaleEditorPreviewUrl) URL.revokeObjectURL(systemSaleEditorPreviewUrl);
  systemSaleEditorPreviewUrl = '';
  overlay.remove();
  syncBodyScrollLock();
}
function openSystemSaleCardEditor(product) {
  if (!isAdmin() || state.activeCategory !== 'systems' || !product) {
    toast(marketplaceUiText('សម្រាប់ Admin ប៉ុណ្ណោះ។'), 'error');
    return;
  }
  closeSystemSaleCardEditor();
  const currentImage = productImage(product);
  const descriptionParts = productDescriptionParts(product);
  const overlay = document.createElement('div');
  overlay.className = 'system-sale-editor-backdrop';
  overlay.innerHTML = `
    <aside class="system-sale-editor-panel" role="dialog" aria-modal="true" aria-labelledby="systemSaleEditorTitle">
      <header class="system-sale-editor-header">
        <div><h2 id="systemSaleEditorTitle">${esc(marketplaceUiText('កែព័ត៌មានកាត'))}</h2><p>${esc(marketplaceUiText('អាចប្តូររូបភាព ចំណងជើង ព័ត៌មានសង្ខេប និងតម្លៃ។'))}</p></div>
        <button type="button" class="system-sale-editor-close" data-system-sale-close aria-label="${esc(marketplaceUiText('បោះបង់'))}">${ic('x', 20)}</button>
      </header>
      <form class="system-sale-editor-form" id="systemSaleCardEditForm">
        <div class="system-sale-editor-image-field">
          <label>${esc(marketplaceUiText('រូបភាពកាត'))}</label>
          <div class="system-sale-editor-image-row">
            <div class="system-sale-editor-image-preview">${currentImage ? `<img id="systemSaleCardImagePreview" src="${esc(currentImage)}" alt="${esc(marketplaceUiText('រូបភាពបច្ចុប្បន្ន'))}">` : `<span id="systemSaleCardImagePreview" class="system-sale-editor-image-empty">${ic('image', 24)}</span>`}</div>
            <div class="system-sale-editor-image-actions">
              <label class="system-sale-editor-file-label" for="systemSaleCardImage">${ic('image-plus', 15)}<span>${esc(marketplaceUiText('ជ្រើសរើសរូបភាព'))}</span></label>
              <input id="systemSaleCardImage" name="image" type="file" accept="image/jpeg,image/png,image/webp">
              <small>${esc(marketplaceUiText('រូបភាពបច្ចុប្បន្ន'))}</small>
              <span id="systemSaleCardImageStatus" class="system-sale-editor-status" aria-live="polite"></span>
            </div>
          </div>
        </div>
        <label class="system-sale-editor-field"><span>${esc(marketplaceUiText('ចំណងជើងលើកាត'))}</span><input class="field" name="title" type="text" maxlength="160" required value="${esc(product.title || '')}"></label>
        <label class="system-sale-editor-field"><span>${esc(marketplaceUiText('ព័ត៌មានសង្ខេបលើកាត'))}</span><textarea class="field" name="summary" rows="4" maxlength="5000">${esc(descriptionParts.short || '')}</textarea></label>
        <label class="system-sale-editor-field"><span>${esc(marketplaceUiText('តម្លៃ (USD)'))}</span><input class="field" name="price" type="number" min="0" step="0.01" required value="${esc(String(product.price ?? 0))}"></label>
        <footer class="system-sale-editor-actions">
          <button type="button" class="system-sale-editor-cancel" data-system-sale-close>${esc(marketplaceUiText('បោះបង់'))}</button>
          <button type="submit" class="system-sale-editor-save">${esc(marketplaceUiText('រក្សាទុក'))}</button>
        </footer>
      </form>
    </aside>`;
  overlay._systemSaleEscapeHandler = event => { if (event.key === 'Escape') closeSystemSaleCardEditor(); };
  overlay.addEventListener('click', event => {
    if (event.target === overlay || event.target.closest?.('[data-system-sale-close]')) closeSystemSaleCardEditor();
  });
  const imageInput = overlay.querySelector('#systemSaleCardImage');
  imageInput.addEventListener('change', () => {
    const file = imageInput.files?.[0];
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/i.test(file.type) || file.size > 20 * 1024 * 1024) {
      imageInput.value = '';
      toast(marketplaceUiText('សូមជ្រើសរើសរូបភាព JPG, PNG ឬ WEBP។'), 'error');
      return;
    }
    if (systemSaleEditorPreviewUrl) URL.revokeObjectURL(systemSaleEditorPreviewUrl);
    systemSaleEditorPreviewUrl = URL.createObjectURL(file);
    const preview = overlay.querySelector('#systemSaleCardImagePreview');
    if (preview?.tagName === 'IMG') preview.src = systemSaleEditorPreviewUrl;
    else if (preview) {
      preview.outerHTML = `<img id="systemSaleCardImagePreview" src="${systemSaleEditorPreviewUrl}" alt="${esc(marketplaceUiText('រូបភាពបច្ចុប្បន្ន'))}">`;
    }
    overlay.querySelector('#systemSaleCardImageStatus').textContent = file.name;
  });
  overlay.querySelector('#systemSaleCardEditForm').addEventListener('submit', async event => {
    event.preventDefault();
    if (!isAdmin()) { toast(marketplaceUiText('សម្រាប់ Admin ប៉ុណ្ណោះ។'), 'error'); return; }
    const form = event.currentTarget;
    const saveButton = form.querySelector('[type="submit"]');
    const title = String(form.elements.title.value || '').trim();
    const summary = String(form.elements.summary.value || '').trim();
    const price = Number(form.elements.price.value);
    if (title.length < 2) { toast(marketplaceUiText('ចំណងជើងត្រូវមានយ៉ាងតិច ២ តួអក្សរ។'), 'error'); return; }
    if (!Number.isFinite(price) || price < 0) { toast(marketplaceUiText('តម្លៃមិនត្រឹមត្រូវទេ។'), 'error'); return; }
    saveButton.disabled = true;
    const patch = { title, description: composeProductDescription(summary, descriptionParts.full), price };
    let imageSaved = false;
    try {
      const selectedImage = imageInput.files?.[0];
      // Upload first so a failed image upload cannot leave title/price changes saved
      // while the editor reports that the whole operation failed.
      if (selectedImage) {
        const formData = new FormData();
        formData.append('image', selectedImage);
        const imageResult = await apiUploadWithProgress(
          '/api/admin/system-sale/products/' + encodeURIComponent(product.id) + '/cover-image',
          formData,
          percent => {
            const status = overlay.querySelector('#systemSaleCardImageStatus');
            if (status) status.textContent = marketplaceUiText('កំពុងបង្ហោះរូបភាព...') + ' ' + percent + '%';
          }
        );
        imageSaved = true;
        const nextImage = imageResult.data;
        if (nextImage) {
          const existing = Array.isArray(product.product_images) ? product.product_images : [];
          const imageIndex = existing.findIndex(image => String(image.id) === String(nextImage.id));
          if (imageIndex >= 0) existing[imageIndex] = nextImage;
          else existing.push(nextImage);
          product.product_images = existing;
          const preview = overlay.querySelector('#systemSaleCardImagePreview');
          if (nextImage.image_url && preview) {
            if (preview.tagName === 'IMG') preview.src = nextImage.image_url;
            else preview.outerHTML = '<img id="systemSaleCardImagePreview" src="' + esc(nextImage.image_url) + '" alt="' + esc(marketplaceUiText('រូបភាពបច្ចុប្បន្ន')) + '">';
          }
          if (systemSaleEditorPreviewUrl) URL.revokeObjectURL(systemSaleEditorPreviewUrl);
          systemSaleEditorPreviewUrl = '';
          imageInput.value = '';
          const status = overlay.querySelector('#systemSaleCardImageStatus');
          if (status) status.textContent = marketplaceUiText('រូបភាពបានរក្សាទុក។');
        }
      }

      const updated = await api('/api/admin/system-sale/products/' + encodeURIComponent(product.id), { method: 'PATCH', body: JSON.stringify(patch) });
      Object.assign(product, updated.data || patch);
      const productIndex = state.products.findIndex(item => String(item.id) === String(product.id));
      if (productIndex >= 0) state.products[productIndex] = { ...state.products[productIndex], ...product };
      closeSystemSaleCardEditor();
      renderProducts();
      uxFlash(document.querySelector('[data-system-sale-card="' + product.id + '"]'));
      toast(marketplaceUiText('បានរក្សាទុកព័ត៌មានកាត។'));
    } catch (error) {
      uxDone(saveButton, false);
      if (imageSaved) {
        const productIndex = state.products.findIndex(item => String(item.id) === String(product.id));
        if (productIndex >= 0) state.products[productIndex] = { ...state.products[productIndex], ...product };
        renderProducts();
        toast(marketplaceUiText('រូបភាពបានរក្សាទុក ប៉ុន្តែព័ត៌មានផ្សេងទៀតមិនទាន់រក្សាទុកទេ។'), 'error');
      } else {
        toast(error.message || marketplaceUiText('មិនអាចរក្សាទុកព័ត៌មានកាតបានទេ។'), 'error');
      }
      saveButton.disabled = false;
    }
  });
  document.body.appendChild(overlay);
  document.addEventListener('keydown', overlay._systemSaleEscapeHandler);
  syncBodyScrollLock();
  overlay.querySelector('input[name="title"]')?.focus();
}
document.addEventListener('click', event => {
  const editButton = event.target.closest?.('[data-system-sale-edit]');
  if (!editButton) return;
  event.preventDefault();
  event.stopPropagation();
  if (!isAdmin()) { toast(marketplaceUiText('សម្រាប់ Admin ប៉ុណ្ណោះ។'), 'error'); return; }
  const product = state.products.find(item => String(item.id) === String(editButton.dataset.id));
  if (product) openSystemSaleCardEditor(product);
});

function marketplaceCard(item, index) {
  if (item.listing_type === 'product') return productCard(item, index);
  const labels = { job: 'ការងារ', real_estate: 'អចលនទ្រព្យ' };
  const image = item.image_url || '';
  const period = item.listing_type === 'job'
    ? ({hourly:' / ម៉ោង',daily:' / ថ្ងៃ',monthly:' / ខែ',negotiable:''}[item.salary_period] || '')
    : item.real_estate_type?.endsWith('_rent')
      ? ({daily:' / ថ្ងៃ',monthly:' / ខែ',yearly:' / ឆ្នាំ'}[item.rent_period] || '') : '';
  const price = item.listing_type === 'job'
    ? (item.price_label === 'ចរចា' ? 'ចរចាប្រាក់ខែ' : '$' + String(item.price_label).replace(' - ', ' - $') + period)
    : item.listing_type === 'real_estate' && item.price_label == null ? 'ទាក់ទងសួរតម្លៃ' : money(item.price_label) + period;
  const description = String(item.short_description || item.description || '').trim().split(/\s+/).slice(0, 28).join(' ');
  return `
  <article class="cd marketplace-extra-card" style="animation-delay:${Math.min(index, 12) * 30}ms">
    <div class="ph im">
      <button class="absolute inset-0 z-[1] h-full w-full" type="button" data-action="view-listing" data-id="${esc(item.id)}" data-type="${esc(item.listing_type)}" aria-label="មើល ${esc(item.title)}"></button>
      ${image ? `<span class="img-scan-wrap shimmer-scan cd-image-wrap cd-main-wrap"><img src="${esc(image)}" alt="${esc(item.title)}" loading="lazy" decoding="async" class="cd-main"></span>` : ic('image', 36)}
    </div>
    <div class="cb">
      <h3 class="cursor-pointer theme-accent-hover" data-action="view-listing" data-id="${esc(item.id)}" data-type="${esc(item.listing_type)}">${esc(item.title)}</h3>
      <div class="cd-price-save-row"><p class="pr"><span>${esc(price)}</span></p>${saveHeartButton(item.listing_type, item.id)}</div>
      ${description ? `<p class="cd-description">${esc(description)}</p>` : ''}
      <div class="sh listing-poster-row">
        <span class="listing-poster-avatar">${item.poster?.avatar_url ? `<img src="${esc(item.poster.avatar_url)}" alt="">` : esc(Array.from(item.poster?.display_name || '7')[0])}</span>
        <span class="listing-poster-name">${esc(item.poster?.display_name || 'អ្នកប្រើប្រាស់')}</span>
        <span class="listing-poster-kind">${esc(item.listing_subtitle || labels[item.listing_type] || 'Houtly')}</span>
      </div>
      <p class="mt"><span class="cd-time-meta">${timeAgoKm(item.created_at)}</span><span class="cd-location-meta">${ic('pin', 11)}<span>${esc(normalizeKhLocation(item.location))}</span></span></p>
    </div>
  </article>`;
}

function normalizeTaxonomyText(value) {
  return String(value || '').normalize('NFKC').toLowerCase().replace(/[\s_.\/-]+/g, ' ').trim();
}
// Products of a category the Admin deleted are shown under «ផ្សេងៗ» (owner 2026-12-23). The product itself keeps its
// category, so bringing that category back brings them back too.
const OTHER_SUBCATEGORY = 'Other Accessories';
function inferMarketplaceSubcategory(item) {
  const own = ownMarketplaceSubcategory(item);
  return own && adminRemoved.has(own) ? OTHER_SUBCATEGORY : own;
}
function ownMarketplaceSubcategory(item) {
  const category = String(item.category || '').trim();
  const options = getMarketplaceSubcategories(category);
  if (!options.length) return '';
  const saved = String(item.subcategory || '').trim();
  const savedMatch = options.find(option => normalizeTaxonomyText(option.value) === normalizeTaxonomyText(saved));
  if (savedMatch) return savedMatch.value;

  const detail = normalizeTaxonomyText(item.detail_type || item.listing_details?.detail_type);
  const title = normalizeTaxonomyText([item.title, item.description, item.short_description].filter(Boolean).join(' '));
  const detailRules = {
    computers: [
      [/^laptop$|notebook|chromebook/, 0], [/desktop pc|desktop computer|tower pc/, 1],
      [/all in one|aio/, 2], [/^monitor$|display/, 3],
      [/cpu|ram|gpu|vga|motherboard|hdd|ssd|flash drive|power supply/, 4]
    ],
    computer_accessories: [
      // Positions follow MARKETPLACE_TAXONOMY.computer_accessories.subs.
      [/screen protector/, 0], [/computer skin|skin wrap/, 1], [/phone case|phone accessor|case.*cover|phone holder/, 2],
      [/computer bag|laptop bag|backpack|messenger bag|sleeve|hard case/, 3], [/keyboard/, 4], [/mouse/, 5], [/charger|power adapter/, 6],
      [/cable|adapter/, 7], [/webcam/, 8], [/headphone|speaker/, 9], [/other accessor/, 10]
    ],
    phones: [
      [/iphone|smartphone|samsung galaxy|xiaomi|redmi|oppo|vivo|huawei/, 0],
      [/ipad|tablet/, 1], [/laptop|notebook|desktop pc|all in one|computer/, 2],
      [/cpu|ram|gpu|vga|motherboard|hdd|ssd|flash drive/, 3],
      [/phone accessory|phone case|screen protector|phone charger/, 4],
      [/camera|lens/, 5], [/audio|headphone|speaker|earbud/, 6], [/gaming|console|playstation|xbox/, 7],
      [/router|switch|network/, 8], [/printer|scanner/, 9], [/software|license/, 10]
    ],
    vehicles: [
      [/sedan|suv|crossover|pickup|van|luxury car|electric car|hybrid car/, 0],
      [/motorcycle|scooter|underbone/, 1], [/tuk tuk|tuk-tuk/, 2], [/truck|bus/, 3],
      [/bicycle|bike/, 4], [/engine part|tire|wheel|vehicle accessory|battery/, 5]
    ],
    fashion: [
      [/men clothing|shirt|trouser|menswear/, 0], [/women clothing|dress|skirt|womenswear/, 1],
      [/kids clothing|children clothing/, 2], [/shoe|sneaker|footwear/, 3], [/bag|handbag|backpack/, 4],
      [/watch|jewelry|jewellery|glasses/, 5]
    ],
    furniture: [
      [/bed|mattress|wardrobe/, 0], [/sofa|couch|living room/, 1], [/kitchen|dining table/, 2],
      [/office desk|office chair|office furniture/, 3], [/decor|lighting|curtain/, 4]
    ]
  };
  const rules = detailRules[category] || [];
  for (const [pattern, index] of rules) {
    if (pattern.test(detail)) return options[index]?.value || '';
  }
  // Use conservative title/description clues only when the detailed type is missing.
  if (!detail) {
    const titleRules = {
      computers: [[/\b(laptop|notebook|chromebook)\b|កុំព្យូទ័រយួរដៃ/,0],[/\b(desktop|tower pc)\b/,1],[/all in one|\baio\b/,2],[/\bmonitor\b/,3],[/\b(cpu|ram|gpu|vga|ssd|hdd|motherboard)\b/,4]],
      computer_accessories: [[/screen protector|tempered glass|បិតស្គ្រីន/,0],[/laptop skin|computer skin|អ៊ុតស្កុត|ស្កុត/,1],[/phone case/,2],[/laptop bag|computer bag/,3],[/keyboard/,4],[/mouse/,5],[/charger/,6],[/cable|adapter/,7],[/webcam/,8],[/headphone|speaker/,9]],
      phones: [[/iphone|smartphone|galaxy|redmi|\boppo\b|\bvivo\b/,0],[/ipad|tablet/,1],[/laptop|notebook|desktop pc/,2],[/cpu|ram|gpu|ssd|hdd|motherboard/,3],[/phone case|screen protector/,4],[/camera|lens/,5],[/headphone|speaker|earbud/,6],[/playstation|xbox|gaming/,7],[/router|switch/,8],[/printer|scanner/,9],[/software|license/,10]]
    };
    for (const [pattern, index] of titleRules[category] || []) {
      if (pattern.test(title)) return options[index]?.value || '';
    }
  }
  return '';
}
// Products without a listed type (kept for saved page state).
const CATEGORY_OTHER = '__other';
// One category page (owner 2026-12-23, like 7inOne): the category row always stays on top and only filters the list
// under it. The types of the chosen category (Cable, Bluetooth…) are a filter, not a page of their own.
function renderCategoryNav() {
  const root = $('hcCategoryNav');
  if (!root) return;
  const sub = state.activeSubcategory || 'all';
  const html = `<div class="hc-cat-row" role="group">${window.HoutlySignboard?.categoryTiles?.() || ''}</div>`;
  if (root.dataset.html !== html) { root.innerHTML = html; root.dataset.html = html; root.dataset.shown = ''; }
  root.hidden = false;
  root.querySelectorAll('[data-home-subcategory]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.homeSubcategory === sub)));
  // Bring the chosen one into sight inside the row (phones swipe it).
  if (root.dataset.shown !== sub) {
    const row = root.firstElementChild, chosen = row.querySelector('[aria-pressed="true"]');
    if (chosen && row.clientWidth) { row.scrollTo({ left: sub === 'all' ? 0 : chosen.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2, behavior: root.dataset.shown && !prefersReducedMotion() ? 'smooth' : 'instant' }); root.dataset.shown = sub; }
  }
  const back = $('hcCategoryBack');
  if (back && !back.firstElementChild) back.innerHTML = ic('chevronLeft', 18) + '<span>ទំព័រដើម</span>';
}
document.addEventListener('click', event => {
  if (!event.target.closest?.('#hcCategoryBack')) return;
  leaveCategoryPage();
});

function isRetiredPosSystemListing(item) {
  return String(item?.category || '').toLowerCase() === 'systems' && /\\bpos\\b/i.test([item?.subcategory, item?.detail_type, item?.title].filter(Boolean).join(' '));
}
function listingCategoryKey(item) { return item?.listing_type === 'real_estate' ? 'property' : String(item?.category || ''); }
function updateMarketplaceSubcategoryCounts() {
  const counts = new Map();
  // Count every listing in the category. Properties are real_estate rows whose own "category" is the
  // property type (house_sale…), so they count under "property" by real_estate_type.
  state.products.forEach(item => {
    if (isRetiredPosSystemListing(item)) return;
    const key = listingCategoryKey(item);
    const inferred = item.listing_type === 'real_estate' ? String(item.real_estate_type || item.category || '') : inferMarketplaceSubcategory(item);
    if (inferred) counts.set(key + '::' + inferred, (counts.get(key + '::' + inferred) || 0) + 1);
  });
  
  const chipRoot = $('categorySubFilter');
  renderCategoryNav();
  if (chipRoot) {
    chipRoot.querySelector('[data-category-unsorted]')?.remove();
    const unsorted = state.products.filter(item => !isRetiredPosSystemListing(item) && item.listing_type === 'product' && item.category === state.activeCategory && !inferMarketplaceSubcategory(item)).length;
    if (unsorted) {
      const last = [...chipRoot.querySelectorAll('[data-category-sub]')].pop();
      last?.insertAdjacentHTML('afterend', '<button type="button" class="store-filter-link category-sub-link' + (state.categoryUnsortedOnly ? ' active' : '') + '" data-category-unsorted aria-pressed="' + Boolean(state.categoryUnsortedOnly) + '"><span>ផ្សេងៗ</span><small class="chip-count">' + unsorted + '</small></button>');
    }
    chipRoot.querySelectorAll('[data-category-sub]').forEach(link => { if (state.categoryUnsortedOnly) link.classList.remove('active'); });
    const inCategory = state.products.filter(item => !isRetiredPosSystemListing(item) && listingCategoryKey(item) === state.activeCategory).length;
    chipRoot.querySelectorAll('[data-chip-count]').forEach(badge => {
      const value = badge.dataset.chipCount;
      const count = value === 'all' ? inCategory : (counts.get(state.activeCategory + '::' + value) || 0);
      const link = badge.closest('[data-category-sub]');
      const active = value === state.activeSubcategory;
      badge.textContent = count.toLocaleString('km-KH');
      link?.classList.toggle('is-empty', count === 0 && value !== 'all' && !active);
      if (link) link.hidden = value !== 'all' && count === 0 && !active;
    });
  }
  document.querySelectorAll('[data-category-sub]').forEach(input => {
    if (input.classList.contains('category-subcategory-tile') || input.closest('#categorySubFilter')) return;
    const key = input.dataset.category + '::' + input.dataset.categorySub;
    const count = counts.get(key) || 0;
    const wrapper = input.closest('.checkbox-wrapper-4');
    if (wrapper) wrapper.hidden = count === 0;
    const label = wrapper?.querySelector('.category-checkbox-option');
    if (label) {
      let badge = label.querySelector('.category-subcategory-count');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'category-subcategory-count';
        label.appendChild(badge);
      }
      badge.textContent = count.toLocaleString('km-KH');
    }
  });
}
function renderMarketplaceSubcategoryFilters() {
  const root = $('marketplaceSubcategoryFilters');
  if (!root) return;
  const options = getMarketplaceSubcategories(state.activeCategory);
  if (state.activeListingType !== 'product' || !options.length) {
    root.innerHTML = '';
    root.hidden = true;
    return;
  }
  const populated = options.map(item => ({
    ...item,
    count: state.products.filter(product => !isRetiredPosSystemListing(product) && product.listing_type === 'product' && product.category === state.activeCategory && inferMarketplaceSubcategory(product) === item.value).length
  })).filter(item => item.count > 0);
  root.hidden = false;
  root.innerHTML = '<span class="marketplace-subcategory-label">ផ្នែករង</span>' +
    [{value:'all',label:'ទាំងអស់',count:state.products.filter(product => !isRetiredPosSystemListing(product) && product.listing_type === 'product' && product.category === state.activeCategory).length}, ...populated].map(item =>
      '<button type="button" class="store-filter-link' + (state.activeSubcategory === item.value ? ' active' : '') + '" data-marketplace-subcategory="' + esc(item.value) + '">' + esc(item.label) + ' <span class="category-subcategory-count">' + Number(item.count || 0).toLocaleString('km-KH') + '</span></button>'
    ).join('');
}

// Category page: result count in the header, removable "active filter" tags and the
// filter-count badge on the mobile filter button.
function renderCategoryActiveFilters(resultCount) {
  const inCategory = document.querySelector('.view.active')?.id === 'view-category';
  const root = $('categoryActiveFilters');
  const description = $('categoryPageDescription');
  if (description && inCategory) {
    const base = description.dataset.base || '';
    // Header shows the size of the whole category; the toolbar shows the filtered result count.
    const categoryTotal = state.products.filter(item => !isRetiredPosSystemListing(item) && (item.category === state.activeCategory || (state.activeCategory === 'property' && item.listing_type === 'real_estate'))).length;
    const countText = categoryTotal.toLocaleString('km-KH') + (state.activeCategory === 'property' ? ' ប្រកាស' : ' ផលិតផល');
    description.textContent = base ? base + ' · ' + countText : countText;
  }
  if (!root) return;
  const tags = [];
  if ((state.activeDetailType || 'all') !== 'all') tags.push({ type: 'detail', label: state.activeDetailType });
  Object.entries(state.activeSpecFilters || {}).forEach(([key, values]) => (values || []).forEach(value => tags.push({ type: 'spec', key, value, label: key === 'discount' ? 'មានបញ្ចុះតម្លៃ' : value })));
  if (state.activeCondition && state.activeCondition !== 'all') tags.push({ type: 'condition', label: state.activeCondition === 'new' ? 'ថ្មី' : 'ចាស់' });
  if (state.activePriceType && state.activePriceType !== 'all') tags.push({ type: 'price-type', label: state.activePriceType === 'free' ? 'Free' : 'Pay' });
  if (state.activeLocation) tags.push({ type: 'location', label: provinceLabel(state.activeLocation) + (state.activeLocationDistrict ? ' · ' + state.activeLocationDistrict : '') });
  if (state.specPriceMin || state.specPriceMax) tags.push({ type: 'price', label: '$' + (state.specPriceMin || '0') + ' – ' + (state.specPriceMax ? '$' + state.specPriceMax : '…') });
  const badge = $('categoryFilterBadge');
  if (badge) { badge.textContent = String(tags.length); badge.hidden = tags.length === 0; }
  root.hidden = !inCategory || tags.length === 0;
  root.innerHTML = tags.map(tag => '<button type="button" class="category-filter-tag" data-remove-filter="' + tag.type + '"' + (tag.key ? ' data-key="' + esc(tag.key) + '"' : '') + (tag.type === 'spec' ? ' data-value="' + esc(tag.value) + '"' : '') + '><span>' + esc(tag.label) + '</span>' + ic('x', 12) + '</button>').join('') +
    (tags.length ? '<button type="button" class="category-filter-clear" data-remove-filter="all">សម្អាតទាំងអស់</button>' : '');
}
function removeCategoryFilter(button) {
  const type = button.dataset.removeFilter;
  if (type === 'detail' || type === 'all') state.activeDetailType = 'all';
  if (type === 'spec' || type === 'all') {
    const selector = type === 'spec'
      ? '[data-spec-filter="' + CSS.escape(button.dataset.key || '') + '"]'
      : '[data-spec-filter]';
    document.querySelectorAll(selector).forEach(input => {
      if (type === 'spec' && input.value !== button.dataset.value) return;
      input.checked = false;
    });
    if (type === 'spec') {
      const values = new Set(state.activeSpecFilters[button.dataset.key] || []);
      values.delete(button.dataset.value);
      state.activeSpecFilters[button.dataset.key] = [...values];
    } else state.activeSpecFilters = {};
  }
  if (type === 'condition' || type === 'all') {
    state.activeCondition = 'all';
    state.categoryStatus = 'all';
  }
  if (type === 'price-type' || type === 'all') {
    state.activePriceType = 'all';
    document.querySelectorAll('[data-price-type-filter]').forEach(input => { input.checked = input.value === 'all'; });
  }
  if (type === 'location' || type === 'all') { state.activeLocation = ''; state.activeLocationDistrict = ''; }
  if (type === 'price' || type === 'all') {
    state.specPriceMin = ''; state.specPriceMax = '';
    document.querySelectorAll('[data-price-filter]').forEach(input => { input.value = ''; });
  }
  renderProducts();
}

/* Home: screen films stand in their own «Screen» block, not in the shelf (owner 2026-12-26, Note.md 13.53).
   On PC it takes the right of the shelf's first row and the other goods flow around and under it; on narrower screens it sits above the shelf. */
const SCREEN_TYPES = [['Phone', 'ទូរស័ព្ទ'], ['Tablet', 'Tablet'], ['Laptop', 'Laptop']];
const SCREEN_WIDE = window.matchMedia('(min-width: 1024px)');
SCREEN_WIDE.addEventListener('change', () => { if (state.products.length) renderProducts(); });
const screenSubcategory = () => getMarketplaceSubcategories('computer_accessories').find(item => item.slug === 'phone-screen-protectors')?.value || '';
const shelfCardCount = grid => grid.querySelectorAll(':scope > :not(.hs-screen)').length;
let screenBlock = null;
/* The screen page never hides a film: what the buyer picks moves to the top, the rest is slightly blurred (owner 2026-12-26). */
const emptyScreenPick = () => ({ film: new Set(), quality: new Set(), cut: new Set(), size: new Set(), brand: '', model: '' });
const SCREEN_GROUPS = [['film', 'screen_film', 'ប្រភេទស្គ្រីន'], ['quality', 'screen_quality', 'គុណភាព'], ['cut', 'screen_cut', 'ការកាត់'], ['size', 'screen_size', 'ទំហំ (អ៊ីញ)']];
const screenValues = (item, key) => String(item.specifications?.[key] || item.listing_details?.specifications?.[key] || '').split(',').map(value => value.trim()).filter(Boolean);
const screenMachine = model => { const [brand, ...rest] = model.split(' '); return { brand, model: rest.join(' ') }; };
const isScreenItem = item => item.listing_type === 'product' && inferMarketplaceSubcategory(item) === screenSubcategory();
const isScreenPage = () => document.querySelector('.view.active')?.id === 'view-category' && state.activeSubcategory !== 'all' && state.activeSubcategory === screenSubcategory();
const screenDevice = () => SCREEN_TYPES.some(([, type]) => type === state.activeDetailType) ? state.activeDetailType : '';
// The choices on offer come from the films themselves; a pick that the chosen device cannot have is dropped.
function screenChoices() {
  const pick = state.screenPick ||= emptyScreenPick(), device = screenDevice();
  const all = state.products.filter(isScreenItem), items = device ? all.filter(item => productTypeOf(item) === device) : all;
  if (device && device !== 'Laptop') pick.size.clear();
  const tally = values => { const counts = new Map(); items.forEach(item => new Set(values(item)).forEach(value => counts.set(value, (counts.get(value) || 0) + 1))); return counts; };
  const machines = device ? tally(item => screenValues(item, 'screen_models').map(value => screenMachine(value).brand)) : new Map();
  if (!machines.has(pick.brand)) pick.brand = pick.model = '';
  const models = pick.brand ? tally(item => screenValues(item, 'screen_models').map(screenMachine).filter(value => value.brand === pick.brand && value.model).map(value => value.model)) : new Map();
  if (!models.has(pick.model)) pick.model = '';
  const sorted = counts => [...counts].sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
  const groups = SCREEN_GROUPS.filter(([name]) => name !== 'size' || !device || device === 'Laptop')
    .map(([name, key, title]) => ({ name, title, options: sorted(tally(item => screenValues(item, key))), on: value => pick[name].has(value) })).filter(group => group.options.length);
  if (machines.size) groups.unshift({ name: 'brand', title: 'ម៉ាស៊ីនរបស់អ្នក', options: sorted(machines), on: value => pick.brand === value, under: { name: 'model', options: sorted(models), on: value => pick.model === value } });
  return { pick, groups };
}
function screenScore(item) {
  const pick = state.screenPick ||= emptyScreenPick(), device = screenDevice();
  let score = device && productTypeOf(item) === device ? 10 : 0;
  SCREEN_GROUPS.forEach(([name, key]) => { if (screenValues(item, key).some(value => pick[name].has(value))) score += 1; });
  if (pick.brand && screenValues(item, 'screen_models').map(screenMachine).some(value => value.brand === pick.brand && (!pick.model || value.model === pick.model))) score += 1;
  return score;
}
// Words we chose are translated; sizes, machines and film names stay as the seller wrote them.
const screenWord = value => ['ទំហំស្រាប់', 'កាត់តាមតម្រូវ', 'ធម្មតា', 'ល្អ (Premium)'].includes(value) ? esc(marketplaceUiText(value)) : `<span data-user-content>${esc(value)}</span>`;
function screenFilterHtml() {
  const button = (group, value, count, kid) => `<li><button type="button" class="hf-link${kid || ''}" data-screen-pick="${group.name}" data-value="${esc(value)}" aria-pressed="${group.on(value)}">${screenWord(value)}<small>(${count})</small></button></li>`;
  return screenChoices().groups.map(group => `<section><h3>${esc(marketplaceUiText(group.title))}</h3><ul>` + group.options.map(([value, count]) => button(group, value, count)
    + (group.under && group.on(value) ? group.under.options.map(([kid, kids]) => button(group.under, kid, kids, ' is-kid')).join('') : '')).join('') + '</ul></section>').join('');
}
// Below 1024px the filters are in a drawer, so the same choices also stand above the films.
function renderScreenBar() {
  const grid = $('productGrid');
  let bar = $('screenPickBar');
  if (!isScreenPage()) { bar?.remove(); return; }
  if (!bar) { bar = document.createElement('div'); bar.id = 'screenPickBar'; bar.className = 'hs-screen-bar'; }
  if (bar.nextElementSibling !== grid) grid.before(bar);
  const chip = (attrs, label, on) => `<button type="button" ${attrs} aria-pressed="${on}">${label}</button>`;
  const rows = [SCREEN_TYPES.map(([label, type]) => chip(`data-category-type="${esc(type)}"`, `<span data-user-content>${label}</span>`, screenDevice() === type))];
  screenChoices().groups.forEach(group => [group, group.under].forEach(list => { if (list?.options.length) rows.push(list.options.map(([value]) => chip(`data-screen-pick="${list.name}" data-value="${esc(value)}"`, screenWord(value), list.on(value)))); }));
  const html = rows.map(row => '<div>' + row.join('') + '</div>').join('');
  if (bar.lastHtml !== html) { bar.innerHTML = html; bar.lastHtml = html; }
}
function markScreenMatches(items) {
  const scores = isScreenPage() ? items.map(screenScore) : [];
  const best = Math.max(0, ...scores);
  [...$('productGrid').children].forEach((card, index) => card.classList.toggle('is-dim', Boolean(best) && scores[index] < best));
}
function pickScreen(name, value) {
  const pick = state.screenPick ||= emptyScreenPick();
  if (name === 'brand') { pick.brand = pick.brand === value ? '' : value; pick.model = ''; }
  else if (name === 'model') pick.model = pick.model === value ? '' : value;
  else if (!pick[name].delete(value)) pick[name].add(value);
  renderProducts();
}
function placeScreenBlock(items, subcategory, shelfCount) {
  if (!items.length) { screenBlock?.remove(); return; }
  if (!screenBlock) {
    screenBlock = document.createElement('section');
    screenBlock.className = 'hs-screen';
    screenBlock.setAttribute('aria-label', 'Screen');
    screenBlock.addEventListener('click', event => {
      const link = event.target.closest('[data-screen-type], [data-screen-all]');
      if (link) { event.stopPropagation(); openCategoryPage('computer_accessories', screenSubcategory(), { detailType: link.dataset.screenType }); return; }
      // Inside the shelf grid, the grid's own handler already takes the card clicks.
      if (screenBlock.parentElement !== $('productGrid')) onProductCardClick(event);
    });
  }
  const html = '<div class="hs-screen-head"><div class="hs-shelf-title"><h2>Screen</h2></div>'
    + '<div class="hs-screen-types" data-user-content>' + SCREEN_TYPES.map(([label, type]) => `<button type="button" data-screen-type="${esc(type)}">${label}</button>`).join('') + '</div>'
    + `<button type="button" class="hs-screen-all" data-screen-all>${esc(marketplaceUiText('មើលទាំងអស់'))}${ic('chevronRight', 18)}</button></div>`
    + '<div class="hs-screen-list">' + items.slice(0, 3).map(marketplaceCard).join('') + '</div>';
  if (screenBlock.dataset.subcategory !== subcategory || screenBlock.lastHtml !== html) { screenBlock.innerHTML = html; screenBlock.lastHtml = html; screenBlock.dataset.subcategory = subcategory; }
  const grid = $('productGrid'), shelf = grid.parentElement.querySelector(':scope > .hs-shelf');
  if (SCREEN_WIDE.matches && shelfCount) { if (screenBlock.parentElement !== grid) grid.append(screenBlock); }
  else if (shelf && shelf.previousElementSibling !== screenBlock) shelf.before(screenBlock);
}
function renderProducts() {
  const rankScreen = isScreenPage();
  const list = state.products.filter((item) => {
    if (isRetiredPosSystemListing(item)) return false;
    if (state.searchTerm && productSearchRank(item, state.searchTerm) < 0) return false;
    if (item.listing_type === 'product' && state.activeCondition !== 'all') {
      if (!(state.activeCondition === 'new' ? productIsNew : productIsUsed)(item)) return false;
    }
    if (item.listing_type === 'product' && state.activePriceType !== 'all') {
      const rawPrice = String(item.price_label ?? item.display_price ?? item.price ?? '').replace(/,/g, '');
      const parsedPrice = rawPrice.match(/-?\d+(?:\.\d+)?/);
      const amount = parsedPrice ? Number(parsedPrice[0]) : null;
      const isFree = /free|ឥតគិតថ្លៃ/i.test(rawPrice) || amount === 0;
      if (amount === null && !/free|ឥតគិតថ្លៃ/i.test(rawPrice)) return false;
      if (state.activePriceType === 'free' ? !isFree : isFree || amount === null || amount <= 0) return false;
    }
    if (state.activeLocation) {
      const loc = listingProvinceDistrict(item);
      if (loc.province !== state.activeLocation) return false;
      if (state.activeLocationDistrict && loc.district !== state.activeLocationDistrict) return false;
    }
    if (item.listing_type === 'product') {
      if (state.activeSubcategory !== 'all' && inferMarketplaceSubcategory(item) !== state.activeSubcategory) return false;
      if (state.categoryUnsortedOnly && inferMarketplaceSubcategory(item)) return false;
      if (state.activeDetailType === CATEGORY_OTHER) { if (subcategoryTypes(item.category, inferMarketplaceSubcategory(item)).includes(productTypeOf(item))) return false; }
      else if (!rankScreen && state.activeDetailType !== 'all' && !isProductOfType(item, state.activeDetailType)) return false;
      for (const [key, selected] of Object.entries(state.activeSpecFilters || {})) {
        if (!selected?.length) continue;
        const aliases = {
          brand:['brand','manufacturer'],cpu:['cpu','processor','cpu_model','processor_model'],
          ram:['ram','memory','memory_ram'],storage:['storage','ssd','hard_drive','capacity'],
          display:['display','display_size','screen','screen_size'],gpu:['gpu','graphics','graphics_card','graphics_processor'],
          color:['color','colour'],resolution:['resolution','display_resolution'],os:['operating_system','os']
        }[key] || [key];
        if (!specFilterValues(item, key, aliases).some(value => selected.includes(value))) return false;
      }
      const price = Number(item.display_price ?? item.price);
      if (state.specPriceMin !== '' && price < Number(state.specPriceMin)) return false;
      if (state.specPriceMax !== '' && price > Number(state.specPriceMax)) return false;
    }
    return true;
  });
  const getSortPrice = (item) => {
    const rawPrice = item.price_label ?? item.display_price ?? item.price ?? '';
    const match = String(rawPrice).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    return match ? Number(match[0]) : Number.POSITIVE_INFINITY;
  };
  list.sort((a, b) => {
    if (state.marketplaceSort === 'low' || state.marketplaceSort === 'high') {
      const priceA = getSortPrice(a);
      const priceB = getSortPrice(b);
      const hasPriceA = Number.isFinite(priceA);
      const hasPriceB = Number.isFinite(priceB);
      if (hasPriceA !== hasPriceB) return hasPriceA ? -1 : 1;
      if (!hasPriceA) return 0;
      return state.marketplaceSort === 'low' ? priceA - priceB : priceB - priceA;
    }
    if (state.searchTerm) {
      const closer = productSearchRank(a, state.searchTerm) - productSearchRank(b, state.searchTerm);
      if (closer) return closer;
    }
    // The home shelf shows the most viewed first; category pages and search stay newest first (Note.md 13.48).
    if (!state.searchTerm && document.querySelector('.view.active')?.id !== 'view-category') {
      const seen = (Number(b.view_count) || 0) - (Number(a.view_count) || 0);
      if (seen) return seen;
    }
    return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
  });
  // A stable sort: films that match as well keep the order chosen above.
  if (rankScreen) list.sort((a, b) => screenScore(b) - screenScore(a));
  // Refresh renders cached listings first, then fresh ones. Only touch the DOM when
  // the markup actually changed so cards and images do not flash or jump.
  // Category pages show the results in pages of CATEGORY_PAGE_SIZE with a "show more" button.
  const inCategoryView = document.querySelector('.view.active')?.id === 'view-category';
  // New filters/sort/route start again at the first 20.
  const filterSignature = [state.productsWantedKey, state.searchTerm, inCategoryView, Boolean(state.categoryUnsortedOnly), state.activeCondition, state.activePriceType, state.activeSubcategory, state.activeDetailType, JSON.stringify(state.activeSpecFilters || {}), rankScreen && JSON.stringify(state.screenPick, (key, value) => value instanceof Set ? [...value] : value), state.activeLocation, state.activeLocationDistrict, state.specPriceMin, state.specPriceMax, state.marketplaceSort].join('|');
  if (filterSignature !== state.productFilterSignature) {
    state.productFilterSignature = filterSignature;
    if (!state.restoreCategoryVisibleCount) state.categoryVisibleCount = PRODUCT_PAGE_SIZE;
  }
  const screenValue = screenSubcategory();
  const splitScreen = !inCategoryView && !state.searchTerm && state.activeSubcategory === 'all' && state.activeDetailType === 'all' && !adminRemoved.has(screenValue);
  const isScreen = item => item.listing_type === 'product' && inferMarketplaceSubcategory(item) === screenValue;
  const screenItems = splitScreen ? list.filter(isScreen).sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)) : [];
  const shelfList = screenItems.length ? list.filter(item => !isScreen(item)) : list;
  const visibleList = shelfList.slice(0, state.categoryVisibleCount || PRODUCT_PAGE_SIZE);
  state.productListTotal = shelfList.length;
  const moreButton = $('categoryShowMore');
  if (moreButton) moreButton.hidden = true;
  $('productGrid').classList.toggle('is-system-sale-category', Boolean(inCategoryView && state.activeCategory === 'systems'));
  const productGridHtml = visibleList.map(marketplaceCard).join('');
  if (productGridHtml !== state.lastProductGridHtml) {
    const previous = state.lastProductGridHtml || '';
    const grid = $('productGrid');
    if (previous && productGridHtml.startsWith(previous) && grid.children.length) {
      // Scrolled for more: add only the new cards (existing cards and images stay put).
      const before = grid.children.length;
      grid.insertAdjacentHTML('beforeend', productGridHtml.slice(previous.length));
      [...grid.children].slice(before).forEach((card) => card.classList.add('cd-enter'));
    } else {
      grid.innerHTML = productGridHtml;
    }
    state.lastProductGridHtml = productGridHtml;
  }
  placeScreenBlock(screenItems, screenValue, shelfList.length);
  renderScreenBar();
  markScreenMatches(visibleList);
  updateProductGridFooter();
  window.HoutlySignboard?.syncProducts();
  const categoryCount=$('categoryResultCount');
  const visibleResultCount = list.length;
  if(categoryCount && document.querySelector('.view.active')?.id==='view-category') {
    const place=state.activeSubcategory==='all'?'ទំនិញទាំងអស់':window.HoutlySignboard?.nameOfCategory?.(state.activeSubcategory)||state.activeSubcategory;
    categoryCount.innerHTML='<span>'+(visibleResultCount?'1–'+visibleList.length+' ក្នុង ':'')+visibleResultCount+' លទ្ធផល</span> · <b>'+esc(place)+'</b>'+(state.searchTerm?' · <b data-user-content>«'+esc(state.searchTerm)+'»</b>':'');
  }
  updateMarketplaceSubcategoryCounts();
  renderMarketplaceSubcategoryFilters();
  renderCategoryFilters();
  renderCategoryActiveFilters(list.length);
  const filterDone = document.querySelector('#view-category .filter-drawer-done');
  if (filterDone) filterDone.textContent = `មើល ${list.length} មុខ`;
  $('emptyHome').classList.toggle('hidden', list.length > 0);
  $('productGrid').classList.toggle('hidden', shelfList.length === 0);

  $('skeletonGrid').classList.add('hidden');
  
}

/* Infinite scroll: show 20 more when the end of the grid comes into view; on
   the home feed, fetch the next page from the server when the loaded list runs out. */
function updateProductGridFooter() {
  const grid = $('productGrid');
  const shown = grid && !grid.classList.contains('hidden') ? shelfCardCount(grid) : 0;
  const total = state.productListTotal || 0;
  const end = $('productGridEnd');
  if (end) end.hidden = !(shown > PRODUCT_PAGE_SIZE && shown >= total && !state.listingsHasMore && !state.listingsLoadingMore);
  const more = $('productLoadMore');
  if (more) more.hidden = !state.listingsLoadingMore;
}

async function showMoreProducts() {
  const grid = $('productGrid');
  if (!grid || grid.classList.contains('hidden') || !$('skeletonGrid')?.classList.contains('hidden')) return;
  const shown = shelfCardCount(grid);
  if (shown < (state.productListTotal || 0)) {
    state.categoryVisibleCount = shown + PRODUCT_PAGE_SIZE;
    renderProducts();
    return;
  }
  if (!state.listingsHasMore || state.listingsLoadingMore || !state.listingsMoreParams) return;
  const key = state.lastRenderedProductsKey;
  const params = new URLSearchParams(state.listingsMoreParams);
  params.set('offset', String(state.listingsNextOffset || 0));
  state.listingsLoadingMore = true;
  updateProductGridFooter();
  try {
    const page = await api('/api/marketplace/listings?' + params.toString());
    if (key !== state.lastRenderedProductsKey) return;
    const rows = Array.isArray(page.data) ? page.data : [];
    const seen = new Set(state.products.map((item) => (item.listing_type || 'product') + ':' + item.id));
    const fresh = rows.filter((item) => !seen.has((item.listing_type || 'product') + ':' + item.id));
    state.listingsNextOffset = (state.listingsNextOffset || 0) + 50;
    state.listingsHasMore = rows.length >= 50 && fresh.length > 0;
    if (fresh.length) {
      state.products = [...state.products, ...fresh];
      state.productsCacheByKey?.set(key, { savedAt: Date.now(), data: state.products, hasMore: state.listingsHasMore, nextOffset: state.listingsNextOffset });
      state.categoryVisibleCount = shelfCardCount(grid) + PRODUCT_PAGE_SIZE;
      renderProducts();
    }
  } catch (error) {
    console.warn('Could not load more listings:', error.message);
    state.listingsHasMore = false;
  } finally {
    state.listingsLoadingMore = false;
    updateProductGridFooter();
  }
}

function initProductInfiniteScroll() {
  const sentinel = $('productGridSentinel');
  if (!sentinel || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) void showMoreProducts();
  }, { rootMargin: '0px 0px 700px 0px' });
  observer.observe(sentinel);
  // After each batch, keep filling if the sentinel is still on screen (tall screens).
  const nearEnd = () => sentinel.getBoundingClientRect().top < window.innerHeight + 700;
  new MutationObserver(() => {
    if (nearEnd()) requestAnimationFrame(() => void showMoreProducts());
  }).observe($('productGrid'), { childList: true, attributes: true, attributeFilter: ['class'] });
  // Backup for when the sentinel stays in view (the observer only fires on enter).
  let scrollTimer = null;
  window.addEventListener('scroll', () => {
    if (scrollTimer) return;
    scrollTimer = setTimeout(() => { scrollTimer = null; if (nearEnd()) void showMoreProducts(); }, 150);
  }, { passive: true });
}

function setSelectedMarketplaceCard(type, id) {
  const grid = $('productGrid');
  if (!grid) return;
  const targetId = String(id ?? '');
  const targetType = String(type || 'product');
  grid.querySelectorAll('.cd, .hc').forEach(card => {
    const action = card.querySelector('[data-action="view"],[data-action="view-listing"]');
    const matches = action &&
      String(action.dataset.id || '') === targetId &&
      (targetType === 'product'
        ? action.dataset.action === 'view'
        : action.dataset.action === 'view-listing' && String(action.dataset.type || '') === targetType);
    card.classList.toggle('is-selected', Boolean(matches));
  });
}

function onProductCardClick(e) {
  const copyId=e.target.closest('[data-copy-product-code]');
  if(copyId){e.preventDefault();e.stopPropagation();void copyProductCode(copyId);return;}
  const listingHeart = e.target.closest('[data-action="save-listing"]');
  if (listingHeart) { e.preventDefault(); e.stopPropagation(); void toggleSave(listingHeart.dataset.saveType, listingHeart.dataset.saveId, listingHeart).catch(() => {}); return; }
  const heart = e.target.closest('[data-action="save"]');
  if (heart) { e.preventDefault(); e.stopPropagation(); Promise.resolve(saveAction(heart.dataset.id, heart)); return; }
  const view = e.target.closest('[data-action="view"]');
  if (view) void openProduct(view.dataset.id, { sourceElement: view });
}

async function loadProducts(options = {}) {
  const grid = $('productGrid');
  const emptyHome = $('emptyHome');
  const skeleton = $('skeletonGrid');

  const params = new URLSearchParams({ limit: '50', type: 'product' });
  const pageSize = 50;
  // A search filters this same full list on the page (productSearchRank), so it needs no request of its own.
  params.set('category', state.activeCategory !== 'all' ? state.activeCategory : 'computer_accessories');
  if (state.activeListingType === 'real_estate') params.set('property_type', state.activeSubcategory || 'all');

  const cacheKey = params.toString();

  // Real data only: on a page load we wait for the server behind the page's soft blocks
  // (no old cached list that later swaps). Results fetched moments ago in this
  // visit (home <-> category) are still current, so they show at once.
  const FRESH_MS = 60 * 1000;
  const memory = state.productsCacheByKey?.get(cacheKey);
  const memoryIsFresh = Boolean(memory && Date.now() - memory.savedAt < FRESH_MS && memory.data.length);
  const alreadyShowingThisList = state.lastRenderedProductsKey === cacheKey && state.products.length > 0 && !grid.classList.contains('hidden');
  if (!options.force && memoryIsFresh) {
    // A slower request for other filters must not overwrite what we show now.
    state.productsAbortController?.abort();
    state.productsAbortController = null;
    state.productsPendingCacheKey = null;
    state.productsRequestId++;
    $('skeletonGrid').classList.add('hidden');
    grid.setAttribute('aria-busy', 'false');
    state.productsWantedKey = cacheKey;
    // Same server list (e.g. only the sub-category or a filter changed): re-filter what is on screen.
    if (alreadyShowingThisList) requestAnimationFrame(() => { if (state.productsWantedKey === cacheKey) renderProducts(); });
    if (!alreadyShowingThisList) {
      // Render after the route switch finishes (leaving a category page calls this before the home view is active).
      requestAnimationFrame(() => {
        if (state.productsWantedKey !== cacheKey) return;
        state.products = memory.data;
        state.listingsHasMore = Boolean(memory.hasMore);
        state.listingsMoreParams = memory.hasMore ? cacheKey : null;
        state.listingsNextOffset = memory.nextOffset || 50;
        grid.classList.add('is-revalidating');
        renderProducts();
        syncHomeHeroImagesFromProducts();
        state.lastRenderedProductsKey = cacheKey;
      });
    }
    return;
  }
  state.productsWantedKey = cacheKey;
  // A forced refresh must replace an in-flight request for the same filters too.
  if (!options.force && state.productsPendingCacheKey === cacheKey) return state.productsLoading;

  // Stop an older listing request as soon as a newer filter, forced refresh or route replaces it.
  state.productsAbortController?.abort();
  const controller = new AbortController();
  state.productsAbortController = controller;
  state.productsPendingCacheKey = cacheKey;
  let loaded;
  state.productsLoading = new Promise(done => { loaded = done; });
  const requestId = ++state.productsRequestId;

  const requestWithTimeout = (url) => {
    let timeoutId;
    const timeoutPromise = new Promise((_, reject) => {
      timeoutId = window.setTimeout(() => {
        const error = new Error('Marketplace listings request timed out after 20 seconds');
        error.code = 'MARKETPLACE_TIMEOUT';
        reject(error);
        controller.abort();
      }, 20000);
    });
    return Promise.race([api(url, { signal: controller.signal }), timeoutPromise])
      .finally(() => window.clearTimeout(timeoutId));
  };

  const ensureCurrentRequest = () => {
    if (requestId !== state.productsRequestId) {
      const error = new Error('Marketplace listings request was superseded');
      error.code = 'REQUEST_SUPERSEDED';
      throw error;
    }
  };

  grid.setAttribute('aria-busy', 'true');
  if (alreadyShowingThisList) {
    // Products are on screen: revalidate silently. Later renders must not replay the entrance animation.
    skeleton.classList.add('hidden');
    grid.classList.add('is-revalidating');
    renderProducts();
  } else {
    // Nothing to show yet for these filters: show the skeleton once; the first real render animates in.
    grid.classList.add('hidden');
    grid.classList.remove('is-revalidating');
    emptyHome.classList.add('hidden');
    skeleton.classList.remove('hidden');
  }

  let hasError = false;
  // Declared outside try so the catch block can keep partially loaded pages.
  let loadedListings = [];
  try {
    if (state.activeListingType === 'product') {
      for (let offset = 0; offset < 5000; offset += pageSize) {
        const pageParams = new URLSearchParams(params);
        pageParams.set('offset', String(offset));
        const url = '/api/marketplace/listings?' + pageParams.toString();
        // The first page of a category was already asked for by the start script (index.html); it is used once.
        const early = window.__houtlyList?.url === url && Date.now() - window.__houtlyList.at < 20000 ? window.__houtlyList.data : null;
        if (early) window.__houtlyList = null;
        const page = (early && await early) || await requestWithTimeout(url);
        ensureCurrentRequest();
        const rows = Array.isArray(page.data) ? page.data : [];
        loadedListings.push(...rows);

        // Reveal each completed page immediately instead of waiting for every page.
        if (rows.length) {
          state.products = loadedListings;
          renderProducts();
          syncHomeHeroImagesFromProducts();
          state.lastRenderedProductsKey = cacheKey;
          // Page 2+ re-renders the grid: keep cards still instead of animating them all again.
          grid.classList.add('is-revalidating');
        }
        if (rows.length < pageSize) break;
      }
    } else {
      const res = await requestWithTimeout('/api/marketplace/listings?' + cacheKey);
      ensureCurrentRequest();
      loadedListings = Array.isArray(res.data) ? res.data : [];
    }

    state.products = loadedListings;
    // Product listings are fetched in full above; the mixed home feed is paged on scroll.
    state.listingsMoreParams = state.activeListingType === 'product' ? null : cacheKey;
    state.listingsNextOffset = 50;
    state.listingsHasMore = state.activeListingType !== 'product' && loadedListings.length >= 50;
    state.productsCacheByKey ||= new Map();
    state.productsCacheByKey.set(cacheKey, { savedAt: Date.now(), data: loadedListings, hasMore: state.listingsHasMore, nextOffset: state.listingsNextOffset });
    if (state.productsCacheByKey.size > 12) state.productsCacheByKey.delete(state.productsCacheByKey.keys().next().value);
    try { sessionStorage.removeItem('houtly.marketplace.products.v1'); } catch {}

    if (typeof state.productsEmptyHomeOriginal === 'string') {
      emptyHome.innerHTML = state.productsEmptyHomeOriginal;
    }
    renderProducts();
    syncHomeHeroImagesFromProducts();
    state.lastRenderedProductsKey = cacheKey;
    grid.classList.add('is-revalidating');
  } catch (error) {
    if (requestId !== state.productsRequestId || error?.code === 'REQUEST_SUPERSEDED') {
      console.debug('Marketplace listings request superseded:', requestId);
    } else if (loadedListings.length > 0) {
      // Keep already-rendered products visible if a later page fails.
      state.products = loadedListings;
      renderProducts();
      syncHomeHeroImagesFromProducts();
      console.warn('Marketplace listings partially loaded:', error);
    } else {
      hasError = true;
      if (typeof state.productsEmptyHomeOriginal !== 'string') {
        state.productsEmptyHomeOriginal = emptyHome.innerHTML;
      }
      emptyHome.innerHTML = '<div class="marketplace-load-error" role="alert"><h3>មិនអាចទាញយកផលិតផលបានទេ</h3><p></p><button type="button" class="btn btn-primary" data-marketplace-retry>ព្យាយាមម្តងទៀត</button></div>';
      const message = error?.code === 'MARKETPLACE_TIMEOUT'
        ? 'ការភ្ជាប់ចំណាយពេលលើស 20 វិនាទី។ សូមពិនិត្យអ៊ីនធឺណិត រួចព្យាយាមម្តងទៀត។'
        : 'មានបញ្ហាក្នុងការទាញយកទិន្នន័យ។ សូមព្យាយាមម្តងទៀត។';
      const errorMessage = emptyHome.querySelector('.marketplace-load-error p');
      if (errorMessage) errorMessage.textContent = message;
      emptyHome.querySelector('[data-marketplace-retry]')?.addEventListener('click', () => {
        void loadProducts();
      }, { once: true });
      grid.classList.add('hidden');
      emptyHome.classList.remove('hidden');
    }
  } finally {
    loaded();
    // Only the newest request may change loading UI or release the pending cache key.
    if (requestId === state.productsRequestId) {
      skeleton.classList.add('hidden');
      grid.setAttribute('aria-busy', 'false');
      if (hasError) {
        grid.classList.add('hidden');
        emptyHome.classList.remove('hidden');
      } else if (!state.products.length && !(state.productListTotal > 0)) {
        emptyHome.classList.remove('hidden');
      }
      if (state.productsPendingCacheKey === cacheKey) {
        state.productsPendingCacheKey = null;
      }
      if (state.productsAbortController === controller) {
        state.productsAbortController = null;
      }
    }
  }
}
function syncHomeHeroImagesFromProducts() {
  const root = $('homeTopCarousel');
  if (!root || root.hidden) return;

  const configured = Array.isArray(state.siteBranding.heroImages) ? state.siteBranding.heroImages : [];
  const slides = Array.from(root.querySelectorAll('.home-hero-slide'));
  const resolved = [];

  slides.forEach((slide, index) => {
    const target = slide.querySelector('img');
    if (!target) return;

    const item = configured[index];
    const configuredUrl = typeof item === 'string' ? item : (item?.url || item?.image_url || '');
    // An empty place is skipped; with no picture at all the drawn shop banner shows.
    if (!configuredUrl) { if (configured.some(entry => entry?.url)) target.removeAttribute('src'); return; }
    const imageUrl = configuredUrl;

    // Re-assigning the same URL restarts decoding and makes the banner blink.
    if (target.getAttribute('src') !== imageUrl) target.src = imageUrl;
    resolved[index] = imageUrl;
    if (item && typeof item === 'object' && item.alt) target.alt = String(item.alt);
  });
  try { localStorage.setItem(HERO_CACHE_KEY, JSON.stringify(resolved)); } catch {}
  root.dispatchEvent(new Event('hero:sync'));
}

// Show the last banner images immediately on refresh instead of flashing the
// placeholder artwork and then swapping to the real banner a moment later.
const HERO_CACHE_KEY = 'houtly.hero.images.v1';
(function restoreCachedHeroImages() {
  try {
    const urls = JSON.parse(localStorage.getItem(HERO_CACHE_KEY) || '[]');
    if (!Array.isArray(urls)) return;
    document.querySelectorAll('#homeTopCarousel .home-hero-slide img').forEach((img, index) => {
      const url = urls[index];
      if (typeof url === 'string' && /^(https?:|\/|data:image\/)/.test(url) && img.getAttribute('src') !== url) img.src = url;
    });
  } catch {}
})();

function renderCategoryNotFound(category, subcategory='') {
 const root=$('marketplaceCategoryPage');
 const mount=$('categoryViewMount');
 const layout=document.querySelector('#view-home > .home-layout-shell') || mount?.querySelector('.home-layout-shell');
 if(root && layout && mount){ mount.append(root,layout); root.hidden=false; }
 if(!root) return;
 if(layout) layout.hidden=true;
 document.querySelector('#view-category .category-page-breadcrumb')?.setAttribute('hidden','');
 $('categoryResultsBar')?.setAttribute('hidden','');
 $('categorySubcategoryTiles')?.setAttribute('hidden','');
 const error=$('categoryNotFound');
 if(error){ error.hidden=false; error.textContent='រកមិនឃើញប្រភេទឬផ្នែករងនេះទេ។ សូមពិនិត្យតំណភ្ជាប់ ឬត្រឡប់ទៅទំព័រដើម។'; }
 void showView('category',{fromHistory:true,preserveScroll:true});
}
// Top row of main categories for category pages.
function mainCategoryChipsHtml(active) {
  const order = ['computer_accessories'];
  // Show all current main categories; add the overflow link only when the list grows beyond the layout limit.
  const maxVisible = 10;
  const visibleOrder = order.slice(0, maxVisible);
  if (order.includes(active) && !visibleOrder.includes(active)) visibleOrder[visibleOrder.length - 1] = active;
  const images = state.siteBranding?.categoryImages || {};
  const chipVisual = (id, icon) => images[id]
    ? '<span class="category-subcategory-icon has-image"><img src="' + esc(images[id]) + '" alt="" loading="lazy"></span>'
    : (icon ? '<span class="category-subcategory-icon">' + icon + '</span>' : '');
  const tiles = visibleOrder.map(id => {
      const m = MARKETPLACE_TAXONOMY[id]; if (!m) return '';
    const on = id === active;
    return '<button type="button" class="category-subcategory-tile category-main-tile' + (on ? ' active' : '') + (images[id] ? ' has-image' : '') + '" data-category="' + esc(id) + '" aria-pressed="' + on + '">' + chipVisual(id, m.icon) + '<span>' + esc(marketplaceUiText(m.label_km || m.title)) + '</span></button>';
  }).join('');
  const viewAll = order.length > maxVisible
    ? '<a href="#categoryDrawer" class="category-view-all" data-cat-drawer aria-haspopup="dialog" aria-label="' + esc(marketplaceUiText('មើលទាំងអស់')) + '">' + esc(marketplaceUiText('មើលទាំងអស់')) + '</a>'
    : '';
  return tiles + viewAll;
}
// Re-draw the main category chips only when category photos change (config load / admin edit).
function refreshMainCategoryChips() {
  const tiles = $('categorySubcategoryTiles');
  if (!tiles || tiles.hidden || !tiles.querySelector('.category-main-tile')) return;
  const active = state.activeCategory;
  if (!active) return;
  const html = mainCategoryChipsHtml(active);
  if (tiles.innerHTML !== html) tiles.innerHTML = html;
}
// Category drawer («មើលទាំងអស់ →» on home and «ប្រភេទ» in the phone bar): «all goods» as a line, then every category as a picture tile (no counts).
function renderCategoryDrawer() {
  const root = $('categoryDrawerGrid'); if (!root) return;
  const onCategory = $('view-category')?.classList.contains('active');
  const current = sub => onCategory && (state.activeSubcategory || 'all') === sub ? ' aria-current="page"' : '';
  const cell = (sub, art, name) => {
    return `<button type="button" class="hc-drawer-cell" data-cat-drawer-go="computer_accessories" data-cat-drawer-sub="${esc(sub)}"${current(sub)}><span class="hc-drawer-art" aria-hidden="true">${art}</span><span class="hc-drawer-name">${name}</span></button>`;
  };
  root.innerHTML = '<div class="hc-drawer-nav"><button type="button" data-cat-drawer-home>' + ic('chevronLeft', 18) + '<span>ទំព័រដើម</span></button>'
    + `<button type="button" data-cat-drawer-go="computer_accessories" data-cat-drawer-sub="all"${current('all')}><span>ទំនិញទាំងអស់</span>${ic('chevronRight', 18)}</button></div>`
    + (window.HoutlySignboard?.categories?.() || []).map(item => cell(item.value, item.art, item.name)).join('');
}
// Phone «តម្រង»: the filter sidebar slides in as a side drawer (same look as the cart panel).
let categoryFilterDrawerRelease = null;
// Drawer motion: one duration for open and close; the drawer stays mounted until its exit animation ends.
const DRAWER_MOTION_MS = 260;
const prefersReducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
let categoryFilterDrawerTimer = 0;
function openCategoryFilterDrawer() {
  const view = $('view-category'); if (!view) return;
  // Re-opened while it was still sliding out: cancel the close instead of starting a second motion.
  if (view.classList.contains('filter-drawer-closing')) {
    clearTimeout(categoryFilterDrawerTimer);
    view.classList.remove('filter-drawer-closing');
  } else if (view.classList.contains('filter-drawer-open')) return;
  // filter-drawer-seen stays on: it turns off the finished entrance animation so the drawer can sit above the bottom bar.
  view.classList.add('category-filters-open', 'filter-drawer-open', 'filter-drawer-seen');
  $('categoryFilterToggle')?.setAttribute('aria-expanded', 'true');
  syncBodyScrollLock();
  if (!categoryFilterDrawerRelease) categoryFilterDrawerRelease = overlayBackGuard(closeCategoryFilterDrawer);  // phone Back closes it
}
function closeCategoryFilterDrawer({ immediate = false } = {}) {
  const view = $('view-category');
  if (!view?.classList.contains('filter-drawer-open')) return;
  $('categoryFilterToggle')?.setAttribute('aria-expanded', 'false');
  const release = categoryFilterDrawerRelease; categoryFilterDrawerRelease = null; release?.();
  const finish = () => {
    clearTimeout(categoryFilterDrawerTimer);
    view.classList.remove('category-filters-open', 'filter-drawer-open', 'filter-drawer-closing');
    syncBodyScrollLock();
  };
  if (immediate || prefersReducedMotion() || view.classList.contains('filter-drawer-closing')) { if (immediate || prefersReducedMotion()) finish(); return; }
  view.classList.add('filter-drawer-closing');   // slide out + backdrop fade, then unmount
  categoryFilterDrawerTimer = setTimeout(finish, DRAWER_MOTION_MS);
}
// Leaving the page (link, search, bottom bar) must never leave the drawer open or the page scroll locked.
window.addEventListener('hashchange', () => closeCategoryFilterDrawer({ immediate: true }));
let categoryDrawerRelease = null;
function openCategoryDrawer() {
  renderCategoryDrawer();
  openModal('categoryDrawer');
  categoryDrawerRelease = overlayBackGuard(closeCategoryDrawer);  // phone Back closes the panel
}
function closeCategoryDrawer() {
  closeModal('categoryDrawer');
  const release = categoryDrawerRelease; categoryDrawerRelease = null; release?.();
}
document.addEventListener('click', event => {
  const t = event.target;
  if (t.closest?.('[data-cat-drawer]')) { event.preventDefault(); openCategoryDrawer(); return; }
  const drawer = $('categoryDrawer');
  if (!drawer || !drawer.contains(t)) return;
  if (t === drawer || t.closest('[data-close-cat-drawer]')) { closeCategoryDrawer(); return; }
  const go = t.closest('[data-cat-drawer-go], [data-cat-drawer-home]');
  if (!go) return;
  const id = go.dataset.catDrawerGo, sub = go.dataset.catDrawerSub || 'all';
  if (!id && $('view-home')?.classList.contains('active')) { closeCategoryDrawer(); return; }
  const release = categoryDrawerRelease; categoryDrawerRelease = null;
  if (!release) return;  // a second tap while the page is opening
  release();
  // The page opens behind the panel and the panel leaves after it, so the old page never shows in between.
  setTimeout(() => { if (id) openCategoryPage(id, sub); else leaveCategoryPage(); requestAnimationFrame(() => closeModal('categoryDrawer')); }, 60);
});

// Phone header is one short row since the search box opens from an icon (2026-12-21), so it no longer
// hides while scrolling (hiding it left an empty pink sign). Kept as a function: older callers still call it.
function syncHomeHeader() {
  document.querySelector('body > header.hd')?.classList.remove('is-compact');
}
(() => {
  let ticking = false;
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; syncHomeHeader(); }); } }, { passive: true });
  window.matchMedia('(max-width: 640px)').addEventListener?.('change', () => syncHomeHeader(true));
})();

// «ត្រឡប់ទៅខាងលើ»: appears after scrolling down a screen or so.
(() => {
  const btn = $('backToTop'); if (!btn) return;
  let ticking = false;
  const footer = document.querySelector('body > footer'), phone = window.matchMedia('(max-width: 767px)');
  // Phones: stay above the footer, so the button never covers the address.
  const lift = () => { const bar = $('mobileMarketNav')?.getBoundingClientRect().top || window.innerHeight; btn.style.marginBottom = phone.matches && footer?.offsetHeight ? Math.max(0, Math.round(bar - footer.getBoundingClientRect().top)) + 'px' : ''; };
  const sync = () => { ticking = false; lift(); const show = window.scrollY > Math.max(500, window.innerHeight * 0.8); btn.classList.toggle('is-shown', show); btn.tabIndex = show ? 0 : -1; };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  sync();
})();

function renderCategoryPage(category) {
 const root=$('marketplaceCategoryPage');
 if(!root) return;
 const meta=MARKETPLACE_TAXONOMY[category];
 const selected=resolveMarketplaceSubcategory(category,state.activeSubcategory);
 if(!meta || !selected){ renderCategoryNotFound(category,state.activeSubcategory); return; }
 root.hidden=false;
 document.querySelector('#view-category .category-page-breadcrumb')?.removeAttribute('hidden');
 placeCategoryPath();
 $('view-category')?.classList.toggle('is-subcategory-page',selected.value!=='all');
 
 const error=$('categoryNotFound'); if(error) error.hidden=true;
 
 const selectedName=window.HoutlySignboard?.nameOfCategory?.(selected.value)||selected.label;
 const crumbCategory=$('categoryPageBreadcrumb');
 crumbCategory.textContent=meta.label_km || meta.title; crumbCategory.dataset.category=category;
 crumbCategory.setAttribute('aria-current',selected.value==='all'?'page':'false');
 const crumbSub=$('categoryPageBreadcrumbSub');
 if(crumbSub){ crumbSub.textContent=selected.value==='all'?'':selectedName; crumbSub.hidden=selected.value==='all'; crumbSub.dataset.category=category; crumbSub.dataset.categorySub=selected.value; crumbSub.setAttribute('aria-current',selected.value!=='all'?'page':'false'); }
 const crumbSeparator=$('categoryPageBreadcrumbSeparator'); if(crumbSeparator) crumbSeparator.hidden=selected.value==='all';
 
 const tiles=$('categorySubcategoryTiles');
 if(tiles) tiles.hidden=true;
 renderCategoryNav();
 const subFilter=$('categorySubFilter');
 if(subFilter){
   const items=[{value:'all',label:'ទាំងអស់'},...getMarketplaceSubcategories(category).filter(item => !adminRemoved.has(item.value) || item.value === selected.value)];
   subFilter.innerHTML='<h3>ប្រភេទរង</h3>'+items.map(item=>'<button type="button" class="store-filter-link category-sub-link'+(item.value===selected.value?' active':'')+'" data-category="'+esc(category)+'" data-category-sub="'+esc(item.value)+'" aria-pressed="'+(item.value===selected.value)+'"><span>'+esc(item.label)+'</span><small class="chip-count" data-chip-count="'+esc(item.value)+'"></small></button>').join('');
   subFilter.hidden=false;
 }
 const pageIcon=$('categoryPageIcon'); if(pageIcon) pageIcon.innerHTML=meta.icon||'';
 const pageDescription=$('categoryPageDescription'); if(pageDescription){ pageDescription.dataset.base=String(meta.description||''); pageDescription.textContent=pageDescription.dataset.base; }
 const resultsBar=$('categoryResultsBar'); if(resultsBar) resultsBar.hidden=false;
 const resultsTitle=$('categoryResultsTitle'); if(resultsTitle) resultsTitle.textContent=selected.value==='all'?'ទំនិញទាំងអស់':selectedName;
 const sortSelect=$('categorySortSelect'); if(sortSelect) sortSelect.value=state.marketplaceSort||'newest';
 document.querySelectorAll('[data-price-type-filter]').forEach(input => { input.checked = input.value === (state.activePriceType || 'all'); });
 updateMarketplaceCategoryHeading();
 document.querySelectorAll('[data-category]').forEach(button=>{
   const sameCategory=button.dataset.category===category;
   const isSub=button.hasAttribute('data-category-sub');
   const isSelected=isSub ? (sameCategory && button.dataset.categorySub===selected.value) : sameCategory;
   button.classList.toggle('active',isSelected);
   const checkbox=button.classList.contains('category-checkbox-option') ? document.getElementById('category-'+button.dataset.category+'-'+button.dataset.categorySub) : null;
   if(checkbox) checkbox.checked=isSelected;
 });
 document.querySelectorAll('[data-property-type]').forEach(button=>button.classList.toggle('active',button.dataset.propertyType===(category==='property'?state.activeSubcategory:'all')));
 renderMarketplaceSubcategoryFilters();
}
function openCategoryPage(category, subcategory='all', options={}) {
 const selected=resolveMarketplaceSubcategory(category,subcategory);
 if(!MARKETPLACE_TAXONOMY[category] || !selected){ renderCategoryNotFound(category,subcategory); return; }
 // Another category on the open page is the same page: Back leaves it instead of walking through every choice.
 const samePage=document.querySelector('.view.active')?.id==='view-category';
 state.categoryUnsortedOnly=false; state.activeSpecFilters={}; state.activeDetailType=options.detailType||'all'; state.specPriceMin=''; state.specPriceMax=''; state.activeLocation=''; state.activeLocationDistrict=''; state.categoryVisibleCount=CATEGORY_PAGE_SIZE;
 state.activeCategory=category; state.activeSubcategory=selected.value;
  if (!options.restoreSnapshot) state.screenPick = emptyScreenPick();
  state.activeCondition='all'; state.categoryStatus='all'; state.activePriceType='all'; state.activeListingType=category==='property'?'real_estate':'product'; state.searchTerm='';
 const restoredCategoryState = restoreCategoryRouteState(options.restoreSnapshot, category, selected.value);
 state.restoreCategoryVisibleCount = restoredCategoryState;
 if($('searchInput')) $('searchInput').value=state.searchTerm;
 const root=$('marketplaceCategoryPage'); const mount=$('categoryViewMount');
 const layout=document.querySelector('#view-home > .home-layout-shell') || mount?.querySelector('.home-layout-shell');
 if(root && layout && mount){ mount.append(root,layout); root.hidden=false; layout.hidden=false; }
 renderCategoryPage(category);
 state.categoryTypesClosed=false;
 // Already on this page: only the products change. No page entrance, no jump to the top (owner 2026-12-23).
 if(samePage){ closeDropdowns(); if(window.scrollY>window.innerHeight) window.scrollTo({top:0,behavior:'instant'}); }
 else void showView('category',{fromHistory:true,preserveScroll:options.preserveScroll===true});
 const canonicalRoute=categoryRoute(category,selected.value);
 if(!options.fromHistory) syncAppRoute(canonicalRoute,{replace:samePage});
 else if(appRouteFromLocation()!==canonicalRoute) syncAppRoute(canonicalRoute,{replace:true});
 syncSeoHead();
 // The whole shop list is on the page already, so the new category shows in this same frame.
 if(samePage && state.products.length) renderProducts();
 const categoryLoad = loadProducts();
 if (restoredCategoryState && options.restoreSnapshot) {
   Promise.resolve(categoryLoad).then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
     renderProducts();
     state.restoreCategoryVisibleCount = false;
     restoreRouteScroll(options.restoreSnapshot);
   })));
 } else state.restoreCategoryVisibleCount = false;
 return categoryLoad;
}
function leaveCategoryPage(options={}) {
 if(!options.fromHistory) syncAppRoute('home');
 void showView('home',{fromHistory:true,preserveScroll:options.preserveScroll===true});
}
function updateMarketplaceCategoryHeading() {
  const titles = {
    all: 'ប្រភេទទាំងអស់',
    product: 'ប្រភេទផលិតផល',
    job: 'ប្រភេទការងារ',
    real_estate: 'ប្រភេទអចលនទ្រព្យ'
  };
  const heading = $('marketplaceCategoryHeading');
  if (heading) heading.textContent = titles[state.activeListingType] || titles.all;
  document.querySelectorAll('[data-marketplace-category-group]').forEach((group) => {
    group.hidden = state.activeListingType === 'all' || group.dataset.marketplaceCategoryGroup !== state.activeListingType;
  });
}

function setCategory(category) {
  state.activeSpecFilters = {};
  state.activeSubcategory = 'all';
  state.activeDetailType = 'all';
  state.specPriceMin = '';
  state.specPriceMax = '';
  state.activeCategory = category;
  if (category !== 'all') state.activeListingType = 'product';
  document.querySelector('.home-top-sections')?.classList.remove('is-category-hidden');
  document.querySelector('.home-layout-shell')?.classList.remove('is-category-results');
  $('marketplaceCategoryPage')?.setAttribute('hidden','');
  updateMarketplaceCategoryHeading();
  document.querySelectorAll('[data-category]').forEach((b) => b.classList.toggle('active', b.dataset.category === category));
  document.querySelectorAll('[data-listing-type]').forEach((b) => b.classList.toggle('active', b.dataset.listingType === state.activeListingType));
  void loadProducts();
}



// Stock is an availability flag: a product stays in stock until the seller marks it out of stock.
function isInStock(value, quantity = null) {
  const flag = value === undefined || value === null || value === '' ? true : Number(value) > 0;
  if (!flag) return false;
  return quantity === undefined || quantity === null || quantity === '' || Number(quantity) > 0;
}
// Optional counted stock: empty = unlimited.
function stockQuantityOf(item) {
  const q = item?.stock_quantity;
  return q === undefined || q === null || q === '' ? null : Number(q);
}
// Form value -> API value ('' means unlimited).
function stockQuantityPayload(value) {
  const v = String(value ?? '').trim();
  return v === '' ? null : Math.max(0, Math.floor(Number(v)) || 0);
}

// Buyer reviews: rating summary with bars, buyers' photos, filter, review cards with photos.
function reviewStars(value, size = 14) {
  const n = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
  return '<span class="rv-stars" aria-label="' + n + ' ក្នុង 5 ផ្កាយ" style="--rv-star:' + size + 'px">' + '★'.repeat(n) + '<span class="rv-stars-off">' + '★'.repeat(5 - n) + '</span></span>';
}
function renderProductReviewsSection(v, formHtml) {
  const reviews = Array.isArray(v.reviews) ? v.reviews : [];
  const total = Number(v.review_count || reviews.length || 0);
  const average = Number(v.rating || 0);
  const dist = Array.isArray(v.distribution) && v.distribution.length === 5 ? v.distribution : [1,2,3,4,5].map(n => reviews.filter(r => Number(r.rating) === n).length);
  const photos = reviews.flatMap(r => (r.images || []).map(url => ({ url, review: r })));
  const filter = state.reviewFilter || 'all';
  const shown = reviews.filter(r => filter === 'all' || (filter === 'photos' ? (r.images || []).length : Number(r.rating) === Number(filter)));
  const bars = [5,4,3,2,1].map(n => {
    const count = Number(dist[n - 1] || 0);
    const pct = total ? Math.round(count / total * 100) : 0;
    return '<button type="button" class="rv-bar' + (String(filter) === String(n) ? ' active' : '') + '" data-review-filter="' + n + '"><span>' + n + ' ★</span><i><b style="width:' + pct + '%"></b></i><small>' + count + '</small></button>';
  }).join('');
  const chips = [['all', 'ទាំងអស់', total], ['photos', 'មានរូបភាព', reviews.filter(r => (r.images || []).length).length]]
    .map(([key, label, count]) => '<button type="button" class="rv-chip' + (filter === key ? ' active' : '') + '" data-review-filter="' + key + '">' + (key === 'photos' ? ic('camera', 14) : '') + '<span>' + label + '</span><small>' + count + '</small></button>').join('');
  const card = r => {
    const name = String(r.buyer_name || 'អ្នកទិញ');
    const date = r.created_at ? new Date(r.created_at).toLocaleDateString('km-KH', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
    const imgs = (r.images || []).map((url, index) => '<button type="button" class="rv-photo" data-review-photo="' + esc(url) + '" data-review-id="' + esc(r.id || '') + '" data-photo-index="' + index + '"><img src="' + esc(url) + '" alt="រូបពីអ្នកទិញ" loading="lazy"></button>').join('');
    return '<article class="rv-card"><div class="rv-card-head"><span class="rv-avatar">' + esc(Array.from(name)[0] || 'អ') + '</span><div><b>' + esc(name) + '</b><div class="rv-card-meta">' + reviewStars(r.rating, 13) + (date ? '<time>' + esc(date) + '</time>' : '') + '<span class="rv-verified">' + ic('checkcircle', 12) + ' បានទិញ</span></div></div></div>' +
      (r.comment ? '<p class="rv-text">' + esc(r.comment) + '</p>' : '') + (imgs ? '<div class="rv-photos">' + imgs + '</div>' : '') + '</article>';
  };
  const list = shown.length ? shown.map(card).join('') : '<div class="rv-empty">' + ic('star', 26) + '<b>' + (total ? 'មិនមានការវាយតម្លៃតាមតម្រងនេះទេ' : 'មិនទាន់មានការវាយតម្លៃ') + '</b><p>' + (total ? 'សាកជ្រើសតម្រងផ្សេង។' : 'អ្នកទិញដំបូងគេ អាចចែករំលែកបទពិសោធន៍ និងរូបភាពនៅទីនេះ។') + '</p></div>';
  return '<section class="product-reviews rv-section" id="productReviews">' +
    '<div class="rv-head"><h2>ការវាយតម្លៃពីអ្នកទិញ</h2><span>' + total + ' ការវាយតម្លៃ</span></div>' +
    '<div class="rv-layout"><aside class="rv-summary"><div class="rv-score"><strong' + (average ? '' : ' class="is-empty"') + '>' + (average ? average.toFixed(1) : '0.0') + '</strong><div>' + reviewStars(average, 18) + '<small>ផ្អែកលើ ' + total + ' នាក់</small></div></div><div class="rv-bars">' + bars + '</div>' + formHtml + '</aside>' +
    '<div class="rv-main">' +
      (photos.length ? '<div class="rv-gallery"><b>រូបពីអ្នកទិញ <small>' + photos.length + '</small></b><div class="rv-gallery-strip">' + photos.slice(0, 12).map((p, index) => '<button type="button" class="rv-photo" data-review-photo="' + esc(p.url) + '" data-review-id="' + esc(p.review.id || '') + '" data-photo-index="' + (p.review.images || []).indexOf(p.url) + '"><img src="' + esc(p.url) + '" alt="" loading="lazy"></button>').join('') + '</div></div>' : '') +
      (total ? '<div class="rv-chips">' + chips + '</div>' : '') +
      '<div class="rv-list">' + list + '</div>' +
    '</div></div></section>';
}
// One image-zoom controller shared by product, job, property and review photo viewers.
function createDetailImageZoomController(viewer, onChange = () => {}) {
  let image = null, zoom = 1, panX = 0, panY = 0, drag = null;
  let pinchDistance = 0, pinchZoom = 1;
  const apply = () => {
    if (!image) return;
    image.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
    image.style.cursor = zoom > 1 ? (drag ? 'grabbing' : 'grab') : 'zoom-in';
    viewer.querySelectorAll('[data-detail-zoom="reset"]').forEach(button => { button.disabled = zoom === 1; });
    onChange({ zoom, panX, panY });
  };
  const setZoom = (value, resetPan = false) => {
    zoom = Math.min(5, Math.max(1, Number(value) || 1));
    if (resetPan || zoom === 1) { panX = 0; panY = 0; }
    apply();
  };
  const reset = () => setZoom(1, true);
  viewer.addEventListener('wheel', event => {
    if (!image || event.target !== image) return;
    event.preventDefault();
    setZoom(zoom * (event.deltaY < 0 ? 1.15 : 1 / 1.15));
  }, { passive: false });
  viewer.addEventListener('click', event => {
    const control = event.target.closest('[data-detail-zoom]');
    if (!control || !viewer.contains(control)) return;
    event.preventDefault();
    event.stopPropagation();
    if (control.dataset.detailZoom === 'in') setZoom(zoom + 0.5);
    else if (control.dataset.detailZoom === 'out') setZoom(zoom - 0.5);
    else reset();
  });
  const setImage = nextImage => {
    image = nextImage || null;
    drag = null; pinchDistance = 0;
    reset();
    if (!image || image.dataset.detailZoomBound === 'true') return;
    image.dataset.detailZoomBound = 'true';
    image.style.touchAction = 'none';
    image.style.userSelect = 'none';
    image.draggable = false;
    image.addEventListener('pointerdown', event => {
      if (zoom <= 1 || event.pointerType === 'touch' || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, panX, panY };
      try { image.setPointerCapture(event.pointerId); } catch {}
      event.preventDefault();
    });
    image.addEventListener('pointermove', event => {
      if (!drag || drag.id !== event.pointerId) return;
      panX = drag.panX + event.clientX - drag.x;
      panY = drag.panY + event.clientY - drag.y;
      apply();
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(name => image.addEventListener(name, event => {
      if (!drag || drag.id === event.pointerId) { drag = null; apply(); }
    }));
    image.addEventListener('dblclick', event => {
      event.preventDefault();
      setZoom(zoom > 1 ? 1 : 2, true);
    });
    image.addEventListener('touchstart', event => {
      if (event.touches.length !== 2) return;
      const dx = event.touches[0].clientX - event.touches[1].clientX;
      const dy = event.touches[0].clientY - event.touches[1].clientY;
      pinchDistance = Math.hypot(dx, dy);
      pinchZoom = zoom;
      event.preventDefault();
    }, { passive: false });
    image.addEventListener('touchmove', event => {
      if (event.touches.length !== 2 || !pinchDistance) return;
      const dx = event.touches[0].clientX - event.touches[1].clientX;
      const dy = event.touches[0].clientY - event.touches[1].clientY;
      setZoom(pinchZoom * Math.hypot(dx, dy) / pinchDistance);
      event.preventDefault();
    }, { passive: false });
    ['touchend', 'touchcancel'].forEach(name => image.addEventListener(name, () => { pinchDistance = 0; }));
  };
  return { setImage, reset, setZoom, zoomIn: () => setZoom(zoom + 0.5), zoomOut: () => setZoom(zoom - 0.5) };
}

function openReviewPhotoViewer(urls, index = 0) {
  // Full-screen photo viewer like a phone gallery: black background, the photo as wide as the
  // screen, ← and "1 / 4" on top, swipe sideways between photos, pinch or double-tap to zoom.
  const list = (urls || []).filter(Boolean);
  if (!list.length) return;
  let current = Math.max(0, Math.min(list.length - 1, index));
  document.getElementById('reviewPhotoViewer')?.remove();
  const box = document.createElement('div');
  box.id = 'reviewPhotoViewer';
  box.className = 'pv-viewer';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'មើលរូបភាព');
  box.innerHTML = `<div class="pv-top"><button type="button" class="pv-btn" data-pv-close aria-label="បិទ">${ic('chevronLeft', 26)}</button><span class="pv-count">${list.length > 1 ? `${current + 1} / ${list.length}` : ''}</span><span class="pv-top-gap"></span></div>
    <div class="pv-track">${list.map((url, i) => `<div class="pv-slide" data-pv-slide="${i}"><img src="${esc(url)}" alt="រូបភាព ${i + 1}" draggable="false" ${Math.abs(i - current) > 1 ? 'loading="lazy"' : ''}></div>`).join('')}</div>
    ${list.length > 1 ? `<button type="button" class="pv-btn pv-nav pv-prev" data-pv-step="-1" aria-label="រូបមុន">${ic('chevronLeft', 24)}</button><button type="button" class="pv-btn pv-nav pv-next" data-pv-step="1" aria-label="រូបបន្ទាប់">${ic('chevronRight', 24)}</button>` : ''}`;
  const track = box.querySelector('.pv-track');
  const count = box.querySelector('.pv-count');
  const slides = Array.from(box.querySelectorAll('.pv-slide'));
  let zoom = { scale: 1, x: 0, y: 0 };
  const img = () => slides[current]?.querySelector('img');
  const applyZoom = (animate = false) => {
    const el = img(); if (!el) return;
    el.style.transition = animate ? 'transform .22s ease' : 'none';
    el.style.transform = zoom.scale > 1 ? `translate3d(${zoom.x}px,${zoom.y}px,0) scale(${zoom.scale})` : '';
    box.classList.toggle('is-zoomed', zoom.scale > 1);
  };
  const resetZoom = (animate = true) => { zoom = { scale: 1, x: 0, y: 0 }; applyZoom(animate); };
  const clampPan = () => {
    const el = img(); if (!el) return;
    const maxX = Math.max(0, (el.clientWidth * zoom.scale - box.clientWidth) / 2), maxY = Math.max(0, (el.clientHeight * zoom.scale - box.clientHeight) / 2);
    zoom.x = Math.max(-maxX, Math.min(maxX, zoom.x)); zoom.y = Math.max(-maxY, Math.min(maxY, zoom.y));
  };
  const goTo = (i, smooth = true) => {
    const next = (i + list.length) % list.length;
    if (next !== current) resetZoom(false);
    current = next;
    track.scrollTo({ left: current * track.clientWidth, behavior: smooth ? 'smooth' : 'instant' });
    if (count && list.length > 1) count.textContent = `${current + 1} / ${list.length}`;
  };
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    if (i !== current && i >= 0 && i < list.length) { resetZoom(false); current = i; if (count && list.length > 1) count.textContent = `${current + 1} / ${list.length}`; }
  }, { passive: true });
  // Double-tap / double-click: zoom in on that spot, again to zoom out.
  let lastTap = 0;
  const toggleZoomAt = (clientX, clientY) => {
    if (zoom.scale > 1) { resetZoom(); return; }
    const rect = box.getBoundingClientRect();
    zoom.scale = 2.5;
    zoom.x = (rect.width / 2 - (clientX - rect.left)) * (zoom.scale - 1);
    zoom.y = (rect.height / 2 - (clientY - rect.top)) * (zoom.scale - 1);
    clampPan(); applyZoom(true);
  };
  track.addEventListener('dblclick', event => { event.preventDefault(); toggleZoomAt(event.clientX, event.clientY); });
  // Pinch to zoom and drag to move while zoomed (touch).
  let pinch = null, pan = null;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  track.addEventListener('touchstart', event => {
    if (event.touches.length === 2) { pinch = { d: dist(event.touches), scale: zoom.scale }; pan = null; }
    else if (event.touches.length === 1) {
      const now = Date.now();
      if (now - lastTap < 280) { toggleZoomAt(event.touches[0].clientX, event.touches[0].clientY); lastTap = 0; event.preventDefault(); return; }
      lastTap = now;
      if (zoom.scale > 1) pan = { x: event.touches[0].clientX - zoom.x, y: event.touches[0].clientY - zoom.y };
    }
  }, { passive: false });
  track.addEventListener('touchmove', event => {
    if (pinch && event.touches.length === 2) {
      event.preventDefault();
      zoom.scale = Math.max(1, Math.min(4, pinch.scale * dist(event.touches) / pinch.d));
      clampPan(); applyZoom();
    } else if (pan && zoom.scale > 1 && event.touches.length === 1) {
      event.preventDefault();
      zoom.x = event.touches[0].clientX - pan.x; zoom.y = event.touches[0].clientY - pan.y;
      clampPan(); applyZoom();
    }
  }, { passive: false });
  track.addEventListener('touchend', event => {
    if (event.touches.length < 2) pinch = null;
    if (!event.touches.length) { pan = null; if (zoom.scale < 1.05) resetZoom(); }
  });
  // PC: mouse wheel zooms, drag moves while zoomed.
  track.addEventListener('wheel', event => {
    if (!event.ctrlKey && Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
    event.preventDefault();
    zoom.scale = Math.max(1, Math.min(4, zoom.scale * (event.deltaY < 0 ? 1.15 : 0.87)));
    if (zoom.scale === 1) zoom.x = zoom.y = 0;
    clampPan(); applyZoom(true);
  }, { passive: false });
  let mouse = null;
  track.addEventListener('mousedown', event => { if (zoom.scale > 1) { mouse = { x: event.clientX - zoom.x, y: event.clientY - zoom.y }; event.preventDefault(); } });
  window.addEventListener('mousemove', event => { if (!mouse) return; zoom.x = event.clientX - mouse.x; zoom.y = event.clientY - mouse.y; clampPan(); applyZoom(); });
  window.addEventListener('mouseup', () => { mouse = null; });
  let releaseBack = () => {};
  const close = () => { releaseBack(); box.classList.remove('open'); setTimeout(() => { box.remove(); syncBodyScrollLock(); }, 180); document.removeEventListener('keydown', onKey); };
  const onKey = e => {
    if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowRight' && list.length > 1) { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowLeft' && list.length > 1) { e.preventDefault(); goTo(current - 1); }
  };
  box.addEventListener('click', e => {
    if (e.target.closest('[data-pv-close]')) { close(); return; }
    const step = e.target.closest('[data-pv-step]');
    if (step) goTo(current + Number(step.dataset.pvStep));
  });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(box);
  syncBodyScrollLock();
  requestAnimationFrame(() => { goTo(current, false); box.classList.add('open'); });
  releaseBack = overlayBackGuard(close);
}

// Product tags: the form no longer shows them (owner 2026-12-23); saved tags are kept on save and still help search.
const PRODUCT_TAG_LIMIT = 10;
function productTagsOf(item) {
  return Array.isArray(item?.tags) ? item.tags.filter(Boolean) : [];
}

function renderProductDetailMarkup(root, markup, options = {}) {
  if (!root) return;
  const isHydration = options.isBackgroundHydration === true;
  const previousImage = isHydration ? root.querySelector('#productMainImage, .product-listing-main-image') : null;
  const previousSrc = previousImage?.getAttribute('src') || '';
  const scrollContainer = root;
  const previousScrollTop = isHydration ? scrollContainer.scrollTop : 0;
  const template = document.createElement('template');
  template.innerHTML = markup;
  if (previousImage && previousSrc) {
    const nextImage = template.content.querySelector('#productMainImage, .product-listing-main-image');
    const nextSrc = nextImage?.getAttribute('src') || '';
    let sameImage = nextSrc === previousSrc;
    if (!sameImage && nextSrc) {
      try { sameImage = new URL(nextSrc, document.baseURI).href === new URL(previousSrc, document.baseURI).href; } catch {}
    }
    if (nextImage && sameImage) nextImage.replaceWith(previousImage);
  }
  root.replaceChildren(template.content);
  if (isHydration) scrollContainer.scrollTop = previousScrollTop;
}

function renderProductDetailSkeleton() {
  const root = $('productDetail'), shape = $('productSkeleton')?.content.querySelector('.pd-sk');
  if (!root || !shape) return;
  const page = document.createElement('div');
  page.className = 'product-detail-page pd-sk-page';
  page.setAttribute('aria-busy', 'true');
  page.setAttribute('aria-label', 'កំពុងផ្ទុកព័ត៌មានលម្អិត');
  page.append(shape.cloneNode(true));
  root.replaceChildren(page);
}

// Shared detail-page lifecycle: one route context and shell for every listing type.
const DETAIL_PAGE_TYPES = new Set(['product']);
function createDetailPageContext(type, id, options = {}, cachedItem = null) {
  const listingId = String(id || '');
  if (!DETAIL_PAGE_TYPES.has(type) || !listingId) return null;
  setSelectedMarketplaceCard(type, listingId);
  const detailKey = type + ':' + listingId;
  const requestId = ++state.detailRequestId;
  const isCurrent = () => requestId === state.detailRequestId &&
    (options.routeSyncNavigationId == null || options.routeSyncNavigationId === state.routeSyncNavigationId) &&
    String(state.currentProduct?.id || '') === listingId &&
    state.currentProduct?.listing_type === type;
  state.detailHydratedKey = null;
  // Product detail starts from an empty shell: the skeleton is shown
  // until the real record arrives, so cached card data is never rendered as the detail page.
  state.currentProduct = { id: listingId, listing_type: type };
  state.currentMarketplaceListing = null;
  state.currentVendor = null;
  state.productGalleryIndex = 0;
  state.productGalleryVideoActive = false;
  // A detail route must never inherit variant selection from the previously opened product.
  state.currentVariantId = null;
  return { type, listingId, detailKey, requestId, options, cachedItem, isCurrent };
}

/* iPhone-style product detail transition. Source elements are captured before the
   route changes so the same card can be measured again when returning. */
const PHONE_DETAIL_SLIDE = true;
let productDetailTransition = null;
let productDetailTransitionTimer = null;

function captureProductDetailTransitionSource(sourceElement) {
  const card = sourceElement?.closest('.cd, .hc, .home-prop-row');
  const image = card?.querySelector('.cd-main, .home-prop-img') || card;
  const sourceView = card?.closest('.view') || sourceElement?.closest('.view');
  if (!card || !image || !sourceView || !sourceView.classList.contains('active')) return null;
  const rect = image.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return null;
  return {
    sourceElement: card,
    image,
    sourceView,
    sourceViewName: sourceView.id.replace(/^view-/, ''),
    scrollY: window.scrollY,
    rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
  };
}

function resetProductDetailTransitionView() {
  const view = $('view-product');
  if (!view) return;
  view.classList.remove(
    'is-product-transition-active',
    'is-product-transition-content-hidden',
    'is-product-transition-desktop-enter',
    'is-product-transition-done',
    'is-product-transition-exiting',
    'is-product-slide-enter'
  );
  ['width', 'height', 'overflow', 'position', 'z-index', 'transform-origin', 'transform', 'border-radius', 'transition']
    .forEach(property => view.style.removeProperty(property));
}

function clearProductDetailTransition() {
  if (productDetailTransitionTimer) clearTimeout(productDetailTransitionTimer);
  productDetailTransitionTimer = null;
  resetProductDetailTransitionView();
  const previousSourceView = productDetailTransition?.sourceView;
  previousSourceView?.classList.remove('is-product-transition-underlay', 'is-product-transition-returning', 'is-product-transition-settled');
  previousSourceView?.style.removeProperty('--product-transition-scroll-offset');
  productDetailTransition = null;
  document.body.classList.remove('product-transition-lock');
}

function finishProductDetailOpen() {
  const view = $('view-product');
  view?.classList.remove('is-product-transition-active', 'is-product-transition-content-hidden', 'is-product-transition-desktop-enter');
  view?.classList.add('is-product-transition-done');
  if (view) {
    ['width', 'height', 'overflow', 'position', 'z-index', 'transform-origin', 'transform', 'border-radius', 'transition']
      .forEach(property => view.style.removeProperty(property));
  }
  document.body.classList.remove('product-transition-lock');
  if (productDetailTransition?.canReturn) {
    productDetailTransition.sourceView.classList.add('is-product-transition-settled');
  }
  if (productDetailTransition?.sourceView?.id === 'view-product') productDetailTransition = null;
}

function startProductDetailTransition(source) {
  const view = $('view-product');
  if (!source || !view || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.remove('product-transition-lock');
    return;
  }

  if (window.innerWidth > 860) {
    // Keep the original desktop behavior: only product cards use the subtle enter effect.
    if (source.sourceElement?.matches('.cd, .hc')) {
      view.classList.add('is-product-transition-desktop-enter');
      productDetailTransitionTimer = setTimeout(finishProductDetailOpen, 450);
    } else {
      document.body.classList.remove('product-transition-lock');
    }
    return;
  }

  // Phones: the page slides in from the right like an app (Khmer24-style) instead of
  // zooming out of the card. The zoom showed the photo, hid it, then showed it again.
  if (PHONE_DETAIL_SLIDE) {
    const under = source.sourceView && source.sourceView !== view ? source.sourceView : null;
    if (under) { under.style.setProperty('--product-transition-scroll-offset', '-' + source.scrollY + 'px'); under.classList.add('is-product-slide-under'); }
    view.classList.remove('is-product-slide-enter');
    void view.offsetWidth;
    view.classList.add('is-product-slide-enter');
    productDetailTransitionTimer = setTimeout(() => {
      under?.classList.remove('is-product-slide-under');
      under?.style.removeProperty('--product-transition-scroll-offset');
      view.classList.remove('is-product-slide-enter');
      document.body.classList.remove('product-transition-lock');
      productDetailTransitionTimer = null;
    }, 300);
    return;
  }

  const canReturn = source.sourceView?.id !== 'view-product' && source.sourceElement?.isConnected;
  productDetailTransition = { ...source, canReturn };
  if (canReturn) {
    source.sourceView.style.setProperty('--product-transition-scroll-offset', '-' + source.scrollY + 'px');
    source.sourceView.classList.add('is-product-transition-underlay');
  }

  view.style.width = '100vw';
  view.style.height = '100vh';
  view.style.overflow = 'hidden';
  view.style.position = 'relative';
  view.style.zIndex = '79';
  view.style.transformOrigin = '0 0';
  view.style.transition = 'none';
  view.classList.add('is-product-transition-active', 'is-product-transition-content-hidden');

  const target = view.getBoundingClientRect();
  const scaleX = source.rect.width / Math.max(1, target.width);
  const scaleY = source.rect.height / Math.max(1, target.height);
  view.style.transform = 'translate3d(' + (source.rect.left - target.left) + 'px,' +
    (source.rect.top - target.top) + 'px,0) scale(' + scaleX + ',' + scaleY + ')';
  view.style.borderRadius = '16px';
  void view.offsetWidth;

  const duration = '.5s';
  const timeout = 520;
  requestAnimationFrame(() => {
    view.style.transition = 'transform ' + duration + ' cubic-bezier(.32,.72,0,1), border-radius ' + duration + ' cubic-bezier(.32,.72,0,1)';
    view.style.transform = 'none';
    view.style.borderRadius = '0';
    view.classList.remove('is-product-transition-content-hidden');
  });
  productDetailTransitionTimer = setTimeout(finishProductDetailOpen, timeout);
}

function beginProductDetailBack(targetName, fromHistory = false) {
  const source = productDetailTransition;
  const view = $('view-product');
  if (!source?.canReturn || source.sourceViewName !== targetName ||
      !source.sourceElement?.isConnected || !view?.classList.contains('active') ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;

  const image = source.sourceElement.querySelector('.cd-main, .home-prop-img') || source.image;
  source.sourceView.style.removeProperty('--product-transition-scroll-offset');
  window.scrollTo({ top: source.scrollY, behavior: 'instant' });
  const measuredRect = image?.getBoundingClientRect();
  if (!measuredRect || measuredRect.width < 2 || measuredRect.height < 2) return false;
  const underlayScale = window.innerWidth <= 860 ? .94 : .98;
  const rect = {
    left: measuredRect.left - (measuredRect.width * (1 / underlayScale - 1) / 2),
    top: measuredRect.top,
    width: measuredRect.width / underlayScale,
    height: measuredRect.height / underlayScale
  };

  if (productDetailTransitionTimer) clearTimeout(productDetailTransitionTimer);
  document.body.classList.add('product-transition-lock');
  const isDesktop = window.innerWidth > 860;
  const detailRect = view.getBoundingClientRect();
  view.style.width = isDesktop ? detailRect.width + 'px' : '100vw';
  view.style.height = isDesktop ? detailRect.height + 'px' : '100vh';
  view.style.overflow = 'hidden';
  view.style.position = 'relative';
  view.style.zIndex = '79';
  view.style.transformOrigin = '0 0';
  view.style.transition = 'none';
  view.style.transform = 'none';
  view.style.borderRadius = '0';
  view.classList.add('is-product-transition-active', 'is-product-transition-exiting');
  source.sourceView.classList.remove('is-product-transition-settled');
  source.sourceView.classList.add('is-product-transition-returning');
  void view.offsetWidth;

  requestAnimationFrame(() => {
    const target = view.getBoundingClientRect();
    const scaleX = rect.width / Math.max(1, target.width);
    const scaleY = rect.height / Math.max(1, target.height);
    const duration = isDesktop ? '.45s' : '.5s';
    view.style.transition = 'transform ' + duration + ' cubic-bezier(.32,.72,0,1), border-radius ' + duration + ' cubic-bezier(.32,.72,0,1)';
    view.style.transform = 'translate3d(' + (rect.left - target.left) + 'px,' +
      (rect.top - target.top) + 'px,0) scale(' + scaleX + ',' + scaleY + ')';
    view.style.borderRadius = '16px';
  });

  productDetailTransitionTimer = setTimeout(() => {
    const destination = source.sourceView;
    resetProductDetailTransitionView();
    destination.classList.remove('is-product-transition-underlay', 'is-product-transition-returning', 'is-product-transition-settled');
    destination.style.removeProperty('--product-transition-scroll-offset');
    productDetailTransition = null;
    productDetailTransitionTimer = null;
    document.body.classList.remove('product-transition-lock');
    void showView(targetName, { fromHistory, preserveScroll: true });
  }, isDesktop ? 470 : 520);
  return true;
}

function bindProductDetailTransitionNavigation() {
  document.addEventListener('click', event => {
    if (document.body.classList.contains('product-transition-lock')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    const detailBack = event.target.closest('#view-product [data-view]');
    const returnView = productDetailTransition?.sourceViewName;
    if (detailBack && returnView && beginProductDetailBack(returnView, false)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
}

async function showDetailPageShell(context) {
  if (!context) return false;
  await showView('product', {
    preserveScroll: Boolean(context.options.preserveScroll),
    deferLoad: true
  });
  if (!context.isCurrent()) return false;
  // Back to a product page: a search typed after leaving it is not its search.
  if ((context.options.fromHistory || context.options.routeSyncNavigationId) && $('searchInput')) $('searchInput').value = '';
  renderProductDetailSkeleton();
  if (context.options.transitionSource) {
    startProductDetailTransition(context.options.transitionSource);
  }
  return context.isCurrent();
}

function persistDetailPageRoute(context) {
  if (!context) return;
  try {
    sessionStorage.setItem('houtly.activeView', 'product');
    sessionStorage.setItem('houtly.currentProductId', context.listingId);
    if (context.type !== 'product') {
      sessionStorage.setItem('houtly.currentListingType', context.type);
      sessionStorage.setItem('houtly.currentListingId', context.listingId);
    } else {
      sessionStorage.removeItem('houtly.currentListingType');
      sessionStorage.removeItem('houtly.currentListingId');
    }
  } catch {}
}


// Start loading a product (and its seller's ratings) as soon as the pointer rests on or presses its
// card, so the detail page is often ready by the time the click lands. Entries live 20 seconds.
const detailPrefetch = new Map();
// A page load asked for its product (and the ratings, when the shop was known) before this script was here: index.html.
{
  const early = window.__houtlyProduct;
  if (early) {
    detailPrefetch.set('p:' + early.id, { at: early.at, promise: early.product });
    if (early.vendor) detailPrefetch.set('v:' + early.vendor, { at: early.at, promise: early.ratings });
  }
}
function takeDetailPrefetch(key) {
  const entry = detailPrefetch.get(key);
  if (!entry) return null;
  detailPrefetch.delete(key);
  return Date.now() - entry.at < 20000 ? entry.promise : null;
}
function prefetchProductDetail(id) {
  const productId = String(id || '');
  if (!productId || detailPrefetch.has('p:' + productId)) return;
  const at = Date.now();
  detailPrefetch.set('p:' + productId, { at, promise: api('/api/products/' + encodeURIComponent(productId)).catch(() => null) });
  const card = state.products.find(row => row.listing_type === 'product' && String(row.id) === productId);
  const vendor = String(card?.vendor_id || card?.vendors?.id || '');
  if (vendor && !detailPrefetch.has('v:' + vendor)) detailPrefetch.set('v:' + vendor, { at, promise: api('/api/vendors/' + encodeURIComponent(vendor) + '/ratings').catch(() => null) });
  setTimeout(() => { for (const [key, entry] of detailPrefetch) if (Date.now() - entry.at >= 20000) detailPrefetch.delete(key); }, 21000);
}
{
  const productIdFrom = target => target?.closest?.('[data-action="view"][data-id], [data-open-product], [data-home-product]');
  const idOf = node => node.dataset.id || node.dataset.openProduct || node.dataset.homeProduct;
  let hoverTimer = 0;
  document.addEventListener('pointerdown', event => { const node = productIdFrom(event.target); if (node) prefetchProductDetail(idOf(node)); }, { capture: true, passive: true });
  document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse') return;
    const node = productIdFrom(event.target);
    clearTimeout(hoverTimer);
    if (node) hoverTimer = setTimeout(() => prefetchProductDetail(idOf(node)), 120);
  }, { passive: true });
}
const productDetailMemory = new Map();
async function openProduct(id, options = {}) {
  if (document.body.classList.contains('product-transition-lock')) return false;
  state.reviewFilter = 'all';
  if (!id) { toast('មិនមានលេខសម្គាល់ទំនិញទេ។', 'warning'); return false; }
  const productId = String(id);
  const transitionSource = (options.fromHistory || options.routeSyncNavigationId != null)
    ? null : (options.transitionSource || captureProductDetailTransitionSource(options.sourceElement));
  clearProductDetailTransition();
  if (transitionSource && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('product-transition-lock');
  }
  // Opened from «similar» on a detail page: start the new product at the top (not where the old one was scrolled).
  if ($('view-product')?.classList.contains('active') && !options.fromHistory) window.scrollTo({ top: 0, behavior: 'instant' });
  const cachedItem = state.products.find(row => row.listing_type === 'product' && String(row.id) === productId) || null;
  const context = createDetailPageContext('product', productId, { ...options, transitionSource }, cachedItem);
  if (!context) { clearProductDetailTransition(); return false; }
  const { detailKey, isCurrent } = context;

  // Product detail waits for its authoritative product and seller data the first time.
  // A product opened before is shown at once from memory (no placeholder, so its photos don't
  // blink), then refreshed quietly.
  const shellReady = await showDetailPageShell(context);
  if (!shellReady || !isCurrent()) { clearProductDetailTransition(); return false; }
  persistDetailPageRoute(context);
  const remembered = productDetailMemory.get(productId);
  if (remembered && String(remembered.product?.category || '') === 'computer_accessories') {
    state.currentProduct = { ...remembered.product };
    state.currentVendor = { ...remembered.vendor };
    state.currentVariantId = remembered.product.variants?.[0]?.id || null;
    state.detailHydratedKey = detailKey;
    renderProductDetail();
  }

  try {
    // Speed: fetch the product and (when the card already names the seller) the seller's ratings at the
    // same time. Order history is only for the review form, so it loads in the background.
    const ratingsFor = vendor => takeDetailPrefetch('v:' + vendor) || api('/api/vendors/' + encodeURIComponent(vendor) + '/ratings').catch(error => { console.warn('Seller ratings failed:', error); return null; });
    const guessedVendor = String(cachedItem?.vendor_id || cachedItem?.vendors?.id || '');
    const earlyRatings = guessedVendor ? ratingsFor(guessedVendor) : null;
    const ordersLoad = state.session ? loadOrdersShared().catch(() => state.myOrders || []) : null;
    const productResult = (await takeDetailPrefetch('p:' + productId)) || await api('/api/products/' + encodeURIComponent(productId));
    if (!isCurrent()) return false;

    const fetched = productResult?.data;
    if (!fetched) throw new Error('មិនមានព័ត៌មានទំនិញនេះទេ។');
    if (String(fetched.category || '') !== 'computer_accessories') {
      productDetailMemory.delete(productId);
      clearProductDetailTransition();
      state.detailHydratedKey = null;
      state.currentProduct = null;
      void showView('home');
      return false;
    }
    fetched.poster = cachedItem?.poster || fetched.poster || null;

    // Resolve the vendor from the fresh product response, not from a possibly stale card.
    const vendorId = fetched.vendor_id || fetched.vendors?.id || null;
    // The product does not wait for the ratings: those not in yet are added when they arrive (below).
    let trust = null, lateTrust = null;
    if (vendorId) {
      const load = earlyRatings && String(vendorId) === guessedVendor ? earlyRatings : ratingsFor(vendorId);
      const late = {};
      trust = remembered ? await load : await Promise.race([load, new Promise(done => setTimeout(done, 50, late))]);
      if (trust === late) { trust = null; lateTrust = load; }
      if (!isCurrent()) return false;
    }

    const merged = { ...(cachedItem || {}), ...fetched, listing_type: 'product' };
    state.currentProduct = merged;
    recordRecentlyViewed('product', merged.id);
    state.currentVendor = {
      ...(cachedItem?.vendors || {}),
      ...(fetched.vendors || {}),
      ...(trust?.data || {}),
      id: vendorId || fetched.vendors?.id || cachedItem?.vendor_id || null,
      reviews: trust?.data?.reviews || fetched.vendors?.reviews || []
    };
    state.currentVariantId = fetched.variants?.[0]?.id || null;
    state.detailHydratedKey = detailKey;

    if (!isCurrent()) return false;
    // Only the view counter changes on every visit: that alone doesn't re-draw the page (which made it blink).
    const stable = row => JSON.stringify({ ...row, view_count: 0, views: 0, updated_at: '' });
    const unchanged = remembered && stable(remembered.product) === stable(merged) && JSON.stringify(remembered.vendor) === JSON.stringify(state.currentVendor);
    productDetailMemory.set(productId, { product: merged, vendor: state.currentVendor });
    while (productDetailMemory.size > 40) productDetailMemory.delete(productDetailMemory.keys().next().value);
    if (!unchanged) renderProductDetail();
    if (options.restoreScrollY != null) restoreRouteScroll({ scrollY: options.restoreScrollY });
    lateTrust?.then(result => {
      if (!result?.data || !isCurrent() || state.detailHydratedKey !== detailKey) return;
      state.currentVendor = { ...state.currentVendor, ...result.data, id: state.currentVendor?.id || result.data.id };
      productDetailMemory.set(productId, { product: merged, vendor: state.currentVendor });
      // Without reviews the page already says so.
      if (result.data.reviews?.length || Number(result.data.review_count)) redrawProductDetail();
    }).catch(() => {});
    // When the order history arrives and makes this buyer able to review the seller, show the form.
    ordersLoad?.then(() => {
      if (!isCurrent() || state.detailHydratedKey !== detailKey) return;
      if (!document.getElementById('productReviewForm') && (state.myOrders || []).some(order => order.status === 'completed' &&
        (order.order_items || []).some(item => String(item.vendor_id) === String(state.currentVendor?.id) && item.fulfillment_status === 'completed'))) renderProductDetail();
    });
    return true;
  } catch (error) {
    if (!isCurrent() || pageLeaving) return false;
    console.error('Could not load complete product detail:', error);
    toast(error.message || 'មិនអាចផ្ទុកព័ត៌មានទំនិញបានទេ។', 'error');
    state.detailHydratedKey = null;
    state.currentProduct = null;
    state.currentVendor = null;
    void showView('home');
    return false;
  }
}

// Locations are saved as "province · district · commune · village" (sometimes with an address first).
// Show each level with its name; Phnom Penh levels are known (ខណ្ឌ / សង្កាត់), elsewhere use combined labels.
// We only work inside Cambodia, so "Cambodia" / "កម្ពុជា" alone is not a location: show the
// capital instead (and drop the country word when it is part of a longer address).
const COUNTRY_ONLY_RE = /^(?:cambodia|kingdom of cambodia|ប្រទេសកម្ពុជា|កម្ពុជា|ព្រះរាជាណាចក្រកម្ពុជា)$/i;
function normalizeKhLocation(location, fallback = 'ភ្នំពេញ') {
  const parts = String(location || '').split(/\s*·\s*/).map(part => part.trim()).filter(part => part && !COUNTRY_ONLY_RE.test(part));
  return parts.length ? parts.join(' · ') : fallback;
}
function parseCambodiaLocation(location) {
  location = normalizeKhLocation(location, '');
  const parts = String(location || '').split(/\s*·\s*/).map(p => p.trim()).filter(Boolean);
  if (parts.length < 2) return { address: '', province: parts[0] || '', district: '', commune: '', village: '', levels: 0 };
  const tail = parts.slice(-4);
  const head = parts.slice(0, Math.max(0, parts.length - 4));
  const [province = '', district = '', commune = '', village = ''] = tail.length === 4 ? tail : [...tail, '', '', ''].slice(0, 4);
  return { address: head.join(', '), province, district, commune, village, levels: tail.length };
}
function provinceLabel(name) {
  if (!name) return '';
  if (/^(រាជធានី|ខេត្ត)/.test(name)) return name;
  return isPhnomPenh(name) ? 'រាជធានី' + name : 'ខេត្ត' + name;
}
// Full Khmer address with level words, e.g. "រាជធានីភ្នំពេញ ខណ្ឌកំបូល សង្កាត់កំបូល ភូមិផ្សារកំបូល"
// (provinces: ស្រុក / ឃុំ). Names that already start with a level word are kept as they are.
function fullLocationText(location) {
  const loc = parseCambodiaLocation(location);
  if (!loc.province) return String(location || '');
  const pp = isPhnomPenh(loc.province);
  const withPrefix = (name, prefix) => !name ? '' : /^(ខណ្ឌ|ស្រុក|ក្រុង|សង្កាត់|ឃុំ|ភូមិ)/.test(name) ? name : prefix + name;
  return [provinceLabel(loc.province), withPrefix(loc.district, pp ? 'ខណ្ឌ' : 'ស្រុក'), withPrefix(loc.commune, pp ? 'សង្កាត់' : 'ឃុំ'), withPrefix(loc.village, 'ភូមិ'), loc.address].filter(Boolean).join(' ');
}
function isPhnomPenh(name) { return /ភ្នំពេញ|phnom\s*penh/i.test(String(name || '')); }
// Cards: province only ("រាជធានីភ្នំពេញ", "ខេត្តកណ្ដាល"); full location stays on the detail page.
function cardLocation(location) {
  const loc = parseCambodiaLocation(normalizeKhLocation(location));
  return loc.province ? provinceLabel(loc.province) : normalizeKhLocation(location);
}

// Product-page safety tips: Admin can change them (Admin › ការណែនាំសុវត្ថិភាពអ្នកទិញ); these are the defaults.
const DEFAULT_BUYER_SAFETY_TIPS = [
  'ហាងបានផ្ទៀងផ្ទាត់ មានសុវត្ថិភាពនិងធានាត្រឹមត្រូវ',
  'ស្នើសុំរូបភាព ឬព័ត៌មានបន្ថែម ប្រសិនបើមិនច្បាស់',
  'មិនទទួលខុសត្រូវទៅលើគណនីដែលមិនមានផ្ទៀងផ្ទាត់',
  'បើហាងបានផ្ទៀងផ្ទាត់មិនផ្ញើផលិតផលឱ្យ អាចរាយការណ៍មក Admin ដើម្បីធ្វើការលើករណីនេះ'
];
function buyerSafetyTips() {
  const tips = (state.siteBranding?.buyerSafetyTips || []).map(tip => String(tip || '').trim()).filter(Boolean);
  return tips.length ? tips : DEFAULT_BUYER_SAFETY_TIPS;
}

function listingSaveButtonAttrs(item) {
  const saved = isItemSaved(item.listing_type, item.id);
  return `data-detail-action="save" data-save-type="${esc(item.listing_type)}" data-save-id="${esc(item.id)}" aria-pressed="${saved}" class="${saved ? 'is-saved saved' : ''}"`;
}
// Every post has a short code (first 8 characters of its id) so people can report it and admin can find it.
const postCodeOf = id => 'P-' + String(id || '').replace(/-/g, '').slice(0, 8).toUpperCase();
function postCodeChip(id) {
  if (!id) return '';
  const code = postCodeOf(id);
  return `<button type="button" class="post-code-chip" data-copy-post-code="${esc(code)}" title="ចម្លងកូដផុស" aria-label="ចម្លងកូដផុស ${esc(code)}"><span>កូដ</span><b>${esc(code)}</b>${ic('copy', 13)}</button>`;
}
document.addEventListener('click', async event => {
  const chip = event.target.closest?.('[data-copy-post-code]'); if (!chip) return;
  try { await navigator.clipboard.writeText(chip.dataset.copyPostCode); } catch {}
  chip.classList.add('is-copied'); uxDone(chip, true); setTimeout(() => chip.classList.remove('is-copied'), 1400);
  toast('បានចម្លងកូដ ' + chip.dataset.copyPostCode);
});

// ===== Phone detail page (Khmer24-style), shared by products and legacy property =====
// Photo edge to edge with back / report / save / home / share on it, 3 small photos (+N),
// title · place/time · price, buyer tips, one description list, location, poster, extra
// content and a bottom bar. Shown only ≤640px.
// Admin: «កែ» and «លុប» on the product page (the old shop dashboard with these buttons is retired).
// PC product page: quantity stepper and the «ព័ត៌មានទំនិញ / ការវាយតម្លៃ» tabs.
document.addEventListener('click', event => {
  const step = event.target.closest?.('[data-product-qty]');
  if (step) {
    const outs = document.querySelectorAll('#productDetail [data-product-qty-value]'), out = outs[0]; if (!out) return;
    const p = state.currentProduct || {};
    const variant = (p.variants || []).find(item => String(item.id) === String(state.currentVariantId)) || null;
    const left = stockQuantityOf(variant || p);
    const cap = left === null ? 99 : Math.max(1, Math.min(99, left));
    const next = String(Math.min(cap, Math.max(1, (Number(out.textContent) || 1) + Number(step.dataset.productQty))));
    outs.forEach(node => { node.textContent = next; });  // phone and PC layouts share the number
    return;
  }
  const tab = event.target.closest?.('[data-product-tab]');
  if (!tab) return;
  const card = tab.closest('.product-tabs-card');
  card?.querySelectorAll('[data-product-tab]').forEach(button => {
    const on = button === tab;
    button.setAttribute('aria-selected', String(on));
    button.tabIndex = on ? 0 : -1;
    const panel = $(button.getAttribute('aria-controls'));
    if (panel) panel.hidden = !on;
  });
});
document.addEventListener('keydown', event => {
  const tab = event.target.closest?.('[data-product-tab]');
  if (!tab || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  const tabs = [...tab.parentElement.querySelectorAll('[data-product-tab]')];
  const next = tabs[(tabs.indexOf(tab) + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
  next.focus(); next.click();
});
// Edit always starts from the full product (with its specifications), so saving never blanks them.
async function adminEditProduct(id, known = null) {
  let product = known?.listing_details ? known : null;
  if (!product) {
    try { product = { ...(await api('/api/products/' + encodeURIComponent(id)))?.data, listing_type: 'product' }; }
    catch { toast('ទំនិញនេះមិនកំពុងលក់ទេ។ សូមដាក់លក់វិញជាមុនសិន ទើបកែបាន។', 'error'); return; }
  }
  // The save step compares photos with this cache to remove the ones taken out of the form.
  state.sellerProductCache = [product, ...(state.sellerProductCache || []).filter(item => String(item.id) !== String(product.id))];
  void renderProductForm(product);
}
async function adminDeleteProduct(product) {
  const ok = await appDialog({ mode: 'confirm', title: 'លុបទំនិញ', message: 'តើអ្នកពិតជាចង់លុប "' + (product.title || '') + '" មែនទេ? ទំនិញដែលធ្លាប់មានការបញ្ជាទិញ នឹងត្រូវដកចេញពីហាង ជំនួសការលុប។', confirmLabel: 'លុប' });
  if (!ok) return false;
  await api('/api/products/' + encodeURIComponent(product.id), { method: 'DELETE' });
  toast('បានលុបទំនិញរួចរាល់។');
  state.productsCacheByKey?.clear?.();
  return true;
}
// Admin › គ្រប់គ្រងទំនិញ: every product and skin in one list, with edit, delete and put-back-on-sale.
const ADMIN_PRODUCT_STATUS = { active: 'កំពុងលក់', pending: 'រង់ចាំ', archived: 'បានដកចេញ', sold: 'លក់អស់', rejected: 'បានបដិសេធ' };
const isSkinProduct = item => /skin|wrap|ស្កុត/i.test(String(ownMarketplaceSubcategory(item) || item.subcategory || ''));
// GET /api/admin/products leaves out the category of each product, so it is read from the shop list; a product that
// list does not hold (sold out) is asked for by itself. Without this every skin counted as an ordinary product.
async function withAdminCategories(products) {
  const known = new Map();
  try {
    for (let offset = 0; offset < 5000; offset += 50) {
      const rows = (await api(`/api/marketplace/listings?limit=50&type=product&category=computer_accessories&offset=${offset}`, { silent: true })).data || [];
      rows.forEach(row => known.set(String(row.id), row));
      if (rows.length < 50) break;
    }
  } catch { /* the names still show; only the kind is unknown */ }
  const unknown = products.filter(p => !p.subcategory && !known.has(String(p.id)) && p.status !== 'archived').slice(0, 40);
  await Promise.all(unknown.map(async p => {
    try { const full = (await api('/api/products/' + encodeURIComponent(p.id), { silent: true })).data; if (full) known.set(String(p.id), { ...full.listing_details, subcategory: full.subcategory || full.listing_details?.subcategory }); } catch {}
  }));
  return products.map(p => { const row = known.get(String(p.id)); return row ? { ...p, subcategory: p.subcategory || row.subcategory || '', detail_type: p.detail_type || row.detail_type || '' } : p; });
}
async function loadAdminProducts() {
  const box = $('adminProdList'); if (!box || !canOpenPanel('products')) return;
  if (!state.adminProducts) box.innerHTML = '<div class="ad-loading" role="status">' + '<span class="skeleton"></span>'.repeat(4) + '</div>';
  try { state.adminProducts = await withAdminCategories((await api('/api/admin/products')).data || []); }
  catch (error) { box.innerHTML = `<p class="ad-empty">${esc(marketplaceUiText('មិនអាចផ្ទុកទំនិញបានទេ។'))}</p>`; return; }
  renderAdminProducts();
}
function renderAdminProducts() {
  const box = $('adminProdList'); if (!box) return;
  const all = (state.adminProducts || []).filter(p => String(p.category || '') === 'computer_accessories');
  const q = String($('adminProdSearch')?.value || '').trim().toLowerCase();
  const live = all.filter(p => p.status !== 'archived');
  const groups = { all: live, product: live.filter(p => !isSkinProduct(p)), skin: live.filter(isSkinProduct), archived: all.filter(p => p.status === 'archived') };
  const tab = groups[state.adminProdTab] ? state.adminProdTab : 'all';
  const labels = { all: 'ទាំងអស់', product: 'ផលិតផល', skin: 'ស្កុត', archived: 'បានដកចេញ' };
  const rows = groups[tab].filter(p => !q || [p.title, displayProductCode(p), p.subcategory].join(' ').toLowerCase().includes(q));
  const thumb = p => (p.product_images || []).filter(i => i.image_url).sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0))[0]?.image_url || '';
  const t = marketplaceUiText;
  box.innerHTML = `<div class="ad-seg" role="tablist">${Object.keys(groups).map(k => `<button type="button" role="tab" aria-selected="${k === tab}" class="${k === tab ? 'is-active' : ''}" data-admin-prod-tab="${k}">${esc(t(labels[k]))} <small>${groups[k].length}</small></button>`).join('')}</div>
    ${rows.length ? rows.map(p => `<div class="ad-row ad-prod-row" data-admin-prod="${esc(p.id)}">
      <button type="button" class="ad-prod-open" data-admin-prod-act="edit" ${p.status === 'archived' || !can('edit') ? 'disabled' : ''}><span class="ad-thumb">${thumb(p) ? `<img src="${esc(thumb(p))}" alt="" loading="lazy" decoding="async">` : ic('package', 18)}</span>
      <span class="ad-row-main"><b>${esc(p.title || '')}</b><small>${esc(money(p.price))} · ${esc(t(isSkinProduct(p) ? 'ស្កុត' : 'ផលិតផល'))} ${p.status === 'active' ? '' : `· <span class="ad-state is-${esc(p.status)}">${esc(t(ADMIN_PRODUCT_STATUS[p.status] || p.status))}</span>`}</small></span></button>
      <span class="ad-row-acts">${p.status === 'archived'
        ? !can('edit') ? '' : `<button type="button" data-admin-prod-act="restore" aria-label="${esc(t('ដាក់លក់វិញ'))}" title="${esc(t('ដាក់លក់វិញ'))}">${ic('refresh', 18)}</button>`
        : (can('edit') ? `<button type="button" data-admin-prod-act="edit" aria-label="${esc(t('កែ'))}" title="${esc(t('កែ'))}">${ic('pencil', 18)}</button>` : '') + (can('delete') ? `<button type="button" class="is-delete" data-admin-prod-act="delete" aria-label="${esc(t('លុប'))}" title="${esc(t('លុប'))}">${ic('trash', 18)}</button>` : '')}</span>
    </div>`).join('') : `<p class="ad-empty">${esc(t(q ? 'រកមិនឃើញទំនិញទេ។' : 'មិនទាន់មានទំនិញនៅទីនេះទេ។'))}</p>`}`;
}
document.addEventListener('input', event => { if (event.target?.id === 'adminProdSearch') renderAdminProducts(); });
document.addEventListener('click', async event => {
  const tabBtn = event.target.closest?.('[data-admin-prod-tab]');
  if (tabBtn) { state.adminProdTab = tabBtn.dataset.adminProdTab; renderAdminProducts(); return; }
  const post = event.target.closest?.('[data-admin-prod-new]');
  if (post && can('post')) { void renderProductForm(null, post.dataset.adminProdNew); return; }
  const act = event.target.closest?.('[data-admin-prod-act]');
  if (!act || !isStaff()) return;
  const id = act.closest('[data-admin-prod]')?.dataset.adminProd;
  const product = (state.adminProducts || []).find(p => String(p.id) === String(id));
  if (!product) return;
  const kind = act.dataset.adminProdAct;
  if (kind === 'edit') { act.disabled = true; await adminEditProduct(product.id); act.disabled = false; return; }
  act.disabled = true;
  try {
    if (kind === 'delete' && !(await adminDeleteProduct(product))) { act.disabled = false; return; }
    if (kind === 'restore') {
      await api('/api/admin/products/' + encodeURIComponent(product.id), { method: 'PATCH', body: JSON.stringify({ status: 'active' }) });
      toast('បានដាក់លក់វិញ។');
      state.productsCacheByKey?.clear?.();
    }
    await loadAdminProducts();
  } catch (error) { toast(error.message || 'មិនអាចធ្វើបានទេ។', 'error'); act.disabled = false; }
});
function k24DetailHtml(o) {
  const images = (o.images || []).filter(Boolean);
  const thumbs = images;
  // Top: ⚑ ♡ share. Bottom bar starts with ⌂ (back to home), since phones have no top header.
  // One shop: no report button (owner 2026-12-22).
  const icons = `<button type="button" ${listingSaveButtonAttrs(o.saveItem)} aria-label="រក្សាទុក">${ic('heart', 20)}</button><button type="button" data-detail-action="share" aria-label="ចែករំលែក">${ic('share', 20)}</button>`;
  const saved = isItemSaved(o.saveItem.listing_type, o.saveItem.id);
  const safetyTips = o.safetyTips || buyerSafetyTips();
  return `<div class="k24-detail${images.length ? '' : ' no-photo'}${o.photoFit === 'contain' ? ' is-photo-contain' : ''}">
      <div class="k24-sticky" aria-hidden="true">
        <button type="button" class="k24-back" data-k24-back aria-label="ត្រឡប់ក្រោយ">${ic('chevronLeft', 22)}</button>
        ${images[0] ? `<img src="${esc(images[0])}" alt="">` : ''}
        <div class="k24-sticky-copy"><b>${esc(o.title)}</b><span>${esc(o.stickyPrice || '')}</span></div>
        <div class="k24-icons">${icons}</div>
      </div>
      <div class="k24-gallery">
        <div class="k24-overlay"><button type="button" class="k24-back" data-k24-back aria-label="ត្រឡប់ក្រោយ">${ic('chevronLeft', 22)}</button><div class="k24-icons">${icons}</div></div>
        <button type="button" class="k24-main" data-k24-photo="0" aria-label="ពង្រីករូបភាព">${images[0] ? `<img src="${esc(images[0])}" alt="${esc(o.title)}">` : o.placeholderHtml || ic(o.placeholderIcon || 'image', 48)}</button>
        ${thumbs.length > 1 ? `<div class="k24-thumbs">${thumbs.map((url, k) => `<button type="button" class="${k === 0 ? 'is-active' : ''}" data-k24-thumb="${k}" aria-label="រូបភាព ${k + 1}"><img src="${esc(url)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
      </div>
      <section class="k24-head">
        <h1>${esc(o.title)}</h1>
        ${o.meta ? `<p class="k24-meta">${esc(o.meta)}</p>` : ''}
        ${o.subMeta ? `<p class="k24-meta">${esc(o.subMeta)}</p>` : ''}
        <p class="k24-price">${o.priceHtml || ''}</p>
        ${o.qtyHtml || ''}
      </section>
      ${o.noSafety ? '' : `      <details class="k24-safety">
        <summary><span class="k24-safety-icon"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M10.3 3.9 1.8 18.4A2 2 0 0 0 3.5 21.4h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path stroke="#fff" stroke-width="2.2" stroke-linecap="round" d="M12 9v5M12 17.4v.1"/></svg></span><span class="k24-safety-text"><b>${esc(o.safetyTitle || 'ព័ត៌មានសុវត្ថិភាពសម្រាប់អ្នកទិញ')}</b><small>${safetyTips.length} ការណែនាំ · ${esc(o.safetyHint || 'ចុចអានមុនទិញ')}</small></span>${ic('chevronDown', 18)}</summary>
        <ul>${safetyTips.map(tip => `<li>${ic('checkcircle', 15)}<span>${esc(tip)}</span></li>`).join('')}</ul>
      </details>`}
      <section class="k24-desc">
        <h2>${esc(o.descTitle || 'ការពិពណ៌នា')}</h2>
        ${(o.lines || []).length ? `<dl>${o.lines.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>` : ''}
        <div class="k24-desc-text">${o.descHtml || ''}</div>
      </section>
      ${o.locationHtml ? `<div class="k24-map">${o.locationHtml}</div>` : ''}
      ${o.sellerHtml || ''}
      ${o.extraHtml || ''}
      <div class="k24-bar">
        <button type="button" class="k24-tab k24-bar-home" data-k24-home>${ic('store', 24)}<small>ទំព័រដើម</small></button>
        ${o.barHtml || ''}
      </div>
    </div>`;
}
function bindK24Detail(root, urls) {
  const main = root.querySelector('.k24-main');
  // Small photos (fixed order): show that photo big, highlight it. Only the big photo opens full screen.
  root.querySelectorAll('.k24-thumbs [data-k24-thumb]').forEach(btn => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.k24Thumb) || 0;
    const mainImg = main?.querySelector('img');
    if (!mainImg || !urls[i]) return;
    mainImg.src = urls[i];
    main.dataset.k24Photo = String(i);
    root.querySelectorAll('.k24-thumbs [data-k24-thumb]').forEach(b => b.classList.toggle('is-active', b === btn));
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }));
  // Grey shimmer (skeleton) behind each photo until it has loaded, instead of a black box.
  root.querySelectorAll('.k24-main img, .k24-thumbs img').forEach(img => {
    const box = img.parentElement;
    const done = () => box.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done(); else { box.classList.remove('is-loaded'); img.addEventListener('load', done, { once: true }); }
  });
  main?.querySelector('img')?.addEventListener('load', () => main.classList.add('is-loaded'));
  main?.addEventListener('click', () => { if (urls.length) openReviewPhotoViewer(urls, Number(main.dataset.k24Photo) || 0); });
  root.querySelectorAll('[data-k24-back]').forEach(btn => btn.addEventListener('click', () => { if (history.length > 1) history.back(); else void showView('home'); }));
  root.querySelectorAll('[data-k24-home]').forEach(btn => btn.addEventListener('click', () => { if (typeof closeProductSheet === 'function') closeProductSheet(); void showView('home'); window.scrollTo({ top: 0, behavior: 'instant' }); }));
  bindK24StickyHeader();
}
// Phone product page: the compact header (back · photo · title · price) appears once the big photo scrolls away.
let k24StickyBound = false;
function bindK24StickyHeader() {
  const update = () => {
    const view = $('view-product');
    const gallery = view?.classList.contains('active') ? view.querySelector('.k24-gallery') : null;
    const show = Boolean(gallery && gallery.offsetParent !== null && gallery.getBoundingClientRect().bottom < 60);
    document.body.classList.toggle('k24-sticky-on', show);
  };
  if (!k24StickyBound) { k24StickyBound = true; window.addEventListener('scroll', update, { passive: true }); }
  update();
}
// Draws the page again for something that came later, and keeps the chosen number and the open tab.
function redrawProductDetail() {
  const root = $('productDetail'), y = window.scrollY;
  const qty = root.querySelector('[data-product-qty-value]')?.textContent;
  const tab = root.querySelector('[data-product-tab][aria-selected="true"]')?.dataset.productTab;
  renderProductDetail({ isBackgroundHydration: true });
  if (qty) root.querySelectorAll('[data-product-qty-value]').forEach(node => { node.textContent = qty; });
  if (tab && tab !== 'info') root.querySelector(`[data-product-tab="${tab}"]`)?.click();
  if (window.scrollY !== y) window.scrollTo({ top: y, behavior: 'instant' });
}
function relatedProductsHtml(p) {
  // Only goods of the same kind: a skin shows skins, a bag shows bags; nothing else fills the space (Note.md 13.48).
  const self = state.products.find((item) => String(item.id) === String(p.id)) || { ...p, subcategory: p.subcategory || p.listing_details?.subcategory };
  const kind = inferMarketplaceSubcategory(self);
  const related = kind ? state.products.filter((item) => String(item.id) !== String(p.id) && item.category === self.category && inferMarketplaceSubcategory(item) === kind).slice(0, 6) : [];
  return related.length ? `<section class="product-related-section"><h2>ទំនិញស្រដៀងគ្នា</h2><div class="product-related-grid">${related.map(productCard).join('')}</div></section>` : '';
}
function bindRelatedProducts() {
  $('productDetail').querySelector('.product-related-grid')?.addEventListener('click', (e) => {
    const save = e.target.closest('[data-action="save"]');
    if (save) { e.preventDefault(); e.stopPropagation(); Promise.resolve(saveAction(save.dataset.id, save)); return; }
    const view = e.target.closest('[data-action="view"]');
    if (view) { void openProduct(view.dataset.id, { sourceElement: view }); return; }
  });
}
// A page load shows the product before the shop list is in: «ទំនិញស្រដៀងគ្នា» joins it then, the rest is not drawn again.
function addRelatedProducts() {
  const page = $('productDetail')?.querySelector('.product-detail-page:not(.pd-sk-page)');
  if (!page || !state.detailHydratedKey || !state.currentProduct || page.querySelector('.product-related-section')) return;
  const html = relatedProductsHtml(state.currentProduct);
  if (!html) return;
  const bar = page.querySelector(':scope > .product-mobile-actions');
  if (bar) bar.insertAdjacentHTML('beforebegin', html); else page.insertAdjacentHTML('beforeend', html);
  bindRelatedProducts();
}

function renderProductDetail(options = {}) {
  syncSeoHead();
  const root = $('productDetail');
  const p = state.currentProduct;
  const vendorRecord = state.currentVendor || p?.vendors || p?.vendor || {};
  if (!p) return;
  if (p.listing_type === 'real_estate') { void showView('home'); return; }
  const v = {
    id: vendorRecord.id || p.vendor_id || null,
    store_name: vendorRecord.store_name || p.store_name || 'ហាងអ្នកលក់',
    store_logo_url: vendorRecord.store_logo_url || vendorRecord.logo_url || p.store_logo_url || null,
    status: vendorRecord.status || p.vendor_status || 'pending',
    active_listings: Number(vendorRecord.active_listings || 0),
    total_views: Number(vendorRecord.total_views || 0),
    review_count: Number(vendorRecord.review_count || 0),
    rating: Number(vendorRecord.rating || 0),
    reviews: Array.isArray(vendorRecord.reviews) ? vendorRecord.reviews : []
  };

  const descriptions = productDescriptionParts(p);
  const shortCaptionContent = productDetailContentParts(descriptions.short);
  const skin = isSkinProduct(p);
  const detailContent = productDetailContentParts(skin ? oneDescription(descriptions.short, descriptions.full) : descriptions.full || descriptions.short);
  detailContent.promotions = [...new Set([...shortCaptionContent.promotions, ...detailContent.promotions])];
  detailContent.freeGifts = [...new Set([...shortCaptionContent.freeGifts, ...detailContent.freeGifts])];
  const images = (p.product_images || []).filter((i) => i.image_url);
  const videoId = youtubeVideoId(p.youtube_video_url);
  const hasVideo = Boolean(videoId);
  const galleryCount = images.length + (hasVideo ? 1 : 0);
  if (!images.length && hasVideo) state.productGalleryVideoActive = true;
  const activeImage = images[state.productGalleryIndex] || images[0];
  const selectedVariant = (p.variants || []).find(item => String(item.id) === String(state.currentVariantId)) || (p.variants || [])[0] || null;
  if (selectedVariant && !state.currentVariantId) state.currentVariantId = selectedVariant.id;
  const effectivePrice = selectedVariant ? Number(selectedVariant.price) : Number(p.price);
  // In stock unless the seller marked it out of stock.
  const stockItem = selectedVariant || p;
  const stockLeft = stockQuantityOf(stockItem);
  const inStock = isInStock(stockItem.stock, stockLeft);
  const stockLabel = inStock ? 'មានស្តុក' : 'អស់ស្តុក';  // buyers never see how many are left (owner 2026-12-23)
  const categoryName = shownCategoryName(p) || 'ទំនិញ';
  const qtyHtml = p.category !== 'vehicles' && inStock ? `<b>ចំនួន</b><div class="product-qty" role="group" aria-label="ចំនួន"><button type="button" data-product-qty="-1" aria-label="បន្ថយ">−</button><output data-product-qty-value aria-live="polite">1</output><button type="button" data-product-qty="1" aria-label="បន្ថែម">+</button></div>` : '';

  const galleryHtml = galleryCount
    ? `<div class="product-gallery-stage ${state.productGalleryVideoActive && hasVideo ? 'is-video' : ''}">${activeImage ? `<img id="productMainImage" src="${esc(activeImage.image_url)}" alt="${esc(p.title)}" data-gallery-zoom>` : ic('image', 48)}<button type="button" class="product-gallery-zoom" data-gallery-zoom-button aria-label="ពង្រីករូបភាព" title="ពង្រីករូបភាព">${ic('maximize', 17)}</button>${galleryCount > 1 ? `<button type="button" class="product-gallery-arrow prev" data-gallery-step="-1" aria-label="រូបភាពមុន">${ic('chevronLeft', 18)}</button><button type="button" class="product-gallery-arrow next" data-gallery-step="1" aria-label="រូបភាពបន្ទាប់">${ic('chevronRight', 18)}</button>` : ''}<span class="product-gallery-counter">${state.productGalleryVideoActive && hasVideo ? galleryCount : state.productGalleryIndex + 1} / ${galleryCount}</span></div><div class="product-gallery-thumbs" id="productGalleryThumbs">${images.map((im, i) => `<button type="button" class="product-gallery-thumb ${!state.productGalleryVideoActive && i === state.productGalleryIndex ? 'active' : ''}" data-image="${i}"><img src="${esc(im.image_url)}" alt=""></button>`).join('')}${hasVideo ? `<button type="button" class="product-gallery-thumb product-gallery-video-thumb ${state.productGalleryVideoActive ? 'active' : ''}" data-gallery-video aria-label="មើលវីដេអូ YouTube"><img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="YouTube video"><span>${ic('play',18)}</span></button>` : ''}</div>`
    : `<div class="product-gallery-stage"><span class="hc-art">${productArt(p)}</span></div>`;

  const reviewItems = (v.reviews || []).slice(0, 5);
  const reviewTotal = Number(v.review_count || reviewItems.length || 0);
  const average = Number(v.rating || 0);
  const reviewedOrderIds = new Set((v.reviews || []).map(review => String(review.order_id || '')));
  const eligibleReviewOrders = state.session
    ? (state.myOrders || []).filter(order =>
        order.status === 'completed' &&
        !reviewedOrderIds.has(String(order.id)) &&
        (order.order_items || []).some(item => String(item.vendor_id) === String(v.id) && item.fulfillment_status === 'completed')
      )
    : [];
  const reviewFormHtml = !state.session
    ? `<div class="product-review-gate"><p>ចូលគណនី និងទិញទំនិញពីហាងនេះ ដើម្បីអាចវាយតម្លៃអ្នកលក់បាន។</p><button type="button" data-review-login>ចូលគណនី</button></div>`
    : eligibleReviewOrders.length
      ? `<form id="productReviewForm" class="product-review-form" data-rating="5">
          <h3>ចែករំលែកបទពិសោធន៍ទិញទំនិញ</h3>
          <p>ជ្រើសរើសផ្កាយ ១ ដល់ ៥ និងសរសេរមតិយោបល់របស់អ្នក។</p>
          <div class="product-review-star-picker" role="group" aria-label="ការវាយតម្លៃផ្កាយ">
            ${[1,2,3,4,5].map(value => `<button type="button" class="${value <= 5 ? 'active' : ''}" data-review-rating="${value}" aria-label="${value} ផ្កាយ" aria-pressed="${value === 5}">★</button>`).join('')}
          </div>
          <label><span>ការបញ្ជាទិញដែលបានបញ្ចប់</span><select name="order_id" class="field" required>${eligibleReviewOrders.map(order => `<option value="${esc(order.id)}">#${esc(String(order.id).slice(0,8))} · ${fmtDate(order.created_at)}</option>`).join('')}</select></label>
          <label><span>មតិយោបល់ (មិនចាំបាច់)</span><textarea name="comment" class="field" rows="3" maxlength="1200" placeholder="សរសេរអំពីគុណភាពទំនិញ និងសេវាកម្មរបស់ហាង..."></textarea></label>
          <div class="review-photo-picker"><span>រូបភាព (មិនចាំបាច់ · អតិបរមា ៥)</span><div class="review-photo-list" id="reviewPhotoList"><label class="review-photo-add" aria-label="បន្ថែមរូបភាព">${ic('camera', 20)}<small>បន្ថែមរូប</small><input type="file" id="reviewPhotoInput" accept="image/jpeg,image/png,image/webp" multiple hidden></label></div></div>
          <button type="submit" class="product-review-submit">ផ្ញើការវាយតម្លៃ</button>
        </form>`
      : `<div class="product-review-gate"><p>${reviewedOrderIds.size ? 'អ្នកបានវាយតម្លៃការបញ្ជាទិញដែលមានរួចហើយ។' : 'អាចវាយតម្លៃបានក្រោយពេលការបញ្ជាទិញពីហាងនេះត្រូវបានបញ្ចប់។'}</p></div>`;

  // Vehicles (cars, motorbikes, bikes…) are arranged by chat, not bought by cart.
  const contactOnly = p.category === 'vehicles';
  // Phones: long sections open in a side panel (like the cart) from these rows.
  const specEntries = productDetailSpecEntries(p);
  const narrativeLine = String(detailContent.narrative || '').split(/\n/).map(line => line.trim()).find(Boolean) || '';
  const locationLine = [p.location, p.address].filter(Boolean).join(' · ');
  const sheetRows = [
    skin ? null : ['spec', 'sliders', 'លក្ខណៈបច្ចេកទេស', specEntries.slice(0, 3).map(([, value]) => value).join(' · ') || (detailContent.freeGifts.length ? detailContent.freeGifts.slice(0, 2).join(' · ') : '')],
    ['desc', 'file', 'ការពិពណ៌នា', narrativeLine],
    detailContent.warranty.length ? ['warranty', 'shield-check', 'ការធានា', detailContent.warranty.join(' · ')] : null,
    (locationLine || (p.specifications && p.specifications.google_map_url) || p.google_map_url) ? ['location', 'pin', 'ទីតាំង', locationLine] : null,
    ['reviews', 'star', 'ការវាយតម្លៃពីអ្នកទិញ', reviewTotal ? '★ ' + average.toFixed(1) + ' · ' + reviewTotal + ' ការវាយតម្លៃ' : '']
  ].filter(Boolean);
  const sheetMenuHtml = `<nav class="product-sheet-menu" aria-label="ព័ត៌មានលម្អិត">${sheetRows.map(([key, icon, label, hint]) => `<button type="button" class="product-sheet-row" data-product-sheet="${key}"><span class="product-sheet-row-icon" aria-hidden="true">${ic(icon, 17)}</span><span class="product-sheet-row-text"><b>${label}</b>${hint ? `<small data-user-content>${esc(hint)}</small>` : ''}</span><span class="product-sheet-row-arrow" aria-hidden="true">${ic('chevronRight', 16)}</span></button>`).join('')}</nav>`;
  // Phone layout (Khmer24-style): photo edge to edge, title / place · time / price, buyer tips,
  // one description list, map, seller, similar items, and a bottom bar. Shown only ≤640px.
  const k24Saved = isItemSaved('product', p.id);
  const k24Phone = String(vendorRecord.contact_phone || p.specifications?.contact_phone || '').trim();
  const k24Old = !selectedVariant && discountPercent(p.original_price, effectivePrice) ? money(p.original_price) : '';
  const k24Lines = skin ? [] : [
    ['ប្រភេទ', esc(categoryName)],
    productTypeOf(p) ? ['ប្រភេទរង', esc(productTypeOf(p))] : null,
    ...specEntries.map(([key, value]) => [esc(key), esc(value)]),
    ['កូដ', postCodeChip(p.id)],
    !contactOnly && stockLabel ? ['ស្តុក', esc(stockLabel)] : null
  ].filter(Boolean);
  const k24Html = k24DetailHtml({
    saveItem: { ...p, listing_type: 'product' },
    images: images.map(im => im.image_url),
    title: p.title,
    meta: categoryName,
    descTitle: skin ? 'ការពិពណ៌នា' : 'ព័ត៌មានទំនិញ',
    placeholderHtml: `<span class="hc-art">${productArt(p)}</span>`,
    qtyHtml: qtyHtml && `<div class="hc-qty">${qtyHtml}</div>`,
    priceHtml: `<b>${money(effectivePrice)}</b>${k24Old ? `<s>${k24Old}</s><em class="hc-off">−${discountPercent(p.original_price, effectivePrice)}%</em>` : ''}`,
    stickyPrice: money(effectivePrice),
    lines: k24Lines,
    descHtml: renderProductDescriptionHtml(detailContent.narrative || ''),
    // No safety tips and no map on a product (owner decision 2026-12-21): Houtly is one shop.
    noSafety: true,
    locationHtml: '', // The address and contacts are in the footer (owner 2026-12-23); PC keeps the «ទីតាំង» tab.
    sellerHtml: '', // Houtly is one shop: no shop block on the product page.
    barHtml: contactOnly
      ? `${k24Phone ? `<a class="k24-tab" href="tel:${esc(k24Phone.replace(/[^\d+]/g, ''))}">${ic('phone', 24)}<small>ហៅ</small></a>` : ''}<button type="button" class="k24-tab" data-product-action="chat">${ic('chat', 24)}<small>ឆាត</small></button>`
      : `<button type="button" class="k24-tab" data-product-action="cart">${ic('cart', 24)}<small>ដាក់កន្ត្រក</small>${cartCountBadge()}</button><button type="button" class="k24-tab" data-product-action="chat">${ic('chat', 24)}<small>ឆាត</small></button><button type="button" class="k24-bar-buy" data-product-action="buy">ទិញឥឡូវនេះ</button>`
  });
  renderProductDetailMarkup($('productDetail'), `
  <div class="product-detail-page${contactOnly ? ' is-contact-only' : ''}">
    ${k24Html}
    <section class="product-hero-grid">
      <div class="product-gallery-col">
        <div class="product-detail-gallery">${galleryHtml}</div>
      </div>
      <div class="product-detail-info">

        <div class="product-heading-block">
          <nav class="product-crumbs" aria-label="ទីតាំងទំព័រ"><button type="button" data-product-crumb="home" aria-label="ទំព័រដើម">${ic('home', 16)}</button><span aria-hidden="true">›</span>${p.category ? `<button type="button" data-product-crumb="category">ទំនិញទាំងអស់</button><span aria-hidden="true">›</span><button type="button" data-product-crumb="sub">${esc(shownCategoryName(p))}</button>` : ''}</nav>
          <h1 class="product-detail-title">${esc(p.title)}</h1>
          <div class="product-posted-date">
            <span class="product-category-badge">${esc(categoryName)}</span>
            <span class="product-meta-separator" aria-hidden="true">·</span>
            <button type="button" class="product-code-copy" data-copy-product-code="${esc(selectedVariant?.sku || p.product_code || postCodeOf(p.id))}" aria-label="ចម្លងលេខសម្គាល់ទំនិញ" title="ចម្លងលេខសម្គាល់ទំនិញ"><span data-user-content>${esc(selectedVariant?.sku || p.product_code || postCodeOf(p.id))}</span>${ic('copy', 14)}</button>
          </div>
          <div class="product-price-stock-row">
            <strong class="product-facts-price">${money(effectivePrice)}</strong>${!selectedVariant && discountPercent(p.original_price, effectivePrice) ? `<s class="product-facts-old">${money(p.original_price)}</s><em class="pr-off">-${discountPercent(p.original_price, effectivePrice)}%</em>` : ''}
          </div>
          ${p.variants?.length ? `<section class="product-variant-picker"><b>ជ្រើសរើសជម្រើស</b><div class="product-variant-options">${p.variants.map(variant => `<button type="button" data-product-variant="${esc(variant.id)}" class="${String(selectedVariant?.id) === String(variant.id) ? 'is-selected' : ''}" aria-pressed="${String(selectedVariant?.id) === String(variant.id)}" ${Number(variant.stock) <= 0 ? 'disabled' : ''}><span>${esc(variant.option_value)}</span>${Number(variant.stock) <= 0 ? '<small class="product-variant-stock">អស់ស្តុក</small>' : ''}</button>`).join('')}</div></section>` : ''}
          ${contactOnly ? '' : `<div class="product-qty-row">${qtyHtml}<span class="product-stock-badge ${inStock ? '' : 'is-out'}">${ic(inStock ? 'checkcircle' : 'xcircle', 14)} ${stockLabel}</span></div>`}
          <div class="product-primary-actions">
            ${contactOnly ? `
            <button type="button" ${listingSaveButtonAttrs({...p,listing_type:'product'}).replace('class="', 'class="product-chat-primary ')}>${ic('heart', 18)} ${isItemSaved('product', p.id) ? 'បានរក្សាទុក' : 'រក្សាទុក'}</button>` : `<button type="button" class="product-chat-primary product-cart-primary" data-product-action="cart"${inStock ? '' : ' disabled'}>${ic('cart', 19)} បញ្ចូលកន្ត្រក</button>
            <button type="button" class="product-buy-primary" data-product-action="buy"${inStock ? '' : ' disabled'}>${ic('zap', 18)} ទិញឥឡូវនេះ</button>
            <button type="button" ${listingSaveButtonAttrs({...p,listing_type:'product'}).replace('class="', 'class="product-save-icon ')} aria-label="${isItemSaved('product', p.id) ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក'}" title="${isItemSaved('product', p.id) ? 'បានរក្សាទុក' : 'រក្សាទុក'}">${ic('heart', 20)}</button>
            `}
            <button type="button" class="product-save-icon product-chat-icon" data-product-action="chat" aria-label="${esc(marketplaceUiText('ឆាតជាមួយអ្នកលក់'))}" title="${esc(marketplaceUiText('ឆាតជាមួយអ្នកលក់'))}">${ic('chat', 20)}</button>
          </div>
          ${detailContent.promotions.length ? `<div class="product-short-caption-offers" aria-label="ប្រូម៉ូសិន">
            ${detailContent.promotions.map(offer => `<div class="product-short-offer"><span class="product-short-offer-label">${ic('tag', 13)} ប្រូម៉ូសិន</span><span>${esc(offer)}</span></div>`).join('')}
          </div>` : ''}
        </div>

        ${contactOnly ? '' : `<ul class="product-trust-row" aria-label="Houtly">
          <li>${ic('shield-check', 26)}<span><b>សុវត្ថិភាព</b><small>ការទិញ</small></span></li>
          <li>${ic('truck', 26)}<span><b>ដឹកជញ្ជូនលឿន</b><small>ទូទាំងប្រទេស</small></span></li>
          <li>${ic('headphones', 26)}<span><b>ជំនួយអតិថិជន</b><small>010 33 33 38</small></span></li>
        </ul>`}
        ${sheetMenuHtml}
        <!-- PC: details, description and reviews in tabs under the buy buttons (owner 2026-12-23). -->
      <div class="product-tabs-card">
        <div class="product-tabs" role="tablist" aria-label="ព័ត៌មានទំនិញ">
          ${skin ? '' : `<button type="button" role="tab" id="productTabInfo" aria-controls="productPanelInfo" aria-selected="true" data-product-tab="info">${ic('sliders', 18)} ព័ត៌មានទំនិញ</button>`}
          <button type="button" role="tab" id="productTabDesc" aria-controls="productPanelDesc" aria-selected="${skin}" ${skin ? '' : 'tabindex="-1"'} data-product-tab="desc">${ic('file', 18)} ការពិពណ៌នា</button>
          <button type="button" role="tab" id="productTabReviews" aria-controls="productPanelReviews" aria-selected="false" tabindex="-1" data-product-tab="reviews">${ic('star', 18)} ការវាយតម្លៃ</button>
          <button type="button" role="tab" id="productTabPlace" aria-controls="productPanelPlace" aria-selected="false" tabindex="-1" data-product-tab="place">${ic('pin', 18)} ទីតាំង</button>
        </div>
        ${skin ? '' : `<div class="product-tab-panel" role="tabpanel" id="productPanelInfo" aria-labelledby="productTabInfo">
        <article class="product-detail-description">
            <section class="product-spec-section">
              <h2>${ic('sliders', 18)} លក្ខណៈបច្ចេកទេស</h2>
              <div class="product-spec-layout">
                <div class="product-spec-primary">
                  <h3>ព័ត៌មានបច្ចេកទេសសំខាន់ៗ</h3>
                  <div class="product-spec-list is-two-col">
                    ${productDetailSpecEntries(p).map(([key,value])=>`<p class="product-spec-item"><strong>${esc(key)}</strong><span>${esc(value)}</span></p>`).join('') || '<p class="product-spec-empty">មិនទាន់មានទិន្នន័យបច្ចេកទេសដែលបានបញ្ជាក់ទេ។</p>'}
                  </div>
                </div>
                ${renderProductSpecSidePanel(p, detailContent.freeGifts)}
              </div>
            </section>
          </article>
        </div>`}
        <div class="product-tab-panel" role="tabpanel" id="productPanelDesc" aria-labelledby="productTabDesc" ${skin ? '' : 'hidden'}>
          <article class="product-detail-description">
            <section class="product-description-copy">
              <h2>${ic('file', 18)} ការពិពណ៌នា</h2>
              <div class="product-full-description product-narrative-description">${renderProductDescriptionHtml(detailContent.narrative || 'មិនទាន់មានការពិពណ៌នាលម្អិតទេ។')}</div>
            </section>
            ${skin ? renderProductSpecSidePanel(p, detailContent.freeGifts) : ''}

            ${detailContent.warranty.length ? `<section class="product-warranty-section">
              <h2>${ic('shield-check', 18)} ការធានា</h2>
              <p>${detailContent.warranty.map(esc).join(' · ')}</p>
            </section>` : ''}
            <!-- No «រាយការណ៍ / ចែករំលែក / កូដ» row on the PC product page (owner 2026-12-21). -->
          </article>
        </div>
        <div class="product-tab-panel" role="tabpanel" id="productPanelReviews" aria-labelledby="productTabReviews" hidden>
        <div class="product-trust-reviews-grid">
            ${renderProductReviewsSection(v, reviewFormHtml)}
          </div>
        </div>
        <div class="product-tab-panel" role="tabpanel" id="productPanelPlace" aria-labelledby="productTabPlace" hidden>${window.HoutlySignboard?.placeHtml?.() || ''}</div>
      </div>
      </div>
    </section>

    ${relatedProductsHtml(p)}

    <div class="product-mobile-actions">
      <button type="button" data-product-action="chat">${ic('chat', 16)}<span>ឆាត</span></button>
      ${contactOnly ? `<button type="button" ${listingSaveButtonAttrs({...p,listing_type:'product'}).replace('class="', 'class="listing-mobile-save ')}>${ic('heart', 16)}<span>${isItemSaved('product', p.id) ? 'បានរក្សាទុក' : 'រក្សាទុក'}</span></button>` : `<button type="button" class="product-mobile-cart" data-product-action="cart">${ic('cart', 16)}<span>បញ្ចូលកន្ត្រក</span></button><button type="button" ${listingSaveButtonAttrs({...p,listing_type:'product'}).replace('class="', 'class="product-mobile-save ')} aria-label="${isItemSaved('product', p.id) ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក'}" title="${isItemSaved('product', p.id) ? 'បានរក្សាទុក' : 'រក្សាទុក'}">${ic('heart', 18)}</button><button type="button" class="brand-gradient product-mobile-buy" data-product-action="buy">${ic('bag', 16)}<span>ទិញឥឡូវនេះ</span></button>`}
    </div>
  </div>`, options);

  // Populate the adjacent details popup for product listings as well as jobs/properties.
  if (typeof closeProductSheet === 'function') closeProductSheet();
  $('productDetail').querySelectorAll('[data-product-sheet]').forEach(row => row.addEventListener('click', () => openProductSheet(row.dataset.productSheet, row.querySelector('b')?.textContent || '')));

  const copyProductIdButton = $('productDetail').querySelector('[data-copy-product-code]');
  copyProductIdButton?.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    void copyProductCode(copyProductIdButton);
  });

  $('productDetail').querySelectorAll('[data-product-variant]').forEach(button => button.addEventListener('click', () => {
    const variant = (p.variants || []).find(item => String(item.id) === String(button.dataset.productVariant));
    if (!variant) return;
    state.currentVariantId = variant.id;
    renderProductDetail();
  }));
  $('productDetail').querySelector('[data-product-crumb="home"]')?.addEventListener('click', () => void showView('home'));
  $('productDetail').querySelector('[data-product-crumb="category"]')?.addEventListener('click', () => openCategoryPage(p.category, 'all'));
  $('productDetail').querySelector('[data-product-crumb="sub"]')?.addEventListener('click', () => openCategoryPage(p.category, inferMarketplaceSubcategory(p) || 'all'));
  bindK24Detail($('productDetail'), images.map(im => im.image_url));
  $('productDetail').querySelector('[data-review-login]')?.addEventListener('click', () => openAuth('login'));
  $('productReviews')?.addEventListener('click', event => {
    const filterButton = event.target.closest('[data-review-filter]');
    if (filterButton) {
      state.reviewFilter = state.reviewFilter === filterButton.dataset.reviewFilter ? 'all' : filterButton.dataset.reviewFilter;
      const y = window.scrollY; renderProductDetail(); window.scrollTo(0, y);
      return;
    }
    const photo = event.target.closest('[data-review-photo]');
    if (photo) {
      const review = (v.reviews || []).find(r => String(r.id || '') === photo.dataset.reviewId);
      const urls = review?.images?.length ? review.images : [photo.dataset.reviewPhoto];
      openReviewPhotoViewer(urls, Math.max(0, Number(photo.dataset.photoIndex) || 0));
    }
  });
  const reviewForm = $('productReviewForm');
  const reviewPhotos = [];
  const drawReviewPhotos = () => {
    const listEl = $('reviewPhotoList');
    if (!listEl) return;
    listEl.querySelectorAll('.review-photo-item').forEach(el => { URL.revokeObjectURL(el.dataset.url); el.remove(); });
    const add = listEl.querySelector('.review-photo-add');
    reviewPhotos.forEach((file, index) => {
      const url = URL.createObjectURL(file);
      const item = document.createElement('span');
      item.className = 'review-photo-item';
      item.dataset.url = url;
      item.innerHTML = '<img src="' + url + '" alt=""><button type="button" data-review-photo-remove="' + index + '" aria-label="ដករូបនេះចេញ">' + ic('x', 12) + '</button>';
      listEl.insertBefore(item, add);
    });
    if (add) add.hidden = reviewPhotos.length >= 5;
  };
  $('reviewPhotoInput')?.addEventListener('change', event => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    for (const file of Array.from(event.target.files || [])) {
      if (reviewPhotos.length >= 5) { toast('អាចដាក់រូបបានអតិបរមា ៥ រូប។', 'warning'); break; }
      if (!allowed.includes(file.type) || file.size > 20 * 1024 * 1024) { toast('សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។', 'warning'); continue; }
      reviewPhotos.push(file);
    }
    event.target.value = '';
    drawReviewPhotos();
  });
  $('reviewPhotoList')?.addEventListener('click', event => {
    const remove = event.target.closest('[data-review-photo-remove]');
    if (remove) { reviewPhotos.splice(Number(remove.dataset.reviewPhotoRemove), 1); drawReviewPhotos(); }
  });
  if (reviewForm) {
    reviewForm.querySelectorAll('[data-review-rating]').forEach(star => star.addEventListener('click', () => {
      const rating = Number(star.dataset.reviewRating);
      reviewForm.dataset.rating = String(rating);
      reviewForm.querySelectorAll('[data-review-rating]').forEach(option => {
        const active = Number(option.dataset.reviewRating) <= rating;
        option.classList.toggle('active', active);
        option.setAttribute('aria-pressed', String(Number(option.dataset.reviewRating) === rating));
      });
    }));
    reviewForm.addEventListener('submit', async event => {
      event.preventDefault();
      if (!requireLogin()) return;
      const submit = reviewForm.querySelector('[type="submit"]');
      submit.disabled = true;
      try {
        const body = new FormData();
        body.append('order_id', new FormData(reviewForm).get('order_id') || '');
        body.append('rating', String(Number(reviewForm.dataset.rating || 5)));
        body.append('comment', new FormData(reviewForm).get('comment') || '');
        reviewPhotos.forEach(file => body.append('images', file));
        const result = await apiUploadWithProgress('/api/vendors/' + encodeURIComponent(v.id) + '/reviews', body, progress => {
          if (reviewPhotos.length) submit.textContent = 'កំពុងផ្ញើ ' + progress + '%';
        });
        if (result?.error) throw new Error(result.error);
        const refreshed = await api('/api/vendors/' + encodeURIComponent(v.id) + '/ratings');
        state.currentVendor = refreshed.data;
        renderProductDetail();
        toast('បានផ្ញើការវាយតម្លៃរួចរាល់។');
      } catch (error) {
        toast(error.message || 'មិនអាចផ្ញើការវាយតម្លៃបានទេ។','error');
        submit.disabled = false;
      }
    });
  }
  // A blurred copy of the current photo fills the empty bands around it (see .product-gallery-stage::before).
  const setGalleryBlur = (stage, url) => {
    if (!stage || !url) return;
    stage.style.setProperty('--gallery-bg', 'url("' + String(url).replace(/["\\]/g, '\\$&') + '")');
  };

  const updateGallery = (idx) => {
    if (!galleryCount) return;
    const nextIndex = (idx + galleryCount) % galleryCount;
    state.productGalleryVideoActive = Boolean(hasVideo && nextIndex === images.length);
    if (!state.productGalleryVideoActive) state.productGalleryIndex = nextIndex;
    const stage = $('productDetail').querySelector('.product-gallery-stage');
    stage?.classList.toggle('is-video', state.productGalleryVideoActive);
    const currentFrame = stage?.querySelector('[data-product-gallery-video]');
    const currentImage = stage?.querySelector('#productMainImage');
    if (currentFrame) {
      if (images[state.productGalleryIndex]) {
        const image = document.createElement('img');
        image.id = 'productMainImage';
        image.src = images[state.productGalleryIndex].image_url;
        image.alt = p.title || 'រូបភាពផលិតផល';
        image.dataset.galleryZoom = '';
        currentFrame.replaceWith(image);
      } else {
        currentFrame.remove();
      }
    } else if (!state.productGalleryVideoActive && currentImage) {
      currentImage.src = images[state.productGalleryIndex].image_url;
    }
    if (!state.productGalleryVideoActive && images[state.productGalleryIndex]) setGalleryBlur(stage, images[state.productGalleryIndex].image_url);
    if (state.productGalleryVideoActive) {
      const popupVendor = p.vendors || p.vendor || {};
      openListingVideoPopup(p.youtube_video_url, p.title, {
        storeName: popupVendor.store_name || p.store_name || 'ហាងអ្នកលក់',
        storeAvatar: popupVendor.store_logo_url || popupVendor.logo_url || p.store_logo_url || '',
        listingId: p.id || '',
        vendorId: p.vendor_id || popupVendor.id || '',
        category: p.category || '',
        source: 'product-gallery',
        storeVerified: popupVendor.status === 'approved',
        productTitle: p.title || '',
        productPrice: p.price_label != null ? p.price_label : p.price,
        productImage: productImage(p) || (Array.isArray(p.image_urls) ? p.image_urls[0] : '') || p.image_url || p.cover_url || ''
      });
    }
    else closeListingVideoPopup();
    $('productGalleryThumbs')?.querySelectorAll('[data-image]').forEach((b) => b.classList.toggle('active', !state.productGalleryVideoActive && Number(b.dataset.image) === state.productGalleryIndex));
    $('productGalleryThumbs')?.querySelector('[data-gallery-video]')?.classList.toggle('active', state.productGalleryVideoActive);
    $('productGalleryThumbs')?.querySelector('.product-gallery-thumb.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    const counter = $('productDetail').querySelector('.product-gallery-counter');
    if (counter) counter.textContent = `${state.productGalleryVideoActive ? galleryCount : state.productGalleryIndex + 1} / ${galleryCount}`;
    const zoomImage = $('productDetail').querySelector('[data-gallery-zoom]');
    if (zoomImage) zoomImage.onclick = openProductLightbox;
    if (state.productLightboxOpen && !state.productGalleryVideoActive) updateProductLightbox();
    if (state.productGalleryVideoActive && state.productLightboxOpen) closeProductLightbox();
  };

  $('productDetail').querySelectorAll('[data-image]').forEach((b) => b.addEventListener('click', () => updateGallery(Number(b.dataset.image))));
  $('productDetail').querySelector('[data-gallery-video]')?.addEventListener('click', () => updateGallery(images.length));
  $('productDetail').querySelectorAll('[data-gallery-step]').forEach((b) => b.addEventListener('click', () => {
    const current = state.productGalleryVideoActive ? images.length : state.productGalleryIndex;
    updateGallery(current + Number(b.dataset.galleryStep));
  }));
  // Swipe left/right on the main image (phones and tablets) moves through the album.
  const galleryStage = $('productDetail').querySelector('.product-gallery-stage');
  if (galleryStage && !state.productGalleryVideoActive) setGalleryBlur(galleryStage, images[state.productGalleryIndex]?.image_url);
  // The product photo frame has a fixed 1:1 layout; image dimensions never resize the gallery.
  if (galleryStage && galleryCount > 1) {
    let touchStartX = null, touchStartY = null;
    galleryStage.addEventListener('touchstart', (event) => { const t = event.touches[0]; touchStartX = t.clientX; touchStartY = t.clientY; }, { passive: true });
    galleryStage.addEventListener('touchend', (event) => {
      if (touchStartX == null) return;
      const t = event.changedTouches[0];
      const dx = t.clientX - touchStartX, dy = t.clientY - touchStartY;
      touchStartX = touchStartY = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      const current = state.productGalleryVideoActive ? images.length : state.productGalleryIndex;
      const next = current + (dx < 0 ? 1 : -1);
      if (next >= 0 && next < images.length) updateGallery(next);
    }, { passive: true });
  }
  const initialZoomImage = $('productDetail').querySelector('[data-gallery-zoom]');
  if (initialZoomImage) initialZoomImage.onclick = openProductLightbox;
  $('productDetail').querySelector('[data-gallery-zoom-button]')?.addEventListener('click', openProductLightbox);

  $('productDetail').querySelectorAll('[data-product-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.productAction;
      const qty = Math.max(1, Number(document.querySelector('#productDetail [data-product-qty-value]')?.textContent) || 1);
      if (kind === 'buy') {
        if (qty === 1) openCheckout(p);
        else {
          // Buy several at once: checkout as one line with that quantity.
          if (!requireLogin()) return;
          if (!isInStock((selectedVariant || p).stock, stockQuantityOf(selectedVariant || p))) { toast('ទំនិញនេះអស់ស្តុកហើយ។', 'warning'); return; }
          openCheckoutForItems([{ product_id: p.id, variant_id: selectedVariant?.id || null, quantity: qty, title: p.title || '', variant_label: selectedVariant?.label || selectedVariant?.name || '', price: Number(effectivePrice) || 0, image: productImage(p) || '', store: (p.vendors || p.vendor || {}).store_name || '' }]);
        }
      }
      if (kind === 'cart') addToCart(p, { variant: selectedVariant, price: effectivePrice, quantity: qty });
      if (kind === 'save') Promise.resolve(saveAction(p.id, btn));
      // Seller chat is retired (Note.md 13.18): product questions go to the customer-to-Admin support chat.
      if (kind === 'chat') void window.openHoutlySupportChat?.({ product: p });
    });
  });

  bindRelatedProducts();
  if (typeof refreshProductStoreCount === 'function') void refreshProductStoreCount(v.id);
}

let productDetailZoomController = null;
function applyProductLightboxTransform() {
  if (productDetailZoomController) {
    productDetailZoomController.setZoom(state.productLightboxZoom || 1);
    return;
  }
  const image = $('productLightboxImage');
  if (!image) return;
  image.style.transform = `translate3d(${state.productLightboxPanX || 0}px, ${state.productLightboxPanY || 0}px, 0) scale(${state.productLightboxZoom || 1})`;
}

function updateProductLightbox() {
  const images = (state.currentProduct?.product_images || []).filter((item) => item.image_url);
  const image = images[state.productGalleryIndex];
  if (!image) return;
  $('productLightboxImage').src = image.image_url;
  $('productLightboxCount').textContent = `${state.productGalleryIndex + 1} / ${images.length}`;
  state.productLightboxZoom = 1;
  state.productLightboxPanX = 0;
  state.productLightboxPanY = 0;
  applyProductLightboxTransform();
}

function openProductLightbox() {
  if (!(state.currentProduct?.product_images || []).some((item) => item.image_url)) return;
  state.productLightboxOpen = true;
  updateProductLightbox();
  $('productLightbox').classList.add('open');
  $('productLightbox').setAttribute('aria-hidden', 'false');
  syncBodyScrollLock();
  state.productLightboxBack = overlayBackGuard(closeProductLightbox);
}

function closeProductLightbox() {
  const release = state.productLightboxBack; state.productLightboxBack = null; release?.();
  state.productLightboxOpen = false;
  $('productLightbox').classList.remove('open');
  $('productLightbox').setAttribute('aria-hidden', 'true');
  syncBodyScrollLock();
}

/* --------------------------------------------------------------------------
   9. Storefront View
   -------------------------------------------------------------------------- */








/* --------------------------------------------------------------------------
   10. Profile, Orders & Saved Items
   -------------------------------------------------------------------------- */

/* Real number of saved items (products + posts) on the header and mobile-nav hearts. */
function updateSavedCount() {
  const count = state.session ? state.savedIds.size + (state.savedListingKeys?.size || 0) : 0;
  document.querySelectorAll('[data-saved-count]').forEach((badge) => {
    badge.hidden = count < 1;
    badge.textContent = count > 99 ? '99+' : String(count);
  });
  document.querySelectorAll('[data-home-side="saved"], #mobileMarketNav [data-action="saved"]').forEach((button) => {
    const label = marketplaceUiText('ទំនិញដែលបានរក្សាទុក');
    button.setAttribute('aria-label', count ? label + ' (' + count + ')' : label);
  });
}

function syncProductSaveButtons(productId, isSaved) {
  queueMicrotask(updateSavedCount);
  const id = String(productId || '');
  const currentDetailId = String(state.currentProduct?.id || '');
  // Product-page hearts use data-save-type="product" / data-save-id, so include them too.
  document.querySelectorAll('[data-action="save"][data-id], [data-product-action="save"], [data-save-type="product"][data-save-id]').forEach(node => {
    const nodeId = String(node.dataset.id || node.dataset.saveId || (node.hasAttribute('data-product-action') ? currentDetailId : ''));
    if (nodeId !== id) return;
    node.classList.toggle('is-saved', Boolean(isSaved));
    node.classList.toggle('saved', Boolean(isSaved));
    node.setAttribute('aria-pressed', String(Boolean(isSaved)));
    node.setAttribute('aria-label', isSaved ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក');
    node.setAttribute('title', isSaved ? 'បានរក្សាទុក' : 'រក្សាទុក');
    const label = node.querySelector('span');
    if (label) label.textContent = isSaved ? 'បានរក្សាទុក' : 'រក្សាទុក';
  });
}

async function saveAction(productId, button) {
  const id = String(productId || '').trim();
  if (!id || !requireLogin()) return false;
  state.savingProductIds ||= new Set();
  if (state.savingProductIds.has(id)) return state.savedIds.has(id);
  const wasSaved = [...state.savedIds].some(value => String(value) === id);
  const isSaved = !wasSaved;
  const matchingButtons = [...document.querySelectorAll('[data-action="save"][data-id], [data-product-action="save"]')]
    .filter(node => String(node.dataset.id || (node.hasAttribute('data-product-action') ? state.currentProduct?.id || '' : '')) === id);
  state.savingProductIds.add(id);

  // Optimistically update every instance of this product so the icon responds immediately.
  if (isSaved) state.savedIds.add(id);
  else state.savedIds = new Set([...state.savedIds].filter(value => String(value) !== id));
  syncProductSaveButtons(id, isSaved);
  if (isSaved) uxBeat(matchingButtons);
  matchingButtons.forEach(node => { node.disabled = true; });

  try {
    await api('/api/saved/' + encodeURIComponent(id), { method: isSaved ? 'POST' : 'DELETE' });
    void refreshSavedSection();
    return isSaved;
  } catch (error) {
    // Roll back the optimistic state if the server rejects the request.
    if (wasSaved) state.savedIds.add(id);
    else state.savedIds = new Set([...state.savedIds].filter(value => String(value) !== id));
    syncProductSaveButtons(id, wasSaved);
    toast(error.message || 'មិនអាចរក្សាទុកបានទេ។ សូមព្យាយាមម្តងទៀត។', 'error');
    throw error;
  } finally {
    state.savingProductIds.delete(id);
    matchingButtons.forEach(node => { node.disabled = false; });
    if (button && !matchingButtons.includes(button)) button.disabled = false;
  }
}
/* One save system for every post type: products use /api/saved, jobs and
   real-estate posts use /api/listing-saves. Every button shows the same heart,
   the same labels and the same toasts, and stays in sync across the page. */
const saveKey = (type, id) => (type || 'product') + ':' + String(id || '');

function isItemSaved(type, id) {
  if (!type || type === 'product') return state.savedIds.has(String(id || ''));
  return state.savedListingKeys.has(saveKey(type, id));
}

function saveHeartButton(type, id) {
  const saved = isItemSaved(type, id);
  const attrs = !type || type === 'product'
    ? `data-action="save" data-id="${esc(id)}"`
    : `data-action="save-listing" data-save-type="${esc(type)}" data-save-id="${esc(id)}"`;
  return `<button class="hv heart ${saved ? 'saved is-saved' : ''}" type="button" ${attrs} aria-label="${saved ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក'}" title="${saved ? 'បានរក្សាទុក' : 'រក្សាទុក'}" aria-pressed="${saved ? 'true' : 'false'}">${ic('heart', 18)}</button>`;
}

function syncListingSaveButtons(type, id, isSaved) {
  queueMicrotask(updateSavedCount);
  document.querySelectorAll('[data-save-type][data-save-id]').forEach(node => {
    if (node.dataset.saveType !== type || String(node.dataset.saveId) !== String(id)) return;
    node.classList.toggle('is-saved', Boolean(isSaved));
    node.classList.toggle('saved', Boolean(isSaved));
    node.setAttribute('aria-pressed', String(Boolean(isSaved)));
    node.setAttribute('aria-label', isSaved ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក');
    node.setAttribute('title', isSaved ? 'បានរក្សាទុក' : 'រក្សាទុក');
    const label = node.querySelector('span');
    if (label) label.textContent = isSaved ? 'បានរក្សាទុក' : 'រក្សាទុក';
  });
}

async function toggleSave(type, id, button) {
  if (!type || type === 'product') return saveAction(id, button);
  const key = saveKey(type, id);
  if (!id || !requireLogin()) return false;
  state.savingListingKeys ||= new Set();
  if (state.savingListingKeys.has(key)) return state.savedListingKeys.has(key);
  const wasSaved = state.savedListingKeys.has(key);
  const isSaved = !wasSaved;
  state.savingListingKeys.add(key);
  if (isSaved) state.savedListingKeys.add(key); else state.savedListingKeys.delete(key);
  syncListingSaveButtons(type, id, isSaved);
  if (isSaved && button) uxBeat([button]);
  try {
    if (isSaved) await api('/api/listing-saves', { method: 'POST', body: JSON.stringify({ listing_type: type, id }) });
    else await api('/api/listing-saves/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), { method: 'DELETE' });
    void refreshSavedSection();
    return isSaved;
  } catch (error) {
    if (wasSaved) state.savedListingKeys.add(key); else state.savedListingKeys.delete(key);
    syncListingSaveButtons(type, id, wasSaved);
    toast(error.message || 'មិនអាចរក្សាទុកបានទេ។ សូមព្យាយាមម្តងទៀត។', 'error');
    throw error;
  } finally {
    state.savingListingKeys.delete(key);
  }
}


/* Saved products, newest first. */
async function loadAllSaved() {
  const products = await loadSaved();
  const entries = products.filter(row => row.products).map(row => ({ type: 'product', id: row.products.id, at: row.created_at, product: row.products }));
  return entries.sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
}

function savedEntryCard(entry) {
  if (entry.type === 'product') {
    const p = entry.product;
    return savedItemMarkup({ type: 'product', id: p.id, title: p.title, image: productImage(p), price: money(p.price), subtitle: p.vendors?.store_name || '' });
  }
  const item = entry.listing;
  const period = ({daily:' / ថ្ងៃ',monthly:' / ខែ',yearly:' / ឆ្នាំ'}[item.price_period] || '');
  const price = item.price_label == null ? 'ទាក់ទងសួរតម្លៃ' : money(item.price_label) + period;
  return savedItemMarkup({ type: item.listing_type, id: item.id, title: item.title, image: item.image_url, price, subtitle: 'អចលនទ្រព្យ' + (item.listing_subtitle ? ' · ' + item.listing_subtitle : '') });
}

function savedItemMarkup({ type, id, title, image, price, subtitle }) {
  return `<div class="saved-item" data-saved-card="${esc(type)}:${esc(id)}">
    <button type="button" class="saved-item-thumb" data-open-saved-type="${esc(type)}" data-open-saved-id="${esc(id)}" aria-label="មើល ${esc(title)}">${image ? `<img src="${esc(image)}" alt="" loading="lazy">` : ic('image', 20)}</button>
    <div class="saved-item-body">
      <button type="button" class="saved-item-title" data-open-saved-type="${esc(type)}" data-open-saved-id="${esc(id)}">${esc(title || '')}</button>
      ${subtitle ? `<small>${esc(subtitle)}</small>` : ''}
      <b>${esc(price || '')}</b>
    </div>
    <button type="button" class="saved-item-remove is-saved" data-remove-saved-type="${esc(type)}" data-remove-saved-id="${esc(id)}" aria-label="ដកចេញពីបញ្ជីរក្សាទុក" title="ដកចេញពីបញ្ជីរក្សាទុក" aria-pressed="true">${ic('heart', 17)}</button>
  </div>`;
}

/* Keep the account's Saved section and counters fresh after any save change. */
async function refreshSavedSection() {
  if (!state.session || !$('view-profile')?.classList.contains('active')) return;
  state.accountSnapshot = loadAccountSnapshot();
  void renderAccountStats();
  if (['saved', 'overview'].includes(state.profileTab)) void renderProfileTab();
}

async function loadSaved() {
  const r = await api('/api/saved');
  state.savedIds = new Set((r.data || []).map((x) => String(x.products?.id || '')).filter(Boolean));
  updateSavedCount();

  // Saved data can arrive after the homepage cards have already rendered.
  // Sync every visible save control so the bookmark reflects the server state.
  document.querySelectorAll('[data-action="save"][data-id], [data-product-action="save"]').forEach((node) => {
    const productId = String(node.dataset.id || (node.hasAttribute('data-product-action') ? state.currentProduct?.id || '' : ''));
    if (!productId) return;
    syncProductSaveButtons(productId, state.savedIds.has(productId));
  });

  return r.data || [];
}

let ordersLoad = null;
// While a page starts, two places want the orders: they share the request already on its way.
const loadOrdersShared = () => ordersLoad ||= loadOrders().finally(() => { ordersLoad = null; });
async function loadOrders() {
  const r = await api('/api/orders');
  state.myOrders = r.data || [];
  return state.myOrders;
}


// The first opening of the account page shows blocks in its shape until its own data is in (Note.md 13.41).
// Not for the Admin and staff, whose page has another shape.
function accountLoading(on) {
  const view = $('view-profile');
  if (!view) return;
  let box = view.querySelector(':scope > #accSkeleton');
  const shape = window.__houtlyShapes?.profile;
  if (on && !box && shape) {
    box = document.createElement('div');
    box.id = 'accSkeleton';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<div class="rs ${shape[0]}">${shape[1]}</div>`;
    view.prepend(box);
  }
  view.classList.toggle('is-loading', Boolean(on && box));
  window.clearTimeout(state.accountLoadingTimer);
  if (on) state.accountLoadingTimer = window.setTimeout(() => accountLoading(false), 4000);
}
async function renderProfile() {
  if (!requireLogin()) return;
  const user = state.session.user.id;
  const first = state.accountShownFor !== user && (state.profileTab || 'overview') === 'overview' && !(state.me && isStaff());
  if (first) accountLoading(true);
  try {
    await fillProfile();
    state.accountShownFor = user;
  } finally { accountLoading(false); }
}
async function fillProfile() {
  await refreshSession();
  if (isStaff()) accountLoading(false);
  void renderTelegramSecurity();  // for «សុវត្ថិភាព»; the page does not wait for it

  const p = state.me.profile || {};
  $('profileName').value = p.display_name || '';
  $('profilePhone').value = p.phone || state.session.user.phone || '';
  $('profileLocation').value = p.province || 'ភ្នំពេញ';
  $('profileBio').value = p.bio || '';
  const shop = shopAccount();
  const contactLine = state.session.user.phone || (isInternalAuthEmail(state.session.user.email) ? '' : state.session.user.email) || '';
  setAvatar($('profileAvatar'), accountAvatarUrl(), accountDisplayName());
  // A shop without a logo shows its first letter, like everywhere else shops appear.
  if (shop && !shop.store_logo_url) $('profileAvatar').innerHTML = shopLogoMarkup(shop);
  $('profileAvatar').classList.toggle('is-shop-logo', Boolean(shop));
  $('profileHeadingName').textContent = accountDisplayName();
  $('profileHeadingMeta').textContent = shop
    ? [shop.public_shop_id ? 'ID ' + shop.public_shop_id : '', shop.store_location || shop.address || '', contactLine].filter(Boolean).join(' · ')
    : (contactLine || 'សមាជិក Houtly');
  // Shop accounts edit the shop (name, logo, cover) instead of a personal profile.
  $('view-profile').classList.toggle('is-shop-account', Boolean(shop));
  $('avatarCam')?.classList.toggle('hidden', Boolean(shop));
  const editBtn = $('profileEditBtn');
  if (editBtn) {
    if (shop) { delete editBtn.dataset.openProfileModal; editBtn.dataset.openShopSettings = ''; }
    else { editBtn.dataset.openProfileModal = 'profileInfoModal'; delete editBtn.dataset.openShopSettings; }
  }
  if ($('profileEditLabel')) $('profileEditLabel').textContent = shop ? 'កែព័ត៌មានហាង' : 'កែប្រវត្តិរូប';
  document.querySelectorAll('#profileInfoModal [data-personal-only]').forEach(node => node.classList.toggle('hidden', Boolean(shop)));

  const badges = [];
  if (isStaff() && !isAdmin()) badges.push(`<span class="account-role-chip">${ic('shield', 12)} បុគ្គលិក</span>`);
  if (isAdmin()) badges.push(`<span class="account-role-chip bg-violet-50 text-violet-700">${ic('shield', 12)} អ្នកគ្រប់គ្រង</span>`);
  $('profileSellerBadge').innerHTML = badges.join('');

  const cover = $('view-profile').querySelector('.cover');
  setProfileCover(cover, shop ? (shop.store_cover_url || '') : (p.cover_url || ''));
  state.accountSnapshot = loadAccountSnapshot();
  void renderAccountStats();
  await renderProfileTab();
}

const ACCOUNT_SECTION_TITLES = { viewed: 'បានមើល', security: 'សុវត្ថិភាព', reviews: 'ត្រូវវាយតម្លៃ', addresses: 'អាសយដ្ឋានដឹកជញ្ជូន', follows: 'ហាងដែលខ្ញុំតាមដាន', overview: 'ទិដ្ឋភាពទូទៅ', history: 'ការបញ្ជាទិញ', saved: 'ទំនិញដែលបានរក្សាទុក', 'my-posts': 'ប្រកាសរបស់ខ្ញុំ', seller: 'ហាងរបស់ខ្ញុំ' };
const ORDER_STATUS_LABELS = { pending: ['រង់ចាំ', 'is-pending'], paid: ['បានបង់ប្រាក់', 'is-active'], processing: ['កំពុងរៀបចំ', 'is-active'], shipped: ['កំពុងដឹក', 'is-active'], completed: ['បានទទួល', 'is-done'], cancelled: ['បានលុបចោល', 'is-cancelled'] };

async function loadAccountSnapshot() {
  const [orders, saved] = await Promise.all([
    loadOrders().catch(() => null),
    loadAllSaved().catch(() => null)
  ]);
  return { orders, saved };
}

async function renderAccountStats() {
  const root = $('accountStats');
  if (!root) return;
  const snapshot = await (state.accountSnapshot || loadAccountSnapshot());
  const list = value => Array.isArray(value) ? value : null;
  const orders = list(snapshot.orders), saved = list(snapshot.saved);
  const set = (key, value) => { const node = root.querySelector(`[data-account-stat="${key}"]`); if (node) node.textContent = value == null ? '—' : Number(value).toLocaleString('km-KH'); };
  set('active', orders ? orders.filter((o) => ['pending', 'paid', 'processing', 'shipped'].includes(o.status)).length : null);
  set('orders', orders?.length);
  set('saved', saved?.length);
}

const ORDER_STATUS_ICONS = { pending: 'clock', paid: 'clock', processing: 'package', shipped: 'truck', completed: 'checkcircle', cancelled: 'xcircle' };
function accountOrderRow(o, withSteps = false) {
  const items = o.order_items || [], first = items[0] || {};
  const label = (ORDER_STATUS_LABELS[o.status] || [o.status || '—'])[0];
  const ask = withSteps ? `<button type="button" class="hs-order-ask" data-order-ask="${esc(o.id)}">${ic('chat', 16)}<span>សួរ</span></button>` : '';
  const steps = withSteps && ORDER_STATUS_LABELS[o.status] && o.status !== 'cancelled' ? orderStepsHtml(o.status) : '';
  return `<div class="hs-order" data-order-open="${esc(o.id)}">${buyerItemThumb(first)}<button type="button" class="hs-order-main"><b data-user-content>${esc(first.products?.title || 'ទំនិញ')}${items.length > 1 ? ' +' + (items.length - 1) : ''}</b><small>#${esc(String(o.id || '').slice(0, 8).toUpperCase())} · ${esc(fmtDate(o.created_at))}</small></button><span class="hs-order-side"><strong>${money(o.total)}</strong>${steps && o.status !== 'paid' ? '' : `<span class="hs-order-st${o.status === 'cancelled' ? ' is-off' : ''}">${ic(ORDER_STATUS_ICONS[o.status] || 'clock', 16)}<span>${esc(label)}</span></span>`}${ask}</span>${steps}</div>`;
}

// ===== Account home (buyer): in progress · to review · buy again · new from followed shops =====
const BUYER_STEPS = [['pending', 'បានបញ្ជាទិញ', 'clipboard'], ['processing', 'កំពុងរៀបចំ', 'package'], ['shipped', 'កំពុងដឹក', 'truck'], ['completed', 'បានទទួល', 'check']];
const buyerStepIndex = status => ({ pending: 0, paid: 0, processing: 1, shipped: 2, completed: 3 })[status] ?? 0;
async function loadAccountHome() {
  try { state.accountHome = (await api('/api/me/account-home')).data || {}; } catch { state.accountHome = state.accountHome || {}; }
  return state.accountHome;
}
// The way of an order: ✓ for what is done, a ring for what is happening now (Note.md 13.39).
function orderStepsHtml(status) {
  const at = buyerStepIndex(status);
  return `<ol class="hs-steps">${BUYER_STEPS.map(([, label], i) => {
    const done = i < at || i === 0 || status === 'completed';
    return `<li class="${done ? 'is-on' : i === at ? 'is-now' : ''}"${i === at ? ' aria-current="step"' : ''}><i>${done ? ic('check', 13) : ''}</i><span>${label}</span></li>`;
  }).join('')}</ol>`;
}
// Completed orders × shop that the buyer has not reviewed yet.
function buyerReviewTodo(orders, home) {
  const done = new Set((home?.reviewed || []).map(r => r.vendor_id + ':' + r.order_id));
  const todo = [];
  (orders || []).filter(o => o.status === 'completed').forEach(o => {
    const seen = new Set();
    (o.order_items || []).forEach(item => {
      if (!item.vendor_id || seen.has(item.vendor_id) || done.has(item.vendor_id + ':' + o.id) || item.fulfillment_status === 'cancelled') return;
      seen.add(item.vendor_id);
      todo.push({ order: o, item });
    });
  });
  return todo;
}
function buyerItemThumb(item, size = '') {
  const p = item?.products || {};
  const img = productImage(p);
  return `<span class="acc-thumb${size}">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ic('package', 18)}</span>`;
}
const accountNoneHtml = (title, text) => `<div class="hs-none"><b>${title}</b><p>${text}</p><button type="button" class="hs-acc-btn" data-home-category data-category="computer_accessories" data-home-subcategory="all">មើលទំនិញ</button></div>`;
function buyerReviewRowHtml({ order, item }) {
  return `<div class="acc-rv">${buyerItemThumb(item)}<span class="acc-rv-main"><b>${esc(item.products?.title || 'ទំនិញ')}</b><small>ទទួលបាន ${esc(fmtDate(order.updated_at || order.created_at))}${item.vendors?.store_name ? ' · ' + esc(item.vendors.store_name) : ''}</small><span class="acc-rv-stars" aria-hidden="true">${'★'.repeat(5)}</span></span><button type="button" class="acc-btn-line" data-acc-review="${esc(item.product_id || item.products?.id || '')}">វាយតម្លៃ</button></div>`;
}
// Order groups on the account home («ការបញ្ជាទិញរបស់ខ្ញុំ») and the filter in «ការបញ្ជាទិញ».
const ACCOUNT_ORDER_GROUPS = { pending: ['pending'], preparing: ['paid', 'processing'], shipped: ['shipped'], cancelled: ['cancelled'] };
const ACCOUNT_ORDER_FILTER_LABELS = { all: 'ទាំងអស់', pending: 'រង់ចាំ', preparing: 'កំពុងរៀបចំ', shipped: 'កំពុងដឹក', cancelled: 'បានលុបចោល' };
async function renderAccountOverview() {
  const [{ orders }, home] = await Promise.all([state.accountSnapshot || loadAccountSnapshot(), loadAccountHome()]);
  const list = orders || [];
  syncReviewBadge(buyerReviewTodo(list, home).length);
  const put = (node, html) => { if (node && node.dataset.html !== html) { node.innerHTML = html; node.dataset.html = html; } };
  const recent = list.slice(0, 3);
  // An order list that could not be loaded is not the same as «no orders yet».
  put($('accLive'), orders ? '' : '<div class="hs-none"><b>មិនអាចផ្ទុកការបញ្ជាទិញបានទេ</b><p>សូមពិនិត្យអ៊ីនធឺណិត រួចបើកទំព័រនេះម្ដងទៀត។</p></div>');
  $('accLive').hidden = !$('accLive').innerHTML;
  put($('accRecent'), recent.length ? `<div class="hs-acc-head"><h3>ការបញ្ជាទិញថ្មីៗ</h3><button type="button" class="hs-link" data-order-filter="all">មើលទាំងអស់</button></div>${recent.map(o => accountOrderRow(o)).join('')}` : '');
  $('accRecent').hidden = !recent.length;
  // Each of these fills its own place when it arrives; the page does not wait for them (Note.md 13.41).
  void renderAccountAddress();
  void renderOrderBotCard();
  void renderAccountFeed(home);
}
async function renderAccountAddress() {
  const root = $('accAddress'); if (!root) return;
  const list = await loadAddresses(), a = list.find(item => item.is_default) || list[0];
  root.innerHTML = `<div class="hs-acc-row">${ic('pin', 21)}<span>${a ? `<b>${esc(a.label)}</b><small data-user-content>${esc(a.address)}</small>` : '<b>មិនទាន់មានអាសយដ្ឋាន</b><small>បន្ថែម ដើម្បីបញ្ជាទិញលឿន</small>'}</span><button type="button" class="hs-link" data-acc-go="addresses">${a ? 'កែ' : 'បន្ថែម'}</button></div>`;
}
// Numbers in the account menu: orders on their way and saved items.
async function syncAccountBadges() {
  const { orders, saved } = await (state.accountSnapshot || loadAccountSnapshot());
  const set = (id, n) => { const node = $(id); if (node) { node.textContent = n > 99 ? '99+' : String(n || ''); node.hidden = !n; } };
  set('accOrdersBadge', (orders || []).filter(o => ['pending', 'paid', 'processing', 'shipped'].includes(o.status)).length);
  set('accSavedBadge', (saved || []).length);
}
// «សម្រាប់អ្នក»: new items from followed shops first, then the newest products (standard product cards).
async function renderAccountFeed(home) {
  const root = $('accFeed'); if (!root) return;
  if (!state.accountFeed) {
    let rows = [];
    try { rows = (await api('/api/marketplace/listings?limit=20&type=product', { silent: true })).data || []; } catch {}
    const seen = new Set();
    state.accountFeed = [...(home?.new_from_follows || []), ...rows].filter(p => p && p.id && !seen.has(p.id) && seen.add(p.id)).slice(0, 20);
  }
  const html = state.accountFeed.map(p => productCard(p)).join('');
  root.closest('.hs-acc-feed-wrap').hidden = !html;
  if (root.dataset.html !== html) { root.innerHTML = html; root.dataset.html = html; }
}
function syncReviewBadge(n) {
  const badge = $('accReviewBadge'); if (!badge) return;
  badge.textContent = n > 99 ? '99+' : String(n || ''); badge.hidden = !n;
}
async function renderAccountReviewsTab() {
  const [{ orders }, home] = await Promise.all([state.accountSnapshot || loadAccountSnapshot(), loadAccountHome()]);
  const todo = buyerReviewTodo(orders || [], home);
  syncReviewBadge(todo.length);
  $('profileActivityCount').textContent = todo.length ? String(todo.length) : '';
  $('profileTabContent').innerHTML = todo.length ? `<div class="acc-list">${todo.map(buyerReviewRowHtml).join('')}</div>`
    : accountNoneHtml('គ្មានអ្វីត្រូវវាយតម្លៃទេ', 'ទំនិញដែលបានទទួលរួច នឹងបង្ហាញនៅទីនេះ។');
}
// ---- «អាសយដ្ឋាន» ----
async function loadAddresses(force = false) {
  if (state.addresses && !force) return state.addresses;
  try { state.addresses = (await api('/api/me/addresses')).data || []; } catch { state.addresses = []; }
  return state.addresses;
}
function addressFormHtml(a = {}) {
  const labels = ['ផ្ទះ', 'កន្លែងធ្វើការ', 'ផ្សេងៗ'];
  return `<form class="acc-addr-form" data-acc-addr-form="${esc(a.id || '')}">
    <div class="acc-seg" role="radiogroup">${labels.map(l => `<label><input type="radio" name="label" value="${esc(l)}" ${(a.label || 'ផ្ទះ') === l ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div>
    <div class="acc-addr-grid"><label><span>ឈ្មោះអ្នកទទួល</span><input name="recipient_name" required maxlength="100" value="${esc(a.recipient_name || profileName() || '')}"></label>
    <label><span>លេខទូរស័ព្ទ</span><input name="phone" required maxlength="30" inputmode="tel" value="${esc(a.phone || state.me?.profile?.phone || '')}"></label></div>
    <label><span>អាសយដ្ឋាន</span><textarea name="address" required maxlength="1000" rows="2" placeholder="ផ្ទះលេខ ផ្លូវ សង្កាត់ ខណ្ឌ ខេត្ត">${esc(a.address || '')}</textarea></label>
    <label><span>ចំណាំសម្រាប់អ្នកដឹក (មិនចាំបាច់)</span><input name="note" maxlength="300" value="${esc(a.note || '')}" placeholder="ឧ. ទូរស័ព្ទមុនដឹក"></label>
    <div class="acc-addr-actions"><button type="button" class="acc-btn" data-acc-addr-cancel>បោះបង់</button><button type="submit" class="acc-btn-line">រក្សាទុក</button></div>
  </form>`;
}
function addressRowHtml(a) {
  const icon = a.label === 'កន្លែងធ្វើការ' ? 'briefcase' : a.label === 'ផ្ទះ' ? 'home' : 'pin';
  return `<div class="acc-addr" data-acc-addr="${esc(a.id)}"><span class="acc-addr-icon">${ic(icon, 17)}</span><span class="acc-addr-main"><b>${esc(a.label)}${a.is_default ? `<em>${ic('check', 12)} លំនាំដើម</em>` : ''}</b><span>${esc(a.address)}</span><small>${esc(a.recipient_name)} · ${esc(a.phone)}${a.note ? ' · 📝 ' + esc(a.note) : ''}</small></span><span class="acc-addr-acts">${a.is_default ? '' : `<button type="button" data-acc-addr-default="${esc(a.id)}">ដាក់លំនាំដើម</button>`}<button type="button" data-acc-addr-edit="${esc(a.id)}">${ic('edit', 14)} កែ</button><button type="button" class="is-danger" data-acc-addr-delete="${esc(a.id)}" aria-label="លុប" title="លុប">${ic('trash', 15)}</button></span></div>`;
}
async function renderAccountAddressesTab(editing = null) {
  const list = await loadAddresses(true);
  $('profileActivityCount').textContent = list.length + '/3';
  $('profileTabContent').innerHTML = `<div class="acc-list">
    ${list.map(a => editing === a.id ? addressFormHtml(a) : addressRowHtml(a)).join('')}
    ${editing === 'new' ? addressFormHtml() : list.length < 3 ? `<button type="button" class="acc-addr-add" data-acc-addr-new>${ic('plus', 16)} បន្ថែមអាសយដ្ឋាន</button>` : ''}
    ${!list.length && editing !== 'new' ? '<p class="acc-muted">រក្សាទុកអាសយដ្ឋាន ដើម្បីរើសម្តងបាន ពេលបញ្ជាទិញ។</p>' : ''}
  </div>`;
}
// ---- actions (account page) ----
async function buyAgain(orderId) {
  const order = (state.myOrders || []).find(o => String(o.id) === String(orderId));
  if (!order || !requireLogin()) return;
  const rows = [...(state.cart || loadCart())];
  let added = 0, skipped = 0;
  (order.order_items || []).forEach(item => {
    const p = item.products || {};
    if (item.fulfillment_status === 'cancelled') return;
    if (!p.id || p.status !== 'active' || !isInStock(p.stock, stockQuantityOf(p))) { skipped++; return; }
    const key = cartLineKey(p.id, item.variant_id);
    const existing = rows.find(r => cartLineKey(r.product_id, r.variant_id) === key);
    const qty = Math.max(1, Number(item.quantity || 1));
    if (existing) existing.quantity = Math.min(99, existing.quantity + qty);
    else rows.push({ product_id: p.id, variant_id: item.variant_id || null, quantity: qty, max: 99, title: p.title || '', variant_label: item.variant_label || '', price: Number(item.variant_id ? item.unit_price : (p.price ?? item.unit_price)) || 0, image: productImage(p) || '', store: item.vendors?.store_name || '' });
    added++;
  });
  if (!added) { toast('ទំនិញក្នុងការបញ្ជាទិញនេះលែងមានលក់ ឬអស់ស្តុកហើយ។', 'warning'); return; }
  saveCart(rows);
  toast(skipped ? 'បានដាក់ចូលកន្ត្រក · ' + skipped + ' មុខអស់ស្តុក' : 'បានដាក់ចូលកន្ត្រក');
  openCart();
}
async function openReviewFor(productId) {
  if (!productId) return;
  await openProduct(productId);
  setTimeout(() => {
    const form = $('productReviewForm');
    (form || $('productReviews'))?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    form?.querySelector('textarea')?.focus({ preventScroll: true });
  }, 700);
}
document.addEventListener('click', async event => {
  const t = event.target;
  if (!t.closest?.('#view-profile')) return;
  const again = t.closest('[data-acc-again]'); if (again) { void buyAgain(again.dataset.accAgain); return; }
  const review = t.closest('[data-acc-review]'); if (review) { void openReviewFor(review.dataset.accReview); return; }
  if (t.closest('[data-acc-shop]')) { void showView('home'); return; }
  if (t.closest('[data-acc-addr-new]')) { void renderAccountAddressesTab('new'); return; }
  if (t.closest('[data-acc-addr-cancel]')) { void renderAccountAddressesTab(); return; }
  const edit = t.closest('[data-acc-addr-edit]'); if (edit) { void renderAccountAddressesTab(edit.dataset.accAddrEdit); return; }
  const def = t.closest('[data-acc-addr-default]');
  if (def) { try { const id = def.dataset.accAddrDefault; await api('/api/me/addresses/' + id + '/default', { method: 'POST', body: '{}' }); await renderAccountAddressesTab(); uxFlash(`[data-acc-addr="${CSS.escape(id)}"]`); } catch (error) { toast(error.message, 'error'); } return; }
  const del = t.closest('[data-acc-addr-delete]');
  if (del) {
    if (!(await appDialog({ mode: 'confirm', title: 'លុបអាសយដ្ឋាន', message: 'តើអ្នកចង់លុបអាសយដ្ឋាននេះមែនទេ?', confirmLabel: 'លុប' }))) return;
    try { await api('/api/me/addresses/' + del.dataset.accAddrDelete, { method: 'DELETE' }); await uxRemove(del.closest('.acc-addr')); toast('បានលុបអាសយដ្ឋាន'); void renderAccountAddressesTab(); } catch (error) { toast(error.message, 'error'); }
  }
});
// «ការបញ្ជាទិញរបស់ខ្ញុំ»: a status opens «ការបញ្ជាទិញ» filtered to it; the bell opens the notices.
document.addEventListener('click', event => {
  const t = event.target;
  const filter = t.closest?.('#view-profile [data-order-filter]');
  if (filter) {
    if (!requireLogin()) return;
    state.orderFilter = filter.dataset.orderFilter;
    state.profileTab = 'history';
    void renderProfileTab();
    if (!ACC_PHONE.matches && !filter.closest('.hs-order-filter') && window.matchMedia('(max-width: 860px)').matches) window.scrollTo({ top: 0 });
    return;
  }
  const ask = t.closest?.('[data-order-ask]');
  if (ask) {
    const order = (state.myOrders || []).find(o => String(o.id) === ask.dataset.orderAsk);
    const chat = () => void window.openHoutlySupportChat?.({ order });
    if ($('accSheet')?.open) leaveAccSheet(chat); else chat();
    return;
  }
  const openOrder = t.closest?.('[data-order-open]');
  if (openOrder) { void window.HoutlyOrder?.open(openOrder.dataset.orderOpen); return; }
  const go = t.closest?.('#view-profile [data-acc-go]');
  if (go) { state.profileTab = go.dataset.accGo; void renderProfileTab(); if (!ACC_PHONE.matches) window.scrollTo({ top: 0 }); return; }
  const post = t.closest?.('#view-profile [data-acc-post]');
  if (post) { void renderProductForm(null, post.dataset.accPost); return; }
  const adminLink = t.closest?.('#view-profile [data-acc-admin]');
  if (adminLink) {
    const panel = adminLink.dataset.accAdmin || '';
    if (panel) state.adminPanel = panel;
    void Promise.resolve(showView('admin')).then(() => { if (panel && isStaff()) switchAdminPanel(panel); });
    return;
  }
  // «សម្រាប់អ្នក» feed cards: same actions as the home grid.
  if (t.closest?.('#accFeed')) {
    const save = t.closest('[data-action="save"]');
    if (save) { event.preventDefault(); event.stopPropagation(); Promise.resolve(saveAction(save.dataset.id, save)); return; }
    const view = t.closest('[data-action="view"]');
    if (view) void openProduct(view.dataset.id, { sourceElement: view });
  }
});
document.addEventListener('submit', async event => {
  const form = event.target.closest?.('[data-acc-addr-form]');
  if (!form) return;
  event.preventDefault();
  const body = Object.fromEntries(new FormData(form).entries());
  const id = form.dataset.accAddrForm;
  try {
    const saved = (await api(id ? '/api/me/addresses/' + id : '/api/me/addresses', { method: id ? 'PATCH' : 'POST', body: JSON.stringify(body) }))?.data;
    toast('បានរក្សាទុកអាសយដ្ឋាន');
    await renderAccountAddressesTab();
    uxFlash(`[data-acc-addr="${CSS.escape(String(saved?.id || id || ''))}"]`) ;
  } catch (error) { toast(error.message || 'មិនអាចរក្សាទុកអាសយដ្ឋានបានទេ។', 'error'); }
});
// ---- checkout: choose a saved address ----
async function fillCheckoutAddresses() {
  const box = $('checkoutSavedAddr'); if (!box) return;
  const list = await loadAddresses(true);
  const pick = a => { $('checkoutName').value = a.recipient_name; $('checkoutPhone').value = a.phone; $('checkoutAddress').value = a.address; if ($('checkoutNote')) $('checkoutNote').value = a.note || ''; };
  box.hidden = !list.length;
  if (!list.length) return;
  box.innerHTML = `<p>អាសយដ្ឋានដែលបានរក្សាទុក</p>${list.map((a, i) => `<label class="checkout-addr-opt"><input type="radio" name="saved_addr" value="${esc(a.id)}" ${a.is_default || (!list.some(x => x.is_default) && i === 0) ? 'checked' : ''}><span><b>${esc(a.label)}</b> · ${esc(a.address)}<small>${esc(a.recipient_name)} · ${esc(a.phone)}</small></span></label>`).join('')}`;
  const chosen = list.find(a => a.is_default) || list[0];
  pick(chosen);
  box.querySelectorAll('[name="saved_addr"]').forEach(input => input.addEventListener('change', () => { const a = list.find(x => x.id === input.value); if (a) pick(a); }));
}

// «តាមដានការបញ្ជាទិញតាម Telegram»: the separate Order Bot (not the upload/login bot).
const TG_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 3-20 8 7 2 2 7 4-5 5 4z"/></svg>';
async function renderOrderBotCard() {
  const box = $('accOrderBot');
  if (!box) return;
  let info;
  try { info = (await api('/api/me/order-bot')).data; } catch { box.hidden = true; return; }
  if (!info?.configured) { box.hidden = true; return; }
  state.orderBot = info;
  const link = info.linked;
  const seller = isSellerAccount();
  const toggle = (key, label, hint) => `<label class="acc-tg-row"><span><b>${esc(label)}</b><small>${esc(hint)}</small></span><input type="checkbox" class="acc-switch" data-order-bot-flag="${key}" ${link?.[key] ? 'checked' : ''}></label>`;
  box.innerHTML = link ? `
    <div class="acc-tg-head"><span class="acc-tg-icon">${TG_ICON}</span><span class="acc-tg-copy"><b>Telegram${link.telegram_username ? ' · @' + esc(link.telegram_username) : ''}</b><small class="acc-tg-ok">${ic('check', 12)} បានភ្ជាប់</small></span>
      <a class="acc-tg-btn" href="https://t.me/${esc(info.bot_username)}" target="_blank" rel="noopener">${TG_ICON}<span>បើក Bot</span></a><button type="button" class="acc-tg-more" data-order-bot-more aria-expanded="false" aria-label="ការជូនដំណឹង" title="ការជូនដំណឹង">${ic('chevronDown', 16)}</button></div>
    <div class="acc-tg-set"${accSheet.kind === 'telegram' ? '' : ' hidden'}>
      ${toggle('notify_buyer', 'ការបញ្ជាទិញរបស់ខ្ញុំ', 'បញ្ជាក់ការបញ្ជាទិញ · ទទួលយក · កំពុងដឹក · បានបញ្ចប់')}
      ${seller ? toggle('notify_seller', 'ការបញ្ជាទិញថ្មីក្នុងហាងខ្ញុំ', 'មានប៊ូតុង «ទទួលយក» ក្នុង Telegram ភ្លាម') : ''}
      ${seller ? toggle('notify_offers', 'សំណើតថ្លៃថ្មី', 'ពេលអ្នកទិញស្នើតថ្លៃ') : ''}
      <button type="button" class="acc-tg-unlink" data-order-bot-unlink>ផ្តាច់ Telegram</button>
    </div>`
  : `
    <div class="acc-tg-head"><span class="acc-tg-icon">${TG_ICON}</span><span class="acc-tg-copy"><b>តាមដានការបញ្ជាទិញតាម Telegram</b><small>ទទួលដំណឹងភ្លាមៗ គ្រប់ពេលការបញ្ជាទិញប្តូរស្ថានភាព</small></span><button type="button" class="acc-tg-btn" data-order-bot-connect>${TG_ICON}<span>ភ្ជាប់</span></button></div>`;
  box.hidden = false;
}
async function connectOrderBot() {
  const win = window.open('about:blank', '_blank');  // open now (inside the tap) so it is not blocked
  try {
    const { data } = await api('/api/me/order-bot/connect', { method: 'POST', body: '{}' });
    if (win) win.location.href = data.url; else location.href = data.url;
    toast('សូមចុច Start ក្នុង Telegram ដើម្បីបញ្ចប់ការភ្ជាប់។');
    clearInterval(state.orderBotPoll);
    let tries = 0;
    state.orderBotPoll = setInterval(async () => {
      if (++tries > 60 || !$('accOrderBot')) { clearInterval(state.orderBotPoll); return; }
      const linked = (await api('/api/me/order-bot').catch(() => null))?.data?.linked;
      if (linked) { clearInterval(state.orderBotPoll); toast('បានភ្ជាប់ Telegram រួចរាល់'); void renderOrderBotCard(); }
    }, 3000);
  } catch (error) { win?.close(); toast(error.message || 'មិនអាចភ្ជាប់ Telegram បានទេ។', 'error'); }
}
document.addEventListener('click', async event => {
  if (event.target.closest('#accOrderBot [data-order-bot-connect]')) { void connectOrderBot(); return; }
  const more = event.target.closest('#accOrderBot [data-order-bot-more]');
  if (more) { const set = $('accOrderBot').querySelector('.acc-tg-set'); set.hidden = !set.hidden; more.setAttribute('aria-expanded', String(!set.hidden)); more.classList.toggle('is-open', !set.hidden); return; }
  if (event.target.closest('#accOrderBot [data-order-bot-unlink]')) {
    if (!(await appDialog({ mode: 'confirm', title: 'ផ្តាច់ Telegram', message: 'អ្នកនឹងលែងទទួលដំណឹងការបញ្ជាទិញតាម Telegram។ បន្តដែរឬទេ?', confirmLabel: 'ផ្តាច់' }))) return;
    try { await api('/api/me/order-bot', { method: 'DELETE' }); toast('បានផ្តាច់ Telegram'); void renderOrderBotCard(); } catch (error) { toast(error.message || 'មិនអាចផ្តាច់បានទេ', 'error'); }
  }
});
document.addEventListener('change', async event => {
  const flag = event.target.closest('#accOrderBot [data-order-bot-flag]');
  if (!flag) return;
  try { await api('/api/me/order-bot', { method: 'PATCH', body: JSON.stringify({ [flag.dataset.orderBotFlag]: flag.checked }) }); uxFlash(flag.closest('.acc-tg-row')); }
  catch (error) { flag.checked = !flag.checked; toast(error.message || 'មិនអាចរក្សាទុកបានទេ', 'error'); }
});

// ===== Account drawer (phones, Note.md 13.24) =====
// Every item of the account menu opens here, from the bottom edge. The content is the page's own node,
// moved in while the drawer is open and put back after it closes, so there is one copy of each section.
const ACC_PHONE = window.matchMedia('(max-width: 767px)');
const ACC_SHEET_TITLES = { history: 'បញ្ជាទិញ', saved: 'រក្សាទុក', addresses: 'អាសយដ្ឋានដឹកជញ្ជូន', reviews: 'ត្រូវវាយតម្លៃ' };
const accSheet = { kind: '', node: null, home: null, timer: 0, release: null, onClose: null };
function accSheetPutBack() {
  if (accSheet.node) accSheet.home?.replaceWith(accSheet.node);
  accSheet.node = accSheet.home = null;
}
function openAccSheet(kind, title, { mount = null, html = '', onClose = null } = {}) {
  const sheet = $('accSheet'), body = $('accSheetBody');
  clearTimeout(accSheet.timer); accSheet.timer = 0;
  $('accSheetTitle').textContent = title;
  if (accSheet.kind !== kind || accSheet.node !== mount) {
    accSheetPutBack();
    accSheet.onClose?.();
    body.innerHTML = html;
    if (mount) {
      accSheet.node = mount; accSheet.home = document.createComment('account drawer');
      mount.replaceWith(accSheet.home); body.replaceChildren(mount);
    }
  }
  accSheet.kind = kind; accSheet.onClose = onClose;
  if (!sheet.open) { sheet.showModal(); body.scrollTop = 0; accSheet.release = overlayBackGuard(() => { accSheet.release = null; closeAccSheet(); }); }
  void sheet.offsetWidth;  // start the slide from the bottom edge
  sheet.classList.add('is-open');
  syncBodyScrollLock();
}
function closeAccSheet({ now = false } = {}) {
  const sheet = $('accSheet');
  if (!sheet?.open || (accSheet.timer && !now)) return;
  const release = accSheet.release; accSheet.release = null; release?.();
  const tab = accSheet.kind === 'tab';
  sheet.classList.remove('is-open');
  const finish = () => {
    accSheet.timer = 0;
    accSheetPutBack();
    accSheet.kind = '';
    const onClose = accSheet.onClose; accSheet.onClose = null;
    if (sheet.contains($('toastArea'))) document.body.append($('toastArea'));
    sheet.close();
    syncBodyScrollLock();
    onClose?.();
  };
  if (tab && ACC_PHONE.matches) { state.profileTab = 'overview'; void syncAccountBadges(); }
  clearTimeout(accSheet.timer);
  if (now || prefersReducedMotion()) finish(); else accSheet.timer = setTimeout(finish, DRAWER_MOTION_MS);
}
// Close, let the drawer's history entry go, then leave the page (see closeCategoryDrawer()).
function leaveAccSheet(next) { closeAccSheet({ now: true }); setTimeout(next, 60); }
function openAccNotices() {
  openAccSheet('notices', 'ការជូនដំណឹង', { mount: (state.notices || []).length ? $('notificationList') : null, html: '<div class="hs-none"><b>មិនទាន់មានការជូនដំណឹងថ្មីទេ។</b></div>' });
  void markNoticesRead();
}
// «ចាកចេញ» asks first: in the drawer on a phone's account page, in the usual dialog elsewhere.
function confirmLogout() {
  const title = 'ចាកចេញពីគណនី?', message = 'អ្នកត្រូវចូលគណនីម្តងទៀត ដើម្បីមើលការបញ្ជាទិញ និងទំនិញដែលបានរក្សាទុក។';
  if (!ACC_PHONE.matches || !$('view-profile')?.classList.contains('active')) return appDialog({ mode: 'confirm', title, message, confirmLabel: 'ចាកចេញ', danger: true });
  return new Promise(resolve => {
    let yes = false;
    openAccSheet('logout', title, {
      html: `<div class="hs-acc-ask"><p>${message}</p><div><button type="button" data-acc-sheet-close>នៅបន្ត</button><button type="button" data-out-yes>ចាកចេញ</button></div></div>`,
      onClose: () => setTimeout(() => resolve(yes), 60)
    });
    $('accSheetBody').querySelector('[data-out-yes]').addEventListener('click', () => { yes = true; closeAccSheet(); });
  });
}
// Saved and viewed items: small rows, two side by side, with cart and remove.
function accMiniHtml({ type, id, title, image, price, product = null, from, inStock = true }) {
  const known = type === 'product' ? state.products.find(p => String(p.id) === String(id)) : null;
  const label = known ? inferMarketplaceSubcategory(known) || '' : '';
  const key = esc(type) + ':' + esc(id);
  return `<div class="hs-mini" data-mini="${key}"><button type="button" class="hs-mini-open" data-mini-open aria-label="មើល ${esc(title || '')}"></button>
    <span class="hs-mini-img">${image ? `<img src="${esc(image)}" alt="" loading="lazy">` : known || product ? productArt(known || product) : ic('image', 20)}</span>
    <span class="hs-mini-main"><b data-user-content>${esc(title || '')}</b><span>${esc(label) || '&nbsp;'}</span><strong>${esc(price || '')}</strong></span>
    <span class="hs-mini-acts">${type === 'product' && from === 'viewed' ? accMiniHeartHtml(id) : ''}${type === 'product' ? `<button type="button" class="hs-mini-cart" data-mini-cart aria-label="បញ្ចូលកន្ត្រក" title="បញ្ចូលកន្ត្រក"${inStock ? '' : ' disabled'}>${ic('cart', 18)}</button>` : ''}<button type="button" class="hs-mini-x" data-mini-remove="${from}" aria-label="ដកចេញ" title="ដកចេញ">${ic('x', 16)}</button></span></div>`;
}
// Save or unsave from «បានមើល» (phones only; Note.md 13.24).
function accMiniHeartHtml(id) {
  const saved = isItemSaved('product', id);
  const label = saved ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក';
  return `<button type="button" class="hs-mini-heart${saved ? ' is-on' : ''}" data-mini-save aria-pressed="${saved}" aria-label="${label}" title="${label}">${ic('heart', 18)}</button>`;
}
function syncAccMiniHearts(root = document) {
  root.querySelectorAll('.hs-mini [data-mini-save]').forEach(button => {
    const saved = isItemSaved('product', button.closest('.hs-mini').dataset.mini.split(':')[1]);
    const label = saved ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក';
    button.classList.toggle('is-on', saved);
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', label);
    button.title = label;
  });
}
// Photos already on screen stay as they are when the same list comes back from the server.
function putAccMini(root, rows, none) {
  const keys = [...root.querySelectorAll('.hs-mini')].map(row => row.dataset.mini).join();
  if (rows.length && keys === rows.map(row => row.type + ':' + row.id).join()) { syncAccMiniHearts(root); return; }
  root.innerHTML = rows.length ? `<div class="hs-acc-mini">${rows.map(accMiniHtml).join('')}</div>` : none;
}
const accSavedNone = () => accountNoneHtml('មិនទាន់រក្សាទុកទំនិញ', 'ចុចបេះដូងលើទំនិញ ដើម្បីទុកមើលពេលក្រោយ។');
function putAccSaved(root, saved) {
  state.accSaved = saved;
  putAccMini(root, saved.map(entry => {
    const p = entry.product, l = entry.listing;
    return p ? { type: 'product', id: p.id, title: p.title, image: productImage(p), price: money(p.price), product: p, from: 'saved', inStock: isInStock(p.stock, stockQuantityOf(p)) }
      : { type: entry.type, id: entry.id, title: l?.title, image: l?.image_url, price: l?.price_label == null ? '' : money(l.price_label), from: 'saved' };
  }), accSavedNone());
}
function putAccViewed(root) {
  putAccMini(root, (state.recentlyViewed || []).map(item => ({ type: item.listing_type, id: item.id, title: item.title, image: item.image_url, price: viewedPriceLabel(item), product: item.product, from: 'viewed', inStock: isInStock(item.stock, item.stock_quantity ?? null) })),
    accountNoneHtml('មិនទាន់មានអ្វីដែលបានមើលទេ។', 'ទំនិញដែលអ្នកបើកមើល នឹងបង្ហាញនៅទីនេះ។'));
}
async function openAccViewed() {
  const wait = '<div class="hs-acc-mini" aria-hidden="true">' + '<span class="skeleton hs-mini-sk"></span>'.repeat(4) + '</div>';
  openAccSheet('viewed', 'បានមើល', { html: wait });
  const body = $('accSheetBody');
  if (state.recentlyViewed) putAccViewed(body);
  try { state.recentlyViewed = (await api('/api/recently-viewed')).data || []; if (accSheet.kind === 'viewed') putAccViewed(body); }
  catch (error) { if (accSheet.kind === 'viewed' && !state.recentlyViewed) body.innerHTML = `<div class="hs-none"><b>${esc(error.message || 'មិនអាចផ្ទុកបញ្ជីដែលបានមើលបានទេ។')}</b></div>`; }
}
// PC: the account page shows every item of its menu on the right; the drawers are for the other pages (owner 2026-12-23).
const accPanelOn = () => !ACC_PHONE.matches && Boolean($('view-profile')?.classList.contains('active'));
function openAccPanel(tab) {
  state.profileTab = tab; state.orderFilter = 'all';
  void renderProfileTab();
  window.scrollTo({ top: 0 });
}
// The security form lives in its dialog (used from other places) and is borrowed by the panel.
function accSecurityHome() {
  const form = $('accSecurityBody'), home = $('telegramSecurityModal')?.firstElementChild;
  if (form && home && $('profileTabContent')?.contains(form)) home.append(form);
}
async function renderAccountViewedTab() {
  const root = $('profileTabContent');
  const put = () => {
    if (state.profileTab !== 'viewed') return;
    const n = (state.recentlyViewed || []).length;
    if (!$('accViewedBox')) root.innerHTML = '<div id="accViewedBox"></div><button type="button" class="hs-link hs-acc-clear" data-acc-viewed-clear>សម្អាតទាំងអស់</button>';
    putAccViewed($('accViewedBox'));
    syncAccViewedCount(n);
  };
  if (state.recentlyViewed) put();
  state.recentlyViewed = (await api('/api/recently-viewed')).data || [];
  put();
}
function syncAccViewedCount(n = (state.recentlyViewed || []).length) {
  if (state.profileTab !== 'viewed') return;
  $('profileActivityCount').textContent = n ? String(n) : '';
  const clear = document.querySelector('[data-acc-viewed-clear]'); if (clear) clear.hidden = !n;
}
async function clearRecentlyViewed(done) {
  const ok = await appDialog({ mode: 'confirm', title: 'សម្អាតបញ្ជីដែលបានមើល?', message: 'បញ្ជីនេះនឹងត្រូវលុបចេញពីគណនីរបស់អ្នក។', confirmLabel: 'សម្អាតទាំងអស់', danger: true });
  if (!ok) return;
  try { await api('/api/recently-viewed', { method: 'DELETE' }); state.recentlyViewed = []; done(); }
  catch (error) { toast(error.message || 'មិនអាចសម្អាតបញ្ជីបានទេ។', 'error'); }
}
async function accMiniAction(event) {
  const row = event.target.closest('.hs-mini'); if (!row) return false;
  const [type, id] = row.dataset.mini.split(':');
  const viewed = (state.recentlyViewed || []).find(item => item.listing_type === type && String(item.id) === id);
  if (event.target.closest('[data-mini-cart]')) {
    const product = state.products.find(p => String(p.id) === id);
    const options = product ? (product.product_variants || product.variants || []).length : viewed ? viewed.has_variants : true;
    // Options are chosen on the product page; so is a product whose options are not known here.
    if (options) leaveAccSheet(() => void openProduct(id)); else addToCart(product || viewed.product);
    return true;
  }
  if (event.target.closest('[data-mini-save]')) {
    const saving = toggleSave('product', id);  // the state changes at once, the server answers later
    syncAccMiniHearts();
    await saving.catch(() => {});
    syncAccMiniHearts();
    return true;
  }
  const remove = event.target.closest('[data-mini-remove]');
  if (!remove) {
    if (event.target.closest('[data-mini-open]')) leaveAccSheet(() => { if (type === 'product') void openProduct(id); });
    return true;
  }
  if (row.classList.contains('ux-out')) return true;
  const list = row.parentElement, root = list.parentElement, saved = remove.dataset.miniRemove === 'saved';
  await uxRemove(row); row.remove();
  if (!list.children.length) { if (saved) root.innerHTML = accSavedNone(); else { state.recentlyViewed = []; putAccViewed(root); } }
  try {
    if (saved) await toggleSave(type, id);
    else { state.recentlyViewed = (state.recentlyViewed || []).filter(item => item !== viewed); syncAccViewedCount(); await api('/api/recently-viewed/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), { method: 'DELETE', silent: true }); }
  } catch (error) {
    // Not removed on the server: show it again.
    if (saved) putAccSaved(root, state.accSaved || []);
    else { state.recentlyViewed = viewed ? [viewed, ...(state.recentlyViewed || [])] : state.recentlyViewed; putAccViewed(root); syncAccViewedCount(); toast(error.message || 'មិនអាចដកចេញបានទេ។', 'error'); }
  }
  return true;
}
(() => {
  const sheet = $('accSheet'); if (!sheet) return;
  sheet.addEventListener('cancel', event => { event.preventDefault(); closeAccSheet(); });
  sheet.addEventListener('click', event => {
    if (!sheet.open) return;  // a tap passed on by leaveAccSheet() below
    if (event.target === sheet || event.target.closest('[data-acc-sheet-close]')) { closeAccSheet(); return; }
    if (event.target.closest('.hs-mini')) { event.stopPropagation(); void accMiniAction(event); return; }
    if (event.target.closest('[data-pref-lang]')) { setTimeout(closeAccSheet, 180); return; }
    // These leave the page or open another panel: close the drawer first, then do what was tapped.
    const go = event.target.closest('[data-home-category], [data-support-chat], [data-acc-review], [data-acc-again], [data-open-rules], [data-open-product]');
    if (go) { event.stopPropagation(); event.preventDefault(); leaveAccSheet(() => { if (go.isConnected) go.click(); }); }
  });
  ACC_PHONE.addEventListener?.('change', () => {
    const open = $('view-profile')?.classList.contains('active');
    if (sheet.open) { if (accSheet.kind === 'tab') state.profileTab = 'overview'; closeAccSheet({ now: true }); }
    if (ACC_PHONE.matches && ['viewed', 'security'].includes(state.profileTab)) state.profileTab = 'overview';  // their own drawers there
    $('profileTabContent').querySelector('.hs-acc-mini')?.remove();
    if (open) void renderProfileTab();
  });
  document.addEventListener('click', event => {
    const t = event.target;
    if (t.closest('#profileTabContent .hs-mini')) { void accMiniAction(event); return; }
    if (t.closest('[data-acc-viewed-clear]')) { void clearRecentlyViewed(() => { putAccViewed($('accViewedBox')); syncAccViewedCount(); }); return; }
    if (t.closest('[data-acc-theme]')) { applySiteTheme(document.documentElement.dataset.theme === 'dark' ? 'colorful' : 'dark'); return; }
    if (t.closest('[data-acc-lang]')) {
      const now = window.SiteI18n?.locale || 'km';
      openAccSheet('lang', 'ភាសា', { html: '<div class="hs-acc-langs">' + [['km', 'ខ្មែរ'], ['en', 'English'], ['zh-CN', '中文']].map(([code, name]) => `<button type="button" data-pref-lang="${code}" aria-pressed="${code === now}" data-user-content><span>${name}</span>${ic('check', 20)}</button>`).join('') + '</div>' });
      return;
    }
    if (t.closest('[data-acc-telegram]')) {
      const card = $('accOrderBot'), ready = card && !card.hidden;
      openAccSheet('telegram', 'Telegram', { mount: ready ? card : null, html: '<div class="hs-none"><b>មិនអាចភ្ជាប់ Telegram បានទេ។</b></div>' });
      const set = ready && card.querySelector('.acc-tg-set'); if (set) set.hidden = false;
    }
  });
})();

function syncAccountSection(tab) {
  const view = $('view-profile');
  if (!view) return;
  // Phones: a section opens in the drawer over the page; PC opens it on the right.
  const phone = ACC_PHONE.matches;
  view.classList.toggle('is-section-open', tab !== 'overview' && !phone);
  if (phone && tab !== 'overview') openAccSheet('tab', ACC_SHEET_TITLES[tab] || ACCOUNT_SECTION_TITLES[tab], { mount: $('profileTabContent') });
  else if (accSheet.kind === 'tab') closeAccSheet({ now: !phone });
  view.querySelectorAll('.hs-acc-nav :is([data-profile-tab], [data-open-viewed], [data-open-profile-modal])').forEach((b) => {
    const active = (b.dataset.profileTab || (b.hasAttribute('data-open-viewed') ? 'viewed' : 'security')) === tab && !phone;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-current', active ? 'page' : 'false');
  });
  const title = $('accountSectionTitle');
  if (title) title.textContent = ACCOUNT_SECTION_TITLES[tab] || ACCOUNT_SECTION_TITLES.overview;
}

function renderProfileTabSkeleton() {
  const root = $('profileTabContent');
  if (!root || root.querySelector('.hs-mini')) return;  // a list on screen stays while it refreshes
  const bar = (width, height) => `<span class="skeleton profile-sk-bar" style="width:${width};height:${height}px" aria-hidden="true"></span>`;
  root.innerHTML = `<div class="profile-sk-list" role="status" aria-label="កំពុងផ្ទុកព័ត៌មាន">
    ${Array.from({length:3},()=>`<div class="profile-sk-card"><span class="skeleton profile-sk-thumb"></span><div>${bar('76%',10)}${bar('54%',8)}${bar('38%',8)}</div></div>`).join('')}
  </div>`;
}
async function renderProfileTab() {
  if (!state.session) return;
  // The Admin is the shop, not a buyer: buyer sections are hidden for them (owner decision 2026-12-21).
  if (isStaff() && ['history', 'saved', 'viewed', 'addresses', 'reviews'].includes(state.profileTab)) state.profileTab = 'overview';
  void syncAccountBadges();
  if (state.uxLastProfileTab !== state.profileTab) { state.uxLastProfileTab = state.profileTab; requestAnimationFrame(() => uxIn($('profileTabContent'))); }
  if (state.profileTab !== 'security') accSecurityHome();
  syncAccountSection(state.profileTab);
  // Each tab sets its own count; clear the previous tab's ("4 ប្រកាស" showed on «ហាងរបស់ខ្ញុំ»).
  if ($('profileActivityCount')) $('profileActivityCount').textContent = '';
  if (state.profileTab === 'security') { $('profileTabContent').replaceChildren($('accSecurityBody')); return; }
  const cancelSkeleton = typeof scheduleSkeleton === 'function' ? scheduleSkeleton(renderProfileTabSkeleton) : null;
  try {
    // The drawer lies over the account page, so that page must be there too.
    if (ACC_PHONE.matches && state.profileTab !== 'overview' && !$('accFeed')?.dataset.html) void renderAccountOverview();
    if (state.profileTab === 'overview') {
      await renderAccountOverview();
    } else if (state.profileTab === 'saved') {
      const saved = await loadAllSaved();
      $('profileActivityCount').textContent = saved.length ? String(saved.length) : '';
      putAccSaved($('profileTabContent'), saved);
    } else if (state.profileTab === 'viewed') {
      await renderAccountViewedTab();
    } else if (state.profileTab === 'history') {
      const allOrders = await loadOrders();
      const filter = ACCOUNT_ORDER_GROUPS[state.orderFilter] ? state.orderFilter : 'all';
      const orders = filter === 'all' ? allOrders : allOrders.filter(o => ACCOUNT_ORDER_GROUPS[filter].includes(o.status));
      const chips = `<div class="hs-seg hs-order-filter" role="group" aria-label="ស្ថានភាពការបញ្ជាទិញ">${Object.keys(ACCOUNT_ORDER_FILTER_LABELS).map(k => `<button type="button" data-order-filter="${k}" aria-pressed="${k === filter}">${esc(ACCOUNT_ORDER_FILTER_LABELS[k])}</button>`).join('')}</div>`;
      $('profileActivityCount').textContent = orders.length ? String(orders.length) : '';
      $('profileTabContent').innerHTML = allOrders.length
        ? `${chips}${orders.map(o => accountOrderRow(o, true)).join('') || '<p class="hs-acc-none">មិនមានការបញ្ជាទិញក្នុងស្ថានភាពនេះទេ</p>'}`
        : accountNoneHtml('មិនទាន់មានការបញ្ជាទិញ', 'ពេលអ្នកបញ្ជាទិញ ជំហានដឹកជញ្ជូននឹងបង្ហាញនៅទីនេះ។');
    } else if (state.profileTab === 'reviews') {
      await renderAccountReviewsTab();
    } else if (state.profileTab === 'addresses') {
      await renderAccountAddressesTab();
    }
  } catch (e) {
    $('profileTabContent').innerHTML = `<p class="text-xs text-rose-600">${esc(e.message)}</p>`;
  } finally {
    cancelSkeleton?.();
  }
}

// «ហាងរបស់ខ្ញុំ»: the same shop data as the page header (logo, name, ID, store_location, phone),
// plus status, live numbers and the three shop actions.
function shopLogoMarkup(v) {
  const logo = v.store_logo_url || '';
  const initial = Array.from(String(v.store_name || '').trim())[0] || '7';
  return logo ? `<img src="${esc(logo)}" alt="" loading="lazy">` : `<span class="acc-shop-initial" aria-hidden="true">${esc(initial)}</span>`;
}







/* --------------------------------------------------------------------------
   11. Seller Center & Admin Panel
   -------------------------------------------------------------------------- */

function revokeProductImagePreviews() {
  (state.selectedProductImages || []).forEach((item) => {
    if (item.kind === 'new' && item.previewUrl) URL.revokeObjectURL(item.previewUrl);
  });
}
function updateProductYoutubePreview() {
  const input = $('productYoutubeVideoUrl');
  const preview = $('productYoutubePreview');
  if (!input || !preview) return;
  const value = input.value.trim();
  const videoId = youtubeVideoId(value);
  if (!value) {
    preview.classList.add('hidden');
    preview.innerHTML = '';
    return;
  }
  preview.classList.remove('hidden');
  preview.innerHTML = videoId
    ? `<div class="product-youtube-preview-head"><span>${ic('play',15)} YouTube Preview</span><small>បង្ហាញជាមួយវិចិត្រសាលរូបភាពផលិតផល</small></div><div class="product-youtube-preview-frame">${productGalleryVideoFrameMarkup(videoId, $('productTitle')?.value || 'Product video', false)}</div>`
    : '<p class="product-youtube-preview-invalid">សូមបញ្ចូល YouTube តំណ ដែលមានទម្រង់ត្រឹមត្រូវ។</p>';
}

function renderProductImageAlbum() {
  const album = $('productImageAlbum');
  const images = state.selectedProductImages || [];
  if (!album) return;
  const removeButton = index => '<button type="button" class="pf-rm" data-product-image-remove="' + index + '" aria-label="ដករូបចេញ" title="ដករូបចេញ">' + ic('x', 12) + '</button>';
  album.innerHTML = images.length ? images.map((item, index) => {
    const src = item.kind === 'new' ? item.previewUrl : item.image_url;
    // Every photo has the same markup, so dragging only moves nodes; the first one is the main photo.
    return '<div class="product-album-item pf-photo' + (index ? '' : ' is-main') + '"><button type="button" class="pf-main" aria-label="' + marketplaceUiText('អូសដើម្បីប្តូរលំដាប់ ចុចដើម្បីធ្វើជារូបមេ') + '" title="' + marketplaceUiText('អូសដើម្បីប្តូរលំដាប់ ចុចដើម្បីធ្វើជារូបមេ') + '">' +
      '<img src="' + esc(src) + '" alt="រូបភាពផលិតផល ' + (index + 1) + '" draggable="false"></button><span class="pf-tag">រូបមេ</span>' + removeButton(index) + '</div>';
  }).join('') + (images.length < 10 ? '<label class="pf-add" for="productImage" title="បន្ថែមរូប">' + ic('plus', 22) + '</label>' : '')
    : '<label class="pf-empty" for="productImage">' + ic('image', 32) + '<b>បន្ថែមរូប</b><small>រហូតដល់ ១០ រូប</small></label>';
  $('productImage').disabled = images.length >= 10;
}

// Move one photo; the others glide to their new places.
function moveProductImage(from, to) {
  const album = $('productImageAlbum'), images = state.selectedProductImages || [], nodes = [...album.querySelectorAll('.pf-photo')];
  if (from === to || !images[from] || !images[to]) return;
  const before = new Map(nodes.map(node => [node, node.getBoundingClientRect()]));
  images.splice(to, 0, images.splice(from, 1)[0]);
  const node = nodes.splice(from, 1)[0];
  nodes.splice(to, 0, node);
  album.insertBefore(node, nodes[to + 1] || album.querySelector('.pf-add'));
  nodes.forEach((item, index) => { item.classList.toggle('is-main', !index); item.querySelector('[data-product-image-remove]').dataset.productImageRemove = index; });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  nodes.forEach(item => {
    const old = before.get(item), now = item.getBoundingClientRect();
    if (Math.abs(old.left - now.left) + Math.abs(old.top - now.top) < 1) return;
    item.animate([{ transformOrigin: '0 0', transform: `translate(${old.left - now.left}px, ${old.top - now.top}px) scale(${old.width / now.width})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 180, easing: 'ease-out' });
  });
}

// Drag a photo to another place; the first place is the main photo.
// A mouse drags at once, a finger after a short hold, so the phone row still scrolls.
function bindProductImageDrag() {
  const album = $('productImageAlbum');
  if (!album) return;
  let drag = null, dragged = false;
  const place = () => {
    const { x, y, ghost, node, size } = drag, box = album.getBoundingClientRect();
    ghost.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px)`;
    const at = drag.slots.findIndex(slot => { const left = box.left + slot.x - album.scrollLeft, top = box.top + slot.y; return x >= left && x <= left + slot.w && y >= top && y <= top + slot.h; });
    if (at >= 0) moveProductImage([...album.querySelectorAll('.pf-photo')].indexOf(node), at);
  };
  const lift = () => {
    const { node, id } = drag, box = album.getBoundingClientRect(), nodes = [...album.querySelectorAll('.pf-photo')];
    clearTimeout(drag.timer);
    drag.on = true; drag.from = nodes.indexOf(node);
    drag.slots = nodes.map(item => { const r = item.getBoundingClientRect(); return { x: r.left - box.left + album.scrollLeft, y: r.top - box.top, w: r.width, h: r.height }; });
    drag.size = Math.min(110, node.offsetWidth);
    drag.ghost = node.querySelector('img').cloneNode();
    drag.ghost.className = 'pf-ghost'; drag.ghost.alt = '';
    drag.ghost.style.width = drag.ghost.style.height = drag.size + 'px';
    document.body.append(drag.ghost);
    node.classList.add('is-drag'); album.classList.add('is-sorting');
    try { album.setPointerCapture(id); } catch {}
    // Near the edge the phone row scrolls by itself.
    const roll = () => {
      if (!drag?.on) return;
      const r = album.getBoundingClientRect();
      if (album.scrollWidth > album.clientWidth) { const by = drag.x > r.right - 36 ? 7 : drag.x < r.left + 36 ? -7 : 0; if (by) { album.scrollLeft += by; place(); } }
      requestAnimationFrame(roll);
    };
    place(); requestAnimationFrame(roll);
  };
  const end = keep => {
    if (!drag) return;
    const { node, ghost, timer, on, from } = drag;
    clearTimeout(timer); drag = null;
    if (!on) return;
    ghost.remove(); node.classList.remove('is-drag'); album.classList.remove('is-sorting');
    if (!keep) moveProductImage([...album.querySelectorAll('.pf-photo')].indexOf(node), from);
    dragged = true; setTimeout(() => { dragged = false; }, 0);
  };
  album.addEventListener('pointerdown', event => {
    const node = event.target.closest('.pf-photo');
    if (drag || !node || event.button || event.target.closest('.pf-rm') || (state.selectedProductImages || []).length < 2 || $('productSaveButton')?.disabled) return;
    drag = { node, id: event.pointerId, x: event.clientX, y: event.clientY, x0: event.clientX, y0: event.clientY, mouse: event.pointerType === 'mouse' };
    if (!drag.mouse) drag.timer = setTimeout(lift, 260);
  });
  document.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    drag.x = event.clientX; drag.y = event.clientY;
    if (drag.on) return place();
    if (Math.hypot(drag.x - drag.x0, drag.y - drag.y0) < 6) return;
    if (drag.mouse) lift(); else end(false);
  });
  document.addEventListener('pointerup', event => { if (event.pointerId === drag?.id) end(true); });
  document.addEventListener('pointercancel', event => { if (event.pointerId === drag?.id) end(false); });
  album.addEventListener('touchmove', event => { if (drag?.on) event.preventDefault(); }, { passive: false });
  album.addEventListener('contextmenu', event => { if (drag && !drag.mouse) event.preventDefault(); });
  // A drag is not a click.
  album.addEventListener('click', event => { if (dragged) { event.preventDefault(); event.stopImmediatePropagation(); } }, true);
  album.addEventListener('keydown', event => {
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key], node = event.target.closest('.pf-main')?.parentNode;
    if (!step || !node) return;
    event.preventDefault();
    const from = [...album.querySelectorAll('.pf-photo')].indexOf(node);
    moveProductImage(from, from + step);
    event.target.focus();
  });
}

const listingImageAlbums = new WeakMap();
function listingAlbumMax(root) { return Math.max(1, Number(root?.dataset.listingImageMax) || 10); }
function listingAlbumRoot(kind) { return document.querySelector('[data-listing-image-album="'+kind+'"]'); }
function revokeListingAlbum(kind) {
  const root=listingAlbumRoot(kind); const items=root?listingImageAlbums.get(root)||[]:[];
  items.forEach(item=>{if(item.previewUrl)URL.revokeObjectURL(item.previewUrl);});
  if(root){listingImageAlbums.set(root,[]);renderListingAlbum(root);}
}
function renderListingAlbum(root) {
  if(!root)return;
  const items=listingImageAlbums.get(root)||[];
  const count=root.querySelector('[data-listing-image-count]');
  const grid=root.querySelector('[data-listing-image-grid]');
  const input=root.querySelector('[data-listing-image-input]');
  const max=listingAlbumMax(root);
  if(count)count.textContent=max===1?(items.length?'បានជ្រើសរើស ១ រូប':'មិនទាន់មានរូប'):items.length+' / ១០ រូបបានជ្រើសរើស';
  if(grid)grid.innerHTML=items.length?items.map((item,index)=>'<div class="product-album-item '+(index===0&&max>1?'is-main':'')+'"><img src="'+esc(item.previewUrl)+'" alt="រូបភាព '+(index+1)+'">'+(max===1?'':index===0?'<span class="product-album-main-badge">រូបមេ</span>':'<button type="button" class="product-album-set-main" data-listing-image-main="'+index+'">កំណត់ជារូបមេ</button>')+(max===1?'':'<span class="product-album-index">'+(index+1)+'</span>')+'<button type="button" class="product-album-remove" data-listing-image-remove="'+index+'" aria-label="លុបរូបភាព">'+ic('x',14)+'</button></div>').join(''):'<div class="product-album-empty"><span>'+ic('images',25)+'</span><b>មិនទាន់មានរូបភាពទេ</b><small>ជ្រើសរើសរូបភាពរហូតដល់ ១០ រូប</small></div>';
  if(grid&&max===1&&!items.length)grid.innerHTML='';
  // With a one-photo album, picking again replaces the photo instead of locking the picker.
  root.querySelector('[data-listing-image-picker]')?.classList.toggle('is-full',max>1&&items.length>=max);
  if(input)input.disabled=max>1&&items.length>=max;
  const add=root.querySelector('.product-album-add');
  if(add&&max===1)add.textContent=items.length?'ប្តូររូប':'+ ដាក់រូប';
}

/* --------------------------------------------------------------------------
   Unified listing creation: jobs and real estate are isolated from products.
   Extend this registry as new marketplace categories are introduced.
   -------------------------------------------------------------------------- */

const MARKETPLACE_TAXONOMY = {
  computer_accessories: {
    title: "ទំនិញទាំងអស់",
    description: "Phone screen protectors, computer skins and everyday device accessories.",
    icon: "⌨️",
    subs: [
      "បិតស្គ្រីនទូរស័ព្ទ និង Tablet",
      "អ៊ុតស្កុតកុំព្យូទ័រ (Computer Skins)",
      "គ្រឿងបន្លាស់ទូរស័ព្ទ",
      "កាបូប Laptop",
      "Keyboard",
      "Mouse",
      "Chargers",
      "Cables & Adapters",
      "Webcams",
      "Headphones & Speakers",
      "Other Accessories"
    ],
    details: [
      "Phone Screen Protector",
      "Tablet Screen Protector",
      "Computer Skin / Wrap",
      "Phone Case",
      "Phone Accessories",
      "Computer Bag",
      "Keyboard",
      "Mouse",
      "Charger",
      "Cable / Adapter",
      "Webcam",
      "Headphones",
      "Speaker",
      "Other Accessories"
    ]
  }
};

const MARKETPLACE_SUBCATEGORY_SLUGS = {
  computer_accessories: [
    'phone-screen-protectors',
    'computer-skins-wraps',
    'phone-accessories',
    'laptop-bags',
    'keyboards',
    'computer-mice',
    'chargers',
    'cables-adapters',
    'webcams',
    'headphones-speakers',
    'other-accessories'
  ]
};
if (MARKETPLACE_TAXONOMY.property) {
  MARKETPLACE_TAXONOMY.property.types = {
    house_sale:'ផ្ទះលក់', house_rent:'ផ្ទះជួល', condo_sale:'ខុនដូលក់',
    apartment_rent:'អាផាតមិនជួល', land:'ដីលក់', land_rent:'ដីជួល',
    commercial_sale:'អគារពាណិជ្ជកម្មលក់', commercial_rent:'អគារពាណិជ្ជកម្មជួល',
    room_rent:'បន្ទប់ជួល', properties_wanted:'ត្រូវការទិញ/ជួល',
    agent_services:'សេវាភ្នាក់ងារ', others_properties:'អចលនទ្រព្យផ្សេងៗ'
  };
}
function initializeMarketplaceTaxonomy() {
  Object.entries(MARKETPLACE_TAXONOMY).forEach(([id, meta]) => {
    const english = String(meta.title || '').match(/\(([^)]+)\)/)?.[1] || String(meta.title || '');
    meta.id = id;
    meta.slug = id;
    meta.label_km = String(meta.title || '').replace(/\s*\([^)]*\)\s*$/, '');
    meta.label_en = english;
    const sourceChildren = id === 'property'
      ? Object.entries(meta.types || {}).map(([value, label]) => ({ value, label, slug: value.replace(/_/g, '-') }))
      : (meta.subs || []).map((label, index) => ({ value: label, label, slug: (MARKETPLACE_SUBCATEGORY_SLUGS[id] || [])[index] || ('subcategory-' + (index + 1)) }));
    const categoryEnglishLabels={computers:'Computers',computer_accessories:'Accessories',phones:'Phones & Electronics',systems:'Systems for Sale',vehicles:'Vehicles',property:'Property',fashion:'Fashion',furniture:'Furniture'};
    const childEnglishLabels={computers:['Laptops','Desktop PCs','All-in-One PCs','Monitors','Computer Hardware'],systems:['Website System','Stock Management System'],computer_accessories:['Phone & Tablet Screen Protectors','Computer Skins & Wraps','Phone Accessories','Laptop Bags','Keyboards','Computer Mice','Chargers','Cables & Adapters','Webcams','Headphones & Speakers','Other Accessories'],phones:['Smartphones','Tablets & iPad','Computers & Laptops','Computer Hardware','Phone Accessories','Cameras','Audio','Gaming','Network & Internet','Printers & Scanners','Software & Licenses','Other Electronics'],vehicles:['Cars','Motorcycles','Tuk-Tuks','Trucks','Bicycles','Vehicle Parts & Accessories'],property:['Houses for Sale','Houses for Rent','Condos for Sale','Apartments for Rent','Land for Sale','Land for Rent','Commercial Property for Sale','Commercial Property for Rent','Rooms for Rent','Property Wanted','Agent Services','Other Properties'],fashion:['Men’s Clothing','Women’s Clothing','Kids’ Clothing','Shoes','Bags','Watches & Jewelry'],furniture:['Bedroom','Living Room','Kitchen','Office','Home Decor']};
    meta.label_en=categoryEnglishLabels[id] || meta.label_en;
    const icons = {computers:['💻','🖥️','🖥️','🖥️','🧩'],systems:['🌐','🧩'],computer_accessories:['🎒','⌨️','🖱️','🔌','🔗','📷','🎧','🧩'],phones:['📱','📲','💻','🧩','📱','📷','🎧','🎮','🌐','🖨️','💿','🔌'],vehicles:['🚗','🏍️','🛺','🚚','🚲','⚙️'],property:['🏠','🏘️','🏢','🏬','🏡','🌳','🏢','🏬','🚪','🔎','🤝','🏠'],fashion:['👔','👗','🧒','👟','👜','⌚'],furniture:['🛏️','🛋️','🍽️','🪑','🖼️']}[id] || [];
    registerTaxonomyTranslations(meta.label_km, categoryEnglishLabels[id] || meta.label_en);
    if (!String(meta.icon || '').startsWith('<svg')) { meta.iconGlyph = meta.icon; meta.icon = lineIcon(meta.icon, 24); }
    meta.children = sourceChildren.map((child, index) => ({ id: child.slug, slug: child.slug, value: child.value, label_km: child.label, label_en: childEnglishLabels[id]?.[index] || child.label, icon: lineIcon(icons[index] || meta.iconGlyph || '▦', 22)}));
    meta.children.forEach(child => registerTaxonomyTranslations(child.label_km, child.label_en));
  });
}
initializeMarketplaceTaxonomy();
function getMarketplaceSubcategories(category) {
  return (MARKETPLACE_TAXONOMY[category]?.children || []).map(child => ({ value: child.value, label: child.label_km, label_km: child.label_km, label_en: child.label_en, slug: child.slug, icon: child.icon }));
}
function resolveMarketplaceSubcategory(category, routeValue='all') {
  if (!MARKETPLACE_TAXONOMY[category]) return null;
  if (!routeValue || routeValue === 'all') return {value:'all',slug:'all',label:'ទាំងអស់'};
  const items = getMarketplaceSubcategories(category);
  const match = items.find(item => item.slug === routeValue || item.value === routeValue || item.label === routeValue);
  if (match) return match;
  if (category === 'property' && MARKETPLACE_TAXONOMY.property.types[routeValue]) return {value:routeValue,label:MARKETPLACE_TAXONOMY.property.types[routeValue],slug:routeValue.replace(/_/g,'-')};
  return null;
}
function categoryRoute(category, value='all') {
  const item = resolveMarketplaceSubcategory(category,value);
  if (!item) return 'category/' + encodeURIComponent(category);
  return 'category/' + encodeURIComponent(category) + (item.value !== 'all' ? '/' + encodeURIComponent(item.slug) : '');
}

function renderMarketplaceTaxonomyNavigation() {
  const categories=Object.entries(MARKETPLACE_TAXONOMY);
  const productCategory=$('productCategory');
  if(productCategory) productCategory.innerHTML='<option value="">ជ្រើសរើសប្រភេទ</option>'+categories.map(([id,meta])=>'<option value="'+esc(id)+'">'+esc(meta.label_km || meta.title)+'</option>').join('');
  const dock=$('marketplaceTaxonomyDock');
  if(dock) dock.innerHTML=categories.map(([id,meta])=>'<button type="button" class="dk" data-category="'+esc(id)+'"><span class="ico">'+meta.icon+'</span><span class="lb">'+esc(meta.title)+'</span></button>').join('');
  const sidebar=$('marketplaceTaxonomySidebar');
  if(sidebar) sidebar.innerHTML=categories.map(([id,meta])=>'<div class="category-tree-group"><button class="store-filter-link category-parent-option" type="button" data-category="'+esc(id)+'">'+esc(meta.label_km || meta.title)+' <span class="category-parent-count" data-category-count="'+esc(id)+'">0</span></button><div class="category-tree-children">'+getMarketplaceSubcategories(id).map(child=>'<div class="checkbox-wrapper-4"><input class="inp-cbx" id="category-'+esc(id)+'-'+esc(child.value)+'" type="checkbox" data-category="'+esc(id)+'" data-category-sub="'+esc(child.value)+'" aria-label="'+esc(child.label_km)+'"><label class="cbx category-checkbox-option" for="category-'+esc(id)+'-'+esc(child.value)+'" data-category="'+esc(id)+'" data-category-sub="'+esc(child.value)+'"><span><svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true"><polyline points="1.5 6 4.5 9 10.5 1"></polyline></svg></span><span>'+esc(child.label_km)+'</span></label></div>').join('')+'</div></div>').join('');
  renderHomeTaxonomyTiles();
  void loadMarketplaceSidebarCategoryCounts();
}
let marketplaceSidebarCategoryCountsPromise = null;
async function loadMarketplaceSidebarCategoryCounts() {
  if (marketplaceSidebarCategoryCountsPromise) return marketplaceSidebarCategoryCountsPromise;
  marketplaceSidebarCategoryCountsPromise = (async () => {
    const counts = Object.fromEntries(Object.keys(MARKETPLACE_TAXONOMY).map(category => [category, 0]));
    try {
      const params = new URLSearchParams({ categories: Object.keys(counts).join(',') });
      const response = await api('/api/marketplace/category-counts?' + params.toString());
      Object.entries(response?.data || {}).forEach(([category, count]) => {
        if (Object.prototype.hasOwnProperty.call(counts, category)) counts[category] = Number(count) || 0;
      });
      document.querySelectorAll('[data-category-count]').forEach(node => {
        node.textContent = Number(counts[node.dataset.categoryCount] || 0).toLocaleString('km-KH');
      });
    } catch (error) {
      console.warn('Could not load marketplace sidebar category counts:', error);
    }
    return counts;
  })();
  return marketplaceSidebarCategoryCountsPromise;
}

function renderHomeTaxonomyTiles() {
  const root = document.querySelector('.home-categories-grid');
  if (!root) return;
  // Use the same category order as the category page.
  const images = state.siteBranding?.categoryImages || {};
  // The icon stays in the markup as a fallback if the photo cannot load.
  const visual = (key, icon) => images[key] ? '<img src="' + esc(images[key]) + '" alt="" loading="lazy"><span class="home-category-fallback">' + icon + '</span>' : icon;
  const cell = (key, attrs, icon, label) => '<div class="home-category-wrap' + (images[key] ? ' has-image' : '') + '"><button type="button" class="home-category-cell" ' + attrs + '><span class="home-category-image">' + visual(key, icon) + '</span><span class="home-category-name">' + esc(label) + '</span></button></div>';
  root.innerHTML = Object.entries(MARKETPLACE_TAXONOMY).map(([category, meta]) =>
    cell(category, 'data-home-category data-category="' + esc(category) + '"', meta.icon || '▦', meta.label_km || meta.title)
  ).join('');
}
// Named keys for spec fields, so the product page knows what each value is.
// Fields without a key are saved as spec_<index> (older products use that for every field).
const PRODUCT_SPEC_KEYS = {
  'Brand':'brand','ម៉ាក / Brand':'brand','ម៉ូដែល / Model':'model',
  'CPU':'cpu','CPU Model':'cpu_model','RAM':'ram','RAM Type & Capacity':'ram_type_capacity',
  'Storage':'storage','Storage Type & Capacity':'storage_type_capacity','ទំហំ / Capacity':'capacity',
  'GPU':'gpu','GPU Model & VRAM':'gpu_model_vram',
  'ទំហំអេក្រង់':'screen_size','Screen Size':'screen_size','Resolution':'resolution','Operating System':'operating_system',
  'ពណ៌':'color','Color':'color','ទម្ងន់':'weight','Weight':'weight',
  'Battery (Wh)':'battery','Battery Health':'battery_health',
  'ស្ថានភាពធានា':'warranty','Warranty':'warranty','ប្រភេទ Connection':'connectivity','Compatibility':'compatibility','ត្រូវនឹងម៉ូដែល / ទំហំ':'compatibility',
  'ឆ្នាំផលិត':'year','ចំណុះម៉ាស៊ីន (cc)':'engine','ប្រអប់លេខ':'transmission','ប្រភេទប្រេង':'fuel_type',
  'ចម្ងាយបើកបរ (km)':'mileage','ឯកសារពន្ធ':'tax_documents',
  'ទំហំ / Size':'size','សម្រាប់ភេទ / Gender':'gender','សម្ភារៈ':'material','សម្ភារៈផលិត':'material','ទំហំ (បណ្តោយ × ទទឹង × កម្ពស់)':'dimensions'
};
const PRODUCT_SPEC_FIELDS = {
  computers: ['ម៉ាក / Brand','ម៉ូដែល / Model','CPU','RAM','Storage','GPU','ទំហំអេក្រង់','Operating System','ពណ៌','ទម្ងន់','Battery (Wh)'],
  computer_accessories: ['ម៉ាក / Brand','ម៉ូដែល / Model','ប្រភេទ Connection','ពណ៌','ត្រូវនឹងម៉ូដែល / ទំហំ','Warranty'],
  phones: ['ម៉ាក / Brand','ម៉ូដែល / Model','ទំហំ / Capacity','RAM','Storage','ពណ៌','ស្ថានភាពធានា'],
  vehicles: ['ម៉ាក / Brand','ម៉ូដែល / Model','ឆ្នាំផលិត','ចំណុះម៉ាស៊ីន (cc)','ប្រអប់លេខ','ប្រភេទប្រេង','ចម្ងាយបើកបរ (km)','ពណ៌','ឯកសារពន្ធ'],
  property: ['ទីតាំងលម្អិត','ទំហំដី (m²)','ទំហំសំណង់ (m²)','បន្ទប់គេង','បន្ទប់ទឹក','ប្រភេទប្លង់'],
  fashion: ['ម៉ាក / Brand','ទំហំ / Size','ពណ៌','សម្ភារៈ','សម្រាប់ភេទ / Gender'],
  furniture: ['ម៉ាក / Brand','សម្ភារៈ','ទំហំ (បណ្តោយ × ទទឹង × កម្ពស់)','ពណ៌','ស្ថានភាព']
};
// Accessories whose attributes differ from the category's list (keys are the MARKETPLACE_TAXONOMY names).
const SUBCATEGORY_SPEC_FIELDS = {
  'បិតស្គ្រីនទូរស័ព្ទ និង Tablet': ['ម៉ាក / Brand','ម៉ូដែល / Model','ពណ៌','ត្រូវនឹងម៉ូដែល / ទំហំ','Warranty'],
  'អ៊ុតស្កុតកុំព្យូទ័រ (Computer Skins)': ['ម៉ាក / Brand','ម៉ូដែល / Model','ពណ៌','ត្រូវនឹងម៉ូដែល / ទំហំ','Warranty'],
  'កាបូប Laptop': ['ម៉ាក / Brand','ម៉ូដែល / Model','ពណ៌','សម្ភារៈផលិត','ត្រូវនឹងម៉ូដែល / ទំហំ','Warranty']
};
const PRODUCT_DETAIL_SPEC_FIELDS = {
  'CPU': ['CPU Brand (Intel / AMD)','CPU Series & Model','Generation','Socket','Cores / Threads','Base / Boost Clock (GHz)'],
  'RAM': ['RAM Type (DDR3 / DDR4 / DDR5)','Capacity (4 / 8 / 16 / 32 / 64GB)','Form Factor (Desktop DIMM / Laptop SO-DIMM)','Speed (MHz)','Brand'],
  'GPU / VGA': ['GPU Brand (NVIDIA / AMD / Intel)','GPU Model (RTX / GTX / Radeon)','VRAM (4 / 6 / 8 / 12 / 16GB)','Memory Type (GDDR6 / GDDR6X)','Condition'],
  'HDD': ['Capacity (GB / TB)','RPM (5400 / 7200)','Interface (SATA / USB)','Form Factor (2.5 / 3.5 inch)'],
  'SATA SSD': ['Capacity (128 / 256 / 512GB / 1TB / 2TB)','Interface (SATA III)','Form Factor (2.5 inch / M.2 SATA)','Read / Write Speed'],
  'NVMe / M.2 SSD': ['Capacity (256 / 512GB / 1TB / 2TB)','Interface (NVMe PCIe 3.0 / 4.0 / 5.0)','Form Factor (M.2 2230 / 2242 / 2280)','Read / Write Speed'],
  'External SSD': ['Capacity (256 / 512GB / 1TB / 2TB)','Connection (USB-C / USB 3.0 / Thunderbolt)','Read / Write Speed'],
  'USB Flash Drive': ['Capacity (16 / 32 / 64 / 128 / 256GB)','USB Version (2.0 / 3.0 / 3.2 / Type-C)'],
  'Motherboard': ['Brand & Model','CPU Socket','Chipset','Form Factor (ATX / mATX / ITX)','RAM Type & Slots','M.2 / SATA Slots'],
  'Power Supply': ['Wattage (W)','80 PLUS Rating','Modular Type (Full / Semi / Non)','Connector Support'],
  'Monitor': ['Screen Size (inch)','Resolution (FHD / QHD / 4K)','Refresh Rate (Hz)','Panel (IPS / VA / OLED)','Ports (HDMI / DP / USB-C)'],
  'Laptop': ['Brand','CPU Model','RAM Type & Capacity','GPU Model & VRAM','Storage Type & Capacity','Screen Size','Resolution','Operating System','Color','Weight','Battery Health','Battery (Wh)'],
  'Desktop PC': ['CPU Model','RAM Type & Capacity','GPU Model & VRAM','Storage Type & Capacity','Motherboard','Power Supply Wattage']
};
// Third level: product type inside each sub-category (stored in detail_type).
const HARDWARE_TYPES = ['CPU', 'RAM', 'GPU / VGA', 'Motherboard', 'HDD', 'SATA SSD', 'NVMe / M.2 SSD', 'External SSD', 'USB Flash Drive', 'Power Supply', 'Case & Cooling'];
const SUBCATEGORY_TYPES = {
  computers: {
    'Laptop / កុំព្យូទ័រយួរដៃ': ['Gaming Laptop', 'Office / Business', 'សម្រាប់សិស្ស', 'Design & Creator', 'Thin & Light', '2-in-1 / Touch', 'Workstation'],
    'Desktop PC': ['Gaming PC', 'Office PC', 'Mini PC', 'Workstation', 'Server'],
    'All-in-One PC': ['Office AIO', 'Home AIO', 'Touch AIO'],
    'Monitor': ['Gaming Monitor', 'Office Monitor', 'Design Monitor (4K)', 'Curved Monitor', 'Portable Monitor'],
    'Computer Hardware': HARDWARE_TYPES
  },
  computer_accessories: {
    // Keys are the MARKETPLACE_TAXONOMY names. Shown as chips inside each category (owner 2026-12-22).
    "បិតស្គ្រីនទូរស័ព្ទ និង Tablet": ['ទូរស័ព្ទ', 'Tablet', 'Laptop'],
    'គ្រឿងបន្លាស់ទូរស័ព្ទ': ['Case & Cover', 'Phone Holder'],
    'កាបូប Laptop': ['Backpack', 'Messenger Bag', 'Sleeve', 'Hard Case'],
    'Keyboard': ['Cable', 'Bluetooth', 'Wireless 2.4G'],
    'Mouse': ['Cable', 'Bluetooth', 'Wireless 2.4G'],
    'Chargers': ['Laptop', 'USB-C / PD', 'Power Bank'],
    'Cables & Adapters': ['USB-C', 'Lightning', 'HDMI', 'Hub / Adapter'],
    'Headphones & Speakers': ['Cable', 'Bluetooth', 'Speaker']
  },
  phones: {
    'ស្មាតហ្វូន': ['iPhone', 'Samsung Galaxy', 'Xiaomi / Redmi', 'OPPO', 'Vivo', 'Huawei', 'ទូរស័ព្ទផ្សេងៗ'],
    'Tablet & iPad': ['iPad', 'Android Tablet', 'Kids Tablet'],
    'កុំព្យូទ័រ និង Laptop': ['Laptop', 'Desktop PC'],
    'Computer Hardware': HARDWARE_TYPES,
    'គ្រឿងបន្លាស់ទូរស័ព្ទ': ['Case & Cover', 'Screen Protector', 'Charger & Cable', 'Power Bank', 'Phone Holder'],
    'កាមេរ៉ា': ['Mirrorless', 'DSLR', 'Action Camera', 'Camera Lens', 'Security Camera'],
    'សំឡេង និង Audio': ['Headphones', 'Earbuds', 'Speaker', 'Microphone'],
    'Gaming': ['Gaming Console', 'Controller', 'Games'],
    'Network & Internet': ['Router', 'Switch', 'Wi-Fi Extender', '4G / 5G Modem'],
    'Printer & Scanner': ['Printer', 'Scanner', 'Ink & Toner'],
    'Software & License': ['Software License', 'Antivirus', 'Microsoft Office'],
    'ឧបករណ៍អេឡិចត្រូនិកផ្សេងៗ': ['Smartwatch', 'Smart Home', 'TV', 'Other Electronics']
  },
  vehicles: {
    'រថយន្ត': ['Sedan', 'SUV', 'Crossover', 'Pickup', 'Van', 'Luxury Car', 'Electric Car', 'Hybrid Car'],
    'ម៉ូតូ': ['Scooter', 'Underbone', 'Sport Motorcycle', 'Electric Motorcycle'],
    'ម៉ូតូកង់បី': ['Tuk Tuk', 'Remork'],
    'រថយន្តដឹកទំនិញ': ['Truck', 'Mini Truck', 'Bus'],
    'កង់': ['Bicycle', 'Mountain Bike', 'E-Bike', 'Kids Bike'],
    'គ្រឿងបន្លាស់ និង Accessories': ['Engine Parts', 'Tires & Wheels', 'Battery', 'Helmet', 'Accessories']
  },
  fashion: {
    'សម្លៀកបំពាក់បុរស': ['អាវ', 'ខោ', 'អាវក្រៅ', 'ឈុតកីឡា', 'ឈុតផ្លូវការ'],
    'សម្លៀកបំពាក់នារី': ['អាវ', 'ខោ', 'រ៉ូប', 'សំពត់', 'អាវក្រៅ', 'ឈុតកីឡា'],
    'សម្លៀកបំពាក់កុមារ': ['ក្មេងប្រុស', 'ក្មេងស្រី', 'ទារក'],
    'ស្បែកជើង': ['ស្បែកជើងកីឡា', 'ស្បែកជើងផ្លូវការ', 'ស្បែកជើងផ្ទាត់', 'ស្បែកជើងកែងចោត'],
    'កាបូប': ['កាបូបដៃ', 'កាបូបស្ពាយ', 'កាបូបលុយ', 'វ៉ាលី'],
    'នាឡិកា និងគ្រឿងអលង្ការ': ['នាឡិកា', 'វ៉ែនតា', 'គ្រឿងអលង្ការ']
  },
  systems: {
    'ប្រព័ន្ធ Website': ['Website Template'], 'ប្រព័ន្ធគ្រប់គ្រងស្តុក': ['Stock Management']
  },
  furniture: {
    'បន្ទប់គេង': ['គ្រែ', 'ពូក', 'ទូខោអាវ', 'តុតុបតែងមុខ'],
    'បន្ទប់ទទួលភ្ញៀវ': ['សាឡុង', 'តុកាហ្វេ', 'ទូទូរទស្សន៍', 'ធ្នើរ'],
    'ផ្ទះបាយ': ['តុបាយ', 'កៅអី', 'ទូចាន', 'គ្រឿងប្រើប្រាស់ផ្ទះបាយ'],
    'ការិយាល័យ': ['តុការិយាល័យ', 'កៅអីការិយាល័យ', 'ទូឯកសារ'],
    'គ្រឿងតុបតែងផ្ទះ': ['ភ្លើងបំភ្លឺ', 'វាំងនន', 'កំរាល', 'គ្រឿងតុបតែង']
  }
};
// Admin › ទំព័រដើម › ប្រភេទ (owner 2026-12-23): categories the Admin added or deleted, and up to two levels of types
// under each one. A product saves its type in detail_type: «Bluetooth» or «Bluetooth › Mechanical».
const TYPE_MARK = ' › ';
const adminTypes = new Map(), adminRemoved = new Set();  // keys = category names
const typeRoot = value => String(value || '').split(TYPE_MARK)[0].trim();
const builtInTypes = subcategory => (SUBCATEGORY_TYPES.computer_accessories[subcategory] || []).map(name => ({ name, kids: [] }));
function applyAdminCategories(rows) {
  const meta = MARKETPLACE_TAXONOMY.computer_accessories;
  meta.baseSubs ??= [...meta.subs]; meta.baseChildren ??= [...meta.children];
  const added = (rows || []).filter(row => row.name && !meta.baseSubs.includes(row.name));
  meta.subs = [...meta.baseSubs, ...added.map(row => row.name)];
  meta.children = [...meta.baseChildren, ...added.map(row => ({ id: row.slug, slug: row.slug, value: row.name, label_km: row.label || row.name, label_en: row.label || row.name, icon: lineIcon('▦', 22) }))];
  adminTypes.clear(); adminRemoved.clear();
  const valueOf = new Map(meta.children.map(child => [child.slug, child.value]));
  (rows || []).forEach(row => {
    const value = valueOf.get(row.slug);
    if (!value) return;
    if (row.removed) adminRemoved.add(value);
    if (Array.isArray(row.types)) adminTypes.set(value, row.types);
  });
}
function subcategoryTypes(category, subcategory) {
  if (category === 'computer_accessories' && adminTypes.has(subcategory)) return adminTypes.get(subcategory).map(type => type.name);
  return SUBCATEGORY_TYPES[category]?.[subcategory] || [];
}
const subcategoryTypeKids = (category, subcategory, type) => category === 'computer_accessories' ? adminTypes.get(subcategory)?.find(item => item.name === type)?.kids || [] : [];
// Saved type, or a careful guess from the title for products posted before types existed.
const CONNECTION_GUESSES = [[/bluetooth|ប៊្លូធូស/, 'Bluetooth'], [/2\.4\s*g|wireless|ឥតខ្សែ/, 'Wireless 2.4G'], [/\b(usb|wired|cable)\b|មានខ្សែ/, 'Cable']];
const PRODUCT_TYPE_GUESSES = {
  "បិតស្គ្រីនទូរស័ព្ទ និង Tablet": [[/\b(laptop|macbook)\b/, 'Laptop'], [/\b(ipad|tablet|tab)\b/, 'Tablet'], [/\b(iphone|galaxy|redmi|oppo|vivo|phone)\b|ទូរស័ព្ទ/, 'ទូរស័ព្ទ']],
  'គ្រឿងបន្លាស់ទូរស័ព្ទ': [[/\b(holder|stand)\b/, 'Phone Holder'], [/\b(case|cover)\b|ស្រោម/, 'Case & Cover']],
  'កាបូប Laptop': [[/backpack|ស្ពាយក្រោយ/, 'Backpack'], [/messenger|shoulder/, 'Messenger Bag'], [/sleeve/, 'Sleeve'], [/hard\s*case/, 'Hard Case']],
  'Keyboard': CONNECTION_GUESSES,
  'Mouse': CONNECTION_GUESSES,
  'Chargers': [[/power\s*bank/, 'Power Bank'], [/laptop/, 'Laptop'], [/usb-?c|type-?c|\bpd\b/, 'USB-C / PD']],
  'Cables & Adapters': [[/\b(hub|adapter)\b/, 'Hub / Adapter'], [/hdmi/, 'HDMI'], [/lightning/, 'Lightning'], [/usb-?c|type-?c/, 'USB-C']],
  'Headphones & Speakers': [[/speaker/, 'Speaker'], [/bluetooth|wireless/, 'Bluetooth'], [/\b(wired|cable)\b|3\.5/, 'Cable']],
  'Laptop / កុំព្យូទ័រយួរដៃ': [
    [/\b(rog|tuf|legion|predator|omen|nitro|katana|loq|alienware|victus|strix|gaming)\b/, 'Gaming Laptop'],
    [/\b(proart|studiobook|creator|macbook pro)\b/, 'Design & Creator'],
    [/\b(flip|x360|2-in-1|2 in 1|yoga|flow|surface)\b/, '2-in-1 / Touch'],
    [/\b(precision|zbook|workstation|thinkpad p)\b/, 'Workstation'],
    [/\b(expertbook|thinkpad|latitude|probook|elitebook|vostro|travelmate)\b/, 'Office / Business'],
    [/\b(zenbook|swift|xps|gram|macbook air|thin|slim)\b/, 'Thin & Light']
  ],
  'Desktop PC': [[/\b(gaming|rog|rtx|legion|predator|omen)\b/, 'Gaming PC'], [/\b(mini|nuc)\b/, 'Mini PC'], [/\b(server|xeon)\b/, 'Server'], [/\b(workstation|precision|z\d)\b/, 'Workstation']],
  'Monitor': [[/\b(gaming|144hz|165hz|240hz|rog|odyssey)\b/, 'Gaming Monitor'], [/\b(curved)\b/, 'Curved Monitor'], [/\b(portable)\b/, 'Portable Monitor'], [/\b(4k|proart|uhd)\b/, 'Design Monitor (4K)']]
};
function productTypeOf(item, subcategory = inferMarketplaceSubcategory(item)) {
  const saved = String(item?.detail_type || item?.listing_details?.detail_type || '').trim();
  const types = subcategoryTypes(String(item?.category || ''), subcategory);
  if (saved && (!types.length || types.includes(saved))) return saved;
  if (types.includes(typeRoot(saved))) return typeRoot(saved);
  const title = String(item?.title || '').toLowerCase();
  for (const [pattern, type] of PRODUCT_TYPE_GUESSES[subcategory] || []) if (pattern.test(title) && types.includes(type)) return type;
  return saved;
}
// `wanted` is a type or «type › type under it».
const isProductOfType = (item, wanted) => {
  const saved = String(item?.detail_type || item?.listing_details?.detail_type || '').trim();
  return wanted.includes(TYPE_MARK) ? saved === wanted : productTypeOf(item) === wanted || typeRoot(saved) === wanted;
};

const PRODUCT_SKIN_SUBCATEGORY = 'អ៊ុតស្កុតកុំព្យូទ័រ (Computer Skins)';
const isSkinForm = () => $('productFormModal').dataset.form === 'skin';
const isScreenForm = () => $('productFormModal').dataset.form === 'screen';
function renderProductTaxonomy(category) {
  const entry = LISTING_TAXONOMY.marketplace[category];
  const setOptions = (select, placeholder, values) => {
    select.innerHTML = '<option value="">' + placeholder + '</option>' + (values || []).map(value => '<option value="' + esc(value) + '">' + esc(value) + '</option>').join('');
  };
  setOptions($('productSubcategory'), 'ជ្រើសរើស', (entry?.subs || []).filter(value => value === PRODUCT_SKIN_SUBCATEGORY ? isSkinForm() : !adminRemoved.has(value)));
  renderProductTypeOptions(category);
}
// Types follow the chosen sub-category; the category's general list shows only while none is chosen.
function renderProductTypeOptions(category = $('productCategory')?.value, keep = $('productDetailType')?.value) {
  const select = $('productDetailType');
  if (!select) return;
  const entry = LISTING_TAXONOMY.marketplace[category];
  const subcategory = $('productSubcategory')?.value;
  const values = subcategory ? subcategoryTypes(category, subcategory).flatMap(type => [type, ...subcategoryTypeKids(category, subcategory, type).map(kid => type + TYPE_MARK + kid)]) : category === 'computer_accessories' ? [] : [...(entry?.details || [])];
  if (keep && !values.includes(keep)) values.push(keep);
  const row = select.closest('label');
  if (row) row.hidden = !values.length;
  $('productSubcategory')?.closest('label')?.classList.toggle('pf-wide', !values.length);
  select.innerHTML = '<option value="">ជ្រើសរើស</option>' + values.map(value => '<option value="' + esc(value) + '"' + (value === keep ? ' selected' : '') + '>' + esc(value) + '</option>').join('');
  renderProductSpecFields(category);
}
// Suggested values offered in each product spec dropdown (the seller can still type anything).
const SPEC_PRESETS = (() => {
  const year = new Date().getFullYear();
  const group = (title, items) => ({ group: title, items });
  const gens = (tier, from, to) => Array.from({ length: from - to + 1 }, (_, i) => 'Intel Core ' + tier + ' ' + (from - i) + 'th Gen');
  const ryzen = (tier, series) => series.map(s => 'AMD Ryzen ' + tier + ' ' + s + ' Series');
  const cpu = [
    group('Intel Core i9', gens('i9', 14, 8)),
    group('Intel Core i7', gens('i7', 14, 4)),
    group('Intel Core i5', gens('i5', 14, 4)),
    group('Intel Core i3', gens('i3', 14, 4)),
    group('Intel Core Ultra · Series 3 (2026)', ['Intel Core Ultra X9 388H','Intel Core Ultra X7 358H','Intel Core Ultra 9 386H','Intel Core Ultra 7 366H','Intel Core Ultra 7 365','Intel Core Ultra 7 355','Intel Core Ultra 5 338H','Intel Core Ultra 5 335','Intel Core Ultra 5 332','Intel Core Ultra 5 325','Intel Core Ultra 5 322']),
    group('Intel Core Ultra · Series 2', ['Intel Core Ultra 9 285HX','Intel Core Ultra 9 275HX','Intel Core Ultra 7 255HX','Intel Core Ultra 9 285H','Intel Core Ultra 7 255H','Intel Core Ultra 5 225H','Intel Core Ultra 9 288V','Intel Core Ultra 7 268V','Intel Core Ultra 7 258V','Intel Core Ultra 7 256V','Intel Core Ultra 5 228V','Intel Core Ultra 5 226V','Intel Core Ultra 7 255U','Intel Core Ultra 5 225U']),
    group('Intel Core Ultra · Series 1', ['Intel Core Ultra 9 185H','Intel Core Ultra 7 165H','Intel Core Ultra 7 155H','Intel Core Ultra 7 155U','Intel Core Ultra 5 135H','Intel Core Ultra 5 125H','Intel Core Ultra 5 125U']),
    group('Intel Core 5 / 7 · N-Series · Celeron', ['Intel Core 7 240H','Intel Core 5 210H','Intel Core 7 150U','Intel Core 5 120U','Intel N200','Intel N150','Intel N100','Intel Celeron','Intel Pentium']),
    group('AMD Ryzen AI 400', ['AMD Ryzen AI 9 HX 475','AMD Ryzen AI 9 HX 470','AMD Ryzen AI 9 465','AMD Ryzen AI 7 450','AMD Ryzen AI 7 445','AMD Ryzen AI 5 435','AMD Ryzen AI 5 430']),
    group('AMD Ryzen AI 300 · AI Max', ['AMD Ryzen AI Max+ 395','AMD Ryzen AI Max 390','AMD Ryzen AI Max 385','AMD Ryzen AI 9 HX 375','AMD Ryzen AI 9 HX 370','AMD Ryzen AI 9 365','AMD Ryzen AI 7 350','AMD Ryzen AI 5 340']),
    group('AMD Ryzen 9', ryzen(9, [8000, 7000, 6000, 5000, 4000])),
    group('AMD Ryzen 7', ryzen(7, [8000, 7000, 6000, 5000, 4000, 3000])),
    group('AMD Ryzen 5', ryzen(5, [8000, 7000, 6000, 5000, 4000, 3000])),
    group('AMD Ryzen 3', ryzen(3, [7000, 5000, 4000, 3000])),
    group('Apple', ['Apple M5 Max','Apple M5 Pro','Apple M5','Apple M4 Max','Apple M4 Pro','Apple M4','Apple M3 Max','Apple M3 Pro','Apple M3','Apple M2 Max','Apple M2 Pro','Apple M2','Apple M1 Max','Apple M1 Pro','Apple M1']),
    group('Qualcomm Snapdragon', ['Snapdragon X2 Elite','Snapdragon X Elite','Snapdragon X Plus'])
  ];
  const gpu = [
    group('NVIDIA RTX 50', ['NVIDIA RTX 5090 24GB','NVIDIA RTX 5080 16GB','NVIDIA RTX 5070 Ti 12GB','NVIDIA RTX 5070 8GB','NVIDIA RTX 5060 8GB','NVIDIA RTX 5050 8GB']),
    group('NVIDIA RTX 40', ['NVIDIA RTX 4090 16GB','NVIDIA RTX 4080 12GB','NVIDIA RTX 4070 8GB','NVIDIA RTX 4060 8GB','NVIDIA RTX 4050 6GB']),
    group('NVIDIA RTX 30', ['NVIDIA RTX 3080 Ti 16GB','NVIDIA RTX 3080 16GB','NVIDIA RTX 3080 8GB','NVIDIA RTX 3070 Ti 8GB','NVIDIA RTX 3070 8GB','NVIDIA RTX 3060 6GB','NVIDIA RTX 3050 Ti 4GB','NVIDIA RTX 3050 6GB','NVIDIA RTX 3050 4GB']),
    group('NVIDIA RTX 20 · GTX · MX', ['NVIDIA RTX 2080 8GB','NVIDIA RTX 2070 8GB','NVIDIA RTX 2060 6GB','NVIDIA RTX 2050 4GB','NVIDIA GTX 1660 Ti 6GB','NVIDIA GTX 1650 4GB','NVIDIA MX550 2GB','NVIDIA MX450 2GB']),
    group('Intel', ['Intel Arc B390','Intel Arc B370','Intel Arc 140V','Intel Arc 130V','Intel Arc Graphics','Intel Iris Xe','Intel UHD Graphics']),
    group('AMD Radeon', ['AMD Radeon 8060S','AMD Radeon 890M','AMD Radeon 880M','AMD Radeon 860M','AMD Radeon 840M','AMD Radeon 780M','AMD Radeon 760M','AMD Radeon 680M','AMD Radeon 660M','AMD Radeon RX 7600S 8GB','AMD Radeon Graphics']),
    group('Apple · Qualcomm', ['Apple GPU (Integrated)','Qualcomm Adreno'])
  ];
  const ram = ['4GB','8GB','12GB','16GB','18GB','24GB','32GB','36GB','48GB','64GB','96GB','128GB'];
  const ramTyped = [
    group('DDR5', ['8GB DDR5','16GB DDR5','32GB DDR5','64GB DDR5']),
    group('LPDDR5 / LPDDR5X', ['8GB LPDDR5','16GB LPDDR5X','32GB LPDDR5X','64GB LPDDR5X']),
    group('DDR4', ['4GB DDR4','8GB DDR4','16GB DDR4','32GB DDR4','64GB DDR4']),
    group('Apple Unified Memory', ['8GB Unified','16GB Unified','18GB Unified','24GB Unified','32GB Unified','36GB Unified','48GB Unified','64GB Unified','128GB Unified'])
  ];
  const storage = ['64GB','128GB','256GB','512GB','1TB','2TB','4TB','8TB'];
  const storageTyped = [
    group('SSD', ['128GB SSD','256GB SSD','512GB SSD','1TB SSD','2TB SSD','4TB SSD']),
    group('HDD · SSD + HDD', ['500GB HDD','1TB HDD','2TB HDD','256GB SSD + 1TB HDD','512GB SSD + 1TB HDD'])
  ];
  const laptopScreen = ['11.6"','13"','13.3"','13.4"','13.6"','14"','14.2"','14.5"','15"','15.3"','15.6"','16"','16.2"','17.3"','18"'];
  const resolution = ['HD 1366×768','FHD 1920×1080','FHD+ 1920×1200','2K 2560×1440','2.5K 2560×1600','2.8K 2880×1800','3K','4K 3840×2160','Retina'];
  const batteryWh = ['38Wh','41Wh','45Wh','50Wh','53Wh','56Wh','60Wh','65Wh','70Wh','75Wh','80Wh','86Wh','90Wh','99.9Wh'];
  const batteryHealth = ['100%','95%+','90%+','85%+','80%+','70%+'];
  const weight = ['1.0kg','1.2kg','1.4kg','1.6kg','1.8kg','2.0kg','2.3kg','2.5kg','3.0kg'];
  const os = ['Windows 11 Home','Windows 11 Pro','Windows 10','macOS','ChromeOS','Linux / Ubuntu','No OS'];
  const colors = ['ខ្មៅ','ស','ប្រផេះ','ប្រាក់','មាស','ខៀវ','ក្រហម','បៃតង','ផ្កាឈូក'];
  const rooms = ['1','2','3','4','5+'];
  const socket = ['LGA1851','LGA1700','LGA1200','AM5','AM4'];
  return {
    'CPU': cpu, 'CPU Model': cpu, 'CPU Series & Model': cpu,
    'RAM': ram, 'Capacity (4 / 8 / 16 / 32 / 64GB)': ram,
    'RAM Type & Capacity': ramTyped,
    'Storage': storage, 'ទំហំ / Capacity': storage,
    'Storage Type & Capacity': storageTyped,
    'GPU': gpu, 'GPU Model & VRAM': gpu,
    'ទំហំអេក្រង់': laptopScreen, 'Screen Size': laptopScreen,
    'Screen Size (inch)': ['21.5"','23.8"','24"','27"','32"','34"','49"'],
    'Resolution': resolution, 'Resolution (FHD / QHD / 4K)': ['FHD 1080p','QHD 1440p','4K UHD','WQHD Ultrawide'],
    'Refresh Rate (Hz)': ['60Hz','75Hz','100Hz','120Hz','144Hz','165Hz','180Hz','240Hz','360Hz'],
    'Operating System': os,
    'ពណ៌': colors, 'Color': colors,
    'Battery (Wh)': batteryWh, 'Battery Health': batteryHealth,
    'ទម្ងន់': weight, 'Weight': weight,
    'ប្រភេទ Connection': ['Wireless','Bluetooth','2.4GHz','USB','USB-C'],
    // Several models: separate them with a comma. The category filter lists each one.
    'ត្រូវនឹងម៉ូដែល / ទំហំ': ['Laptop 13"','Laptop 14"','Laptop 15.6"','Laptop 16"','iPhone 17','iPhone 16','iPhone 15','iPhone 14','iPhone 13','iPad 10','Windows','macOS','Android','iOS'],
    'Warranty': ['គ្មានធានា','៣ ខែ','៦ ខែ','១ ឆ្នាំ','២ ឆ្នាំ'],
    'ស្ថានភាពធានា': ['នៅធានា','អស់ធានា','ធានា ៦ ខែ','ធានា ១ ឆ្នាំ'],
    'ឆ្នាំផលិត': Array.from({ length: 20 }, (_, i) => String(year - i)),
    'ចំណុះម៉ាស៊ីន (cc)': ['110cc','125cc','150cc','1500cc','2000cc','2500cc','3000cc'],
    'ប្រអប់លេខ': ['អូតូ','លេខដៃ'],
    'ប្រភេទប្រេង': ['សាំង','ម៉ាស៊ូត','Hybrid','អគ្គិសនី'],
    'ឯកសារពន្ធ': ['ពន្ធគ្រប់','មានផ្លាកលេខ','មិនទាន់មានពន្ធ'],
    'ប្រភេទប្លង់': ['ប្លង់រឹង','ប្លង់ទន់'],
    'បន្ទប់គេង': rooms, 'បន្ទប់ទឹក': rooms,
    'ទំហំ / Size': ['XS','S','M','L','XL','XXL'],
    'សម្រាប់ភេទ / Gender': ['បុរស','នារី','Unisex','កុមារ'],
    'សម្ភារៈ': ['ឈើ','ដែក','ប្លាស្ទិក','កញ្ចក់','ក្រណាត់','ស្បែក','កប្បាស'],
    'សម្ភារៈផលិត': ['Nylon','Polyester','Neoprene','ក្រណាត់','ស្បែក','ប្លាស្ទិក'],
    'ស្ថានភាព': ['ថ្មី','ប្រើរួចស្អាត'], 'Condition': ['ថ្មី','ប្រើរួចស្អាត'],
    'Capacity (GB / TB)': ['500GB','1TB','2TB','4TB'],
    'Interface (NVMe PCIe 3.0 / 4.0 / 5.0)': ['NVMe PCIe 3.0','NVMe PCIe 4.0','NVMe PCIe 5.0'],
    'Speed (MHz)': ['2666MHz','3200MHz','4800MHz','5600MHz','6000MHz','6400MHz'],
    'Wattage (W)': ['450W','550W','650W','750W','850W','1000W'], 'Power Supply Wattage': ['450W','550W','650W','750W','850W','1000W'],
    '80 PLUS Rating': ['80 PLUS','Bronze','Silver','Gold','Platinum'],
    'CPU Socket': socket, 'Socket': socket,
    'Chipset': ['H610','B760','Z790','B860','Z890','A620','B650','X670','B850','X870','B550'],
    'Generation': ['10th Gen','11th Gen','12th Gen','13th Gen','14th Gen','Core Ultra Series 1','Core Ultra Series 2','Core Ultra Series 3']
  };
})();
// Brands come from the category list; labels ending in "(A / B / C)" offer A, B and C.
function specPresetValues(label, category, subcategory = '') {
  // A laptop bag only fits laptops.
  if (label === 'ត្រូវនឹងម៉ូដែល / ទំហំ' && subcategory === 'កាបូប Laptop') return SPEC_PRESETS[label].filter(value => value.startsWith('Laptop'));
  if (label === 'ម៉ាក / Brand' || label === 'Brand') return KNOWN_BRANDS[category] || [];
  if (SPEC_PRESETS[label]) return SPEC_PRESETS[label];
  const inner = String(label).match(/\(([^()]+)\)\s*$/)?.[1];
  const parts = inner ? inner.split(' / ').map(part => part.trim()).filter(Boolean) : [];
  if (parts.length < 2) return [];
  const unit = parts[parts.length - 1].match(/^[\d.]+\s*([A-Za-z"].*)$/)?.[1] || '';
  return parts.map(part => /^[\d.]+$/.test(part) && unit ? part + (/^[A-Za-z]{1,3}$/.test(unit) ? '' : ' ') + unit : part);
}
// Generation picks start the model code for the seller to finish:
// "Intel Core i5 13th Gen" → "Intel Core i5-13" (+ "34U" typed = i5-1334U); "AMD Ryzen 5 5000 Series" → "AMD Ryzen 5 5" (+ "600H").
function specCodePrefix(value) {
  const intel = String(value).match(/^Intel Core (i[3579]) (\d{1,2})th Gen$/);
  if (intel) return 'Intel Core ' + intel[1] + '-' + intel[2];
  const ryzen = String(value).match(/^AMD Ryzen ([3579]) (\d)000 Series$/);
  return ryzen ? 'AMD Ryzen ' + ryzen[1] + ' ' + ryzen[2] : '';
}
function specOptionsHtml(values) {
  if (!values.length) return '';
  // Inside a family the repeated family name is dropped ("Intel Core i9 14th Gen" → "14th Gen"); search shows the full name.
  const option = (value, family = '') => {
    const short = family && value.startsWith(family + ' ') ? value.slice(family.length + 1) : '';
    const prefix = specCodePrefix(value);
    return '<button type="button" class="spec-option" role="option" tabindex="-1" aria-selected="false" data-spec-option="' + esc(value) + '"' + (prefix ? ' data-spec-prefix="' + esc(prefix) + '"' : '') + '><span class="spec-option-full">' + esc(value) + '</span>' + (short ? '<span class="spec-option-short">' + esc(short) + '</span>' : '') + ic('check', 15) + '</button>';
  };
  const groups = values.filter(entry => entry && typeof entry === 'object');
  if (!groups.length) return '<div class="spec-menu" role="listbox" hidden>' + values.map(value => option(value)).join('') + '</div>';
  // Long lists are two steps: pick the family (e.g. "Intel Core i9"), then its item (e.g. "14th Gen").
  // Typing skips the steps and searches every item.
  return '<div class="spec-menu is-grouped" role="listbox" hidden>' +
    '<div class="spec-family-list">' + groups.map((entry, index) =>
      '<button type="button" class="spec-family" role="option" tabindex="-1" data-spec-family="' + index + '"><span>' + esc(entry.group) + '</span><small>' + entry.items.length + '</small>' + ic('chevronRight', 15) + '</button>'
    ).join('') + '</div>' +
    groups.map((entry, index) =>
      '<div class="spec-option-group" role="group" aria-label="' + esc(entry.group) + '" data-spec-group="' + index + '" hidden>' +
        '<button type="button" class="spec-option-back" tabindex="-1" data-spec-back aria-label="ត្រឡប់ក្រោយ">' + ic('chevronLeft', 15) + '<span>' + esc(entry.group) + '</span></button>' +
        '<div class="spec-option-heading" aria-hidden="true">' + esc(entry.group) + '</div>' + entry.items.map(value => option(value, entry.group)).join('') +
      '</div>'
    ).join('') + '</div>';
}
// Every typed word must start a word of the option (so "i7 12" finds "Intel Core i7 12th Gen"); dashes count as spaces.
function specSearchText(value) { return String(value || '').toLowerCase().replace(/[-_/·]+/g, ' ').replace(/\s+/g, ' ').trim(); }
// Product spec dropdowns: tap the arrow (or the field) to pick, or type to filter; any typed value is kept.
function closeSpecMenus(except = null) {
  document.querySelectorAll('#productSpecificationFields .spec-field.is-open').forEach(field => { if (field !== except) closeSpecMenu(field); });
}
function closeSpecMenu(field) {
  if (!field?.classList.contains('is-open')) return;
  field.classList.remove('is-open');
  field.querySelector('.spec-menu')?.setAttribute('hidden', '');
  field.querySelector('[data-listing-spec]')?.setAttribute('aria-expanded', 'false');
}
function specMenuItems(menu) {
  return [...menu.querySelectorAll('.spec-family, .spec-option-back, [data-spec-option]')].filter(item => !item.hidden && !item.closest('[hidden]') && item.offsetParent !== null);
}
// Grouped menus: show the family list, or one family's items with a back row.
function showSpecFamilies(menu) {
  menu.classList.remove('is-search', 'is-drill');
  menu.querySelector('.spec-family-list')?.removeAttribute('hidden');
  menu.querySelectorAll('.spec-option-group').forEach(group => { group.hidden = true; });
  menu.querySelectorAll('.spec-family').forEach(family => family.classList.remove('is-highlighted'));
  menu.scrollTop = 0;
}
function showSpecGroup(menu, index) {
  menu.classList.remove('is-search');
  menu.classList.add('is-drill');
  menu.querySelector('.spec-family-list')?.setAttribute('hidden', '');
  menu.querySelectorAll('.spec-option-group').forEach(group => { group.hidden = group.dataset.specGroup !== String(index); });
  menu.querySelectorAll('[data-spec-option]').forEach(option => { option.hidden = false; option.classList.remove('is-highlighted'); });
  menu.scrollTop = 0;
  menu.querySelector('.spec-option-group:not([hidden]) .spec-option.is-selected')?.scrollIntoView({ block: 'nearest' });
}
function openSpecMenu(field, { filter = false } = {}) {
  const menu = field?.querySelector('.spec-menu');
  const input = field?.querySelector('[data-listing-spec]');
  if (!menu || !input) return;
  closeSpecMenus(field);
  const words = filter ? specSearchText(input.value).split(' ').filter(Boolean) : [];
  const current = input.value.trim().toLowerCase();
  const grouped = menu.classList.contains('is-grouped');
  let shown = 0;
  menu.querySelectorAll('[data-spec-option]').forEach(option => {
    const value = option.dataset.specOption.toLowerCase();
    const haystack = specSearchText(option.dataset.specOption + ' ' + option.textContent + ' ' + (option.closest('.spec-option-group')?.getAttribute('aria-label') || ''));
    const hayWords = haystack.split(' ');
    const match = !words.length || words.every(word => hayWords.some(hay => hay.startsWith(word)));
    option.hidden = !match;
    option.classList.remove('is-highlighted');
    const prefix = (option.dataset.specPrefix || '').toLowerCase();
    const selected = Boolean(current) && (value === current || (prefix && current.startsWith(prefix) && /^[0-9]/.test(current.slice(prefix.length))));
    option.classList.toggle('is-selected', selected);
    option.setAttribute('aria-selected', String(selected));
    if (match) shown += 1;
  });
  if (grouped) {
    menu.querySelectorAll('.spec-family').forEach(family => {
      family.classList.toggle('is-selected', Boolean(menu.querySelector('.spec-option-group[data-spec-group="' + family.dataset.specFamily + '"] .spec-option.is-selected')));
    });
    if (words.length) {
      menu.classList.add('is-search');
      menu.classList.remove('is-drill');
      menu.querySelector('.spec-family-list')?.setAttribute('hidden', '');
      menu.querySelectorAll('.spec-option-group').forEach(group => { group.hidden = !group.querySelector('[data-spec-option]:not([hidden])'); });
    } else {
      // Re-opening with a chosen value goes straight to its family; otherwise start at the family list.
      const selectedGroup = menu.querySelector('.spec-option.is-selected')?.closest('.spec-option-group')?.dataset.specGroup;
      if (selectedGroup != null) showSpecGroup(menu, selectedGroup); else showSpecFamilies(menu);
      shown = 1;
    }
  }
  if (!shown) { closeSpecMenus(); return; }
  field.classList.add('is-open');
  menu.removeAttribute('hidden');
  input.setAttribute('aria-expanded', 'true');
  if (!grouped) menu.querySelector('.spec-option.is-selected:not([hidden])')?.scrollIntoView({ block: 'nearest' });
  // Bring the whole list on screen when it opens below the fold (mostly on phones).
  if (!filter) requestAnimationFrame(() => menu.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
}
function chooseSpecOption(option) {
  const field = option.closest('.spec-field');
  const input = field?.querySelector('[data-listing-spec]');
  if (!input) return;
  const prefix = option.dataset.specPrefix || '';
  input.value = prefix || option.dataset.specOption;
  input.dataset.specFallback = prefix ? option.dataset.specOption : '';
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  closeSpecMenus();
  field.classList.toggle('is-awaiting-code', Boolean(prefix));
  if (prefix) {
    input.focus({ preventScroll: true });
    const end = input.value.length;
    try { input.setSelectionRange(end, end); } catch (_) {}
  }
}
// Leaving a generation without a code keeps the generation ("Intel Core i5-13" → "Intel Core i5 13th Gen").
function settleSpecCode(field) {
  const input = field?.querySelector('[data-listing-spec]');
  if (!input) return;
  field.classList.remove('is-awaiting-code');
  const fallback = input.dataset.specFallback;
  if (!fallback) return;
  input.dataset.specFallback = '';
  const prefix = specCodePrefix(fallback);
  if (input.value.trim().replace(/[-\s]+$/, '') === prefix.replace(/[-\s]+$/, '')) {
    input.value = fallback;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
}
function bindSpecMenus(container) {
  if (!container || container.dataset.specMenusBound) return;
  container.dataset.specMenusBound = 'true';
  // mousedown keeps focus in the input, so the menu does not close before the click lands.
  container.addEventListener('mousedown', event => { if (event.target.closest('.spec-menu, [data-spec-toggle]')) event.preventDefault(); });
  container.addEventListener('click', event => {
    const option = event.target.closest('[data-spec-option]');
    if (option) { chooseSpecOption(option); return; }
    const family = event.target.closest('[data-spec-family]');
    if (family) { showSpecGroup(family.closest('.spec-menu'), family.dataset.specFamily); return; }
    const back = event.target.closest('[data-spec-back]');
    if (back) { showSpecFamilies(back.closest('.spec-menu')); return; }
    const toggle = event.target.closest('[data-spec-toggle]');
    if (toggle) {
      event.preventDefault();
      const field = toggle.closest('.spec-field');
      if (field.classList.contains('is-open')) closeSpecMenus();
      else { openSpecMenu(field); field.querySelector('[data-listing-spec]')?.focus({ preventScroll: true }); }
      return;
    }
    const input = event.target.closest('[data-listing-spec]');
    if (input && !input.closest('.spec-field').classList.contains('is-open')) openSpecMenu(input.closest('.spec-field'));
  });
  container.addEventListener('input', event => {
    if (!event.isTrusted || !event.target.matches?.('[data-listing-spec]')) return;
    openSpecMenu(event.target.closest('.spec-field'), { filter: true });
  });
  container.addEventListener('keydown', event => {
    const input = event.target.closest?.('[data-listing-spec]');
    const field = input?.closest('.spec-field');
    const menu = field?.querySelector('.spec-menu');
    if (!menu) return;
    if (event.key === 'Escape' && field.classList.contains('is-open')) { event.preventDefault(); event.stopPropagation(); closeSpecMenus(); return; }
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(event.key)) return;
    if (!field.classList.contains('is-open')) { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); openSpecMenu(field); } return; }
    const items = specMenuItems(menu);
    const index = items.findIndex(item => item.classList.contains('is-highlighted'));
    const current = items[index];
    if (event.key === 'ArrowLeft' && menu.classList.contains('is-drill') && input.selectionStart === 0) { event.preventDefault(); showSpecFamilies(menu); return; }
    if (event.key === 'ArrowRight' && current?.matches('.spec-family')) { event.preventDefault(); showSpecGroup(menu, current.dataset.specFamily); return; }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') return;
    if (event.key === 'Enter') {
      if (!current) { closeSpecMenus(); return; }
      event.preventDefault();
      if (current.matches('[data-spec-option]')) chooseSpecOption(current);
      else if (current.matches('.spec-family')) showSpecGroup(menu, current.dataset.specFamily);
      else if (current.matches('[data-spec-back]')) showSpecFamilies(menu);
      return;
    }
    event.preventDefault();
    const next = event.key === 'ArrowDown' ? Math.min(items.length - 1, index + 1) : Math.max(0, index - 1);
    items.forEach((item, i) => item.classList.toggle('is-highlighted', i === next));
    items[next]?.scrollIntoView({ block: 'nearest' });
  });
  container.addEventListener('focusout', event => {
    const field = event.target.closest?.('.spec-field');
    if (field && !field.contains(event.relatedTarget)) setTimeout(() => { if (!field.contains(document.activeElement)) { closeSpecMenu(field); settleSpecCode(field); } }, 0);
  });
  document.addEventListener('pointerdown', event => { if (!event.target.closest?.('#productSpecificationFields .spec-field')) closeSpecMenus(); });
}
/* Post form (Note.md 13.27): short field names, and the Admin's own choices and fields.
   postOptions = { lists: { brand: [...] }, fields: { keyboards: ['brand', …] }, labels: { x_…: 'ប្រវែងខ្សែ' } }; what is missing is built in. */
const POST_FIELD_NAMES = { brand: 'ម៉ាក', model: 'ម៉ូដែល', connectivity: 'ការភ្ជាប់', color: 'ពណ៌', compatibility: 'ប្រើជាមួយ', warranty: 'ការធានា', material: 'សម្ភារៈ' };
const POST_LIST_SOURCE = { connectivity: 'ប្រភេទ Connection', color: 'ពណ៌', compatibility: 'ត្រូវនឹងម៉ូដែល / ទំហំ', warranty: 'Warranty', material: 'សម្ភារៈផលិត' };
const BUILT_IN_BRANDS = [...KNOWN_BRANDS.computer_accessories];
let postOptions = { lists: {}, fields: {}, labels: {} };
function setPostOptions(value) {
  postOptions = { lists: value?.lists || {}, fields: value?.fields || {}, labels: value?.labels || {} };
  // Brands the Admin added are recognised in product names and offered in the category filter too.
  KNOWN_BRANDS.computer_accessories = [...new Set([...BUILT_IN_BRANDS, ...(postOptions.lists.brand || [])])];
}
const postFieldName = key => postOptions.labels[key] || POST_FIELD_NAMES[key] || key;
const postFieldSlug = () => isSkinForm() ? 'computer-skins-wraps' : getMarketplaceSubcategories('computer_accessories').find(item => item.value === $('productSubcategory').value)?.slug || 'other-accessories';
function postFields(slug = postFieldSlug()) {
  if (postOptions.fields[slug]) return postOptions.fields[slug];
  if (slug === 'computer-skins-wraps') return ['color'];
  const labels = SUBCATEGORY_SPEC_FIELDS[getMarketplaceSubcategories('computer_accessories').find(item => item.slug === slug)?.value] || PRODUCT_SPEC_FIELDS.computer_accessories;
  return labels.map(label => PRODUCT_SPEC_KEYS[label]);
}
function postList(key, slug = '') {
  if (postOptions.lists[key]) return postOptions.lists[key];
  if (key === 'brand') return BUILT_IN_BRANDS;
  const list = SPEC_PRESETS[POST_LIST_SOURCE[key]] || [];
  return key === 'compatibility' && slug === 'laptop-bags' ? list.filter(value => value.startsWith('Laptop')) : list;  // a laptop bag only fits laptops
}
// A brand's logo is stored beside the category pictures under «sub:» + this key; a Khmer name gets a short code.
const brandImageSlug = name => {
  const word = String(name || '').trim().toLowerCase();
  const key = /^[a-z0-9]+([ -][a-z0-9]+)*$/.test(word) ? word.replace(/ /g, '-') : 'x' + [...word].reduce((sum, char) => (sum * 31 + char.codePointAt(0)) >>> 0, 7).toString(36);
  return 'brand-' + key.slice(0, 50);
};
const postWord = value => String(value || '').replace(/[,;|\n]+/g, ' ').replace(/\s+/g, ' ').trim();
let postFieldsEditing = false, postListEditing = '';
// Saves every change at once; what is on screen goes back when the server refuses.
let postOptionsSaving = Promise.resolve();
function changePostOptions(change, message) {
  const before = postOptions, next = structuredClone(postOptions);
  change(next);
  setPostOptions(next);
  postOptionsSaving = postOptionsSaving.then(async () => {
    try { await api('/api/admin/post-options', { method: 'PUT', body: JSON.stringify(postOptions), silent: true }); toast(message); }
    catch (error) { setPostOptions(before); renderProductSpecFields($('productCategory').value); toast(error.message || 'មិនអាចរក្សាទុកជម្រើសបានទេ។', 'error'); }
  });
}
function postMenuHtml(key, slug) {
  const list = postList(key, slug), edit = (icon, label, attr) => `<button type="button" class="pf-link" ${attr}>${ic(icon, 15)}<span>${esc(marketplaceUiText(label))}</span></button>`;
  if (postListEditing === key) return `<div class="pf-menu" data-post-menu><div class="pf-list"><div class="pf-er"><input class="field" data-post-new maxlength="60" placeholder="${esc(marketplaceUiText('ជម្រើសថ្មី'))}" aria-label="${esc(marketplaceUiText('ជម្រើសថ្មី'))}" autocomplete="off">${edit('plus', 'បន្ថែម', 'data-post-add')}</div>${postList(key).map((value, index) => `<div class="pf-er"><input class="field" data-post-rename="${index}" maxlength="60" value="${esc(value)}" aria-label="${esc(value)}" autocomplete="off"><button type="button" class="pf-x" data-post-delete="${index}" aria-label="${esc(marketplaceUiText('លុប'))} ${esc(value)}" title="${esc(marketplaceUiText('លុប'))}">${ic('x', 14)}</button></div>`).join('')}</div><div class="pf-mfoot">${edit('check', 'រួចរាល់', 'data-post-done')}</div></div>`;
  return specOptionsHtml(list.length ? list : ['']).replace('<div class="spec-menu" role="listbox" hidden>', `<div class="spec-menu" role="listbox" hidden><button type="button" class="pf-keep" data-post-keep hidden>${ic('plus', 16)}<span></span></button>`).replace(/<\/div>$/, `<div class="pf-mfoot">${edit('edit', 'កែជម្រើស', 'data-post-edit')}</div></div>`);
}
function renderPostFields() {
  const root = $('productSpecificationFields'), slug = postFieldSlug(), link = (icon, label, attr) => `<button type="button" class="pf-link" ${attr}>${ic(icon, 15)}<span>${esc(marketplaceUiText(label))}</span></button>`;
  const filled = new Map([...root.querySelectorAll('[data-listing-spec]')].filter(input => input.value).map(input => [input.dataset.listingSpec, input.value]));
  root.innerHTML = `<div class="pf-sub"><h3>${esc(marketplaceUiText('លក្ខណៈ'))}</h3>${postFieldsEditing ? link('check', 'រួចរាល់', 'data-post-fields-done') : link('edit', 'កែប្រអប់', 'data-post-fields-edit')}</div>` + postFields(slug).map(key => {
    const name = esc(marketplaceUiText(postFieldName(key))), own = postOptions.labels[key] ? ' data-user-content' : '', options = key !== 'model' || postList(key).length > 0;
    return `<div class="spec-field pf-f${options ? ' has-options' : ''}${postListEditing === key ? ' is-open' : ''}" data-post-field="${esc(key)}"><label><span class="label"${own}>${name}</span><span class="spec-input-wrap"><input class="field" data-listing-spec="${esc(key)}" value="${esc(filled.get(key) || '')}" autocomplete="off"${options ? ' role="combobox" aria-autocomplete="list" aria-expanded="false"' : ''}>${options ? `<button type="button" class="spec-toggle" data-spec-toggle tabindex="-1" aria-label="${esc(marketplaceUiText('បង្ហាញជម្រើស'))}">${ic('chevronDown', 16)}</button>` : ''}</span></label>${postFieldsEditing ? `<button type="button" class="pf-x" data-post-field-x aria-label="${esc(marketplaceUiText('ដកប្រអប់'))} ${name}" title="${esc(marketplaceUiText('ដកប្រអប់'))}">${ic('x', 14)}</button>` : ''}${options ? postMenuHtml(key, slug) : ''}</div>`;
  }).join('') + (postFieldsEditing ? `<div class="pf-f pf-wide pf-er"><input class="field" data-post-field-new maxlength="40" placeholder="${esc(marketplaceUiText('ប្រអប់ថ្មី ឧ. ប្រវែងខ្សែ'))}" aria-label="${esc(marketplaceUiText('ប្រអប់ថ្មី ឧ. ប្រវែងខ្សែ'))}" autocomplete="off">${link('plus', 'បន្ថែម', 'data-post-field-add')}</div>` : '');
  // A value of a field that is no longer shown stays with the product.
  const shown = new Set(postFields(slug));
  filled.forEach((value, key) => { if (!shown.has(key)) root.insertAdjacentHTML('beforeend', `<input type="hidden" data-listing-spec="${esc(key)}" value="${esc(value)}">`); });
  bindSpecMenus(root);
  bindPostFields(root);
}
function syncPostKeep(field) {
  const keep = field?.querySelector('[data-post-keep]'), menu = field?.querySelector('.spec-menu');
  if (!keep) return;
  const word = postWord(field.querySelector('[data-listing-spec]').value), known = postList(field.dataset.postField).some(value => value.toLowerCase() === word.toLowerCase());
  keep.hidden = !word || known || field.dataset.postField === 'compatibility' && /[,;|]/.test(field.querySelector('[data-listing-spec]').value);
  keep.querySelector('span').textContent = marketplaceUiText('ទុក «{name}» ក្នុងបញ្ជី').replace('{name}', word);
  // Nothing in the list matches: keep the menu open, to offer adding the word.
  if (!keep.hidden && menu.hidden) { field.classList.add('is-open'); menu.hidden = false; }
}
function bindPostFields(root) {
  if (root.dataset.postBound) return;
  root.dataset.postBound = 'true';
  const keyOf = target => target.closest('[data-post-field]')?.dataset.postField;
  const same = (a, b) => a.toLowerCase() === b.toLowerCase();
  const focus = (key, selector) => root.querySelector(`[data-post-field="${CSS.escape(key)}"] ${selector}`)?.focus({ preventScroll: true });
  const addWord = (key, value) => {
    const word = postWord(value).slice(0, 60);
    if (!word) return false;
    if (postList(key).some(other => same(other, word))) { toast(marketplaceUiText('មាន «{name}» រួចហើយ').replace('{name}', word), 'warning'); return false; }
    changePostOptions(next => { next.lists[key] = [...postList(key), word]; }, marketplaceUiText('បានទុក «{name}»').replace('{name}', word));
    return true;
  };
  const addField = () => {
    const input = root.querySelector('[data-post-field-new]'), name = postWord(input.value).slice(0, 40), slug = postFieldSlug(), now = postFields(slug);
    if (!name) { input.focus(); return; }
    // A field with this name in another category is the same field, with the same choices.
    const keys = [...Object.keys(POST_FIELD_NAMES), ...Object.keys(postOptions.labels)], key = keys.find(item => same(postFieldName(item), name)) || 'x_' + Date.now().toString(36);
    if (now.includes(key)) { toast(marketplaceUiText('មាន «{name}» រួចហើយ').replace('{name}', name), 'warning'); return; }
    changePostOptions(next => { if (key.startsWith('x_')) next.labels[key] ??= name; next.fields[slug] = [...now, key]; }, marketplaceUiText('បានបន្ថែមប្រអប់ «{name}»').replace('{name}', name));
    renderPostFields(); root.querySelector('[data-post-field-new]').focus({ preventScroll: true });
  };
  root.addEventListener('click', event => {
    const t = event.target, key = keyOf(t);
    if (t.closest('[data-post-fields-edit]')) { postFieldsEditing = true; postListEditing = ''; renderPostFields(); return; }
    if (t.closest('[data-post-fields-done]')) { postFieldsEditing = false; renderPostFields(); return; }
    if (t.closest('[data-post-field-add]')) { addField(); return; }
    if (t.closest('[data-post-field-x]')) { const slug = postFieldSlug(), now = postFields(slug); changePostOptions(next => { next.fields[slug] = now.filter(item => item !== key); }, marketplaceUiText('បានដកប្រអប់ «{name}»').replace('{name}', marketplaceUiText(postFieldName(key)))); renderPostFields(); return; }
    if (t.closest('[data-post-keep]')) { if (addWord(key, root.querySelector(`[data-listing-spec="${CSS.escape(key)}"]`).value)) { closeSpecMenus(); renderPostFields(); } return; }
    if (t.closest('[data-post-edit]')) { postListEditing = key; renderPostFields(); root.querySelector('.pf-menu')?.scrollIntoView({ block: 'nearest' }); return; }
    if (t.closest('[data-post-done]')) { postListEditing = ''; renderPostFields(); return; }
    if (t.closest('[data-post-add]')) { if (addWord(key, root.querySelector('[data-post-new]').value)) renderPostFields(); focus(key, '[data-post-new]'); return; }
    const drop = t.closest('[data-post-delete]');
    if (drop) { const list = postList(key), word = list[Number(drop.dataset.postDelete)]; changePostOptions(next => { next.lists[key] = list.filter(value => value !== word); }, marketplaceUiText('បានលុប «{name}»').replace('{name}', word)); renderPostFields(); }
  });
  root.addEventListener('change', event => {
    const input = event.target.closest('[data-post-rename]');
    if (!input) return;
    event.stopPropagation();
    const key = keyOf(input), list = postList(key), index = Number(input.dataset.postRename), old = list[index], word = postWord(input.value).slice(0, 60);
    if (!word || word === old || list.some((value, at) => at !== index && same(value, word))) { input.value = old; return; }
    input.value = word;
    changePostOptions(next => { next.lists[key] = list.map((value, at) => at === index ? word : value); }, marketplaceUiText('បានកែជា «{name}»').replace('{name}', word));
  });
  root.addEventListener('keydown', event => {
    if (event.target.matches('[data-post-new], [data-post-rename]') && event.key === 'Escape') { event.stopPropagation(); postListEditing = ''; renderPostFields(); return; }
    if (event.key !== 'Enter') return;
    if (event.target.matches('[data-post-new]')) { event.preventDefault(); root.querySelector('[data-post-add]').click(); }
    else if (event.target.matches('[data-post-field-new]')) { event.preventDefault(); addField(); }
    else if (event.target.matches('[data-post-rename]')) { event.preventDefault(); event.target.blur(); }
  });
  root.addEventListener('input', event => { if (event.target.matches('[data-listing-spec]')) syncPostKeep(event.target.closest('[data-post-field]')); });
  document.addEventListener('pointerdown', event => { if (postListEditing && !event.target.closest?.('[data-post-field="' + CSS.escape(postListEditing) + '"]')) { document.activeElement?.blur?.(); postListEditing = ''; renderPostFields(); } });
}
function renderProductSpecFields(category) {
  if (category === 'computer_accessories') { renderPostFields(); return; }
  const detail = typeRoot($('productDetailType')?.value);
  const subcategory = $('productSubcategory')?.value || '';
  const fields = PRODUCT_DETAIL_SPEC_FIELDS[detail] || PRODUCT_SPEC_FIELDS[category] || [];
  const stableKeys = PRODUCT_SPEC_KEYS;
  // Changing the sub-category or type keeps what is already filled in (named fields that are still shown).
  const filled = new Map([...$('productSpecificationFields').querySelectorAll('[data-listing-spec]')]
    .filter(input => input.value && !input.dataset.listingSpec.startsWith('spec_')).map(input => [input.dataset.listingSpec, input.value]));
  $('productSpecificationFields').innerHTML = fields.length
    ? '<div class="pf-sub"><h3>លក្ខណៈ</h3></div>' + fields.map((label,index) => {
        const options = specPresetValues(label, category, subcategory);
        const combo = options.length ? ' role="combobox" aria-autocomplete="list" aria-expanded="false"' : '';
        return '<div class="spec-field pf-f' + (options.length ? ' has-options' : '') + '"><label><span class="label">' + esc(label) + '</span><span class="spec-input-wrap"><input class="field" data-listing-spec="' + esc(stableKeys[label] || 'spec_' + index) + '" placeholder="' + esc(label) + '" autocomplete="off"' + combo + '>' +
          (options.length ? '<button type="button" class="spec-toggle" data-spec-toggle tabindex="-1" aria-label="បង្ហាញជម្រើស" title="បង្ហាញជម្រើស">' + ic('chevronDown', 16) + '</button>' : '') +
          '</span></label>' + specOptionsHtml(options) + (options.some(entry => entry && typeof entry === 'object' && entry.items.some(specCodePrefix)) ? '<small class="spec-code-hint">វាយលេខកូដបន្ត ឧ. 34U ឬ 500H (មិនដឹងកូដ ទុកដូច្នេះក៏បាន)</small>' : '') + '</div>';
      }).join('')
    : '';
  $('productSpecificationFields').querySelectorAll('[data-listing-spec]').forEach(input => { if (filled.has(input.dataset.listingSpec)) input.value = filled.get(input.dataset.listingSpec); });
  bindSpecMenus($('productSpecificationFields'));
}

const LISTING_TAXONOMY = {
  marketplace: MARKETPLACE_TAXONOMY,
  jobs: {
    it: { subs: ['Software & Development','IT Support & Networking','Design & Multimedia','Data & AI','Cybersecurity'], details: ['Frontend Developer','Backend Developer','Full Stack Developer','Mobile App Developer','UI/UX Designer','Graphic Designer','IT Support','Network Engineer','System Administrator','Data Analyst','AI Engineer','QA Tester','Cybersecurity Specialist'] },
    office: { subs: ['រដ្ឋបាល','គណនេយ្យ និងហិរញ្ញវត្ថុ','ធនធានមនុស្ស','សេវាអតិថិជន'], details: ['Admin Officer','Receptionist','Accountant','Cashier','HR Officer','Data Entry','Customer Service'] },
    sales: { subs: ['លក់រាយ','លក់ដុំ','ទីផ្សារឌីជីថល','អភិវឌ្ឍន៍អាជីវកម្ម'], details: ['Sales Representative','Sales Manager','Marketing Officer','Digital Marketing','Telemarketing','Business Development'] },
    transport: { subs: ['ដឹកជញ្ជូន','បើកបរ','ឃ្លាំង និងភស្តុភារ'], details: ['Delivery Rider','Driver','Truck Driver','Logistics Officer','Warehouse Staff'] },
    hospitality: { subs: ['ភោជនីយដ្ឋាន','សណ្ឋាគារ','ទេសចរណ៍'], details: ['Waiter / Waitress','Chef','Cook','Barista','Hotel Receptionist','Housekeeping','Tour Guide'] },
    construction: { subs: ['សំណង់','វិស្វកម្ម','ស្ថាបត្យកម្ម'], details: ['Civil Engineer','Site Supervisor','Architect','Electrician','Plumber','Construction Worker'] },
    education: { subs: ['បង្រៀន','គ្រប់គ្រងសាលា','បណ្តុះបណ្តាល'], details: ['English Teacher','Khmer Teacher','Math Teacher','School Administrator','Trainer'] },
    healthcare: { subs: ['ពេទ្យ','គិលានុបដ្ឋាក','ឱសថស្ថាន'], details: ['Doctor','Nurse','Pharmacist','Medical Assistant','Lab Technician'] },
    factory: { subs: ['ផលិតកម្ម','ត្រួតពិនិត្យគុណភាព','ថែទាំម៉ាស៊ីន'], details: ['Production Worker','Quality Control','Machine Operator','Factory Supervisor'] },
    agriculture: { subs: ['កសិកម្ម','ចិញ្ចឹមសត្វ','កែច្នៃផលិតផល'], details: ['Farm Worker','Agronomist','Livestock Technician','Agriculture Supervisor'] },
    services: { subs: ['សម្រស់','សម្អាត និងថែទាំ','សេវាកម្មទូទៅ'], details: ['Hair Stylist','Beautician','Nail Technician','Cleaner','Security Guard','Technician'] },
    other: { subs: ['ការងារផ្សេងៗ'], details: ['General Worker','Other Position'] }
  },
  properties: {
    house_sale: { subs: ['ផ្ទះល្វែង','ផ្ទះអាជីវកម្ម','វីឡា','ផ្ទះអាជីវកម្មលាយលំនៅដ្ឋាន'], details: ['ផ្ទះល្វែង','ផ្ទះអាជីវកម្ម','វីឡាកូនកាត់','វីឡាភ្លោះ','វីឡាទោល'] },
    house_rent: { subs: ['ផ្ទះល្វែង','វីឡា','ផ្ទះអាជីវកម្ម'], details: ['ផ្ទះល្វែង','វីឡា','ផ្ទះអាជីវកម្ម'] },
    condo_sale: { subs: ['Studio','1 Bedroom','2 Bedrooms','3+ Bedrooms'], details: ['Condo Studio','Condo 1BR','Condo 2BR','Condo 3BR+','Penthouse'] },
    apartment_rent: { subs: ['Studio','1 Bedroom','2 Bedrooms','3+ Bedrooms'], details: ['Apartment Studio','Apartment 1BR','Apartment 2BR','Apartment 3BR+'] },
    land: { subs: ['ដីលំនៅដ្ឋាន','ដីកសិកម្ម','ដីពាណិជ្ជកម្ម','ដីឧស្សាហកម្ម'], details: ['ដីក្នុងក្រុង','ដីជាយក្រុង','ដីចម្ការ','ដីផ្លូវធំ'] },
    land_rent: { subs: ['ដីកសិកម្ម','ដីពាណិជ្ជកម្ម','ដីឧស្សាហកម្ម'], details: ['ដីចម្ការ','ដីឃ្លាំង','ដីពាណិជ្ជកម្ម'] },
    commercial_sale: { subs: ['អគារការិយាល័យ','ហាង','ឃ្លាំង','ដីពាណិជ្ជកម្ម'], details: ['Office Building','Shop House','Warehouse','Commercial Building'] },
    commercial_rent: { subs: ['ការិយាល័យ','ហាង','ឃ្លាំង','ទីតាំងអាជីវកម្ម'], details: ['Office Space','Retail Shop','Warehouse','Commercial Space'] },
    room_rent: { subs: ['បន្ទប់ធម្មតា','បន្ទប់មានម៉ាស៊ីនត្រជាក់','បន្ទប់ស្ទូឌីយោ'], details: ['Single Room','Double Room','Studio Room','Shared Room'] },
    properties_wanted: { subs: ['ចង់ទិញ','ចង់ជួល','ដី','ផ្ទះ','ខុនដូ'], details: ['Buyer Request','Tenant Request','Land Wanted','House Wanted','Condo Wanted'] },
    agent_services: { subs: ['ភ្នាក់ងារលក់','ភ្នាក់ងារជួល','គ្រប់គ្រងអចលនទ្រព្យ'], details: ['Sales Agent','Rental Agent','Property Management'] },
    others_properties: { subs: ['អចលនទ្រព្យផ្សេងៗ'], details: ['Other Property'] }
  }
};


function normalizeListingFormTaxonomy() {
  const jobLabels={it:'បច្ចេកវិទ្យាព័ត៌មាន',office:'ការិយាល័យ និងរដ្ឋបាល',sales:'លក់ និងទីផ្សារ',transport:'ដឹកជញ្ជូន',hospitality:'ភោជនីយដ្ឋាន និងសណ្ឋាគារ',construction:'សំណង់ និងវិស្វកម្ម',education:'អប់រំ',healthcare:'សុខាភិបាល',factory:'រោងចក្រ និងផលិតកម្ម',agriculture:'កសិកម្ម',services:'សម្រស់ និងសេវាកម្ម',other:'ការងារផ្សេងៗ'};
  const jobEnglish={it:'IT & Technology',office:'Office & Administration',sales:'Sales & Marketing',transport:'Transportation',hospitality:'Hospitality',construction:'Construction & Engineering',education:'Education',healthcare:'Healthcare',factory:'Factory & Manufacturing',agriculture:'Agriculture',services:'Beauty & Services',other:'Other Jobs'};
  const propertyLabels={house_sale:'ផ្ទះលក់',house_rent:'ផ្ទះជួល',condo_sale:'ខុនដូសម្រាប់លក់',apartment_rent:'អាផាតមិនសម្រាប់ជួល',land:'ដីលក់',land_rent:'ដីសម្រាប់ជួល',commercial_sale:'អចលនទ្រព្យពាណិជ្ជកម្មសម្រាប់លក់',commercial_rent:'អចលនទ្រព្យពាណិជ្ជកម្មសម្រាប់ជួល',room_rent:'បន្ទប់ជួល',properties_wanted:'ត្រូវការអចលនទ្រព្យ',agent_services:'សេវាកម្មភ្នាក់ងារ',others_properties:'ផ្សេងៗ'};
  const propertyEnglish={house_sale:'House for Sale',house_rent:'House for Rent',condo_sale:'Condo for Sale',apartment_rent:'Apartment for Rent',land:'Land for Sale',land_rent:'Land for Rent',commercial_sale:'Commercial Property for Sale',commercial_rent:'Commercial Property for Rent',room_rent:'Room for Rent',properties_wanted:'Property Wanted',agent_services:'Agent Services',others_properties:'Other Properties'};
  ['jobs','properties'].forEach(group => Object.entries(LISTING_TAXONOMY[group] || {}).forEach(([id,entry]) => {
    entry.id=id; entry.slug=id; entry.label_km=(group==='jobs'?jobLabels:propertyLabels)[id] || id; entry.label_en=(group==='jobs'?jobEnglish:propertyEnglish)[id] || id;
    entry.children=(entry.subs || []).map((label,index)=>({id:id+'-subcategory-'+(index+1),slug:id+'-subcategory-'+(index+1),value:label,label_km:label,label_en:label}));
  }));
  if (MARKETPLACE_TAXONOMY.property) {
    MARKETPLACE_TAXONOMY.property.types=Object.fromEntries(Object.entries(LISTING_TAXONOMY.properties).map(([id,entry])=>[id,entry.label_km]));
  }
  initializeMarketplaceTaxonomy();
  const populate=(id,registry,placeholder)=>{const select=$(id);if(select)select.innerHTML='<option value="">'+placeholder+'</option>'+Object.entries(registry).map(([key,entry])=>'<option value="'+esc(key)+'">'+esc(entry.label_km || key)+'</option>').join('');};
    populate('propertyCategory',LISTING_TAXONOMY.properties,'ជ្រើសរើសប្រភេទ');
}
normalizeListingFormTaxonomy();
// Official Cambodia administrative geography (MEF DataEF / MLMUPC, 2025).
let cambodiaGeoPromise = null;
function extractCambodiaGeoRows(payload) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== 'object') return [];
  for (const key of ['data','records','results','items','rows','content']) {
    const value = payload[key];
    if (Array.isArray(value)) return value;
    if (value && typeof value === 'object') {
      const nested = extractCambodiaGeoRows(value);
      if (nested.length) return nested;
    }
  }
  return [];
}
async function loadCambodiaGeo() {
  if (!cambodiaGeoPromise) cambodiaGeoPromise = (async () => {
    const response = await fetch('/api/locations/cambodia', { headers: { Accept: 'application/json' } });
    const payload = await response.json().catch(() => null);
    if (!response.ok) throw new Error(payload?.error || payload?.message || 'មិនអាចទាញយកបញ្ជីទីតាំងពី Telegram បានទេ។ សូមព្យាយាមម្ដងទៀត។');
    const rows = extractCambodiaGeoRows(payload?.data || payload);
    const normalized = rows.map(row => ({
      province_code: String(row.province_code || ''),
      province_kh: String(row.province_kh || '').trim(),
      province_en: String(row.province_en || '').trim(),
      district_code: String(row.district_code || ''),
      district_kh: String(row.district_kh || '').trim(),
      district_en: String(row.district_en || '').trim(),
      commune_code: String(row.commune_code || ''),
      commune_kh: String(row.commune_kh || '').trim(),
      commune_en: String(row.commune_en || '').trim(),
      village_code: String(row.village_code || ''),
      village_kh: String(row.village_kh || '').trim(),
      village_en: String(row.village_en || '').trim()
    })).filter(row => row.province_code && row.village_code && row.village_kh);
    if (!normalized.length) throw new Error('ទិន្នន័យទីតាំងទទេ ឬមានទម្រង់មិនត្រឹមត្រូវ។');
    return normalized;
  })().catch(error => { cambodiaGeoPromise = null; throw error; });
  return cambodiaGeoPromise;
}
// Start downloading the location list early (post button touched, type chooser open), so forms open ready.
function prefetchCambodiaGeo() { void loadCambodiaGeo().catch(() => {}); }
function locationOptionLabel(kh, en) { return kh + (en ? ' · ' + en : ''); }
// One «ទីតាំង» button instead of four selects: tapping it opens a step list
// (រាជធានី/ខេត្ត → ស្រុក/ខណ្ឌ → ឃុំ/សង្កាត់ → ភូមិ) with search. The original selects stay in the
// form (hidden) and are still what is saved: each pick sets the select and fires its change event.
const LOCATION_STEP_TITLES = { province: 'រាជធានី/ខេត្ត', district: 'ស្រុក/ខណ្ឌ', commune: 'ឃុំ/សង្កាត់', village: 'ភូមិ' };
function enhanceLocationPicker(root) {
  if (!root || root.dataset.locationEnhanced === 'true') return;
  const grid = root.querySelector('[data-location-level="province"]')?.closest('.grid');
  if (!grid) return;
  root.dataset.locationEnhanced = 'true';
  root.classList.add('is-loc-enhanced');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'loc-pick-btn';
  button.innerHTML = ic('pin', 18) + '<span class="loc-pick-text"></span>' + ic('chevronRight', 18);
  grid.before(button);
  const text = button.querySelector('.loc-pick-text');
  const value = () => (root.querySelector('[data-location-value]') || root.querySelector('#productLocation'))?.value || '';
  const refresh = () => {
    const v = value();
    text.textContent = v || 'ជ្រើសរើសទីតាំង';
    button.classList.toggle('is-empty', !v);
  };
  refresh();
  root.querySelectorAll('[data-location-level]').forEach(select => select.addEventListener('change', () => setTimeout(refresh, 0)));
  const summary = root.querySelector('[data-location-summary]');
  if (summary) new MutationObserver(refresh).observe(summary, { childList: true, characterData: true, subtree: true });
  root._refreshLocationButton = refresh;
  button.addEventListener('click', () => openLocationStepSheet(root));
}
function openLocationStepSheet(root) {
  const levels = ['province', 'district', 'commune', 'village'];
  const select = level => root.querySelector('[data-location-level="' + level + '"]');
  if (!select('province') || select('province').disabled) { toast('កំពុងផ្ទុកទីតាំង…', 'info'); return; }
  document.querySelector('.loc-sheet')?.remove();
  const sheet = document.createElement('div');
  sheet.className = 'loc-sheet';
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.innerHTML = '<div class="loc-sheet-panel"><header><button type="button" class="loc-back" aria-label="ត្រឡប់ក្រោយ" title="ត្រឡប់ក្រោយ">' + ic('chevronLeft', 20) + '</button><b class="loc-title"></b><button type="button" class="loc-close" aria-label="បិទ" title="បិទ">' + ic('x', 18) + '</button></header>'
    + '<div class="loc-path"></div><label class="loc-search">' + ic('search', 16) + '<input type="search" placeholder="ស្វែងរក" aria-label="ស្វែងរក" autocomplete="off"></label>'
    + '<div class="loc-list" role="listbox"></div></div>';
  document.body.append(sheet);
  const title = sheet.querySelector('.loc-title'), list = sheet.querySelector('.loc-list'), search = sheet.querySelector('input'), path = sheet.querySelector('.loc-path');
  // Start at the first level that still needs a choice (district is the last required one).
  let step = select('district')?.value ? (select('commune')?.value ? 'village' : 'commune') : (select('province').value ? 'district' : 'province');
  let releaseBack = () => {}, closing = false;
  const close = () => {
    if (closing) return; closing = true; releaseBack();
    const done = () => { sheet.remove(); syncBodyScrollLock(); root._refreshLocationButton?.(); root.querySelector('.loc-pick-btn')?.focus({ preventScroll: true }); };
    if (prefersReducedMotion()) { done(); return; }
    sheet.classList.remove('is-open'); setTimeout(done, DRAWER_MOTION_MS);
  };
  const render = () => {
    const sel = select(step);
    title.textContent = LOCATION_STEP_TITLES[step];
    sheet.querySelector('.loc-back').hidden = step === 'province';
    const picked = levels.slice(0, levels.indexOf(step)).map(l => select(l)?.selectedOptions[0]?.textContent?.trim()).filter(Boolean);
    path.textContent = picked.join(' · ');
    path.hidden = !picked.length;
    const q = search.value.trim().toLowerCase();
    const optional = step === 'commune' || step === 'village';
    const options = [...(sel?.options || [])].filter(o => o.value && (!q || o.textContent.toLowerCase().includes(q)));
    list.innerHTML = (optional && !q ? '<button type="button" class="loc-row is-stop" data-loc-stop>' + ic('check', 16) + '<span>បញ្ចប់ត្រឹមនេះ</span></button>' : '')
      + options.map(o => '<button type="button" class="loc-row' + (o.value === sel.value ? ' is-selected' : '') + '" role="option" aria-selected="' + (o.value === sel.value) + '" data-loc-value="' + esc(o.value) + '"><span>' + esc(o.textContent.trim()) + '</span>' + ic('chevronRight', 16) + '</button>').join('')
      + (!options.length && q ? '<p class="loc-empty">រកមិនឃើញ</p>' : '');
    list.scrollTop = 0;
  };
  sheet.addEventListener('click', event => {
    if (event.target === sheet || event.target.closest('.loc-close')) { close(); return; }
    if (event.target.closest('.loc-back')) { step = levels[Math.max(0, levels.indexOf(step) - 1)]; search.value = ''; render(); return; }
    if (event.target.closest('[data-loc-stop]')) {
      const sel = select(step);
      if (sel && sel.value) { sel.value = ''; sel.dispatchEvent(new Event('change', { bubbles: true })); }
      close(); return;
    }
    const row = event.target.closest('[data-loc-value]');
    if (!row) return;
    const sel = select(step);
    if (sel.value !== row.dataset.locValue) { sel.value = row.dataset.locValue; sel.dispatchEvent(new Event('change', { bubbles: true })); }
    const next = levels[levels.indexOf(step) + 1];
    const nextSel = next && select(next);
    if (!nextSel || nextSel.disabled || nextSel.options.length <= 1) { close(); return; }
    step = next; search.value = ''; render();
  });
  search.addEventListener('input', render);
  render();
  syncBodyScrollLock();
  void sheet.offsetWidth;
  sheet.classList.add('is-open');
  releaseBack = overlayBackGuard(close);
}
async function initCambodiaLocationPicker(root, legacyLocation = '', preset = null) {
  if (!root) return;
  enhanceLocationPicker(root);
  const levels = ['province','district','commune','village'];
  const selects = Object.fromEntries(levels.map(level => [level, root.querySelector('[data-location-level="' + level + '"]')]));
  const locationInput = root.querySelector('[data-location-value]') || root.querySelector('#productLocation');
  const codeInputs = Object.fromEntries(levels.map(level => [level, root.querySelector('[data-location-code="' + level + '"]') || root.querySelector('#product' + level[0].toUpperCase() + level.slice(1) + 'Code')]));
  const summary = root.querySelector('[data-location-summary]');
  const defaultCheckbox = root.querySelector('[data-location-default]');
  if (legacyLocation && locationInput && !locationInput.value) locationInput.value = legacyLocation;
  for (const select of Object.values(selects)) if (select) select.disabled = true;
  // The list is large: say it is loading (the form is already open and usable meanwhile).
  if (selects.province && !selects.province.value) selects.province.innerHTML = '<option value="">កំពុងផ្ទុកទីតាំង…</option>';
  try {
    const rows = await loadCambodiaGeo();
    const unique = (items, codeKey, khKey, enKey) => {
      const map = new Map();
      items.forEach(row => { if (row[codeKey] && !map.has(row[codeKey])) map.set(row[codeKey], { code: row[codeKey], kh: row[khKey], en: row[enKey] }); });
      return [...map.values()].sort((a,b) => a.kh.localeCompare(b.kh, 'km'));
    };
    // Commune and village are optional: their empty option reads "stop here".
    const STOP = 'បញ្ចប់ត្រឹមនេះ';
    const fill = (select, label, items) => {
      if (!select) return;
      if (select === selects.commune || select === selects.village) label = STOP;
      select.innerHTML = '<option value="">' + label + '</option>' + items.map(item => '<option value="' + esc(item.code) + '">' + esc(locationOptionLabel(item.kh,item.en)) + '</option>').join('');
      select.disabled = false;
    };
    const provinceItems = unique(rows,'province_code','province_kh','province_en');
    fill(selects.province, 'ជ្រើសរើសរាជធានី/ខេត្ត', provinceItems);
    const getSavedLocation = () => state.me?.profile?.default_location || null;
    const selectedRows = () => Object.fromEntries(levels.map(level => [
      level, rows.find(row => row[level + '_code'] === (selects[level]?.value || '')) || null
    ]));
    const updateLocation = () => {
      const selected = selectedRows();
      levels.forEach(level => {
        if (codeInputs[level]) codeInputs[level].value = selects[level]?.value || '';
      });
      // Valid once a district is chosen; commune and village are added only if picked.
      if (selected.district && selected.province) {
        const commune = selects.commune?.value ? selected.commune : null;
        const village = commune && selects.village?.value ? selected.village : null;
        const names = [selected.province.province_kh, selected.district.district_kh, commune?.commune_kh, village?.village_kh].filter(Boolean);
        if (locationInput) locationInput.value = names.join(' · ');
        if (summary) summary.textContent = fullLocationText(names.join(' · '));
      } else {
        if (locationInput) locationInput.value = '';
        if (summary) summary.textContent = 'សូមជ្រើសរើសរាជធានី/ខេត្ត → ស្រុក/ខណ្ឌ (ឃុំ និងភូមិ មិនចាំបាច់)';
      }
      if (defaultCheckbox) {
        const savedLocation = getSavedLocation();
        defaultCheckbox.checked = Boolean(savedLocation && levels.every(level =>
          String(savedLocation[level + '_code'] || '') === String(selects[level]?.value || '')
        ) && Boolean(selects.district?.value));
      }
    };
    const applySavedLocation = (saved) => {
      if (!saved || !saved.province_code || !saved.district_code) return false;
      if (!provinceItems.some(item => item.code === String(saved.province_code))) return false;
      selects.province.value = String(saved.province_code);
      fill(selects.district, 'ជ្រើសរើសស្រុក/ខណ្ឌ', unique(rows.filter(r => r.province_code === selects.province.value),'district_code','district_kh','district_en'));
      if (!Array.from(selects.district.options).some(option => option.value === String(saved.district_code))) return false;
      selects.district.value = String(saved.district_code);
      fill(selects.commune, 'ជ្រើសរើសឃុំ/សង្កាត់', unique(rows.filter(r => r.district_code === selects.district.value),'commune_code','commune_kh','commune_en'));
      if (saved.commune_code && Array.from(selects.commune.options).some(option => option.value === String(saved.commune_code))) {
        selects.commune.value = String(saved.commune_code);
        fill(selects.village, 'ជ្រើសរើសភូមិ', unique(rows.filter(r => r.commune_code === selects.commune.value),'village_code','village_kh','village_en'));
        if (saved.village_code && Array.from(selects.village.options).some(option => option.value === String(saved.village_code))) selects.village.value = String(saved.village_code);
      }
      updateLocation();
      return true;
    };
    if (root.dataset.locationBound !== 'true') {
      selects.province?.addEventListener('change', () => {
        fill(selects.district, 'ជ្រើសរើសស្រុក/ខណ្ឌ', unique(rows.filter(r => r.province_code === selects.province.value),'district_code','district_kh','district_en'));
        selects.commune.innerHTML = '<option value="">ជ្រើសរើសឃុំ/សង្កាត់</option>'; selects.commune.disabled = true;
        selects.village.innerHTML = '<option value="">ជ្រើសរើសភូមិ</option>'; selects.village.disabled = true; updateLocation();
      });
      selects.district?.addEventListener('change', () => {
        fill(selects.commune, 'ជ្រើសរើសឃុំ/សង្កាត់', unique(rows.filter(r => r.district_code === selects.district.value),'commune_code','commune_kh','commune_en'));
        selects.village.innerHTML = '<option value="">ជ្រើសរើសភូមិ</option>'; selects.village.disabled = true; updateLocation();
      });
      selects.commune?.addEventListener('change', () => {
        fill(selects.village, 'ជ្រើសរើសភូមិ', unique(rows.filter(r => r.commune_code === selects.commune.value),'village_code','village_kh','village_en'));
        if (!selects.commune.value) { selects.village.innerHTML = '<option value="">ជ្រើសរើសភូមិ</option>'; selects.village.disabled = true; }
        updateLocation();
      });
      selects.village?.addEventListener('change', updateLocation);
      defaultCheckbox?.addEventListener('change', async () => {
        if (!defaultCheckbox.checked) {
          if (!state.session) return;
          try {
            await api('/api/me/default-location', { method: 'PATCH', body: JSON.stringify({ default_location: null }) });
            if (state.me) state.me.profile = { ...(state.me.profile || {}), default_location: null };
            toast('បានដកទីតាំងលំនាំដើមចេញ។');
          } catch (error) {
            defaultCheckbox.checked = true;
            toast(error.message || 'មិនអាចដកទីតាំងលំនាំដើមបានទេ។', 'error');
          }
          return;
        }
        if (!requireLogin()) { defaultCheckbox.checked = false; return; }
        const selected = selectedRows();
        if (!selected.district || !selected.province) {
          defaultCheckbox.checked = false;
          toast('សូមជ្រើសរើសទីតាំងយ៉ាងហោចណាស់ដល់ស្រុក/ខណ្ឌ។', 'error');
          return;
        }
        const nextDefault = {
          province_code: selects.province.value,
          district_code: selects.district.value,
          commune_code: selects.commune.value,
          village_code: selects.village.value,
          location: locationInput?.value || ''
        };
        try {
          await api('/api/me/default-location', { method: 'PATCH', body: JSON.stringify({ default_location: nextDefault }) });
          if (state.me) state.me.profile = { ...(state.me.profile || {}), default_location: nextDefault };
          defaultCheckbox.checked = true;
          toast('បានរក្សាទុកទីតាំងលំនាំដើមជោគជ័យ!');
        } catch (error) {
          defaultCheckbox.checked = false;
          toast(error.message || 'មិនអាចរក្សាទុកទីតាំងលំនាំដើមបានទេ។', 'error');
        }
      });
      root.dataset.locationBound = 'true';
    }
    if (preset?.province_code && preset?.district_code && applySavedLocation(preset)) {
      // Editing an existing post: its own province → village are pre-selected.
    } else if (!legacyLocation && !locationInput?.value) {
      if (!applySavedLocation(getSavedLocation())) updateLocation();
    } else if (!legacyLocation) {
      updateLocation();
    }
    root.dataset.locationReady = 'true';
  } catch (error) {
    if (summary) summary.textContent = error.message || 'មិនអាចផ្ទុកទីតាំងបានទេ។';
    toast(error.message || 'មិនអាចផ្ទុកទីតាំងកម្ពុជាបានទេ។', 'error');
  }
}

const POSTING_DRAFT_CONFIG = Object.freeze({
  product: { formId: 'productForm', modalId: 'productFormModal' },
  property: { formId: 'propertyListingForm', modalId: 'propertyFormModal' }
});
const postingDraftTimers = new Map();

function postingDraftOwnerId() {
  return String(state.session?.user?.id || state.me?.id || 'guest');
}
function postingDraftEntityId(kind, form) {
  return kind === 'product' ? String(form?.querySelector('#editProductId')?.value || newPostKey($('productFormModal').dataset.kind)) : 'new';
}
// Each kind of new post keeps its own draft.
const newPostKey = kind => kind === 'skin' || kind === 'screen' ? 'new-' + kind : 'new';
function postingDraftStorageKey(kind, form, entityIdOverride = null) {
  const entityId = entityIdOverride == null ? postingDraftEntityId(kind, form) : String(entityIdOverride || 'new');
  return 'houtly:posting-draft:v1:' + encodeURIComponent(postingDraftOwnerId()) + ':' +
    kind + ':' + encodeURIComponent(entityId);
}
function postingDraftFieldEntries(form) {
  const counts = new Map();
  return Array.from(form?.elements || []).flatMap(element => {
    if (!element || element.disabled || element.type === 'file' ||
        ['button', 'submit', 'reset'].includes(element.type) ||
        element.hasAttribute?.('data-location-default') || element.type === 'hidden' ||
        !('value' in element)) return [];
    let base = '';
    if (element.dataset?.locationLevel) base = 'location-level:' + element.dataset.locationLevel;
    else if (element.dataset?.listingSpec) base = 'listing-spec:' + element.dataset.listingSpec;
    else if (element.id) base = 'id:' + element.id;
    else if (element.name) base = 'name:' + element.name;
    if (!base || base === 'id:productImage' || base === 'id:editProductId' ||
        base === 'id:productProvinceCode' || base === 'id:productDistrictCode' ||
        base === 'id:productCommuneCode' || base === 'id:productVillageCode' ||
        base === 'id:productLocation' || base === 'name:location' ||
        /name:(province_code|district_code|commune_code|village_code)$/.test(base)) return [];
    const occurrence = counts.get(base) || 0;
    counts.set(base, occurrence + 1);
    const key = base + '#' + occurrence;
    const value = element.type === 'checkbox' || element.type === 'radio'
      ? Boolean(element.checked) : String(element.value ?? '');
    return [{ key, value }];
  });
}
function readPostingDraft(kind, form) {
  try {
    const raw = localStorage.getItem(postingDraftStorageKey(kind, form));
    if (!raw) return null;
    const draft = JSON.parse(raw);
    return draft && draft.version === 1 && Array.isArray(draft.fields) ? draft : null;
  } catch (_) { return null; }
}
function postingDraftImageCount(kind) {
  if (kind === 'product') return (state.selectedProductImages || []).filter(item => item?.kind === 'new').length;
  const root = listingAlbumRoot(kind);
  return root ? (listingImageAlbums.get(root) || []).length : 0;
}
function updatePostingDraftClearButton(form, kind) {
  const button = form?.querySelector('[data-posting-draft-clear]');
  const key = form?.closest('.modal')?.dataset.postingDraftKey || postingDraftStorageKey(kind, form);
  if (button) {
    try { button.hidden = !localStorage.getItem(key); }
    catch (_) { button.hidden = true; }
  }
}
function savePostingDraftNow(form, kind) {
  if (!form || form.dataset.restoringPostingDraft === 'true') return;
  const modal = form.closest('.modal');
  const key = modal?.dataset.postingDraftKey || postingDraftStorageKey(kind, form);
  const fields = postingDraftFieldEntries(form);
  const tags = kind === 'product' ? (state.productFormTags || []).slice(0, PRODUCT_TAG_LIMIT) : [];
  const imageCount = postingDraftImageCount(kind);
  const meaningful = fields.some(item => {
    if (typeof item.value === 'boolean') return item.value;
    return String(item.value ?? '').trim() !== '' &&
      !['id:productCategory#0','id:productSubcategory#0','id:productCondition#0','id:productStock#0','name:price_period#0'].includes(item.key);
  }) || tags.length > 0 || imageCount > 0;
  try {
    if (!meaningful) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify({
      version: 1, kind, entityId: postingDraftEntityId(kind, form),
      fields, tags, imageCount, savedAt: Date.now()
    }));
  } catch (error) {
    console.warn('Could not save posting draft locally:', error?.message || error);
  }
  updatePostingDraftClearButton(form, kind);
}
function schedulePostingDraftSave(form, kind) {
  if (!form || form.dataset.restoringPostingDraft === 'true') return;
  const modal = form.closest('.modal');
  const key = modal?.dataset.postingDraftKey || postingDraftStorageKey(kind, form);
  const previous = postingDraftTimers.get(key);
  if (previous) clearTimeout(previous);
  postingDraftTimers.set(key, setTimeout(() => {
    postingDraftTimers.delete(key);
    savePostingDraftNow(form, kind);
  }, 220));
}
function setPostingDraftField(form, key, value, dispatchChange = false) {
  const entries = Array.from(form?.elements || []);
  const counts = new Map();
  let match = null;
  for (const element of entries) {
    if (!element || element.disabled || element.type === 'file' ||
        ['button', 'submit', 'reset'].includes(element.type) ||
        element.hasAttribute?.('data-location-default') || element.type === 'hidden' ||
        !('value' in element)) continue;
    let base = '';
    if (element.dataset?.locationLevel) base = 'location-level:' + element.dataset.locationLevel;
    else if (element.dataset?.listingSpec) base = 'listing-spec:' + element.dataset.listingSpec;
    else if (element.id) base = 'id:' + element.id;
    else if (element.name) base = 'name:' + element.name;
    if (!base || base === 'id:productImage' || base === 'id:editProductId' ||
        base === 'id:productProvinceCode' || base === 'id:productDistrictCode' ||
        base === 'id:productCommuneCode' || base === 'id:productVillageCode' ||
        base === 'id:productLocation' || base === 'name:location' ||
        /name:(province_code|district_code|commune_code|village_code)$/.test(base)) continue;
    const occurrence = counts.get(base) || 0;
    counts.set(base, occurrence + 1);
    if (base + '#' + occurrence === key) { match = element; break; }
  }
  if (!match) return;
  if (match.type === 'checkbox' || match.type === 'radio') match.checked = Boolean(value);
  else match.value = String(value ?? '');
  if (dispatchChange) match.dispatchEvent(new Event('change', { bubbles: true }));
}
async function restorePostingDraft(form, kind, draft, { skipLocation = false } = {}) {
  if (!form || !draft) return false;
  const values = new Map(draft.fields.map(item => [item.key, item.value]));
  form.dataset.restoringPostingDraft = 'true';
  try {
    const categoryId = kind === 'product' ? 'productCategory' : 'propertyCategory';
    setPostingDraftField(form, 'id:' + categoryId + '#0', values.get('id:' + categoryId + '#0') || '', true);
    if (kind === 'product') {
      setPostingDraftField(form, 'id:productSubcategory#0', values.get('id:productSubcategory#0') || '', true);
      setPostingDraftField(form, 'id:productDetailType#0', values.get('id:productDetailType#0') || '', true);
    }
    for (const item of draft.fields) {
      if (item.key.startsWith('location-level:') || item.key.startsWith('listing-spec:')) continue;
      if (item.key === 'id:' + categoryId + '#0' ||
          (kind === 'product' && ['id:productSubcategory#0','id:productDetailType#0'].includes(item.key))) continue;
      setPostingDraftField(form, item.key, item.value);
    }
    for (const item of draft.fields) {
      if (item.key.startsWith('listing-spec:')) setPostingDraftField(form, item.key, item.value);
    }
    if (!skipLocation) restorePostingDraftLocationLevels(form, values);
    if (kind === 'product') {
      state.productFormTags = Array.isArray(draft.tags) ? draft.tags.slice(0, PRODUCT_TAG_LIMIT) : [];
      renderProductImageAlbum();
      updateShortDescriptionCounter();
      updateProductYoutubePreview();
    }
  } finally {
    form.dataset.restoringPostingDraft = 'false';
  }
  openFilledPostMore(form);
  return true;
}
function restorePostingDraftLocationLevels(form, values) {
  for (const level of ['province','district','commune','village']) {
    const select = form.querySelector('[data-location-level="' + level + '"]');
    const savedValue = values.get('location-level:' + level + '#0');
    if (select && savedValue) {
      select.value = String(savedValue);
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
}
// Posting forms open at once; the location picker fills in afterwards, then the draft's location is put back.
async function finishPostingFormLocation(form, draft, legacyLocation = '') {
  await initCambodiaLocationPicker(form.querySelector('[data-location-picker]'), legacyLocation);
  if (!draft) return;
  form.dataset.restoringPostingDraft = 'true';
  try { restorePostingDraftLocationLevels(form, new Map(draft.fields.map(item => [item.key, item.value]))); }
  finally { form.dataset.restoringPostingDraft = 'false'; }
}
function clearPostingDraft(kind, form) {
  const target = form || $(POSTING_DRAFT_CONFIG[kind]?.formId);
  if (!target) return;
  const key = target.closest('.modal')?.dataset.postingDraftKey || postingDraftStorageKey(kind, target);
  const timer = postingDraftTimers.get(key);
  if (timer) clearTimeout(timer);
  postingDraftTimers.delete(key);
  try { localStorage.removeItem(key); } catch (_) {}
  updatePostingDraftClearButton(target, kind);
}
function bindPostingDraftPersistence() {
  Object.entries(POSTING_DRAFT_CONFIG).forEach(([kind, config]) => {
    const form = $(config.formId);
    if (!form || form.dataset.postingDraftBound === 'true') return;
    form.dataset.postingDraftBound = 'true';
    form.addEventListener('input', () => schedulePostingDraftSave(form, kind));
    form.addEventListener('change', () => schedulePostingDraftSave(form, kind));
    const footer = form.querySelector('.flex.justify-end');
    if (footer && !footer.querySelector('[data-posting-draft-clear]')) {
      const clear = document.createElement('button');
      clear.type = 'button';
      clear.className = 'posting-draft-clear';
      clear.dataset.postingDraftClear = kind;
      clear.textContent = 'លុបសេចក្តីព្រាង';
      clear.hidden = true;
      footer.insertBefore(clear, footer.firstChild);
    }
  });
  if (!document.documentElement.dataset.postingDraftActionsBound) {
    document.documentElement.dataset.postingDraftActionsBound = 'true';
    document.addEventListener('click', async event => {
      const button = event.target.closest('[data-posting-draft-clear]');
      if (!button) return;
      event.preventDefault();
      const kind = button.dataset.postingDraftClear;
      const config = POSTING_DRAFT_CONFIG[kind];
      const form = config ? $(config.formId) : null;
      const modal = config ? $(config.modalId) : null;
      if (!form || !modal) return;
      const confirmed = await appDialog({
        mode: 'confirm',
        title: 'លុបសេចក្តីព្រាង',
        message: 'តើអ្នកប្រាកដថាចង់លុបសេចក្តីព្រាងនេះមែនទេ?',
        confirmLabel: 'លុបសេចក្តីព្រាង',
        danger: true
      });
      if (!confirmed) return;
      clearPostingDraft(kind, form);
      if (kind === 'product') {
        revokeProductImagePreviews();
        state.selectedProductImages = [];
        state.productFormTags = [];
      } else revokeListingAlbum(kind);
      form.reset();
      modal.dataset.postingDraftKey = '';
      closeModal(config.modalId);
      toast('បានលុបសេចក្តីព្រាង។');
    });
    const flushAll = () => Object.entries(POSTING_DRAFT_CONFIG).forEach(([kind, config]) => {
      const form = $(config.formId);
      if (form && form.closest('.modal')?.dataset.postingDraftKey) savePostingDraftNow(form, kind);
    });
    window.addEventListener('pagehide', flushAll);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushAll();
    });
  }
}
function showPostingDraftRestoreNotice(draft, kind) {
  toast('បានស្ដារសេចក្តីព្រាងដែលបានរក្សាទុក។');
  if (Number(draft.imageCount || 0) > postingDraftImageCount(kind)) {
    toast('រូបភាពដែលបានជ្រើសរើសមុន មិនអាចស្ដារឡើងវិញបានទេ។ សូមជ្រើសរើសម្ដងទៀត។', 'warning');
  }
}

// One «ពិពណ៌នា» box on the skin and screen forms; anything in the short box moves into it.
function syncSkinDescription() {
  const short = $('productShortDesc'), full = $('productDescription'), skin = isSkinForm() || isScreenForm();
  if (skin && short.value.trim()) { full.value = oneDescription(short.value, full.value); short.value = ''; }
  short.closest('label').hidden = skin;
  full.closest('label').querySelector('.label').textContent = marketplaceUiText(skin ? 'ពិពណ៌នា' : 'ពិពណ៌នាលម្អិត');
}

/* The screen form (owner 2026-12-26): the same facts the Post Bot records, in the same words. */
const SCREEN_LINES = [['ប្រភេទស្គ្រីន', 'screen_film'], ['គុណភាព', 'screen_quality'], ['ការកាត់', 'screen_cut'], ['ទំហំ', 'screen_size'], ['ម៉ូដែល', 'screen_models']];
const screenTicks = name => [...$('productForm').querySelectorAll(`[data-screen-${name}]`)];
const listOf = text => [...new Set(String(text || '').split(/[,;\n、，]+/).map(value => value.trim()).filter(Boolean))];
// Sizes and models are asked for ready films only; other sizes than Laptop's are not listed.
function syncScreenFields() {
  const ready = screenTicks('cut')[0].checked;
  $('productForm').querySelector('[data-screen-sizes]').hidden = !(ready && $('pfScreenDevice').value === 'Laptop');
  $('productForm').querySelector('[data-screen-models]').hidden = !ready;
}
function fillScreenForm(product) {
  const saved = { ...(product.specifications || {}), ...(product.listing_details?.specifications || {}) };
  const device = typeRoot(product.detail_type || product.listing_details?.detail_type) || productTypeOf(product);
  if (['ទូរស័ព្ទ', 'Tablet', 'Laptop'].includes(device)) $('pfScreenDevice').value = device;
  const choose = (id, value) => { if (!value) return; const select = $(id); if (![...select.options].some(option => option.value === value)) select.add(new Option(value, value)); select.value = value; };
  choose('pfScreenFilm', saved.screen_film); choose('pfScreenQuality', saved.screen_quality);
  const cuts = listOf(saved.screen_cut), sizes = listOf(saved.screen_size);
  screenTicks('cut').forEach(input => { input.checked = cuts.includes(input.value); });
  screenTicks('size').forEach(input => { input.checked = sizes.includes(input.value); });
  $('pfScreenOtherSize').value = sizes.filter(size => !screenTicks('size').some(input => input.value === size)).join(', ');
  $('pfScreenModels').value = saved.screen_models || '';
  // The lines written under the description come from these fields; they are written again on saving.
  const written = new RegExp('^(' + SCREEN_LINES.map(([label]) => label).join('|') + ')៖ ');
  ['productShortDesc', 'productDescription'].forEach(id => { $(id).value = $(id).value.split('\n').filter(line => !written.test(line.trim())).join('\n').trim(); });
  syncScreenFields();
}
// What is saved for a film, or the reason it cannot be saved yet.
function screenFormData() {
  const device = $('pfScreenDevice').value, film = $('pfScreenFilm').value;
  const cuts = screenTicks('cut').filter(input => input.checked).map(input => input.value);
  const ready = cuts.includes('ទំហំស្រាប់');
  const sizes = ready && device === 'Laptop' ? [...new Set([...screenTicks('size').filter(input => input.checked).map(input => input.value), ...listOf($('pfScreenOtherSize').value)])] : [];
  const models = ready ? listOf($('pfScreenModels').value) : [];
  if (!film) return { error: 'សូមជ្រើសប្រភេទស្គ្រីន។' };
  if (!cuts.length) return { error: 'សូមធីកការកាត់ យ៉ាងតិច ១។' };
  if (ready && device === 'Laptop' && !sizes.length) return { error: 'សូមធីកទំហំ Laptop យ៉ាងតិច ១។' };
  const specs = { screen_film: film, screen_quality: $('pfScreenQuality').value, screen_cut: cuts.join(', '), screen_size: sizes.join(', '), screen_models: models.join(', ') };
  specs.compatibility = [specs.screen_models, specs.screen_size].filter(Boolean).join(', ');
  return { device, specs, lines: SCREEN_LINES.filter(([, key]) => specs[key]).map(([label, key]) => label + '៖ ' + specs[key]).join('\n') };
}

// Post or edit form: Accessories or a skin (owner 2026-12-23). Switching keeps the photos, name and price.
function setProductFormKind(kind) {
  const modal = $('productFormModal'), form = $('productForm'), skin = kind === 'skin', screen = kind === 'screen', was = isSkinForm() || isScreenForm();
  modal.dataset.form = kind;
  postFieldsEditing = false; postListEditing = '';
  if (!$('editProductId').value && modal.dataset.kind !== kind) {
    // Each kind has its own draft: the one being written moves along.
    const old = modal.dataset.postingDraftKey;
    clearTimeout(postingDraftTimers.get(old)); postingDraftTimers.delete(old);
    try { localStorage.removeItem(old); } catch {}
    modal.dataset.kind = kind;
    modal.dataset.postingDraftKey = postingDraftStorageKey('product', form);
  }
  $('productKind').querySelectorAll('[data-product-kind]').forEach(button => button.setAttribute('aria-checked', String(button.dataset.productKind === kind)));
  $('productTitle').placeholder = marketplaceUiText(skin ? 'ឧ. ស្កុតក្រមា MacBook Air 13"' : screen ? 'ឧ. បិទស្គ្រីន Laptop Matte' : 'ឧ. ខ្សែសាក USB-C 65W');
  if (skin || screen || was) {
    $('productSpecificationFields').innerHTML = '';
    renderProductTaxonomy('computer_accessories');
    const fixed = skin ? PRODUCT_SKIN_SUBCATEGORY : screen ? screenSubcategory() : '';
    // A category the Admin deleted is not offered, but a film still belongs to it.
    if (fixed && ![...$('productSubcategory').options].some(option => option.value === fixed)) $('productSubcategory').add(new Option(fixed, fixed));
    $('productSubcategory').value = fixed;
    renderProductTypeOptions('computer_accessories', '');
  }
  syncSkinDescription();
  syncScreenFields();
  // A film is a service: no count, always on offer.
  if (screen) { $('productStockQuantity').value = ''; $('productStock').value = '1'; if (!$('editProductId').value) $('productCondition').value = 'ថ្មី ១០០%'; }
  // A skin has no count and is always in stock (owner 2026-12-23).
  if (skin) { $('productStockQuantity').value = ''; $('productStock').value = '1'; if (!$('editProductId').value) $('productCondition').value = 'ថ្មី ១០០%'; }
}
/* The product name fills the rest (owner 2026-12-24, «ផុស auto»): category, type, brand, connection and colour.
   Only empty boxes and boxes it filled itself are touched; what the Admin chose is never changed. */
const POST_GUESSES = [
  ['computer-skins-wraps', /ស្កុត|\b(skins?|wraps?)\b/], ['phone-screen-protectors', /បិ[តទ]ស្គ្រីន|\bscreen protectors?\b|\btempered glass\b/],
  ['laptop-bags', /កាបូប|\b(bags?|backpacks?|sleeves?|messenger)\b/], ['phone-accessories', /ស្រោម|\b(cases?|covers?|phone (holder|stand))\b/],
  ['keyboards', /ក្តារចុច|ឃីបត|\bkeyboards?\b/], ['computer-mice', /ម៉ៅស៍|កណ្តុរ|\b(mouse|mice)\b/], ['chargers', /ឆ្នាំងសាក|ដុំសាក|\b(chargers?|power ?banks?|power adapters?)\b/],
  ['cables-adapters', /ខ្សែ|\b(cables?|hubs?|adapters?|dongles?|docks?)\b/], ['webcams', /\bwebcams?\b/], ['headphones-speakers', /ឧបករណ៍បំពង|កាសស្តាប់|\b(headphones?|headsets?|earphones?|earbuds?|speakers?)\b/]
];
/* Names the Admin types (categories, types, section titles) in the visitor's language (owner 2026-12-24).
   Shop words only, no service and no cost: a name is translated when every Khmer part of it is known, otherwise it stays as written. */
const SHOP_WORDS = [
  ['គ្រឿងបន្លាស់កុំព្យូទ័រ', 'Computer Accessories', '电脑配件'], ['គ្រឿងបន្លាស់ទូរស័ព្ទ', 'Phone Accessories', '手机配件'], ['គ្រឿងបន្លាស់', 'Accessories', '配件'], ['គ្រឿងកុំព្យូទ័រ', 'Computer Accessories', '电脑配件'],
  ['អ៊ុតស្កុតកុំព្យូទ័រ|ស្កុតកុំព្យូទ័រ|ស្កុត laptop', 'Laptop Skins', '电脑贴膜'], ['អ៊ុតស្កុត|ស្កុត|skins|skin', 'Skins', '贴膜'], ['ស្ទីកឃ័រ|stickers|sticker', 'Stickers', '贴纸'],
  ['បិតស្គ្រីន|បិទស្គ្រីន|ហ្វីល|screen protectors|screen protector', 'Screen Protectors', '屏幕保护膜'], ['កញ្ចក់ការពារ|កញ្ចក់', 'Tempered Glass', '钢化膜'],
  ['ក្តារចុច|ឃីបត|keyboards|keyboard', 'Keyboards', '键盘'], ['បន្ទះដាក់ mouse|កម្រាល mouse|កម្រាលម៉ៅស៍|mouse pads|mouse pad|mousepad', 'Mouse Pads', '鼠标垫'], ['ម៉ៅស៍|កណ្តុរ|mouse|mice', 'Mouse', '鼠标'],
  ['កាបូបស្ពាយ|backpacks|backpack', 'Backpacks', '双肩包'], ['កាបូប laptop|កាបូបកុំព្យូទ័រ|laptop bags|laptop bag|bag laptop', 'Laptop Bags', '电脑包'], ['កាបូប|bags|bag', 'Bags', '包'],
  ['ស្រោមទូរស័ព្ទ|សំបកទូរស័ព្ទ|phone cases|phone case', 'Phone Cases', '手机壳'], ['ស្រោម laptop|ស្រោមកុំព្យូទ័រ|សំបក laptop', 'Laptop Cases', '电脑保护壳'], ['ស្រោមការពារ', 'Protective Cases', '保护壳'], ['ស្រោម|សំបក|cases|case|covers|cover', 'Cases', '保护壳'], ['sleeves|sleeve', 'Sleeves', '内胆包'],
  ['cable connect', 'Cable Connect', '连接线'], ['ខ្សែសាក|charging cables|charging cable', 'Charging Cables', '充电线'], ['ខ្សែភ្ជាប់', 'Connection Cables', '连接线'], ['ខ្សែ|cables|cable', 'Cables', '线缆'], ['hubs|hub', 'Hubs', '扩展坞'], ['adapters|adapter|អាដាប់ទ័រ', 'Adapters', '转接头'],
  ['ឆ្នាំងសាក|ដុំសាក|chargers|charger', 'Chargers', '充电器'], ['ថ្មបម្រុង|power banks|power bank|powerbank', 'Power Banks', '充电宝'], ['ថ្ម|batteries|battery', 'Batteries', '电池'],
  ['កាមេរ៉ា webcam|webcams|webcam', 'Webcams', '网络摄像头'], ['កាមេរ៉ា|cameras|camera', 'Cameras', '摄像头'], ['មីក្រូហ្វូន|microphones|microphone', 'Microphones', '麦克风'],
  ['កាសស្តាប់|កាស|headphones|headphone|headsets|headset', 'Headphones', '耳机'], ['earphones|earphone|earbuds', 'Earphones', '入耳式耳机'], ['ឧបករណ៍បំពងសំឡេង|ធុងបាស|speakers|speaker', 'Speakers', '音箱'],
  ['ជើងទ្រទូរស័ព្ទ|ជើងទូរស័ព្ទ|phone holders|phone holder|phone stands|phone stand', 'Phone Holders', '手机支架'], ['ជើងទ្រ laptop|ជើងទម្រ laptop|laptop stands|laptop stand', 'Laptop Stands', '电脑支架'], ['ជើងទ្រ|ជើងទម្រ|stands|stand|holders|holder', 'Stands', '支架'],
  ['កង្ហារ laptop|កង្ហារត្រជាក់|cooling pads|cooling pad|coolers|cooler', 'Cooling Pads', '散热器'], ['កង្ហារ|fans|fan', 'Fans', '风扇'], ['usb flash|flash drives|flash drive|ហ្វ្លាស', 'Flash Drives', 'U盘'], ['កាតមេម៉ូរី|memory cards|memory card', 'Memory Cards', '存储卡'], ['ហាតឌីស|hard disks|hard disk|hard drives|hard drive', 'Hard Drives', '硬盘'],
  ['ទឹកលាង|ទឹកសម្អាត|ទឹកជូត', 'Cleaning Liquid', '清洁液'], ['សម្ភារសម្អាត|cleaning kits|cleaning kit|cleaner', 'Cleaning Kits', '清洁套装'], ['ក្រណាត់ជូត|ក្រណាត់', 'Cleaning Cloths', '清洁布'], ['កន្ត្រៃ|scissors', 'Scissors', '剪刀'], ['កាវ|ស្កុតជាប់', 'Adhesive', '胶'], ['ឧបករណ៍|tools|tool', 'Tools', '工具'],
  ['ភ្លើង led|ភ្លើង|lights|light', 'Lights', '灯'], ['ម៉ូនីទ័រ|អេក្រង់|monitors|monitor', 'Monitors', '显示器'], ['ព្រីនទ័រ|ម៉ាស៊ីនព្រីន|printers|printer', 'Printers', '打印机'], ['រ៉ោតទ័រ|routers|router', 'Routers', '路由器'], ['ឧបករណ៍លេងហ្គេម|controllers|controller|joystick', 'Game Controllers', '游戏手柄'],
  ['ទូរស័ព្ទ|phones|phone', 'Phone', '手机'], ['កុំព្យូទ័រយួរដៃ|laptops|laptop', 'Laptop', '笔记本电脑'], ['កុំព្យូទ័រ|computers|computer', 'Computer', '电脑'], ['នាឡិកា|smartwatch|watch', 'Watch', '手表'],
  ['ការពារ', 'Protective', '保护'], ['ឥតខ្សែ|wireless', 'Wireless', '无线'], ['មានខ្សែ|wired', 'Wired', '有线'], ['ហ្គេម|gaming', 'Gaming', '游戏'], ['ថ្មី', 'New', '新款'], ['ប្រើរួច|មួយទឹក', 'Used', '二手'], ['លក់ដាច់', 'Best-selling', '热销'], ['បញ្ចុះតម្លៃ', 'Discounted', '特价'], ['ដើម|original', 'Original', '原装'], ['ធំ', 'Large', '大号'], ['តូច', 'Small', '小号'],
  ['កាដូ', 'Gifts', '礼品'], ['ផ្សេងៗ|ផ្សេងទៀត|others|other', 'Other', '其他'], ['ទំនិញ|ផលិតផល|products|product', 'Products', '商品'], ['និង|and', '&', '和']
];
const SHOP_WORD_LIST = SHOP_WORDS.flatMap(([words, en, zh]) => words.split('|').map(word => ({ word: searchText(word), en, zh }))).sort((a, b) => b.word.length - a.word.length);
// '' = not everything is known.
function shopWordsIn(name, locale) {
  const text = searchText(name), key = locale === 'en' ? 'en' : 'zh', parts = [];
  if (!text || locale === 'km') return '';
  // A name in Latin letters already reads well in English.
  if (locale === 'en' && !/[\u1780-\u17ff]/.test(text)) return String(name).trim();
  let rest = text;
  while (rest) {
    const hit = SHOP_WORD_LIST.find(({ word }) => rest.startsWith(word) && (/[^a-z0-9]$/.test(word) || !/^[a-z0-9]/.test(rest.slice(word.length))));
    if (hit) { parts.push({ text: hit[key], known: true }); rest = rest.slice(hit.word.length).trimStart(); continue; }
    const plain = /^[^\s\u1780-\u17ff]+/.exec(rest);   // a brand, a size, a model
    if (!plain) return '';
    const last = parts.at(-1);   // «USB-C» stays one word
    if (last && !last.known) last.text += ' ' + plain[0]; else parts.push({ text: plain[0], known: false });
    rest = rest.slice(plain[0].length).trimStart();
  }
  if (!parts.some(part => part.known)) return '';
  // Brands and sizes as the Admin wrote them.
  parts.filter(part => !part.known).forEach(part => { const own = new RegExp(part.text.split(' ').map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[^\\p{L}\\p{N}]+'), 'iu').exec(String(name)); if (own) part.text = own[0]; });
  // Khmer puts the thing first and what kind it is after it; English and Chinese the other way round. «A និង B» stays in order.
  if (/^[\u1780-\u17ff]/.test(text)) { const and = parts.findIndex(part => part.text === '&' || part.text === '和'); if (and < 0) parts.reverse(); else parts.splice(0, parts.length, ...parts.slice(0, and).reverse(), parts[and], ...parts.slice(and + 1).reverse()); }
  return parts.map(part => part.text).join(' ').replace(/([\u4e00-\u9fff]) (?=[\u4e00-\u9fff])/g, '$1');
}
// `value` = the built-in category a name stands for: its own translation is better than none.
function shopNameText(name, value = '', locale = window.SiteI18n?.locale || 'km') {
  const own = String(name || '').trim();
  if (!own || locale === 'km') return own;
  const ready = marketplaceUiTextForLocale(own, locale);
  if (ready !== own) return ready;
  const words = shopWordsIn(own, locale);
  if (words) return words;
  const slug = value && getMarketplaceSubcategories('computer_accessories').find(row => row.value === value)?.slug;
  return slug && POST_GUESSES.find(([place]) => place === slug)?.[1].test(searchText(own)) ? marketplaceUiTextForLocale(value, locale) : own;
}
// The category whose word comes first in the name: «កាបូបដាក់ Mouse» is a bag. '' = nothing known.
function guessPostSubcategory(title) {
  const text = searchText(title), rows = getMarketplaceSubcategories('computer_accessories').filter(row => !adminRemoved.has(row.value));
  let best = null;
  const note = (row, at, size) => { if (row && at >= 0 && (!best || at < best.at || at === best.at && size > best.size)) best = { value: row.value, at, size }; };
  POST_GUESSES.forEach(([slug, words]) => { const hit = words.exec(text); if (hit) note(rows.find(row => row.slug === slug), hit.index, hit[0].length); });
  // The Admin's own names count too.
  rows.forEach(row => { const name = searchText(window.HoutlySignboard?.typedCategoryName?.(row.value) || (row.slug.startsWith('c-') ? row.value : '')); if (name.length > 2) note(row, /^[a-z0-9 ]+$/.test(name) ? (' ' + text + ' ').indexOf(' ' + name + ' ') : text.indexOf(name), name.length); });
  return best?.value || '';
}
// The longest word of a list that stands in the name; Khmer has no spaces between words.
function guessPostWord(title, words) {
  const text = ' ' + searchText(title) + ' ';
  // «Black» in the name picks «ខ្មៅ».
  return words.filter(word => [word, marketplaceUiTextForLocale(word, 'en')].some(form => { const own = searchText(form); return own.length > 1 && text.includes(/^[a-z0-9 ]+$/.test(own) ? ' ' + own + ' ' : own); })).sort((a, b) => b.length - a.length)[0] || '';
}
let postAuto = {}, postAutoWriting = false;
const postAutoInput = key => key === 'sub' ? $('productSubcategory') : key === 'type' ? $('productDetailType') : $('productSpecificationFields').querySelector('input:not([type="hidden"])[data-listing-spec="' + key + '"]');
function markPostAuto() {
  ['sub', 'type', 'brand', 'connectivity', 'color'].forEach(key => {
    const input = postAutoInput(key), label = input?.closest('label')?.querySelector('.label'), on = Boolean(input?.value && input.value === postAuto[key]);
    if (!label) return;
    const mark = label.querySelector('.pf-auto');
    if (on && !mark) label.insertAdjacentHTML('beforeend', '<em class="pf-auto">' + esc(marketplaceUiText('ស្វ័យប្រវត្តិ')) + '</em>'); else if (!on) mark?.remove();
  });
}
function fillPostFromTitle() {
  const form = $('productForm'), title = $('productTitle').value.trim();
  if ($('productCategory').value !== 'computer_accessories' || form.dataset.restoringPostingDraft === 'true' || isScreenForm()) return;
  const put = (key, value) => {
    const input = postAutoInput(key);
    if (!input || input.value === value || input.value && input.value !== postAuto[key]) return false;
    if (!value && !postAuto[key]) return false;
    input.value = value; postAuto[key] = value;
    return true;
  };
  postAutoWriting = true;
  try {
    if (!isSkinForm()) {
      const sub = guessPostSubcategory(title);
      // A new post named «ស្កុត…» belongs in the skin form; choosing the form by hand settles it.
      if (sub === PRODUCT_SKIN_SUBCATEGORY) {
        if (!$('editProductId').value && !postAuto.kindChosen && (!$('productSubcategory').value || $('productSubcategory').value === postAuto.sub)) { setProductFormKind('skin'); postAuto.kind = true; }
      } else if (put('sub', sub)) renderProductTypeOptions('computer_accessories', '');
      const type = $('productSubcategory').value ? productTypeOf({ title, category: 'computer_accessories' }, $('productSubcategory').value) : '';
      if ((type === '' || [...$('productDetailType').options].some(option => option.value === type)) && put('type', type)) renderProductSpecFields('computer_accessories');
    } else if (postAuto.kind && guessPostSubcategory(title) !== PRODUCT_SKIN_SUBCATEGORY) { postAuto.kind = false; setProductFormKind('product'); postAutoWriting = false; fillPostFromTitle(); return; }
    ['brand', 'connectivity', 'color'].forEach(key => { if (put(key, guessPostWord(title, postList(key).map(String)))) postAutoInput(key).dispatchEvent(new Event('change', { bubbles: true })); });
  } finally { postAutoWriting = false; }
  markPostAuto();
}
function bindPostAuto() {
  let wait = 0;
  $('productTitle').addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(fillPostFromTitle, 300); });
  $('productTitle').addEventListener('change', () => { clearTimeout(wait); fillPostFromTitle(); });
  // A box changed by hand is the Admin's from now on.
  const byHand = event => {
    if (postAutoWriting || event.target === $('productTitle')) return;
    ['sub', 'type', 'brand', 'connectivity', 'color'].forEach(key => { if (event.target === postAutoInput(key)) postAuto[key] = undefined; });
    markPostAuto();
  };
  $('productForm').addEventListener('change', byHand); $('productForm').addEventListener('input', byHand);
}
function collectListingSpecs(form, extraFields) {
  const specs = {};
  for (const input of form.querySelectorAll('[data-listing-spec]')) {
    const value = String(input.value || '').trim();
    if (value) specs[input.dataset.listingSpec] = value;
  }
  return specs;
}

// New posts have two kinds: 'product' and 'skin' (skins have a fixed category, so the form asks less).
async function renderProductForm(product = null, kind = 'product') {
  if (!requireLogin()) return;
  if (!can(product ? 'edit' : 'post')) { toast('មានតែ Admin Houtly ប៉ុណ្ណោះដែលអាចប្រកាសផលិតផលបាន។', 'error'); return; }
  const form = $('productForm'), modal = $('productFormModal');
  const draftKey = postingDraftStorageKey('product', form, product?.id || newPostKey(kind));
  if (modal.dataset.postingDraftKey === draftKey) { openModal('productFormModal'); return; }
  modal.dataset.postingDraftKey = draftKey;
  const editedSub = product ? product.subcategory || product.listing_details?.subcategory || ownMarketplaceSubcategory(product) : '';
  modal.dataset.kind = product ? 'edit' : kind;
  modal.dataset.form = product ? (editedSub === PRODUCT_SKIN_SUBCATEGORY ? 'skin' : editedSub && editedSub === screenSubcategory() ? 'screen' : 'product') : kind;
  postFieldsEditing = false; postListEditing = ''; postAuto = {}; markPostAuto();
  revokeProductImagePreviews();
  state.selectedProductImages = [];
  $('productForm').reset();
  $('productLocation').value = product ? normalizeKhLocation(product.location) : 'ភ្នំពេញ';
  ['Province','District','Commune','Village'].forEach(level => { const field = $('product' + level + 'Code'); if (field) field.value = ''; });
  if (!product && $('productProvinceCode')) $('productProvinceCode').value = '12'; // Phnom Penh (the shop)
  $('productSpecificationFields').innerHTML = '';
  $('editProductId').value = product?.id || '';
  if ($('productOriginalPrice')) $('productOriginalPrice').value = '';
  $('productFormTitle').textContent = product ? 'កែទំនិញ' : 'ផុសទំនិញថ្មី';
  if (product) {
    $('productTitle').value = product.title;
    $('productPrice').value = product.price;
    if ($('productOriginalPrice')) $('productOriginalPrice').value = product.original_price ?? '';
    $('productCategory').value = product.category;
    $('productLocation').value = normalizeKhLocation(product.location);
    $('productCondition').value = product.condition || 'ប្រើរួចស្អាត';
    if ($('productStock')) $('productStock').value = isInStock(product.stock) ? '1' : '0';
    // one stock box: empty = in stock, 0 = sold out (an out-of-stock product without a count shows 0)
    if ($('productStockQuantity')) $('productStockQuantity').value = stockQuantityOf(product) ?? (isInStock(product.stock) ? '' : '0');
    // no location picker on Houtly: keep the saved place codes so saving does not clear them
    ['province','district','commune','village'].forEach(level => { const field = $('product' + level[0].toUpperCase() + level.slice(1) + 'Code'); if (field) field.value = product.listing_details?.[level + '_code'] || ''; });
    state.productFormTags = productTagsOf(product).slice(0, PRODUCT_TAG_LIMIT);
    $('productYoutubeVideoUrl').value = product.youtube_video_url || '';
    const mapField = $('productForm').elements.google_map_url;
    if (mapField) mapField.value = product.specifications?.google_map_url || '';
    const desc = productDescriptionParts(product);
    $('productShortDesc').value = desc.short;
    $('productDescription').value = desc.full;
    state.selectedProductImages = (product.product_images || []).filter((item) => item.image_url)
      .slice().sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0))
      .map((item) => ({ kind: 'existing', id: item.id, image_url: item.image_url }));
  }
  if (!product) {
    state.productFormTags = [];
    $('productCategory').value = 'computer_accessories';
    $('productCondition').value = 'ថ្មី ១០០%';
  }
  // Other main categories are only met when an old product is edited.
  const accessories = $('productCategory').value === 'computer_accessories';
  $('productCategoryRow').hidden = accessories; $('productKind').hidden = !accessories;
  $('productSaveNext').hidden = Boolean(product); $('postViaTelegram').hidden = true;
  if (!product) void api('/api/admin/post-bot', { silent: true }).then(({ data }) => { state.postBot = data; $('postViaTelegram').hidden = !data?.configured || Boolean($('editProductId').value); }).catch(() => {});
  if (isSkinForm() || isScreenForm()) setProductFormKind($('productFormModal').dataset.form);
  else { renderProductTaxonomy($('productCategory').value); if (accessories) setProductFormKind('product'); }
  if (product) {
    // Restore the saved sub-category and type when editing.
    const sub = editedSub;
    if (sub) { if (![...$('productSubcategory').options].some(o => o.value === sub)) $('productSubcategory').insertAdjacentHTML('beforeend', '<option value="' + esc(sub) + '">' + esc(sub) + '</option>'); $('productSubcategory').value = sub; }
    renderProductTypeOptions($('productCategory').value, productTypeOf(product, sub));
    // Put the saved specs back, so saving the edit does not wipe them.
    const savedSpecs = normalizedProductSpecs(product);
    $('productSpecificationFields').querySelectorAll('[data-listing-spec]').forEach(input => {
      const value = savedSpecs[input.dataset.listingSpec];
      if (value != null && typeof value !== 'object') input.value = String(value);
    });
    // Details whose field is not shown here are kept as they are.
    if (accessories) Object.entries(savedSpecs).forEach(([key, value]) => {
      if (value == null || typeof value === 'object' || !String(value).trim() || /^spec_|^google_map_url$/.test(key) || $('productSpecificationFields').querySelector('[data-listing-spec="' + CSS.escape(key) + '"]')) return;
      $('productSpecificationFields').insertAdjacentHTML('beforeend', '<input type="hidden" data-listing-spec="' + esc(key) + '" value="' + esc(String(value)) + '">');
    });
    if (isScreenForm()) fillScreenForm(product);
  }
  const draft = readPostingDraft('product', form);
  if (draft) {
    await restorePostingDraft(form, 'product', draft, { skipLocation: true });
    showPostingDraftRestoreNotice(draft, 'product');
  } else {
    renderProductImageAlbum();
    updateShortDescriptionCounter();
    updateProductYoutubePreview();
  }
  syncSkinDescription();
  syncScreenFields();
  updatePostingDraftClearButton(form, 'product');
  openModal('productFormModal');
  await finishPostingFormLocation(form, draft, product?.location || '');
}

function shortDescriptionLineMaxWidth() {
  const cards = Array.from(document.querySelectorAll('.cd'));
  const card = cards.find((item) => item.getClientRects().length);
  if (card) {
    const body = card.querySelector('.cb');
    const description = card.querySelector('.cd-description');
    if (description?.clientWidth) return description.clientWidth;
    if (body?.clientWidth) {
      const style = getComputedStyle(body);
      return Math.max(80, body.clientWidth - parseFloat(style.paddingLeft || 0) - parseFloat(style.paddingRight || 0));
    }
  }
  // Fallback to the minimum desktop product-card width minus its content padding.
  return 150;
}

function shortDescriptionGraphemes(value) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter('km', { granularity: 'grapheme' }).segment(value), (part) => part.segment);
  }
  return Array.from(value);
}

function fitShortDescriptionLines(value, maxWidth) {
  const field = $('productShortDesc');
  const style = field ? getComputedStyle(field) : null;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const cardDescription = document.querySelector('.cd .cd-description');
  const cardStyle = cardDescription ? getComputedStyle(cardDescription) : null;
  context.font = cardStyle?.font || '11px "Kantumruy Pro", "Noto Sans Khmer", sans-serif';
  const lines = String(value || '').replace(/\r/g, '').split('\n').slice(0, 3);
  return lines.map((line) => {
    const parts = shortDescriptionGraphemes(line);
    let result = '';
    for (const part of parts) {
      if (context.measureText(result + part).width > maxWidth) break;
      result += part;
    }
    return result;
  }).join('\n');
}

function updateShortDescriptionCounter() {
  const field = $('productShortDesc');
  const counter = $('productShortDescCount');
  if (!field || !counter) return;
  const previous = field.value;
  const caret = field.selectionStart ?? previous.length;
  const fitted = fitShortDescriptionLines(previous, shortDescriptionLineMaxWidth());
  if (fitted !== previous) {
    field.value = fitted;
    const nextCaret = Math.min(caret, fitted.length);
    field.setSelectionRange(nextCaret, nextCaret);
  }
  const lines = field.value.split('\n');
  const graphemeCounts = lines.map((line) => shortDescriptionGraphemes(line).length);
  counter.textContent = `៣ បន្ទាត់ · ${graphemeCounts.map((count, index) => `បន្ទាត់ ${index + 1}: ${count}`).join(' / ')} · កំណត់តាមទំហំកាត`;
}











async function loadAdminImageWatermark() {
  try {
    const result = await api('/api/admin/image-watermark');
    const value = result.data || {};
    $('imageWatermarkEnabled').checked = value.enabled !== false;
    $('imageWatermarkText').value = value.text || 'Houtly';
    $('imageWatermarkFontSize').value = value.fontSize || 72;
    $('imageWatermarkColor').value = value.color || '#e5e7eb';
    $('imageWatermarkOpacity').value = Math.round((value.opacity || 0.22) * 100);
    window.imageWatermarkPosition = { x: Number.isFinite(Number(value.x)) ? Number(value.x) : 50, y: Number.isFinite(Number(value.y)) ? Number(value.y) : 50 };
    syncImageWatermarkPreview();
    imageWatermarkDirty = false;
  } catch (error) { toast(error.message || 'មិនអាចផ្ទុកការកំណត់ Watermark បានទេ។', 'error'); }
}
function syncImageWatermarkPreview() {
  const marker = $('imageWatermarkPreviewText'), stage = $('imageWatermarkPreview');
  if (!marker || !stage) return;
  const position = window.imageWatermarkPosition || { x: 50, y: 50 };
  const sampleImage = $('imageWatermarkPreviewImage');
  const homeProductImage = (Array.isArray(state.products) ? state.products : []).map(productImage).find(Boolean)
    || document.querySelector('#productGrid .cd-main, #view-home .cd-main')?.currentSrc
    || document.querySelector('#productGrid .cd-main, #view-home .cd-main')?.src
    || '';
  if (sampleImage && homeProductImage && sampleImage.dataset.source !== homeProductImage) {
    sampleImage.src = homeProductImage;
    sampleImage.dataset.source = homeProductImage;
  }
  marker.textContent = $('imageWatermarkText')?.value || 'Houtly';
  marker.style.left = position.x + '%'; marker.style.top = position.y + '%';
  const configuredSize = Math.max(8, Number($('imageWatermarkFontSize')?.value) || 72);
  const stageRect = stage.getBoundingClientRect();
  const imageWidth = sampleImage?.naturalWidth || 0, imageHeight = sampleImage?.naturalHeight || 0;
  const imageScale = imageWidth && imageHeight
    ? Math.max(stageRect.width / imageWidth, stageRect.height / imageHeight)
    : 1;
  const previewFontSize = imageWidth && imageHeight
    ? configuredSize * Math.min(imageWidth, imageHeight) / 1440 * imageScale
    : configuredSize * Math.min(stageRect.width, stageRect.height) / 1440;
  marker.style.fontSize = Math.max(1, previewFontSize) + 'px';
  if (sampleImage && !sampleImage.dataset.watermarkLoadBound) {
    sampleImage.dataset.watermarkLoadBound = 'true';
    sampleImage.addEventListener('load', syncImageWatermarkPreview);
  }
  marker.style.color = $('imageWatermarkColor')?.value || '#ffffff';
  marker.style.textShadow = 'none';
  marker.style.fontWeight = '700';
  const opacity = Math.max(3, Number($('imageWatermarkOpacity')?.value) || 12);
  marker.style.opacity = String(opacity / 100);
  if ($('imageWatermarkOpacityValue')) $('imageWatermarkOpacityValue').textContent = opacity + '%';
  if ($('imageWatermarkPosition')) $('imageWatermarkPosition').textContent = 'X: ' + Math.round(position.x) + '% · Y: ' + Math.round(position.y) + '%';
  const enabled = $('imageWatermarkEnabled')?.checked !== false;
  marker.style.display = enabled ? '' : 'none';
  // No product photo yet (Admin opened directly): show a dark sample so the light watermark stays visible.
  stage.classList.toggle('is-sample', !sampleImage?.getAttribute('src'));
  // Watermark off: the other fields are dimmed and locked, so it is clear they do nothing.
  $('adminImageWatermarkPanel')?.classList.toggle('is-off', !enabled);
  ['imageWatermarkText', 'imageWatermarkFontSize', 'imageWatermarkColor', 'imageWatermarkOpacity'].forEach(id => { const f = $(id); if (f) f.disabled = !enabled; });
  marker.tabIndex = enabled ? 0 : -1;
  marker.setAttribute('aria-valuetext', 'X ' + Math.round(position.x) + '%, Y ' + Math.round(position.y) + '%');
}
// Unsaved edits in the Admin «Watermark» panel (asked before leaving the panel).
let imageWatermarkDirty = false;
function bindImageWatermarkControls() {
  const stage = $('imageWatermarkPreview'), marker = $('imageWatermarkPreviewText');
  if (!stage || !marker || stage.dataset.bound) return;
  stage.dataset.bound = 'true';
  syncImageWatermarkPreview();
  // The panel is hidden when this runs, so the preview is sized again whenever it gets its real size.
  if (window.ResizeObserver) new ResizeObserver(() => syncImageWatermarkPreview()).observe(stage);
  ['imageWatermarkText','imageWatermarkFontSize','imageWatermarkColor','imageWatermarkOpacity','imageWatermarkEnabled'].forEach(id => $(id)?.addEventListener('input', () => { imageWatermarkDirty = true; syncImageWatermarkPreview(); }));
  $('imageWatermarkEnabled')?.addEventListener('change', () => { imageWatermarkDirty = true; syncImageWatermarkPreview(); });
  // Arrow keys move the watermark (1% a press, 5% with Shift).
  marker.addEventListener('keydown', event => {
    const step = event.shiftKey ? 5 : 1, d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
    if (!d) return;
    event.preventDefault();
    const p = window.imageWatermarkPosition || { x: 50, y: 50 };
    window.imageWatermarkPosition = { x: Math.min(100, Math.max(0, p.x + d[0])), y: Math.min(100, Math.max(0, p.y + d[1])) };
    imageWatermarkDirty = true; syncImageWatermarkPreview();
  });
  let dragging = false;
  marker.addEventListener('pointerdown', event => { dragging = true; marker.setPointerCapture(event.pointerId); event.preventDefault(); });
  marker.addEventListener('pointermove', event => {
    if (!dragging) return;
    const rect = stage.getBoundingClientRect();
    window.imageWatermarkPosition = { x: Math.min(100, Math.max(0, (event.clientX - rect.left) / rect.width * 100)), y: Math.min(100, Math.max(0, (event.clientY - rect.top) / rect.height * 100)) };
    imageWatermarkDirty = true; syncImageWatermarkPreview();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(name => marker.addEventListener(name, () => { dragging = false; }));
  $('saveImageWatermark')?.addEventListener('click', async event => {
    const button = event.currentTarget;
    if (button.classList.contains('ux-busy')) return;
    const textField = $('imageWatermarkText'), sizeField = $('imageWatermarkFontSize');
    const text = String(textField?.value || '').trim();
    const fontSize = Number(sizeField?.value);
    // Same limits as the server, checked here first so the Admin gets a clear Khmer message.
    if (!text) { textField?.setAttribute('aria-invalid', 'true'); textField?.focus(); toast('សូមបញ្ចូលអក្សរ Watermark។', 'error'); return; }
    if (!Number.isFinite(fontSize) || fontSize < 8 || fontSize > 96) { sizeField?.setAttribute('aria-invalid', 'true'); sizeField?.focus(); toast('ទំហំអក្សរត្រូវនៅចន្លោះ 8 ដល់ 96។', 'error'); return; }
    textField?.removeAttribute('aria-invalid'); sizeField?.removeAttribute('aria-invalid');
    const position = window.imageWatermarkPosition || { x: 50, y: 50 };
    const opacity = Math.min(50, Math.max(3, Number($('imageWatermarkOpacity')?.value) || 22)) / 100;
    const payload = { enabled: Boolean($('imageWatermarkEnabled')?.checked), text, fontSize: Math.round(fontSize), color: $('imageWatermarkColor')?.value || '#ffffff', opacity, x: position.x, y: position.y };
    const busy = uxBusy(button);
    try {
      await api('/api/admin/image-watermark', { method: 'PATCH', body: JSON.stringify(payload) });
      imageWatermarkDirty = false; uxDone(busy, true); toast('បានរក្សាទុក Watermark ជោគជ័យ។');
    } catch (error) { uxDone(busy, false); toast(error.message || 'មិនអាចរក្សាទុក Watermark បានទេ។', 'error'); }
  });
}

// ===== Admin page: one section at a time (sidebar on PC, icon tabs on phone) =====
const ADMIN_PANEL_TITLES = { orders: 'ការបញ្ជាទិញ', products: 'គ្រប់គ្រងទំនិញ', settings: 'ការកំណត់', system: 'ស្ថានភាពប្រព័ន្ធ', moderation: 'ពិនិត្យការផុស', applications: 'ពាក្យស្នើសុំអ្នកលក់', shop: 'ហាងផ្លូវការ', safety: 'ការណែនាំសុវត្ថិភាព' };
function switchAdminPanel(key) {
  // Panels taken out of the menu (owner 2026-12-21): posts review, seller requests, official shop, safety tips.
  if (['moderation', 'applications', 'shop', 'safety'].includes(key)) key = 'products';
  if (!canOpenPanel(key)) key = ['orders', 'products', 'settings'].find(canOpenPanel) || 'none';
  if (!ADMIN_PANEL_TITLES[key] && isAdmin()) key = 'system';
  state.adminPanel = key;
  document.querySelectorAll('#view-admin [data-admin-panel]').forEach(panel => {
    const show = panel.dataset.adminPanel === key;
    if (show && panel.hidden) uxIn(panel);
    panel.hidden = !show;
    panel.setAttribute('aria-hidden', show ? 'false' : 'true');
    panel.classList.toggle('is-active', show);
  });
  document.querySelectorAll('#view-admin [data-admin-go]').forEach(b => b.classList.toggle('is-active', b.dataset.adminGo === key));
  const title = $('adminPageTitle'); if (title) title.textContent = ADMIN_PANEL_TITLES[key] || 'ផ្ទាំងអ្នកគ្រប់គ្រង';
  document.querySelector('#view-admin .ad-tabs [data-admin-go="' + key + '"]')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  if (key === 'orders') window.HoutlyOrders?.open();
  if (key === 'products') void loadAdminProducts();
  if (key === 'settings') window.HoutlySettings?.open();
}
document.addEventListener('click', event => {
  const go = event.target.closest?.('#view-admin [data-admin-go]');
  if (!go) return;
  if (state.adminPanel === 'settings' && imageWatermarkDirty && go.dataset.adminGo !== 'settings') {
    event.preventDefault();
    void window.HoutlySettings.leave().then(left => { if (left) go.click(); });
    return;
  }
  switchAdminPanel(go.dataset.adminGo);
  if (isStaff() && state.adminLoadedFor !== state.session?.user?.id) void renderAdmin();
});
document.addEventListener('input', event => {
  if (event.target?.id !== 'adminAppSearch') return;
  state.adminAppQuery = event.target.value;
});


function syncReportsBadge(n) {
  ['adminReportsBadge', 'adminReportsBadgeTab'].forEach(id => { const b = $(id); if (b) { b.textContent = n > 99 ? '99+' : String(n || ''); b.hidden = !n; } });
}

async function renderAdmin() {
  if (!isStaff()) return;
  state.adminLoadedFor = state.session?.user?.id;
  const meName = profileName();
  if ($('adminMeName')) $('adminMeName').textContent = meName;
  document.querySelectorAll('[data-admin-me-name]').forEach(n => { n.textContent = meName; });
  switchAdminPanel(state.adminPanel || 'products');
  if (can('settings')) loadAdminImageWatermark();
  if (!isAdmin()) return;  // the rest is system and retired panels
  api('/api/admin/moderation/reports').then(res => syncReportsBadge(res.total || 0)).catch(() => {});
  $('maintenanceToggle').checked = state.maintenanceMode;
  $('maintenanceMessageInput').value = state.maintenanceMessage;
  if ($('buyerSafetyTipsInput')) $('buyerSafetyTipsInput').value = buyerSafetyTips().join('\n');
  loadAdminImageWatermark();

  // All Admin sections are regular panels; edit forms use their own focused dialogs.
  // First load: shimmer skeleton on the counters and the list instead of «0» / an empty list.
  if (!state.adminVendors) {
    ['adminPendingCount', 'adminApprovedCount', 'adminRejectedCount'].forEach(id => { const n = $(id); if (n) n.innerHTML = '<span class="skeleton ad-sk-num"></span>'; });
    const list = $('adminApplications');
    if (list) list.innerHTML = '<div class="ad-loading" role="status" aria-label="កំពុងផ្ទុក...">' + '<span class="skeleton"></span>'.repeat(3) + '</div>';
  }
  try {
    const res = await api('/api/admin/vendors');
    const vendors = res.data || [];
    $('adminPendingCount').textContent = vendors.filter((v) => v.status === 'pending' && v.docs_ready).length;
    $('adminApprovedCount').textContent = vendors.filter((v) => v.status === 'approved').length;
    $('adminRejectedCount').textContent = vendors.filter((v) => ['rejected', 'blocked'].includes(v.status)).length;
    state.adminVendors = vendors;
    document.querySelectorAll('[data-admin-pending-badge]').forEach(badge => { const n = vendors.filter(v => v.status === 'pending' && v.docs_ready).length; badge.textContent = n; badge.hidden = !n; });
  } catch (e) {
    const message = e?.message || 'មិនអាចផ្ទុកទិន្នន័យអ្នកគ្រប់គ្រងបានទេ។';
    const applications = $('adminApplications');
    if (applications) applications.innerHTML = '<p class="ad-empty is-error">' + esc(message) + '</p>';
    ['adminPendingCount', 'adminApprovedCount', 'adminRejectedCount'].forEach(id => { const n = $(id); if (n?.querySelector('.skeleton')) n.textContent = '—'; });
    state.adminLoadedFor = null;
    toast('មិនអាចផ្ទុកអ្នកគ្រប់គ្រង៖ ' + message, 'error');
  }
}

/* --------------------------------------------------------------------------
   12. Unified Buyer / Seller Chat System
   -------------------------------------------------------------------------- */



// Telegram-style helpers: date chips, list times and initial avatars (site theme colours).
function chatDayKey(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
}
function chatDayLabel(value) {
  const key = chatDayKey(value);
  if (!key) return '';
  const today = new Date();
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  if (key === chatDayKey(today)) return 'ថ្ងៃនេះ';
  if (key === chatDayKey(yesterday)) return 'ម្សិលមិញ';
  const d = new Date(value);
  return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
}
function chatListTime(value) {
  const d = new Date(value);
  if (!value || Number.isNaN(d.getTime())) return '';
  const label = chatDayLabel(value);
  if (label === 'ថ្ងៃនេះ') return d.toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit' });
  if (label === 'ម្សិលមិញ') return label;
  return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');
}
function chatAvatarHtml(name, url, key, extraClass = '') {
  const label = String(name || '').trim();
  if (url) return `<span class="tg-av ${extraClass}"><img src="${esc(url)}" alt="${esc(label)}" loading="lazy"></span>`;
  const initials = label.replace(/\(.*?\)/g, '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(word => [...word][0]).join('').toUpperCase();
  return `<span class="tg-av ${extraClass}" aria-hidden="true">${esc(initials || '?')}</span>`;
}
















// Product card / pinned product in a chat: on phone the chat covers the whole screen,
// so close it first (same as the close button) and show the product like on PC.
// True when the category page already shows exactly this category / sub-category with no extra list filter.
function isCurrentCategorySelection(category, sub = 'all') {
  return document.querySelector('.view.active')?.id === 'view-category'
    && String(category) === String(state.activeCategory)
    && String(sub || 'all') === String(state.activeSubcategory || 'all')
    && !state.categoryUnsortedOnly && (state.activeDetailType || 'all') === 'all';
}






/* --------------------------------------------------------------------------
   13. Checkout, Telegram & Presence Helpers
   -------------------------------------------------------------------------- */
/* --------------------------------------------------------------------------
   Shopping cart: kept in this browser (localStorage), one line per product +
   option. The server re-checks every price and stock level at checkout
   (POST /api/orders already takes several items).
   -------------------------------------------------------------------------- */
const CART_KEY = 'houtly.cart.v1';
// The cart belongs to the signed-in account (kept per account on this device):
// signed out → empty cart; signing in again brings that account's cart back.
function cartStorageKey() {
  const userId = state.session?.user?.id;
  return userId ? CART_KEY + ':' + userId : null;
}
function loadCart() {
  const key = cartStorageKey();
  if (!key) return [];
  try {
    // A cart made before carts were per account moves to the first account that signs in here.
    const legacy = localStorage.getItem(CART_KEY);
    if (legacy && !localStorage.getItem(key)) localStorage.setItem(key, legacy);
    if (legacy) localStorage.removeItem(CART_KEY);
  } catch {}
  try { const rows = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(rows) ? rows.filter(row => row && row.product_id && row.quantity > 0) : []; }
  catch { return []; }
}
function saveCart(rows) {
  state.cart = rows;
  const key = cartStorageKey();
  if (key) { try { localStorage.setItem(key, JSON.stringify(rows)); } catch {} }
  updateCartCount();
  if ($('cartDrawer')?.classList.contains('open')) renderCart();
}
function cartLineKey(productId, variantId) { return String(productId) + ':' + String(variantId || ''); }
function updateCartCount() {
  const count = (state.cart || []).reduce((sum, row) => sum + row.quantity, 0);
  const grew = count > (state.uxCartCount ?? count);
  state.uxCartCount = count;
  document.querySelectorAll('[data-cart-count]').forEach(badge => { badge.hidden = count < 1; badge.textContent = count > 99 ? '99+' : String(count); if (grew) { badge.classList.remove('ux-pop'); void badge.offsetWidth; badge.classList.add('ux-pop'); const host = badge.parentElement; host?.classList.remove('ux-bump'); void host?.offsetWidth; host?.classList.add('ux-bump'); } });
  document.querySelectorAll('[data-home-side="cart"]').forEach(button => button.setAttribute('aria-label', marketplaceUiText('កន្ត្រកទំនិញ') + (count ? ' (' + count + ')' : '')));
}
function cartCountBadge() {
  const count = (state.cart || loadCart()).reduce((sum, row) => sum + (Number(row.quantity) || 0), 0);
  return `<b class="saved-count-badge" data-cart-count${count ? '' : ' hidden'}>${count > 99 ? '99+' : count}</b>`;
}
function addToCart(p, { variant = null, price = null, quantity = 1 } = {}) {
  if (!p?.id) return;
  if (!requireLogin()) return;
  const stockItem = variant || p;
  if (!isInStock(stockItem.stock, stockQuantityOf(stockItem))) { toast('ទំនិញនេះអស់ស្តុកហើយ។', 'warning'); return; }
  const rows = [...(state.cart || loadCart())];
  const key = cartLineKey(p.id, variant?.id);
  const existing = rows.find(row => cartLineKey(row.product_id, row.variant_id) === key);
  // Unlimited unless the seller entered a count.
  const left = stockQuantityOf(stockItem);
  const cap = left === null ? 99 : Math.min(99, left);
  if (existing) {
    if (existing.quantity >= cap) { toast('នៅសល់ត្រឹម ' + cap + ' ប៉ុណ្ណោះ។', 'warning'); return; }
    existing.quantity = Math.min(cap, existing.quantity + Math.max(1, Math.floor(quantity) || 1));
  } else {
    if (rows.length >= 50) { toast('កន្ត្រកអាចមានយ៉ាងច្រើន 50 មុខ។', 'warning'); return; }
    const v = p.vendors || p.vendor || {};
    rows.push({ product_id: p.id, variant_id: variant?.id || null, quantity: Math.min(cap, Math.max(1, Math.floor(quantity) || 1)), max: cap,
      title: p.title || '', variant_label: variant?.label || variant?.name || variant?.title || '',
      price: Number(price ?? (variant ? variant.price : p.price)) || 0, image: productImage(p) || '', store: v.store_name || '' });
  }
  saveCart(rows);
  toast('បានបញ្ចូលក្នុងកន្ត្រក');
}
function renderCart() {
  const rows = state.cart || [];
  const list = $('cartItems'); if (!list) return;
  const count = rows.reduce((sum, row) => sum + row.quantity, 0);
  $('cartHeadCount').textContent = count ? '(' + count + ')' : '';
  $('cartFoot').hidden = !rows.length;
  $('cartTotal').textContent = money(rows.reduce((sum, row) => sum + row.price * row.quantity, 0));
  list.innerHTML = rows.length ? rows.map(row => {
    const key = esc(cartLineKey(row.product_id, row.variant_id));
    return `<article class="cart-line" data-cart-line="${key}">
      <button type="button" class="cart-thumb" data-cart-open="${esc(row.product_id)}" aria-label="${esc(row.title)}">${row.image ? `<img src="${esc(row.image)}" alt="" loading="lazy">` : ic('image', 20)}</button>
      <div class="cart-info">
        <button type="button" class="cart-title" data-cart-open="${esc(row.product_id)}">${esc(row.title)}</button>
        ${row.variant_label ? `<small>${esc(row.variant_label)}</small>` : ''}${row.store ? `<small>${esc(row.store)}</small>` : ''}
        <div class="cart-row-bottom">
          <b>${money(row.price * row.quantity)}</b>
          <div class="cart-qty" role="group" aria-label="ចំនួន">
            <button type="button" data-cart-step="-1" data-cart-key="${key}" aria-label="បន្ថយ">${ic('minus', 18)}</button>
            <span>${row.quantity}</span>
            <button type="button" data-cart-step="1" data-cart-key="${key}" aria-label="បន្ថែម" ${row.quantity >= (row.max || 99) ? 'disabled' : ''}>${ic('plus', 18)}</button>
          </div>
        </div>
      </div>
      <button type="button" class="cart-remove" data-cart-remove="${key}" aria-label="ដកចេញ">${ic('trash', 16)}</button>
    </article>`;
  }).join('') : `<div class="cart-empty">${ic('cart', 34)}<b>កន្ត្រករបស់អ្នកនៅទទេ</b><p>ចុច "បញ្ចូលកន្ត្រក" នៅទំព័រផលិតផល ដើម្បីបន្ថែមទំនិញ។</p><button type="button" data-close-cart>បន្តទិញទំនិញ</button></div>`;
}
// ===== «បានមើលថ្មីៗ» (recently viewed, per account) =====
function recordRecentlyViewed(type, id) {
  if (!state.session || !id || !['product', 'real_estate'].includes(type)) return;
  void api('/api/recently-viewed', { method: 'POST', silent: true, body: JSON.stringify({ listing_type: type, id: String(id) }) }).catch(() => {});
}
function viewedDayGroup(iso) {
  const d = new Date(iso); if (Number.isNaN(d.getTime())) return 'មុននេះ';
  const start = new Date(); start.setHours(0, 0, 0, 0);
  if (d >= start) return 'ថ្ងៃនេះ';
  if (d >= new Date(start.getTime() - 86400000)) return 'ម្សិលមិញ';
  return 'មុននេះ';
}
function viewedPriceLabel(item) {
  if (item.listing_type === 'product') return money(item.price);
    const period = ({ daily: ' / ថ្ងៃ', monthly: ' / ខែ', yearly: ' / ឆ្នាំ' })[item.price_period] || '';
  return item.price_label == null ? 'ទាក់ទងសួរតម្លៃ' : money(item.price_label) + period;
}
function viewedRowMarkup(item) {
  const key = esc(item.listing_type) + ':' + esc(item.id);
  const time = viewedDayGroup(item.viewed_at) === 'ថ្ងៃនេះ'
    ? new Date(item.viewed_at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    : fmtDate(item.viewed_at);
  const sub = item.listing_type === 'product' ? (item.store_name || '') : [item.listing_subtitle, cardLocation(item.location)].filter(Boolean).join(' · ');
  const inStock = item.listing_type === 'product' && isInStock(item.stock, item.stock_quantity ?? null);
  let action = `<span class="viewed-go" aria-hidden="true">${ic('chevronRight', 18)}</span>`;
  // Vehicles are arranged by chat (no cart), like on the product page.
  if (item.listing_type === 'product' && !item.has_variants && item.category !== 'vehicles') {
    const inCart = (state.cart || []).some(row => String(row.product_id) === String(item.id));
    action = inCart
      ? `<button type="button" class="viewed-cart is-in" data-viewed-gocart aria-label="មានក្នុងកន្ត្រក · បើកកន្ត្រក">${ic('check', 15)}<span>មានក្នុងកន្ត្រក</span></button>`
      : inStock
        ? `<button type="button" class="viewed-cart" data-viewed-cart="${key}">${ic('cart', 15)}<span>បញ្ចូលកន្ត្រក</span></button>`
        : `<span class="viewed-out">អស់ស្តុក</span>`;
  }
  return `<article class="viewed-row" data-viewed-row="${key}">
    <button type="button" class="viewed-thumb" data-viewed-open="${key}" aria-label="${esc(item.title)}">${item.image_url ? `<img src="${esc(item.image_url)}" alt="" loading="lazy">` : ic(item.listing_type === 'real_estate' ? 'building' : 'image', 20)}</button>
    <button type="button" class="viewed-info" data-viewed-open="${key}">
      <b data-user-content>${esc(item.title)}</b>
      <span class="viewed-price">${esc(viewedPriceLabel(item))}</span>
      <small>${sub ? `<span data-user-content>${esc(sub)}</span> · ` : ''}${esc(time)}</small>
    </button>
    <div class="viewed-actions">${action}<button type="button" class="viewed-remove" data-viewed-remove="${key}" aria-label="ដកចេញ" title="ដកចេញ">${ic('x', 16)}</button></div>
  </article>`;
}
function renderViewedList() {
  const list = $('viewedList'); if (!list) return;
  const items = state.recentlyViewed || [];
  $('viewedHeadCount').textContent = items.length ? '(' + items.length + ')' : '';
  $('viewedFoot').hidden = !items.length;
  if (!items.length) {
    list.innerHTML = `<div class="viewed-empty">${ic('clock', 28)}<b>មិនទាន់មានអ្វីដែលបានមើលទេ។</b><small>ទំនិញ ការងារ និងអចលនទ្រព្យដែលអ្នកបើកមើល នឹងបង្ហាញនៅទីនេះ។</small></div>`;
    return;
  }
  const groups = ['ថ្ងៃនេះ', 'ម្សិលមិញ', 'មុននេះ'].map(name => [name, items.filter(item => viewedDayGroup(item.viewed_at) === name)]).filter(([, rows]) => rows.length);
  list.innerHTML = groups.map(([name, rows]) => `<section class="viewed-group"><h3>${name}</h3>${rows.map(viewedRowMarkup).join('')}</section>`).join('');
}
// «បានរក្សាទុក»: right-side panel like the cart (products, jobs, real estate).
async function openSavedDrawer() {
  if (!requireLogin()) return;
  if (accPanelOn()) { openAccPanel('saved'); return; }
  bindSavedDrawer();
  openModal('savedDrawer');
  const list = $('savedDrawerList');
  list.innerHTML = Array.from({ length: 4 }, () => '<div class="viewed-row is-loading"><span class="skeleton viewed-thumb"></span><span class="viewed-info"><span class="skeleton" style="width:70%;height:12px"></span><span class="skeleton" style="width:40%;height:10px"></span></span></div>').join('');
  await renderSavedDrawer();
}
async function renderSavedDrawer() {
  const list = $('savedDrawerList'); if (!list) return;
  try {
    const saved = await loadAllSaved();
    $('savedHeadCount').textContent = saved.length ? '(' + saved.length + ')' : '';
    list.innerHTML = saved.length ? saved.map(savedEntryCard).join('')
      : `<div class="viewed-empty">${ic('heart', 28)}<b>មិនទាន់មានអ្វីបានរក្សាទុកទេ</b><small>ចុច ♡ លើទំនិញ ការងារ ឬអចលនទ្រព្យ ដើម្បីរក្សាទុកនៅទីនេះ</small></div>`;
  } catch (error) { list.innerHTML = `<div class="viewed-empty"><small>${esc(error.message || 'មិនអាចផ្ទុកបានទេ')}</small></div>`; }
}
function bindSavedDrawer() {
  const drawer = $('savedDrawer'); if (!drawer || drawer.dataset.bound) return;
  drawer.dataset.bound = '1';
  drawer.addEventListener('click', async event => {
    if (event.target === drawer || event.target.closest('[data-close-saved]')) { closeModal('savedDrawer'); return; }
    const open = event.target.closest('[data-open-saved-id]');
    if (open) {
      closeModal('savedDrawer');
      if (open.dataset.openSavedType === 'product') void openProduct(open.dataset.openSavedId);
      return;
    }
    const remove = event.target.closest('[data-remove-saved-id]');
    if (remove) {
      await toggleSave(remove.dataset.removeSavedType, remove.dataset.removeSavedId, remove).catch(() => {});
      remove.closest('.saved-item')?.remove();
      const left = drawer.querySelectorAll('.saved-item').length;
      $('savedHeadCount').textContent = left ? '(' + left + ')' : '';
      if (!left) void renderSavedDrawer();
    }
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && drawer.classList.contains('open')) closeModal('savedDrawer'); });
}
async function openViewedDrawer() {
  if (!requireLogin()) return;
  if (accPanelOn()) { openAccPanel('viewed'); return; }
  openModal('viewedDrawer');
  const list = $('viewedList');
  if (!state.recentlyViewed) list.innerHTML = Array.from({ length: 4 }, () => '<div class="viewed-row is-loading"><span class="skeleton viewed-thumb"></span><span class="viewed-info"><span class="skeleton" style="width:70%;height:12px"></span><span class="skeleton" style="width:40%;height:10px"></span></span></div>').join('');
  else renderViewedList();
  try {
    const res = await api('/api/recently-viewed');
    state.recentlyViewed = res.data || [];
    renderViewedList();
  } catch (error) {
    list.innerHTML = `<div class="viewed-empty"><small>${esc(error.message || 'មិនអាចផ្ទុកបញ្ជីដែលបានមើលបានទេ។')}</small></div>`;
  }
}
function bindViewedDrawer() {
  const drawer = $('viewedDrawer'); if (!drawer || drawer.dataset.bound) return;
  drawer.dataset.bound = '1';
  const find = key => (state.recentlyViewed || []).find(item => item.listing_type + ':' + item.id === key);
  drawer.addEventListener('click', async event => {
    if (event.target === drawer || event.target.closest('[data-close-viewed]')) { closeModal('viewedDrawer'); return; }
    const open = event.target.closest('[data-viewed-open]');
    if (open) {
      const item = find(open.dataset.viewedOpen); if (!item) return;
      closeModal('viewedDrawer');
      if (item.listing_type === 'product') void openProduct(item.id);
      return;
    }
    const cart = event.target.closest('[data-viewed-cart]');
    if (cart) { const item = find(cart.dataset.viewedCart); if (item?.product) { addToCart(item.product); renderViewedList(); } return; }
    if (event.target.closest('[data-viewed-gocart]')) { closeModal('viewedDrawer'); openCart(); return; }
    const remove = event.target.closest('[data-viewed-remove]');
    if (remove) {
      const item = find(remove.dataset.viewedRemove); if (!item) return;
      state.recentlyViewed = state.recentlyViewed.filter(row => row !== item); renderViewedList();
      try { await api('/api/recently-viewed/' + encodeURIComponent(item.listing_type) + '/' + encodeURIComponent(item.id), { method: 'DELETE' }); }
      catch (error) { toast(error.message || 'មិនអាចដកចេញបានទេ។', 'error'); }
    }
  });
  $('viewedClear')?.addEventListener('click', () => void clearRecentlyViewed(renderViewedList));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && drawer.classList.contains('open')) closeModal('viewedDrawer'); });
  document.addEventListener('click', event => { if (event.target.closest('[data-open-viewed]')) { event.preventDefault(); if (ACC_PHONE.matches && requireLogin()) void openAccViewed(); else void openViewedDrawer(); } });
}

function openCart() { state.cart = loadCart(); renderCart(); openModal('cartDrawer'); }
function checkoutCart() {
  const rows = state.cart || [];
  if (!rows.length || !requireLogin()) return;
  closeModal('cartDrawer');
  openCheckoutForItems(rows);
}
// What is being bought, at the top of the checkout form: the first three, the rest behind «មើលទាំងអស់».
function renderCheckoutItems(rows, all = false) {
  const shown = all ? rows : rows.slice(0, 3);
  $('checkoutItems').innerHTML = shown.map(row => `<div class="co-item"><span class="co-pic">${row.image ? `<img src="${esc(row.image)}" alt="">` : ic('image', 20)}</span><span class="co-text"><b data-user-content>${esc(row.title)}</b>${row.variant_label ? `<small data-user-content>${esc(row.variant_label)}</small>` : ''}<small data-user-content>${money(row.price)} × ${Number(row.quantity) || 1}</small></span><strong data-user-content>${money(row.price * row.quantity)}</strong></div>`).join('')
    + (shown.length < rows.length ? `<button type="button" class="co-more"><span>មើលទាំងអស់</span> <span data-user-content>(${rows.length})</span></button>` : '');
  $('checkoutItems').querySelector('.co-more')?.addEventListener('click', () => renderCheckoutItems(rows, true));
}
function openCheckoutForItems(rows) {
  ensureCheckoutModal();
  renderCheckoutItems(rows);
  state.checkoutItems = rows.map(row => ({ ...row }));
  $('checkoutTotal').textContent = money(rows.reduce((sum, row) => sum + row.price * row.quantity, 0));
  $('checkoutName').value = profileName();
  $('checkoutPhone').value = state.me?.profile?.phone || '';
  $('checkoutForm').querySelector('[name="payment_method"][value="cash_on_delivery"]').checked = true;
  $('checkoutPaymentNote').hidden = true;
  if ($('checkoutNote')) $('checkoutNote').value = '';
  $('checkoutAddress').value = '';
  void fillCheckoutAddresses();
  openModal('checkoutModal');
}
function initCart() {
  bindViewedDrawer();
  state.cart = loadCart();
  updateCartCount();
  const drawer = $('cartDrawer');
  if (!drawer) return;
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer || event.target.closest('[data-close-cart]')) { closeModal('cartDrawer'); return; }
    const step = event.target.closest('[data-cart-step]');
    if (step) {
      const rows = (state.cart || []).map(row => ({ ...row }));
      const row = rows.find(r => cartLineKey(r.product_id, r.variant_id) === step.dataset.cartKey);
      if (!row) return;
      row.quantity = Math.max(1, Math.min(row.max || 99, row.quantity + Number(step.dataset.cartStep)));
      saveCart(rows); return;
    }
    const remove = event.target.closest('[data-cart-remove]');
    if (remove) { saveCart((state.cart || []).filter(r => cartLineKey(r.product_id, r.variant_id) !== remove.dataset.cartRemove)); return; }
    const open = event.target.closest('[data-cart-open]');
    if (open) { closeModal('cartDrawer'); setTimeout(() => void openProduct(open.dataset.cartOpen), 60); }  // after the panel's own Back step
  });
  $('cartCheckout')?.addEventListener('click', checkoutCart);
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && drawer.classList.contains('open')) closeModal('cartDrawer'); });
  window.addEventListener('storage', (event) => { if (event.key && event.key === cartStorageKey()) { state.cart = loadCart(); updateCartCount(); if (drawer.classList.contains('open')) renderCart(); } });
}

// After a successful order: its number and how long the delivery takes (Note.md 13.38).
function showOrderDone(orderId, paymentMethod) {
  $('orderDoneModal')?.remove();
  const wrap = document.createElement('div');
  wrap.id = 'orderDoneModal';
  wrap.className = 'modal';
  wrap.innerHTML = `<section class="modal-box od-box" role="dialog" aria-modal="true" aria-labelledby="orderDoneTitle">
    <span class="od-icon">${ic('checkcircle', 48)}</span>
    <h2 id="orderDoneTitle">បានបញ្ជាទិញជោគជ័យ!</h2>
    ${orderId ? `<p class="od-code"><span>លេខបញ្ជាទិញ</span> <b data-user-content>#${esc(String(orderId).slice(0, 8).toUpperCase())}</b></p>` : ''}
    ${paymentMethod === 'bank_transfer' ? '<p class="od-pay">ស្ថានភាពទូទាត់កំពុងរង់ចាំការផ្ទៀងផ្ទាត់។</p>' : ''}
    <div class="od-ship"><b>${ic('truck', 18)}<span>រយៈពេលដឹកជញ្ជូន</span></b>
      <p><span>ក្នុងក្រុង</span><strong>១ ថ្ងៃ</strong></p>
      <p><span>តាមបណ្តាលខេត្ត</span><strong>យូរបំផុត ២ ថ្ងៃ</strong></p>
      <small>អាស្រ័យលើម៉ោងធ្វើការ</small></div>
    <button type="button" class="od-main" data-od-orders>មើលការបញ្ជាទិញ</button>
    <button type="button" class="od-more" data-od-close>បន្តទិញទំនិញ</button>
  </section>`;
  document.body.appendChild(wrap);
  const close = () => { document.removeEventListener('keydown', onKey); closeModal('orderDoneModal'); setTimeout(() => wrap.remove(), 300); };
  const onKey = event => { if (event.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('click', event => {
    if (event.target.closest('[data-od-orders]')) { close(); state.orderFilter = 'all'; state.profileTab = 'history'; void Promise.resolve(showView('profile')).then(() => renderProfileTab()); }
    else if (event.target === wrap || event.target.closest('[data-od-close]')) close();
  });
  requestAnimationFrame(() => { openModal('orderDoneModal'); wrap.querySelector('.od-main').focus({ preventScroll: true }); });
}

// The same checks as the server, so the message comes before anything is sent. Spaces alone are not an answer.
function checkoutProblem(name, phone, address) {
  if (name.trim().length < 2) return ['checkoutName', 'សូមសរសេរឈ្មោះអ្នកទទួល។'];
  if (!/^\+?[0-9០-៩ ()-]+$/.test(phone.trim()) || phone.replace(/[^0-9០-៩]/g, '').length < 6) return ['checkoutPhone', 'សូមសរសេរលេខទូរស័ព្ទឱ្យត្រឹមត្រូវ។'];
  if (address.trim().length < 5) return ['checkoutAddress', 'សូមសរសេរអាសយដ្ឋានដឹកជញ្ជូនឱ្យច្បាស់។'];
  return null;
}
function ensureCheckoutModal() {
  if (!$('checkoutModal')) {
    const wrap = document.createElement('div');
    wrap.id = 'checkoutModal';
    wrap.className = 'modal';
    wrap.innerHTML = `<section class="modal-box app-checkout-box max-w-[520px] p-6">
      <div class="mb-4 flex items-center justify-between"><h2 class="text-lg font-bold">ព័ត៌មានដឹកជញ្ជូន និងទូទាត់</h2><button type="button" class="close-btn" data-close="checkoutModal">${ic('x', 16)}</button></div>
      <form id="checkoutForm" class="space-y-3">
        <div id="checkoutItems" class="co-items"></div>
        <div id="checkoutSavedAddr" class="checkout-addr" hidden></div>
        <input id="checkoutName" required class="field" placeholder="ឈ្មោះអ្នកទទួល">
        <input id="checkoutPhone" required class="field" placeholder="លេខទូរស័ព្ទ">
        <textarea id="checkoutAddress" required class="field min-h-20" placeholder="អាសយដ្ឋានដឹកជញ្ជូន"></textarea>
        <input id="checkoutNote" class="field" maxlength="300" placeholder="ចំណាំសម្រាប់អ្នកដឹក (មិនចាំបាច់)">
        <fieldset class="checkout-payment-options">
          <legend>ជ្រើសរើសវិធីទូទាត់</legend>
          <label><input type="radio" name="payment_method" value="cash_on_delivery" checked><span><b>${ic('truck',15)} ទូទាត់ពេលទទួលទំនិញ</b><small>Cash on Delivery</small></span></label>
          <label><input type="radio" name="payment_method" value="bank_transfer"><span><b>${ic('wallet',15)} KHQR / ផ្ទេរប្រាក់តាមធនាគារ</b><small>Bank Transfer · រង់ចាំការផ្ទៀងផ្ទាត់</small></span></label>
        </fieldset>
        <p id="checkoutPaymentNote" class="checkout-payment-note" hidden>ការបញ្ជាទិញនឹងរង់ចាំការផ្ទៀងផ្ទាត់។ ប្រព័ន្ធមិនទាន់មាន QR Code របស់អ្នកលក់ក្នុងព័ត៌មានហាងទេ។ សូមទាក់ទងអ្នកលក់ដើម្បីទទួល KHQR ឬព័ត៌មានគណនីផ្ទេរប្រាក់។</p>
        <div class="flex justify-between pt-2 font-bold"><span>សរុប</span><span id="checkoutTotal"></span></div>
        <button id="checkoutSubmit" class="w-full">បញ្ជាក់ការបញ្ជាទិញ</button>
      </form>
    </section>`;
    document.body.appendChild(wrap);
    wrap.querySelector('[data-close]').onclick = () => closeModal('checkoutModal');
    $('checkoutForm').querySelectorAll('[name="payment_method"]').forEach(input => input.addEventListener('change', () => {
      $('checkoutPaymentNote').hidden = input.value !== 'bank_transfer' || !input.checked;
    }));
    $('checkoutForm').onsubmit = async e => {
      e.preventDefault();
      const wrong = checkoutProblem($('checkoutName').value, $('checkoutPhone').value, $('checkoutAddress').value);
      if (wrong) { toast(wrong[1], 'error'); $(wrong[0]).focus(); return; }
      const submit = $('checkoutSubmit');
      const original = submit.innerHTML;
      submit.disabled = true;
      submit.textContent = 'កំពុងបញ្ជាទិញ...';
      try {
        const paymentMethod = new FormData($('checkoutForm')).get('payment_method') || 'cash_on_delivery';
        const checkoutProduct = state.currentProduct;
        const checkoutVariant = (checkoutProduct?.variants || []).find(item => String(item.id) === String(state.currentVariantId)) || (checkoutProduct?.variants || [])[0] || null;
        const fromCart = Array.isArray(state.checkoutItems) && state.checkoutItems.length > 0;
        const orderItems = fromCart
          ? state.checkoutItems.map(item => ({ product_id: item.product_id, variant_id: item.variant_id || null, quantity: item.quantity }))
          : [{ product_id: checkoutProduct.id, variant_id: checkoutVariant?.id || null, quantity: 1 }];
        const placed = await api('/api/orders', {
          method: 'POST',
          body: JSON.stringify({
            customer_name: $('checkoutName').value.trim(),
            customer_phone: $('checkoutPhone').value.trim(),
            delivery_address: $('checkoutAddress').value.trim(),
            delivery_note: $('checkoutNote')?.value.trim() || '',
            payment_method: paymentMethod,
            items: orderItems
          })
        });
        closeModal('checkoutModal');
        if (fromCart) { state.checkoutItems = null; saveCart([]); }
        showOrderDone(placed?.data?.id, paymentMethod);
        // The order is in: a failed refresh is not an ordering error.
        await Promise.all([loadOrders(), loadProducts()]).catch(error => console.warn('Refresh after the order failed:', error));
      } catch (err) {
        toast(err.message, 'error');
      } finally {
        submit.disabled = false;
        submit.innerHTML = original;
      }
    };
  }
}

function openCheckout(p) {
  if (!requireLogin()) return;
  const selectedVariant = (p?.variants || []).find(item => String(item.id) === String(state.currentVariantId)) || (p?.variants || [])[0] || null;
  const checkoutPrice = selectedVariant ? Number(selectedVariant.price) : Number(p?.price || 0);
  if (!p || !isInStock((selectedVariant || p).stock, stockQuantityOf(selectedVariant || p))) { toast('ទំនិញនេះអស់ស្តុកហើយ។', 'warning'); return; }
  ensureCheckoutModal();
  state.checkoutItems = null;
  renderCheckoutItems([{ title: p.title || '', variant_label: selectedVariant?.label || selectedVariant?.name || selectedVariant?.option_value || '', price: checkoutPrice, quantity: 1, image: productImage(p) || '' }]);
  $('checkoutTotal').textContent = money(checkoutPrice);
  $('checkoutName').value = profileName();
  $('checkoutPhone').value = state.me?.profile?.phone || '';
  $('checkoutForm').querySelector('[name="payment_method"][value="cash_on_delivery"]').checked = true;
  $('checkoutPaymentNote').hidden = true;
  if ($('checkoutNote')) $('checkoutNote').value = '';
  $('checkoutAddress').value = '';
  void fillCheckoutAddresses();
  openModal('checkoutModal');
}

// «I'm not a robot» on Email sign-in and sign-up (owner 2026-12-25): Cloudflare Turnstile, checked by Supabase Auth
// when its CAPTCHA protection is on. The site key is public; the secret key is kept in Supabase only.
const TURNSTILE_SITE_KEY = '0x4AAAAAAHBTx4aAGvw3H7QM';
const authCaptcha = { id: null, token: '', failed: false, waiting: [] };
function settleAuthCaptcha(token) {
  authCaptcha.token = token;
  authCaptcha.waiting.splice(0).forEach(done => done(token));
}
function mountAuthCaptcha() {
  const box = $('authCaptcha');
  if (!box || authCaptcha.id !== null) return;
  if (!window.turnstile) {
    if ($('turnstileScript')) return;
    authCaptcha.failed = false;
    const script = document.createElement('script');
    script.id = 'turnstileScript';
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = mountAuthCaptcha;
    script.onerror = () => { script.remove(); authCaptcha.failed = true; settleAuthCaptcha(''); };
    document.head.append(script);
    return;
  }
  authCaptcha.id = window.turnstile.render(box, {
    sitekey: TURNSTILE_SITE_KEY, size: 'flexible', language: 'auto',
    theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
    callback: token => { authCaptcha.failed = false; settleAuthCaptcha(token); },
    'expired-callback': () => { authCaptcha.token = ''; },
    'error-callback': () => { authCaptcha.failed = true; settleAuthCaptcha(''); return true; }
  });
}
// Waits a little for a check that is still running; with no token Supabase decides.
function authCaptchaToken() {
  if (authCaptcha.token || authCaptcha.failed) return Promise.resolve(authCaptcha.token);
  return new Promise(resolve => { authCaptcha.waiting.push(resolve); setTimeout(() => resolve(''), 8000); });
}
// A token works once.
function resetAuthCaptcha() {
  authCaptcha.token = '';
  if (authCaptcha.id !== null) { authCaptcha.failed = false; window.turnstile?.reset(authCaptcha.id); }
}

function openAuth(mode = 'login') {
  setAuthMode(mode);
  openModal('authModal');
  mountAuthCaptcha();
  mountTelegramLoginWidget();
}

function mountTelegramLoginWidget() {
  return mountTelegramWidget('telegramLoginWidget', 'onHoutlyTelegramLogin', 'telegramLoginWidgetMounted');
}

function mountTelegramWidget(containerId, callbackName, mountedKey) {
  const container = $(containerId);
  const username = String(state.telegramBotUsername || '').replace(/^@/, '').trim();
  if (!container || !/^[A-Za-z0-9_]{5,32}$/.test(username)) return false;
  if (state[mountedKey]) return true;

  container.replaceChildren();
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://telegram.org/js/telegram-widget.js?22';
  script.dataset.telegramLogin = username;
  script.dataset.size = 'medium';
  script.dataset.radius = '12';
  script.dataset.userpic = 'false';
  script.dataset.onauth = callbackName + '(user)';
  container.appendChild(script);
  state[mountedKey] = true;
  return true;
}

async function completeTelegramLogin(identity) {
  if (state.telegramAuthPending) return;
  state.telegramAuthPending = true;
  try {
    if (!state.supabase) throw new Error('ប្រព័ន្ធ Supabase មិនទាន់ភ្ជាប់ទេ។');
    const response = await fetch('/api/auth/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(identity),
      cache: 'no-store'
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || 'មិនអាចចូលតាម Telegram បានទេ។');

    const session = payload.data?.session;
    if (!session?.access_token || !session?.refresh_token) {
      throw new Error('Telegram មិនបានផ្ដល់ Session ត្រឹមត្រូវទេ។');
    }

    const { data, error } = await state.supabase.auth.setSession({
      access_token: session.access_token,
      refresh_token: session.refresh_token
    });
    if (error) throw error;
    state.session = data.session || session;
    await refreshSession();
    if (!state.session) throw new Error('មិនអាចរក្សាទុក Session របស់ Telegram បានទេ។');

    syncHeader();
    closeModal('authModal');
    toast(payload.data?.isNewUser
      ? 'បានបង្កើតគណនី និងចូលតាម Telegram ជោគជ័យ!'
      : 'បានចូលគណនីតាម Telegram ជោគជ័យ!');
    void Promise.all([loadSaved(), loadOrders()])
      .catch(error => console.warn('Could not load Telegram account data:', error.message));
  } catch (error) {
    toast(error.message || 'មិនអាចចូលតាម Telegram បានទេ។', 'error');
  } finally {
    state.telegramAuthPending = false;
  }
}

async function completeTelegramLink(identity) {
  if (state.telegramAuthPending) return;
  if (!state.session) {
    toast('សូមចូលគណនី Houtly ជាមុនសិន។', 'warning');
    return;
  }
  state.telegramAuthPending = true;
  try {
    await api('/api/me/telegram', {
      method: 'POST',
      body: JSON.stringify(identity)
    });
    state.telegramProfileWidgetMounted = false;
    $('telegramProfileWidget')?.replaceChildren();
    await renderTelegramSecurity();
    toast('បានភ្ជាប់ Telegram Login ជាមួយគណនីនេះរួចរាល់។');
  } catch (error) {
    toast(error.message || 'មិនអាចភ្ជាប់ Telegram បានទេ។', 'error');
  } finally {
    state.telegramAuthPending = false;
  }
}

window.onHoutlyTelegramLogin = identity => { void completeTelegramLogin(identity); };
window.onHoutlyTelegramLink = identity => { void completeTelegramLink(identity); }

// Houtly is a single-store shop: every public sign-up is a customer account.

// Creating an account needs «ខ្ញុំយល់ព្រមលើលក្ខខណ្ឌប្រើប្រាស់».
function syncAuthAgree() {
  const reg = state.authMode === 'register';
  const ok = !reg || Boolean($('authAgree')?.checked);
  $('authSubmit')?.classList.toggle('is-locked', !ok);
  $('googleLoginBtn')?.classList.toggle('is-locked', !ok);
}
function authNeedsAgreement() {
  if (state.authMode !== 'register' || $('authAgree')?.checked) return false;
  const wrap = $('authAgreeWrap');
  if (wrap) { wrap.classList.remove('ux-fail'); void wrap.offsetWidth; wrap.classList.add('ux-fail'); setTimeout(() => wrap.classList.remove('ux-fail'), 600); }
  toast('សូមអាន និងយល់ព្រមលើលក្ខខណ្ឌប្រើប្រាស់ជាមុនសិន។', 'warning');
  return true;
}
document.addEventListener('change', event => { if (event.target.id === 'authAgree') syncAuthAgree(); });

// «លក្ខខណ្ឌប្រើប្រាស់ Houtly»: read before creating an account; also linked in the footer and in notices.
const SITE_TERMS = [
  ['គណនីរបស់អ្នក', 'ប្រើឈ្មោះ និងលេខទូរស័ព្ទពិត ហើយកុំប្រាប់ពាក្យសម្ងាត់ដល់អ្នកដទៃ។ ហាងអាចបិទគណនីដែលបញ្ជាទិញលេង ឬប្រើពាក្យប្រមាថ។'],
  ['ទំនិញ និងតម្លៃ', 'តម្លៃគិតជាដុល្លារ (USD)។ តម្លៃ និងស្តុកអាចប្តូរបាន។ ពណ៌លើអេក្រង់អាចខុសពីទំនិញពិតបន្តិច។'],
  ['ជ្រើសឱ្យត្រូវម៉ូដែល', 'មុនបញ្ជាទិញអេក្រង់ការពារ ស្កុត ស្រោម ឬឆ្នាំងសាក សូមពិនិត្យម៉ូដែល និងទំហំឧបករណ៍របស់អ្នក។ បើមិនច្បាស់ សូមសួរហាងតាមឆាត។'],
  ['ការបញ្ជាទិញ', 'ហាងពិនិត្យស្តុកមុនរៀបចំទំនិញ។ បើអស់ស្តុក ឬតម្លៃខុស ហាងនឹងទាក់ទងអ្នក។ ចង់កែ ឬបោះបង់ សូមប្រាប់ហាងមុនពេលទំនិញចេញដំណើរ។'],
  ['ការទូទាត់', 'បង់ពេលទទួលទំនិញ ឬតាម KHQR / ផ្ទេរប្រាក់។ សូមពិនិត្យឈ្មោះអ្នកទទួលមុនផ្ទេរ។ ហាងមិនដែលសុំពាក្យសម្ងាត់ ឬលេខកូដ OTP របស់អ្នកទេ។'],
  ['ការដឹកជញ្ជូន', 'សូមដាក់អាសយដ្ឋាន និងលេខទូរស័ព្ទឱ្យត្រឹមត្រូវ។ ថ្លៃដឹក និងពេលវេលាអាស្រ័យលើទីតាំង ហាងនឹងប្រាប់អ្នកមុនផ្ញើ។'],
  ['ពេលទទួល និងការធានា', 'សូមពិនិត្យទំនិញពេលទទួល។ បើខុស ឬខូច សូមផ្ញើរូបមកហាងឱ្យបានឆាប់។ ការធានាអនុវត្តតាមអ្វីដែលសរសេរលើទំព័រទំនិញ។ អេក្រង់ការពារ និងស្កុតដែលបិទរួច មិនអាចប្តូរបានទេ លើកលែងតែខូចពីហាង។'],
  ['ឯកជនភាព', 'ហាងប្រើឈ្មោះ លេខទូរស័ព្ទ និងអាសយដ្ឋានរបស់អ្នក សម្រាប់ការបញ្ជាទិញ ដឹកជញ្ជូន និងទាក់ទងអ្នកប៉ុណ្ណោះ។ ហាងមិនលក់ព័ត៌មានរបស់អ្នកទេ។']
];
function openRules({ agree = false } = {}) {
  let sheet = $('rulesSheet');
  if (!sheet) { sheet = document.createElement('div'); sheet.id = 'rulesSheet'; sheet.className = 'rules-sheet'; sheet.hidden = true; document.body.appendChild(sheet); }
  sheet.innerHTML = `<div class="rules-dim" data-rules-close></div>
    <section class="rules-box" role="dialog" aria-modal="true" aria-labelledby="rulesTitle">
      <header class="rules-head"><span class="rules-icon">${ic('shield', 22)}</span><span class="rules-title"><b id="rulesTitle">លក្ខខណ្ឌប្រើប្រាស់</b><small>សម្រាប់អតិថិជនរបស់ហាង Houtly</small></span><button type="button" class="rules-x" data-rules-close aria-label="បិទ" title="បិទ">${ic('x', 20)}</button></header>
      <div class="rules-body">
        ${SITE_TERMS.map(([title, text], i) => `<div class="rules-row"><span class="rules-n">${i + 1}</span><span><b>${esc(title)}</b><p>${esc(text)}</p></span></div>`).join('')}
      </div>
      <footer class="rules-foot"><small>មានសំណួរ? សួរអ្នកលក់តាមឆាត</small><button type="button" class="rules-ok" data-rules-agree>${agree ? 'ខ្ញុំយល់ព្រម' : 'យល់ហើយ'}</button></footer>
    </section>`;
  sheet.dataset.agree = agree ? '1' : '';
  sheet.hidden = false;
  document.documentElement.classList.add('pe-open');
  requestAnimationFrame(() => sheet.classList.add('is-open'));
}
function closeRules(agreed = false) {
  const sheet = $('rulesSheet'); if (!sheet || sheet.hidden) return;
  if (agreed && sheet.dataset.agree && $('authAgree')) { $('authAgree').checked = true; syncAuthAgree(); uxFlash($('authAgreeWrap')); }
  sheet.classList.remove('is-open');
  setTimeout(() => { sheet.hidden = true; }, 200);
}
document.addEventListener('click', event => {
  const open = event.target.closest?.('[data-open-rules]');
  if (open) { event.preventDefault(); openRules({ agree: Boolean(open.closest('#authModal')) }); return; }
  if (event.target.closest?.('#rulesSheet [data-rules-agree]')) { closeRules(true); return; }
  if (event.target.closest?.('#rulesSheet [data-rules-close]')) closeRules(false);
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeRules(false); });

// 🔔 Notices about the account's own posts (e.g. a post removed by admin, with the reason and the strike count).
async function loadNotices(force = false) {
  const uid = state.session?.user?.id;
  if (!uid) { state.notices = []; renderNotices(); return; }
  if (!force && state.noticesFor === uid && Date.now() - (state.noticesAt || 0) < 60000) return;
  state.noticesFor = uid; state.noticesAt = Date.now();
  try { const res = await api('/api/me/notices'); state.notices = Array.isArray(res?.data) ? res.data : []; state.noticeMax = res.max_strikes || 3; }
  catch { state.notices = []; }
  renderNotices();
}
function renderNotices() {
  const list = $('notificationList'); if (!list) return;
  const groups = [];
  (state.notices || []).forEach(n => { let g = groups.find(x => x.batch_id === n.batch_id); if (!g) { g = { ...n, posts: [] }; groups.push(g); } g.posts.push(n); });
  const max = state.noticeMax || 3;
  list.innerHTML = groups.slice(0, 8).map(g => `<div class="ntc${g.posts.some(p => !p.read_at) ? ' is-unread' : ''}">
      <span class="ntc-icon">${ic('flag', 16)}</span>
      <span class="ntc-main"><b>${g.blocked ? 'ហាង/គណនីរបស់អ្នកត្រូវបានបិទ' : 'ការផុសរបស់អ្នកត្រូវបានលុប'}</b>
        <span class="ntc-posts">${g.posts.slice(0, 3).map(p => `«${esc(p.post_title || p.post_code)}» <span class="ntc-code">${esc(p.post_code)}</span>`).join('<br>')}${g.posts.length > 3 ? '<br>+' + (g.posts.length - 3) : ''}</span>
        <span>មូលហេតុ៖ ${esc(g.reason_label || g.reason)}</span>
        ${g.note ? `<span class="ntc-note">📝 ${esc(g.note)}</span>` : ''}
        <span class="ntc-strike${g.blocked ? ' is-red' : ''}">${g.blocked ? '⛔ បំពានច្បាប់ ' + max + ' ដង · សូមទាក់ទងអ្នកលក់' : '⚠️ ការព្រមាន ' + g.strike + '/' + max + ' · បើបំពានដល់ ' + max + ' ដង ហាងនឹងត្រូវបិទ'}</span>
        <small>${esc(fmtDate(g.created_at))} · <button type="button" class="ntc-link" data-open-rules>អានលក្ខខណ្ឌប្រើប្រាស់</button></small>
      </span></div>`).join('');
  const unread = (state.notices || []).some(n => !n.read_at);
  document.body.classList.toggle('has-unread-notices', unread);
  const empty = document.querySelector('#notificationMenu .notification-empty'); if (empty) empty.hidden = groups.length > 0;
}
async function markNoticesRead() {
  if (!(state.notices || []).some(n => !n.read_at)) return;
  try { await api('/api/me/notices/read', { method: 'POST', body: '{}', silent: true }); (state.notices || []).forEach(n => { n.read_at = n.read_at || new Date().toISOString(); }); setTimeout(renderNotices, 1500); } catch {}
}
function setAuthMode(mode) {
  state.authMode = mode;
  const reg = mode === 'register';
  $('authNameWrap').classList.toggle('hidden', !reg);
  $('authName').required = reg;
  $('authPassword').minLength = reg ? 8 : 6;
  $('authPassword').setAttribute('autocomplete', reg ? 'new-password' : 'current-password');
  $('authTitle').textContent = reg ? 'បង្កើតគណនី Houtly' : 'សូមស្វាគមន៍មកកាន់ Houtly';
  $('authSubmit').textContent = reg ? 'បង្កើតគណនី' : 'ចូលគណនី';
  $('forgotPasswordBtn').hidden = $('authHint').hidden = reg;  // both are about an account that exists
  $('authAgreeWrap')?.classList.toggle('hidden', !reg);
  syncAuthAgree();
  document.querySelectorAll('[data-auth-mode]').forEach((b) => {
    const active = b.dataset.authMode === mode;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
  });
}

async function renderTelegramSecurity() {
  if (!state.session) return;
  mountTelegramWidget('telegramProfileWidget', 'onHoutlyTelegramLink', 'telegramProfileWidgetMounted');
  try {
    const res = await api('/api/me/telegram');
    const connected = Boolean(res.data?.connected);
    $('telegramAccountStatus').textContent = connected ? 'Telegram បូត Chat បានភ្ជាប់រួចរាល់ ✓' : 'Telegram បូត Chat មិនទាន់ភ្ជាប់';
    $('sendTelegramOtpBtn').disabled = !connected;
    $('changeTelegramPasswordBtn').disabled = !connected;
  } catch {}
}

function productGalleryVideoFrameMarkup(videoId, title = 'Product video', autoplay = false) {
  return '<iframe class="product-gallery-video-frame" data-product-gallery-video="true" src="https://www.youtube-nocookie.com/embed/' +
    encodeURIComponent(videoId) + '?autoplay=' + (autoplay ? '1' : '0') +
    '&controls=1&rel=0&playsinline=1" title="' + esc(title || 'Product video') +
    '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
}

function youtubeVideoId(value) {
  try {
    const url = new URL(String(value || '').trim());
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    if (host === 'youtu.be') return url.pathname.split('/').filter(Boolean)[0]?.match(/^[A-Za-z0-9_-]{11}$/)?.[0] || '';
    if (!['youtube.com','m.youtube.com','youtube-nocookie.com'].includes(host)) return '';
    const id = url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|live|shorts)\/([A-Za-z0-9_-]{11})\/?$/)?.[1] || '';
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : '';
  } catch { return ''; }
}
let listingVideoPlayer = null;
let listingVideoProgressTimer = null;
let listingVideoSession = 0;
let listingProductAutoSlideTimer = null;

let listingVideoApiPromise = null;

function loadYouTubeIframeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (listingVideoApiPromise) return listingVideoApiPromise;
  listingVideoApiPromise = new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => reject(new Error('YouTube Player API ឆ្លើយតបយឺត ឬត្រូវបានរារាំង។')), 12000);
    const finish = (callback, value) => { window.clearTimeout(timeout); callback(value); };
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      try { if (typeof previousReady === 'function') previousReady(); } catch {}
      if (window.YT?.Player) finish(resolve, window.YT);
      else finish(reject, new Error('YouTube Player API មិនអាចដំណើរការបានទេ។'));
    };
    let script = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => finish(reject, new Error('មិនអាចផ្ទុក YouTube Player API បានទេ។'));
      document.head.appendChild(script);
    } else {
      script.addEventListener('error', () => finish(reject, new Error('មិនអាចផ្ទុក YouTube Player API បានទេ。')), { once: true });
    }
  }).catch(error => {
    if (!window.YT?.Player) {
      document.querySelector('script[src="https://www.youtube.com/iframe_api"]')?.remove();
    }
    listingVideoApiPromise = null;
    throw error;
  });
  return listingVideoApiPromise;
}

function stopListingVideoProgress() {
  if (listingVideoProgressTimer) {
    window.clearInterval(listingVideoProgressTimer);
    listingVideoProgressTimer = null;
  }
}

function closeListingVideoPopup() {
  listingVideoSession += 1;
  if (listingProductAutoSlideTimer) clearInterval(listingProductAutoSlideTimer);
  listingProductAutoSlideTimer = null;
  stopListingVideoProgress();
  if (listingVideoPlayer) {
    try { listingVideoPlayer.stopVideo(); } catch {}
    try { listingVideoPlayer.destroy(); } catch {}
    listingVideoPlayer = null;
  }
  const popup = $('homeShortsPopup');
  const stage = $('homeShortsPopupStage');
  if (stage) stage.replaceChildren();
  if (popup?.open) popup.close();
}

function openListingVideoPopup(url, title = 'វីដេអូ', meta = {}) {
  const videoId = youtubeVideoId(url);
  const popup = $('homeShortsPopup');
  const stage = $('homeShortsPopupStage');
  if (!videoId || !popup || !stage) {
    toast('YouTube Video តំណ មិនត្រឹមត្រូវទេ។', 'error');
    return;
  }

  closeListingVideoPopup();
  const session = listingVideoSession;
  const isProductGalleryPopup = meta.source === 'product-gallery';
  popup.classList.toggle('is-product-gallery-popup', isProductGalleryPopup);
  $('homeShortsPopupTitle').textContent = title || 'វីដេអូប្រកាស';
  const metaHost = $('homeShortsPopupMeta');
  if (metaHost) {
    metaHost.replaceChildren();
    metaHost.hidden = true;
    metaHost.onclick = null;
  }

  const playerShell = document.createElement('div');
  playerShell.className = 'custom-youtube-player';
  playerShell.innerHTML =
    '<div class="custom-youtube-screen">' +
      '<div class="custom-youtube-frame" id="customYoutubeFrame"></div>' +
      '<button type="button" class="custom-youtube-center-play" data-video-action="toggle" aria-label="ចាក់វីដេអូ"><span data-video-play-icon></span></button>' +
      '<div class="custom-youtube-loading">កំពុងផ្ទុកវីដេអូ...</div>' +
      '</div>' +
      '<div class="custom-youtube-controls">' +
      '<div class="custom-youtube-progress-row"><span class="custom-youtube-current">0:00</span><input class="custom-youtube-seek" data-video-seek type="range" min="0" max="1000" value="0" step="1" aria-label="ទីតាំងវីដេអូ"><span class="custom-youtube-duration">0:00</span></div>' +
      '<div class="custom-youtube-control-row">' +
        '<button type="button" data-video-action="toggle" aria-label="ចាក់ / ផ្អាក"><span data-video-play-icon>▶</span></button>' +
        '<button type="button" data-video-action="back" aria-label="ថយក្រោយ 10 វិនាទី">−10</button>' +
        '<button type="button" data-video-action="forward" aria-label="ទៅមុខ 10 វិនាទី">+10</button>' +
        '<button type="button" data-video-action="captions" aria-label="បើក/បិទ Caption" aria-pressed="false" title="បើក/បិទ Caption">CC</button>' +
        '<button type="button" data-video-action="mute" aria-label="បិទសំឡេង"><span data-video-volume-icon>' + ic('volume', 18) + '</span></button>' +
        '<input class="custom-youtube-volume" data-video-volume type="range" min="0" max="100" value="85" aria-label="កម្រិតសំឡេង">' +
        '<span class="custom-youtube-spacer"></span>' +
        '<button type="button" data-video-action="settings" aria-label="ការកំណត់">' + ic('settings', 18) + '</button>' +
        '<button type="button" data-video-action="fullscreen" aria-label="ពេញអេក្រង់">' + ic('maximize', 18) + '</button>' +
      '</div>' +
      '<div class="custom-youtube-settings" hidden><label>ល្បឿនចាក់<select data-video-speed aria-label="ល្បឿនចាក់"><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1" selected>ធម្មតា 1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="1.75">1.75×</option><option value="2">2×</option></select></label></div>' +
      '</div>' +
    '</div>' +
    '';

  stage.replaceChildren(playerShell);

  // Drag the floating popup directly from the video surface with the left mouse button.
  // Keep custom controls interactive while making the YouTube iframe click-through.
  const videoScreen = playerShell.querySelector('.custom-youtube-screen');
  if (videoScreen && !videoScreen.dataset.popupDragBound) {
    videoScreen.dataset.popupDragBound = '1';
    let videoDrag = null;
    videoScreen.addEventListener('pointerdown', event => {
      if (event.button !== 0 || event.target.closest('.custom-youtube-controls, button, input, select, a, iframe[data-native-fallback="true"]')) return;
      const rect = popup.getBoundingClientRect();
      videoDrag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, left: rect.left, top: rect.top };
      try { videoScreen.setPointerCapture(event.pointerId); } catch {}
      popup.style.position = 'fixed';
      popup.style.margin = '0';
      popup.style.transform = 'none';
      popup.style.left = rect.left + 'px';
      popup.style.top = rect.top + 'px';
      event.preventDefault();
    });
    videoScreen.addEventListener('pointermove', event => {
      if (!videoDrag || event.pointerId !== videoDrag.pointerId) return;
      const left = Math.max(8, Math.min(window.innerWidth - popup.offsetWidth - 8, videoDrag.left + event.clientX - videoDrag.startX));
      const top = Math.max(8, Math.min(window.innerHeight - popup.offsetHeight - 8, videoDrag.top + event.clientY - videoDrag.startY));
      popup.style.left = left + 'px';
      popup.style.top = top + 'px';
    });
    const stopVideoDrag = event => {
      if (videoDrag && event.pointerId === videoDrag.pointerId) videoDrag = null;
    };
    videoScreen.addEventListener('pointerup', stopVideoDrag);
    videoScreen.addEventListener('pointercancel', stopVideoDrag);
  }
  // Start every opening centered; dragging only changes this instance's position.
  popup.style.position = 'fixed';
  popup.style.top = '50%';
  popup.style.left = '50%';
  popup.style.right = 'auto';
  popup.style.bottom = 'auto';
  popup.style.transform = 'translate(-50%, -50%)';
  popup.style.margin = '0';

  // Non-modal floating player: keep the marketplace interactive behind it.
  if (!popup.open) popup.show();

  const frameHost = playerShell.querySelector('#customYoutubeFrame');
  const seek = playerShell.querySelector('[data-video-seek]');
  const volume = playerShell.querySelector('[data-video-volume]');
  const settings = playerShell.querySelector('.custom-youtube-settings');
  const loading = playerShell.querySelector('.custom-youtube-loading');
  const showNativeYouTubeFallback = () => {
    if (session !== listingVideoSession || !videoScreen.isConnected) return;
    stopListingVideoProgress();
    if (listingVideoPlayer) {
      try { listingVideoPlayer.destroy(); } catch {}
      listingVideoPlayer = null;
    }
    const iframe = document.createElement('iframe');
    iframe.title = title || 'វីដេអូ YouTube';
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1&controls=1&playsinline=1&rel=0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.dataset.nativeFallback = 'true';
    const mount = frameHost.isConnected ? frameHost : document.createElement('div');
    mount.className = 'custom-youtube-frame';
    mount.replaceChildren(iframe);
    if (!mount.isConnected) videoScreen.insertBefore(mount, videoScreen.querySelector('.custom-youtube-center-play'));
    playerShell.querySelector('.custom-youtube-controls').hidden = true;
    playerShell.querySelector('.custom-youtube-center-play').hidden = true;
    loading.hidden = true;
  };

  const formatTime = seconds => {
    const value = Math.max(0, Math.floor(Number(seconds) || 0));
    return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0');
  };
  const setPlayingUi = playing => {
    const playSvg = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13l10-6.5-10-6.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
    const pauseSvg = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8.5 5.5v13M15.5 5.5v13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    playerShell.querySelectorAll('[data-video-play-icon]').forEach(node => {
      node.innerHTML = playing ? pauseSvg : playSvg;
    });
    const centerPlay = playerShell.querySelector('.custom-youtube-center-play');
    if (centerPlay) {
      centerPlay.classList.toggle('is-playing', playing);
      centerPlay.setAttribute('aria-label', playing ? 'ផ្អាកវីដេអូ' : 'ចាក់វីដេអូ');
    }
  };
  const updateProgress = () => {
    if (!listingVideoPlayer || session !== listingVideoSession) return;
    try {
      const duration = listingVideoPlayer.getDuration() || 0;
      const current = listingVideoPlayer.getCurrentTime() || 0;
      seek.value = duration ? String(Math.round(current / duration * 1000)) : '0';
      playerShell.querySelector('.custom-youtube-current').textContent = formatTime(current);
      playerShell.querySelector('.custom-youtube-duration').textContent = formatTime(duration);
    } catch {}
  };

  let captionsEnabled = false;
  const captionsButton = playerShell.querySelector('[data-video-action="captions"]');
  playerShell.addEventListener('click', event => {
    const button = event.target.closest('[data-video-action]');
    if (!button || !listingVideoPlayer) return;
    const action = button.dataset.videoAction;
    try {
      if (action === 'toggle') {
        if (listingVideoPlayer.getPlayerState() === 1) listingVideoPlayer.pauseVideo();
        else listingVideoPlayer.playVideo();
      } else if (action === 'back') {
        listingVideoPlayer.seekTo(Math.max(0, listingVideoPlayer.getCurrentTime() - 10), true);
      } else if (action === 'forward') {
        listingVideoPlayer.seekTo(Math.min(listingVideoPlayer.getDuration() || Infinity, listingVideoPlayer.getCurrentTime() + 10), true);
      } else if (action === 'captions') {
        captionsEnabled = !captionsEnabled;
        if (captionsEnabled) {
          listingVideoPlayer.loadModule('captions');
          const tracks = listingVideoPlayer.getOption('captions', 'tracklist');
          if (Array.isArray(tracks) && tracks.length) listingVideoPlayer.setOption('captions', 'track', tracks[0]);
        } else {
          listingVideoPlayer.unloadModule('captions');
        }
        captionsButton?.setAttribute('aria-pressed', String(captionsEnabled));
        captionsButton?.classList.toggle('is-active', captionsEnabled);
      } else if (action === 'mute') {
        if (listingVideoPlayer.isMuted()) listingVideoPlayer.unMute();
        else listingVideoPlayer.mute();
        playerShell.querySelector('[data-video-volume-icon]').innerHTML = ic(listingVideoPlayer.isMuted() ? 'volumeOff' : 'volume', 18);
      } else if (action === 'settings') {
        settings.hidden = !settings.hidden;
      } else if (action === 'fullscreen') {
        if (document.fullscreenElement || document.webkitFullscreenElement) {
          (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
        } else {
          const request = playerShell.requestFullscreen || playerShell.webkitRequestFullscreen;
          if (request) {
            const result = request.call(playerShell, { navigationUI: 'hide' });
            result?.catch?.(() => {});
          }
        }
      }
    } catch {}
  });

  let seekCommitFrame = 0;
  const commitSeek = () => {
    if (!listingVideoPlayer || session !== listingVideoSession) return;
    const duration = listingVideoPlayer.getDuration() || 0;
    if (!duration) return;
    const targetTime = Math.max(0, Math.min(duration, Number(seek.value) / 1000 * duration));
    playerShell.querySelector('.custom-youtube-current').textContent = formatTime(targetTime);
    try { listingVideoPlayer.seekTo(targetTime, true); } catch {}
  };
  seek.addEventListener('input', () => {
    if (!listingVideoPlayer) return;
    const duration = listingVideoPlayer.getDuration() || 0;
    if (!duration) return;
    const targetTime = Math.max(0, Math.min(duration, Number(seek.value) / 1000 * duration));
    playerShell.querySelector('.custom-youtube-current').textContent = formatTime(targetTime);
    if (seekCommitFrame) cancelAnimationFrame(seekCommitFrame);
    seekCommitFrame = requestAnimationFrame(commitSeek);
  });
  seek.addEventListener('change', commitSeek);
  seek.addEventListener('pointerup', commitSeek);
  seek.addEventListener('keyup', event => { if (event.key.startsWith('Arrow') || event.key === 'Home' || event.key === 'End') commitSeek(); });
  volume.addEventListener('input', () => {
    if (!listingVideoPlayer) return;
    const level = Number(volume.value);
    listingVideoPlayer.setVolume(level);
    if (level > 0 && listingVideoPlayer.isMuted()) listingVideoPlayer.unMute();
    playerShell.querySelector('[data-video-volume-icon]').innerHTML = ic(level === 0 ? 'volumeOff' : 'volume', 18);
  });
  playerShell.querySelector('[data-video-speed]').addEventListener('change', event => {
    try { listingVideoPlayer?.setPlaybackRate(Number(event.target.value)); } catch {}
  });

  loadYouTubeIframeApi().then(YT => {
    if (session !== listingVideoSession || !frameHost.isConnected) return;
    listingVideoPlayer = new YT.Player(frameHost, {
      width: '100%',
      height: '100%',
      videoId,
      playerVars: { autoplay: 1, cc_load_policy: 0, controls: 0, disablekb: 1, fs: 1, modestbranding: 1, playsinline: 1, rel: 0, enablejsapi: 1, origin: window.location.origin },
      events: {
        onReady: event => {
          if (session !== listingVideoSession) {
            try { event.target.destroy(); } catch {}
            return;
          }
          loading.hidden = true;
          // Start with captions disabled; viewers can enable them with the CC control.
          captionsEnabled = false;
          captionsButton?.setAttribute('aria-pressed', 'false');
          captionsButton?.classList.remove('is-active');
          try { event.target.unloadModule('captions'); } catch {}
          try {
            event.target.setVolume(Number(volume.value));
            event.target.playVideo();
          } catch {
            showNativeYouTubeFallback();
            return;
          }
          stopListingVideoProgress();
          listingVideoProgressTimer = window.setInterval(updateProgress, 250);
        },
        onStateChange: event => {
          if (session !== listingVideoSession) return;
          setPlayingUi(event.data === YT.PlayerState.PLAYING);
          if (!captionsEnabled) {
            try { listingVideoPlayer?.unloadModule('captions'); } catch {}
          }
          if (event.data === YT.PlayerState.ENDED) {
            updateProgress();
            stopListingVideoProgress();
          } else if (event.data === YT.PlayerState.PLAYING && !listingVideoProgressTimer) {
            listingVideoProgressTimer = window.setInterval(updateProgress, 250);
          }
        },
        onError: () => {
          if (session !== listingVideoSession) return;
          showNativeYouTubeFallback();
        }
      }
    });
  }).catch(error => {
    if (session !== listingVideoSession) return;
    console.warn('YouTube IFrame API unavailable; using native player controls.', error);
    showNativeYouTubeFallback();
  });
}


/* --------------------------------------------------------------------------
   14. Event Bindings & Bootstrapping
   -------------------------------------------------------------------------- */


// Home side blocks are refreshed every time Home is shown. Only touch the DOM when the content
// really changed, so the photos do not blink (reload) when coming back to Home.
function homeSetHtml(el, html) {
  if (!el || el.__homeHtml === html) return;
  el.__homeHtml = html;
  // Small text can change between visits («5 នាទីមុន», views…). Keep the photos that are already
  // on screen: move each loaded <img> into the new markup instead of loading it again.
  const loaded = new Map();
  el.querySelectorAll('img').forEach(img => { const key = img.getAttribute('src'); if (key && img.complete && img.naturalWidth && !loaded.has(key)) loaded.set(key, img); });
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  tpl.content.querySelectorAll('img').forEach(img => {
    const old = loaded.get(img.getAttribute('src'));
    if (old) { loaded.delete(img.getAttribute('src')); img.replaceWith(old); }
  });
  el.replaceChildren(tpl.content);
}
// Home: best sellers and discounted products (small tiles: photo + price).
// Rows marked [data-drag-scroll] scroll sideways by dragging with the mouse (touch swipes natively).
function enableDragScroll(root) {
  if (!root || root.dataset.dragReady) return;
  root.dataset.dragReady = '1';
  let startX = 0, startLeft = 0, moved = false, down = false;
  root.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = false; startX = e.clientX; startLeft = root.scrollLeft;
  });
  root.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) { moved = true; root.classList.add('is-dragging'); root.setPointerCapture?.(e.pointerId); }
    if (moved) root.scrollLeft = startLeft - dx;
  });
  const end = () => { down = false; setTimeout(() => root.classList.remove('is-dragging'), 0); };
  root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
  // a drag is not a click
  root.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
}
document.querySelectorAll('[data-drag-scroll]').forEach(enableDragScroll);

function initHomeTopCarousel() {
  const root = $('homeTopCarousel');
  if (!root || root.dataset.ready === 'true') return;
  root.dataset.ready = 'true';
  const slides = Array.from(root.querySelectorAll('.home-hero-slide'));
  const dots = Array.from(root.querySelectorAll('[data-hero-go]'));
  if (slides.length < 2) return;
  // Banners cross-fade: the next one fades in over the current one (no sideways slide).
  let active = Math.max(0, slides.findIndex(s => s.classList.contains('is-active'))), timer = null;
  const filled = i => Boolean(slides[i].querySelector('img')?.getAttribute('src'));
  const mark = () => { slides.forEach((s, i) => s.classList.toggle('is-active', i === active)); dots.forEach((d, i) => { d.classList.toggle('is-active', i === active); d.style.display = filled(i) && slides.filter((_, k) => filled(k)).length > 1 ? '' : 'none'; }); };
  const show = index => {
    const way = index < active ? -1 : 1;
    let next = (index + slides.length) % slides.length;
    for (let i = 0; i < slides.length && !filled(next); i += 1) next = (next + way + slides.length) % slides.length;
    if (next === active) return;
    active = next; mark();
  };
  root.addEventListener('hero:sync', () => { if (!filled(active)) show(active + 1); mark(); });
  mark();
  const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
  const start = () => { stop(); timer = window.setInterval(() => { if (!document.hidden) show(active + 1); }, 5000); };
  root.addEventListener('click', event => {
    const step = event.target.closest('[data-hero-step]'), dot = event.target.closest('[data-hero-go]');
    if (step) { show(active + Number(step.dataset.heroStep || 1)); start(); }
    if (dot) { show(Number(dot.dataset.heroGo || 0)); start(); }
  });
  // Swipe left / right on phones changes the banner (with the same fade).
  let startX = 0, startY = 0, tracking = false;
  root.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) return;
    startX = event.touches[0].clientX; startY = event.touches[0].clientY; tracking = true; stop();
  }, { passive: true });
  const endSwipe = event => {
    if (!tracking) return;
    tracking = false;
    const touch = event.changedTouches?.[0];
    if (touch) {
      const dx = touch.clientX - startX, dy = touch.clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(active + (dx < 0 ? 1 : -1));
    }
    start();
  };
  root.addEventListener('touchend', endSwipe); root.addEventListener('touchcancel', endSwipe);
  root.addEventListener('mouseenter', stop); root.addEventListener('mouseleave', start); root.addEventListener('focusin', stop); root.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  start();
}

function initNavIcons(root = document) {
  root.querySelectorAll('[data-nav-icon]').forEach(node => {
    const name = String(node.dataset.navIcon || '');
    if (!Object.prototype.hasOwnProperty.call(ICON_PATHS, name)) {
      console.warn('Unknown marketplace navigation icon:', name);
      node.replaceChildren();
      return;
    }
    node.innerHTML = ic(name, node.closest('#mobileMarketNav') ? 24 : (name === 'chat' ? 22 : 19));
  });
}

function initIcons() {
  if ($('logoIcon')) $('logoIcon').innerHTML = ic('bag', 20);  // only when no saved logo was painted
  $('searchIcon').innerHTML = ic('search', 17);
  $('searchBtn').innerHTML = ic('search', 16) + '<span class="hs-search-word">ស្វែងរក</span>';
  $('postIcon').innerHTML = ic('plus', 16);
  $('mobilePostBtn').innerHTML = ic('plus', 18);
  $('bellIcon').innerHTML = ic('bell', 18);
  $('chevronIcon').innerHTML = ic('chev', 13);
  $('menuUserIcon').innerHTML = ic('user', 15);
  $('menuAdminIcon').innerHTML = ic('shield', 15);
  $('menuStockIcon').innerHTML = ic('archive', 15);
  $('menuSaveIcon').innerHTML = ic('heart', 15);
  $('menuLoginIcon').innerHTML = ic('logout', 15);
  $('emptyIcon').innerHTML = ic('search', 24);
  $('coverCam').innerHTML = ic('camera', 18);
  $('avatarCam').insertAdjacentHTML('afterbegin', ic('camera', 18));
  $('year').textContent = new Date().getFullYear();

  document.querySelectorAll('[data-icon]').forEach((node) => { node.innerHTML = ic(node.dataset.icon, Number(node.dataset.iconSize) || 18); });
  initNavIcons();
  document.querySelectorAll('.close-btn').forEach((b) => { b.innerHTML = ic('x', 20); });
}

function applySiteTheme(theme, persist = true) {
  const selected = theme === 'colorful' ? 'colorful' : 'dark';
  document.documentElement.dataset.theme = selected;
  document.querySelectorAll('[data-acc-theme]').forEach(b => { b.title = marketplaceUiText(selected === 'colorful' ? 'ប្ដូរទៅងងឹត' : 'ប្ដូរទៅភ្លឺ'); b.setAttribute('aria-label', b.title); });
  const button = $('themeToggleBtn');
  if (button) {
    const isColorful = selected === 'colorful';
    button.setAttribute('aria-pressed', String(isColorful));
    button.setAttribute('aria-label', isColorful ? 'ប្ដូរទៅងងឹត' : 'ប្ដូរទៅភ្លឺ');
    button.title = isColorful ? 'ប្ដូរទៅងងឹត' : 'ប្ដូរទៅភ្លឺ';
    const icon = button.querySelector('.theme-toggle-icon');
    const label = button.querySelector('.theme-toggle-label');
    if (icon) icon.innerHTML = isColorful
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>';
    if (label) label.textContent = isColorful ? 'ងងឹត' : 'ភ្លឺ';
  }
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute('content', selected === 'colorful' ? '#F5F7FF' : '#1B2838');
  if (persist) {
    try { localStorage.setItem('houtly.theme', selected); } catch (error) {
      console.warn('Could not save theme preference:', error.message);
    }
  }
}

function bindEvents() {
  bindImageWatermarkControls();
  // Keep the visible language control connected to the shared translation engine.
  const languageSelect = $('siteLanguageSelect');
  // Modern language switch: globe button + small menu; the hidden select keeps the old wiring.
  const langBtn = $('siteLanguageBtn'), langMenu = $('siteLanguageMenu');
  const LANG_SHORT = { km: 'ខ្មែរ', en: 'EN', 'zh-CN': '中文' };
  const syncLangSwitch = () => {
    const locale = window.SiteI18n?.locale || 'km';
    if ($('siteLanguageShort')) $('siteLanguageShort').textContent = LANG_SHORT[locale] || 'ខ្មែរ';
    langMenu?.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === locale));
  };
  const closeLang = () => { if (langMenu) langMenu.hidden = true; langBtn?.setAttribute('aria-expanded', 'false'); };
  langBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    const open = langMenu.hidden;
    langMenu.hidden = !open; langBtn.setAttribute('aria-expanded', String(open));
    syncLangSwitch();
  });
  langMenu?.addEventListener('click', (event) => {
    const pick = event.target.closest('[data-lang]');
    if (!pick || !languageSelect) return;
    languageSelect.value = pick.dataset.lang;
    languageSelect.dispatchEvent(new Event('change'));
    closeLang(); syncLangSwitch();
  });
  document.addEventListener('click', (event) => { if (!event.target.closest?.('#siteLanguageControl')) closeLang(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLang(); });
  window.addEventListener('houtly:locale-change', syncLangSwitch);
  syncLangSwitch();
  if (languageSelect && window.SiteI18n) {
    languageSelect.value = window.SiteI18n.locale;
    languageSelect.addEventListener('change', () => {
      try {
        window.SiteI18n.setLanguage(languageSelect.value);
      } catch (error) {
        languageSelect.value = window.SiteI18n.locale;
        toast(error.message || 'មិនអាចប្ដូរភាសាបានទេ។', 'error');
      }
    });
  }

  // Search & Category Filters
  $('homeShortsPopupClose')?.addEventListener('click', closeListingVideoPopup);
  (() => {
    const dialog = $('homeShortsPopup');
    if (!dialog || dialog.dataset.popupControlsBound) return;
    dialog.dataset.popupControlsBound = '1';

    // Keep dragging optional: the old metadata/header strip is intentionally removed.
    const handle = dialog.querySelector('#homeShortsPopupMeta') || dialog.querySelector('.home-shorts-popup-head');
    if (handle) {
      let dragState = null;
      handle.dataset.dragBound = '1';
      handle.style.cursor = 'move';
      handle.style.touchAction = 'none';
      handle.addEventListener('pointerdown', event => {
        if (event.target.closest('button, a, input, select, textarea, [data-related-product-id]')) return;
        const rect = dialog.getBoundingClientRect();
        dragState = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
        try { handle.setPointerCapture(event.pointerId); } catch {}
        dialog.style.position = 'fixed';
        dialog.style.margin = '0';
        dialog.style.transform = 'none';
        dialog.style.left = rect.left + 'px';
        dialog.style.top = rect.top + 'px';
        event.preventDefault();
      });
      dialog.addEventListener('pointermove', event => {
        if (!dragState || event.pointerId !== dragState.pointerId) return;
        const left = Math.max(8, Math.min(window.innerWidth - dialog.offsetWidth - 8, dragState.left + event.clientX - dragState.x));
        const top = Math.max(8, Math.min(window.innerHeight - dialog.offsetHeight - 8, dragState.top + event.clientY - dragState.y));
        dialog.style.left = left + 'px';
        dialog.style.top = top + 'px';
      });
      const stopDrag = event => { if (dragState && event.pointerId === dragState.pointerId) dragState = null; };
      dialog.addEventListener('pointerup', stopDrag);
      dialog.addEventListener('pointercancel', stopDrag);
    }

    // Resize handles must be installed even when the popup header is absent.
    ['n','s','e','w','ne','nw','se','sw'].forEach(edge => {
      const grip = document.createElement('span');
      grip.className = 'home-shorts-resize-handle';
      grip.dataset.edge = edge;
      grip.setAttribute('aria-hidden', 'true');
      dialog.appendChild(grip);
      let resize = null;
      grip.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        const rect = dialog.getBoundingClientRect();
        resize = { id: event.pointerId, edge, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, width: rect.width };
        grip.setPointerCapture(event.pointerId);
        dialog.style.position = 'fixed';
        dialog.style.margin = '0';
        dialog.style.transform = 'none';
        dialog.style.left = rect.left + 'px';
        dialog.style.top = rect.top + 'px';
        event.preventDefault();
        event.stopPropagation();
      });
      grip.addEventListener('pointermove', event => {
        if (!resize || event.pointerId !== resize.id) return;
        const dx = event.clientX - resize.x;
        const dy = event.clientY - resize.y;
        const e = resize.edge;
        const horizontal = e.includes('e') ? dx : e.includes('w') ? -dx : 0;
        const vertical = e.includes('s') ? dy * 16 / 9 : e.includes('n') ? -dy * 16 / 9 : 0;
        const delta = horizontal && vertical ? (horizontal + vertical) / 2 : horizontal || vertical;
        const minWidth = Math.min(300, Math.max(240, window.innerWidth - 16));
        const maxWidth = Math.max(minWidth, window.innerWidth - 16);
        const width = Math.max(minWidth, Math.min(maxWidth, resize.width + delta));
        dialog.style.width = width + 'px';
        dialog.style.maxWidth = 'calc(100vw - 16px)';
        if (e.includes('w')) dialog.style.left = Math.max(8, resize.left + resize.width - width) + 'px';
        if (e.includes('n')) dialog.style.top = Math.max(8, resize.top + (resize.width - width) * 9 / 16) + 'px';
      });
      const stop = event => { if (resize && event.pointerId === resize.id) resize = null; };
      grip.addEventListener('pointerup', stop);
      grip.addEventListener('pointercancel', stop);
    });

    dialog.addEventListener('close', () => {
      dialog.style.left = '';
      dialog.style.top = '';
      dialog.style.position = '';
      dialog.style.margin = '';
      dialog.style.transform = '';
      dialog.style.width = '';
      dialog.style.height = '';
    });
  })();
  $('homeShortsPopup')?.addEventListener('close', closeListingVideoPopup);
  document.addEventListener('click', event => {
    const videoButton = event.target.closest('[data-listing-video]');
    if (videoButton) openListingVideoPopup(videoButton.dataset.listingVideo, videoButton.dataset.listingVideoTitle || 'វីដេអូប្រកាស', {
      storeName: videoButton.dataset.videoStoreName,
      storeAvatar: videoButton.dataset.videoStoreAvatar,
      listingId: videoButton.dataset.videoListingId,
      vendorId: videoButton.dataset.videoVendorId,
      category: videoButton.dataset.videoCategory,
      productTitle: videoButton.dataset.videoProductTitle || '',
      productPrice: videoButton.dataset.videoProductPrice || '',
      productImage: videoButton.dataset.videoProductImage || ''
    });
  });
  $('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const term = $('searchInput').value.trim(), view = document.querySelector('.view.active')?.id;
    // Results always open on the category page (owner 2026-12-23). A search inside a category stays there; with nothing found it covers the whole shop.
    if (term) {
      const sub = view === 'view-category' ? state.activeSubcategory || 'all' : 'all', inside = sub !== 'all' && state.products.some(item => inferMarketplaceSubcategory(item) === sub && productSearchRank(item, term) >= 0);
      openCategoryPage('computer_accessories', inside ? sub : 'all'); $('searchInput').value = term;
    }
    state.searchTerm = term;
    if (state.activeCategory !== 'all') state.activeListingType = 'product';
    updateMarketplaceCategoryHeading();
    document.querySelectorAll('[data-listing-type]').forEach((b) => b.classList.toggle('active', b.dataset.listingType === state.activeListingType));
    void loadProducts();
  });
  // Typing opens the live list under the box (houtly-signboard.js); an emptied box puts the full list back.
  $('searchInput').addEventListener('input', (e) => {
    if (e.target.value.trim() || !state.searchTerm) return;
    state.searchTerm = '';
    void loadProducts();
  });
  document.addEventListener('click', (e) => {
  const homeLanding = e.target.closest('[data-home-nav="home"]');
  if (homeLanding) { leaveCategoryPage(); return; }
  const homeCategory = e.target.closest('[data-home-category]');
  if (homeCategory) {
    const category = homeCategory.dataset.category, sub = homeCategory.dataset.homeSubcategory || 'all', inPage = Boolean(homeCategory.closest('#hcCategoryNav, #hcFilters'));
    // The open category again, in the filters: fold or unfold its types. A folded type no longer filters.
    if (homeCategory.closest('#hcFilters') && sub !== 'all' && sub === state.activeSubcategory) {
      state.categoryTypesClosed = !state.categoryTypesClosed;
      if (state.categoryTypesClosed) state.activeDetailType = 'all';
      renderProducts(); return;
    }
    if (!inPage || !isCurrentCategorySelection(category, sub)) openCategoryPage(category, sub, { preserveScroll: inPage });
    return;
  }
  const homeNav = e.target.closest('[data-category-page="true"]');
  if (homeNav) { openCategoryPage(homeNav.dataset.category); return; }
  const homeBack = e.target.closest('[data-category-home]');
  if (homeBack) { leaveCategoryPage(); return; }
  const homeProduct = e.target.closest('[data-home-product]');
  if (homeProduct) { void openProduct(homeProduct.dataset.homeProduct); return; }
  if (e.target.closest('[data-category-unsorted]')) {
    if (state.activeSubcategory !== 'all') openCategoryPage(state.activeCategory, 'all');
    state.categoryUnsortedOnly = !state.categoryUnsortedOnly; state.activeDetailType = 'all'; renderProducts(); return;
  }
  const screenPick = e.target.closest('[data-screen-pick]');
  if (screenPick) { pickScreen(screenPick.dataset.screenPick, screenPick.dataset.value); return; }
  const typeLink = e.target.closest('[data-category-type]');
  if (typeLink) { const type = typeLink.dataset.categoryType; state.activeDetailType = state.activeDetailType !== type ? type : type.includes(TYPE_MARK) ? typeRoot(type) : 'all'; renderProducts(); return; }
  const subCategory = e.target.closest('[data-category-sub]');
  if (subCategory) {
    const category=subCategory.dataset.category || state.activeCategory;
    // Tapping the category that is already shown changes nothing: keep the page still (no redraw / jump).
    if (isCurrentCategorySelection(category, subCategory.dataset.categorySub || 'all')) return;
    openCategoryPage(category,subCategory.dataset.categorySub||'all');
    return;
  }
  const b = e.target.closest('[data-category]');
  if (b) {
     const activeView=document.querySelector('.view.active')?.id;
     if(activeView==='view-category' && b.dataset.category!=='all' && isCurrentCategorySelection(b.dataset.category, 'all')) return;
     if(activeView==='view-category' && b.dataset.category!=='all') openCategoryPage(b.dataset.category);
     else if(activeView==='view-category' && b.dataset.category==='all') leaveCategoryPage();
     else if(activeView==='view-home' && b.closest('#categoryStrip') && b.dataset.category!=='all') openCategoryPage(b.dataset.category);
     else setCategory(b.dataset.category);
     return;
   }
  const subcategory = e.target.closest('[data-marketplace-subcategory]');
  if (subcategory) {
    state.activeSubcategory = subcategory.dataset.marketplaceSubcategory || 'all';
    state.activeDetailType = 'all';
    state.activeSpecFilters = {};
    renderProducts();
  }
});
  document.querySelectorAll('[data-tag]').forEach((b) => b.addEventListener('click', () => {
    state.searchTerm = b.dataset.tag;
    $('searchInput').value = state.searchTerm;
    void loadProducts();
  }));
  $('clearCategoryFilters')?.addEventListener('click', () => {
    document.querySelectorAll('[data-spec-filter]').forEach(input => { input.checked = false; });
    document.querySelectorAll('[data-price-filter]').forEach(input => { input.value = ''; });
    state.activeCondition = 'all'; state.categoryStatus = 'all'; state.activePriceType = 'all';
    document.querySelectorAll('[data-price-type-filter]').forEach(input => { input.checked = input.value === 'all'; });
    if(state.activeCategory && state.activeCategory!=='all') openCategoryPage(state.activeCategory,'all');
  });
  $('clearFilters').addEventListener('click', () => {
    state.searchTerm = '';
    state.activeCondition = 'all';
    state.categoryStatus = 'all';
    state.activePriceType = 'all';
    document.querySelectorAll('[data-price-type-filter]').forEach(input => { input.checked = input.value === 'all'; });
    state.activeSpecFilters = {};
    state.activeSubcategory = 'all';
    state.activeDetailType = 'all';
    state.specPriceMin = '';
    state.specPriceMax = '';
    document.querySelectorAll('[data-spec-filter]').forEach(input => { input.checked = false; });
    document.querySelectorAll('[data-price-filter]').forEach(input => { input.value = ''; });
    $('searchInput').value = '';
    setCategory('all');
  });

  // Marketplace sort controls
  const sortButtons = document.querySelectorAll('[data-sort-value]');
  const syncMarketplaceSortState = () => {
    sortButtons.forEach((button) => {
      const active = button.dataset.sortValue === state.marketplaceSort;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const categorySortSelect = $('categorySortSelect');
    if (categorySortSelect) categorySortSelect.value = state.marketplaceSort;
  };
  syncMarketplaceSortState();
  document.querySelectorAll('[data-price-type-filter]').forEach(input => input.addEventListener('change', () => {
    if (!input.checked || !['all', 'free', 'paid'].includes(input.value)) return;
    state.activePriceType = input.value;
    renderProducts();
  }));
  $('categorySortSelect')?.addEventListener('change', (event) => {
    const sortValue = event.target.value;
    if (!['low', 'high', 'newest'].includes(sortValue)) return;
    state.marketplaceSort = sortValue;
    syncMarketplaceSortState();
    renderProducts();
  });
  initProductInfiniteScroll();
  $('categoryActiveFilters')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove-filter]');
    if (button) removeCategoryFilter(button);
  });
  $('categoryFilterToggle')?.addEventListener('click', (event) => {
    const view = $('view-category');
    if (window.matchMedia('(max-width:640px)').matches) { openCategoryFilterDrawer(); return; }
    const open = view.classList.toggle('category-filters-open');
    event.currentTarget.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest?.('[data-close-category-filters]')) closeCategoryFilterDrawer();
  });
  const applyPriceFilter = () => {
    const [low, high] = ['min', 'max'].map(end => $('hcFilters').querySelector(`[data-price-filter="${end}"]`)?.value.trim() || '');
    const turned = low !== '' && high !== '' && Number(low) > Number(high);
    state.specPriceMin = turned ? high : low; state.specPriceMax = turned ? low : high;
    renderProducts();
  };
  $('hcFilters')?.addEventListener('change', event => {
    const input = event.target.closest('[data-spec-filter]');
    if (!input) return;
    const key = input.dataset.specFilter, chosen = new Set(state.activeSpecFilters[key] || []);
    if (input.checked) chosen.add(input.value); else chosen.delete(input.value);
    state.activeSpecFilters[key] = [...chosen];
    renderProducts();
  });
  $('hcFilters')?.addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.closest('[data-price-filter]')) { event.preventDefault(); applyPriceFilter(); } });
  $('hcFilters')?.addEventListener('click', event => {
    if (event.target.closest('[data-price-go]')) { applyPriceFilter(); return; }
    const more = event.target.closest('[data-filter-more]');
    if (more) { state.filterMoreOpen = { ...state.filterMoreOpen, [more.dataset.filterMore]: true }; renderCategoryFilters(); return; }
    const pick = event.target.closest('[data-condition-pick]');
    if (pick) { state.activeCondition = pick.dataset.conditionPick; state.categoryStatus = state.activeCondition; renderProducts(); }
  });

  document.querySelector('.amazon-filter-sidebar')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-sort-value]');
    if (!button) return;
    const sortValue = button.dataset.sortValue;
    if (!['low', 'high', 'newest'].includes(sortValue)) return;
    state.marketplaceSort = sortValue;
    syncMarketplaceSortState();
    renderProducts();
  });

  bindProductDetailTransitionNavigation();

  // Product Grid Delegation
  $('productGrid').addEventListener('click', onProductCardClick);

  // Keep the visible view in sync with browser Back / Forward navigation.
  const handleAppRouteChange = () => {
    const routeParts = appRouteFromLocation().split('/').filter(Boolean);
    const routeName = routeParts[0] || 'home';
    let routeId = '';
    try { routeId = routeParts[1] ? decodeURIComponent(routeParts[1]) : ''; } catch {}

    const activeView = document.querySelector('.view.active')?.id?.replace(/^view-/, '') || '';
    if (activeView === 'product' && productDetailTransition?.canReturn &&
        routeName === productDetailTransition.sourceViewName &&
        beginProductDetailBack(routeName, true)) return;
    if (routeName === 'systems') { syncAppRoute('category/systems',{replace:true}); openCategoryPage('systems', 'all', { fromHistory: true, preserveScroll: true }); return; }
        if (routeName === 'category') {
      let categorySubroute='all'; try { categorySubroute=routeParts[2]?decodeURIComponent(routeParts[2]):'all'; } catch {}
      const resolved=resolveMarketplaceSubcategory(routeId,categorySubroute);
      if(!MARKETPLACE_TAXONOMY[routeId] || !resolved){ renderCategoryNotFound(routeId,categorySubroute); return; }
      const canonical=categoryRoute(routeId,resolved.value);
      if(appRouteFromLocation()!==canonical) syncAppRoute(canonical,{replace:true});
      const currentCategorySelection=state.activeSubcategory;
      if(activeView==='category' && state.activeCategory===routeId && (currentCategorySelection||'all')===resolved.value) return;
      // Back from a product to the same category: show the page as it was (filters, loaded cards, scroll) —
      // reopening it reset the list and re-rendered every card, which blinked.
      if(activeView==='product' && state.activeCategory===routeId && (currentCategorySelection||'all')===resolved.value && state.lastProductGridHtml){ void showView('category',{fromHistory:true,preserveScroll:true}); return; }
      openCategoryPage(routeId, resolved.value, {fromHistory:true,preserveScroll:true});
      return;
    }
    if (routeName === 'home') {
      if (activeView === 'category') leaveCategoryPage({fromHistory:true,preserveScroll:true});
      else {
        document.querySelector('.home-layout-shell')?.classList.remove('is-category-results');
        $('marketplaceCategoryPage')?.setAttribute('hidden','');
        if (activeView !== 'home') void showView('home',{fromHistory:true,preserveScroll:true});
      }
      return;
    }
    if (routeName === 'product' && routeParts[1] === 'job') {
      syncAppRoute('home',{replace:true});
      void showView('home', { fromHistory: true, preserveScroll: true });
      return;
    }
    if (routeName === 'product' && routeId) {
      if (activeView === 'product' && String(state.currentProduct?.id || '') === routeId && !state.currentProduct?.listing_type) return;
      const navigationId = ++state.routeSyncNavigationId;
      void openProduct(routeId, { preserveScroll: true, routeSyncNavigationId: navigationId });
      return;
    }

    if (routeName === 'join') { if (routeId) void openJoinDialog(routeId); return; }
    const allowedRoutes = ['home', 'profile', 'seller', 'admin', 'stock'];
    const nextView = allowedRoutes.includes(routeName) ? routeName : 'home';
    if (activeView === nextView) return;
    ++state.routeSyncNavigationId;
    void showView(nextView, { fromHistory: true, preserveScroll: true });
  };
  window.addEventListener('popstate', handleAppRouteChange);
  window.addEventListener('hashchange', handleAppRouteChange);

  // Header & Navigation

  $('postAdBtn').addEventListener('click', () => {
    if (!requireLogin()) return;
    if (!can('post')) { toast('មានតែ Admin Houtly ប៉ុណ្ណោះដែលអាចប្រកាសផលិតផលបាន។', 'error'); return; }
    void renderProductForm();
  });
  $('mobilePostBtn').addEventListener('click', () => $('postAdBtn').click());
  $('floatingPostBtn')?.addEventListener('click', () => $('postAdBtn').click());
  // Touching / hovering a post button starts the location download before the form is needed.
  ['postAdBtn', 'mobilePostBtn', 'floatingPostBtn'].forEach(id => {
    const button = $(id);
    if (!button) return;
    ['pointerenter', 'pointerdown', 'focus'].forEach(type => button.addEventListener(type, () => { if (state.session) prefetchCambodiaGeo(); }, { once: true, passive: true }));
  });
  $('postViaTelegram').addEventListener('click', () => {
    closeModal('productFormModal');
    const bot = state.postBot;
    if (bot?.linked) { window.open('https://t.me/' + encodeURIComponent(bot.bot_username), '_blank', 'noopener'); return; }
    // The bot recognises the Admin by the Telegram linked to this account.
    toast('សូមភ្ជាប់ Telegram ជាមួយគណនីនេះជាមុនសិន។', 'warning');
    showView('profile');
    setTimeout(() => document.querySelector('[data-open-profile-modal="telegramSecurityModal"]')?.click(), 300);
  });
  $('productKind').addEventListener('click', event => {
    const kind = event.target.closest('[data-product-kind]')?.dataset.productKind;
    if (!kind || kind === $('productFormModal').dataset.form) return;
    postAuto.kindChosen = true; postAuto.kind = false;
    setProductFormKind(kind);
    if (kind === 'product') fillPostFromTitle();
    schedulePostingDraftSave($('productForm'), 'product');
  });
  $('productForm').addEventListener('change', event => { if (event.target.matches('[data-screen-cut], #pfScreenDevice')) syncScreenFields(); });
  $('productCategory').addEventListener('change', () => { renderProductTaxonomy($('productCategory').value); });
  $('productDetailType').addEventListener('change', () => renderProductSpecFields($('productCategory').value));
  $('productSubcategory').addEventListener('change', () => renderProductTypeOptions($('productCategory').value, ''));
  bindPostAuto();
  bindPostingDraftPersistence();
  applySiteTheme(document.documentElement.dataset.theme, false);
  $('themeToggleBtn')?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'colorful' ? 'dark' : 'colorful';
    applySiteTheme(nextTheme);
  });
  $('notificationBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleDrop('notificationMenu'); void markNoticesRead(); });
  // Phones: notifications live in the bottom bar (next to «គណនី»); the menu opens as a sheet above it.
  // The header's backdrop-filter traps position:fixed children, so on phones the menu is moved to <body>
  // (as a sheet above the bottom bar) and moved back under the bell for the PC header.
  const notifMenu = $('notificationMenu');
  const notifHome = notifMenu?.parentElement;
  const placeNotifMenu = (asSheet) => {
    if (!notifMenu) return;
    if (asSheet && notifMenu.parentElement !== document.body) document.body.appendChild(notifMenu);
    if (!asSheet && notifHome && notifMenu.parentElement !== notifHome) notifHome.appendChild(notifMenu);
    notifMenu.classList.toggle('is-sheet', asSheet);
  };
  $('notificationBtn').addEventListener('click', () => placeNotifMenu(false), true);
  $('mobileNotifBtn')?.addEventListener('click', (e) => { e.stopPropagation(); placeNotifMenu(true); toggleDrop('notificationMenu'); void markNoticesRead(); });
  $('accBellBtn')?.addEventListener('click', openAccNotices);
  $('profileMenuBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleDrop('profileMenu'); });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#profileMenu,#profileMenuBtn,#notificationMenu,#notificationBtn,#mobileNotifBtn,#accBellBtn')) closeDropdowns();
  });

  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => showView(b.dataset.view)));
  document.querySelectorAll('[data-action]').forEach((b) => b.addEventListener('click', () => {
    const a = b.dataset.action;
    if (a === 'profile') showView('profile');
    if (a === 'admin') showView('admin');
    if (a === 'stock') showView('stock');
    if (a === 'saved') void openSavedDrawer();
    if (a === 'post-ad') {
      if (!requireLogin()) return;
      if (!can('post')) { toast('មានតែ Admin Houtly ប៉ុណ្ណោះដែលអាចប្រកាសផលិតផលបាន។', 'error'); return; }
      void renderProductForm();
    }
    if (a === 'cart' && b.closest('#mobileMarketNav')) openCart();
    if (a === 'login') openAuth();
    if (a === 'logout') void (async () => {
      if (!(await confirmLogout())) return;
      await state.supabase.auth.signOut();
      state.session = null; state.chatInboxLoaded = false;
      state.me = null;
      state.savedIds.clear();
      state.savedListingKeys.clear();
      state.savedListings = [];
      updateSavedCount();
      
      syncHeader();
      showView('home');
      toast('បានចាកចេញពីគណនីរួចរាល់។');
    })();
  }));

  // Auth Form
  document.querySelectorAll('[data-auth-mode]').forEach((b) => b.addEventListener('click', () => setAuthMode(b.dataset.authMode)));
  $('googleLoginBtn').addEventListener('click', async () => {
    if (authNeedsAgreement()) return;
    const button = $('googleLoginBtn');
    if (!state.supabase) {
      toast('ប្រព័ន្ធ Login មិនទាន់ភ្ជាប់ Supabase ទេ។ សូមទាក់ទងអ្នកលក់។', 'error');
      return;
    }

    button.disabled = true;
    try {
      sessionStorage.setItem('houtly.googleOAuthPending', '1');
      const redirectTo = new URL('/', window.location.origin).toString();
      const { error } = await state.supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo }
      });
      if (error) throw error;
    } catch (error) {
      try { sessionStorage.removeItem('houtly.googleOAuthPending'); } catch {}
      toast(error.message || 'មិនអាចចូលតាម Google បានទេ។', 'error');
      button.disabled = false;
    }
  });
  $('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (authNeedsAgreement()) return;
    const identity = $('authIdentity').value.trim();
    const password = $('authPassword').value;
    const isEmail = identity.includes('@');
    $('authSubmit').disabled = true;
    try {
      if (!state.supabase) {
        throw new Error('ប្រព័ន្ធ Login មិនទាន់ភ្ជាប់ Supabase ទេ។ សូមទាក់ទងអ្នកលក់។');
      }

      const isRegister = state.authMode === 'register';
      const captchaToken = await authCaptchaToken();
      const captcha = captchaToken ? { captchaToken } : {};
      const res = isRegister
        ? await state.supabase.auth.signUp(isEmail
            ? { email: identity, password, options: { data: { display_name: $('authName').value.trim() }, ...captcha } }
            : { phone: identity, password, options: captcha })
        : await state.supabase.auth.signInWithPassword(isEmail
            ? { email: identity, password, options: captcha }
            : { phone: identity, password, options: captcha });

      if (res.error) throw res.error;

      state.session = res.data.session || null;
      const authRevision = ++state.authRevision;
      if (!state.session) {
        if (isRegister) {
          toast('បានបង្កើតគណនី។ សូមពិនិត្យ Email ឬ SMS ដើម្បីផ្ទៀងផ្ទាត់ មុនចូលប្រើ។');
          return;
        }
        throw new Error('ការផ្ទៀងផ្ទាត់មិនបានបង្កើត Session ទេ។ សូមពិនិត្យគណនី ឬការកំណត់ Supabase។');
      }

      let profileLoaded = true;
      try {
        await loadIdentity(state.session, authRevision);
      } catch (profileError) {
        // Authentication already succeeded; keep the valid session and let profile data retry later.
        profileLoaded = false;
        console.warn('Login succeeded but profile loading failed:', profileError.message);
        state.me = {
          user: {
            id: state.session.user?.id,
            email: state.session.user?.email || null,
            phone: state.session.user?.phone || null
          },
          profile: {
            display_name: state.session.user?.user_metadata?.display_name
              || state.session.user?.email?.split('@')[0]
              || 'គណនីអ្នកប្រើប្រាស់'
          },
          vendor: null,
          isAdmin: false
        };
      }

      syncHeader();
      closeModal('authModal');
      if (profileLoaded) toast(isRegister ? 'បានបង្កើតគណនីអតិថិជនជោគជ័យ!' : 'បានចូលគណនីជោគជ័យ!');
      else toast('បានចូលគណនី ប៉ុន្តែព័ត៌មានប្រវត្តិរូបមិនទាន់អាចទាញបានទេ។', 'warning');
    } catch (err) {
      toast(/captcha/i.test(err.message || '') ? 'មិនទាន់ផ្ទៀងផ្ទាត់ថាមិនមែនជា Bot ទេ។ សូមសាកម្ដងទៀត។' : err.message || 'មិនអាចចូលគណនីបានទេ។', 'error');
    } finally {
      resetAuthCaptcha();
      $('authSubmit').disabled = false;
    }
  });

  // Seller Dashboard & Forms
  $('productShortDesc')?.addEventListener('input', updateShortDescriptionCounter);
  $('productYoutubeVideoUrl')?.addEventListener('input', updateProductYoutubePreview);
  $('productImage')?.addEventListener('change', (event) => {
    const selected = Array.from(event.currentTarget.files || []);
    const current = state.selectedProductImages || [];
    const accepted = [];
    const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
    for (const file of selected) {
      if (!allowed.has(file.type)) { toast('សូមប្រើ JPG, PNG ឬ WEBP ប៉ុណ្ណោះ។', 'error'); continue; }
      if (file.size > 20 * 1024 * 1024) { toast('រូបភាពនីមួយៗមិនអាចធំជាង ២០MB បានទេ។', 'error'); continue; }
      if (current.length + accepted.length >= 10) { toast('អាចដាក់រូបភាពបានអតិបរមា ១០ រូបប៉ុណ្ណោះ។', 'error'); break; }
      accepted.push({ kind: 'new', file: file, previewUrl: URL.createObjectURL(file) });
    }
    state.selectedProductImages = current.concat(accepted);
    renderProductImageAlbum();
    event.currentTarget.value = '';
  });
  bindProductImageDrag();
  $('productImageAlbum')?.addEventListener('click', (event) => {
    const mainButton = event.target.closest('.pf-main');
    const removeButton = event.target.closest('[data-product-image-remove]');
    const images = state.selectedProductImages || [];
    if (mainButton) {
      moveProductImage([...event.currentTarget.querySelectorAll('.pf-photo')].indexOf(mainButton.parentNode), 0);
      return;
    }
    if (removeButton) {
      const index = Number(removeButton.dataset.productImageRemove);
      const removed = images[index];
      if (!removed) return;
      if (removed.kind === 'new' && removed.previewUrl) URL.revokeObjectURL(removed.previewUrl);
      images.splice(index, 1);
      renderProductImageAlbum();
    }
  });

  // One stock box (the status select is hidden): empty = in stock, 0 = out of stock, more = in stock.
  $('productStockQuantity')?.addEventListener('input', (e) => {
    const v = e.target.value.trim();
    if (!$('productStock')) return;
    $('productStock').value = v === '' || Number(v) > 0 ? '1' : '0';
  });
  const resetProductFormAfterSave = () => {
    const form = $('productForm');
    revokeProductImagePreviews();
    clearPostingDraft('product', form);
    form.reset();
    state.selectedProductImages = [];
    state.productFormTags = [];
    renderProductImageAlbum();
    updateShortDescriptionCounter();
    updateProductYoutubePreview();
    $('productFormModal').dataset.postingDraftKey = '';
    closeModal('productFormModal');
  };
  // «រក្សាទុក ហើយផុសមួយទៀត»: category, details, price and condition stay; photos, name and words start again.
  let postedInARow = false;
  const prepareNextProduct = () => {
    const form = $('productForm');
    revokeProductImagePreviews();
    state.selectedProductImages = [];
    ['productTitle', 'productStockQuantity', 'productShortDesc', 'productDescription', 'productYoutubeVideoUrl'].forEach(field => { $(field).value = ''; });
    $('productStock').value = '1';
    renderProductImageAlbum(); updateShortDescriptionCounter(); updateProductYoutubePreview();
    clearPostingDraft('product', form);
    // The kept details may follow the next name.
    postAuto = { sub: $('productSubcategory').value, type: $('productDetailType').value }; ['brand', 'connectivity', 'color'].forEach(key => { postAuto[key] = postAutoInput(key)?.value; });
    postedInARow = true;
    form.querySelector('.pf-body').scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    $('productTitle').focus({ preventScroll: true });
  };
  // The lists behind the form show the new products once it is closed.
  $('productFormModal').addEventListener('click', event => {
    if (!postedInARow || !event.target.closest('[data-close]')) return;
    postedInARow = false;
    void refreshAccessoriesAfterProductSave();
  });
  const refreshAccessoriesAfterProductSave = async (editedId = '') => {
    state.productsCacheByKey?.clear();
    if ($('adminProdList')?.offsetParent) void loadAdminProducts();
    // After an edit, or any save from the Admin panel, stay on the same page: the product page shows
    // the new details, other pages just refresh their lists. Only a new post made elsewhere opens the category list.
    const onAdmin = Boolean($('view-admin')?.classList.contains('active'));
    if (editedId || onAdmin) {
      if (editedId) productDetailMemory.delete(String(editedId));
      state.products = [];
      state.lastRenderedProductsKey = '';
      state.lastProductGridHtml = '';
      const onThisProduct = editedId && $('view-product')?.classList.contains('active') && String(state.currentProduct?.id || '') === String(editedId);
      if (onThisProduct) await openProduct(editedId, { fromHistory: true });
      else if (!onAdmin) await loadProducts({ force: true });
      return;
    }
    state.products = [];
    state.lastRenderedProductsKey = '';
    state.lastProductGridHtml = '';
    state.productFilterSignature = '';
    state.marketplaceSort = 'newest';
    state.categoryVisibleCount = PRODUCT_PAGE_SIZE;
    document.querySelectorAll('[data-sort-value]').forEach(button => {
      const active = button.dataset.sortValue === 'newest';
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const sortSelect = $('categorySortSelect');
    if (sortSelect) sortSelect.value = 'newest';
    document.querySelectorAll('[data-price-type-filter]').forEach(input => { input.checked = input.value === 'all'; });
    document.querySelectorAll('[data-price-filter]').forEach(input => { input.value = ''; });
    document.querySelectorAll('[data-location-filter]').forEach(input => { input.value = ''; });
    await openCategoryPage('computer_accessories', 'all');
  };
  $('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    // Enter sends the form through the first button, hidden while editing: an edit is always a plain save.
    const another = !$('editProductId').value && e.submitter?.id === 'productSaveNext';
    const saveButton = $(another ? 'productSaveNext' : 'productSaveButton'), otherButton = $(another ? 'productSaveButton' : 'productSaveNext');
    if (saveButton?.disabled || otherButton.disabled) return;
    const id = $('editProductId').value;
    const selectedImages = (state.selectedProductImages || []).slice();
    const newImages = selectedImages.filter((item) => item.kind === 'new');
    const existingImages = selectedImages.filter((item) => item.kind === 'existing');
    if (selectedImages.length > 10) { toast('អាចដាក់រូបភាពបានអតិបរមា ១០ រូប។', 'error'); return; }
    const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
    if (newImages.some((item) => !allowed.has(item.file.type) || item.file.size > 20 * 1024 * 1024)) {
      toast('សូមប្រើ JPG / PNG / WEBP ហើយរូបនីមួយៗមិនលើស ២០MB។', 'error'); return;
    }
    const film = isScreenForm() ? screenFormData() : null;
    if (film?.error) { toast(film.error, 'error'); return; }
    const shortDesc = $('productShortDesc').value.trim();
    const fullDesc = [$('productDescription').value.trim(), film?.lines].filter(Boolean).join('\n\n');
    const productLocation = $('productLocation').value.trim() || 'ភ្នំពេញ';
    { const op = $('productOriginalPrice')?.value, sell = Number($('productPrice').value);
      if (op !== undefined && op !== '' && Number(op) > 0 && !(Number(op) > sell)) { toast('តម្លៃដើម មុនបញ្ចុះ ត្រូវតែធំជាងតម្លៃលក់។', 'error'); $('productOriginalPrice')?.focus(); return; } }
    const payload = {
      title: $('productTitle').value.trim(), price: Number($('productPrice').value),
      original_price: $('productOriginalPrice')?.value === '' ? null : Number($('productOriginalPrice')?.value),
      category: $('productCategory').value, location: productLocation,
      condition: $('productCondition').value, short_description: stripProductDescMarkers(shortDesc),
      description: composeProductDescription(shortDesc, fullDesc),
      stock: Number($('productStock')?.value ?? 1), stock_quantity: stockQuantityPayload($('productStockQuantity')?.value),
      tags: (state.productFormTags || []).slice(0, PRODUCT_TAG_LIMIT),
      youtube_video_url: $('productYoutubeVideoUrl').value.trim()
    };
    const originalSaveButtonHTML = saveButton?.innerHTML || '';
    let saveSucceeded = false;
    let productSaved = false;
    let detailsFailed = false;
    let savedId = '';
    let uploadingPhotoItems = [];
    if (saveButton) {
      saveButton.disabled = otherButton.disabled = true;
      // This form saves through several API requests; keep one shared loader active
      // for the whole operation instead of stacking a local spinner with api() feedback.
      uxBusy(saveButton);
    }
    try {
      const r = id
        ? await api('/api/products/' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify(payload) })
        : await api('/api/products', { method: 'POST', body: JSON.stringify(payload) });
      const productId = r.data?.id;
      if (!productId) throw new Error('ផលិតផលត្រូវបានឆ្លើយតបដោយគ្មានលេខសម្គាល់។ សូមពិនិត្យទំព័រ Accessories ម្ដងទៀត។');
      productSaved = true;
      savedId = productId;
      // The server keeps original_price only when it saved it; say so instead of failing silently.
      if (payload.original_price && r.data && Object.prototype.hasOwnProperty.call(r.data, 'original_price') && Number(r.data.original_price) !== payload.original_price) toast('មិនអាចរក្សាទុកតម្លៃដើម មុនបញ្ចុះ បានទេ។', 'error');
      const cached = () => (state.sellerProductCache || []).find((item) => String(item.id) === String(productId));
      const keepIds = new Set(existingImages.map((item) => String(item.id)));
      const removedImages = (cached()?.product_images || []).filter((image) => image.id && !keepIds.has(String(image.id)));
      const removeOldImages = async () => {
        for (const image of removedImages.splice(0)) {
          await api('/api/products/' + encodeURIComponent(productId) + '/images/' + encodeURIComponent(image.id), { method: 'DELETE' });
          const entry = cached();
          if (entry) entry.product_images = entry.product_images.filter((item) => String(item.id) !== String(image.id));
        }
      };
      // Old photos go only after the new ones are in, so a failed upload loses nothing.
      // A product holds 10 at most: when both do not fit, room is made first.
      if ((cached()?.product_images || []).length + newImages.length > 10) await removeOldImages();
      let uploadedImages = [];
      const uploadStatus = $('productUploadStatus');
      const uploadLabel = $('productUploadLabel');
      const uploadProgress = $('productUploadProgressBar');
      if (uploadStatus) uploadStatus.hidden = newImages.length === 0;
      if (uploadProgress) uploadProgress.style.width = '0%';
      if (newImages.length) {
        const albumNodes = Array.from($('productImageAlbum')?.querySelectorAll('.product-album-item') || []);
        uploadingPhotoItems = selectedImages.map((item, index) => item.kind === 'new' ? albumNodes[index] : null).filter(Boolean);
        uploadingPhotoItems.forEach(item => item.classList.add('ux-uploading'));
        const form = new FormData();
        newImages.forEach(item => form.append('images', item.file));
        if (uploadLabel) uploadLabel.textContent = 'កំពុងបង្ហោះរូបភាព ' + newImages.length + ' រូប · 0%';
        const uploaded = await apiUploadWithProgress(
          '/api/products/' + encodeURIComponent(productId) + '/images',
          form,
          percent => {
            if (uploadLabel) uploadLabel.textContent = 'កំពុងបង្ហោះរូបភាព ' + newImages.length + ' រូប · ' + percent + '%';
            if (uploadProgress) uploadProgress.style.width = percent + '%';
          }
        );
        uploadedImages = uploaded.data || [];
        // They are saved now: another try must not send them again.
        newImages.forEach((item, index) => {
          const image = uploadedImages[index], at = state.selectedProductImages.indexOf(item);
          if (image && at >= 0) state.selectedProductImages[at] = { kind: 'existing', id: image.id, image_url: image.image_url };
        });
        if (!cached()) state.sellerProductCache = [{ id: productId, product_images: [] }, ...(state.sellerProductCache || [])];
        cached().product_images = [...(cached().product_images || []), ...uploadedImages];
      }
      await removeOldImages();
      if (uploadStatus) uploadStatus.hidden = true;
      const uploadedByFile = new Map(newImages.map((item, index) => [item, uploadedImages[index]]));
      const orderedIds = selectedImages.map((item) => item.kind === 'existing' ? item.id : uploadedByFile.get(item)?.id).filter(Boolean);
      if (orderedIds.length) {
        await api('/api/products/' + encodeURIComponent(productId) + '/images/order', {
          method: 'PATCH', body: JSON.stringify({ image_ids: orderedIds })
        });
      }
      try {
        await api('/api/products/' + encodeURIComponent(productId) + '/listing-details', {
          method: 'PUT',
          body: JSON.stringify({
            category: payload.category,
            subcategory: $('productSubcategory').value,
            detail_type: film ? film.device : $('productDetailType').value,
            specifications: {...collectListingSpecs($('productForm')), ...film?.specs, ...($('productForm').elements.google_map_url?.value.trim() ? {google_map_url:$('productForm').elements.google_map_url.value.trim()} : {})},
            province_code: $('productProvinceCode').value,
            district_code: $('productDistrictCode').value,
            commune_code: $('productCommuneCode').value,
            village_code: $('productVillageCode').value
          })
        });
      } catch (detailsError) {
        detailsFailed = true;
        throw detailsError;
      }
      if (another) prepareNextProduct();
      else { resetProductFormAfterSave(); await refreshAccessoriesAfterProductSave(id); }
      saveSucceeded = true;
      if (Number(payload.stock) === 0 || payload.stock_quantity === 0) {
        toast('ផលិតផលបានរក្សាទុករួច ប៉ុន្តែមិនបង្ហាញនៅទំព័រ Accessories ទេ ព្រោះស្ថានភាពអស់ស្តុក។ សូមប្ដូរទៅ «មានស្តុក» ដើម្បីបង្ហាញ។', 'warning');
      } else {
        toast(another ? marketplaceUiText('បានផុស «{name}»។ បន្តដាក់រូបថ្មី។').replace('{name}', payload.title) : 'បានរក្សាទុកទំនិញជោគជ័យ!');
      }
    } catch (err) {
      if (productSaved) {
        // The words and price are saved; the form stays with its photos so «រក្សាទុក» can try again.
        $('editProductId').value = savedId;
        clearPostingDraft('product', $('productForm'));
        $('productFormModal').dataset.postingDraftKey = '';  // closed and opened again, it loads what is saved
        postedInARow = true;  // closing the form refreshes the lists behind it
        productDetailMemory.delete(String(savedId));
        state.productsCacheByKey?.clear();
        renderProductImageAlbum();
        console.warn('Product saved, but a later step failed:', err.message);
        toast(detailsFailed ? marketplaceUiText('ទំនិញបានរក្សាទុកហើយ ប៉ុន្តែប្រភេទ និងព័ត៌មានលម្អិតមិនទាន់ចូល។ សូមចុច «រក្សាទុក» ម្តងទៀត។') : marketplaceUiText('ព័ត៌មានទំនិញបានរក្សាទុកហើយ ប៉ុន្តែរូបភាពមិនទាន់ចូលគ្រប់។ សូមចុច «រក្សាទុក» ម្ដងទៀត។') + (err.message ? ' (' + err.message + ')' : ''), 'warning');
        if (Number(payload.stock) === 0 || payload.stock_quantity === 0) {
          toast('ផលិតផលបានរក្សាទុករួច ប៉ុន្តែមិនបង្ហាញនៅទំព័រ Accessories ទេ ព្រោះស្ថានភាពអស់ស្តុក។ សូមប្ដូរទៅ «មានស្តុក» ដើម្បីបង្ហាញ។', 'warning');
        }
      } else {
        toast(err.message || 'មិនអាចរក្សាទុកទំនិញបានទេ។', 'error');
      }
    } finally {
      if ($('productUploadStatus')) $('productUploadStatus').hidden = true;
      uploadingPhotoItems.forEach(item => item.classList.remove('ux-uploading'));
      if (saveButton) {
        saveButton.disabled = otherButton.disabled = false;
        saveButton.innerHTML = originalSaveButtonHTML;
        uxDone(saveButton, saveSucceeded);
      }
    }
  });


  // Unified Chat Events
  // Telegram-style list header: archive back, search, refresh.
  // No refresh button: the list reloads by itself (on open, after sending, on new messages, and every ~20 s while open).
  // Phone: swipe right from the left edge of a conversation goes back to the chat list.

  // Modals & Lightbox Close
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => {
    const kind = Object.keys(POSTING_DRAFT_CONFIG).find(key => POSTING_DRAFT_CONFIG[key].modalId === b.dataset.close);
    if (kind) savePostingDraftNow($(POSTING_DRAFT_CONFIG[kind].formId), kind);
    closeModal(b.dataset.close);
  }));
  document.querySelectorAll('.modal').forEach((m) => m.addEventListener('mousedown', (e) => {
    if (e.target !== m) return;
    if (Object.values(POSTING_DRAFT_CONFIG).some(config => config.modalId === m.id)) return;
    closeModal(m.id);
  }));
  $('productLightboxClose')?.addEventListener('click', closeProductLightbox);
  document.addEventListener('keydown', (e) => {
    if (state.productLightboxOpen && !e.target.closest('input, textarea, select, [contenteditable="true"]')) {
      if (e.key === '+' || e.key === '=') { e.preventDefault(); productDetailZoomController?.zoomIn(); }
      else if (e.key === '-') { e.preventDefault(); productDetailZoomController?.zoomOut(); }
      else if (e.key === '0') { e.preventDefault(); productDetailZoomController?.reset(); }
    }
    if (e.key === 'Escape') {
      // The settings panel closes itself: it asks first when something is not saved.
      document.querySelectorAll('.modal.open:not(.st-modal)').forEach((m) => {
        const kind = Object.keys(POSTING_DRAFT_CONFIG).find(key => POSTING_DRAFT_CONFIG[key].modalId === m.id);
        if (kind) savePostingDraftNow($(POSTING_DRAFT_CONFIG[kind].formId), kind);
        closeModal(m.id);
      });
      closeDropdowns();
      if (state.productLightboxOpen) closeProductLightbox();
      document.querySelector('.seller-chat-image-preview-close')?.click();
      syncBodyScrollLock();
    }
  });

  // Home sidebar navigation
  document.querySelectorAll('[data-home-side]').forEach((button) => button.addEventListener('click', () => {
    const action = button.dataset.homeSide;
    if (action === 'home') { state.searchTerm = ''; if ($('searchInput')) $('searchInput').value = ''; setCategory('all'); void showView('home'); }
    else if (action === 'cart') openCart();
    else if (action === 'viewed') void openViewedDrawer();
    else if (action === 'saved') void openSavedDrawer();
    else if (action === 'orders') { if (!requireLogin()) return; state.profileTab = 'history'; state.orderFilter = 'all'; void showView('profile').then(() => renderProfileTab()); }
  }));
  const moveProductGallery = (direction) => { const images = (state.currentProduct?.product_images || []).filter((item) => item?.image_url); if (!images.length) return; state.productGalleryIndex = (state.productGalleryIndex + direction + images.length) % images.length; updateProductLightbox(); };
  $('productLightboxPrev')?.addEventListener('click', () => moveProductGallery(-1));
  $('productLightboxNext')?.addEventListener('click', () => moveProductGallery(1));
  const lightbox = $('productLightbox');
  const lightboxImage = $('productLightboxImage');
  productDetailZoomController = createDetailImageZoomController(lightbox, ({ zoom, panX, panY }) => {
    state.productLightboxZoom = zoom;
    state.productLightboxPanX = panX;
    state.productLightboxPanY = panY;
  });
  productDetailZoomController.setImage(lightboxImage);
  $('productLightboxZoomIn')?.setAttribute('data-detail-zoom', 'in');
  $('productLightboxZoomOut')?.setAttribute('data-detail-zoom', 'out');
  $('productLightboxZoomReset')?.setAttribute('data-detail-zoom', 'reset');


  // Shared image preview for image upload controls across the marketplace.
  // Product album and existing profile/document previews keep their dedicated flows.
  const uploadPreviewUrls = new WeakMap();
  const uploadPreviewNodes = new WeakMap();
  document.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'file') return;
    if (!String(input.accept || '').toLowerCase().includes('image') || input.dataset.sellerDocInput || input.dataset.hsePic) return;
    if (['productImage', 'avatarUpload', 'coverUpload', 'sellerShopLogo', 'sellerShopCover'].includes(input.id)) return;  // these show the new photo in place

    const files = Array.from(input.files || []).filter(file => file.type.startsWith('image/'));
    const previousUrls = uploadPreviewUrls.get(input) || [];
    previousUrls.forEach(url => URL.revokeObjectURL(url));
    uploadPreviewUrls.set(input, []);

    let preview = uploadPreviewNodes.get(input);
    if (!preview) {
      preview = document.createElement('div');
      preview.className = 'global-image-upload-preview';
      const anchor = input.closest('label') || input;
      anchor.insertAdjacentElement('afterend', preview);
      uploadPreviewNodes.set(input, preview);
    }
    preview.replaceChildren();
    if (!files.length) {
      preview?.remove();
      uploadPreviewNodes.delete(input);
      return;
    }

    const urls = files.map(file => URL.createObjectURL(file));
    uploadPreviewUrls.set(input, urls);
    const grid = document.createElement('div');
    grid.className = 'global-image-upload-grid';
    files.forEach((file, index) => {
      const item = document.createElement('div');
      item.className = 'global-image-upload-item';
      const image = document.createElement('img');
      image.src = urls[index];
      image.alt = file.name || 'Image preview';
      image.loading = 'lazy';
      item.appendChild(image);
      if (files.length > 1) {
        const name = document.createElement('span');
        name.textContent = file.name;
        item.appendChild(name);
      }
      grid.appendChild(item);
    });
    preview.appendChild(grid);
  });


  const selectProfileTab = (tab) => { if (!['overview', 'saved', 'viewed', 'history', 'my-posts', 'seller', 'reviews', 'addresses', 'follows'].includes(tab) || !requireLogin()) return; state.profileTab = tab; state.orderFilter = 'all'; document.querySelectorAll('[data-profile-tab]').forEach((b) => { const active = b.dataset.profileTab === tab; b.classList.toggle('is-active', active); b.classList.toggle('active', active); }); void renderProfileTab(); };
  document.querySelectorAll('[data-profile-tab]').forEach((b) => b.addEventListener('click', () => { selectProfileTab(b.dataset.profileTab); if (!ACC_PHONE.matches && window.matchMedia('(max-width: 860px)').matches) window.scrollTo({ top: 0 }); }));
  document.querySelectorAll('[data-profile-jump]').forEach((b) => b.addEventListener('click', () => selectProfileTab(b.dataset.profileJump)));
  $('profileForm')?.addEventListener('submit', async (e) => {
    e.preventDefault(); if (!requireLogin()) return;
    try { await api('/api/me', { method: 'PATCH', body: JSON.stringify({ display_name: $('profileName')?.value.trim() || '', phone: $('profilePhone')?.value.trim() || '', province: $('profileLocation')?.value || '', bio: $('profileBio')?.value.trim() || '' }) }); await refreshSession(); toast('បានរក្សាទុកព័ត៌មានប្រវត្តិរូបជោគជ័យ!'); await renderProfileTab(); }
    catch (err) { toast(err.message || 'មិនអាចរក្សាទុកប្រវត្តិរូបបានទេ។', 'error'); }
  });
  // Profile settings dialogs (forms and Telegram widget IDs remain unchanged).
  document.querySelectorAll('[data-open-profile-modal]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.openProfileModal === 'telegramSecurityModal' && ACC_PHONE.matches) { openAccSheet('security', 'សុវត្ថិភាព', { mount: $('accSecurityBody') }); return; }
      if (button.dataset.openProfileModal === 'telegramSecurityModal' && accPanelOn()) { openAccPanel('security'); return; }
      const dialog = $(button.dataset.openProfileModal);
      if (dialog && !dialog.open) {
        dialog.showModal();
        syncBodyScrollLock();
      }
    });
  });
  document.querySelectorAll('[data-close-profile-modal]').forEach((button) => {
    button.addEventListener('click', () => $(button.dataset.closeProfileModal)?.close());
  });
  ['profileInfoModal', 'telegramSecurityModal'].forEach((id) => {
    const dialog = $(id);
    dialog?.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog?.addEventListener('close', syncBodyScrollLock);
  });

  const uploadProfileImage = async (inputId, type) => {
    const file = $(inputId)?.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    if (type === 'avatar') {
      setAvatar($('profileAvatar'), previewUrl, profileName());
    } else {
      setProfileCover($('view-profile')?.querySelector('.cover'), previewUrl);
    }

    const form = new FormData();
    form.append('file', file);
    form.append('type', type);
    try {
      const uploadResult = await api('/api/me/media', { method: 'POST', body: form });
      await refreshSession();

      const savedUrl = uploadResult?.data?.[type === 'avatar' ? 'avatar_url' : 'cover_url']
        || state.me?.profile?.[type === 'avatar' ? 'avatar_url' : 'cover_url'];
      if (savedUrl) {
        if (type === 'avatar') setAvatar($('profileAvatar'), savedUrl, profileName());
        else setProfileCover($('view-profile')?.querySelector('.cover'), savedUrl);
      }

      await renderProfileTab();
      toast('បានប្ដូររូបភាពប្រវត្តិរូបជោគជ័យ!');
    } catch (err) {
      toast(err.message || 'មិនអាចបង្ហោះរូបភាពបានទេ។', 'error');
      setProfileCover($('view-profile')?.querySelector('.cover'), state.me?.profile?.cover_url || '');
    } finally {
      URL.revokeObjectURL(previewUrl);
    }
  };
  $('avatarUpload')?.addEventListener('change', () => void uploadProfileImage('avatarUpload', 'avatar'));
  $('coverUpload')?.addEventListener('change', () => void uploadProfileImage('coverUpload', 'cover'));
  $('profileTabContent')?.addEventListener('click', async (e) => {
    const jump = e.target.closest('[data-profile-jump]');
    if (jump) { selectProfileTab(jump.dataset.profileJump); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const viewLink = e.target.closest('[data-view]');
    if (viewLink) { void showView(viewLink.dataset.view); return; }
    const open = e.target.closest('[data-open-product]');
    if (open) { void openProduct(open.dataset.openProduct); return; }
    const openSaved = e.target.closest('[data-open-saved-id]');
    if (openSaved) {
      const type = openSaved.dataset.openSavedType;
      if (type === 'product') void openProduct(openSaved.dataset.openSavedId);
      return;
    }
    const removeSaved = e.target.closest('[data-remove-saved-id]');
    if (removeSaved) { void toggleSave(removeSaved.dataset.removeSavedType, removeSaved.dataset.removeSavedId, removeSaved).catch(() => {}); return; }
    const remove = e.target.closest('[data-remove-saved]');
    if (remove) Promise.resolve(saveAction(remove.dataset.removeSaved, remove));
  });

  $('telegramConnectLink')?.addEventListener('click', (event) => { if (!event.currentTarget.hasAttribute('href')) event.preventDefault(); });
  $('connectTelegramBtn')?.addEventListener('click', async () => { try { const res = await api('/api/me/telegram/connect', { method: 'POST', body: JSON.stringify({}) }); const url = res.data?.url || res.data?.link || res.data?.telegram_url; if (url && $('telegramConnectLink')) { $('telegramConnectLink').href = url; $('telegramConnectLink').classList.remove('hidden'); } $('refreshTelegramStatusBtn')?.classList.remove('hidden'); toast('បានបង្កើតតំណភ្ជាប់ Telegram។'); } catch (err) { toast(err.message || 'មិនអាចភ្ជាប់ Telegram បានទេ។', 'error'); } });
  $('refreshTelegramStatusBtn')?.addEventListener('click', () => void renderTelegramSecurity());
  $('sendTelegramOtpBtn')?.addEventListener('click', async () => { try { const res = await api('/api/me/telegram/password-otp', { method: 'POST', body: JSON.stringify({}) }); if (res.data?.sent === false) toast('សូមរង់ចាំបន្តិច ឬព្យាយាមម្ដងទៀតក្រោយ ១៥ នាទី មុនស្នើ OTP ថ្មី។', 'warning'); else toast('បានផ្ញើ OTP តាម Telegram។'); } catch (err) { toast(err.message || 'មិនអាចផ្ញើ OTP បានទេ។', 'error'); } });
  $('telegramPasswordForm')?.addEventListener('submit', async (e) => { e.preventDefault(); try { await api('/api/me/telegram/change-password', { method: 'POST', body: JSON.stringify({ code: $('telegramPasswordOtp')?.value.trim() || '', password: $('telegramNewPassword')?.value || '' }) }); $('telegramPasswordForm').reset(); toast('បានប្ដូរពាក្យសម្ងាត់ជោគជ័យ!'); } catch (err) { toast(err.message || 'មិនអាចប្ដូរពាក្យសម្ងាត់បានទេ។', 'error'); } });
  $('forgotPasswordBtn')?.addEventListener('click', () => { $('authForm')?.classList.add('hidden'); $('telegramRecoveryForm')?.classList.remove('hidden'); });
  $('backToLoginBtn')?.addEventListener('click', () => { $('telegramRecoveryForm')?.classList.add('hidden'); $('authForm')?.classList.remove('hidden'); });
  $('requestRecoveryOtpBtn')?.addEventListener('click', async () => { try { await api('/api/auth/telegram/recovery/request', { method: 'POST', body: JSON.stringify({ email: $('recoveryEmail')?.value.trim() || '' }) }); toast('បានស្នើសុំ OTP សង្គ្រោះតាម Telegram។'); } catch (err) { toast(err.message || 'មិនអាចស្នើសុំ OTP បានទេ។', 'error'); } });
  $('telegramRecoveryForm')?.addEventListener('submit', async (e) => { e.preventDefault(); try { await api('/api/auth/telegram/recovery/confirm', { method: 'POST', body: JSON.stringify({ email: $('recoveryEmail')?.value.trim() || '', code: $('recoveryOtp')?.value.trim() || '', password: $('recoveryNewPassword')?.value || '' }) }); $('telegramRecoveryForm').reset(); $('backToLoginBtn')?.click(); toast('បានសង្គ្រោះពាក្យសម្ងាត់ជោគជ័យ។ សូមចូលគណនីម្ដងទៀត។'); } catch (err) { toast(err.message || 'មិនអាចសង្គ្រោះពាក្យសម្ងាត់បានទេ។', 'error'); } });

  $('maintenanceAdminLogin')?.addEventListener('click', (event) => { event.preventDefault(); openAuth(); });
  const saveBuyerSafetyTips = async (tips, message) => {
    const button = $('saveBuyerSafetyTips');
    if (button) button.disabled = true;
    try {
      const res = await api('/api/admin/buyer-safety-tips', { method: 'PUT', body: JSON.stringify({ tips }) });
      state.siteBranding = { ...state.siteBranding, buyerSafetyTips: res.data?.tips || [], buyerSafetyTipsCustom: Boolean(res.data?.custom) };
      if ($('buyerSafetyTipsInput')) $('buyerSafetyTipsInput').value = buyerSafetyTips().join('\n');
      if (state.currentProduct && document.querySelector('#view-product.active')) renderProductDetail();
      toast(message);
    } catch (error) { toast(error.message || 'មិនអាចរក្សាទុកការណែនាំសុវត្ថិភាពបានទេ។', 'error'); }
    finally { if (button) button.disabled = false; }
  };
  $('saveBuyerSafetyTips')?.addEventListener('click', () => {
    const tips = String($('buyerSafetyTipsInput')?.value || '').split('\n').map(line => line.trim()).filter(Boolean);
    if (!tips.length) { toast('សូមសរសេរយ៉ាងហោចណាស់ ១ បន្ទាត់។', 'error'); return; }
    if (tips.length > 8) { toast('អាចដាក់បានអតិបរមា ៨ បន្ទាត់។', 'error'); return; }
    void saveBuyerSafetyTips(tips, 'បានរក្សាទុកការណែនាំសុវត្ថិភាព។');
  });
  $('resetBuyerSafetyTips')?.addEventListener('click', () => void saveBuyerSafetyTips([], 'បានប្រើអត្ថបទដើមវិញ។'));
  $('saveMaintenanceSettings')?.addEventListener('click', async () => { try { const payload = { maintenanceMode: Boolean($('maintenanceToggle')?.checked), maintenanceMessage: $('maintenanceMessageInput')?.value || '' }; const res = await api('/api/admin/settings', { method: 'PATCH', body: JSON.stringify(payload) }); state.maintenanceMode = payload.maintenanceMode; state.maintenanceMessage = payload.maintenanceMessage; applyMaintenanceUI(); if ($('maintenanceStatusHint')) $('maintenanceStatusHint').textContent = state.maintenanceMode ? 'ស្ថានភាពបច្ចុប្បន្ន៖ការថែទាំ' : 'ស្ថានភាពបច្ចុប្បន្ន៖ កំពុងដំណើរការ'; toast(res.message || 'បានរក្សាទុកការកំណត់ការថែទាំ។'); } catch (err) { toast(err.message || 'មិនអាចរក្សាទុកការកំណត់ការថែទាំបានទេ។', 'error'); } });
  $('telegramDiagnosticsBtn')?.addEventListener('click', async () => {
    const target = $('telegramDiagnosticsResult');
    const button = $('telegramDiagnosticsBtn');
    if (button) { button.disabled = true; button.textContent = 'កំពុងពិនិត្យ…'; }
    if (target) target.innerHTML = '<div class="admin-telegram-diagnostics-loading">កំពុងពិនិត្យការភ្ជាប់ Telegram…</div>';
    try {
      const res = await api('/api/admin/telegram/diagnostics');
      if (target) target.innerHTML = renderTelegramDiagnostics(res.data ?? res);
    } catch (err) {
      if (target) target.innerHTML = '<div class="admin-telegram-diagnostics-row is-error"><span class="admin-telegram-diagnostics-label">ស្ថានភាពពិនិត្យ</span><strong>' + esc(err.message || 'មិនអាចពិនិត្យស្ថានភាព Telegram បានទេ។') + '</strong></div>';
    } finally {
      if (button) { button.disabled = false; button.textContent = 'ពិនិត្យស្ថានភាព'; }
    }
  });
  
  $('adminApplications')?.addEventListener('click', async (e) => { const b = e.target.closest('[data-admin-review]'); if (!b) return; try { await api('/api/admin/vendors/' + encodeURIComponent(b.dataset.id), { method: 'PATCH', body: JSON.stringify({ status: b.dataset.adminReview }) }); await renderAdmin(); toast('បានធ្វើបច្ចុប្បន្នភាពពាក្យស្នើសុំ។'); } catch (err) { toast(err.message || 'មិនអាចពិនិត្យពាក្យស្នើសុំបានទេ។', 'error'); } });

  // Open chat images in an in-page lightbox; never navigate to a new tab.
  // Telegram-style: picking a photo opens a preview sheet (Cancel / Send); the photo never sits in the text box.

}

function updateSiteOnlineCount(count) {
  const target = $('siteOnlineCount');
  if (!target) return;
  const value = Number(count);
  target.textContent = Number.isFinite(value) && value >= 0
    ? new Intl.NumberFormat('en').format(Math.floor(value))
    : '—';
}

async function sendSitePresence(leave = false) {
  if (!state.sitePresenceVisitorId) return;
  // Signed-in users: lets chat partners see a green "online" dot while this site is open.
  let ping = null;
  if (state.session?.access_token) {
    ping = fetch('/api/user/presence', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + state.session.access_token }, body: JSON.stringify({ leave, tab_id: state.sitePresenceTabId }), keepalive: leave }).catch(() => {});
  }
  // While the chat panel is open, refresh the inbox so online dots stay current.
  if (leave) return;
  // «អនឡាញ» counts signed-in people only (the server counts each person once).
  try {
    if (ping) await ping;  // count after this tab's own ping
    const response = await fetch('/api/site/online', { cache: 'no-store' });
    if (!response.ok) return;
    const result = await response.json();
    updateSiteOnlineCount(result?.data?.count);
  } catch (readError) {
    console.warn('Could not refresh website online count:', readError.message);
  }
}

function startSitePresence() {
  if (state.sitePresenceStarted) return;
  state.sitePresenceStarted = true;
  const newId = () => { try { return crypto.randomUUID(); } catch { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); } };
  // One ID per browser (shared by all its tabs) so a person counts once; each tab has its own tab ID.
  let visitorId = '';
  try { visitorId = localStorage.getItem('houtly:visitor') || ''; } catch {}
  if (!/^[A-Za-z0-9-]{16,80}$/.test(visitorId)) { visitorId = newId(); try { localStorage.setItem('houtly:visitor', visitorId); } catch {} }
  state.sitePresenceVisitorId = visitorId;
  state.sitePresenceTabId = newId();
  // Signed in: refreshSession() sends it a moment later, with the account.
  let signedIn = false;
  try { signedIn = Object.keys(localStorage).some(name => /^sb-.+-auth-token$/.test(name)); } catch {}
  if (!signedIn) void sendSitePresence();
  state.sitePresenceTimer = window.setInterval(() => void sendSitePresence(), 25_000);
  window.addEventListener('pagehide', () => {
    if (state.sitePresenceTimer) window.clearInterval(state.sitePresenceTimer);
    void sendSitePresence(true);
  }, { once: true });
}

function initCategoryStripMouseDrag() {
  const strip = $('categoryStrip');
  if (!strip || strip.dataset.mouseDragReady === 'true') return;
  strip.dataset.mouseDragReady = 'true';
  let startX = 0;
  let startScrollLeft = 0;
  let dragging = false;
  let moved = false;
  let suppressClickUntil = 0;

  strip.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragging = true;
    moved = false;
    startX = event.clientX;
    startScrollLeft = strip.scrollLeft;
    strip.classList.add('is-mouse-dragging');
    strip.setPointerCapture?.(event.pointerId);
  });
  strip.addEventListener('pointermove', event => {
    if (!dragging) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 5) moved = true;
    if (moved) {
      event.preventDefault();
      strip.scrollLeft = startScrollLeft - delta;
    }
  });
  const finishDrag = () => {
    if (!dragging) return;
    dragging = false;
    strip.classList.remove('is-mouse-dragging');
    if (moved) suppressClickUntil = Date.now() + 350;
  };
  strip.addEventListener('pointerup', finishDrag);
  strip.addEventListener('pointercancel', finishDrag);
  strip.addEventListener('click', event => {
    if (Date.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
}

// ===== «ស្តុក» — private shop inventory (free for verified shops; never public) =====
// Server: backend/inventory.js · Tables: supabase/migrations/20261208120000_shop_inventory.sql
const inv = { loaded: false, loading: false, locations: [], items: [], categories: [], loc: '', tab: 'all', q: '', edits: {}, error: '', errorCode: '',
  rootId: 'invRoot', shopId: '', shops: [], me: null, section: 'items', drawerMode: 'view' };
// Every inventory request says which shop it is for (own shop, or a team the person is in).
const invApi = (path, options = {}) => api(path, { ...options, headers: { ...(options.headers || {}), ...(inv.shopId ? { 'x-shop-id': inv.shopId } : {}) } });
const invCan = perm => Boolean(inv.me?.permissions?.includes(perm));
const invRootEl = () => $(inv.rootId);
const invMoney = v => v == null || v === '' ? '—' : money(Number(v));
const invQty = (item, locId = inv.loc) => Number(item.levels?.[locId]?.on_hand || 0);
const invEditedQty = item => inv.edits[item.id] ?? invQty(item);
const invIsLow = item => invQty(item) <= Number(item.low_stock_at || 0);
function invVisible() {
  const q = inv.q.trim().toLowerCase();
  return inv.items.filter(item => {
    if (inv.tab === 'low' && !invIsLow(item)) return false;
    if (inv.tab.startsWith('cat:') && item.category !== inv.tab.slice(4)) return false;
    if (!q) return true;
    return [item.name, item.sku, item.barcode, item.category, item.supplier].filter(Boolean).join(' ').toLowerCase().includes(q);
  });
}
function invFindByCode(code) {
  const c = String(code || '').replace(/\s+/g, '').toLowerCase();
  return c ? inv.items.find(i => String(i.barcode || '').toLowerCase() === c || String(i.sku || '').toLowerCase() === c) : null;
}
async function loadInventory(force = false) {
  if (inv.loading || (inv.loaded && !force)) return;
  inv.loading = true; inv.error = '';
  try {
    const { data } = await invApi('/api/inventory');
    Object.assign(inv, { locations: data.locations || [], items: data.items || [], categories: data.categories || [], me: data.me || null, loaded: true, errorCode: '' });
    if (data.me?.shop?.id) inv.shopId = data.me.shop.id;
    if (!inv.locations.some(l => l.id === inv.loc)) inv.loc = inv.locations[0]?.id || '';
  } catch (error) {
    inv.error = error.message || 'មិនអាចផ្ទុកស្តុកបានទេ។'; inv.errorCode = error.payload?.code || error.code || '';
  } finally { inv.loading = false; }
}
function invSkeleton() {
  return '<div class="inv-sk" role="status" aria-label="កំពុងផ្ទុក...">' + '<span class="skeleton inv-sk-head"></span>' + Array.from({ length: 6 }, () => '<span class="skeleton inv-sk-row"></span>').join('') + '</div>';
}
function invLockedHtml() {
  return `<div class="inv-locked">
    <span class="inv-locked-ic">${ic('archive', 26)}</span>
    <h2>ស្តុកឥតគិតថ្លៃ សម្រាប់ហាងដែលបានផ្ទៀងផ្ទាត់</h2>
    <p>គ្រប់គ្រងទំនិញក្នុងហាង និងឃ្លាំង ជំនួស Excel — ឯកជន មើលឃើញតែអ្នក។</p>
    <ul><li>${ic('check', 15)} ស្តុកចូល/ចេញ និងប្រវត្តិគ្រប់ការផ្លាស់ប្តូរ</li><li>${ic('check', 15)} ស្កេន barcode ដោយកាមេរ៉ាទូរសព្ទ</li><li>${ic('check', 15)} ច្រើនឃ្លាំង · ជូនដំណឹងស្តុកជិតអស់</li></ul>
    <button type="button" class="inv-main" data-sd-verify>${ic('shield', 15)} ស្នើសុំផ្ទៀងផ្ទាត់</button>
  </div>`;
}
function invRowHtml(item) {
  const qty = invEditedQty(item), changed = item.id in inv.edits;
  const low = qty <= Number(item.low_stock_at || 0);
  const thumb = item.image_url ? `<img src="${esc(item.image_url)}" alt="" loading="lazy">` : ic('package', 18);
  const state = qty === 0 ? '<span class="inv-state is-out">អស់ស្តុក</span>' : low ? '<span class="inv-state is-low">ជិតអស់</span>' : '';
  return `<div class="inv-row${changed ? ' is-changed' : ''}" data-inv-item="${esc(item.id)}">
    <button type="button" class="inv-open" data-inv-open="${esc(item.id)}"><span class="inv-thumb">${thumb}</span>
      <span class="inv-main-col"><b>${esc(item.name)}</b><small>${esc([item.sku, item.barcode].filter(Boolean).join(' · ') || item.category || '')}</small></span></button>
    <span class="inv-price">${invMoney(item.sell_price)}</span>
    <span class="inv-status">${state}</span>
    ${invCan('stock_edit')
      ? `<span class="inv-qty"><button type="button" class="inv-step" data-inv-step="-1" aria-label="ដកមួយ">${ic('minus', 16)}</button><input type="number" inputmode="numeric" min="0" step="1" value="${qty}" data-inv-qty aria-label="មានក្នុងដៃ" class="${low ? 'is-low' : ''}"><button type="button" class="inv-step" data-inv-step="1" aria-label="បន្ថែមមួយ">${ic('plus', 16)}</button></span>`
      : `<span class="inv-qty is-readonly"><b class="${low ? 'is-low' : ''}">${qty}</b></span>`}
  </div>`;
}
function invSaveBarHtml() {
  const n = Object.keys(inv.edits).length;
  return n ? `<div class="inv-savebar"><span><b>${n}</b> <span>ទំនិញបានកែ</span></span><span class="inv-sp"></span><button type="button" class="inv-ghost" data-inv-cancel>បោះបង់</button><button type="button" class="inv-main" data-inv-save>រក្សាទុក</button></div>` : '';
}
function invListHtml() {
  const rows = invVisible();
  if (!inv.items.length) return `<div class="inv-empty">${ic('archive', 28)}<b>ចាប់ផ្តើមស្តុករបស់អ្នក</b>${invCan('product_edit') ? `<p>បន្ថែមទំនិញដំបូង ឬស្កេន barcode ដើម្បីបន្ថែមលឿន។</p><button type="button" class="inv-main" data-inv-add>${ic('plus', 15)} បន្ថែមទំនិញ</button>` : ''}</div>`;
  if (!rows.length) return `<p class="inv-none">រកមិនឃើញទំនិញ</p>`;
  return `<div class="inv-thead"><span>ទំនិញ</span><span>តម្លៃលក់</span><span></span><span>មានក្នុងដៃ</span></div>${rows.map(invRowHtml).join('')}`;
}
function renderInventoryList() {
  const root = invRootEl(); if (!root) return;
  const list = root.querySelector('[data-inv-list]'); if (list) list.innerHTML = invListHtml();
  const bar = root.querySelector('[data-inv-savebar]'); if (bar) bar.innerHTML = invSaveBarHtml();
}
const invSaveBarSlot = () => invRootEl()?.querySelector('[data-inv-savebar]');
async function invLoadShops() {
  try { const { data } = await api('/api/inventory/shops'); inv.shops = data || []; } catch { inv.shops = []; }
  inv.shopsLoaded = true;
  syncTeamShopsNav();
  return inv.shops;
}
// Account menu: «ស្តុកហាង» appears for verified owners and team members.
function syncTeamShopsNav() {
  const inTeam = (inv.shops || []).length > 0;
  document.querySelectorAll('[data-team-stock]').forEach(b => { b.hidden = !inTeam; });
  document.querySelectorAll('[data-menu-stock]').forEach(b => b.classList.toggle('hidden', !inTeam));  // header menu «គ្រប់គ្រងស្តុក»
}
const INV_ROLE_NAMES = { owner: 'ម្ចាស់ហាង', manager: 'អ្នកគ្រប់គ្រង', stock: 'បុគ្គលិកស្តុក', seller: 'អ្នកលក់', custom: 'កំណត់ខ្លួនឯង' };
async function renderInventory(rootId = inv.rootId) {
  if (rootId !== inv.rootId) { inv.rootId = rootId; inv.edits = {}; }
  const root = invRootEl(); if (!root) return;
  if (rootId === 'invRoot') {
    // Shop dashboard: the person's own shop (verified shops only).
    if (state.me?.vendor?.status !== 'approved') { root.innerHTML = invLockedHtml(); return; }
    if (inv.shopId !== state.me.vendor.id) Object.assign(inv, { shopId: state.me.vendor.id, loaded: false, loc: '', tab: 'all', q: '', edits: {}, me: null });
  }
  if (!inv.loaded) { root.innerHTML = invSkeleton(); await loadInventory(); }
  if (inv.error && !inv.loaded) { root.innerHTML = `<p class="inv-none is-error">${esc(inv.error)}</p>`; return; }
  if (inv.tab.startsWith('cat:') && !inv.categories.includes(inv.tab.slice(4))) inv.tab = 'all';
  // Filter is one dropdown (all · low stock · each category), like the location picker.
  const filter = `<label class="inv-loc inv-filter">${ic('layers', 15)}<select data-inv-filter aria-label="ប្រភេទ">
      <option value="all" ${inv.tab === 'all' ? 'selected' : ''}>ប្រភេទទាំងអស់</option>
      <option value="low" ${inv.tab === 'low' ? 'selected' : ''}>ជិតអស់</option>
      ${inv.categories.map(c => `<option value="${esc('cat:' + c)}" ${inv.tab === 'cat:' + c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
    </select></label>`;
  const isOwner = inv.me?.is_owner;
  root.innerHTML = `<div class="inv-head">
      <label class="inv-loc">${ic('pin', 15)}<select data-inv-loc aria-label="ទីតាំង">${inv.locations.map(l => `<option value="${esc(l.id)}" ${l.id === inv.loc ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}${invCan('locations') ? '<option value="__new">+ បន្ថែមទីតាំង</option>' : ''}</select></label>
      ${filter}
      ${rootId === 'invRoot' || isOwner ? `<span class="inv-private">${ic(isOwner ? 'lock' : 'user', 13)} <span>${isOwner ? 'ឯកជន' : esc(INV_ROLE_NAMES[inv.me?.role] || '')}</span></span>` : ''}
      <span class="inv-sp"></span>
      ${rootId === 'invRoot' && invCan('team') ? `<button type="button" class="inv-ghost" data-inv-team>${ic('users', 16)} <span>ក្រុមការងារ</span></button>` : ''}
      ${invCan('product_edit') ? `<button type="button" class="inv-main" data-inv-add>${ic('plus', 15)} <span>បន្ថែមទំនិញ</span></button>` : ''}
    </div>
    <div class="inv-search"><span class="inv-search-box">${ic('search', 17)}<input data-inv-search type="search" autocomplete="off" value="${esc(inv.q)}" placeholder="ស្វែងរកឈ្មោះ SKU ឬ barcode" aria-label="ស្វែងរកស្តុក"></span><button type="button" class="inv-scan" data-inv-scan="search" title="ស្កេន barcode" aria-label="ស្កេន barcode">${ic('barcode', 20)}</button>${invCan('product_edit') ? `<button type="button" class="inv-scan inv-add-mini" data-inv-add title="បន្ថែមទំនិញ" aria-label="បន្ថែមទំនិញ">${ic('plus', 20)}</button>` : ''}</div>
    <div class="inv-list" data-inv-list></div>
    <div data-inv-savebar></div>`;
  renderInventoryList();
  uxIn(root);
}

// ---- Team («ក្រុមការងារ») ----
const INV_PERMS = [
  ['stock_view', 'មើលស្តុក', ''],
  ['stock_edit', 'កែចំនួនស្តុក', 'ចូល / ចេញ / កែលេខ'],
  ['product_edit', 'បន្ថែម / កែទំនិញ', ''],
  ['product_delete', 'លុបទំនិញ', ''],
  ['cost_view', 'មើលតម្លៃដើម', 'បិទ = មើលតែតម្លៃលក់'],
  ['locations', 'គ្រប់គ្រងទីតាំង', 'បន្ថែម ឬប្តូរឈ្មោះឃ្លាំង'],
  ['team', 'គ្រប់គ្រងក្រុមការងារ', 'អញ្ជើញ ឬដកសមាជិក']
];
const INV_ROLE_PRESETS = {
  manager: ['stock_view', 'stock_edit', 'product_edit', 'product_delete', 'cost_view', 'locations'],
  stock: ['stock_view', 'stock_edit', 'product_edit'],
  seller: ['stock_view']
};
const invTeam = { owner: null, members: [], sel: null, draft: null };
const invInviteUrl = code => location.origin + '/join/' + encodeURIComponent(code);
function invInitials(name) { return esc(Array.from(String(name || '?').trim()).slice(0, 2).join('').toUpperCase() || '?'); }
function invTeamListHtml() {
  const row = (key, name, sub, extra = '') => `<button type="button" class="inv-tm-row${invTeam.sel === key ? ' is-active' : ''}" data-inv-tm="${esc(key)}"><span class="inv-av">${invInitials(name)}</span><span class="inv-tm-text"><b>${esc(name)}</b><small>${sub}</small></span>${extra}</button>`;
  const owner = invTeam.owner || {};
  return `${row('owner', owner.name || INV_ROLE_NAMES.owner, esc(INV_ROLE_NAMES.owner))}
    ${invTeam.members.map(m => row(m.id, m.name || m.label || INV_ROLE_NAMES[m.role], m.status === 'invited' ? `<span class="inv-tm-pending">${m.invite_expired ? 'តំណផុតកំណត់' : 'កំពុងរង់ចាំ'}</span> · <span>${esc(INV_ROLE_NAMES[m.role])}</span>` : esc(INV_ROLE_NAMES[m.role]))).join('')}
    <button type="button" class="inv-main inv-tm-invite" data-inv-tm="new">${ic('plus', 15)} អញ្ជើញសមាជិក</button>`;
}
function invTeamDetailHtml() {
  const sel = invTeam.sel;
  if (!sel) return `<p class="inv-none">ជ្រើសសមាជិកម្នាក់ ដើម្បីមើលសិទ្ធិ</p>`;
  if (sel === 'owner') return `<div class="inv-tm-head"><span class="inv-av is-big">${invInitials(invTeam.owner?.name)}</span><span><b>${esc(invTeam.owner?.name || '')}</b><small>${esc(INV_ROLE_NAMES.owner)}</small></span></div><p class="inv-none">ម្ចាស់ហាងមានសិទ្ធិទាំងអស់ ហើយមិនអាចដកសិទ្ធិបានទេ។</p>`;
  const m = sel === 'new' ? invTeam.draft : invTeam.members.find(x => x.id === sel);
  if (!m) return '';
  const lockTeam = !inv.me?.is_owner;  // only the owner gives «team»
  const allLocs = !m.locations?.length;
  const link = m.status === 'invited' && m.invite_code ? invInviteUrl(m.invite_code) : '';
  return `<div class="inv-tm-head"><span class="inv-av is-big">${invInitials(m.name || m.label || '+')}</span><span><b>${esc(m.name || m.label || 'សមាជិកថ្មី')}</b><small>${m.status === 'active' ? esc(INV_ROLE_NAMES[m.role]) : sel === 'new' ? 'អញ្ជើញតាមតំណ' : m.invite_expired ? 'តំណផុតកំណត់' : 'កំពុងរង់ចាំការទទួល'}</small></span></div>
    ${m.status !== 'active' ? `<label class="inv-f"><span>ឈ្មោះសម្គាល់ (មិនចាំបាច់)</span><input data-tm-label maxlength="60" value="${esc(m.label || '')}" placeholder="ឧ. Sokha"></label>` : ''}
    ${link ? `<div class="inv-tm-link"><p class="ad-lbl"><span>តំណអញ្ជើញ</span> · <span>ផុតកំណត់</span> <span>${esc(fmtDate(m.invite_expires_at))}</span></p><div class="inv-tm-linkbox"><input readonly value="${esc(link)}" aria-label="តំណអញ្ជើញ"><button type="button" class="inv-ghost" data-tm-copy>${ic('copy', 15)} ចម្លង</button><a class="inv-ghost" data-tm-tg href="https://t.me/share/url?url=${encodeURIComponent(link)}" target="_blank" rel="noopener">${ic('send', 15)} Telegram</a></div><small class="inv-tm-note">ផ្ញើតំណនេះទៅសមាជិក · គេត្រូវចូលគណនី Houtly ហើយចុច «ចូលរួម»</small></div>` : ''}
    ${m.invite_expired ? `<button type="button" class="inv-ghost" data-tm-renew>${ic('refresh-cw', 15)} បង្កើតតំណថ្មី</button>` : ''}
    <p class="ad-lbl">តួនាទី</p>
    <div class="inv-tabs inv-tm-roles">${['manager', 'stock', 'seller', 'custom'].map(r => `<button type="button" class="${m.role === r ? 'is-active' : ''}" data-tm-role="${r}">${esc(INV_ROLE_NAMES[r])}</button>`).join('')}</div>
    <p class="ad-lbl">សិទ្ធិ</p>
    <div class="inv-tm-perms">${INV_PERMS.map(([k, t, sub]) => `<label class="inv-perm"><span><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="inv-sw"><input type="checkbox" data-tm-perm="${k}" ${m.permissions.includes(k) ? 'checked' : ''} ${k === 'stock_view' || (k === 'team' && lockTeam) ? 'disabled' : ''}><i></i></span></label>`).join('')}</div>
    <p class="ad-lbl">ទីតាំងដែលអាចចូល</p>
    <div class="inv-tm-locs"><label><input type="checkbox" data-tm-loc-all ${allLocs ? 'checked' : ''}> ទីតាំងទាំងអស់</label>${inv.locations.map(l => `<label><input type="checkbox" data-tm-loc="${esc(l.id)}" ${allLocs || m.locations.includes(l.id) ? 'checked' : ''} ${allLocs ? 'disabled' : ''}> ${esc(l.name)}</label>`).join('')}</div>
    <div class="ad-dlg-foot">${sel === 'new' ? '' : `<button type="button" class="ad-quiet" data-tm-remove>${ic('trash', 14)} ${m.status === 'active' ? 'ដកចេញ' : 'លុបការអញ្ជើញ'}</button>`}<span class="inv-sp"></span><button type="button" class="inv-main" data-tm-save>${sel === 'new' ? `${ic('link', 15)} បង្កើតតំណអញ្ជើញ` : 'រក្សាទុក'}</button></div>`;
}
function renderTeamDialog() {
  const dlg = $('invTeamDialog'); if (!dlg) return;
  dlg.querySelector('[data-tm-list]').innerHTML = invTeamListHtml();
  dlg.querySelector('[data-tm-detail]').innerHTML = invTeamDetailHtml();
  dlg.classList.toggle('show-detail', Boolean(invTeam.sel));
}
async function openTeamDialog() {
  const dlg = invDialog('invTeamDialog', `<div class="ad-dlg-head"><button type="button" class="ad-ib inv-tm-back" data-tm-back aria-label="ត្រឡប់ក្រោយ" title="ត្រឡប់ក្រោយ">${ic('chevronLeft', 20)}</button><h3>ក្រុមការងារ</h3><button type="button" class="ad-ib" data-inv-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></div>
    <div class="inv-tm"><div class="inv-tm-list" data-tm-list><span class="skeleton inv-sk-row"></span><span class="skeleton inv-sk-row"></span></div><div class="inv-tm-detail" data-tm-detail></div></div>`);
  dlg.classList.add('inv-team-dlg');
  await invTeamFetch(dlg);
}
async function invTeamFetch(host) {
  try {
    const { data } = await invApi('/api/inventory/team');
    Object.assign(invTeam, { owner: data.owner, members: data.members || [], sel: window.matchMedia('(min-width: 761px)').matches ? 'owner' : null, draft: null });
    renderTeamDialog();
  } catch (error) { const list = host.querySelector('[data-tm-list]'); if (list) list.innerHTML = `<p class="inv-none is-error">${esc(error.message || '')}</p>`; }
}
function invTeamCurrent() { return invTeam.sel === 'new' ? invTeam.draft : invTeam.members.find(x => x.id === invTeam.sel); }
function invTeamReadForm(dlg, m) {
  m.label = dlg.querySelector('[data-tm-label]')?.value.trim() ?? m.label;
  const all = dlg.querySelector('[data-tm-loc-all]')?.checked;
  m.locations = all ? null : [...dlg.querySelectorAll('[data-tm-loc]:checked')].map(i => i.dataset.tmLoc);
}
document.addEventListener('click', async event => {
  const t = event.target; const dlg = t.closest?.('#invTeamDialog'); if (!dlg) return;
  const pick = t.closest('[data-inv-tm]');
  if (pick) {
    if (pick.dataset.invTm === 'new') invTeam.draft = { status: 'new', role: 'seller', permissions: [...INV_ROLE_PRESETS.seller], locations: null, label: '' };
    invTeam.sel = pick.dataset.invTm; renderTeamDialog(); uxIn(dlg.querySelector('[data-tm-detail]')); return;
  }
  if (t.closest('[data-tm-back]')) { invTeam.sel = null; renderTeamDialog(); return; }
  const m = invTeamCurrent(); if (!m) return;
  const role = t.closest('[data-tm-role]');
  if (role) { invTeamReadForm(dlg, m); m.role = role.dataset.tmRole; if (INV_ROLE_PRESETS[m.role]) m.permissions = [...INV_ROLE_PRESETS[m.role], ...(m.permissions.includes('team') ? ['team'] : [])]; renderTeamDialog(); return; }
  if (t.closest('[data-tm-copy]')) { const input = dlg.querySelector('.inv-tm-linkbox input'); try { await navigator.clipboard.writeText(input.value); } catch { input.select(); document.execCommand?.('copy'); } uxDone(t.closest('button'), true); toast('បានចម្លងតំណ។'); return; }
  if (t.closest('[data-tm-renew]')) {
    try { const { data } = await invApi('/api/inventory/team/' + encodeURIComponent(m.id) + '/renew', { method: 'POST' }); Object.assign(m, data, { invite_expired: false }); renderTeamDialog(); toast('បានបង្កើតតំណថ្មី។'); }
    catch (error) { toast(error.message, 'error'); }
    return;
  }
  if (t.closest('[data-tm-remove]')) {
    if (!window.confirm(marketplaceUiText(m.status === 'active' ? 'ដកសមាជិកនេះចេញពីក្រុម?' : 'លុបការអញ្ជើញនេះ?'))) return;
    try { await invApi('/api/inventory/team/' + encodeURIComponent(m.id), { method: 'DELETE' }); invTeam.members = invTeam.members.filter(x => x.id !== m.id); invTeam.sel = window.matchMedia('(min-width: 761px)').matches ? 'owner' : null; renderTeamDialog(); toast('បានដកចេញ។'); }
    catch (error) { toast(error.message, 'error'); }
    return;
  }
  if (t.closest('[data-tm-save]')) {
    invTeamReadForm(dlg, m);
    const body = JSON.stringify({ role: m.role, permissions: m.permissions, locations: m.locations, label: m.label });
    try {
      if (invTeam.sel === 'new') {
        const { data } = await invApi('/api/inventory/team', { method: 'POST', body });
        invTeam.members.push({ ...data, name: '', invite_expired: false }); invTeam.sel = data.id; invTeam.draft = null;
        setTimeout(() => { renderTeamDialog(); dlg.querySelector('.inv-tm-linkbox')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); uxFlash(dlg.querySelector('.inv-tm-link')); }, 450);
        toast('បានបង្កើតតំណអញ្ជើញ។');
      } else {
        const { data } = await invApi('/api/inventory/team/' + encodeURIComponent(m.id), { method: 'PATCH', body });
        Object.assign(m, data); setTimeout(renderTeamDialog, 450); toast('បានរក្សាទុកសិទ្ធិ។');
      }
    } catch (error) { toast(error.message || 'មិនអាចរក្សាទុកសិទ្ធិបានទេ។', 'error'); }
  }
});
document.addEventListener('change', event => {
  const t = event.target; const dlg = t.closest?.('#invTeamDialog'); if (!dlg) return;
  const m = invTeamCurrent(); if (!m) return;
  if (t.dataset.tmPerm) {
    invTeamReadForm(dlg, m);
    m.permissions = t.checked ? [...new Set([...m.permissions, t.dataset.tmPerm])] : m.permissions.filter(p => p !== t.dataset.tmPerm);
    const preset = Object.entries(INV_ROLE_PRESETS).find(([, list]) => list.length === m.permissions.filter(p => p !== 'team').length && list.every(p => m.permissions.includes(p)));
    m.role = preset ? preset[0] : 'custom';
    renderTeamDialog(); return;
  }
  if ('tmLocAll' in t.dataset) { dlg.querySelectorAll('[data-tm-loc]').forEach(i => { i.disabled = t.checked; if (t.checked) i.checked = true; }); }
});

// ---- «ស្តុក» page (#stock): its own screen for the owner and the team ----
const STK_SECTIONS = { items: 'ទំនិញ', low: 'ជិតអស់', moves: 'ចលនាស្តុក', transfers: 'ផ្ទេរស្តុក', locations: 'ទីតាំង', team: 'ក្រុមការងារ' };
const invRerender = () => (inv.rootId === 'invRootStock' ? renderStockApp() : renderInventory());
const stkShop = () => inv.shops.find(s => s.id === inv.shopId) || {};
function stkAvatar(shop, cls = '') {
  return `<span class="stk-av ${cls}">${shop.store_logo_url ? `<img src="${esc(shop.store_logo_url)}" alt="">` : invInitials(shop.store_name)}</span>`;
}
function stkShopPicker() {
  const shop = stkShop();
  return inv.shops.length > 1
    ? `<label class="stk-pick"><select data-inv-shop aria-label="ហាង">${inv.shops.map(s => `<option value="${esc(s.id)}" ${s.id === inv.shopId ? 'selected' : ''}>${esc(s.store_name)}</option>`).join('')}</select></label>`
    : `<b class="stk-pick">${esc(shop.store_name || '')}</b>`;
}
function stkSkeletonHtml() {
  return `<aside class="stk-side"><span class="stk-sk-shop"><i class="skeleton stk-av"></i><span><i class="skeleton stk-sk-line"></i><i class="skeleton stk-sk-line is-short"></i></span></span>${'<i class="skeleton stk-sk-nav"></i>'.repeat(5)}</aside>
    <div class="stk-main"><header class="stk-phead"><span class="stk-sk-shop"><i class="skeleton stk-av is-sm"></i><span><i class="skeleton stk-sk-line"></i></span></span></header><header class="stk-bar"><i class="skeleton stk-sk-line is-title"></i></header><div class="inv">${invSkeleton()}</div></div>`;
}
function stkNavHtml() {
  const low = inv.items.filter(invIsLow).length;
  const btn = (key, icon, extra = '') => `<button type="button" class="stk-nav${inv.section === key ? ' is-active' : ''}" data-stk-go="${key}">${ic(icon, 17)}<span>${esc(STK_SECTIONS[key])}</span>${extra}</button>`;
  return `<p class="stk-grp">ស្តុក</p>
    ${btn('items', 'package')}
    ${btn('low', 'alert', low ? `<b class="stk-n">${low}</b>` : '')}
    ${btn('moves', 'refresh-cw')}
    ${btn('transfers', 'truck')}
    ${btn('locations', 'pin')}
    ${invCan('team') ? '<p class="stk-grp">ហាង</p>' : ''}
    ${invCan('team') ? btn('team', 'users') : ''}`;
}
function stkTabsHtml() {
  const tab = (key, icon, label, attr = `data-stk-go="${key}"`) => `<button type="button" class="${inv.section === key || (key === 'items' && inv.section === 'low') ? 'is-active' : ''}" ${attr}>${ic(icon, 21)}<span>${esc(label)}</span></button>`;
  return `${tab('items', 'package', 'ទំនិញ')}${tab('moves', 'refresh-cw', 'ចលនា')}${tab('transfers', 'truck', 'ផ្ទេរ')}
    <button type="button" class="stk-tab-scan" data-stk-scan aria-label="ស្កេន barcode"><span>${ic('barcode', 22)}</span><span>ស្កេន</span></button>
    ${tab('locations', 'pin', 'ទីតាំង')}${invCan('team') ? tab('team', 'users', 'ក្រុម') : tab('low', 'alert', 'ជិតអស់')}`;
}
async function renderStockApp() {
  inv.rootId = 'invRootStock';
  const app = $('stockApp'); if (!app || !state.session) return;
  if (!inv.shopsLoaded || !inv.loaded) app.innerHTML = stkSkeletonHtml();
  if (!inv.shopsLoaded) await invLoadShops();
  if (!inv.shops.length) {
    app.innerHTML = `<div class="stk-alone">${state.me?.vendor ? invLockedHtml() : `<div class="inv-empty">${ic('users', 28)}<b>អ្នកមិនទាន់នៅក្នុងក្រុមការងារហាងណាទេ</b><p>សុំតំណអញ្ជើញពីម្ចាស់ហាង ហើយបើកវានៅលើទូរសព្ទ ឬកុំព្យូទ័រនេះ។</p></div>`}</div>`;
    return;
  }
  if (!inv.shops.some(s => s.id === inv.shopId)) Object.assign(inv, { shopId: (inv.shops.find(s => s.role === 'owner') || inv.shops[0]).id, loaded: false, loc: '', edits: {}, me: null });
  if (!inv.loaded) await loadInventory();
  if (!inv.loaded) { app.innerHTML = `<div class="stk-alone"><p class="inv-none is-error">${esc(inv.error || 'មិនអាចផ្ទុកស្តុកបានទេ។')}</p></div>`; return; }
  if (!STK_SECTIONS[inv.section] || (inv.section === 'team' && !invCan('team'))) inv.section = 'items';
  const shop = stkShop();
  app.innerHTML = `<aside class="stk-side">
      <div class="stk-shop">${stkAvatar(shop)}<span class="stk-shop-text">${stkShopPicker()}<small>${esc(INV_ROLE_NAMES[shop.role] || '')}</small></span></div>
      <nav class="stk-navs" aria-label="ស្តុក">${stkNavHtml()}</nav>
    </aside>
    <div class="stk-main">
      <header class="stk-phead"><button type="button" class="stk-ib" data-stk-dash aria-label="ត្រឡប់ក្រោយ" title="ត្រឡប់ក្រោយ">${ic('chevronLeft', 22)}</button>${stkAvatar(shop, 'is-sm')}<span class="stk-shop-text">${stkShopPicker()}<small>${esc(INV_ROLE_NAMES[shop.role] || '')}</small></span></header>
      <header class="stk-bar"><h1 data-stk-title>${esc(STK_SECTIONS[inv.section])}</h1></header>
      <div id="invRootStock" class="inv inv-root"></div>
    </div>
    <nav class="stk-tabs" aria-label="ស្តុក">${stkTabsHtml()}</nav>`;
  renderStockSection();
}
function stkSyncChrome() {
  const app = $('stockApp'); if (!app?.querySelector('.stk-navs')) return;
  app.querySelector('.stk-navs').innerHTML = stkNavHtml();
  app.querySelector('.stk-tabs').innerHTML = stkTabsHtml();
  app.querySelector('[data-stk-title]').textContent = marketplaceUiText(STK_SECTIONS[inv.section]);
}
function renderStockSection() {
  const app = $('stockApp'); const root = $('invRootStock'); if (!app || !root) return;
  stkSyncChrome();
  root.className = 'inv inv-root is-' + inv.section;
  if (inv.section === 'items' || inv.section === 'low') {
    if (inv.section === 'low') inv.tab = 'low'; else if (inv.tab === 'low') inv.tab = 'all';
    void renderInventory('invRootStock');
  } else if (inv.section === 'moves') void renderStockMoves(root);
  else if (inv.section === 'transfers') void renderStockTransfers(root);
  else if (inv.section === 'locations') renderStockLocations(root);
  else if (inv.section === 'team') renderTeamPage(root);
  uxIn(root);
}
async function renderStockMoves(root) {
  root.innerHTML = `<div class="stk-list">${'<span class="skeleton inv-sk-row"></span>'.repeat(5)}</div>`;
  try {
    const { data } = await invApi('/api/inventory/movements');
    if (inv.section !== 'moves') return;
    root.innerHTML = (data || []).length ? `<div class="stk-list">${data.map(m => `<button type="button" class="stk-mv" data-stk-item="${esc(m.item_id)}">
        <span class="inv-thumb">${m.item_image_url ? `<img src="${esc(m.item_image_url)}" alt="" loading="lazy">` : ic('package', 18)}</span>
        <span class="stk-mv-text"><b>${esc(m.item_name)}</b><small><span>${esc(marketplaceUiText(INV_REASON[m.reason] || m.reason))}</span>${m.note ? ' · ' + esc(m.note) : ''}</small><small>${esc(m.location_name)}${m.actor_name ? ' · ' + esc(m.actor_name) : ''}${m.total_cost != null ? ' · ' + esc(invMoney(m.total_cost)) : ''}${m.total_price != null ? ' · ' + esc(invMoney(m.total_price)) : ''}</small></span>
        <span class="stk-mv-side"><b class="${m.delta > 0 ? 'is-in' : 'is-out'}">${m.delta > 0 ? '+' : ''}${m.delta}</b><small>${esc(fmtDate(m.created_at))}</small></span>
      </button>`).join('')}</div>`
      : `<div class="inv-empty">${ic('refresh-cw', 28)}<b>មិនទាន់មានចលនាស្តុកទេ</b><p>ពេលស្តុកចូល ចេញ ឬកែចំនួន វានឹងបង្ហាញនៅទីនេះ។</p></div>`;
    uxIn(root);
  } catch (error) { root.innerHTML = `<p class="inv-none is-error">${esc(error.message || 'មិនអាចផ្ទុកប្រវត្តិបានទេ។')}</p>`; }
}
async function renderStockTransfers(root) {
  root.innerHTML = '<div class="stk-tools">' + (invCan('stock_edit') ? '<span class="inv-sp"></span><button type="button" class="inv-main" data-stk-transfer-add>' + ic('plus',15) + ' <span>' + esc(marketplaceUiText('បង្កើតការផ្ទេរ')) + '</span></button>' : '') + '</div><div class="stk-list">' + '<span class="skeleton inv-sk-row"></span>'.repeat(4) + '</div>';
  try {
    const result = await invApi('/api/inventory/transfers');
    if (inv.section !== 'transfers') return;
    const names = { draft:'ព្រាង', in_transit:'កំពុងដឹកជញ្ជូន', partially_received:'ទទួលបានខ្លះ', completed:'បានបញ្ចប់', cancelled:'បានបោះបង់' };
    const list = root.querySelector('.stk-list'), rows = result.data || [];
    list.innerHTML = rows.length ? rows.map(t => '<article class="stk-transfer" data-stk-transfer="' + esc(t.id) + '"><div class="stk-transfer-head"><b>' + esc(t.transfer_no) + '</b><span>' + esc(marketplaceUiText(names[t.status] || t.status)) + '</span></div><small>' + esc(inv.locations.find(l=>l.id===t.source_location_id)?.name || '') + ' → ' + esc(inv.locations.find(l=>l.id===t.destination_location_id)?.name || '') + '</small><div class="stk-transfer-lines">' + (t.lines||[]).map(line=>'<div><span>'+esc(line.item_name)+(line.unit_cost!=null ? '<small> · '+esc(invMoney(line.unit_cost))+' × '+line.quantity_sent+'</small>' : '')+'</span><b>'+line.quantity_received+'/'+line.quantity_sent+(line.unit_cost!=null ? ' · '+esc(invMoney(line.unit_cost*line.quantity_sent)) : '')+'</b></div>').join('') + '</div>' + (t.note ? '<small>'+esc(t.note)+'</small>' : '') + (t.status==='draft' && invCan('stock_edit') ? '<button type="button" class="inv-ghost" data-stk-transfer-dispatch="'+esc(t.id)+'">'+esc(marketplaceUiText('បញ្ជូនចេញ'))+'</button>' : '') + (['in_transit','partially_received'].includes(t.status) && invCan('stock_edit') ? '<button type="button" class="inv-ghost" data-stk-transfer-receive="'+esc(t.id)+'">'+esc(marketplaceUiText('ទទួលស្តុក'))+'</button>' : '') + '</article>').join('') : '<div class="inv-empty">'+ic('truck',28)+'<b>'+esc(marketplaceUiText('មិនទាន់មានការផ្ទេរទេ'))+'</b></div>';
    uxIn(root);
  } catch(error) { root.querySelector('.stk-list').innerHTML='<p class="inv-none is-error">'+esc(error.message || marketplaceUiText('Could not load transfers.'))+'</p>'; }
}
function openStockTransferDialog() {
  const locs = inv.locations.map(l=>'<option value="'+esc(l.id)+'">'+esc(l.name)+'</option>').join('');
  const items = inv.items.map(i=>'<option value="'+esc(i.id)+'">'+esc(i.name)+(i.sku?' · '+esc(i.sku):'')+'</option>').join('');
  invDialog('stkTransferDialog','<div class="ad-dlg-head"><h3>'+esc(marketplaceUiText('បង្កើតការផ្ទេរ'))+'</h3><button type="button" class="ad-ib" data-inv-close>'+ic('x',18)+'</button></div><div class="inv-form"><label>'+esc(marketplaceUiText('ឃ្លាំងដើម'))+'<select data-stk-transfer-source>'+locs+'</select></label><label>'+esc(marketplaceUiText('ឃ្លាំងគោលដៅ'))+'<select data-stk-transfer-destination>'+locs+'</select></label><div class="stk-transfer-addrow"><select data-stk-transfer-item><option value="">'+esc(marketplaceUiText('ជ្រើសទំនិញ'))+'</option>'+items+'</select><input type="number" min="1" step="1" value="1" data-stk-transfer-qty><button type="button" class="inv-ghost" data-stk-transfer-line-add>'+ic('plus',15)+'</button></div><div class="stk-transfer-lines" data-stk-transfer-lines></div><label>'+esc(marketplaceUiText('មូលហេតុ / កំណត់ចំណាំ'))+'<textarea data-stk-transfer-note rows="2"></textarea></label><div class="ad-dlg-foot"><button type="button" class="inv-ghost" data-inv-close>បោះបង់</button><span class="inv-sp"></span><button type="button" class="inv-main" data-stk-transfer-save>បង្កើត</button></div></div>');
}
function openStockTransferReceive(transfer) {
  const lines=(transfer.lines||[]).map(line=>'<div class="stk-transfer-receive-line" data-stk-receive-line="'+esc(line.id)+'"><b>'+esc(line.item_name)+'</b><small>'+esc(marketplaceUiText('ចំនួនផ្ញើ'))+': '+line.quantity_sent+' · '+esc(marketplaceUiText('ចំនួនទទួល'))+': '+line.quantity_received+'</small><input type="number" min="0" step="1" value="'+line.quantity_received+'" data-stk-receive-qty><input type="text" maxlength="300" data-stk-receive-reason placeholder="'+esc(marketplaceUiText('មូលហេតុខុសចំនួន'))+'"></div>').join('');
  invDialog('stkTransferDialog','<div class="ad-dlg-head"><h3>'+esc(marketplaceUiText('ទទួលស្តុក'))+' · '+esc(transfer.transfer_no)+'</h3><button type="button" class="ad-ib" data-inv-close>'+ic('x',18)+'</button></div><div class="stk-transfer-receive">'+lines+'<div class="ad-dlg-foot"><button type="button" class="inv-ghost" data-inv-close>បិទ</button><span class="inv-sp"></span><button type="button" class="inv-ghost" data-stk-transfer-receive-save="false">'+esc(marketplaceUiText('រក្សាទុកការទទួល'))+'</button><button type="button" class="inv-main" data-stk-transfer-receive-save="true">'+esc(marketplaceUiText('បញ្ចប់ការទទួល'))+'</button></div></div>');
}
document.addEventListener('click', async event => {
  const t=event.target;
  if(t.closest?.('[data-stk-transfer-add]')) { openStockTransferDialog(); return; }
  const dispatch=t.closest?.('[data-stk-transfer-dispatch]');
  if(dispatch) { dispatch.disabled=true; try { await invApi('/api/inventory/transfers/'+encodeURIComponent(dispatch.dataset.stkTransferDispatch)+'/dispatch',{method:'POST'}); toast(marketplaceUiText('បានបញ្ជូនស្តុកចេញ។')); await renderStockTransfers($('invRootStock')); } catch(error) { toast(error.message || marketplaceUiText('Could not dispatch the transfer.'),'error'); dispatch.disabled=false; } return; }
  const receive=t.closest?.('[data-stk-transfer-receive]');
  if(receive) { try { const r=await invApi('/api/inventory/transfers'); const transfer=(r.data||[]).find(x=>x.id===receive.dataset.stkTransferReceive); if(transfer) openStockTransferReceive(transfer); } catch(error) { toast(error.message || marketplaceUiText('Could not load transfers.'),'error'); } return; }
  const add=t.closest?.('[data-stk-transfer-line-add]');
  if(add) { const dlg=$('stkTransferDialog'), item=dlg.querySelector('[data-stk-transfer-item]'), qty=dlg.querySelector('[data-stk-transfer-qty]'), found=inv.items.find(i=>i.id===item.value), amount=Number(qty.value); if(!found || !Number.isInteger(amount) || amount<1) { toast(marketplaceUiText('ជ្រើសទំនិញ')); return; } const list=dlg.querySelector('[data-stk-transfer-lines]'); if(list.querySelector('[data-stk-transfer-line="'+found.id+'"]')) { toast(marketplaceUiText('ទំនិញនេះមានក្នុងបញ្ជីរួចហើយ')); return; } const row=document.createElement('div'); row.dataset.stkTransferLine=found.id; row.dataset.quantity=String(amount); row.innerHTML='<span>'+esc(found.name)+'</span><b>'+amount+'</b><button type="button" class="inv-ghost" data-stk-transfer-line-remove aria-label="'+esc(marketplaceUiText('ដកចេញ'))+'">'+ic('x',14)+'</button>'; list.appendChild(row); item.value=''; qty.value='1'; return; }
  const remove=t.closest?.('[data-stk-transfer-line-remove]');
  if(remove) { remove.closest('[data-stk-transfer-line]')?.remove(); return; }
  const save=t.closest?.('[data-stk-transfer-save]');
  if(save) { const dlg=$('stkTransferDialog'), lines=[...dlg.querySelectorAll('[data-stk-transfer-line]')].map(row=>({item_id:row.dataset.stkTransferLine,quantity:Number(row.dataset.quantity)})), source=dlg.querySelector('[data-stk-transfer-source]').value, destination=dlg.querySelector('[data-stk-transfer-destination]').value; if(!lines.length) { toast(marketplaceUiText('បន្ថែមទំនិញមួយយ៉ាងហោចណាស់'),'error'); return; } if(source===destination) { toast(marketplaceUiText('ជ្រើសឃ្លាំងពីរផ្សេងគ្នា'),'error'); return; } save.disabled=true; try { await invApi('/api/inventory/transfers',{method:'POST',body:JSON.stringify({source_location_id:source,destination_location_id:destination,note:dlg.querySelector('[data-stk-transfer-note]').value,lines})}); toast(marketplaceUiText('បានបង្កើតការផ្ទេរ។')); invCloseDialog('stkTransferDialog'); await renderStockTransfers($('invRootStock')); } catch(error) { toast(error.message || marketplaceUiText('Could not create the transfer.'),'error'); save.disabled=false; } return; }
  const receiveSave=t.closest?.('[data-stk-transfer-receive-save]');
  if(receiveSave) { const dlg=$('stkTransferDialog'), transferNo=dlg.querySelector('h3')?.textContent.split(' · ')[1], lines=[...dlg.querySelectorAll('[data-stk-receive-line]')].map(row=>({line_id:row.dataset.stkReceiveLine,quantity_received:Number(row.querySelector('[data-stk-receive-qty]').value),discrepancy_reason:row.querySelector('[data-stk-receive-reason]').value})), finalize=receiveSave.dataset.stkTransferReceiveSave==='true'; receiveSave.disabled=true; try { const r=await invApi('/api/inventory/transfers'), transfer=(r.data||[]).find(x=>x.transfer_no===transferNo); if(!transfer) throw new Error('Transfer not found.'); await invApi('/api/inventory/transfers/'+encodeURIComponent(transfer.id)+'/receive',{method:'POST',body:JSON.stringify({lines,finalize})}); toast(marketplaceUiText('បានរក្សាទុកការទទួល។')); invCloseDialog('stkTransferDialog'); await renderStockTransfers($('invRootStock')); } catch(error) { toast(error.message || marketplaceUiText('Could not receive the transfer.'),'error'); receiveSave.disabled=false; } }
});

function renderStockLocations(root) {
  root.innerHTML = `${invCan('locations') ? `<div class="stk-tools"><span class="inv-sp"></span><button type="button" class="inv-main" data-stk-loc-add>${ic('plus', 15)} <span>បន្ថែមទីតាំង</span></button></div>` : ''}
    <div class="stk-list">${inv.locations.map(l => {
      const kinds = inv.items.filter(i => invQty(i, l.id) > 0).length;
      const units = inv.items.reduce((sum, i) => sum + invQty(i, l.id), 0);
      return `<div class="stk-loc" data-stk-loc-row="${esc(l.id)}"><button type="button" class="stk-loc-open" data-stk-loc-open="${esc(l.id)}"><span class="stk-loc-ic">${ic('pin', 18)}</span><span class="stk-mv-text"><b>${esc(l.name)}</b><small><span>${kinds}</span> <span>មុខទំនិញ</span> · <span>${units}</span> <span>ឯកតា</span></small></span></button>${invCan('locations') ? `<button type="button" class="inv-ghost" data-stk-loc-rename="${esc(l.id)}">${ic('pencil', 14)} <span>ប្តូរឈ្មោះ</span></button>` : ''}</div>`;
    }).join('')}</div>`;
}
function renderTeamPage(root) {
  root.innerHTML = `<div id="invTeamDialog" class="inv-team-dlg inv-team-page"><button type="button" class="inv-tm-back" data-tm-back>${ic('chevronLeft', 18)} <span>ក្រុមការងារ</span></button><div class="inv-tm"><div class="inv-tm-list" data-tm-list><span class="skeleton inv-sk-row"></span><span class="skeleton inv-sk-row"></span></div><div class="inv-tm-detail" data-tm-detail></div></div></div>`;
  void invTeamFetch(root.firstElementChild);
}
document.addEventListener('click', async event => {
  const t = event.target; if (!t.closest?.('#stockApp')) return;
  const go = t.closest('[data-stk-go]');
  if (go) {
    if (Object.keys(inv.edits).length && !window.confirm(marketplaceUiText('បោះបង់ការកែដែលមិនទាន់រក្សាទុក?'))) return;
    inv.edits = {}; inv.section = go.dataset.stkGo; renderStockSection(); window.scrollTo({ top: 0 }); return;
  }
  if (t.closest('[data-stk-scan]')) { openBarcodeScanner(code => { inv.section = 'items'; renderStockSection(); invHandleCode(code); }); return; }
  const item = t.closest('[data-stk-item]');
  if (item) { if (inv.items.some(i => i.id === item.dataset.stkItem)) void openInventoryItem(item.dataset.stkItem); else toast('ទំនិញនេះត្រូវបានលុបហើយ។'); return; }
  const open = t.closest('[data-stk-loc-open]');
  if (open) { inv.loc = open.dataset.stkLocOpen; inv.section = 'items'; renderStockSection(); return; }
  const rename = t.closest('[data-stk-loc-rename]');
  const add = t.closest('[data-stk-loc-add]');
  if (rename || add) {
    const loc = rename ? inv.locations.find(l => l.id === rename.dataset.stkLocRename) : null;
    openInventoryLocationForm(loc);
    return;
  }
});

// ---- Joining a team from an invite link (#join/CODE) ----
async function openJoinDialog(code) {
  if (!code) return;
  if (!state.session) {
    state.pendingJoinCode = code;
    invDialog('invJoinDialog', `<div class="ad-dlg-head"><h3>ចូលរួមក្រុមការងារហាង</h3><button type="button" class="ad-ib" data-inv-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></div><p class="inv-none">ចូលគណនី Houtly ជាមុនសិន ដើម្បីទទួលការអញ្ជើញ។</p><div class="ad-dlg-foot"><span class="inv-sp"></span><button type="button" class="inv-main" data-join-login>ចូលគណនី</button></div>`);
    return;
  }
  state.pendingJoinCode = '';
  const dlg = invDialog('invJoinDialog', `<div class="ad-dlg-head"><h3>ចូលរួមក្រុមការងារហាង</h3><button type="button" class="ad-ib" data-inv-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></div><span class="skeleton inv-sk-row"></span>`);
  try {
    const { data } = await api('/api/inventory/invites/' + encodeURIComponent(code));
    const perms = INV_PERMS.filter(([k]) => data.permissions.includes(k)).map(([, t]) => `<li>${ic('check', 14)} ${esc(t)}</li>`).join('');
    dlg.querySelector('.ad-dlg-box').innerHTML = `<div class="ad-dlg-head"><h3>ចូលរួមក្រុមការងារហាង</h3><button type="button" class="ad-ib" data-inv-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></div>
      <div class="inv-join"><span class="inv-thumb is-big">${data.shop.store_logo_url ? `<img src="${esc(data.shop.store_logo_url)}" alt="">` : ic('store', 24)}</span><b>${esc(data.shop.store_name)}</b><small>${esc(INV_ROLE_NAMES[data.role] || '')}</small></div>
      <ul class="inv-join-perms">${perms}</ul>
      ${data.expired ? '<p class="inv-none is-error">តំណនេះផុតកំណត់ហើយ · សុំតំណថ្មីពីហាង</p>' : data.is_owner ? '<p class="inv-none">អ្នកជាម្ចាស់ហាងនេះរួចហើយ</p>' : ''}
      <div class="ad-dlg-foot"><button type="button" class="inv-ghost" data-inv-close>បោះបង់</button><span class="inv-sp"></span>${data.expired || data.is_owner ? '' : `<button type="button" class="inv-main" data-join-accept="${esc(code)}">${ic('check', 15)} ចូលរួម</button>`}</div>`;
    uxIn(dlg.querySelector('.ad-dlg-box'));
  } catch (error) {
    dlg.querySelector('.ad-dlg-box').innerHTML = `<div class="ad-dlg-head"><h3>ចូលរួមក្រុមការងារហាង</h3><button type="button" class="ad-ib" data-inv-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></div><p class="inv-none is-error">${esc(error.message || 'តំណអញ្ជើញនេះមិនត្រឹមត្រូវទេ។')}</p>`;
  }
}
document.addEventListener('click', async event => {
  const t = event.target; if (!t.closest?.('#invJoinDialog')) return;
  if (t.closest('[data-join-login]')) { invCloseDialog('invJoinDialog'); openAuth(); return; }
  const accept = t.closest('[data-join-accept]');
  if (accept) {
    try {
      const { data } = await api('/api/inventory/invites/' + encodeURIComponent(accept.dataset.joinAccept) + '/accept', { method: 'POST' });
      toast('អ្នកបានចូលរួមក្រុមការងារ។');
      Object.assign(inv, { shopId: data.shop_id, loaded: false, shopsLoaded: false });
      setTimeout(() => { invCloseDialog('invJoinDialog'); setTimeout(() => void showView('stock'), 300); }, 450);  // after the dialog's Back entry is gone
    } catch (error) { toast(error.message || 'មិនអាចចូលរួមបានទេ។', 'error'); }
  }
});
// After sign-in: finish a pending invite, and show «ស្តុកហាង» in the account menu for team members.
// Read at load time: the app rewrites the address to #home while it starts.
const INV_BOOT_JOIN_CODE = (appRouteFromLocation().match(/^join\/([^/?]+)/) || [])[1] || '';
function invAfterSession() {
  const hashCode = (appRouteFromLocation().match(/^join\/([^/?]+)/) || [])[1] || INV_BOOT_JOIN_CODE;
  const fromHash = hashCode && state.joinSeenCode !== hashCode;  // open an invite link once, not on every session refresh
  if (fromHash) state.joinSeenCode = hashCode;
  if (!state.session) {
    if (inv.shopsLoaded || inv.shopId) Object.assign(inv, { shops: [], shopsLoaded: false, loaded: false, shopId: '', me: null, items: [], edits: {} });
    syncTeamShopsNav();
    if (fromHash) void openJoinDialog(decodeURIComponent(hashCode));
    return;
  }
  if (!inv.shopsLoaded) void invLoadShops();
  const code = state.pendingJoinCode || (fromHash ? decodeURIComponent(hashCode) : '');
  if (code) void openJoinDialog(code);
}
document.addEventListener('click', event => { if (event.target.closest?.('[data-team-stock]')) void showView('stock'); });
async function saveInventoryEdits() {
  const changes = Object.entries(inv.edits).map(([item_id, on_hand]) => ({ item_id, location_id: inv.loc, on_hand }));
  if (!changes.length) return;
  const saveButton = invRootEl()?.querySelector('[data-inv-save]');
  if (saveButton) { saveButton.disabled = true; uxBusy(saveButton); }
  let succeeded = false;
  try {
    const { data } = await invApi('/api/inventory/levels', { method: 'POST', body: JSON.stringify({ changes }) });
    (data || []).forEach(r => { const item = inv.items.find(i => i.id === r.item_id); if (item) item.levels = { ...item.levels, [r.location_id]: { ...(item.levels?.[r.location_id] || {}), on_hand: r.on_hand } }; });
    const changed = Object.keys(inv.edits); inv.edits = {};
    succeeded = true;
    setTimeout(() => { renderInventoryList(); changed.forEach(id => uxFlash(`[data-inv-item="${CSS.escape(id)}"]`)); }, 450);
    toast('បានរក្សាទុកស្តុក។');
  } catch (error) { toast(error.message || 'មិនអាចរក្សាទុកស្តុកបានទេ។', 'error'); }
  finally { if (saveButton) { saveButton.disabled = false; uxDone(saveButton, succeeded); } }
}

// Item sheet: details, stock per location, stock in/out, history.
function invDialog(id, html, { drawer = false } = {}) {
  let dlg = $(id);
  if (!dlg) { dlg = document.createElement('div'); dlg.id = id; dlg.className = 'ad-dlg inv-dlg'; dlg.hidden = true; document.body.appendChild(dlg); }
  dlg.classList.toggle('is-drawer', drawer);
  const stockDrawer = drawer && inv.rootId === 'invRootStock' && id === 'invItemDialog';
  const mount = stockDrawer ? document.querySelector('#view-stock .stk') : document.body;
  if (mount && dlg.parentElement !== mount) mount.appendChild(dlg);
  dlg.innerHTML = `<div class="ad-dlg-dim" data-inv-close></div><div class="ad-dlg-box" role="dialog" aria-modal="${stockDrawer ? 'false' : 'true'}">${html}</div>`;
  if (dlg.hidden) {
    dlg.hidden = false; requestAnimationFrame(() => dlg.classList.add('is-open'));
    dlg._release = overlayBackGuard(() => invCloseDialog(id));
    syncBodyScrollLock();
  }
  dlg.onkeydown = e => { if (e.key === 'Escape') invCloseDialog(id); };
  return dlg;
}
function invCloseDialog(id) {
  const dlg = $(id); if (!dlg || dlg.hidden) return;
  const release = dlg._release; dlg._release = null; release?.();
  dlg.classList.remove('is-open');
  setTimeout(() => { dlg.hidden = true; dlg.innerHTML = ''; syncBodyScrollLock(); }, 160);
}

// One close handler for every inventory dialog, including dialogs mounted outside the stock root.
document.addEventListener('click', event => {
  const close = event.target.closest?.('.inv-dlg [data-inv-close]');
  if (!close) return;
  const dialog = close.closest('.inv-dlg');
  if (dialog) invCloseDialog(dialog.id);
});
const INV_REASON = { in: 'ចូល', out: 'ចេញ', adjust: 'កែចំនួន', sale: 'លក់ចេញ', import: 'នាំចូល', initial: 'ស្តុកដំបូង', return_in: 'ត្រឡប់ពីអតិថិជន', return_out: 'ប្រគល់ទៅអ្នកផ្គត់ផ្គង់', damage: 'ខូចខាត', loss: 'បាត់បង់', expiry: 'ផុតកំណត់', transfer_receipt_adjustment: 'កែចំនួនទទួល', transfer_out: 'ផ្ទេរចេញ', transfer_in: 'ផ្ទេរចូល', transfer_shortage: 'ខ្វះពេលផ្ទេរ', transfer_overage: 'លើសពេលផ្ទេរ' };

function invStockSpinner() {
  return '<svg class="inv-stock-spinner" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="3"></circle><path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="3"></path></svg>';
}
function invStockDrawerFooter(item, confirm = false) {
  if (confirm) return '<span class="inv-stock-delete-prompt">' + esc(marketplaceUiText('លុបទំនិញនេះពីស្តុក?')) + '</span><span class="inv-sp"></span><button type="button" class="inv-ghost" data-inv-delete-cancel>' + esc(marketplaceUiText('បោះបង់')) + '</button><button type="button" class="inv-delete-confirm" data-inv-delete-confirm>' + esc(marketplaceUiText('បញ្ជាក់')) + '</button>';
  return (invCan('product_delete') ? '<button type="button" class="inv-delete-action" data-inv-delete="' + esc(item.id) + '">' + ic('trash', 14) + '<span>' + esc(marketplaceUiText('លុប')) + '</span></button>' : '') + '<span class="inv-sp"></span>' + (invCan('product_edit') ? '<button type="button" class="inv-edit-action" data-inv-edit="' + esc(item.id) + '">' + ic('pencil', 14) + '<span>' + esc(marketplaceUiText('កែព័ត៌មាន')) + '</span></button>' : '');
}
function renderInventoryStockDrawer(item) {
  const levels = inv.locations.map(location => {
    const qty = invQty(item, location.id);
    return '<div class="inv-stock-level"><dt>' + esc(location.name) + '</dt><dd><b data-inv-level="' + esc(location.id) + '">' + qty + '</b>' +
      (invCan('stock_edit') ? '<span class="inv-stock-level-step"><button type="button" data-inv-level-step="-1" data-inv-level-location="' + esc(location.id) + '" aria-label="' + esc(marketplaceUiText('ដកមួយ')) + '">' + ic('minus', 14) + '</button><button type="button" data-inv-level-step="1" data-inv-level-location="' + esc(location.id) + '" aria-label="' + esc(marketplaceUiText('បន្ថែមមួយ')) + '">' + ic('plus', 14) + '</button></span>' : '') + '</dd></div>';
  }).join('');
  const move = invCan('stock_edit') ? '<p class="ad-lbl">' + esc(marketplaceUiText('ស្តុកចូល / ចេញ')) + '</p><div class="inv-move">' +
    '<select data-inv-move-loc aria-label="' + esc(marketplaceUiText('ទីតាំង')) + '">' + inv.locations.map(l => '<option value="' + esc(l.id) + '"' + (l.id === inv.loc ? ' selected' : '') + '>' + esc(l.name) + '</option>').join('') + '</select>' +
    '<select data-inv-move-reason aria-label="' + esc(marketplaceUiText('ប្រភេទចលនា')) + '"><option value="in">' + esc(marketplaceUiText('ចូល')) + '</option><option value="import">' + esc(marketplaceUiText('នាំចូល')) + '</option><option value="return_in">' + esc(marketplaceUiText('ត្រឡប់ពីអតិថិជន')) + '</option><option value="out">' + esc(marketplaceUiText('ចេញ')) + '</option><option value="sale">' + esc(marketplaceUiText('លក់ចេញ')) + '</option><option value="return_out">' + esc(marketplaceUiText('ប្រគល់ទៅអ្នកផ្គត់ផ្គង់')) + '</option><option value="damage">' + esc(marketplaceUiText('ខូចខាត')) + '</option><option value="loss">' + esc(marketplaceUiText('បាត់បង់')) + '</option><option value="expiry">' + esc(marketplaceUiText('ផុតកំណត់')) + '</option></select>' +
    '<input type="number" inputmode="numeric" min="1" step="1" value="1" data-inv-move-n aria-label="' + esc(marketplaceUiText('ចំនួន')) + '">' +
    '<input type="text" maxlength="300" data-inv-move-note placeholder="' + esc(marketplaceUiText('កំណត់សម្គាល់ ឧ. ទិញពីអ្នកផ្គត់ផ្គង់')) + '" aria-label="' + esc(marketplaceUiText('កំណត់សម្គាល់')) + '">' +
    '<span class="inv-move-btns"><button type="button" class="inv-out" data-inv-move="out">' + ic('minus', 14) + '<span>' + esc(marketplaceUiText('ចេញ')) + '</span></button><button type="button" class="inv-in" data-inv-move="in">' + ic('plus', 14) + '<span>' + esc(marketplaceUiText('ចូល')) + '</span></button></span></div>' : '';
  const html = '<div class="inv-stock-drawer"><div class="ad-dlg-head inv-stock-drawer-head"><h3>' + esc(item.name) + '</h3><button type="button" class="ad-ib" data-inv-close aria-label="' + esc(marketplaceUiText('បិទ')) + '" title="' + esc(marketplaceUiText('បិទ')) + '">' + ic('x', 18) + '</button></div>' +
    '<div class="inv-stock-drawer-body"><div class="inv-item-top"><span class="inv-thumb is-big">' + (item.image_url ? '<img src="' + esc(item.image_url) + '" alt="">' : ic('package', 24)) + '</span><dl class="inv-facts"><div><dt>SKU</dt><dd>' + esc(item.sku || '—') + '</dd></div><div><dt>Barcode</dt><dd>' + esc(item.barcode || '—') + '</dd></div>' +
    (invCan('cost_view') ? '<div><dt>តម្លៃដើម</dt><dd>' + invMoney(item.cost_price) + '</dd></div>' : '') + '<div><dt>តម្លៃលក់</dt><dd>' + invMoney(item.sell_price) + '</dd></div></dl></div>' +
    '<p class="ad-lbl">' + esc(marketplaceUiText('ស្តុកតាមទីតាំង')) + '</p><dl class="inv-levels">' + levels + '</dl>' + move +
    '<p class="ad-lbl">' + esc(marketplaceUiText('ប្រវត្តិ')) + '</p><div class="inv-hist" data-inv-hist><span class="skeleton inv-sk-row"></span><span class="skeleton inv-sk-row"></span></div></div>' +
    '<div class="ad-dlg-foot inv-stock-drawer-foot">' + invStockDrawerFooter(item, inv.drawerMode === 'confirm-delete') + '</div></div>';
  const dlg = invDialog('invItemDialog', html, { drawer: true });
  dlg.dataset.item = item.id;
  return dlg;
}
function openInventoryStockForm(item = null, preset = {}) {
  const v = item || preset;
  const cats = inv.categories.map(c => '<option value="' + esc(c) + '"></option>').join('');
  const fields = '<label class="inv-photo"><span class="inv-thumb is-big" data-inv-photo>' + (v.image_url ? '<img src="' + esc(v.image_url) + '" alt="">' : ic('camera', 22)) + '</span><span><b>រូបទំនិញ</b><small>មិនចាំបាច់ · JPG, PNG, WEBP</small></span><input type="file" name="image" accept="image/jpeg,image/png,image/webp" hidden></label>' +
    '<label class="inv-f"><span>ឈ្មោះទំនិញ *</span><input name="name" maxlength="160" value="' + esc(v.name || '') + '" required></label>' +
    '<div class="inv-f2"><label class="inv-f"><span>Barcode</span><span class="inv-with-btn"><input name="barcode" maxlength="64" inputmode="numeric" value="' + esc(v.barcode || '') + '"><button type="button" class="inv-scan" data-inv-scan="field" title="ស្កេន barcode" aria-label="ស្កេន barcode">' + ic('barcode', 18) + '</button></span></label><label class="inv-f"><span>SKU</span><input name="sku" maxlength="64" value="' + esc(v.sku || '') + '"></label></div>' +
    '<div class="inv-f2"><label class="inv-f"><span>ប្រភេទ</span><input name="category" maxlength="60" list="invCats" value="' + esc(v.category || '') + '"><datalist id="invCats">' + cats + '</datalist></label><label class="inv-f"><span>' + esc(marketplaceUiText('ផ្នែករង / Subcategory')) + '</span><input name="subcategory" maxlength="60" value="' + esc(v.subcategory || '') + '"></label></div>' + '<label class="inv-f"><span>អ្នកផ្គត់ផ្គង់</span><input name="supplier" maxlength="120" value="' + esc(v.supplier || '') + '"></label>' +
    '<div class="inv-f3">' + (invCan('cost_view') ? '<label class="inv-f"><span>តម្លៃដើម ($)</span><input name="cost_price" type="number" inputmode="decimal" min="0" step="0.01" value="' + (v.cost_price ?? '') + '"></label>' : '') +
    '<label class="inv-f"><span>តម្លៃលក់ ($)</span><input name="sell_price" type="number" inputmode="decimal" min="0" step="0.01" value="' + (v.sell_price ?? '') + '"></label><label class="inv-f"><span>ជូនដំណឹងពេលនៅសល់</span><input name="low_stock_at" type="number" inputmode="numeric" min="0" step="1" value="' + (v.low_stock_at ?? 0) + '"></label></div>' +
    (item || !invCan('stock_edit') ? '' : '<p class="ad-lbl">ស្តុកដំបូង</p><div class="inv-start">' + inv.locations.map(l => '<label class="inv-f"><span>' + esc(l.name) + '</span><input type="number" inputmode="numeric" min="0" step="1" value="0" data-inv-start="' + esc(l.id) + '"></label>').join('') + '</div>') +
    '<label class="inv-f"><span>កំណត់សម្គាល់</span><textarea name="note" maxlength="1000" rows="2">' + esc(v.note || '') + '</textarea></label><p class="inv-form-err" data-inv-form-err></p>';
  const html = '<div class="inv-stock-drawer"><div class="ad-dlg-head inv-stock-drawer-head"><h3>' + esc(marketplaceUiText(item ? 'កែព័ត៌មានទំនិញ' : 'បន្ថែមទំនិញ')) + '</h3><button type="button" class="ad-ib" data-inv-close aria-label="' + esc(marketplaceUiText('បិទ')) + '" title="' + esc(marketplaceUiText('បិទ')) + '">' + ic('x', 18) + '</button></div>' +
    '<form class="inv-form inv-stock-form" data-inv-form="' + esc(item?.id || '') + '" novalidate><div class="inv-stock-drawer-body">' + fields + '</div>' +
    '<div class="ad-dlg-foot inv-stock-drawer-foot"><button type="button" class="inv-ghost" ' + (item ? 'data-inv-detail-back' : 'data-inv-close') + '>' + esc(marketplaceUiText('បោះបង់')) + '</button><span class="inv-sp"></span><button type="submit" class="inv-main">' + esc(marketplaceUiText(item ? 'រក្សាទុក' : 'បន្ថែម')) + '</button></div></form></div>';
  const dlg = invDialog('invItemDialog', html, { drawer: true });
  dlg.dataset.item = item?.id || '';
  setTimeout(() => dlg.querySelector('[name="name"]')?.focus({ preventScroll: true }), 60);
}
async function invStockDrawerSetBusy(dlg, button, label) {
  if (!dlg || dlg.dataset.busy === '1') return false;
  dlg.dataset.busy = '1';
  dlg.querySelectorAll('[data-inv-move], [data-inv-level-step], [data-inv-delete-confirm]').forEach(control => { control.disabled = true; });
  if (button) { button.dataset.invBusyHtml = button.innerHTML; button.disabled = true; button.innerHTML = invStockSpinner() + '<span>' + esc(marketplaceUiText(label)) + '</span>'; }
  return true;
}
function invStockDrawerClearBusy(dlg) {
  if (!dlg) return;
  delete dlg.dataset.busy;
  dlg.querySelectorAll('[data-inv-move], [data-inv-level-step], [data-inv-delete-confirm]').forEach(control => { control.disabled = false; if (control.dataset.invBusyHtml) { control.innerHTML = control.dataset.invBusyHtml; delete control.dataset.invBusyHtml; } });
}
async function invMoveStockDrawer(dlg, kind) {
  if (!dlg || dlg.dataset.busy === '1') return;
  const id = dlg.dataset.item, n = Math.round(Number(dlg.querySelector('[data-inv-move-n]')?.value));
  const locId = dlg.querySelector('[data-inv-move-loc]')?.value;
  if (!n || n < 1) { toast('សូមវាយចំនួនចាប់ពី 1', 'error'); return; }
  const reason = dlg.querySelector('[data-inv-move-reason]')?.value || kind;
  const inboundReason = ['in', 'import', 'return_in'].includes(reason);
  if ((kind === 'in') !== inboundReason) { toast('ប្រភេទចលនាមិនត្រូវនឹងប៊ូតុងដែលបានជ្រើសទេ។', 'error'); return; }
  const button = dlg.querySelector('[data-inv-move="' + kind + '"]');
  if (!await invStockDrawerSetBusy(dlg, button, 'កំពុងកែស្តុក...')) return;
  try {
    const { data } = await invApi('/api/inventory/items/' + encodeURIComponent(id) + '/move', { method: 'POST', body: JSON.stringify({ location_id: locId, reason, delta: kind === 'in' ? n : -n, note: dlg.querySelector('[data-inv-move-note]')?.value.trim() || '' }) });
    const item = inv.items.find(i => i.id === id);
    if (item) item.levels = { ...item.levels, [locId]: { ...(item.levels?.[locId] || {}), on_hand: data.on_hand } };
    delete inv.edits[id]; invStockDrawerClearBusy(dlg);
    renderInventoryList(); toast(kind === 'in' ? 'បានបញ្ចូលស្តុក។' : 'បានកាត់ស្តុក។');
    await openInventoryItem(id); uxFlash('[data-inv-item="' + CSS.escape(id) + '"]');
  } catch (error) { invStockDrawerClearBusy(dlg); toast(error.message || 'មិនអាចកែស្តុកបានទេ។', 'error'); }
}
async function invAdjustStockDrawer(dlg, button) {
  if (!dlg || dlg.dataset.busy === '1') return;
  const id = dlg.dataset.item, locId = button.dataset.invLevelLocation, delta = Number(button.dataset.invLevelStep);
  const item = inv.items.find(i => i.id === id);
  if (!item || (delta < 0 && invQty(item, locId) < 1)) { toast('ស្តុកមិនអាចតិចជាង 0 បានទេ។', 'error'); return; }
  if (!await invStockDrawerSetBusy(dlg, button, 'កំពុងកែស្តុក...')) return;
  try {
    const { data } = await invApi('/api/inventory/items/' + encodeURIComponent(id) + '/move', { method: 'POST', body: JSON.stringify({ location_id: locId, reason: 'adjust', delta, note: '' }) });
    item.levels = { ...item.levels, [locId]: { ...(item.levels?.[locId] || {}), on_hand: data.on_hand } };
    delete inv.edits[id]; invStockDrawerClearBusy(dlg);
    renderInventoryList(); toast('បានកែចំនួនស្តុក។');
    await openInventoryItem(id); uxFlash('[data-inv-item="' + CSS.escape(id) + '"]');
  } catch (error) { invStockDrawerClearBusy(dlg); toast(error.message || 'មិនអាចកែស្តុកបានទេ។', 'error'); }
}
async function invDeleteStockDrawer(dlg) {
  if (!dlg || dlg.dataset.busy === '1') return;
  const id = dlg.dataset.item, button = dlg.querySelector('[data-inv-delete-confirm]');
  if (!await invStockDrawerSetBusy(dlg, button, 'កំពុងលុប...')) return;
  try {
    const row = document.querySelector('[data-inv-item="' + CSS.escape(id) + '"]');
    await invApi('/api/inventory/items/' + encodeURIComponent(id), { method: 'DELETE' });
    await uxRemove(row);
    inv.items = inv.items.filter(item => item.id !== id); delete inv.edits[id];
    invCloseDialog('invItemDialog'); renderInventoryList();
    inv.drawerMode = 'view'; toast('បានលុបទំនិញ។');
  } catch (error) { invStockDrawerClearBusy(dlg); toast(error.message || 'មិនអាចលុបទំនិញបានទេ។', 'error'); }
}

async function openInventoryItem(id) {
  const item = inv.items.find(i => i.id === id); if (!item) return;
  if (inv.rootId === 'invRootStock') {
    inv.drawerMode = 'view';
    const dlg = renderInventoryStockDrawer(item);
    try {
      const { data } = await invApi('/api/inventory/items/' + encodeURIComponent(item.id) + '/history');
      const box = dlg.querySelector('[data-inv-hist]');
      if (!box || dlg.dataset.item !== item.id) return;
      box.innerHTML = (data || []).map(m => '<div class="inv-hist-row"><b class="' + (m.delta > 0 ? 'is-in' : 'is-out') + '">' + (m.delta > 0 ? '+' : '') + m.delta + '</b><span><span>' + esc(INV_REASON[m.reason] || m.reason) + '</span>' + (m.note ? ' · ' + esc(m.note) : '') + '<small>' + esc(m.location_name) + (m.actor_name ? ' · ' + esc(m.actor_name) : '') + '</small></span><small>' + esc(fmtDate(m.created_at)) + '</small></div>').join('') || '<p class="inv-none">មិនទាន់មានប្រវត្តិ</p>';
      uxIn(box);
    } catch { const box = dlg.querySelector('[data-inv-hist]'); if (box) box.innerHTML = '<p class="inv-none is-error">មិនអាចផ្ទុកប្រវត្តិបានទេ។</p>'; }
    return;
  }
  const levels = inv.locations.map(l => `<div><dt>${esc(l.name)}</dt><dd>${invQty(item, l.id)}</dd></div>`).join('');
  const dlg = invDialog('invItemDialog', `
    <div class="ad-dlg-head"><h3>${esc(item.name)}</h3><button type="button" class="ad-ib" data-inv-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></div>
    <div class="inv-item-top"><span class="inv-thumb is-big">${item.image_url ? `<img src="${esc(item.image_url)}" alt="">` : ic('package', 24)}</span>
      <dl class="inv-facts"><div><dt>SKU</dt><dd>${esc(item.sku || '—')}</dd></div><div><dt>Barcode</dt><dd>${esc(item.barcode || '—')}</dd></div>${invCan('cost_view') ? `<div><dt>តម្លៃដើម</dt><dd>${invMoney(item.cost_price)}</dd></div>` : ''}<div><dt>តម្លៃលក់</dt><dd>${invMoney(item.sell_price)}</dd></div></dl></div>
    <p class="ad-lbl">ស្តុកតាមទីតាំង</p><dl class="inv-levels">${levels}</dl>
    ${invCan('stock_edit') ? `    <p class="ad-lbl">ស្តុកចូល / ចេញ</p>
    <div class="inv-move">
      <select data-inv-move-loc aria-label="ទីតាំង">${inv.locations.map(l => `<option value="${esc(l.id)}" ${l.id === inv.loc ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select>
      <input type="number" inputmode="numeric" min="1" step="1" value="1" data-inv-move-n aria-label="ចំនួន">
      <input type="text" maxlength="300" data-inv-move-note placeholder="កំណត់សម្គាល់ ឧ. ទិញពីអ្នកផ្គត់ផ្គង់" aria-label="កំណត់សម្គាល់">
      <span class="inv-move-btns"><button type="button" class="inv-out" data-inv-move="out">${ic('minus', 14)} ចេញ</button><button type="button" class="inv-in" data-inv-move="in">${ic('plus', 14)} ចូល</button></span>
    </div>` : ''}
    <p class="ad-lbl">ប្រវត្តិ</p><div class="inv-hist" data-inv-hist><span class="skeleton inv-sk-row"></span><span class="skeleton inv-sk-row"></span></div>
    ${invCan('product_edit') || invCan('product_delete') ? `<div class="ad-dlg-foot">${invCan('product_delete') ? `<button type="button" class="ad-quiet" data-inv-delete="${esc(item.id)}">${ic('trash', 14)} លុប</button>` : ''}<span class="inv-sp"></span>${invCan('product_edit') ? `<button type="button" class="inv-ghost" data-inv-edit="${esc(item.id)}">${ic('pencil', 14)} កែព័ត៌មាន</button>` : ''}</div>` : ''}`, { drawer: inv.rootId === 'invRootStock' });
  dlg.dataset.item = item.id;
  try {
    const { data } = await invApi('/api/inventory/items/' + encodeURIComponent(item.id) + '/history');
    const box = dlg.querySelector('[data-inv-hist]'); if (!box) return;
    box.innerHTML = (data || []).map(m => `<div class="inv-hist-row"><b class="${m.delta > 0 ? 'is-in' : 'is-out'}">${m.delta > 0 ? '+' : ''}${m.delta}</b><span><span>${esc(INV_REASON[m.reason] || m.reason)}</span>${m.note ? ' · ' + esc(m.note) : ''}<small>${esc(m.location_name)}${m.actor_name ? ' · ' + esc(m.actor_name) : ''}</small></span><small>${esc(fmtDate(m.created_at))}</small></div>`).join('') || '<p class="inv-none">មិនទាន់មានប្រវត្តិ</p>';
    uxIn(box);
  } catch { const box = dlg.querySelector('[data-inv-hist]'); if (box) box.innerHTML = '<p class="inv-none is-error">មិនអាចផ្ទុកប្រវត្តិបានទេ។</p>'; }
}
async function invMove(dlg, kind) {
  if (inv.rootId === 'invRootStock') return invMoveStockDrawer(dlg, kind);
  const id = dlg.dataset.item, n = Math.round(Number(dlg.querySelector('[data-inv-move-n]').value));
  const locId = dlg.querySelector('[data-inv-move-loc]').value;
  const input = dlg.querySelector('[data-inv-move-n]');
  if (!n || n < 1) { uxDone(input, false); toast('សូមវាយចំនួនចាប់ពី 1', 'error'); return; }
  try {
    const { data } = await invApi('/api/inventory/items/' + encodeURIComponent(id) + '/move', { method: 'POST', body: JSON.stringify({ location_id: locId, reason: kind, delta: kind === 'in' ? n : -n, note: dlg.querySelector('[data-inv-move-note]').value.trim() }) });
    const item = inv.items.find(i => i.id === id);
    if (item) item.levels = { ...item.levels, [locId]: { ...(item.levels?.[locId] || {}), on_hand: data.on_hand } };
    delete inv.edits[id];
    renderInventoryList();
    toast(kind === 'in' ? 'បានបញ្ចូលស្តុក។' : 'បានកាត់ស្តុក។');
    setTimeout(() => { void openInventoryItem(id); uxFlash(`[data-inv-item="${CSS.escape(id)}"]`); }, 450);
  } catch (error) { toast(error.message || 'មិនអាចកែស្តុកបានទេ។', 'error'); }
}

// Add / edit form.
function openInventoryForm(item = null, preset = {}) {
  if (inv.rootId === 'invRootStock') { openInventoryStockForm(item, preset); return; }
  const reuseItemDrawer = Boolean(item && preset.reuseItemDrawer && inv.rootId === 'invRootStock');
  const dialogId = reuseItemDrawer ? 'invItemDialog' : 'invFormDialog';
  const v = item || preset;
  const cats = inv.categories.map(c => `<option value="${esc(c)}">`).join('');
  invDialog(dialogId, `
    <form class="inv-form" data-inv-form="${esc(item?.id || '')}" novalidate>
      <div class="ad-dlg-head">${reuseItemDrawer ? `<button type="button" class="ad-ib" data-inv-detail-back aria-label="${esc(marketplaceUiText('ត្រឡប់ក្រោយ'))}" title="${esc(marketplaceUiText('ត្រឡប់ក្រោយ'))}">${ic('chevronLeft', 20)}</button>` : ''}<h3>${item ? 'កែព័ត៌មានទំនិញ' : 'បន្ថែមទំនិញ'}</h3><button type="button" class="ad-ib" data-inv-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></div>
      <label class="inv-photo"><span class="inv-thumb is-big" data-inv-photo>${v.image_url ? `<img src="${esc(v.image_url)}" alt="">` : ic('camera', 22)}</span><span><b>រូបទំនិញ</b><small>មិនចាំបាច់ · JPG, PNG, WEBP</small></span><input type="file" name="image" accept="image/jpeg,image/png,image/webp" hidden></label>
      <label class="inv-f"><span>ឈ្មោះទំនិញ *</span><input name="name" maxlength="160" value="${esc(v.name || '')}" required></label>
      <div class="inv-f2">
        <label class="inv-f"><span>Barcode</span><span class="inv-with-btn"><input name="barcode" maxlength="64" inputmode="numeric" value="${esc(v.barcode || '')}"><button type="button" class="inv-scan" data-inv-scan="field" title="ស្កេន barcode" aria-label="ស្កេន barcode">${ic('barcode', 18)}</button></span></label>
        <label class="inv-f"><span>SKU</span><input name="sku" maxlength="64" value="${esc(v.sku || '')}"></label>
      </div>
      <div class="inv-f2">
        <label class="inv-f"><span>ប្រភេទ</span><input name="category" maxlength="60" list="invCats" value="${esc(v.category || '')}"><datalist id="invCats">${cats}</datalist></label>
        <label class="inv-f"><span>${esc(marketplaceUiText('ផ្នែករង / Subcategory'))}</span><input name="subcategory" maxlength="60" value="${esc(v.subcategory || '')}"></label>
      </div>
      <label class="inv-f"><span>អ្នកផ្គត់ផ្គង់</span><input name="supplier" maxlength="120" value="${esc(v.supplier || '')}"></label>
      <div class="inv-f3">
        ${invCan('cost_view') ? `<label class="inv-f"><span>តម្លៃដើម ($)</span><input name="cost_price" type="number" inputmode="decimal" min="0" step="0.01" value="${v.cost_price ?? ''}"></label>` : ''}
        <label class="inv-f"><span>តម្លៃលក់ ($)</span><input name="sell_price" type="number" inputmode="decimal" min="0" step="0.01" value="${v.sell_price ?? ''}"></label>
        <label class="inv-f"><span>ជូនដំណឹងពេលនៅសល់</span><input name="low_stock_at" type="number" inputmode="numeric" min="0" step="1" value="${v.low_stock_at ?? 0}"></label>
      </div>
      ${item || !invCan('stock_edit') ? '' : `<p class="ad-lbl">ស្តុកដំបូង</p><div class="inv-start">${inv.locations.map(l => `<label class="inv-f"><span>${esc(l.name)}</span><input type="number" inputmode="numeric" min="0" step="1" value="0" data-inv-start="${esc(l.id)}"></label>`).join('')}</div>`}
      <label class="inv-f"><span>កំណត់សម្គាល់</span><textarea name="note" maxlength="1000" rows="2">${esc(v.note || '')}</textarea></label>
      <p class="inv-form-err" data-inv-form-err></p>
      <div class="ad-dlg-foot"><button type="button" class="inv-ghost" ${reuseItemDrawer ? 'data-inv-detail-back' : 'data-inv-close'}>បោះបង់</button><button type="submit" class="inv-main">${item ? 'រក្សាទុក' : 'បន្ថែម'}</button></div>
    </form>`, { drawer: Boolean(item) && inv.rootId === 'invRootStock' });
  setTimeout(() => $(dialogId)?.querySelector('[name="name"]')?.focus({ preventScroll: true }), 60);
}
function openInventoryLocationForm(loc = null, { selectAfter = false } = {}) {
  const title = loc ? 'ប្តូរឈ្មោះ' : 'បន្ថែមទីតាំង';
  invDialog('invLocationDialog', `
    <form class="inv-form" data-inv-location-form="${esc(loc?.id || '')}" data-inv-location-select="${selectAfter ? '1' : '0'}" novalidate>
      <div class="ad-dlg-head"><h3>${title}</h3><button type="button" class="ad-ib" data-inv-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></div>
      <label class="inv-f"><span>ឈ្មោះទីតាំង</span><input name="name" maxlength="60" value="${esc(loc?.name || '')}" placeholder="ឈ្មោះទីតាំងថ្មី ឧ. ឃ្លាំង ទួលគោក" required></label>
      <p class="inv-form-err" data-inv-location-err></p>
      <div class="ad-dlg-foot"><button type="button" class="inv-ghost" data-inv-close>បោះបង់</button><button type="submit" class="inv-main">${loc ? 'រក្សាទុក' : 'បន្ថែម'}</button></div>
    </form>`, { drawer: inv.rootId === 'invRootStock' });
  setTimeout(() => $('invLocationDialog')?.querySelector('[name="name"]')?.focus({ preventScroll: true }), 60);
}
async function submitInventoryLocationForm(form) {
  if (form.dataset.saving === '1') return;
  const input = form.elements.name;
  const name = String(input?.value || '').trim();
  const err = form.querySelector('[data-inv-location-err]');
  err.textContent = '';
  if (!name) { err.textContent = marketplaceUiText('Enter a location name.'); input?.focus(); return; }
  const id = form.dataset.invLocationForm;
  const selectAfter = form.dataset.invLocationSelect === '1';
  form.dataset.saving = '1';
  try {
    const { data } = await invApi('/api/inventory/locations' + (id ? '/' + encodeURIComponent(id) : ''), { method: id ? 'PATCH' : 'POST', body: JSON.stringify({ name }) });
    const existing = inv.locations.find(location => location.id === data.id);
    if (existing) Object.assign(existing, data); else inv.locations.push(data);
    if (selectAfter) inv.loc = data.id;
    toast(id ? 'បានប្តូរឈ្មោះទីតាំង។' : 'បានបន្ថែមទីតាំង។');
    setTimeout(() => {
      invCloseDialog('invLocationDialog');
      if (inv.section === 'locations') { renderStockLocations($('invRootStock')); uxFlash(`[data-stk-loc-row="${data.id}"]`); }
      else void invRerender();
    }, 450);
  } catch (error) {
    delete form.dataset.saving;
    err.textContent = error.message || marketplaceUiText('Could not save the location.');
  }
}
// Compress inventory photos on the device before sending them over the network.
// Telegram remains the only image-storage destination; the server still validates the image bytes.
async function compressInventoryImage(file) {
  if (!file || !/^image\/(?:jpeg|png|webp)$/i.test(file.type) || file.size <= 700 * 1024) return file;
  if (typeof createImageBitmap !== 'function') return file;

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const maxEdge = 1920;
    const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return file;
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    const encode = quality => new Promise(resolve => canvas.toBlob(resolve, 'image/webp', quality));
    let compressed = await encode(0.84);
    if (!compressed) return file;
    if (compressed.size > 1.5 * 1024 * 1024) compressed = await encode(0.76);
    if (compressed && compressed.size > 1.5 * 1024 * 1024) compressed = await encode(0.68);
    if (!compressed || compressed.size >= file.size) return file;

    const baseName = String(file.name || 'inventory-image').replace(/\.[^.]*$/, '') || 'inventory-image';
    return new File([compressed], baseName + '.webp', {
      type: 'image/webp',
      lastModified: file.lastModified || Date.now()
    });
  } catch (error) {
    console.warn('Inventory image compression failed; uploading the original image:', error);
    return file;
  } finally {
    bitmap?.close?.();
  }
}

async function submitInventoryForm(form) {
  if (form.dataset.saving === '1') return;
  const stockDrawer = inv.rootId === 'invRootStock';
  const submitButton = form.querySelector('button[type="submit"]');
  const originalButtonHtml = submitButton?.innerHTML || '';
  const err = form.querySelector('[data-inv-form-err]'); err.textContent = '';
  const name = form.elements.name.value.trim();
  if (!name) { err.textContent = marketplaceUiText('សូមបញ្ចូលឈ្មោះទំនិញ។'); uxDone(form.elements.name, false); form.elements.name.focus(); return; }
  for (const f of ['cost_price', 'sell_price', 'low_stock_at']) {
    if (!form.elements[f]) continue;
    const raw = form.elements[f].value; if (raw !== '' && (!(Number(raw) >= 0))) { err.textContent = marketplaceUiText('តម្លៃ និងចំនួនត្រូវជាលេខចាប់ពី 0។'); uxDone(form.elements[f], false); return; }
  }
  const body = new FormData();
  ['name', 'barcode', 'sku', 'category', 'supplier', 'cost_price', 'sell_price', 'low_stock_at', 'note'].forEach(k => { if (form.elements[k]) body.append(k, form.elements[k].value.trim()); });
  const selectedFile = form.elements.image.files?.[0];
  const file = selectedFile ? await compressInventoryImage(selectedFile) : null;
  if (file) body.append('image', file, file.name);
  const id = form.dataset.invForm;
  if (!id) body.append('stock', JSON.stringify([...form.querySelectorAll('[data-inv-start]')].map(i => ({ location_id: i.dataset.invStart, qty: Math.max(0, Math.round(Number(i.value) || 0)) }))));
  form.dataset.saving = '1';
  if (stockDrawer && submitButton) { submitButton.disabled = true; submitButton.innerHTML = invStockSpinner() + '<span>' + esc(marketplaceUiText(id ? 'កំពុងរក្សាទុក...' : 'កំពុងបង្កើត...')) + '</span>'; }
  try {
    const dialogId = form.closest('.inv-dlg')?.id || 'invFormDialog';
    const result = await invApi('/api/inventory/items' + (id ? '/' + encodeURIComponent(id) : ''), { method: id ? 'PATCH' : 'POST', body });
    await loadInventory(true);
    if (stockDrawer) {
      renderInventoryList();
      const targetId = id || result.data?.id;
      if (targetId) void openInventoryItem(targetId);
      else invCloseDialog(dialogId);
      toast(id ? 'បានរក្សាទុកទំនិញ។' : 'បានបន្ថែមទំនិញ។');
      if (targetId) setTimeout(() => uxFlash('[data-inv-item="' + CSS.escape(targetId) + '"]'), 260);
    } else {
      setTimeout(() => {
        if (dialogId === 'invItemDialog' && id && inv.rootId === 'invRootStock') void openInventoryItem(id);
        else { invCloseDialog(dialogId); void invRerender(); }
      }, 450);
      toast(id ? 'បានរក្សាទុកទំនិញ។' : 'បានបន្ថែមទំនិញ។');
    }
  } catch (error) {
    delete form.dataset.saving;
    if (stockDrawer && submitButton) { submitButton.disabled = false; submitButton.innerHTML = originalButtonHtml; }
    err.textContent = error.message || marketplaceUiText('មិនអាចរក្សាទុកទំនិញបានទេ។');
  }
}

// Barcode scanner: phone camera (BarcodeDetector where the browser has it, ZXing otherwise).
// A USB / Bluetooth scanner types into the search box and presses Enter — handled there.
const ZXING_URL = 'https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/umd/zxing-browser.min.js';
let zxingPromise = null;
function loadZxing() {
  zxingPromise ||= new Promise((resolve, reject) => {
    if (window.ZXingBrowser) { resolve(window.ZXingBrowser); return; }
    const s = document.createElement('script'); s.src = ZXING_URL; s.async = true;
    s.onload = () => window.ZXingBrowser ? resolve(window.ZXingBrowser) : reject(new Error('zxing'));
    s.onerror = () => { zxingPromise = null; reject(new Error('zxing')); };
    document.head.appendChild(s);
  });
  return zxingPromise;
}
function openBarcodeScanner(onCode) {
  document.getElementById('invScanner')?.remove();
  const box = document.createElement('div');
  box.id = 'invScanner'; box.className = 'pv-viewer inv-scanner';
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'ស្កេន barcode');
  box.innerHTML = `<div class="pv-top"><button type="button" class="pv-btn" data-pv-close aria-label="បិទ">${ic('chevronLeft', 26)}</button><span class="pv-count">ស្កេន barcode</span></div>
    <video class="inv-video" playsinline muted></video>
    <div class="inv-frame"><i></i></div>
    <p class="inv-scan-hint">ដាក់ barcode ក្នុងប្រអប់</p>
    <div class="inv-scan-acts"><button type="button" data-scan-torch>${ic('zap', 16)} ភ្លើង</button><button type="button" data-scan-type>${ic('keyboard', 16)} វាយលេខ</button></div>`;
  let stream = null, stopped = false, controls = null, timer = 0, releaseBack = () => {};
  const video = box.querySelector('video');
  const stop = () => {
    stopped = true; clearTimeout(timer); controls?.stop?.(); stream?.getTracks().forEach(t => t.stop());
    releaseBack(); box.classList.remove('open'); setTimeout(() => { box.remove(); syncBodyScrollLock(); }, 180);
  };
  const done = code => { if (stopped) return; navigator.vibrate?.(40); stop(); onCode(String(code).trim()); };
  const typeIt = () => { const code = window.prompt(marketplaceUiText('វាយលេខ barcode')); if (code && code.trim()) done(code); };
  box.addEventListener('click', e => {
    if (e.target.closest('[data-pv-close]')) stop();
    else if (e.target.closest('[data-scan-type]')) typeIt();
    else if (e.target.closest('[data-scan-torch]')) { const track = stream?.getVideoTracks?.()[0]; const on = !box.classList.contains('torch-on'); track?.applyConstraints?.({ advanced: [{ torch: on }] }).then(() => box.classList.toggle('torch-on', on)).catch(() => toast('ទូរសព្ទនេះមិនអាចបើកភ្លើងបានទេ។', 'warning')); }
  });
  document.body.appendChild(box); syncBodyScrollLock();
  requestAnimationFrame(() => box.classList.add('open'));
  releaseBack = overlayBackGuard(stop);
  (async () => {
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('no-camera');
      if ('BarcodeDetector' in window) {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        if (stopped) { stream.getTracks().forEach(t => t.stop()); return; }
        video.srcObject = stream; await video.play();
        const detector = new window.BarcodeDetector();
        const tick = async () => {
          if (stopped) return;
          try { const found = await detector.detect(video); if (found[0]?.rawValue) { done(found[0].rawValue); return; } } catch {}
          timer = setTimeout(tick, 180);
        };
        tick();
      } else {
        const ZX = await loadZxing();
        if (stopped) return;
        const reader = new ZX.BrowserMultiFormatReader();
        controls = await reader.decodeFromConstraints({ video: { facingMode: 'environment' } }, video, result => { if (result) done(result.getText()); });
        stream = video.srcObject;
      }
    } catch {
      if (stopped) return;
      box.querySelector('.inv-scan-hint').textContent = marketplaceUiText('មិនអាចបើកកាមេរ៉ាបានទេ · ចុច «វាយលេខ»');
      box.classList.add('no-camera');
    }
  })();
}
function invHandleCode(code) {
  const item = invFindByCode(code);
  if (item) { inv.q = ''; const s = invRootEl()?.querySelector('[data-inv-search]'); if (s) s.value = ''; renderInventoryList(); void openInventoryItem(item.id); return; }
  invDialog('invItemDialog', `<div class="ad-dlg-head"><h3>រកមិនឃើញ barcode នេះ</h3><button type="button" class="ad-ib" data-inv-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></div>
    <p class="inv-code">${esc(code)}</p><p class="inv-none">បង្កើតទំនិញថ្មីជាមួយ barcode នេះ?</p>
    <div class="ad-dlg-foot"><button type="button" class="inv-ghost" data-inv-close>បោះបង់</button><button type="button" class="inv-main" data-inv-add-code="${esc(code)}">${ic('plus', 15)} បន្ថែមទំនិញ</button></div>`, { drawer: inv.rootId === 'invRootStock' });
}

// Events (one delegated listener for the panel and its dialogs).
document.addEventListener('click', async event => {
  const t = event.target;
  if (!t.closest?.('.inv-root, #invItemDialog, #invFormDialog')) return;
  if (t.closest('[data-inv-team]')) { void openTeamDialog(); return; }
  const detailBack = t.closest('[data-inv-detail-back]');
  if (detailBack) { const id = detailBack.closest('[data-inv-form]')?.dataset.invForm; if (id) void openInventoryItem(id); return; }
  const deleteCancel = t.closest('[data-inv-delete-cancel]');
  if (deleteCancel) { inv.drawerMode = 'view'; const dlg = deleteCancel.closest('.inv-dlg'); const item = inv.items.find(i => i.id === dlg?.dataset.item); if (item) dlg.querySelector('.inv-stock-drawer-foot').innerHTML = invStockDrawerFooter(item, false); return; }
  const deleteConfirm = t.closest('[data-inv-delete-confirm]');
  if (deleteConfirm) { void invDeleteStockDrawer(deleteConfirm.closest('.inv-dlg')); return; }
  const levelStep = t.closest('[data-inv-level-step]');
  if (levelStep) { void invAdjustStockDrawer(levelStep.closest('.inv-dlg'), levelStep); return; }
  if (t.closest('[data-inv-add]')) { openInventoryForm(); return; }
  const addCode = t.closest('[data-inv-add-code]');
  if (addCode) { invCloseDialog('invItemDialog'); setTimeout(() => openInventoryForm(null, { barcode: addCode.dataset.invAddCode }), 200); return; }
  const scan = t.closest('[data-inv-scan]');
  if (scan) {
    if (scan.dataset.invScan === 'field') { const field = scan.closest('.inv-with-btn').querySelector('input'); openBarcodeScanner(code => { field.value = code; uxFlash(field); }); }
    else openBarcodeScanner(invHandleCode);
    return;
  }
  const tab = t.closest('[data-inv-tab]');
  if (tab) { inv.tab = tab.dataset.invTab; if (inv.rootId === 'invRootStock' && t.closest('#invRootStock')) { inv.section = inv.tab === 'low' ? 'low' : 'items'; stkSyncChrome(); } invRootEl().querySelectorAll('[data-inv-tab]').forEach(b => b.classList.toggle('is-active', b === tab)); renderInventoryList(); uxIn(invRootEl()?.querySelector('[data-inv-list]')); return; }
  const step = t.closest('[data-inv-step]');
  if (step) {
    const row = step.closest('[data-inv-item]'); const item = inv.items.find(i => i.id === row.dataset.invItem);
    const next = Math.max(0, invEditedQty(item) + Number(step.dataset.invStep));
    if (next === invQty(item)) delete inv.edits[item.id]; else inv.edits[item.id] = next;
    row.outerHTML = invRowHtml(item); invSaveBarSlot().innerHTML = invSaveBarHtml(); return;
  }
  const open = t.closest('[data-inv-open]'); if (open) { void openInventoryItem(open.dataset.invOpen); return; }
  if (t.closest('[data-inv-cancel]')) { inv.edits = {}; renderInventoryList(); return; }
  if (t.closest('[data-inv-save]')) { void saveInventoryEdits(); return; }
  const mv = t.closest('[data-inv-move]'); if (mv) { void invMove(t.closest('.inv-dlg'), mv.dataset.invMove); return; }
  const edit = t.closest('[data-inv-edit]');
  if (edit) {
    const item = inv.items.find(i => i.id === edit.dataset.invEdit);
    if (inv.rootId === 'invRootStock') { openInventoryForm(item, { reuseItemDrawer: true }); return; }
    invCloseDialog('invItemDialog'); setTimeout(() => openInventoryForm(item), 200); return;
  }
  const del = t.closest('[data-inv-delete]');
  if (del) {
    if (inv.rootId === 'invRootStock') {
      const dlg = del.closest('.inv-dlg'); const item = inv.items.find(i => i.id === del.dataset.invDelete);
      inv.drawerMode = 'confirm-delete';
      if (dlg && item) dlg.querySelector('.inv-stock-drawer-foot').innerHTML = invStockDrawerFooter(item, true);
      return;
    }
    if (!window.confirm(marketplaceUiText('លុបទំនិញនេះពីស្តុក?'))) return;
    try {
      await invApi('/api/inventory/items/' + encodeURIComponent(del.dataset.invDelete), { method: 'DELETE' });
      const row = document.querySelector(`[data-inv-item="${CSS.escape(del.dataset.invDelete)}"]`);
      invCloseDialog('invItemDialog'); await uxRemove(row);
      inv.items = inv.items.filter(i => i.id !== del.dataset.invDelete); delete inv.edits[del.dataset.invDelete];
      renderInventoryList(); toast('បានលុបទំនិញ។');
    } catch (error) { toast(error.message || 'មិនអាចលុបទំនិញបានទេ។', 'error'); }
  }
});
document.addEventListener('input', event => {
  const t = event.target;
  if (t.matches?.('[data-inv-search]')) { inv.q = t.value; renderInventoryList(); return; }
  if (t.matches?.('.inv-root [data-inv-qty]')) {
    const row = t.closest('[data-inv-item]'); const item = inv.items.find(i => i.id === row.dataset.invItem);
    const v = Math.max(0, Math.round(Number(t.value) || 0));
    if (v === invQty(item)) delete inv.edits[item.id]; else inv.edits[item.id] = v;
    row.classList.toggle('is-changed', item.id in inv.edits); t.classList.toggle('is-low', v <= Number(item.low_stock_at || 0));
    invSaveBarSlot().innerHTML = invSaveBarHtml();
  }
});
document.addEventListener('keydown', event => {
  // USB / Bluetooth barcode scanners type the code and press Enter.
  if (event.key === 'Enter' && event.target.matches?.('[data-inv-search]')) { const code = event.target.value.trim(); if (invFindByCode(code)) { event.preventDefault(); invHandleCode(code); } }
});
document.addEventListener('change', async event => {
  const t = event.target;
  if (t.matches?.('[data-inv-shop]')) {
    if (Object.keys(inv.edits).length && !window.confirm(marketplaceUiText('បោះបង់ការកែដែលមិនទាន់រក្សាទុក?'))) { t.value = inv.shopId; return; }
    Object.assign(inv, { shopId: t.value, loaded: false, loc: '', tab: 'all', q: '', edits: {}, me: null });
    void invRerender(); return;
  }
  if (t.matches?.('[data-inv-filter]')) {
    inv.tab = t.value;
    if (inv.rootId === 'invRootStock') { inv.section = inv.tab === 'low' ? 'low' : 'items'; stkSyncChrome(); }
    renderInventoryList(); uxIn(invRootEl()?.querySelector('[data-inv-list]')); return;
  }
  if (t.matches?.('[data-inv-loc]')) {
    if (t.value === '__new') {
      t.value = inv.loc;
      openInventoryLocationForm(null, { selectAfter: true });
      return;
    }
    if (Object.keys(inv.edits).length && !window.confirm(marketplaceUiText('បោះបង់ការកែដែលមិនទាន់រក្សាទុក?'))) { t.value = inv.loc; return; }
    inv.loc = t.value; inv.edits = {}; renderInventoryList(); uxIn(invRootEl()?.querySelector('[data-inv-list]')); return;
  }
  if (t.matches?.('.inv-dlg [data-inv-form] input[name="image"]')) {
    const file = t.files?.[0]; if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { t.value = ''; toast('សូមប្រើ JPG, PNG ឬ WEBP ប៉ុណ្ណោះ។', 'error'); return; }
    const box = t.closest('.inv-photo').querySelector('[data-inv-photo]'); box.innerHTML = `<img src="${URL.createObjectURL(file)}" alt="">`; uxIn(box);
  }
});
document.addEventListener('submit', event => {
  const locationForm = event.target.closest?.('[data-inv-location-form]');
  if (locationForm) { event.preventDefault(); void submitInventoryLocationForm(locationForm); return; }
  const form = event.target.closest?.('[data-inv-form]'); if (!form) return;
  event.preventDefault(); void submitInventoryForm(form);
});

async function boot() {
  renderMarketplaceTaxonomyNavigation();
  initCategoryStripMouseDrag();
  initIcons();
  initHomeTopCarousel();
  // The whole top of the home page stays one skeleton (banner, titles, categories, lists) until its
  // data is in, so real and placeholder content never show mixed. Never longer than 10 s.
  const homeReady = () => $('view-home')?.classList.remove('home-loading');
  // Another page loads them when the home page is opened (showView).
  const homeLoaded = Promise.resolve().then(homeReady);
  setTimeout(homeReady, 10000);
  bindEvents();
  startSitePresence();

  const bootRoute = appRouteFromLocation();
  const bootRouteParts = bootRoute.split('/').filter(Boolean);
  const initialRouteSnapshot = readRouteStateSnapshot(bootRoute);
  const authReturn = isAuthReturnHash();
  if (window.location.hash && !authReturn && (window.location.pathname === '/' || window.location.pathname === '/marketplace' || window.location.pathname === '/marketplace/index.html')) syncAppRoute(bootRoute,{replace:true});
  let initialCategory = '';
  let initialCategorySubroute = 'all';
  try {
    initialCategory = bootRouteParts[0] === 'category' ? decodeURIComponent(bootRouteParts[1] || '') : '';
    initialCategorySubroute = bootRouteParts[0] === 'category' && bootRouteParts[2] ? decodeURIComponent(bootRouteParts[2]) : 'all';
  } catch (routeError) {
    console.warn('Invalid category route encoding:', routeError);
  }
  const initialView = ['category', 'systems'].includes(bootRouteParts[0]) ? 'category'
    : bootRouteParts[0] === 'product' ? 'product'
    : bootRouteParts[0] === 'store' ? 'store'
    : bootRouteParts[0] === 'profile' ? 'profile'
    : ['seller', 'admin', 'stock'].includes(bootRouteParts[0]) ? bootRouteParts[0]
    : (document.documentElement.dataset.initialView || 'home');
  const initialProductId = document.documentElement.dataset.initialProductId || (bootRouteParts[0] === 'product' && !['job', 'real_estate'].includes(bootRouteParts[1]) ? bootRouteParts[1] || '' : '');

  // Activate the requested route immediately; data and auth restoration continue in the background.
  void showView(initialView, { optimistic: true, deferLoad: true, preserveScroll: true, fromHistory: true });
  if (bootRouteParts[0] === 'systems') { syncAppRoute('category/systems',{replace:true}); openCategoryPage('systems', 'all', { fromHistory: true, preserveScroll: true }); }
  document.documentElement.classList.remove('route-restoring');
  if (window.__houtlyRouteRestoreSafetyTimer) {
    window.clearTimeout(window.__houtlyRouteRestoreSafetyTimer);
    window.__houtlyRouteRestoreSafetyTimer = null;
  }

  try {
    let cfg = {};
    try {
      const configController = new AbortController();
      const configTimeoutId = window.setTimeout(() => configController.abort(), 8000);
      let configResponse;
      try {
        configResponse = await fetch('/api/config', {
          cache: 'no-store',
          signal: configController.signal
        });
        // Without the settings nobody can sign in, so a full minute is waited for.
        if (configResponse.status === 429) { window.clearTimeout(configTimeoutId); configResponse = await fetchPatiently('/api/config', { cache: 'no-store' }); }
      } finally {
        window.clearTimeout(configTimeoutId);
      }
      if (!configResponse.ok) throw new Error(`Config request failed (${configResponse.status})`);
      cfg = await configResponse.json();
      state.maintenanceMode = cfg.maintenanceMode === true;
      state.maintenanceMessage = String(cfg.maintenanceMessage || DEFAULT_MAINTENANCE_MSG);
      state.telegramBotUsername = String(cfg.telegramBotUsername || '').replace(/^@/, '').trim();
      applySiteBranding(cfg);
      window.HoutlySignboard?.setHomeLayout?.(cfg.homeLayout);
      setPostOptions(cfg.postOptions);
      // Not awaited: waiting for the splash/logo images only kept the splash up longer,
      // since it is hidden right below. The images still load (warm cache for next visit).
      void renderAppSplashScreen();
      renderHomeTaxonomyTiles();
      refreshMainCategoryChips();
      mountTelegramLoginWidget();
    } catch (configError) {
      console.error('Could not load marketplace config:', configError);
      toast('មិនអាចទាញការកំណត់ប្រព័ន្ធបានទេ៖ ' + configError.message, 'warning');
    }
    $('appSplashScreen')?.classList.add('is-hidden');

    if (cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase?.createClient) {
      state.supabase = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
      state.supabase.auth.onAuthStateChange((event, session) => {
        const revision = ++state.authRevision;
        const sessionSnapshot = session || null;
        const previousUserId = state.session?.user?.id || null;
        const nextUserId = sessionSnapshot?.user?.id || null;
        state.session = sessionSnapshot;
        // Another account, or none: nothing kept for the last one may show (a shared phone or PC).
        if (previousUserId && previousUserId !== nextUserId) Object.assign(state, { addresses: null, recentlyViewed: null, myOrders: [], accountSnapshot: null, checkoutItems: null });
        const isGoogleOAuthSignIn = event === 'SIGNED_IN' && (() => {
          try {
            const pending = sessionStorage.getItem('houtly.googleOAuthPending') === '1';
            if (pending) sessionStorage.removeItem('houtly.googleOAuthPending');
            return pending;
          } catch {
            return false;
          }
        })();

        if (!sessionSnapshot) {
          state.me = null;
          syncHeader();
          return;
        }

        // Supabase invokes this for initial restore, account switches and token refresh.
        // Defer API work until the callback returns; discard stale account responses.
        Promise.resolve().then(async () => {
          if (revision !== state.authRevision) return;
          try {
            await loadIdentity(sessionSnapshot, revision);
          } catch (error) {
            if (revision === state.authRevision) {
              console.warn('Auth state changed but profile could not be loaded:', error.message);
            }
          }
          if (revision !== state.authRevision) return;
          syncHeader();
          if (isGoogleOAuthSignIn) {
            closeModal('authModal');
            toast('បានចូលគណនីតាម Google ជោគជ័យ!');
            void Promise.all([loadSaved(), loadOrders()])
              .catch(error => console.warn('Could not load Google account data:', error.message));
          }
        });
      });
    } else {
      console.warn('Supabase public configuration is missing; account login is unavailable.');
    }

    // The product shows as soon as it is in; the profile, shop list, orders, chats and saved items follow by themselves (Note.md 13.41, 13.42).
    const opensProduct = initialView === 'product' && !initialCategory && Boolean(initialProductId);
    let productShown = null, listArrived;
    const listLoaded = new Promise(done => { listArrived = done; });
    const openFirstProduct = () => {
      if (productShown || !opensProduct) return;
      applyMaintenanceUI();
      productShown = openProduct(initialProductId, { preserveScroll: true, restoreScrollY: initialRouteSnapshot?.scrollY });
      productShown = productShown.catch(() => {}).then(async () => {
        // A refresh further down the page needs its full height to open at the same place.
        if (initialRouteSnapshot?.scrollY + window.innerHeight > document.documentElement.scrollHeight) await listLoaded;
        finishLoading();
      });
    };
    const finishLoading = () => {
      // A refresh opens the page at the same place.
      if (initialRouteSnapshot?.scrollY && !window.scrollY) window.scrollTo(0, initialRouteSnapshot.scrollY);
      document.documentElement.classList.add('document-refresh-ready');
      document.documentElement.classList.remove('route-restoring');
      // The home skeleton takes its banner height from here next time (index.html).
      const banner = document.querySelector('#view-home.active .hs-left .home-hero-carousel')?.offsetHeight;
      if (banner > 100) try { localStorage.setItem('houtly.homeTop', JSON.stringify([window.innerWidth, banner])); } catch {}
      window.HoutlySignboard?.syncCategoryButton?.();
      setTimeout(() => document.getElementById('refreshCover')?.replaceChildren(), 400);  // its blocks would go on shining unseen
    };
    // A category page does not wait for the profile either: its list is public.
    let categoryShown = null;
    const openFirstCategory = () => {
      if (categoryShown || bootRouteParts[0] !== 'category' || initialCategory !== 'computer_accessories') return;
      applyMaintenanceUI();
      openCategoryPage(initialCategory, initialCategorySubroute, { fromHistory: true, preserveScroll: true, restoreSnapshot: initialRouteSnapshot });
      categoryShown = loadProducts().catch(() => {}).then(async () => {
        while (state.productsPendingCacheKey) await state.productsLoading;
        finishLoading();
      });
    };
    // Under maintenance the rights come first: who may look is only known with the profile.
    await refreshSession(state.maintenanceMode ? null : () => { openFirstProduct(); openFirstCategory(); });
    if (authReturn) {
      // The client has read the address by now: take the sign-in data out of it.
      const params = new URLSearchParams(window.location.search);
      ['error', 'error_code', 'error_description'].forEach(key => params.delete(key));
      const query = params.toString();
      try { history.replaceState({ ...(history.state || {}) }, '', window.location.pathname + (query ? '?' + query : '')); } catch {}
      if (!state.session) {
        try { sessionStorage.removeItem('houtly.googleOAuthPending'); } catch {}
        toast('ចូលគណនីមិនបានសម្រេចទេ។ សូមសាកល្បងម្ដងទៀត។', 'error');
      }
    }
    // Guests on a public page: account, shop and admin screens leave the page (search engines read it like a guest).
    if (!state.session && !PRIVATE_VIEWS.includes(document.querySelector('.view.active')?.id?.replace(/^view-/, ''))) window.HoutlyPrivate.detach();
    // These pages open by right: the profile must be in (a sign-in event at the same moment can have set it aside).
    if (['admin', 'stock', 'profile'].includes(initialView) && state.session && !state.me) await loadIdentity().catch(() => null);
    state.routeAccessReady = true;

    // Always load the public storefront even if session restoration or profile lookup fails.
    const tasks = bootRouteParts[0] === 'systems'
      ? [loadProducts()]
      : categoryShown ? [categoryShown]
      : bootRouteParts[0] === 'category'
        ? (openCategoryPage(initialCategory || '__missing__', initialCategorySubroute, { fromHistory: true, preserveScroll: true, restoreSnapshot: initialRouteSnapshot }), [loadProducts()])
        : [loadProducts()];
    if (!initialCategory && initialView === 'product' && initialProductId) {
      void tasks[0].catch(() => {}).then(addRelatedProducts).finally(listArrived);
      openFirstProduct();
    } else if (!initialCategory) {
      tasks.push(showView(initialView, { preserveScroll: true }));
    }

    // Orders, chats and saved items fill in by themselves; only the account page waits for them.
    const shownAfter = initialView === 'profile' ? tasks : [...tasks, ...(initialView === 'home' && !initialCategory ? [homeLoaded] : [])];

    if (state.session) {
      tasks.push(Promise.all([loadSaved(), loadOrdersShared()]).catch((error) => {
        console.warn('Could not restore some account data:', error.message);
      }));
    }

    if (productShown) await productShown;
    else {
      await Promise.allSettled(shownAfter);
      // The category page may have replaced the first request for its list.
      while (['home', 'category'].includes(initialView) && state.productsPendingCacheKey) await state.productsLoading;
      finishLoading();
    }
  } catch (err) {
    console.error('Boot error:', err);
    document.documentElement.classList.add('document-refresh-ready');
    document.documentElement.classList.remove('route-restoring');
    applyMaintenanceUI();
    toast('មិនអាចភ្ជាប់ប្រព័ន្ធបានទេ៖ ' + err.message, 'error');
    // Last-resort public product load: do not leave the homepage empty after a session error.
    void loadProducts();
  }
}

void boot();
initCart();
if (typeof initProductImageSaveContextMenu === 'function') initProductImageSaveContextMenu();

// Modern dropdown for sort and filter selects. The native <select> stays (hidden) as the source of
// truth, so existing "change" handlers keep working. PC: a small list under the button.
// Phone: a bottom sheet with large rows.
// Every single-choice select on the site, except the two that already have their own picker
// (header category, language). Add data-native-select to keep a browser select.
const MODERN_SELECT_TARGETS = 'select:not([multiple]):not(#siteLanguageSelect):not([data-native-select])';
let modernSelectOpen = null;
function modernSelectLabel(select) { return select.selectedOptions[0]?.textContent?.trim() || select.options[0]?.textContent?.trim() || ''; }
function syncModernSelect(select) {
  const trigger = select?._modernTrigger;
  if (!trigger) return;
  trigger.querySelector('.modern-select-value').textContent = modernSelectLabel(select);
  trigger.disabled = select.disabled;
  // Mirror the select's own classes (field, hidden, sizes…) so it looks and hides the same way.
  const keep = ['is-invalid'].filter(name => trigger.classList.contains(name) && !(select.value || !select.required));
  trigger.className = ['modern-select-trigger', ...[...select.classList].filter(name => name !== 'modern-select-native'), ...keep, !select.value ? 'is-placeholder' : ''].filter(Boolean).join(' ');
  trigger.hidden = select.hidden;
  trigger.style.display = select.style.display === 'none' ? 'none' : '';
}
function closeModernSelect({ focus = false } = {}) {
  if (!modernSelectOpen) return;
  const { select, menu, backdrop } = modernSelectOpen;
  modernSelectOpen = null;
  menu.remove(); backdrop?.remove();
  document.documentElement.classList.remove('modern-select-sheet-open');
  select._modernTrigger?.setAttribute('aria-expanded', 'false');
  if (focus) select._modernTrigger?.focus();
}
// Keep the PC list attached to its button (also while the page or a modal scrolls).
function positionModernMenu(trigger, menu) {
  const rect = trigger.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) { closeModernSelect(); return; }
  const width = Math.max(rect.width, 200);
  menu.style.minWidth = width + 'px';
  menu.style.left = Math.max(8, rect.left + width > window.innerWidth - 8 ? rect.right - width : rect.left) + 'px';
  const below = window.innerHeight - rect.bottom;
  if (below < Math.min(menu.offsetHeight, 300) + 12 && rect.top > below) { menu.style.top = ''; menu.style.bottom = (window.innerHeight - rect.top + 6) + 'px'; }
  else { menu.style.bottom = ''; menu.style.top = (rect.bottom + 6) + 'px'; }
}
function openModernSelect(select) {
  closeModernSelect();
  const trigger = select._modernTrigger;
  const sheet = window.matchMedia('(max-width: 640px)').matches;
  const title = select.getAttribute('aria-label') || select.closest('label')?.querySelector('.label')?.textContent?.replace('*', '').trim() || '';
  const menu = document.createElement('div');
  menu.className = 'modern-select-menu' + (sheet ? ' is-sheet' : '');
  menu.setAttribute('role', 'listbox');
  if (title) menu.setAttribute('aria-label', title);
  menu.innerHTML = (sheet ? '<div class="modern-select-sheet-head"><span class="modern-select-handle" aria-hidden="true"></span>' + (title ? '<b>' + esc(title) + '</b>' : '') + '</div>' : '') +
    '<div class="modern-select-options">' + [...select.options].map((option, index) =>
      '<button type="button" class="modern-select-option' + (option.selected && option.value ? ' is-selected' : '') + (!option.value ? ' is-placeholder' : '') + '" role="option" aria-selected="' + option.selected + '" data-index="' + index + '"' + (option.disabled ? ' disabled' : '') + '><span>' + esc(option.textContent.trim()) + '</span>' + ic('check', 16) + '</button>'
    ).join('') + '</div>';
  let backdrop = null;
  if (sheet) {
    backdrop = document.createElement('div');
    backdrop.className = 'modern-select-backdrop';
    backdrop.addEventListener('click', () => closeModernSelect());
    document.body.append(backdrop);
    document.documentElement.classList.add('modern-select-sheet-open');
  }
  document.body.append(menu);
  if (!sheet) positionModernMenu(trigger, menu);
  trigger.setAttribute('aria-expanded', 'true');
  modernSelectOpen = { select, menu, backdrop };
  const current = menu.querySelector('.modern-select-option.is-selected') || menu.querySelector('.modern-select-option:not([disabled])');
  current?.scrollIntoView({ block: 'nearest' });
  current?.focus({ preventScroll: true });
  menu.addEventListener('click', event => {
    const option = event.target.closest('.modern-select-option');
    if (!option || option.disabled) return;
    const index = Number(option.dataset.index);
    closeModernSelect({ focus: !sheet });
    if (select.selectedIndex !== index) {
      select.selectedIndex = index;
      syncModernSelect(select);
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  menu.addEventListener('keydown', event => {
    const items = [...menu.querySelectorAll('.modern-select-option:not([disabled])')];
    const at = items.indexOf(document.activeElement);
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closeModernSelect({ focus: true }); }
    else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); items[Math.max(0, Math.min(items.length - 1, at + (event.key === 'ArrowDown' ? 1 : -1)))]?.focus(); }
    else if (event.key === 'Tab') closeModernSelect();
  });
}
function upgradeSelect(select) {
  if (!select || select._modernTrigger || select.multiple) return;
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'modern-select-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  if (select.getAttribute('aria-label')) trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
  trigger.innerHTML = '<span class="modern-select-value"></span>' + ic('chevronDown', 16);
  select._modernTrigger = trigger;
  select.classList.add('modern-select-native');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  select.after(trigger);
  // Code sets .value / .selectedIndex directly in places; keep the button text in step.
  ['value', 'selectedIndex'].forEach(prop => {
    const base = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, prop);
    Object.defineProperty(select, prop, { configurable: true, get() { return base.get.call(this); }, set(v) { base.set.call(this, v); syncModernSelect(this); } });
  });
  select.addEventListener('change', () => syncModernSelect(select));
  // A label click or code calling select.focus() lands on the button instead.
  select.addEventListener('focus', () => trigger.focus());
  // The hidden select cannot show the browser's "please select" bubble, so mark the button and say so.
  select.addEventListener('invalid', event => {
    event.preventDefault();
    trigger.classList.add('is-invalid');
    // When a text field above is also empty, the browser points at that one first; just mark this button.
    if (select.form && select.form.querySelector(':invalid') !== select) return;
    if (document.documentElement.dataset.selectInvalidShown) return;
    document.documentElement.dataset.selectInvalidShown = '1';
    setTimeout(() => delete document.documentElement.dataset.selectInvalidShown, 600);
    trigger.scrollIntoView({ block: 'center', behavior: 'smooth' });
    trigger.focus({ preventScroll: true });
    const label = select.closest('label')?.querySelector('.label')?.textContent?.replace('*', '').trim() || select.getAttribute('aria-label') || '';
    toast(label ? 'សូមជ្រើសរើស ' + label : 'សូមជ្រើសរើសជម្រើសមួយ', 'error');
  });
  select.form?.addEventListener('reset', () => setTimeout(() => syncModernSelect(select), 0));
  new MutationObserver(() => syncModernSelect(select)).observe(select, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'class', 'hidden', 'style', 'required'] });
  trigger.addEventListener('click', () => (modernSelectOpen?.select === select ? closeModernSelect() : openModernSelect(select)));
  trigger.addEventListener('keydown', event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); openModernSelect(select); } });
  syncModernSelect(select);
}
function upgradeSelectsIn(root) {
  if (!root?.querySelectorAll) return;
  if (root.matches?.(MODERN_SELECT_TARGETS)) upgradeSelect(root);
  root.querySelectorAll(MODERN_SELECT_TARGETS).forEach(upgradeSelect);
}
upgradeSelectsIn(document);
new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => { if (node.nodeType === 1) upgradeSelectsIn(node); })))
  .observe(document.documentElement, { childList: true, subtree: true });
document.addEventListener('pointerdown', event => {
  if (modernSelectOpen && !event.target.closest('.modern-select-menu, .modern-select-trigger, .modern-select-backdrop')) closeModernSelect();
}, true);
window.addEventListener('resize', () => closeModernSelect());
document.addEventListener('scroll', event => { if (modernSelectOpen && !modernSelectOpen.menu.classList.contains('is-sheet') && !modernSelectOpen.menu.contains(event.target)) positionModernMenu(modernSelectOpen.select._modernTrigger, modernSelectOpen.menu); }, true);
