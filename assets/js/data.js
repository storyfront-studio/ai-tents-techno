/* AI Tents Techno: business details, products and décor services.
   Photos are Joshua's own (sent 27 Nov 2026), enhanced. Prices are given on quote. */
window.BIZ = {
  name: 'AI Tents Techno',
  wa: '254704286305',
  phone: '0704 286 305',
  tel: '+254704286305',
  area: 'Landhies Road, Nairobi',
  hours: 'Open 24 hours',
  ig: 'https://www.instagram.com/aitentstechno/',
  review: 'https://search.google.com/local/writereview?placeid=ChIJ9-qShkARLxgRs9-7Ck449E0',
  maps: 'https://www.google.com/maps/place/?q=place_id:ChIJ9-qShkARLxgRs9-7Ck449E0'
};

const P = (n) => `assets/img/p/${n}`;
const ph = (g, ids) => ids.map(i => `${g}-${String(i).padStart(2, '0')}`);

window.TENTS = [
  { id: 'bline-imp', name: 'B-Line Tent', size: '10 m × 10 m', tag: 'Imported', cat: 'bline',
    photos: ph('bline-imported', [5, 2, 3, 1, 4]),
    blurb: 'Our imported B-Line: a tall peaked roof, scalloped valance and clear window walls with tie-back curtains. Elegant enough for a wedding, tough enough for a crusade.',
    feats: ['10 × 10 m', 'Imported frame', 'Window walls', 'Curtains included'], modes: ['buy', 'hire'] },
  { id: 'bline-loc', name: 'B-Line Tent', size: '10 m × 10 m', tag: 'Locally made', cat: 'bline',
    photos: ph('bline-local', [1, 3, 4, 5, 2, 6]),
    blurb: 'The same 10 × 10 m B-Line look, made here in Kenya. Great value for schools, churches and families who want a tent of their own.',
    feats: ['10 × 10 m', 'Made in Kenya', 'Window walls', 'Curtains included'], modes: ['buy', 'hire'] },
  { id: 'pagoda-100', name: 'Twin-Peak Tent', size: '100 seater', tag: 'Your colours', cat: 'pagoda',
    photos: ph('100-seater', [8, 7, 4, 3, 6, 1]),
    blurb: 'Two pagoda peaks joined into one long tent with window panels all round. Choose white, or pick your colours: green, pink, purple, red, blue and more.',
    feats: ['Seats 100', 'Window panels', 'Many colours'], modes: ['buy', 'hire'] },
  { id: 'pagoda-50', name: 'Pagoda Tent', size: '50 seater', tag: 'Your colours', cat: 'pagoda',
    photos: ph('50-seater', [5, 2, 4, 3, 1]),
    blurb: 'A single-peak pagoda for 50 guests. Perfect for birthdays, ruracios, school days and church functions, in plain white or bold stripes.',
    feats: ['Seats 50', 'Window panels', 'Many colours'], modes: ['buy', 'hire'] },
  { id: 'dome', name: 'Dome Tent', size: 'Large events', tag: 'Big crowds', cat: 'dome',
    photos: ph('dome-tent', [3, 2, 1]),
    blurb: 'Tall white peaks joined end to end with arched window walls. Our biggest setup, for weddings, conferences, funerals and church gatherings with a big guest list.',
    feats: ['Multi-peak', 'Arched windows', 'Grows with your guest list'], modes: ['buy', 'hire'] },
  { id: 'gazebo', name: 'Gazebo', size: 'Compact', tag: 'Branding-ready', cat: 'gazebo',
    photos: ph('gazebo', [4, 3, 1, 2, 5]),
    blurb: 'A neat pop-up gazebo for registration desks, stands, exhibitions and small gatherings. Easy to move, quick to set up.',
    feats: ['Quick setup', 'Side walls', 'Great for stands'], modes: ['buy', 'hire'] },
  { id: 'carshade', name: 'Car Shade', size: 'Made to fit', tag: 'Supply & install', cat: 'carshade',
    photos: ph('car-shade', [3, 9, 1, 8, 6, 2, 10]),
    blurb: 'Steel-frame car shades built to fit your compound, with tough shade-net covers. We measure, fabricate and install.',
    feats: ['Custom size', 'Steel frame', 'Installed for you'], modes: ['buy'] },
];

