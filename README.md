# Tessie Vehicle Card

A standalone Home Assistant Lovelace card for a Tesla shown through the Tessie integration. It uses a dark-glass layout, optional status tiles and controls, and a built-in Send-to-Car navigation dialog. The card is configured entirely in the visual editor.

## Screenshots

All screenshots use demo data.

### Compact view

A single-row layout with six tiles.

![Compact view with six tiles](docs/images/view-compact.png)

### Comfortable view

An expanded layout with twelve tiles and a footer showing range and odometer.

![Comfortable view with twelve tiles and footer](docs/images/view-comfortable.png)

### Minimal charging view

A four-tile layout showing charging status, battery, range, climate, and navigation.

![Minimal charging view with four tiles](docs/images/view-charging.png)

### Send-to-Car navigation

The navigation popup with Quick Buttons and the searchable Saved Addresses dropdown.

![Send-to-Car navigation popup with Quick Buttons and Saved Addresses](docs/images/modal-navigate.png)

## Features

- Dark-glass vehicle strip with logo, name, cable, location, and update pills
- Compact density sized like a dashboard strip, plus a more spacious Comfortable density
- 15 feature and tile toggles, including power, battery, range, lock, temperatures, sentry, climate, frunk, trunk, charge port, defrost, odometer, and navigation
- Optional confirmation prompts before unlock, frunk, and trunk actions
- 18 vehicle entity pickers, with Auto-Detect for common Tessie entity names
- Send-to-Car dialog with up to 10 Quick Buttons
- Optional one-tap send from a Quick Button
- Searchable Saved Addresses list with keyboard navigation, pin/unpin, and addresses saved in the browser
- Live editor counter: `X saved · Y / 10 Quick Buttons`

## Installation

### Marketplace

**Tessie Vehicle Card** is available in the Marketplace. Install it by searching for it:

1. Open Settings > Marketplace (HACS).
2. Search for **Tessie Vehicle Card**.
3. Open it and click **Download**.
4. Reload your browser.
5. If the resource is not added automatically, add `/hacsfiles/tessie-vehicle-card/tessie-vehicle-card.js` as a JavaScript module.

### Manual: add as a custom repository

1. Open HACS.
2. Open the menu and choose **Custom repositories**.
3. Add `https://github.com/iBgeek/tessie-vehicle-card` and set the category to **Dashboard**.
4. Install **Tessie Vehicle Card**.
5. If the resource is not added automatically, add `/hacsfiles/tessie-vehicle-card/tessie-vehicle-card.js` as a JavaScript module.

### Manual

1. Copy `tessie-vehicle-card.js` to `/config/www/tessie-vehicle-card/tessie-vehicle-card.js`.
2. Add a dashboard resource:

```yaml
url: /local/tessie-vehicle-card/tessie-vehicle-card.js
type: module
```

3. Add the card from the dashboard editor, or use the YAML below.

## Configuration

Open the card editor. It has five sections:

1. **General & Appearance** — vehicle name, brand tag, accent color, density, columns, logo, pills, and footer.
2. **Features & Tiles** — which status tiles and quick controls are shown. A tile whose entity is blank stays hidden.
3. **Action Safety Confirmations** — ask before unlock, frunk, or trunk.
4. **Vehicle Entities** — 18 entity pickers, plus Auto-Detect.
5. **Navigation (Send to Car)** — service, payload field, optional target entity, optional extra JSON, one-tap Quick Buttons, and saved addresses.

Quick Buttons always allow up to 10 pinned addresses. Unpinned addresses stay in the searchable Saved Addresses list.

### YAML example

```yaml
type: custom:tessie-vehicle-card
vehicle_name: My Tesla
brand_tag: Tesla · Tessie
accent_color: "#e82127"
density: compact
columns: auto
show_logo: true
show_cable_pill: true
show_location_pill: true
show_update_pill: true
show_brand_tag: true
show_footer: false
show_power: true
show_battery: true
show_range: false
show_lock: true
show_inside_temp: true
show_outside_temp: false
show_sentry: true
show_climate: false
show_frunk: false
show_trunk: false
show_charge_port: false
show_defrost: false
show_odometer: false
show_navigation: true
confirm_unlock: true
confirm_frunk: true
confirm_trunk: true
cable_entity: binary_sensor.my_tesla_charge_cable
charging_entity: binary_sensor.my_tesla_charging
charger_power_entity: sensor.my_tesla_charger_power
battery_entity: sensor.my_tesla_battery
range_entity: sensor.my_tesla_battery_range
location_entity: device_tracker.my_tesla_location
lock_entity: lock.my_tesla_lock
inside_temp_entity: sensor.my_tesla_inside_temperature
outside_temp_entity: sensor.my_tesla_outside_temperature
sentry_entity: switch.my_tesla_sentry_mode
climate_entity: climate.my_tesla_climate
frunk_entity: cover.my_tesla_frunk
trunk_entity: cover.my_tesla_trunk
charge_port_entity: cover.my_tesla_charge_port
defrost_entity: switch.my_tesla_defrost
odometer_entity: sensor.my_tesla_odometer
update_entity: update.my_tesla_update
destination_entity: sensor.my_tesla_destination
nav_service: rest_command.tessie_share
nav_payload_key: value
nav_presets:
  - label: Home
    address: 100 Main St, Example City
    quick: true
  - label: Work
    address: 200 Market St, Example City
    quick: true
  - label: Library
    address: 600 Library Rd, Example City
    quick: false
```

Replace the example entities with the entities from your own Tessie vehicle.

## Send to Car

The navigation tile opens a dialog for sending a destination to the car.

- **Quick Buttons** show up to 10 pinned addresses. By default a Quick Button fills the destination and focuses Send. Turn on **Quick Buttons Send Immediately** to send on the first tap.
- **Saved Addresses** is a searchable dropdown. Filter by label or address, move with the keyboard, and pin or unpin an address.
- **Save Address** stores an address in this browser. Saved addresses can be pinned to Quick Buttons until 10 are pinned.
- The destination is sent with the configured service. The default is `rest_command.tessie_share`, with the destination in the `value` field. Set a target entity or extra JSON only if your service needs them.

### Set up the rest_command service

The card does not include the `rest_command.tessie_share` service, and the Tessie integration does not create it. Add it to your `configuration.yaml` so the dialog can send destinations.

The service calls the Tessie API share command, `POST https://api.tessie.com/{vin}/command/share`, which sends an address, coordinates, or a video URL to the vehicle. The destination goes in the `value` query parameter.

In `secrets.yaml`, store your Tessie API token with the word `Bearer` in front of it:

```yaml
tessie_token: "Bearer YOUR_TESSIE_TOKEN"
```

In `configuration.yaml`:

```yaml
rest_command:
  tessie_share:
    url: "https://api.tessie.com/YOUR_VIN/command/share?value={{ value | urlencode }}"
    method: post
    skip_url_encoding: true
    headers:
      Authorization: !secret tessie_token
```

Replace `YOUR_VIN` with your vehicle's VIN, then restart Home Assistant.

The card sends the destination as service data under the name set in **Destination Payload Field**, which is `value` by default. That is the `value` used in the URL above. If you change the payload field name in the editor, use the same name in the template.

To use a different service name, change the name in `configuration.yaml` and set **Service (domain.service)** in the card editor's **Navigation (Send to Car)** section to match, for example `rest_command.my_share`.

## License

MIT. See [LICENSE](LICENSE).
