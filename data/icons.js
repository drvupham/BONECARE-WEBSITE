/**
 * Bộ icon SVG nét mảnh (không dùng emoji). Gọi trong EJS: <%- icon('phone') %>
 * Icon trang trí luôn có aria-hidden; nút chỉ có icon phải tự gắn aria-label.
 */
const ui = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  chevronDown: '<path d="M6 9l6 6 6-6"/>',
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M8.2 13.2L7 22l5-3 5 3-1.2-8.8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M1 21a8 8 0 0 1 16 0M17 4a4 4 0 0 1 0 8M23 21a8 8 0 0 0-5-7.4"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  message: '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
  facebook: '<path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5v4h3v7h4v-7h3l1-4h-4V7.5a.5.5 0 0 1 .5-.5H15z"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3a5 5 0 0 0 5 5"/>',
  quote: '<path d="M7 17c-2 0-3-1.5-3-3.5C4 10 6 7 9 6l.6 1.2C7.8 8.3 7 9.6 7 11h2v6zM17 17c-2 0-3-1.5-3-3.5 0-3.5 2-6.5 5-7.5l.6 1.2c-1.8 1.1-2.6 2.4-2.6 3.8h2v6z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M9 8.5a1.5 1.5 0 1 1 2 1.4v4.2a1.5 1.5 0 1 1-2 1.4M15 8.5a1.5 1.5 0 1 0-2 1.4v4.2a1.5 1.5 0 1 0 2 1.4"/>',
  syringe: '<path d="M18 2l4 4M20 4l-9.5 9.5M15 5l4 4M6.5 13.5l4 4M8 12l-5 5 1 3 3 1 5-5M2 22l2-2"/><path d="M11 9l2 2M9 11l2 2"/>',
  bone: '<path d="M17 10c.7-.7 1.7-.7 2.5-.3a2.5 2.5 0 1 0-3.2-3.2c.4-.8.4-1.8-.3-2.5a2.5 2.5 0 0 0-4.2 2.1L7.1 10.8a2.5 2.5 0 1 0-2.1 4.2c.7.7 1.7.7 2.5.3a2.5 2.5 0 1 0 3.2 3.2c-.4.8-.4 1.8.3 2.5a2.5 2.5 0 0 0 4.2-2.1z"/>',
  activity: '<path d="M22 12h-4l-3 8-6-16-3 8H2"/>',
  stethoscope: '<path d="M5 3v6a5 5 0 0 0 10 0V3M5 3h2M13 3h2M10 14v2a5 5 0 0 0 10 0v-3"/><circle cx="20" cy="11" r="2"/>',
};

// Icon chuyên khoa (viewBox 48, nét mảnh, phong cách như mẫu)
const specialty = {
  hip: '<path d="M10 10c4 3 9 4 14 4s10-1 14-4c1 5-1 11-6 14l-3 2"/><path d="M10 10c-1 5 1 11 6 14"/><circle cx="30" cy="27" r="3.5"/><path d="M32 30l3 14M28 30l1 14"/><path d="M19 26l-1 4"/>',
  knee: '<path d="M18 4v14c0 3 2 5 6 5s6-2 6-5V4"/><path d="M18 30c0-3 2-4 6-4s6 1 6 4v14M18 30v14"/><ellipse cx="33" cy="24" rx="3" ry="4"/>',
  spine: '<rect x="18" y="3" width="12" height="6" rx="2.5"/><rect x="17" y="12" width="14" height="6" rx="2.5"/><rect x="16" y="21" width="16" height="6" rx="2.5"/><rect x="17" y="30" width="14" height="6" rx="2.5"/><path d="M20 39l4 6 4-6"/><path d="M14 15h3M31 15h3M13 24h3M32 24h3"/>',
  crutch: '<path d="M14 6l10 34M34 6L24 40"/><path d="M10 7l8-2M30 5l8 2"/><path d="M17 20l5-1M31 20l-5-1"/><path d="M21 44h6"/>',
  shoulder: '<circle cx="30" cy="14" r="5"/><path d="M8 12c6-2 13-2 19 0"/><path d="M26 18c-1 6 0 12 2 18l3 8"/><path d="M35 16c3 3 4 8 3 13"/><path d="M18 13c-2 6-3 12-3 19"/>',
  foot: '<path d="M19 4c-2 8-4 14-4 22 0 9 3 16 9 18 4 1 8-1 9-5 1-5-3-8-4-13-1-4 0-8 0-12"/><circle cx="31" cy="9" r="2"/><circle cx="35" cy="12" r="1.6"/><circle cx="37" cy="16" r="1.3"/><circle cx="27" cy="7" r="2.2"/>',
  rehab: '<circle cx="18" cy="8" r="3.5"/><path d="M18 12v14l-6 16M18 26l6 16"/><path d="M18 16l-8 6M18 16l10 4"/><path d="M32 14v26M28 18h8M28 36h8"/>',
  sport: '<circle cx="30" cy="7" r="3.5"/><path d="M14 18l8-4 6 3-4 9 7 5-3 10"/><path d="M24 26l-6 7-8-1"/><path d="M28 17l6 6 6-2"/>',
};


