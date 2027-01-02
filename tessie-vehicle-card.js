
const TESSIE_CARD_VERSION = '1.0.6';

const TESLA_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 254.584 253.502" aria-hidden="true"><g transform="translate(-45.84,-64.297)" fill="#ffffff"><path d="M 173.146,317.299 208.622,117.78 c 33.815,0 44.481,3.708 46.021,18.843 0,0 22.684,-8.458 34.125,-25.636 C 244.122,90.299 199.263,89.366 199.263,89.366 l -26.176,31.882 0.059,-0.004 -26.176,-31.883 c 0,0 -44.86,0.934 -89.5,21.622 11.431,17.178 34.124,25.636 34.124,25.636 1.549,-15.136 12.202,-18.844 45.79,-18.868 l 35.762,199.548"/><path d="m 173.132,80.157 c 36.09,-0.276 77.399,5.583 119.687,24.014 5.652,-10.173 7.105,-14.669 7.105,-14.669 C 253.697,71.213 210.406,64.954 173.127,64.797 135.85,64.954 92.561,71.214 46.34,89.502 c 0,0 2.062,5.538 7.1,14.669 42.28,-18.431 83.596,-24.29 119.687,-24.014 h 0.005"/></g></svg>';

const ICONS = {
  power: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  battery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/><path d="M5 10v4h9v-4z" fill="currentColor" stroke="none"/></svg>',
  range: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 12 16.5 7.5"/><path d="M7.5 16.5h9"/></svg>',
  locked: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  unlocked: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.6"/></svg>',
  temp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/></svg>',
  outsideTemp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
  sentry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z"/></svg>',
  climate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07"/></svg>',
  frunk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15h18l-2-5H8L3 15z"/><path d="M5 10 9 5"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
  trunk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15h18l-5-5H5L3 15z"/><path d="M19 10 15 5"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',
  chargePort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V7"/><path d="M9 3v4m4-4v4"/><path d="M15 11h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1"/></svg>',
  defrost: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h16l-2-8H6l-2 8z"/><path d="M9 13c0-1.5 1-2 1-3.5M12 13c0-1.5 1-2 1-3.5M15 13c0-1.5 1-2 1-3.5"/></svg>',
  odometer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M8 10v4m4-4v4m4-4v4"/></svg>',
  nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-8-8 18-2-8z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22 11 13 2 9 22 2z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
};

const DEFAULT_CONFIG = {
  vehicle_name: 'My Tesla',
  brand_tag: 'Tesla · Tessie',
  accent_color: '#e82127',
  density: 'compact',
  columns: 'auto',

  show_logo: true,
  show_cable_pill: true,
  show_location_pill: true,
  show_update_pill: true,
  show_brand_tag: true,
  show_footer: false,

  show_power: true,
  show_battery: true,
  show_range_in_battery: false,
  show_range: false,
  show_lock: true,
  show_inside_temp: true,
  show_outside_temp: false,
  show_sentry: true,
  show_climate: false,
  show_frunk: false,
  show_trunk: false,
  show_charge_port: false,
  show_defrost: false,
  show_odometer: false,
  show_navigation: true,

  confirm_unlock: false,
  confirm_frunk: true,
  confirm_trunk: false,

  cable_entity: '',
  charging_entity: '',
  charger_power_entity: '',
  battery_entity: '',
  range_entity: '',
  location_entity: '',
  lock_entity: '',
  inside_temp_entity: '',
  outside_temp_entity: '',
  sentry_entity: '',
  climate_entity: '',
  frunk_entity: '',
  trunk_entity: '',
  charge_port_entity: '',
  defrost_entity: '',
  odometer_entity: '',
  update_entity: '',
  destination_entity: '',

  nav_service: 'rest_command.tessie_share',
  nav_payload_key: 'value',
  nav_entity_id: '',
  nav_extra_data: '',
  nav_presets: [],
  nav_quick_one_tap: false,
};

const ENTITY_KEYS = [
  'cable_entity',
  'charging_entity',
  'charger_power_entity',
  'battery_entity',
  'range_entity',
  'location_entity',
  'lock_entity',
  'inside_temp_entity',
  'outside_temp_entity',
  'sentry_entity',
  'climate_entity',
  'frunk_entity',
  'trunk_entity',
  'charge_port_entity',
  'defrost_entity',
  'odometer_entity',
  'update_entity',
  'destination_entity',
];

function hexToRgb(hex) {
  const clean = String(hex || '#e82127').replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return { r: 232, g: 33, b: 39 };
  const n = parseInt(full, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeConfig(raw) {
  const cfg = Object.assign({}, DEFAULT_CONFIG, raw || {});
  if (!Array.isArray(cfg.nav_presets)) cfg.nav_presets = [];
  delete cfg.nav_max_quick_buttons;
  cfg.nav_quick_one_tap = cfg.nav_quick_one_tap === true;
  return cfg;
}

function autoDiscoverConfig(hass) {
  const cfg = Object.assign({}, DEFAULT_CONFIG);
  if (!hass || !hass.states) return cfg;
  const ids = Object.keys(hass.states);
  const registry = hass.entities || {};
  const fromTessie = (id) => registry[id] && registry[id].platform === 'tessie';
  const prefixOf = (id) => {
    const m = id.match(/^sensor\.(.+)_battery_level(?:_\d+)?$/);
    return m ? m[1] : '';
  };
  const isVehicle = (id) => {
    const prefix = prefixOf(id);
    if (!prefix) return false;
    return ids.some((other) => other.startsWith('sensor.' + prefix + '_battery_range'));
  };

  const batId = ids.find((id) => prefixOf(id) && fromTessie(id)) || ids.find(isVehicle);
  if (!batId) return cfg;
  const prefix = prefixOf(batId);

  const niceName = prefix
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
  cfg.vehicle_name = niceName || 'My Tesla';

  const find = (domain, pattern) =>
    ids.find((id) => id.startsWith(domain + '.' + prefix + '_') && pattern.test(id)) || '';

  cfg.cable_entity = find('binary_sensor', /charge_cable|plugged_in/);
  cfg.charging_entity = find('binary_sensor', /charging(_\d+)?$/);
  cfg.charger_power_entity = find('sensor', /charger_power/);
  cfg.battery_entity = batId;
  cfg.range_entity = find('sensor', /battery_range/);
  cfg.location_entity = find('device_tracker', /location/);
  cfg.lock_entity = find('lock', /lock(_\d+)?$/);
  cfg.inside_temp_entity = find('sensor', /inside_temperature/);
  cfg.outside_temp_entity = find('sensor', /outside_temperature/);
  cfg.sentry_entity = find('switch', /sentry_mode/);
  cfg.climate_entity = find('climate', /climate(_\d+)?$/);
  cfg.frunk_entity = find('cover', /frunk/);
  cfg.trunk_entity = find('cover', /trunk/);
  cfg.charge_port_entity = find('cover', /charge_port/);
  cfg.defrost_entity = find('switch', /defrost/);
  cfg.odometer_entity = find('sensor', /odometer/);
  cfg.update_entity = find('update', /update/);
  cfg.destination_entity = find('sensor', /destination/) || find('text', /navigation_destination/);

  return cfg;
}

const ADDRESS_STORE_KEY = 'tessie_card_addresses_v1';
const ADDRESS_MIGRATED_KEY = 'tessie_card_addresses_v1_migrated';
const QUICK_OVERRIDE_KEY = 'tessie_card_quick_overrides_v1';

const MAX_QUICK_BUTTONS = 10;

function addressIdentity(source, label, address) {
  return source + '|' + String(label || '').trim().toLowerCase() + '|' + String(address || '').trim().toLowerCase();
}

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (_) {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) {
    return false;
  }
}

function migrateLegacyFavorites() {
  try {
    if (window.localStorage.getItem(ADDRESS_MIGRATED_KEY) === '1') return;
    const existing = readJson(ADDRESS_STORE_KEY, null);
    const items = Array.isArray(existing) ? existing.slice() : [];
    const seen = new Set(items.map((p) => addressIdentity('local', p && p.label, p && p.address)));
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (!key || key.indexOf('tessie_card_favs_') !== 0) continue;
      const legacy = readJson(key, []);
      if (!Array.isArray(legacy)) continue;
      legacy.forEach((p) => {
        if (!p || !(p.address || p.label)) return;
        const label = p.label || p.address;
        const address = p.address || p.label;
        const id = addressIdentity('local', label, address);
        if (seen.has(id)) return;
        seen.add(id);
        items.push({
          id: 'loc_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8),
          label,
          address,
          quick: typeof p.quick === 'boolean' ? p.quick : true,
        });
      });
    }
    writeJson(ADDRESS_STORE_KEY, items);
    window.localStorage.setItem(ADDRESS_MIGRATED_KEY, '1');
  } catch (_) {}
}

function loadLocalAddresses() {
  migrateLegacyFavorites();
  const parsed = readJson(ADDRESS_STORE_KEY, []);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((p) => p && (p.address || p.label)).map((p, idx) => ({
    id: p.id || ('loc_' + idx),
    label: p.label || p.address || '',
    address: p.address || p.label || '',
    quick: typeof p.quick === 'boolean' ? p.quick : true,
  }));
}

function saveLocalAddresses(items) {
  return writeJson(ADDRESS_STORE_KEY, items.map((p) => ({
    id: p.id,
    label: p.label || '',
    address: p.address || '',
    quick: !!p.quick,
  })));
}

function loadQuickOverrides() {
  const parsed = readJson(QUICK_OVERRIDE_KEY, {});
  return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
}

function saveQuickOverrides(map) {
  return writeJson(QUICK_OVERRIDE_KEY, map || {});
}

function clearQuickOverride(key) {
  const map = loadQuickOverrides();
  if (Object.prototype.hasOwnProperty.call(map, key)) {
    delete map[key];
    saveQuickOverrides(map);
  }
}

function collectSavedAddresses(cfg) {
  const overrides = loadQuickOverrides();
  const items = [];
  (cfg.nav_presets || []).forEach((p, idx) => {
    if (!p || !(p.address || p.label)) return;
    const label = String(p.label || p.address || '');
    const address = String(p.address || p.label || '');
    const key = addressIdentity('cfg', label, address);
    let wantQuick;
    if (Object.prototype.hasOwnProperty.call(overrides, key)) wantQuick = !!overrides[key];
    else if (typeof p.quick === 'boolean') wantQuick = p.quick;
    else wantQuick = true;
    items.push({ key, source: 'config', idx, label, address, wantQuick, local: false });
  });
  loadLocalAddresses().forEach((p, idx) => {
    const label = String(p.label || p.address || '');
    const address = String(p.address || p.label || '');
    items.push({
      key: addressIdentity('local', p.id || (label + '|' + address), ''),
      localId: p.id,
      source: 'local',
      idx,
      label,
      address,
      wantQuick: typeof p.quick === 'boolean' ? p.quick : true,
      local: true,
    });
  });
  const cap = MAX_QUICK_BUTTONS;
  let used = 0;
  items.forEach((it) => {
    it.quick = false;
    if (it.wantQuick && used < cap) {
      it.quick = true;
      used += 1;
    }
  });
  return { items, used, cap, saved: items.length };
}

function setAddressQuick(cfg, item, want) {
  const book = collectSavedAddresses(cfg);
  if (want && !item.quick && book.used >= book.cap) {
    return { ok: false, message: 'Quick Buttons are full (' + book.used + ' / ' + book.cap + '). Unpin one first.' };
  }
  if (item.local) {
    const locals = loadLocalAddresses();
    const next = locals.map((p) => (p.id === item.localId ? Object.assign({}, p, { quick: !!want }) : p));
    if (!saveLocalAddresses(next)) return { ok: false, message: 'Could not save that Quick Button change in this browser.' };
  } else {
    const map = loadQuickOverrides();
    map[item.key] = !!want;
    if (!saveQuickOverrides(map)) return { ok: false, message: 'Could not save that Quick Button change in this browser.' };
  }
  return { ok: true };
}

const DEMO_CONFIG = {
  vehicle_name: 'Model 3',
  brand_tag: 'Demo',
  cable_entity: 'binary_sensor.tessie_demo_charge_cable',
  charging_entity: 'binary_sensor.tessie_demo_charging',
  battery_entity: 'sensor.tessie_demo_battery',
  location_entity: 'device_tracker.tessie_demo_location',
  lock_entity: 'lock.tessie_demo_lock',
  inside_temp_entity: 'sensor.tessie_demo_inside_temperature',
  sentry_entity: 'switch.tessie_demo_sentry_mode',
};

const DEMO_HASS = {
  states: {
    'binary_sensor.tessie_demo_charge_cable': { state: 'off', attributes: {} },
    'binary_sensor.tessie_demo_charging': { state: 'off', attributes: {} },
    'sensor.tessie_demo_battery': { state: '82', attributes: {} },
    'device_tracker.tessie_demo_location': { state: 'home', attributes: {} },
    'lock.tessie_demo_lock': { state: 'locked', attributes: {} },
    'sensor.tessie_demo_inside_temperature': { state: '68', attributes: { unit_of_measurement: '°F' } },
    'switch.tessie_demo_sentry_mode': { state: 'on', attributes: {} },
  },
};

function inCardPicker(node) {
  while (node) {
    if (node.localName === 'hui-card-picker') return true;
    node = node.parentNode || node.host;
  }
  return false;
}

class TessieVehicleCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._hass = null;
    this._config = normalizeConfig({});
    this._lastSig = '';
    this._rendered = false;
    this._modalHost = null;
    this._escHandler = null;
  }

  static getConfigElement() {
    return document.createElement('tessie-vehicle-card-editor');
  }

  static getStubConfig(hass) {
    return autoDiscoverConfig(hass);
  }

  setConfig(config) {
    if (!config) throw new Error('Invalid configuration');
    this._demo = this._pickerPreview || !ENTITY_KEYS.some((k) => config[k]);
    this._config = normalizeConfig(this._demo ? DEMO_CONFIG : config);
    this._lastSig = '';
    this._renderShell();
    if (this._hass) this._update();
  }

  getCardSize() {
    return this._config.show_footer ? 3 : 2;
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto', min_columns: 6 };
  }

  connectedCallback() {
    if (!this._pickerPreview && inCardPicker(this)) {
      this._pickerPreview = true;
      this._demo = true;
      this._config = normalizeConfig(DEMO_CONFIG);
      this._hass = DEMO_HASS;
      this._lastSig = '';
      this._renderShell();
      this._update();
    }
    this._watchTileLayout();
  }

  disconnectedCallback() {
    if (this._tileObserver) this._tileObserver.disconnect();
    this._closeNavModal();
  }

  _watchTileLayout() {
    if (this._tileObserver) this._tileObserver.disconnect();
    const grid = this.shadowRoot.querySelector('.stats');
    if (!grid) return;
    if (typeof ResizeObserver !== 'undefined') {
      if (!this._tileObserver) this._tileObserver = new ResizeObserver(() => this._layoutTiles());
      this._tileObserver.observe(grid);
    }
    this._layoutTiles();
  }

  _layoutTiles() {
    const grid = this.shadowRoot.querySelector('.stats');
    if (!grid) return;
    const width = grid.getBoundingClientRect().width;
    if (!width) return;
    const tiles = Array.from(grid.querySelectorAll('.st'));
    if (!tiles.length) return;

    const c = this._config;
    const fixed = c.columns && c.columns !== 'auto' && Number(c.columns) >= 1 ? Number(c.columns) : 0;
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;

    const needs = tiles.map((tile) => {
      tile.classList.remove('wrap');
      const cs = getComputedStyle(tile);
      const icon = tile.querySelector('.ic');
      let textWidth = 0;
      tile.querySelectorAll('.k, .v').forEach((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        textWidth = Math.max(textWidth, range.getBoundingClientRect().width);
      });
      return Math.ceil(
        parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) +
        parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth) +
        (parseFloat(cs.columnGap) || 0) +
        (icon ? parseFloat(getComputedStyle(icon).width) || 0 : 0) +
        textWidth + 2
      );
    });

    const compact = c.density !== 'comfortable';
    const minimum = compact
      ? Math.max(...needs)
      : Math.max(tiles.length > 6 ? 155 : 132, ...needs);
    let cols;
    if (fixed) {
      const fitting = Math.max(1, Math.floor((width + gap + 0.5) / (Math.max(...needs) + gap)));
      cols = fixed;
      if (Math.min(fixed, tiles.length) > fitting) {
        cols = Math.ceil(tiles.length / Math.ceil(tiles.length / fitting));
      }
    } else if (compact) {
      const totalNeed = needs.reduce((a, b) => a + b, 0) + gap * Math.max(0, tiles.length - 1);
      if (totalNeed <= width + 0.5) {
        cols = tiles.length;
      } else {
        cols = Math.max(1, Math.min(tiles.length, Math.floor((width + gap + 0.5) / (Math.max(...needs) + gap))));
        const rows = Math.ceil(tiles.length / cols);
        cols = Math.ceil(tiles.length / rows);
      }
    } else {
      cols = Math.max(1, Math.min(tiles.length, Math.floor((width + gap + 0.5) / (minimum + gap))));
      const rows = Math.ceil(tiles.length / cols);
      cols = Math.ceil(tiles.length / rows);
    }
    let template = 'repeat(' + cols + ', minmax(0, 1fr))';
    if (compact && !fixed && cols === tiles.length && cols > 1) {
      const stripCols = [1.08, 0.88, 1.00, 0.84, 0.92, 1.26];
      const useStrip = cols === 6 && tiles.length === 6;
      const fr = useStrip ? stripCols : needs;
      const sum = fr.reduce((a, b) => a + b, 0);
      const inner = width - gap * (cols - 1);
      const stripFits = useStrip && stripCols.every((part, i) => needs[i] - 2 <= (inner * part) / sum + 0.5);
      if (stripFits) template = '1.08fr 0.88fr 1.00fr 0.84fr 0.92fr 1.26fr';
      else template = needs.map((n) => Math.max(1, n) + 'fr').join(' ');
    }
    if (grid.style.gridTemplateColumns !== template) grid.style.gridTemplateColumns = template;

    tiles.forEach((tile, i) => {
      const tileWidth = tile.getBoundingClientRect().width;
      if (needs[i] - 2 > tileWidth + 0.5) tile.classList.add('wrap');
    });
  }

  set hass(hass) {
    this._hass = this._demo ? DEMO_HASS : hass;
    if (!this._rendered) this._renderShell();
    const sig = this._computeSig(this._hass);
    if (sig === this._lastSig) return;
    this._lastSig = sig;
    this._update();
  }

  _computeSig(hass) {
    if (!hass || !hass.states) return 'nohass';
    let s = '';
    for (let i = 0; i < ENTITY_KEYS.length; i++) {
      const id = this._config[ENTITY_KEYS[i]];
      if (!id) continue;
      const st = hass.states[id];
      s += '|' + id + ':' + (st ? st.state + '@' + (st.attributes?.temperature ?? '') : '');
    }
    return s;
  }

  _st(id) {
    if (!id || !this._hass || !this._hass.states) return null;
    return this._hass.states[id] || null;
  }

  _val(id) {
    const st = this._st(id);
    if (!st || st.state === 'unavailable' || st.state === 'unknown') return null;
    return st.state;
  }

  _unit(id, fallback = '') {
    const st = this._st(id);
    return (st && st.attributes && st.attributes.unit_of_measurement) || fallback;
  }

  _moreInfo(entityId) {
    if (!entityId || this._demo) return;
    this.dispatchEvent(new CustomEvent('hass-more-info', {
      bubbles: true,
      composed: true,
      detail: { entityId },
    }));
  }

  _call(domain, service, data) {
    if (!this._hass) return Promise.reject(new Error('Home Assistant not connected'));
    return this._hass.callService(domain, service, data);
  }

  _getVisibleTiles() {
    const c = this._config;
    const tiles = [];
    if (c.show_power && (c.charging_entity || c.cable_entity || c.charger_power_entity)) {
      tiles.push({ id: 'power', key: 'Power', icon: ICONS.power });
    }
    if (c.show_battery && c.battery_entity) {
      tiles.push({ id: 'battery', key: 'Battery', icon: ICONS.battery, hasBar: true });
    }
    if (c.show_range && c.range_entity) {
      tiles.push({ id: 'range', key: 'Range', icon: ICONS.range });
    }
    if (c.show_lock && c.lock_entity) {
      tiles.push({ id: 'lock', key: 'Car Lock', icon: ICONS.locked });
    }
    if (c.show_inside_temp && c.inside_temp_entity) {
      tiles.push({ id: 'inside_temp', key: 'Inside', icon: ICONS.temp });
    }
    if (c.show_outside_temp && c.outside_temp_entity) {
      tiles.push({ id: 'outside_temp', key: 'Outside', icon: ICONS.outsideTemp });
    }
    if (c.show_sentry && c.sentry_entity) {
      tiles.push({ id: 'sentry', key: 'Sentry', icon: ICONS.sentry });
    }
    if (c.show_climate && c.climate_entity) {
      tiles.push({ id: 'climate', key: 'Climate', icon: ICONS.climate });
    }
    if (c.show_frunk && c.frunk_entity) {
      tiles.push({ id: 'frunk', key: 'Frunk', icon: ICONS.frunk });
    }
    if (c.show_trunk && c.trunk_entity) {
      tiles.push({ id: 'trunk', key: 'Trunk', icon: ICONS.trunk });
    }
    if (c.show_charge_port && c.charge_port_entity) {
      tiles.push({ id: 'charge_port', key: 'Charge Port', icon: ICONS.chargePort });
    }
    if (c.show_defrost && c.defrost_entity) {
      tiles.push({ id: 'defrost', key: 'Defrost', icon: ICONS.defrost });
    }
    if (c.show_odometer && c.odometer_entity) {
      tiles.push({ id: 'odometer', key: 'Odometer', icon: ICONS.odometer });
    }
    if (c.show_navigation) {
      tiles.push({ id: 'nav', key: 'Send to car', val: 'Navigation', icon: ICONS.nav, isNav: true });
    }
    return tiles;
  }

  _renderShell() {
    this._rendered = true;
    const c = this._config;
    const rgb = hexToRgb(c.accent_color);
    const accent = 'rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')';
    const isComfort = c.density === 'comfortable';
    const tiles = this._getVisibleTiles();

    let gridColsCss = isComfort
      ? 'repeat(auto-fit, minmax(min(100%, ' + (tiles.length > 6 ? '155px' : '132px') + '), 1fr))'
      : 'repeat(' + Math.max(1, tiles.length) + ', minmax(0, 1fr))';
    if (c.columns && c.columns !== 'auto' && Number(c.columns) >= 1) {
      gridColsCss = 'repeat(' + Number(c.columns) + ', minmax(0, 1fr))';
    }

    const showCable = c.show_cable_pill && !!c.cable_entity;
    const showLoc = c.show_location_pill && !!c.location_entity;
    const showUpd = c.show_update_pill && !!c.update_entity;
    const showTag = c.show_brand_tag && !!(c.brand_tag || '').trim();

    const tilesHtml = tiles.map((t) => (
      '<div class="st' + (t.isNav ? ' nav' : '') + '" id="st-' + t.id + '" data-tile="' + t.id + '" role="button" tabindex="0" title="' + escapeHtml(t.isNav ? 'Send Navigation to ' + c.vehicle_name : t.key) + '">' +
        '<span class="ic" id="ic-' + t.id + '">' + t.icon + '</span>' +
        '<span class="tx">' +
          '<span class="k">' + escapeHtml(t.key) + '</span>' +
          '<span class="v" id="v-' + t.id + '">' + escapeHtml(t.val || '—') + '</span>' +
          (t.hasBar ? '<span class="batt" id="bat-bar"><i id="bat-fill" style="width:0%"></i></span>' : '') +
        '</span>' +
      '</div>'
    )).join('');

    this.shadowRoot.innerHTML = [
      '<style>',
      '*, *::before, *::after { box-sizing: border-box; }',
      'svg { display: block; pointer-events: none; }',
      ':host {',
      '  display: block;',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;',
      '  color: #f1f5f9;',
      '  --tv-accent: ' + accent + ';',
      '  --tv-accent-rgb: ' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ';',
      '}',
      '.panel {',
      '  background: linear-gradient(160deg, #0f192d, #0a1222);',
      '  border: 1px solid rgba(148, 163, 184, 0.16);',
      '  border-radius: 16px;',
      '  box-shadow: 0 8px 26px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.04);',
      '  padding: ' + (isComfort ? '13px 15px' : '9px 12px') + ';',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: ' + (isComfort ? '12px' : '9px') + ';',
      '}',
      '.top {',
      '  display: grid;',
      '  grid-template-columns: ' + (c.show_logo ? 'auto minmax(0, 1fr)' : 'minmax(0, 1fr)') + ';',
      '  align-items: center;',
      '  gap: ' + (isComfort ? '13px' : '11px') + ';',
      '}',
      '.logo {',
      '  width: ' + (isComfort ? '62px' : '58px') + ';',
      '  height: ' + (isComfort ? '62px' : '58px') + ';',
      '  border-radius: 16px;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  background: linear-gradient(160deg, rgba(var(--tv-accent-rgb), 1), rgba(var(--tv-accent-rgb), 0.78));',
      '  border: 1px solid rgba(255, 255, 255, 0.28);',
      '  box-shadow: 0 0 18px rgba(var(--tv-accent-rgb), 0.28);',
      '  cursor: pointer;',
      '  transition: transform 0.15s ease, filter 0.15s ease;',
      '  flex-shrink: 0;',
      '}',
      '.logo:hover { filter: brightness(1.08); transform: translateY(-1px); }',
      '.logo svg { width: 38px; height: 38px; }',
      '.main { display: flex; flex-direction: column; gap: ' + (isComfort ? '10px' : '8px') + '; min-width: 0; }',
      '.row1 { display: flex; align-items: center; gap: ' + (isComfort ? '8px' : '9px') + '; flex-wrap: wrap; }',
      '.name { font-size: ' + (isComfort ? '24px' : '22px') + '; font-weight: 800; letter-spacing: 0.02em; color: #f8fafc; line-height: ' + (isComfort ? '1.05' : '1') + '; }',
      '.pill {',
      '  display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px; border-radius: 999px;',
      '  font-size: ' + (isComfort ? '12.5px' : '13px') + '; font-weight: 700; letter-spacing: 0.03em;',
      '  background: rgba(30, 41, 59, 0.72); border: 1px solid rgba(148, 163, 184, 0.2); color: #e2e8f0;',
      '  white-space: nowrap; font-variant-numeric: tabular-nums; cursor: pointer;',
      '  transition: border-color 0.15s ease, background 0.15s ease;',
      '}',
      '.pill:hover { border-color: rgba(148, 163, 184, 0.42); color: #ffffff; }',
      '.pill .dot { width: 8px; height: 8px; border-radius: 50%; background: #64748b; flex: 0 0 auto; }',
      '.pill.ok { background: rgba(16, 185, 129, 0.16); border-color: rgba(16, 185, 129, 0.5); color: #d1fae5; }',
      '.pill.ok .dot { background: #10b981; box-shadow: 0 0 8px rgba(16, 185, 129, 0.85); }',
      '.pill.cyan { background: rgba(56, 189, 248, 0.15); border-color: rgba(56, 189, 248, 0.5); color: #e0f2fe; }',
      '.pill.cyan .dot { background: #38bdf8; box-shadow: 0 0 8px rgba(56, 189, 248, 0.85); }',
      '.pill.amber { background: rgba(245, 158, 11, 0.18); border-color: rgba(245, 158, 11, 0.55); color: #fef3c7; }',
      '.pill.amber .dot { background: #f59e0b; box-shadow: 0 0 8px rgba(245, 158, 11, 0.9); }',
      '.pill.violet { background: rgba(167, 139, 250, 0.2); border-color: rgba(167, 139, 250, 0.6); color: #ede9fe; }',
      '.pill.violet .dot { background: #a78bfa; box-shadow: 0 0 8px rgba(167, 139, 250, 0.9); }',
      '#p-upd { animation: updPulse 2.2s ease-in-out infinite; }',
      '@keyframes updPulse { 0%, 100% { opacity: 1; box-shadow: 0 0 16px rgba(167, 139, 250, 0.55); } 50% { opacity: 0.48; box-shadow: 0 0 4px rgba(167, 139, 250, 0.18); } }',
      '.pill.tag { margin-left: auto; cursor: default; color: #cbd5e1; }',
      '.pill[hidden] { display: none; }',
      '.stats { display: grid; grid-template-columns: ' + gridColsCss + '; gap: ' + (isComfort ? '8px' : '6px') + '; }',
      '.st {',
      '  display: flex; align-items: center; gap: ' + (isComfort ? '8px' : '6px') + '; padding: ' + (isComfort ? '8px 10px' : '6px 7px') + ';',
      '  border-radius: 12px; background: rgba(15, 23, 42, 0.7); border: 1px solid rgba(148, 163, 184, 0.16);',
      '  min-width: 0; cursor: pointer; user-select: none;',
      '  transition: border-color 0.15s ease, background 0.15s ease, transform 0.12s ease;',
      '}',
      '.st:hover { border-color: rgba(148, 163, 184, 0.38); background: rgba(30, 41, 59, 0.78); }',
      '.st:active { transform: scale(0.985); }',
      '.st:focus-visible { outline: 2px solid #38bdf8; outline-offset: 1px; }',
      '.st .ic {',
      '  width: ' + (isComfort ? '30px' : '26px') + '; height: ' + (isComfort ? '30px' : '26px') + '; border-radius: 8px;',
      '  display: flex; align-items: center; justify-content: center;',
      '  background: rgba(30, 41, 59, 0.9); color: #cbd5e1; flex: 0 0 auto;',
      '}',
      '.st .ic svg { width: 16px; height: 16px; }',
      '.st .tx { display: flex; flex-direction: column; line-height: 1.25; min-width: 0; flex: 1; }',
      '.st .k { font-size: 10.5px; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; color: #94a3b8; white-space: nowrap; overflow: visible; text-overflow: clip; line-height: 1.2; }',
      '.st .v { font-size: ' + (isComfort ? '15.5px' : '15px') + '; font-weight: 800; color: #f8fafc; white-space: nowrap; overflow: visible; text-overflow: clip; line-height: 1.25; padding-bottom: 1px; font-variant-numeric: tabular-nums; }',
      '.st.wrap .k, .st.wrap .v { white-space: normal; overflow-wrap: anywhere; }',
      '.st.g .ic { color: #34d399; background: rgba(16, 185, 129, 0.16); }',
      '.st.g .v { color: #a7f3d0; }',
      '.st.c .ic { color: #38bdf8; background: rgba(56, 189, 248, 0.16); }',
      '.st.c .v { color: #bae6fd; }',
      '.st.w .ic { color: #fbbf24; background: rgba(245, 158, 11, 0.18); }',
      '.st.w .v { color: #fde68a; }',
      '.st.r .ic { color: #fb7185; background: rgba(244, 63, 94, 0.2); }',
      '.st.r .v { color: #fecdd3; }',
      '.st.nav {',
      '  justify-content: center; padding: ' + (isComfort ? '8px 10px' : '6px 8px') + '; gap: 7px;',
      '  background: linear-gradient(135deg, rgba(var(--tv-accent-rgb), 0.24), rgba(var(--tv-accent-rgb), 0.09));',
      '  border-color: rgba(var(--tv-accent-rgb), 0.56);',
      '}',
      '.st.nav:hover { background: linear-gradient(135deg, rgba(var(--tv-accent-rgb), 0.34), rgba(var(--tv-accent-rgb), 0.15)); border-color: rgba(var(--tv-accent-rgb), 0.85); }',
      '.st.nav .ic { color: #fca5a5; background: rgba(var(--tv-accent-rgb), 0.22); }',
      '.st.nav .v { color: #fecaca; }',
      '.st.nav .tx { flex: 0 1 auto; }',
      '.batt { height: 5px; border-radius: 4px; background: rgba(148, 163, 184, 0.18); margin-top: 3px; overflow: hidden; width: 100%; }',
      '.batt i { display: block; height: 100%; background: linear-gradient(90deg, #10b981, #34d399); border-radius: 4px; transition: width 0.3s ease; }',
      '.batt.low i { background: linear-gradient(90deg, #f59e0b, #fbbf24); }',
      '.batt.crit i { background: linear-gradient(90deg, #e11d48, #fb7185); }',
      '.footer {',
      '  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;',
      '  padding-top: 8px; border-top: 1px solid rgba(148, 163, 184, 0.14);',
      '  font-size: 12px; color: #94a3b8; font-variant-numeric: tabular-nums;',
      '}',
      '.footer-item { display: inline-flex; align-items: center; gap: 5px; }',
      '.footer-item strong { color: #e2e8f0; font-weight: 700; }',
      '.empty-hint { font-size: 12.5px; color: #94a3b8; padding: 8px 10px; border-radius: 10px; background: rgba(15, 23, 42, 0.55); border: 1px dashed rgba(148, 163, 184, 0.25); }',
      ...(isComfort ? [
        '@media (max-width: 520px) {',
        '  .top { grid-template-columns: minmax(0, 1fr); }',
        '  .logo { width: 46px; height: 46px; border-radius: 12px; }',
        '  .logo svg { width: 28px; height: 28px; }',
        '  .pill.tag { margin-left: 0; }',
        '}',
      ] : []),
      '</style>',
      '<div class="panel">',
      '  <div class="top">',
      c.show_logo ? '    <div class="logo" id="logo" title="' + escapeHtml(c.vehicle_name) + '">' + TESLA_SVG + '</div>' : '',
      '    <div class="main">',
      '      <div class="row1">',
      '        <span class="name">' + escapeHtml(c.vehicle_name || 'My Tesla') + '</span>',
      showCable ? '        <span class="pill" id="p-cable"><span class="dot"></span><span id="p-cable-txt">—</span></span>' : '',
      showLoc ? '        <span class="pill" id="p-loc"><span class="dot"></span><span id="p-loc-txt">—</span></span>' : '',
      showUpd ? '        <span class="pill violet" id="p-upd" hidden><span class="dot"></span><span>UPDATE READY</span></span>' : '',
      showTag ? '        <span class="pill tag">' + escapeHtml(c.brand_tag) + '</span>' : '',
      '      </div>',
      tiles.length
        ? '      <div class="stats">' + tilesHtml + '</div>'
        : '      <div class="empty-hint">No tiles configured yet — open the visual editor to pick your vehicle entities and features.</div>',
      '    </div>',
      '  </div>',
      c.show_footer ? '  <div class="footer" id="footer"></div>' : '',
      '</div>',
    ].join('\n');

    this._bindEvents();
    this._watchTileLayout();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (this.isConnected) this._layoutTiles(); });
    }
  }

  _bindEvents() {
    const $ = (id) => this.shadowRoot.getElementById(id);
    const c = this._config;

    const logo = $('logo');
    if (logo) logo.addEventListener('click', () => this._moreInfo(c.cable_entity || c.battery_entity || c.location_entity));

    const pCable = $('p-cable');
    if (pCable) pCable.addEventListener('click', () => this._moreInfo(c.cable_entity));

    const pLoc = $('p-loc');
    if (pLoc) pLoc.addEventListener('click', () => this._moreInfo(c.location_entity));

    const pUpd = $('p-upd');
    if (pUpd) pUpd.addEventListener('click', () => this._moreInfo(c.update_entity));

    const bindTile = (tileId, handler) => {
      const el = $('st-' + tileId);
      if (!el) return;
      el.addEventListener('click', handler);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    };

    bindTile('power', () => this._moreInfo(c.charging_entity || c.charger_power_entity || c.cable_entity));
    bindTile('battery', () => this._moreInfo(c.battery_entity));
    bindTile('range', () => this._moreInfo(c.range_entity));
    bindTile('inside_temp', () => this._moreInfo(c.inside_temp_entity));
    bindTile('outside_temp', () => this._moreInfo(c.outside_temp_entity));
    bindTile('odometer', () => this._moreInfo(c.odometer_entity));

    bindTile('lock', () => {
      const val = this._val(c.lock_entity);
      if (val === 'locked') {
        if (c.confirm_unlock && !window.confirm('Unlock ' + c.vehicle_name + '?')) return;
        this._call('lock', 'unlock', { entity_id: c.lock_entity });
      } else if (val === 'unlocked') {
        this._call('lock', 'lock', { entity_id: c.lock_entity });
      } else {
        this._moreInfo(c.lock_entity);
      }
    });

    bindTile('sentry', () => {
      if (c.sentry_entity) this._call('switch', 'toggle', { entity_id: c.sentry_entity });
    });

    bindTile('climate', () => {
      const val = this._val(c.climate_entity);
      if (!c.climate_entity) return;
      if (val && val !== 'off') {
        this._call('climate', 'turn_off', { entity_id: c.climate_entity });
      } else {
        this._call('climate', 'turn_on', { entity_id: c.climate_entity });
      }
    });

    bindTile('frunk', () => {
      if (!c.frunk_entity) return;
      if (c.confirm_frunk && !window.confirm('Open ' + c.vehicle_name + ' frunk?')) return;
      this._call('cover', 'open_cover', { entity_id: c.frunk_entity });
    });

    bindTile('trunk', () => {
      if (!c.trunk_entity) return;
      const val = this._val(c.trunk_entity);
      if (val === 'open') {
        this._call('cover', 'close_cover', { entity_id: c.trunk_entity });
      } else {
        if (c.confirm_trunk && !window.confirm('Open ' + c.vehicle_name + ' trunk?')) return;
        this._call('cover', 'open_cover', { entity_id: c.trunk_entity });
      }
    });

    bindTile('charge_port', () => {
      if (!c.charge_port_entity) return;
      const val = this._val(c.charge_port_entity);
      this._call('cover', val === 'open' ? 'close_cover' : 'open_cover', { entity_id: c.charge_port_entity });
    });

    bindTile('defrost', () => {
      if (c.defrost_entity) this._call('switch', 'toggle', { entity_id: c.defrost_entity });
    });

    bindTile('nav', () => this._openNavModal());
  }

  _update() {
    if (!this._hass) return;
    const $ = (id) => this.shadowRoot.getElementById(id);
    const c = this._config;

    const cable = this._val(c.cable_entity);
    const pCable = $('p-cable');
    if (pCable) {
      if (cable === 'on') {
        pCable.className = 'pill ok';
        $('p-cable-txt').textContent = 'PLUGGED-IN';
      } else if (cable === 'off') {
        pCable.className = 'pill';
        $('p-cable-txt').textContent = 'UNPLUGGED';
      } else {
        pCable.className = 'pill';
        $('p-cable-txt').textContent = '—';
      }
    }

    const loc = this._val(c.location_entity);
    const pLoc = $('p-loc');
    if (pLoc) {
      if (loc) {
        const isHome = loc.toLowerCase() === 'home';
        pLoc.className = 'pill ' + (isHome ? 'cyan' : 'amber');
        $('p-loc-txt').textContent = isHome ? 'AT HOME' : loc.replace(/_/g, ' ').toUpperCase();
      } else {
        pLoc.className = 'pill';
        $('p-loc-txt').textContent = '—';
      }
    }

    const pUpd = $('p-upd');
    if (pUpd) pUpd.hidden = this._val(c.update_entity) !== 'on';

    const stPower = $('st-power');
    if (stPower) {
      const chg = this._val(c.charging_entity);
      const pwrRaw = this._val(c.charger_power_entity);
      const pwrNum = pwrRaw !== null && Number.isFinite(Number(pwrRaw)) ? Number(pwrRaw) : null;
      if (chg === 'on' || (chg === null && pwrNum !== null && pwrNum > 0)) {
        stPower.className = 'st c';
        $('v-power').textContent = pwrNum && pwrNum > 0 ? pwrNum.toFixed(1).replace(/\.0$/, '') + ' kW' : 'Charging';
      } else if (chg === 'off' || cable !== null) {
        stPower.className = cable === 'on' ? 'st g' : 'st';
        $('v-power').textContent = cable === 'on' ? 'Standby' : 'Idle';
      } else {
        stPower.className = 'st';
        $('v-power').textContent = '—';
      }
    }

    const stBat = $('st-battery');
    if (stBat) {
      const batRaw = this._val(c.battery_entity);
      const batNum = batRaw !== null && Number.isFinite(Number(batRaw))
        ? Math.max(0, Math.min(100, Math.round(Number(batRaw))))
        : null;
      const batBar = $('bat-bar');
      const batFill = $('bat-fill');
      let rangeSuffix = '';
      if (c.show_range_in_battery && c.range_entity) {
        const rng = this._val(c.range_entity);
        if (rng !== null && Number.isFinite(Number(rng))) {
          rangeSuffix = ' · ' + Math.round(Number(rng)) + ' ' + this._unit(c.range_entity, 'mi');
        }
      }
      if (batNum !== null) {
        stBat.className = 'st ' + (batNum <= 15 ? 'r' : batNum <= 30 ? 'w' : 'g');
        if (batBar) batBar.className = 'batt ' + (batNum <= 15 ? 'crit' : batNum <= 30 ? 'low' : '');
        $('v-battery').textContent = batNum + '%' + rangeSuffix;
        if (batFill) batFill.style.width = batNum + '%';
      } else {
        stBat.className = 'st';
        if (batBar) batBar.className = 'batt';
        $('v-battery').textContent = '—';
        if (batFill) batFill.style.width = '0%';
      }
    }

    const stRange = $('st-range');
    if (stRange) {
      const rng = this._val(c.range_entity);
      const rngNum = rng !== null && Number.isFinite(Number(rng)) ? Math.round(Number(rng)) : null;
      if (rngNum !== null) {
        stRange.className = 'st ' + (rngNum <= 45 ? 'r' : rngNum <= 90 ? 'w' : 'c');
        $('v-range').textContent = rngNum + ' ' + this._unit(c.range_entity, 'mi');
      } else {
        stRange.className = 'st';
        $('v-range').textContent = '—';
      }
    }

    const stLock = $('st-lock');
    if (stLock) {
      const lck = this._val(c.lock_entity);
      if (lck === 'locked') {
        stLock.className = 'st g';
        $('v-lock').textContent = 'Locked';
        $('ic-lock').innerHTML = ICONS.locked;
      } else if (lck === 'unlocked') {
        stLock.className = 'st r';
        $('v-lock').textContent = 'Unlocked';
        $('ic-lock').innerHTML = ICONS.unlocked;
      } else {
        stLock.className = 'st';
        $('v-lock').textContent = lck || '—';
      }
    }

    const stTemp = $('st-inside_temp');
    if (stTemp) {
      const tRaw = this._val(c.inside_temp_entity);
      const tNum = tRaw !== null && Number.isFinite(Number(tRaw)) ? Math.round(Number(tRaw)) : null;
      const unit = this._unit(c.inside_temp_entity, '°F');
      $('v-inside_temp').textContent = tNum !== null ? tNum + unit : '—';
    }

    const stOut = $('st-outside_temp');
    if (stOut) {
      const tRaw = this._val(c.outside_temp_entity);
      const tNum = tRaw !== null && Number.isFinite(Number(tRaw)) ? Math.round(Number(tRaw)) : null;
      const unit = this._unit(c.outside_temp_entity, '°F');
      $('v-outside_temp').textContent = tNum !== null ? tNum + unit : '—';
    }

    const stSen = $('st-sentry');
    if (stSen) {
      const sen = this._val(c.sentry_entity);
      if (sen === 'on') {
        stSen.className = 'st c';
        $('v-sentry').textContent = 'On';
      } else if (sen === 'off') {
        stSen.className = 'st';
        $('v-sentry').textContent = 'Off';
      } else {
        stSen.className = 'st';
        $('v-sentry').textContent = '—';
      }
    }

    const stClim = $('st-climate');
    if (stClim) {
      const clSt = this._st(c.climate_entity);
      const clVal = this._val(c.climate_entity);
      if (clVal && clVal !== 'off') {
        stClim.className = 'st c';
        const tgt = clSt && clSt.attributes ? clSt.attributes.temperature : null;
        const unit = (this._hass && this._hass.config && this._hass.config.unit_system && this._hass.config.unit_system.temperature) || '°F';
        $('v-climate').textContent = Number.isFinite(Number(tgt)) ? Math.round(Number(tgt)) + unit : 'On';
      } else if (clVal === 'off') {
        stClim.className = 'st';
        $('v-climate').textContent = 'Off';
      } else {
        stClim.className = 'st';
        $('v-climate').textContent = '—';
      }
    }

    const stFrunk = $('st-frunk');
    if (stFrunk) {
      const v = this._val(c.frunk_entity);
      stFrunk.className = v === 'open' ? 'st w' : 'st';
      $('v-frunk').textContent = v ? v.charAt(0).toUpperCase() + v.slice(1) : '—';
    }

    const stTrunk = $('st-trunk');
    if (stTrunk) {
      const v = this._val(c.trunk_entity);
      stTrunk.className = v === 'open' ? 'st w' : 'st';
      $('v-trunk').textContent = v ? v.charAt(0).toUpperCase() + v.slice(1) : '—';
    }

    const stPort = $('st-charge_port');
    if (stPort) {
      const v = this._val(c.charge_port_entity);
      stPort.className = v === 'open' ? 'st c' : 'st';
      $('v-charge_port').textContent = v ? v.charAt(0).toUpperCase() + v.slice(1) : '—';
    }

    const stDef = $('st-defrost');
    if (stDef) {
      const v = this._val(c.defrost_entity);
      stDef.className = v === 'on' ? 'st w' : 'st';
      $('v-defrost').textContent = v === 'on' ? 'On' : v === 'off' ? 'Off' : '—';
    }

    const stOdo = $('st-odometer');
    if (stOdo) {
      const v = this._val(c.odometer_entity);
      const n = v !== null && Number.isFinite(Number(v)) ? Math.round(Number(v)).toLocaleString() : null;
      $('v-odometer').textContent = n ? n + ' ' + this._unit(c.odometer_entity, 'mi') : '—';
    }

    const footer = $('footer');
    if (footer) {
      const items = [];
      const rng = this._val(c.range_entity);
      if (rng !== null && Number.isFinite(Number(rng))) {
        items.push('<span class="footer-item">Range <strong>' + Math.round(Number(rng)) + ' ' + escapeHtml(this._unit(c.range_entity, 'mi')) + '</strong></span>');
      }
      const odo = this._val(c.odometer_entity);
      if (odo !== null && Number.isFinite(Number(odo))) {
        items.push('<span class="footer-item">Odometer <strong>' + Math.round(Number(odo)).toLocaleString() + ' ' + escapeHtml(this._unit(c.odometer_entity, 'mi')) + '</strong></span>');
      }
      const dest = this._val(c.destination_entity);
      if (dest) {
        items.push('<span class="footer-item">Destination <strong>' + escapeHtml(dest) + '</strong></span>');
      }
      footer.innerHTML = items.length ? items.join('') : '<span class="footer-item">Live telemetry connected</span>';
    }
    this._layoutTiles();
  }

  _storageKey(kind) {
    const slug = (this._config.vehicle_name || 'tesla').toLowerCase().replace(/[^a-z0-9]+/g, '_');
    return 'tessie_card_' + kind + '_' + slug;
  }

  _loadList(kind) {
    try {
      const raw = window.localStorage.getItem(this._storageKey(kind));
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  _saveList(kind, arr) {
    try {
      window.localStorage.setItem(this._storageKey(kind), JSON.stringify(arr));
    } catch (_) {}
  }

  _closeNavModal() {
    if (this._navFocusTimers) {
      this._navFocusTimers.forEach((id) => clearTimeout(id));
      this._navFocusTimers = [];
    }
    if (this._escHandler) {
      window.removeEventListener('keydown', this._escHandler, true);
      this._escHandler = null;
    }
    if (this._modalHost && this._modalHost.parentNode) {
      this._modalHost.parentNode.removeChild(this._modalHost);
    }
    this._modalHost = null;
  }

  _openNavModal() {
    if (this._demo) return;
    this._closeNavModal();
    const c = this._config;
    const rgb = hexToRgb(c.accent_color);
    const rgbStr = rgb.r + ', ' + rgb.g + ', ' + rgb.b;
    const host = document.createElement('div');
    host.setAttribute('data-tessie-nav-modal', 'true');
    const shadow = host.attachShadow({ mode: 'open' });

    shadow.innerHTML = [
      '<style>',
      '*, *::before, *::after { box-sizing: border-box; }',
      'svg { display: block; pointer-events: none; }',
      '.backdrop {',
      '  position: fixed; inset: 0; z-index: 99999;',
      '  background: rgba(2, 6, 23, 0.72); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);',
      '  display: flex; align-items: center; justify-content: center; padding: 16px;',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;',
      '  color: #f1f5f9; animation: fadeIn 0.16s ease-out;',
      '}',
      '@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }',
      '@keyframes popIn { from { opacity: 0; transform: translateY(10px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }',
      '.dialog {',
      '  width: 100%; max-width: 660px; max-height: calc(100vh - 32px);',
      '  display: flex; flex-direction: column;',
      '  background: linear-gradient(160deg, #111c33, #0a1222);',
      '  border: 1px solid rgba(148, 163, 184, 0.22); border-radius: 20px;',
      '  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.06);',
      '  overflow: hidden; animation: popIn 0.18s ease-out;',
      '}',
      '.hdr { display: flex; align-items: center; gap: 12px; padding: 16px 18px 14px; border-bottom: 1px solid rgba(148, 163, 184, 0.14); background: rgba(15, 23, 42, 0.45); flex-shrink: 0; }',
      '.hdr-badge {',
      '  width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center;',
      '  background: linear-gradient(160deg, rgba(' + rgbStr + ', 1), rgba(' + rgbStr + ', 0.78));',
      '  border: 1px solid rgba(255, 255, 255, 0.28); box-shadow: 0 0 16px rgba(' + rgbStr + ', 0.3); flex-shrink: 0;',
      '}',
      '.hdr-badge svg { width: 24px; height: 24px; }',
      '.hdr-tx { flex: 1; min-width: 0; }',
      '.hdr-title { font-size: 18px; font-weight: 800; color: #f8fafc; line-height: 1.25; overflow-wrap: anywhere; }',
      '.hdr-sub { font-size: 13.5px; color: #b6c2d2; margin-top: 3px; line-height: 1.35; }',
      '.close-btn {',
      '  width: 36px; height: 36px; border-radius: 10px; border: 1px solid rgba(148, 163, 184, 0.18);',
      '  background: rgba(30, 41, 59, 0.65); color: #cbd5e1; display: flex; align-items: center; justify-content: center;',
      '  cursor: pointer; flex-shrink: 0;',
      '}',
      '.close-btn:hover { background: rgba(51, 65, 85, 0.85); color: #ffffff; border-color: rgba(148, 163, 184, 0.4); }',
      '.close-btn svg { width: 17px; height: 17px; }',
      '.body { padding: 18px; display: flex; flex-direction: column; gap: 16px; overflow: auto; min-height: 0; }',
      '.body, .saved-list { scrollbar-width: thin; scrollbar-color: rgba(148, 163, 184, 0.55) rgba(15, 23, 42, 0.4); }',
      '.body::-webkit-scrollbar, .saved-list::-webkit-scrollbar { width: 10px; }',
      '.body::-webkit-scrollbar-track, .saved-list::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.45); border-radius: 999px; }',
      '.body::-webkit-scrollbar-thumb, .saved-list::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.5); border-radius: 999px; border: 2px solid rgba(15, 23, 42, 0.45); }',
      '.field-label { font-size: 12.5px; font-weight: 750; letter-spacing: 0.06em; text-transform: uppercase; color: #b6c2d2; margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }',
      '.count-badge { font-size: 12.5px; font-weight: 700; letter-spacing: 0; text-transform: none; color: #dbe7f5; background: rgba(148, 163, 184, 0.16); border: 1px solid rgba(148, 163, 184, 0.28); border-radius: 999px; padding: 2px 9px; }',
      '.input-wrap { position: relative; display: flex; align-items: center; }',
      '.input-ic { position: absolute; left: 13px; color: #94a3b8; width: 18px; height: 18px; pointer-events: none; }',
      '.addr-input {',
      '  width: 100%; padding: 14px 42px 14px 42px; border-radius: 13px;',
      '  border: 1px solid rgba(148, 163, 184, 0.24); background: rgba(15, 23, 42, 0.88);',
      '  color: #f8fafc; font-size: 16px; font-weight: 550; outline: none;',
      '}',
      '.addr-input::placeholder { color: #7c8ba0; }',
      '.addr-input:focus { border-color: rgba(' + rgbStr + ', 0.85); box-shadow: 0 0 0 3px rgba(' + rgbStr + ', 0.22); background: rgba(15, 23, 42, 1); }',
      '.clear-btn { position: absolute; right: 10px; width: 28px; height: 28px; border-radius: 8px; border: none; background: rgba(51, 65, 85, 0.7); color: #cbd5e1; display: none; align-items: center; justify-content: center; cursor: pointer; }',
      '.clear-btn.show { display: flex; }',
      '.clear-btn svg { width: 14px; height: 14px; }',
      '.save-row { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; gap: 10px; flex-wrap: wrap; }',
      '.link-btn { background: none; border: none; padding: 2px 0; color: #7dd3fc; font-size: 14px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }',
      '.link-btn:hover { color: #bae6fd; text-decoration: underline; }',
      '.link-btn.muted { color: #b6c2d2; }',
      '.link-btn svg { width: 14px; height: 14px; }',
      '.svc-note { font-size: 13px; color: #94a3b8; overflow-wrap: anywhere; }',
      '.save-panel { display: none; flex-direction: column; gap: 10px; margin-top: 10px; padding: 12px; border-radius: 14px; background: rgba(30, 41, 59, 0.55); border: 1px solid rgba(148, 163, 184, 0.2); }',
      '.save-panel.open { display: flex; }',
      '.save-grid { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr); gap: 8px; }',
      '@media (max-width: 560px) { .save-grid { grid-template-columns: 1fr; } }',
      '.mini-input, .saved-search { width: 100%; padding: 11px 12px; border-radius: 10px; border: 1px solid rgba(148, 163, 184, 0.28); background: rgba(15, 23, 42, 0.92); color: #f8fafc; font-size: 15px; outline: none; }',
      '.mini-input:focus, .saved-search:focus { border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.18); }',
      '.pin-check { display: flex; align-items: center; gap: 8px; font-size: 14.5px; font-weight: 650; color: #e2e8f0; cursor: pointer; }',
      '.pin-check input { width: 18px; height: 18px; accent-color: #fbbf24; }',
      '.save-actions { display: flex; justify-content: flex-end; gap: 8px; }',
      '.mini-btn { padding: 9px 14px; border-radius: 10px; border: 1px solid rgba(56, 189, 248, 0.45); background: rgba(56, 189, 248, 0.16); color: #e0f2fe; font-size: 14px; font-weight: 750; cursor: pointer; }',
      '.mini-btn:hover { background: rgba(56, 189, 248, 0.28); }',
      '.quick-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }',
      '@media (max-width: 560px) { .quick-grid { grid-template-columns: 1fr; } }',
      '.quick-btn {',
      '  display: flex; align-items: flex-start; gap: 10px; width: 100%; min-height: 64px; padding: 12px 14px;',
      '  border-radius: 14px; text-align: left; cursor: pointer;',
      '  background: rgba(30, 41, 59, 0.78); border: 1px solid rgba(148, 163, 184, 0.24); color: #f8fafc;',
      '}',
      '.quick-btn:hover, .quick-btn:focus-visible { background: rgba(51, 65, 85, 0.92); border-color: rgba(' + rgbStr + ', 0.7); outline: none; }',
      '.quick-btn svg { width: 16px; height: 16px; color: #fbbf24; flex-shrink: 0; margin-top: 3px; }',
      '.quick-copy { min-width: 0; display: flex; flex-direction: column; gap: 3px; }',
      '.quick-lbl { font-size: 16px; font-weight: 750; line-height: 1.25; overflow-wrap: anywhere; }',
      '.quick-addr { font-size: 13.5px; font-weight: 500; color: #c5d0de; line-height: 1.35; overflow-wrap: anywhere; }',
      '.saved-toggle {',
      '  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px;',
      '  padding: 13px 14px; border-radius: 13px; cursor: pointer; text-align: left;',
      '  background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(148, 163, 184, 0.28); color: #f8fafc;',
      '  font-size: 16px; font-weight: 750;',
      '}',
      '.saved-toggle:hover, .saved-toggle[aria-expanded="true"] { border-color: rgba(56, 189, 248, 0.7); background: rgba(15, 23, 42, 1); }',
      '.saved-toggle .chev { color: #cbd5e1; font-size: 14px; }',
      '.saved-panel { display: none; margin-top: 8px; border-radius: 14px; border: 1px solid rgba(148, 163, 184, 0.24); background: rgba(8, 15, 30, 0.92); overflow: hidden; }',
      '.saved-panel.open { display: block; }',
      '.saved-search-wrap { padding: 10px; border-bottom: 1px solid rgba(148, 163, 184, 0.16); }',
      '.saved-list { max-height: 220px; overflow: auto; }',
      '.saved-empty { padding: 16px 14px; color: #b6c2d2; font-size: 14.5px; line-height: 1.4; }',
      '.saved-row { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 6px; align-items: center; padding: 8px 8px 8px 6px; border-bottom: 1px solid rgba(148, 163, 184, 0.1); }',
      '.saved-row.active, .saved-row:hover { background: rgba(51, 65, 85, 0.55); }',
      '.saved-pick { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; width: 100%; padding: 6px 8px; border: none; background: transparent; color: inherit; text-align: left; cursor: pointer; }',
      '.saved-lbl { font-size: 15.5px; font-weight: 750; color: #f8fafc; line-height: 1.3; overflow-wrap: anywhere; }',
      '.saved-addr { font-size: 13.5px; font-weight: 500; color: #b6c2d2; line-height: 1.35; overflow-wrap: anywhere; }',
      '.icon-btn { width: 36px; height: 36px; border-radius: 10px; border: 1px solid rgba(148, 163, 184, 0.2); background: rgba(30, 41, 59, 0.7); color: #cbd5e1; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }',
      '.icon-btn svg { width: 16px; height: 16px; }',
      '.icon-btn.pinned { color: #fbbf24; border-color: rgba(251, 191, 36, 0.55); background: rgba(251, 191, 36, 0.14); }',
      '.icon-btn.pinned svg { fill: #fbbf24; }',
      '.icon-btn.danger:hover { background: rgba(244, 63, 94, 0.22); color: #fda4af; border-color: rgba(244, 63, 94, 0.45); }',
      '.chips { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.chip { display: inline-flex; align-items: flex-start; gap: 7px; padding: 8px 12px; border-radius: 11px; background: rgba(30, 41, 59, 0.72); border: 1px solid rgba(148, 163, 184, 0.22); color: #e2e8f0; font-size: 14px; font-weight: 650; cursor: pointer; max-width: 100%; text-align: left; }',
      '.chip:hover { background: rgba(51, 65, 85, 0.88); color: #ffffff; }',
      '.chip svg { width: 14px; height: 14px; color: #94a3b8; flex-shrink: 0; margin-top: 2px; }',
      '.chip-lbl { overflow-wrap: anywhere; line-height: 1.3; }',
      '.status { display: none; align-items: flex-start; gap: 8px; padding: 11px 13px; border-radius: 12px; font-size: 14.5px; font-weight: 650; line-height: 1.35; }',
      '.status.show { display: flex; }',
      '.status.info { background: rgba(56, 189, 248, 0.15); border: 1px solid rgba(56, 189, 248, 0.4); color: #e0f2fe; }',
      '.status.ok { background: rgba(16, 185, 129, 0.16); border: 1px solid rgba(16, 185, 129, 0.45); color: #d1fae5; }',
      '.status.err { background: rgba(244, 63, 94, 0.16); border: 1px solid rgba(244, 63, 94, 0.48); color: #fecdd3; }',
      '.status svg { width: 16px; height: 16px; flex-shrink: 0; margin-top: 2px; }',
      '.spinner { width: 15px; height: 15px; border: 2px solid rgba(224, 242, 254, 0.3); border-top-color: #38bdf8; border-radius: 50%; animation: spin 0.7s linear infinite; flex-shrink: 0; margin-top: 2px; }',
      '@keyframes spin { to { transform: rotate(360deg); } }',
      '.ftr { display: flex; align-items: center; justify-content: flex-end; gap: 10px; padding: 14px 18px 16px; border-top: 1px solid rgba(148, 163, 184, 0.14); background: rgba(15, 23, 42, 0.35); flex-shrink: 0; }',
      '.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 11px 18px; border-radius: 12px; font-size: 15px; font-weight: 750; cursor: pointer; }',
      '.btn.sec { background: rgba(30, 41, 59, 0.75); border: 1px solid rgba(148, 163, 184, 0.22); color: #e2e8f0; }',
      '.btn.sec:hover { background: rgba(51, 65, 85, 0.9); color: #ffffff; }',
      '.btn.pri { background: linear-gradient(135deg, rgba(' + rgbStr + ', 0.98), rgba(' + rgbStr + ', 0.78)); border: 1px solid rgba(255, 255, 255, 0.22); color: #ffffff; box-shadow: 0 6px 18px rgba(' + rgbStr + ', 0.32); }',
      '.btn.pri:hover { filter: brightness(1.08); }',
      '.btn.pri:disabled { opacity: 0.55; cursor: not-allowed; filter: none; }',
      '.btn:focus-visible { outline: 3px solid rgba(125, 211, 252, 0.8); outline-offset: 2px; }',
      '.btn svg { width: 16px; height: 16px; }',
      '</style>',
      '<div class="backdrop" id="backdrop">',
      '  <div class="dialog" role="dialog" aria-modal="true" aria-label="Send Navigation">',
      '    <div class="hdr">',
      '      <div class="hdr-badge">' + TESLA_SVG + '</div>',
      '      <div class="hdr-tx">',
      '        <div class="hdr-title">Send Navigation to ' + escapeHtml(c.vehicle_name || 'Car') + '</div>',
      '        <div class="hdr-sub">Enter an address or place name, or pick a saved destination</div>',
      '      </div>',
      '      <button class="close-btn" id="close-btn" type="button" aria-label="Close">' + ICONS.close + '</button>',
      '    </div>',
      '    <div class="body">',
      '      <div>',
      '        <div class="field-label">',
      '          <span>Destination</span>',
      '          <span style="font-weight:600;text-transform:none;letter-spacing:0;color:#94a3b8;">Press Enter to send</span>',
      '        </div>',
      '        <div class="input-wrap">',
      '          <span class="input-ic">' + ICONS.pin + '</span>',
      '          <input class="addr-input" id="addr-input" type="text" autofocus placeholder="123 Main St, City, State or Place Name" autocomplete="street-address" />',
      '          <button class="clear-btn" id="clear-btn" type="button" aria-label="Clear">' + ICONS.close + '</button>',
      '        </div>',
      '        <div class="save-row">',
      '          <button class="link-btn" id="toggle-save" type="button">' + ICONS.star + '<span>+ Save Address</span></button>',
      '          <span class="svc-note">Service: ' + escapeHtml(c.nav_service || 'not set') + '</span>',
      '        </div>',
      '        <div class="save-panel" id="save-panel">',
      '          <div class="save-grid">',
      '            <input class="mini-input" id="save-label" type="text" placeholder="Label (e.g. Home, Work)" />',
      '            <input class="mini-input" id="save-address" type="text" placeholder="Address or place" />',
      '          </div>',
      '          <label class="pin-check"><input type="checkbox" id="save-pin" /> Pin to Quick Buttons</label>',
      '          <div class="save-actions"><button class="mini-btn" id="save-address-btn" type="button">Save Address</button></div>',
      '        </div>',
      '      </div>',
      '      <div id="quick-sec" style="display:none;">',
      '        <div class="field-label"><span>Quick Buttons</span><span class="count-badge" id="quick-count">0 / 10</span></div>',
      '        <div class="quick-grid" id="quick-list"></div>',
      '      </div>',
      '      <div id="saved-sec">',
      '        <button class="saved-toggle" id="saved-toggle" type="button" aria-expanded="false" aria-controls="saved-panel">',
      '          <span id="saved-toggle-label">Saved Addresses (0)</span><span class="chev" aria-hidden="true">▾</span>',
      '        </button>',
      '        <div class="saved-panel" id="saved-panel">',
      '          <div class="saved-search-wrap"><input class="saved-search" id="saved-search" type="search" placeholder="Search by name or address" autocomplete="off" /></div>',
      '          <div class="saved-list" id="saved-list" role="listbox" aria-label="Saved addresses"></div>',
      '        </div>',
      '      </div>',
      '      <div id="recents-sec" style="display:none;">',
      '        <div class="field-label">',
      '          <span>Recent</span>',
      '          <button class="link-btn muted" id="clear-recents" type="button">Clear</button>',
      '        </div>',
      '        <div class="chips" id="recents-list"></div>',
      '      </div>',
      '      <div class="status" id="status-bar"></div>',
      '    </div>',
      '    <div class="ftr">',
      '      <button class="btn sec" id="cancel-btn" type="button">Cancel</button>',
      '      <button class="btn pri" id="send-btn" type="button">' + ICONS.send + '<span>Send to Car</span></button>',
      '    </div>',
      '  </div>',
      '</div>',
    ].join('\n');

    document.body.appendChild(host);
    this._modalHost = host;

    const $ = (id) => shadow.getElementById(id);
    const input = $('addr-input');
    const clearBtn = $('clear-btn');
    const sendBtn = $('send-btn');
    const statusBar = $('status-bar');
    const savePanel = $('save-panel');
    const saveLabel = $('save-label');
    const saveAddress = $('save-address');
    const savePin = $('save-pin');
    const savedToggle = $('saved-toggle');
    const savedPanel = $('saved-panel');
    const savedSearch = $('saved-search');
    const savedList = $('saved-list');

    let dropdownOpen = false;
    let highlight = -1;
    let visibleRows = [];

    const setStatus = (type, text) => {
      if (!type) {
        statusBar.className = 'status';
        statusBar.innerHTML = '';
        return;
      }
      const icon = type === 'info'
        ? '<span class="spinner"></span>'
        : type === 'ok'
          ? ICONS.check
          : ICONS.close;
      statusBar.className = 'status show ' + type;
      statusBar.innerHTML = icon + '<span>' + escapeHtml(text) + '</span>';
    };

    const syncClear = () => {
      clearBtn.classList.toggle('show', input.value.trim().length > 0);
    };

    const chooseAddress = (address) => {
      input.value = address;
      syncClear();
      setDropdown(false);
      input.focus();
      setStatus(null);
    };

    const setDropdown = (open) => {
      dropdownOpen = !!open;
      savedPanel.classList.toggle('open', dropdownOpen);
      savedToggle.setAttribute('aria-expanded', dropdownOpen ? 'true' : 'false');
      if (dropdownOpen) {
        renderSavedList();
        savedSearch.focus();
      } else {
        highlight = -1;
      }
    };

    const renderQuick = (book) => {
      const quick = book.items.filter((p) => p.quick);
      const sec = $('quick-sec');
      const list = $('quick-list');
      $('quick-count').textContent = book.used + ' / ' + book.cap;
      if (!quick.length) {
        sec.style.display = 'none';
        list.innerHTML = '';
        return;
      }
      sec.style.display = 'block';
      list.innerHTML = '';
      quick.forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quick-btn';
        btn.title = p.address;
        btn.innerHTML = ICONS.star + '<span class="quick-copy"><span class="quick-lbl">' + escapeHtml(p.label) + '</span><span class="quick-addr">' + escapeHtml(p.address) + '</span></span>';
        btn.addEventListener('click', () => {
          input.value = p.address;
          syncClear();
          setStatus(null);
          if (c.nav_quick_one_tap === true) {
            doSend();
          } else {
            sendBtn.focus();
          }
        });
        list.appendChild(btn);
      });
    };

    const renderSavedList = () => {
      const book = collectSavedAddresses(c);
      $('saved-toggle-label').textContent = 'Saved Addresses (' + book.saved + ')';
      const q = savedSearch.value.trim().toLowerCase();
      visibleRows = book.items.filter((p) => {
        if (!q) return true;
        return p.label.toLowerCase().includes(q) || p.address.toLowerCase().includes(q);
      });
      if (highlight >= visibleRows.length) highlight = visibleRows.length - 1;
      savedList.innerHTML = '';
      if (!book.saved) {
        savedList.innerHTML = '<div class="saved-empty">No saved addresses yet. Use + Save Address to add one.</div>';
        return;
      }
      if (!visibleRows.length) {
        savedList.innerHTML = '<div class="saved-empty">No saved addresses match that search.</div>';
        return;
      }
      visibleRows.forEach((p, i) => {
        const row = document.createElement('div');
        row.className = 'saved-row' + (i === highlight ? ' active' : '');
        row.setAttribute('role', 'option');
        row.setAttribute('aria-selected', i === highlight ? 'true' : 'false');

        const pick = document.createElement('button');
        pick.type = 'button';
        pick.className = 'saved-pick';
        pick.innerHTML = '<span class="saved-lbl">' + escapeHtml(p.label) + '</span><span class="saved-addr">' + escapeHtml(p.address) + '</span>';
        pick.addEventListener('click', () => chooseAddress(p.address));
        row.appendChild(pick);

        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'icon-btn' + (p.quick ? ' pinned' : '');
        pin.title = p.quick ? 'Unpin from Quick Buttons' : 'Pin to Quick Buttons';
        pin.setAttribute('aria-label', pin.title);
        pin.setAttribute('aria-pressed', p.quick ? 'true' : 'false');
        pin.innerHTML = ICONS.star;
        pin.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const result = setAddressQuick(c, p, !p.quick);
          if (!result.ok) {
            setStatus('err', result.message);
            return;
          }
          setStatus('ok', p.quick ? 'Removed "' + p.label + '" from Quick Buttons.' : 'Pinned "' + p.label + '" to Quick Buttons.');
          renderAll();
        });
        row.appendChild(pin);

        if (p.local) {
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'icon-btn danger';
          del.title = 'Delete saved address';
          del.setAttribute('aria-label', 'Delete ' + p.label);
          del.innerHTML = ICONS.close;
          del.addEventListener('click', (ev) => {
            ev.stopPropagation();
            const next = loadLocalAddresses().filter((item) => item.id !== p.localId);
            saveLocalAddresses(next);
            setStatus('ok', 'Deleted "' + p.label + '".');
            renderAll();
          });
          row.appendChild(del);
        }
        savedList.appendChild(row);
      });
      const active = savedList.querySelector('.saved-row.active');
      if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
    };

    const renderRecents = () => {
      const recents = this._loadList('recents').slice(0, 4);
      const rSec = $('recents-sec');
      const rList = $('recents-list');
      if (!recents.length) {
        rSec.style.display = 'none';
        rList.innerHTML = '';
        return;
      }
      rSec.style.display = 'block';
      rList.innerHTML = '';
      recents.forEach((addr) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip recent';
        btn.title = addr;
        btn.innerHTML = ICONS.clock + '<span class="chip-lbl">' + escapeHtml(addr) + '</span>';
        btn.addEventListener('click', () => {
          input.value = addr;
          syncClear();
          input.focus();
          setStatus(null);
        });
        rList.appendChild(btn);
      });
    };

    const renderAll = () => {
      const book = collectSavedAddresses(c);
      renderQuick(book);
      $('saved-toggle-label').textContent = 'Saved Addresses (' + book.saved + ')';
      if (dropdownOpen) renderSavedList();
      renderRecents();
    };

    const doSend = async () => {
      const dest = input.value.trim();
      if (!dest) {
        setStatus('err', 'Please enter a destination address or place name.');
        input.focus();
        return;
      }
      const svc = (c.nav_service || '').trim();
      if (!svc || !svc.includes('.')) {
        setStatus('err', 'Navigation service is not configured. Set it in the card editor (e.g. rest_command.tessie_share).');
        return;
      }
      const [domain, service] = svc.split('.', 2);
      const payloadKey = (c.nav_payload_key || 'value').trim() || 'value';
      const data = { [payloadKey]: dest };
      if ((c.nav_entity_id || '').trim()) {
        data.entity_id = c.nav_entity_id.trim();
      }
      if ((c.nav_extra_data || '').trim()) {
        try {
          const extra = JSON.parse(c.nav_extra_data);
          if (extra && typeof extra === 'object') Object.assign(data, extra);
        } catch (err) {
          setStatus('err', 'Invalid JSON in Extra Service Data configuration.');
          return;
        }
      }

      sendBtn.disabled = true;
      setStatus('info', 'Sending to ' + (c.vehicle_name || 'car') + '...');
      try {
        await this._call(domain, service, data);
        const recents = [dest, ...this._loadList('recents').filter((x) => x !== dest)].slice(0, 4);
        this._saveList('recents', recents);
        renderRecents();
        setStatus('ok', 'Sent "' + dest + '" to ' + (c.vehicle_name || 'car') + '!');
        sendBtn.disabled = false;
        setTimeout(() => {
          if (this._modalHost === host) this._closeNavModal();
        }, 1250);
      } catch (err) {
        sendBtn.disabled = false;
        setStatus('err', 'Failed to send: ' + ((err && err.message) ? err.message : 'Service call error'));
      }
    };

    $('close-btn').addEventListener('click', () => this._closeNavModal());
    $('cancel-btn').addEventListener('click', () => this._closeNavModal());
    $('backdrop').addEventListener('click', (e) => {
      if (e.target === $('backdrop')) this._closeNavModal();
    });
    clearBtn.addEventListener('click', () => {
      input.value = '';
      syncClear();
      input.focus();
      setStatus(null);
    });
    input.addEventListener('input', syncClear);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doSend();
      }
    });
    sendBtn.addEventListener('click', doSend);

    $('toggle-save').addEventListener('click', () => {
      const opening = !savePanel.classList.contains('open');
      savePanel.classList.toggle('open', opening);
      if (opening) {
        saveAddress.value = input.value.trim();
        if (!saveLabel.value) saveLabel.value = '';
        saveLabel.focus();
      }
    });

    $('save-address-btn').addEventListener('click', () => {
      const addr = saveAddress.value.trim() || input.value.trim();
      const lbl = saveLabel.value.trim() || addr;
      if (!addr) {
        setStatus('err', 'Type a destination address first before saving it.');
        saveAddress.focus();
        return;
      }
      const locals = loadLocalAddresses();
      const dup = locals.some((p) => p.address.trim().toLowerCase() === addr.toLowerCase() && p.label.trim().toLowerCase() === lbl.toLowerCase());
      if (dup) {
        setStatus('err', '"' + lbl + '" is already saved.');
        return;
      }
      let wantPin = !!savePin.checked;
      if (wantPin) {
        const book = collectSavedAddresses(c);
        if (book.used >= book.cap) {
          wantPin = false;
          setStatus('err', 'Saved "' + lbl + '", but Quick Buttons are full (' + book.used + ' / ' + book.cap + '). It is in Saved Addresses.');
        }
      }
      locals.push({
        id: 'loc_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8),
        label: lbl,
        address: addr,
        quick: wantPin,
      });
      if (!saveLocalAddresses(locals)) {
        setStatus('err', 'This browser could not store the address. Browser storage may be full.');
        return;
      }
      saveLabel.value = '';
      savePin.checked = false;
      savePanel.classList.remove('open');
      if (!(wantPin === false && savePin.checked)) {
        setStatus('ok', 'Saved "' + lbl + '"' + (wantPin ? ' and pinned it to Quick Buttons.' : ' to Saved Addresses.'));
      }
      renderAll();
    });

    savedToggle.addEventListener('click', () => setDropdown(!dropdownOpen));
    savedSearch.addEventListener('input', () => {
      highlight = visibleRows.length ? 0 : -1;
      renderSavedList();
    });

    const moveHighlight = (delta) => {
      if (!visibleRows.length) return;
      if (highlight < 0) highlight = delta > 0 ? 0 : visibleRows.length - 1;
      else highlight = (highlight + delta + visibleRows.length) % visibleRows.length;
      renderSavedList();
    };

    const onDropdownKeys = (e) => {
      if (!dropdownOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveHighlight(1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveHighlight(-1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        const row = visibleRows[highlight >= 0 ? highlight : 0];
        if (row) chooseAddress(row.address);
      }
    };
    savedPanel.addEventListener('keydown', onDropdownKeys);

    $('clear-recents').addEventListener('click', () => {
      this._saveList('recents', []);
      renderRecents();
    });

    this._escHandler = (e) => {
      if (e.key !== 'Escape') return;
      if (this._modalHost !== host) return;
      if (dropdownOpen) {
        e.preventDefault();
        e.stopPropagation();
        setDropdown(false);
        savedToggle.focus();
        return;
      }
      this._closeNavModal();
    };
    window.addEventListener('keydown', this._escHandler, true);

    renderAll();
    let movedFocus = false;
    shadow.addEventListener('focusin', (e) => {
      if (e.target !== input) movedFocus = true;
    });
    const focusDestination = () => {
      if (this._modalHost !== host || !host.isConnected || movedFocus) return;
      if (shadow.activeElement !== input) input.focus({ preventScroll: true });
    };
    focusDestination();
    requestAnimationFrame(focusDestination);
    this._navFocusTimers = [30, 220, 400].map((delay) => setTimeout(focusDestination, delay));
  }
}

