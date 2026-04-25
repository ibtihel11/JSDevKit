# DevKit Suite

A unified multi-tool web application built with pure HTML, CSS, and JavaScript — no frameworks, no build steps, no dependencies beyond a browser.

Six beginner JavaScript projects refactored and merged into a single polished application with a shared design system, responsive layout, and smooth navigation.

<img width="1858" height="973" alt="image" src="https://github.com/user-attachments/assets/ee786c85-2aa4-4701-9940-d122a79aa53a" />


---

## Live Preview

Open `index.html` in any modern browser. No server required.

---

## Changelog

**v1.1** — Added Code Warrior Platformer game  
**v1.0** — Initial release with five utility tools

---

## Tools Included

| Tool | Description |
|---|---|
| **Palindrome Checker** | Detects whether a string reads identically forwards and backwards, ignoring case, spaces, and punctuation |
| **Roman Numeral Converter** | Converts any integer from 1 to 3999 into its classical Roman numeral representation |
| **US Phone Validator** | Validates whether a phone number matches any accepted United States format using a regex |
| **Cash Register** | Simulates a cash register — accepts a payment amount, calculates exact change, and tracks remaining denominations in the drawer |
| **RPG Creature Search** | Fetches creature data from the FreeCodeCamp RPG Creature API and displays stats, types, weight, height, and animated stat bars |
| **Code Warrior Platformer** | A canvas-based side-scrolling platformer — move with arrow keys, jump with spacebar, and reach three yellow checkpoints to win |

---

## Project Structure

```
devtools-suite/
├── index.html   # Markup for all pages and the navigation shell
├── styles.css   # Global design system and all component styles
├── app.js       # Navigation logic and all five utility tool implementations
├── game.js      # Platformer game logic (player, platforms, checkpoints, animation loop)
└── README.md
```

All six tools share a single HTML file and stylesheet. The five utility tools are scoped in IIFEs inside `app.js`; the game lives in its own `game.js` to keep the animation loop and canvas logic isolated.

---

## Features

- **Single-page application** — navigation switches visible sections without any page reload
- **Shared design system** — CSS custom properties for colors, spacing, typography, and radius used consistently across all components
- **Responsive layout** — hamburger menu on mobile, fluid grid on the home page, stacked columns for the cash register drawer
- **Animated transitions** — `fadeSlide` keyframe animation plays on every page switch; stat bars animate on creature load
- **Result state styling** — result boxes change color (green / red / amber) based on success, error, or warning status
- **Keyboard support** — pressing Enter in any input triggers its corresponding action
- **Canvas platformer** — OOP-based game with gravity, platform collision detection, scrolling camera, and three sequential checkpoints
- **Game state management** — keyboard listeners are gated so arrow keys only move the player when the game is active; navigating away pauses and resets the game cleanly
- **No build tools** — plain HTML, CSS, and JS; works offline except for the Creature Search tool (requires API access) and the Font Awesome / Google Fonts CDN links

---

## Getting Started

1. Download or clone the repository
2. Open `index.html` in a browser

---

## API Reference

The Creature Search tool uses the public FreeCodeCamp RPG Creature API.
