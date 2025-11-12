# **App Name**: Dubai Gold District - Revitalized

## Core Features:

- Gold Rate Ticker: Display live gold rates in a top utility bar.
- Hero Carousel: Implement a full-bleed image carousel with title, subcopy, and CTA.
- Shop Highlights: Showcase bespoke jewellery, exclusive gold collections, and diamonds & gemstones.
- Instagram Gallery: Create a square tile gallery of Instagram images with a link to the Instagram page.
- Newsletter Signup: Implement a newsletter signup form with email validation and success/error states.
- Smooth Scrolling: Integrate smooth scrolling with Lenis or equivalent.
- Stats Count-Up: Animate the KPIs count-up on scroll into view.

## Style Guidelines:

- Primary color: Gold (#D6B36A) for brand consistency and highlighting key elements.
- Background color: Dark charcoal (#0C1218), desaturated hue of the primary, creates contrast and emphasizes content.
- Accent color: A lighter gold (#E8D7A8), an analogous color, differentiates UI elements, such as button hovers.
- Font: The site's existing brand fonts should be used for headings and body text.
- Note: currently only Google Fonts are supported.
- lucide-react icons are used.
- Use CSS variables for theme tokens: --color-bg:#0c1218; --color-bg-2:#111723; --color-text:#e9eef5; --color-muted:#9aa7b5; --color-gold:#d6b36a; --color-gold-200:#e8d7a8; --rad:20px; --shadow:0 10px 30px rgba(0,0,0,.25).
- Implement subtle shimmer effects (linear-gradient) for gold accents with low opacity.
- Cards (What’s On & Shops): on enter scale 0.98→1 with fade; on hover shadow elevate, gold border fade-in, image zoom 1.03, caption slide-up 6px; arrow buttons rotate −90°→0° on hover.