const ENTITY_SCHEMA = [
  { name: 'cable_entity', label: 'Charge Cable (Plugged-In)', selector: { entity: { domain: 'binary_sensor' } } },
  { name: 'charging_entity', label: 'Charging Active', selector: { entity: { domain: 'binary_sensor' } } },
  { name: 'charger_power_entity', label: 'Charger Power (kW, optional)', selector: { entity: { domain: 'sensor' } } },
  { name: 'battery_entity', label: 'Battery Level (%)', selector: { entity: { domain: 'sensor' } } },
  { name: 'range_entity', label: 'Battery Range', selector: { entity: { domain: 'sensor' } } },
  { name: 'location_entity', label: 'Vehicle Location', selector: { entity: { domain: 'device_tracker' } } },
  { name: 'lock_entity', label: 'Car Lock', selector: { entity: { domain: 'lock' } } },
  { name: 'inside_temp_entity', label: 'Inside Temperature', selector: { entity: { domain: 'sensor' } } },
  { name: 'outside_temp_entity', label: 'Outside Temperature', selector: { entity: { domain: 'sensor' } } },
  { name: 'sentry_entity', label: 'Sentry Mode', selector: { entity: { domain: 'switch' } } },
  { name: 'climate_entity', label: 'Climate Control', selector: { entity: { domain: 'climate' } } },
  { name: 'frunk_entity', label: 'Frunk Cover', selector: { entity: { domain: 'cover' } } },
  { name: 'trunk_entity', label: 'Trunk Cover', selector: { entity: { domain: 'cover' } } },
  { name: 'charge_port_entity', label: 'Charge Port Cover', selector: { entity: { domain: 'cover' } } },
  { name: 'defrost_entity', label: 'Defrost Mode', selector: { entity: { domain: 'switch' } } },
  { name: 'odometer_entity', label: 'Odometer', selector: { entity: { domain: 'sensor' } } },
  { name: 'update_entity', label: 'Software Update', selector: { entity: { domain: 'update' } } },
  { name: 'destination_entity', label: 'Active Destination (optional)', selector: { entity: { domain: ['sensor', 'text'] } } },
];

