# Forge Fitness — Gym Website

A dark, high-energy gym website with a filterable class schedule, BMI calculator, monthly/yearly membership toggle and free-trial signup — HTML, CSS and vanilla JavaScript, no dependencies.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=flat)](https://bgp0.github.io/gym-fitness-website/) ![No dependencies](https://img.shields.io/badge/dependencies-none-blue?style=flat)

![Forge Fitness homepage screenshot](screenshot.png)

## Live demo

**https://bgp0.github.io/gym-fitness-website/**

## Overview

Forge Fitness is a fictional strength-focused gym. The page is built around conversion: programme cards explain the training styles, a weekly class schedule can be filtered by discipline, a BMI calculator gives visitors an immediate health snapshot, membership plans toggle between monthly and yearly pricing, and a free-trial form ("your first week is on us") captures signups with validation. A skip-to-content link, live regions and labelled controls keep the dark, volt-accented design accessible.

## Features

- **Programme cards** — Strength, Cardio & Conditioning, Mind & Body and Personal Coaching
- **Filterable class schedule** — weekly timetable filtered by All / Strength / Cardio / Mind & Body; rows show/hide instantly with an updated results announcement
- **BMI calculator** — height (cm) and weight (kg) with range validation (50–300 cm, 10–500 kg), computed BMI to one decimal and a category message using the standard 18.5 / 25 / 30 thresholds
- **Membership plans** — Starter, Forge Pro and Coaching+ with a monthly/yearly billing toggle that swaps every price and period label and explains the yearly saving ("about two months free")
- **Free-trial form** — name, email and goal with per-field validation and an on-page confirmation
- **Accessibility** — skip link, focus states, ARIA live regions for dynamic results
- **Fully responsive** — layouts adapt at 960px and 720px breakpoints with a mobile menu toggle
- **Zero external dependencies** — no frameworks, CDNs, web fonts or stock photos; every visual is hand-written CSS gradients/shapes or inline SVG, so the page works completely offline
- **Accessible touches** — semantic landmarks, labelled form fields, visible focus states and ARIA attributes on interactive controls

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic, single page) |
| Styling | CSS3 — custom properties (design tokens), Grid, Flexbox, gradients, media queries |
| Behaviour | Vanilla JavaScript (ES5/ES6, no libraries) |
| Hosting | GitHub Pages (static, `main` branch) |

## How it was built

- **Schedule filtering** — filter buttons carry a category key; `applyFilter()` walks the timetable rows' `data-category` attributes and toggles visibility, keeping the active button state in sync
- **Validated BMI maths** — each field is range-checked by `validateBmiField()` with inline error text before `weight / height²` is computed and categorised by `bmiCategoryFor()`
- **Billing toggle** — prices and periods are stored in `data-monthly` / `data-yearly` attributes, so one click rewrites all plan cards consistently
- **Dark athletic theme** — charcoal surfaces with a volt-lime accent, defined as CSS variables

Design tokens (colours, radius, shadows) live as CSS custom properties in `:root` at the top of `css/style.css`, so the whole theme can be re-skinned by editing a handful of variables. Layout is built with CSS Grid for card collections and Flexbox for navigation and rows, collapsing at the breakpoints listed above. All JavaScript is wrapped in an IIFE / module scope in `js/main.js`, queries the DOM once, and attaches event listeners — there is no build step, bundler or transpiler.

## Project structure

```
gym-fitness-website/
├── index.html        # Page markup, sections and inline SVG/CSS artwork
├── css/
│   └── style.css     # Design tokens, layout, components, responsive breakpoints
├── js/
│   └── main.js       # Schedule filter, BMI calculator, billing toggle, trial form
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md         # This file
```

## Getting started

No installation or build step is required.

```bash
git clone https://github.com/bgp0/gym-fitness-website.git
cd gym-fitness-website

# Option 1: open the file directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: serve it locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Usage

1. Filter the weekly schedule by training style to find a class.
2. Enter height and weight in the BMI calculator for an instant result and category.
3. Toggle membership billing between monthly and yearly, then claim the free trial week via the form.

## Roadmap

- [ ] Class booking with capacity and waitlists
- [ ] Member login with workout tracking
- [ ] Trainer profiles with PT session booking
- [ ] Nutrition plans and progress-photo uploads

## License

Released under the [MIT License](https://opensource.org/licenses/MIT) — free to use, copy and adapt with attribution.

## Disclaimer

Forge Fitness is a **fictional brand** created for portfolio/demo purposes. All names, prices, statistics and contact details are invented, and forms on the page run entirely in the browser — no data is sent to or stored on any server.
