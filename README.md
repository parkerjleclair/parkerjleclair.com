# Parker J. LeClair | Geology & GIS Portfolio

[**Visit parkerjleclair.com**](https://parkerjleclair.com) · [Projects](https://parkerjleclair.com/projects/) · [University of Arizona GIST Coursework](https://parkerjleclair.com/uagist/) · [GitHub Profile](https://github.com/parkerjleclair)

## About

I'm a geologist and graduate student pursuing an M.S. in Geographic Information Systems Technology at the University of Arizona. I earned my B.A. in Geology from SUNY Plattsburgh in 2024. My work and interests combine field geology, environmental science, remote sensing, cartography, and geospatial analysis.

This repository contains the source code for my personal portfolio website, **[parkerjleclair.com](https://parkerjleclair.com)**. It presents selected professional, independent, and academic projects, including coursework completed for GIST 604A and GIST 604B.

## Featured Work

- **[Adirondack Landslide Monitoring](https://parkerjleclair.com/projects/adk-landslides/)** — Mapping and monitoring landslides in the Adirondack High Peaks using satellite imagery, remote sensing, and GIS.
- **[Oak Hill Minimum Elevation Surface Model](https://parkerjleclair.com/projects/oak-hill/)** — Elevation-surface analysis for an active mine using repeated survey and terrain datasets.
- **[Wedding Trail Map](https://parkerjleclair.com/projects/wedding-trail-map/)** — Custom trail cartography created in QGIS.
- **[GIST 604A: Cartography](https://parkerjleclair.com/uagist/gist604a/)** — Adirondack Park bedrock geology final map and weekly cartographic exercises.
- **[GIST 604B: Open Source GIS](https://parkerjleclair.com/uagist/gist604b/)** — Coursework using QGIS, Python, GeoPandas, Rasterio, PostgreSQL/PostGIS, OpenStreetMap, and Leaflet.

### GIST 604B Module Repositories

| Module | Project | Repository |
| --- | --- | --- |
| 2 | QGIS Desktop GIS | [gist-604b-assignment2](https://github.com/parkerjleclair/gist-604b-assignment2) |
| 3 | Python for GIS | [gist604b-python-fa26](https://github.com/parkerjleclair/gist604b-python-fa26) |
| 4 | PostgreSQL and PostGIS | [gist604b-postgis-fa26](https://github.com/parkerjleclair/gist604b-postgis-fa26) |
| 5 | OpenStreetMap and PostGIS | [gist604b-osm-postgis-fa26](https://github.com/parkerjleclair/gist604b-osm-postgis-fa26) |
| 6 | WebGIS with Leaflet | [gist604b-webgis-leaflet-fa26](https://github.com/parkerjleclair/gist604b-webgis-leaflet-fa26) |

The [interactive Adirondack Road–Freshwater Proximity Inventory](https://parkerjleclair.github.io/gist604b-webgis-leaflet-fa26/) is published separately as part of Module 6.

## Website Technology

- **Eleventy (11ty)** for generating static pages from reusable Nunjucks templates
- **HTML, CSS, and JavaScript** for layouts, responsive navigation, and page interactions
- **HTML5 UP Prologue** as a design foundation, with custom styling and shared components
- **GitHub Actions and GitHub Pages** for automated builds and deployment
- **Custom domain:** [parkerjleclair.com](https://parkerjleclair.com)

The site is being consolidated into shared Eleventy templates. Some existing pages remain in their original HTML format and are copied into the generated site to preserve their established URLs and functionality.

## Local Development

Requires a compatible version of **Node.js** and **npm**.

```bash
git clone https://github.com/parkerjleclair/parkerjleclair.com.git
cd parkerjleclair.com
npm ci
npm start
```

The development server is configured to request **http://localhost:8083/**; use the address displayed in the terminal if that port is unavailable.

To generate the production website locally:

```bash
npm run build
```

Eleventy writes the generated site to **`_site/`**. The build includes passthrough copies of existing static assets and legacy pages. The `_site/` directory and `node_modules/` are excluded from version control.

## Repository Structure

```text
.
├── src/                     # Eleventy pages and shared Nunjucks templates
│   └── _includes/           # Shared layouts and navigation components
├── assets/                  # Images, CSS, JavaScript, and other static assets
├── projects/                # Existing individual project pages
├── uagist/                  # Existing GIST coursework content
├── contact/                 # Contact and resume page
├── scripts/                 # Build-support utilities
├── eleventy.config.cjs      # Eleventy build and passthrough configuration
├── package.json             # Dependencies and local commands
├── .github/workflows/       # GitHub Pages deployment workflow
└── CNAME                    # Custom-domain configuration
```

## Deployment

Changes pushed to `main` trigger the GitHub Actions workflow, which installs dependencies, builds the Eleventy site, verifies required pages, and deploys the generated `_site/` directory to GitHub Pages.

## Attribution

The site incorporates design elements adapted from **[Prologue by HTML5 UP](https://html5up.net/prologue)**, distributed under the [Creative Commons Attribution 3.0 license](https://html5up.net/license). Other project datasets, maps, and imagery retain their respective source attributions.

---

© 2026 Parker J. LeClair
