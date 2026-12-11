# Responsive Product Pricing Cards

A modern, responsive SaaS pricing card component built with HTML5, CSS3, and vanilla JavaScript featuring an interactive Monthly/Yearly billing toggle, smooth hover transitions, and angled badge ribbons.

## Features

- **Interactive Billing Toggle:** Switch smoothly between **Monthly** and **Yearly** billing cycles with animated price transitions, active label states, and dynamic annual billing calculations (20% discount applied).
- **Modern SaaS Card Design:** Three-tier layout (*Starter*, *Pro*, and *Scale*) with a visually emphasized featured tier, dark-mode surface hierarchy, and clear feature checklists.
- **CSS Transitions & Hover Effects:** Smooth vertical card lift (`translateY`), subtle scale elevation on hover, and tactile button feedback using cubic-bezier transitions.
- **Angled Badge Ribbons:** Corner badge ribbons (**Most Popular** and **Best Value**) styled with CSS `transform: rotate(35deg)` and clipped cleanly within each card container.
- **Responsive Layout:** Adapts seamlessly from a 3-column desktop grid to a single-column stacked layout on mobile and tablet screens.

## Tech Stack

- **HTML5** — Semantic `<section>` and `<article>` structure with `data-*` attributes for pricing states
- **CSS3** — CSS Grid, Flexbox, custom properties, `transform` hover effects, and keyframe/transition animations
- **JavaScript (ES6+)** — DOM manipulation and event handling for dynamic billing state updates

## Project Structure

```text
responsive-pricing-cards/
├── index.html   # Pricing section markup, toggle switch, and tier cards
├── style.css    # Dark-mode theme, ribbons, hover transitions, and media queries
├── script.js    # Monthly/Yearly billing switch logic and price animation
└── README.md    # Project documentation