// Icon "Dịch vụ thế mạnh" (viewBox 64, hai tông: nền đồng nhạt + nét navy + điểm nhấn đồng)
const B1 = '#EDE3D2'; // đồng nhạt
const B2 = '#B59D76'; // đồng
const service = {
  svcDiagnose:
    `<circle cx="26" cy="27" r="20" fill="${B1}" stroke="none"/>` +
    '<rect x="8" y="12" width="36" height="26" rx="3" fill="#fff"/>' +
    '<path d="M20 44h12M26 38v6"/>' +
    '<path d="M18 20c2-2 4 0 4 2l8 8c2 0 4 2 2 4M30 34c-2 2-4 0-4-2l-8-8c-2 0-4-2-2-4"/>' +
    `<circle cx="45" cy="41" r="9" fill="#fff"/><path d="M51.5 47.5L57 53" stroke-width="3"/>` +
    `<path d="M39.5 41h3l1.5-3 2 6 1.5-3h3" stroke="${B2}"/>`,
  svcInject:
    `<circle cx="28" cy="34" r="20" fill="${B1}" stroke="none"/>` +
    '<path d="M18 6v18c0 3 3 5 8 5s8-2 8-5V6"/>' +
    '<path d="M18 58V42c0-3 3-5 8-5s8 2 8 5v16"/>' +
    `<ellipse cx="26" cy="33" rx="11" ry="3" fill="${B2}" stroke="none" opacity=".55"/>` +
    '<g transform="rotate(-40 48 22)"><rect x="44" y="8" width="8" height="22" rx="1.5" fill="#fff"/>' +
    '<path d="M44 14h4M44 19h4M44 24h4M48 30v7M46 4h4M48 4v4"/></g>',
  svcSurgeryConsult:
    `<circle cx="30" cy="30" r="20" fill="${B1}" stroke="none"/>` +
    '<rect x="14" y="10" width="30" height="42" rx="3" fill="#fff"/>' +
    '<path d="M23 10V7h12v3" /><rect x="22" y="7" width="14" height="6" rx="2" fill="#fff"/>' +
    '<path d="M20 26h10M20 33h14M20 40h8"/>' +
    `<circle cx="44" cy="44" r="11" fill="${B2}" stroke="none"/>` +
    '<path d="M44 38v12M38 44h12" stroke="#fff" stroke-width="2.6"/>',
  svcRehab:
    `<circle cx="32" cy="34" r="20" fill="${B1}" stroke="none"/>` +
    '<circle cx="28" cy="10" r="4.5" fill="#fff"/>' +
    '<path d="M28 15v19M28 21l-10 6M28 21l11 4"/>' +
    '<path d="M28 34l-1 12v11M28 34l12 4-1 11"/>' +
    `<path d="M46 26a14 14 0 0 1 3 18" stroke="${B2}" stroke-width="2.4"/><path d="M45.5 41.5l3.5 3 2.5-4" stroke="${B2}" stroke-width="2.4"/>` +
    '<path d="M22 57h10"/>',
};

function icon(name, opts = {}) {
  const size = opts.size || 24;
  const cls = opts.class ? ` class="${opts.class}"` : '';
  if (service[name]) {
    const sz = opts.size || 64;
    return `<svg${cls} width="${sz}" height="${sz}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${service[name]}</svg>`;
  }
  if (specialty[name]) {
    return `<svg${cls} width="${opts.size || 48}" height="${opts.size || 48}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${specialty[name]}</svg>`;
  }
  const body = ui[name] || '';
  return `<svg${cls} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${opts.stroke || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

module.exports = { icon };
