# Asset credits

Only CC0 assets and original work are used.

## Surface scan (CC0)

[Poly Haven](https://polyhaven.com/license) provides this asset under CC0. The source
files are in `texture-sources/`; the compressed texture in `public/textures/`.

- [Asphalt 02](https://polyhaven.com/a/asphalt_02) by Rob Tuytel: grit in the floor

## Sound

All sounds (ventilation, tunnel rumble, lamp hum, trains, door signal, the bus's motor and
tyres) are synthesised in code.

## Original work (MIT, this project)

Drawn or modelled in code for this project, with no photographs or copied artwork:

- the station architecture, trains (after the Alstom Metropolis 98B), track and fittings;
- every sign, pictogram, the "M1" mark, the line diagram and the station-name strip
  (generic system fonts, not the operator's typefaces or Wojciech Fangor's lettering);
- the posters and their invented advertisers, the newspaper "Poranek Miejski", the ticket;
- the end-wall mosaic;
- Wilanowska: the floor pattern, wall tiles, violet panels standing in for the artworks (not
  reproduced), signs, gates, kiosk fronts, cash machines and fittings, all drawn in code. The
  kiosk names (Hubiz, 1 Minute) and cash machine brands (Euronet, Planet Cash) are taken from
  OpenStreetMap (© OpenStreetMap contributors, ODbL) and written in plain lettering without
  any logo;
- the ticket halls: green wall tiles, roller shutters and every texture in `src/fabric.ts` are
  drawn in code. The shop names are the real tenants listed in OpenStreetMap
  (© OpenStreetMap contributors, ODbL), written in plain lettering without any logo.

- Młociny: the platform hall, the pavilions and their gates, the signs, and the street round
  the station (buildings, roads, canopies, shelters, trees, lamps and furniture, the stop pole
  of stand 04), all modelled in code; the layout comes from OpenStreetMap (below).
- Bus 250: the bus (a generic 12 m low-floor bus in Warsaw's yellow and red, modelled in code
  after photographs without any maker's shapes, badges or logos; its displays and passenger
  screen drawn in code), its ride, and the streets along the route (buildings, roofs, roads,
  woods, the cemetery, fences, lamps, stop poles with generic plates), all generated in code
  from OpenStreetMap (below). Since part 3: the kerbs, markings, stop shelters, lamps, guard
  rails, pines (`src/street.ts`, `src/route.ts`), the houses' windows, doors, roofs and
  chimneys, the shop fronts with blank sign bands, the front fences, thujas and garden
  trees, and the concrete poles with their lines, with the plaster, fence-bar and mesh textures drawn on canvases in code; the
  invented relief of the ground (`src/terrain.ts`). Photos of Łomianki on Wikimedia Commons
  (RESEARCH.md) were only looked at for the kinds of houses and fences; nothing of them is
  reproduced.
- The bus loop at Kołłątaja in Łomianki (`src/loop.ts`): platforms, glass shelters, bike
  racks, beds, lamps and spruces, modelled in code; the lanes and stop positions come from
  OpenStreetMap, the rest is laid out by eye after the photos in the Łomianki town news
  article about the loop (29 July 2025), which were only looked at; nothing of them is
  reproduced. The town's coat of arms on the real shelters is replaced by a plain shield.

## Map data (ODbL)

`public/mlociny-area.json` is derived from OpenStreetMap data, © OpenStreetMap contributors,
available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/)
(see [openstreetmap.org/copyright](https://www.openstreetmap.org/copyright)). That derived
file is likewise available under the ODbL 1.0. It was made by `scripts/osm/mloarea.py` from
the answer to `scripts/osm/mlociny-area.overpassql` (queried 14 Dec 2026); the scripts are
part of this project (MIT). The street scene drawn from it (heights, facades and surfaces are
generic) is a produced work.

`public/route-250.json` is derived from OpenStreetMap data in the same way (© OpenStreetMap
contributors, ODbL 1.0) and is likewise available under the ODbL 1.0. It was made by
`scripts/osm/route250.py` from the route relations 4037460 and 8851977 (bus line 250, from
api.openstreetmap.org, 15 Dec 2026) and from the answers to
`scripts/osm/route-250-box.overpassql` for the boxes printed by `scripts/osm/routeboxes.py`
(queried 15 Dec 2026 through the maps.mail.ru Overpass mirror). The streets drawn from it
along the bus ride are a produced work.

Photographs listed in RESEARCH.md were used only as visual reference and are not included.