window.DECOR = [
  { id: 'setup', name: 'Delivery & setup', desc: 'We deliver, pitch and take down after your event.', icon: 'truck' },
  { id: 'draping', name: 'Draping & liners', desc: 'Soft ceiling drapes and wall liners that transform the inside.', icon: 'drape' },
  { id: 'lighting', name: 'Lighting', desc: 'Fairy lights, chandeliers and warm uplighting for evening events.', icon: 'bulb' },
  { id: 'chairs', name: 'Chairs & covers', desc: 'Chairs with covers and sashes in your colours.', icon: 'chair' },
  { id: 'tables', name: 'Tables & linen', desc: 'Round or long tables with cloths, runners and settings.', icon: 'table' },
  { id: 'stage', name: 'Stage & backdrop', desc: 'A raised stage and a backdrop for the couple, graduate or speaker.', icon: 'stage' },
  { id: 'carpet', name: 'Red carpet entrance', desc: 'A carpeted walkway and entrance arch to welcome guests.', icon: 'carpet' },
  { id: 'flowers', name: 'Flowers & centrepieces', desc: 'Fresh or artificial flowers for tables, stage and entrance.', icon: 'flower' },
];

window.ICONS = {
  truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  drape: '<path d="M3 4h18M5 4c0 6 3 9 5 16M19 4c0 6-3 9-5 16M10 4c0 4 1 6 2 8 1-2 2-4 2-8"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  chair: '<path d="M7 3h10v8H7zM6 11h12v3H6zM7 14v7M17 14v7"/>',
  table: '<ellipse cx="12" cy="8" rx="9" ry="3"/><path d="M12 11v10M8 21h8M3 8v2M21 8v2"/>',
  stage: '<path d="M2 17h20v4H2zM5 17V6h14v11M9 10h6"/>',
  carpet: '<path d="M8 21l2-18h4l2 18zM6 3h12"/>',
  flower: '<circle cx="12" cy="8" r="2.5"/><path d="M12 5.5a2.5 2.5 0 1 1 2.5-2.5M9.5 8a2.5 2.5 0 1 1-2.5-2.5M14.5 8A2.5 2.5 0 1 1 17 10.5M12 10.5V21M12 16c-2 0-4-1-5-3M12 18c2 0 4-1 5-3"/>',
};
window.icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${window.ICONS[k]}</svg>`;
window.img = (n, w = 800) => `${P(n)}-${w}.webp`;

window.GALLERY = [
  ...ph('bline-imported', [1, 2, 3, 4, 5]).map(n => [n, 'B-Line imported', 'bline']),
  ...ph('bline-local', [1, 2, 3, 4, 5, 6]).map(n => [n, 'B-Line local', 'bline']),
  ...ph('100-seater', [1, 3, 4, 6, 7, 8]).map(n => [n, '100 seater', 'pagoda']),
  ...ph('decor', [1, 2, 3, 4, 5, 6]).map(n => [n, 'Décor & setup', 'events']),
  ...ph('event-setup', [1, 2]).map(n => [n, 'Décor & setup', 'events']),
  ...ph('50-seater', [1, 2, 3, 4, 5]).map(n => [n, '50 seater', 'pagoda']),
  ...ph('dome-tent', [1, 2, 3]).map(n => [n, 'Dome tent', 'dome']),
  ...ph('gazebo', [1, 2, 3, 4, 5]).map(n => [n, 'Gazebo', 'gazebo']),
  ...ph('car-shade', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).map(n => [n, 'Car shade', 'carshade']),
];
