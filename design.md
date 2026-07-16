# Degen Pepe Inu - Design System

## Overview
This document outlines the design system, aesthetics, typography, color palette, and micro-animations implemented for the "Degen Pepe Inu" presale website. The overall aesthetic leverages a **Neo-brutalism** style combined with a bright, cartoonish, meme-culture aesthetic.

## Typography
The project uses the Google Font **"Outfit"** exclusively for all text elements.
- **Font Weight**: Predominantly bold (`900`) for headers, buttons, labels, and text to emphasize the punchy, loud nature of meme coin sites.
- **Headers (`<h1>`, `<h2>`)**: Rendered in uppercase, highly weighted with a solid aesthetic.
- **Text styling**: Occasional text-shadows (like the logo) are utilized for high contrast and visual pop.

## Color Palette
The color scheme is designed to be vibrant, eye-catching, and slightly chaotic—perfect for the "degen" web3 ecosystem.

### Base Colors
- **Background Yellow (Body)**: `#f4efc6` (Pale yellow/cream providing a slightly dirty, vintage contrast)
- **Deep Black (Borders/Shadows)**: `#000000` (Used heavily for borders and solid drop-shadows)
- **Stark White (Cards/Active states)**: `#ffffff`

### Accent Colors (Navigation & Buttons)
- **Marquee Pink**: `#ff66ff` (Bright magenta)
- **About Link**: `#ff9999` (Light coral/pink)
- **Stake Link**: `#ffcc00` (Golden yellow)
- **Tokenomics Link**: `#ffb3ff` (Soft pink)
- **Roadmap Link**: `#ff6666` (Salmon red)
- **FAQ Link**: `#66ffb3` (Mint green)
- **Swap Link**: `#66ccff` (Cyan blue)
- **Primary CTA (Connect Wallet)**: `#ff6600` (Bright orange)

### Widget Accents
- **Timer pill**: `#e6ff99` (Lime yellow)
- **Exchange rate pill**: `#ffb366` (Orange-yellow)

## Visual Architecture & UI Tokens
### Neo-brutalism Shapes
The core design language relies on thick, unforgiving borders and hard, unblurred shadows.
- **Border**: `3px solid black` or `4px solid black`
- **Box Shadow**: `3px 3px 0px black` or `6px 6px 0px black` (No blur radius)
- **Border Radius**: Varies from `10px` to `20px` to keep a slightly bubbly/rounded cartoon feel, contrasting with the harsh shadows.

### Interactive Elements (Buttons & Links)
- **Idle State**: Solid colors with heavy borders and shadows.
- **Active State (`:active`)**: The shadow reduces to `0px 0px 0px black` and the element translates down and to the right (`translate(3px, 3px)`), mimicking a physical, clunky button press.

## Micro-Animations
The site utilizes CSS keyframes heavily to create a dynamic, living interface that feels like an interactive meme or game.

1. **Infinite Marquee (`@keyframes scroll`)**:
   - A continuously scrolling banner at the top of the page running infinitely over 15 seconds, broadcasting hype keywords.
2. **Driving Scenery Pan (`@keyframes pan`)**:
   - Background scenery elements (desert plants, palm trees, road signs) pan horizontally from right to left (`transform: translateX(-50%)`) over a 10-second infinite loop, giving the illusion of forward motion.
3. **Vehicle Suspension Bobbing (`@keyframes bob`)**:
   - The primary illustration (the meme truck) continuously bobs up and down (translating Y-axis by 10px) on a fast 0.5s alternating ease-in-out loop to simulate off-roading physics.
4. **Sun Rotation (`@keyframes rotate`)**:
   - The cartoon sun in the background rotates continuously `360deg` over 20 seconds.

## Structural Layout
- **Navigation**: Flexbox row with spaced-out pill-shaped links.
- **Main Content**: Split 50/50 flex layout.
  - *Left*: Hero text and a striped funding progress bar.
  - *Right*: The primary conversion area—a thick-bordered presale container module simulating a swap/purchase interface.
- **Footer Animation Container**: Absolute positioning container placed over the bottom of the viewport housing the layered animations (sun -> scenery -> truck).