const FEATURE_TOGGLES = [
  ['show_power', 'Power / Charging'],
  ['show_battery', 'Battery % & Progress Bar'],
  ['show_range_in_battery', 'Show Range Inside Battery Tile'],
  ['show_range', 'Standalone Range Tile'],
  ['show_lock', 'Car Lock (Tap to Lock/Unlock)'],
  ['show_inside_temp', 'Inside Temperature'],
  ['show_outside_temp', 'Outside Temperature'],
  ['show_sentry', 'Sentry Mode (Tap to Toggle)'],
  ['show_climate', 'Climate Control (Tap to Toggle)'],
  ['show_frunk', 'Frunk (Tap to Open)'],
  ['show_trunk', 'Trunk (Tap to Open/Close)'],
  ['show_charge_port', 'Charge Port (Tap to Open/Close)'],
  ['show_defrost', 'Defrost Mode (Tap to Toggle)'],
  ['show_odometer', 'Odometer'],
  ['show_navigation', 'Navigation (Send to Car)'],
];

const CHROME_TOGGLES = [
  ['show_logo', 'Show Tesla Logo Badge'],
  ['show_cable_pill', 'Show Plugged-In Status Pill'],
  ['show_location_pill', 'Show Location Pill'],
  ['show_update_pill', 'Show Update Available Pill'],
  ['show_brand_tag', 'Show Brand Tag Pill'],
  ['show_footer', 'Show Summary Footer Strip'],
];

