# DevKit Suite

A unified multi-tool web application built with pure HTML, CSS, and JavaScript — no frameworks, no build steps, no dependencies beyond a browser.

Five beginner JavaScript projects refactored and merged into a single polished application with a shared design system, responsive layout, and smooth navigation.

---

## Live Preview

Open `index.html` in any modern browser. No server required.

---

## Tools Included

| Tool | Description |
|---|---|
| **Palindrome Checker** | Detects whether a string reads identically forwards and backwards, ignoring case, spaces, and punctuation |
| **Roman Numeral Converter** | Converts any integer from 1 to 3999 into its classical Roman numeral representation |
| **US Phone Validator** | Validates whether a phone number matches any accepted United States format using a regex |
| **Cash Register** | Simulates a cash register — accepts a payment amount, calculates exact change, and tracks remaining denominations in the drawer |
| **RPG Creature Search** | Fetches creature data from the FreeCodeCamp RPG Creature API and displays stats, types, weight, height, and animated stat bars |

---

## Project Structure

```
devtools-suite/
├── index.html   # Markup for all pages and the navigation shell
├── styles.css   # Global design system and all component styles
├── app.js       # Navigation logic and all five tool implementations
└── README.md
```

All five tools share a single HTML file, a single stylesheet, and a single script — with each tool scoped in its own IIFE inside `app.js`.

---

## Features

- **Single-page application** — navigation switches visible sections without any page reload
- **Shared design system** — CSS custom properties for colors, spacing, typography, and radius used consistently across all components
- **Responsive layout** — hamburger menu on mobile, fluid grid on the home page, stacked columns for the cash register drawer
- **Animated transitions** — `fadeSlide` keyframe animation plays on every page switch; stat bars animate on creature load
- **Result state styling** — result boxes change color (green / red / amber) based on success, error, or warning status
- **Keyboard support** — pressing Enter in any input triggers its corresponding action
- **No build tools** — plain HTML, CSS, and JS; works offline except for the Creature Search tool (requires API access) and the Font Awesome / Google Fonts CDN links

---

## Getting Started

1. Download or clone the repository
2. Open `index.html` in a browser

## API Reference

The Creature Search tool uses the public FreeCodeCamp RPG Creature API.

```
GET https://rpg-creature-api.freecodecamp.rocks/api/creature/:nameOrId
```

No authentication required. Accepts a creature name (e.g. `Pyrolynx`) or numeric ID (e.g. `25`).
