# HOME BUILD LAB

Complete Home Design, Interior, Security, Smart Home & Construction Planning Studio.

## Current build

A dependency-free static website for Cloudflare Pages. The project is intentionally independent from any mobile, desktop, or operating-system application.

- Responsive workspace for desktop and mobile browsers.
- Starter templates: blank canvas, Type 36, 45, 54 and 70. Templates are optional starting points, never restrictions.
- Conceptual 2D room layout: add/remove rooms, rename, adjust position and proportions.
- Room labels estimate width, length and area from the plot dimensions.
- Interior, home security, smart home, utilities, outdoor and material catalogs.
- Project item list with editable quantity and estimated unit price.
- Browser-local autosave, JSON export and JSON import with basic schema validation.
- Import/export works without a server account; project data stays in the current browser unless the user exports or shares it.

## Run and deploy

This is a static site. No Node.js installation, package manager, build command, or framework is required.

For Cloudflare Pages connected to this GitHub repository:

- Production branch: `main`
- Framework preset: `None`
- Build command: leave empty
- Build output directory: `/`
- Root directory: `/`

The site is served from `index.html`.

## Material & Cost Lab

The site now includes an initial planning catalog covering indoor and outdoor finishes, ornaments, furniture and household equipment, daily and lump-sum labour, electrical materials and points, clean-water plumbing, wastewater/drainage, septic systems, and preliminary structural work. Catalog entries have indicative minimum/maximum ranges and units; selected entries can be added to the project RAB. The project also stores electrical voltage/system notes and separate plumbing-route notes. A CSV catalog export is available.

**Price integrity:** seeded ranges are planning placeholders, not live supplier quotations or verified current Palangka Raya market prices. The interface explicitly asks users to verify vendor, brand/specification, date, delivery and installation scope. Automatic always-current pricing is not enabled; it requires a reliable supplier/API integration and scheduled refresh. Users must replace indicative values with dated local quotations before relying on a budget.

## Current limitations — important

This is an early planning prototype, not a CAD/BIM or engineering application.

- The 2D plan is a percentage-based concept editor. Room dimensions shown in metres and square metres are estimates derived from plot dimensions; they are not yet verified wall-to-wall construction dimensions.
- There are not yet wall thickness, doors/windows, snapping, dimension annotations, multi-storey structural coordination, 3D walkthrough, or engineering calculations.
- Catalogs are planning placeholders, not a verified product/pricing database.
- RAB totals only include items and prices entered by the user. Labour, site preparation, taxes, delivery, waste, permits, contingencies and unlisted work must be added separately.
- Structural, electrical, plumbing, HVAC, fire-safety, accessibility and security designs must be checked by qualified local professionals and comply with applicable regulations.

## Next development milestones

1. Scale-aware 2D editor with explicit units, walls, doors, windows, snapping and measurement tools.
2. Room-specific furniture and equipment placement.
3. Multi-floor planning, elevation and 3D model/walkthrough.
4. Security and smart-home device placement, zones and automation scenarios.
5. Electrical, plumbing, HVAC, ventilation, drainage and energy planning.
6. Regional material/product database with source, date and confidence labels.
7. Quantity takeoff and detailed RAB with labour, overhead, tax, waste and contingency breakdowns.
8. Project version history and optional account-backed cloud sync with explicit user consent.