const SAFETY_TOGGLES = [
  ['confirm_unlock', 'Confirm before Unlocking Car'],
  ['confirm_frunk', 'Confirm before Opening Frunk'],
  ['confirm_trunk', 'Confirm before Opening Trunk'],
];

class TessieVehicleCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._hass = null;
    this._config = normalizeConfig({});
    this._rendered = false;
    this._openSections = {
      general: true,
      features: true,
      safety: false,
      entities: true,
      navigation: true,
    };
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    if (!this._rendered) {
      this._render();
    } else {
      this._syncValues();
    }
  }

  set hass(hass) {
    this._hass = hass;
    const form = this.shadowRoot && this.shadowRoot.getElementById('entity-ha-form');
    if (form) {
      form.hass = hass;
    }
  }

  _emit(patch) {
    const next = Object.assign({}, this._config, patch);
    this._config = next;
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: next },
      bubbles: true,
      composed: true,
    }));
  }

  _renderToggleRow(key, label) {
    return (
      '<label class="toggle-row">' +
        '<span class="toggle-lbl">' + escapeHtml(label) + '</span>' +
        '<input type="checkbox" class="toggle-chk" data-key="' + key + '" ' + (this._config[key] ? 'checked' : '') + ' />' +
        '<span class="switch-ui"></span>' +
      '</label>'
    );
  }

  _render() {
    this._rendered = true;
    const c = this._config;
    this.shadowRoot.innerHTML = [
      '<style>',
      '*, *::before, *::after { box-sizing: border-box; }',
      ':host { display: block; font-family: var(--paper-font-body1_-_font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif); color: var(--primary-text-color, #e2e8f0); }',
      '.wrap { display: flex; flex-direction: column; gap: 12px; padding: 4px 0 8px; }',
      'details.sec { border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.24)); border-radius: 12px; background: var(--card-background-color, rgba(15, 23, 42, 0.35)); overflow: hidden; }',
      'details.sec summary { list-style: none; cursor: pointer; padding: 12px 14px; font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: space-between; user-select: none; background: rgba(148, 163, 184, 0.06); }',
      'details.sec summary::-webkit-details-marker { display: none; }',
      'details.sec summary::after { content: "▾"; font-size: 13px; color: var(--secondary-text-color, #94a3b8); transition: transform 0.15s ease; }',
      'details.sec:not([open]) summary::after { transform: rotate(-90deg); }',
      '.sec-body { padding: 14px; display: flex; flex-direction: column; gap: 12px; border-top: 1px solid var(--divider-color, rgba(148, 163, 184, 0.16)); }',
      '.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }',
      '@media (max-width: 480px) { .grid2 { grid-template-columns: 1fr; } }',
      '.fld { display: flex; flex-direction: column; gap: 5px; }',
      '.fld label { font-size: 12px; font-weight: 600; color: var(--secondary-text-color, #94a3b8); }',
      '.fld input[type="text"], .fld select, .fld textarea {',
      '  width: 100%; padding: 9px 11px; border-radius: 9px;',
      '  border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.3));',
      '  background: var(--secondary-background-color, rgba(15, 23, 42, 0.55));',
      '  color: var(--primary-text-color, #f1f5f9); font-size: 13.5px; font-family: inherit; outline: none;',
      '}',
      '.fld input[type="text"]:focus, .fld select:focus, .fld textarea:focus { border-color: var(--primary-color, #38bdf8); }',
      '.color-row { display: flex; align-items: center; gap: 8px; }',
      '.color-row input[type="color"] { width: 38px; height: 36px; padding: 2px; border-radius: 8px; border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.3)); background: transparent; cursor: pointer; }',
      '.btn-sm { padding: 7px 11px; border-radius: 8px; border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.3)); background: transparent; color: var(--primary-text-color, #e2e8f0); font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; }',
      '.btn-sm:hover { background: rgba(148, 163, 184, 0.14); }',
      '.btn-sm.pri { border-color: var(--primary-color, #38bdf8); color: var(--primary-color, #38bdf8); }',
      '.btn-sm.danger { border-color: rgba(244, 63, 94, 0.45); color: #fb7185; }',
      '.toggle-list { display: flex; flex-direction: column; gap: 8px; }',
      '.toggle-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 4px 2px; cursor: pointer; user-select: none; }',
      '.toggle-lbl { font-size: 13.5px; color: var(--primary-text-color, #e2e8f0); }',
      '.toggle-chk { display: none; }',
      '.switch-ui { width: 40px; height: 22px; border-radius: 999px; background: rgba(148, 163, 184, 0.35); position: relative; transition: background 0.15s ease; flex-shrink: 0; }',
      '.switch-ui::after { content: ""; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #ffffff; transition: transform 0.15s ease; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3); }',
      '.toggle-chk:checked + .switch-ui { background: var(--primary-color, #10b981); }',
      '.toggle-chk:checked + .switch-ui::after { transform: translateX(18px); }',
      '.hint { font-size: 12px; color: var(--secondary-text-color, #94a3b8); line-height: 1.4; }',
      '.preset-list { display: flex; flex-direction: column; gap: 8px; max-height: 420px; overflow: auto; }',
      '.preset-row { display: grid; grid-template-columns: auto minmax(0, 0.9fr) minmax(0, 1.4fr) auto; gap: 8px; align-items: center; }',
      '@media (max-width: 640px) { .preset-row { grid-template-columns: auto minmax(0, 1fr) auto; } .preset-row .p-addr { grid-column: 2 / -1; } }',
      '.preset-pin { width: 38px; height: 38px; border-radius: 10px; border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.3)); background: transparent; color: var(--secondary-text-color, #94a3b8); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }',
      '.preset-pin svg { width: 18px; height: 18px; }',
      '.preset-pin.on { color: #fbbf24; border-color: rgba(251, 191, 36, 0.6); background: rgba(251, 191, 36, 0.14); }',
      '.preset-pin.on svg { fill: #fbbf24; }',
      '.mgr-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }',
      '.mgr-count { font-size: 13.5px; font-weight: 700; color: var(--primary-text-color, #e2e8f0); }',
      '.preset-note { font-size: 13px; color: var(--secondary-text-color, #94a3b8); line-height: 1.4; }',
      '.browser-tag { font-size: 12px; font-weight: 700; color: #7dd3fc; }',
      '.auto-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; border-radius: 10px; background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.25); }',
      '</style>',
      '<div class="wrap">',
      '  <details class="sec" data-sec="general" ' + (this._openSections.general ? 'open' : '') + '>',
      '    <summary>General &amp; Appearance</summary>',
      '    <div class="sec-body">',
      '      <div class="grid2">',
      '        <div class="fld"><label>Vehicle Name</label><input type="text" id="in-vehicle_name" data-text="vehicle_name" value="' + escapeHtml(c.vehicle_name) + '" placeholder="e.g. My Tesla" /></div>',
      '        <div class="fld"><label>Brand Tag / Badge</label><input type="text" id="in-brand_tag" data-text="brand_tag" value="' + escapeHtml(c.brand_tag) + '" placeholder="Tesla · Tessie" /></div>',
      '      </div>',
      '      <div class="grid2">',
      '        <div class="fld"><label>Layout Density</label><select id="in-density" data-select="density">',
      '          <option value="compact" ' + (c.density === 'compact' ? 'selected' : '') + '>Compact (Dashboard Strip)</option>',
      '          <option value="comfortable" ' + (c.density === 'comfortable' ? 'selected' : '') + '>Comfortable (Spacious)</option>',
      '        </select></div>',
      '        <div class="fld"><label>Tile Columns</label><select id="in-columns" data-select="columns">',
      '          <option value="auto" ' + (String(c.columns) === 'auto' ? 'selected' : '') + '>Auto-Fit (Responsive)</option>',
      '          <option value="2" ' + (String(c.columns) === '2' ? 'selected' : '') + '>2 Columns</option>',
      '          <option value="3" ' + (String(c.columns) === '3' ? 'selected' : '') + '>3 Columns</option>',
      '          <option value="4" ' + (String(c.columns) === '4' ? 'selected' : '') + '>4 Columns</option>',
      '          <option value="5" ' + (String(c.columns) === '5' ? 'selected' : '') + '>5 Columns</option>',
      '          <option value="6" ' + (String(c.columns) === '6' ? 'selected' : '') + '>6 Columns</option>',
      '        </select></div>',
      '      </div>',
      '      <div class="fld"><label>Accent Color</label><div class="color-row">',
      '        <input type="color" id="in-accent_picker" value="' + escapeHtml(c.accent_color || '#e82127') + '" />',
      '        <input type="text" id="in-accent_color" data-text="accent_color" value="' + escapeHtml(c.accent_color || '#e82127') + '" style="max-width:130px;" />',
      '        <button type="button" class="btn-sm" id="reset-accent">Reset Tesla Red</button>',
      '      </div></div>',
      '      <div class="toggle-list">' + CHROME_TOGGLES.map(([k, l]) => this._renderToggleRow(k, l)).join('') + '</div>',
      '    </div>',
      '  </details>',
      '  <details class="sec" data-sec="features" ' + (this._openSections.features ? 'open' : '') + '>',
      '    <summary>Features &amp; Tiles</summary>',
      '    <div class="sec-body">',
      '      <div class="hint">Toggle which status tiles and quick controls appear on the card. Tiles whose entity is left blank are automatically hidden.</div>',
      '      <div class="toggle-list">' + FEATURE_TOGGLES.map(([k, l]) => this._renderToggleRow(k, l)).join('') + '</div>',
      '    </div>',
      '  </details>',
      '  <details class="sec" data-sec="safety" ' + (this._openSections.safety ? 'open' : '') + '>',
      '    <summary>Action Safety Confirmations</summary>',
      '    <div class="sec-body">',
      '      <div class="toggle-list">' + SAFETY_TOGGLES.map(([k, l]) => this._renderToggleRow(k, l)).join('') + '</div>',
      '    </div>',
      '  </details>',
      '  <details class="sec" data-sec="entities" ' + (this._openSections.entities ? 'open' : '') + '>',
      '    <summary>Vehicle Entities</summary>',
      '    <div class="sec-body">',
      '      <div class="auto-bar">',
      '        <span class="hint">Pick your Tessie / Tesla entities below, or auto-detect them from Home Assistant.</span>',
      '        <button type="button" class="btn-sm pri" id="auto-detect-btn">Auto-Detect</button>',
      '      </div>',
      '      <ha-form id="entity-ha-form"></ha-form>',
      '    </div>',
      '  </details>',
      '  <details class="sec" data-sec="navigation" ' + (this._openSections.navigation ? 'open' : '') + '>',
      '    <summary>Navigation (Send to Car)</summary>',
      '    <div class="sec-body">',
      '      <div class="grid2">',
      '        <div class="fld"><label>Service (domain.service)</label><input type="text" id="in-nav_service" data-text="nav_service" value="' + escapeHtml(c.nav_service) + '" placeholder="rest_command.tessie_share" /></div>',
      '        <div class="fld"><label>Destination Payload Field</label><input type="text" id="in-nav_payload_key" data-text="nav_payload_key" value="' + escapeHtml(c.nav_payload_key) + '" placeholder="value" /></div>',
      '      </div>',
      '      <div class="grid2">',
      '        <div class="fld"><label>Target Entity ID (optional)</label><input type="text" id="in-nav_entity_id" data-text="nav_entity_id" value="' + escapeHtml(c.nav_entity_id) + '" placeholder="Leave blank if not needed" /></div>',
      '        <div class="fld"><label>Extra Service Data JSON (optional)</label><input type="text" id="in-nav_extra_data" data-text="nav_extra_data" value="' + escapeHtml(c.nav_extra_data) + '" placeholder="{&quot;locale&quot;:&quot;en-US&quot;}" /></div>',
      '      </div>',
      this._renderToggleRow('nav_quick_one_tap', 'Quick Buttons Send Immediately'),
      '      <div class="hint">Off: a Quick Button fills the destination and focuses Send. On: a Quick Button sends immediately.</div>',
      '      <div class="fld">',
      '        <div class="mgr-head"><label>Saved Addresses &amp; Quick Buttons</label><span class="mgr-count" id="addr-count">0 saved · 0 / 10 Quick Buttons</span></div>',
      '        <div class="hint">Pin up to 10 Quick Buttons. Unpinned addresses stay in the searchable Saved Addresses list. Addresses saved from the Send-to-Car form live in this browser and are listed below when present.</div>',
      '        <input type="search" id="preset-search" placeholder="Search saved addresses" style="width:100%;padding:10px 12px;border-radius:9px;border:1px solid var(--divider-color, rgba(148,163,184,0.3));background:var(--secondary-background-color, rgba(15,23,42,0.55));color:var(--primary-text-color, #f1f5f9);font-size:14.5px;" />',
      '        <div class="preset-list" id="preset-list"></div>',
      '        <div class="preset-note" id="preset-feedback"></div>',
      '        <div><button type="button" class="btn-sm pri" id="add-preset-btn">+ Add Address</button></div>',
      '      </div>',
      '    </div>',
      '  </details>',
      '</div>',
    ].join('\n');

    this._wireEditorEvents();
    this._setupEntityForm();
    this._renderPresets();
  }

  _wireEditorEvents() {
    const root = this.shadowRoot;

    root.querySelectorAll('details.sec').forEach((d) => {
      d.addEventListener('toggle', () => {
        this._openSections[d.dataset.sec] = d.open;
      });
    });

    root.querySelectorAll('input.toggle-chk').forEach((chk) => {
      chk.addEventListener('change', () => {
        this._emit({ [chk.dataset.key]: chk.checked });
      });
    });

    root.querySelectorAll('input[data-text]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const key = inp.dataset.text;
        this._emit({ [key]: inp.value });
        if (key === 'accent_color') {
          const picker = root.getElementById('in-accent_picker');
          if (picker && /^#[0-9a-fA-F]{6}$/.test(inp.value.trim())) picker.value = inp.value.trim();
        }
      });
    });

    root.querySelectorAll('select[data-select]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const key = sel.dataset.select;
        const val = key === 'columns' && sel.value !== 'auto' ? Number(sel.value) : sel.value;
        this._emit({ [key]: val });
      });
    });

    const accentPicker = root.getElementById('in-accent_picker');
    if (accentPicker) {
      accentPicker.addEventListener('input', () => {
        const hex = accentPicker.value;
        const txt = root.getElementById('in-accent_color');
        if (txt) txt.value = hex;
        this._emit({ accent_color: hex });
      });
    }

    const resetAccent = root.getElementById('reset-accent');
    if (resetAccent) {
      resetAccent.addEventListener('click', () => {
        if (accentPicker) accentPicker.value = '#e82127';
        const txt = root.getElementById('in-accent_color');
        if (txt) txt.value = '#e82127';
        this._emit({ accent_color: '#e82127' });
      });
    }

    const autoBtn = root.getElementById('auto-detect-btn');
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        if (!this._hass) return;
        const detected = autoDiscoverConfig(this._hass);
        const patch = { vehicle_name: detected.vehicle_name };
        ENTITY_KEYS.forEach((k) => {
          if (detected[k]) patch[k] = detected[k];
        });
        this._emit(patch);
        this._syncValues();
      });
    }

    const addPresetBtn = root.getElementById('add-preset-btn');
    if (addPresetBtn) {
      addPresetBtn.addEventListener('click', () => {
        const nextPresets = [...(this._config.nav_presets || []), { label: '', address: '', quick: false }];
        this._emit({ nav_presets: nextPresets });
        this._presetQuery = '';
        const search = root.getElementById('preset-search');
        if (search) search.value = '';
        this._renderPresets();
        const list = root.getElementById('preset-list');
        const last = list && list.querySelector('.preset-row:last-child .p-lbl');
        if (last) last.focus();
      });
    }

    const presetSearch = root.getElementById('preset-search');
    if (presetSearch) {
      presetSearch.addEventListener('input', () => {
        this._presetQuery = presetSearch.value;
        this._renderPresets();
      });
    }
  }

  _setupEntityForm() {
    const form = this.shadowRoot.getElementById('entity-ha-form');
    if (!form) return;
    form.schema = ENTITY_SCHEMA;
    form.computeLabel = (schema) => schema.label || schema.name;
    form.hass = this._hass;
    const data = {};
    ENTITY_KEYS.forEach((k) => {
      if (this._config[k]) data[k] = this._config[k];
    });
    form.data = data;
    form.addEventListener('value-changed', (ev) => {
      ev.stopPropagation();
      const val = ev.detail && ev.detail.value ? ev.detail.value : {};
      const patch = {};
      ENTITY_KEYS.forEach((k) => {
        patch[k] = val[k] || '';
      });
      this._emit(patch);
    });
  }

  _editorFeedback(text, isError) {
    const el = this.shadowRoot.getElementById('preset-feedback');
    if (!el) return;
    el.textContent = text || '';
    el.style.color = isError ? '#fb7185' : '';
  }

  _renderPresets() {
    const list = this.shadowRoot.getElementById('preset-list');
    if (!list) return;
    const book = collectSavedAddresses(this._config);
    const count = this.shadowRoot.getElementById('addr-count');
    if (count) count.textContent = book.saved + ' saved · ' + book.used + ' / ' + book.cap + ' Quick Buttons';

    const query = String(this._presetQuery || '').trim().toLowerCase();
    const matches = (label, address) => {
      if (!query) return true;
      return String(label || '').toLowerCase().includes(query) || String(address || '').toLowerCase().includes(query);
    };

    list.innerHTML = '';
    const presets = this._config.nav_presets || [];
    let shown = 0;

    presets.forEach((p, idx) => {
      if (!matches(p.label, p.address) && (p.label || p.address)) return;
      if (!matches(p.label, p.address) && !(p.label || p.address) && query) return;
      shown += 1;
      const item = book.items.find((it) => it.source === 'config' && it.idx === idx);
      const pinned = !!(item && item.quick);
      const row = document.createElement('div');
      row.className = 'preset-row';
      row.innerHTML =
        '<button type="button" class="preset-pin' + (pinned ? ' on' : '') + '" title="' + (pinned ? 'Unpin from Quick Buttons' : 'Pin to Quick Buttons') + '" aria-pressed="' + (pinned ? 'true' : 'false') + '">' + ICONS.star + '</button>' +
        '<input type="text" class="p-lbl" placeholder="Label (e.g. Home)" value="' + escapeHtml(p.label || '') + '" />' +
        '<input type="text" class="p-addr" placeholder="Address or Place" value="' + escapeHtml(p.address || '') + '" />' +
        '<button type="button" class="btn-sm danger p-del" title="Remove">Remove</button>';
      row.querySelectorAll('input').forEach((inp) => {
        inp.style.cssText = 'width:100%;padding:9px 10px;border-radius:9px;border:1px solid var(--divider-color, rgba(148,163,184,0.3));background:var(--secondary-background-color, rgba(15,23,42,0.55));color:var(--primary-text-color, #f1f5f9);font-size:14.5px;';
      });
      const updateRow = () => {
        const prev = (this._config.nav_presets || [])[idx] || {};
        const nextLabel = row.querySelector('.p-lbl').value;
        const nextAddr = row.querySelector('.p-addr').value;
        const oldKey = addressIdentity('cfg', prev.label || prev.address, prev.address || prev.label);
        const newKey = addressIdentity('cfg', nextLabel || nextAddr, nextAddr || nextLabel);
        if (oldKey !== newKey) {
          const map = loadQuickOverrides();
          if (Object.prototype.hasOwnProperty.call(map, oldKey)) {
            map[newKey] = map[oldKey];
            delete map[oldKey];
            saveQuickOverrides(map);
          }
        }
        const next = (this._config.nav_presets || []).map((entry, i) => {
          if (i !== idx) return entry;
          const kept = Object.assign({}, entry, { label: nextLabel, address: nextAddr });
          if (typeof entry.quick === 'boolean') kept.quick = entry.quick;
          return kept;
        });
        this._emit({ nav_presets: next });
      };
      row.querySelector('.p-lbl').addEventListener('input', updateRow);
      row.querySelector('.p-addr').addEventListener('input', updateRow);
      row.querySelector('.preset-pin').addEventListener('click', () => {
        if (!item) {
          this._editorFeedback('Add a label or address before pinning this row.', true);
          return;
        }
        const want = !item.quick;
        if (want && book.used >= book.cap) {
          this._editorFeedback('Quick Buttons are full (' + book.used + ' / ' + book.cap + '). Unpin one first.', true);
          return;
        }
        const prev = (this._config.nav_presets || [])[idx] || {};
        clearQuickOverride(item.key);
        const next = (this._config.nav_presets || []).map((entry, i) =>
          i === idx ? Object.assign({}, entry, { quick: want }) : entry
        );
        this._emit({ nav_presets: next });
        this._editorFeedback(want ? 'Pinned to Quick Buttons.' : 'Removed from Quick Buttons.', false);
        this._renderPresets();
      });
      row.querySelector('.p-del').addEventListener('click', () => {
        const prev = (this._config.nav_presets || [])[idx] || {};
        clearQuickOverride(addressIdentity('cfg', prev.label || prev.address, prev.address || prev.label));
        const next = (this._config.nav_presets || []).filter((_, i) => i !== idx);
        this._emit({ nav_presets: next });
        this._renderPresets();
      });
      list.appendChild(row);
    });

    book.items.filter((it) => it.local && matches(it.label, it.address)).forEach((p) => {
      shown += 1;
      const row = document.createElement('div');
      row.className = 'preset-row';
      row.innerHTML =
        '<button type="button" class="preset-pin' + (p.quick ? ' on' : '') + '" title="' + (p.quick ? 'Unpin from Quick Buttons' : 'Pin to Quick Buttons') + '" aria-pressed="' + (p.quick ? 'true' : 'false') + '">' + ICONS.star + '</button>' +
        '<input type="text" class="p-lbl" placeholder="Label" value="' + escapeHtml(p.label || '') + '" />' +
        '<input type="text" class="p-addr" placeholder="Address or Place" value="' + escapeHtml(p.address || '') + '" />' +
        '<button type="button" class="btn-sm danger p-del" title="Remove">Remove</button>';
      row.querySelectorAll('input').forEach((inp) => {
        inp.style.cssText = 'width:100%;padding:9px 10px;border-radius:9px;border:1px solid var(--divider-color, rgba(148,163,184,0.3));background:var(--secondary-background-color, rgba(15,23,42,0.55));color:var(--primary-text-color, #f1f5f9);font-size:14.5px;';
      });
      const tag = document.createElement('div');
      tag.className = 'browser-tag';
      tag.textContent = 'Saved in this browser';
      tag.style.gridColumn = '2 / -1';
      const saveLocalRow = () => {
        const locals = loadLocalAddresses().map((entry) => entry.id === p.localId
          ? Object.assign({}, entry, { label: row.querySelector('.p-lbl').value, address: row.querySelector('.p-addr').value })
          : entry);
        saveLocalAddresses(locals);
      };
      row.querySelector('.p-lbl').addEventListener('change', saveLocalRow);
      row.querySelector('.p-addr').addEventListener('change', saveLocalRow);
      row.querySelector('.preset-pin').addEventListener('click', () => {
        const result = setAddressQuick(this._config, p, !p.quick);
        if (!result.ok) {
          this._editorFeedback(result.message, true);
          return;
        }
        this._editorFeedback(p.quick ? 'Removed from Quick Buttons.' : 'Pinned to Quick Buttons.', false);
        this._renderPresets();
      });
      row.querySelector('.p-del').addEventListener('click', () => {
        saveLocalAddresses(loadLocalAddresses().filter((entry) => entry.id !== p.localId));
        this._renderPresets();
      });
      row.appendChild(tag);
      list.appendChild(row);
    });

    if (!shown) {
      const empty = document.createElement('div');
      empty.className = 'hint';
      empty.textContent = query ? 'No saved addresses match that search.' : 'No saved addresses yet. Use + Add Address.';
      list.appendChild(empty);
    }
  }

  _syncValues() {
    const root = this.shadowRoot;
    const c = this._config;
    root.querySelectorAll('input.toggle-chk').forEach((chk) => {
      chk.checked = !!c[chk.dataset.key];
    });
    root.querySelectorAll('input[data-text]').forEach((inp) => {
      if (root.activeElement !== inp) inp.value = c[inp.dataset.text] || '';
    });
    root.querySelectorAll('select[data-select]').forEach((sel) => {
      sel.value = String(c[sel.dataset.select] ?? '');
    });
    const form = root.getElementById('entity-ha-form');
    if (form) {
      const data = {};
      ENTITY_KEYS.forEach((k) => {
        if (c[k]) data[k] = c[k];
      });
      form.data = data;
      if (this._hass) form.hass = this._hass;
    }
  }
}

if (!customElements.get('tessie-vehicle-card')) {
  customElements.define('tessie-vehicle-card', TessieVehicleCard);
}
if (!customElements.get('tessie-vehicle-card-editor')) {
  customElements.define('tessie-vehicle-card-editor', TessieVehicleCardEditor);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'tessie-vehicle-card')) {
  window.customCards.push({
    type: 'tessie-vehicle-card',
    name: 'Tessie Vehicle Card',
    description: 'Sleek dark-glass Tesla/Tessie vehicle card with customizable telemetry, controls, and built-in Send-to-Car navigation modal — 100% GUI editable.',
    preview: true,
    documentationURL: 'https://github.com/iBgeek/tessie-vehicle-card',
  });
}

console.info('%c TESSIE-VEHICLE-CARD %c v' + TESSIE_CARD_VERSION + ' ', 'color:#fff;background:#e82127;font-weight:700;padding:2px 6px;border-radius:4px 0 0 4px;', 'color:#e2e8f0;background:#0f172a;font-weight:600;padding:2px 6px;border-radius:0 4px 4px 0;');
