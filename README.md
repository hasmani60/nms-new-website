# NatureMark Systems Website

A modern, compartmentalized website for NatureMark Systems - a sustainability technology company.

## Project Structure

```
naturemark-website/
├── index.html              # Main entry point
├── css/
│   ├── variables.css       # CSS custom properties & base styles
│   ├── components.css      # Reusable component styles (buttons, cards, forms)
│   ├── layout.css          # Layout styles (header, footer, sections, grids)
│   ├── pages.css           # Page-specific styles
│   └── main.css            # Main import file (optional for bundling)
├── js/
│   ├── utils/
│   │   ├── state.js        # App state management
│   │   ├── icons.js        # SVG icons and logos
│   │   └── data.js         # Static data (team members, FAQs, etc.)
│   ├── components/
│   │   ├── Header.js       # Header navigation component
│   │   ├── Footer.js       # Footer component
│   │   ├── TeamCarousel.js # Team member carousel
│   │   └── FAQ.js          # FAQ accordion component
│   ├── pages/
│   │   ├── HomePage.js     # Home page
│   │   ├── AboutPage.js    # About Us page
│   │   ├── ProductsPage.js # Products listing page
│   │   ├── Sustain360Page.js # Sustain360 product page
│   │   ├── ArborTagPage.js # ArborTag product page
│   │   └── ContactPage.js  # Contact page
│   └── app.js              # Main application (routing & rendering)
└── images/                 # Image assets (add your images here)
```

## Features

- **Compartmentalized Architecture**: Clean separation of concerns with organized files
- **SPA-like Navigation**: Client-side routing without page reloads
- **Reusable Components**: Header, Footer, FAQ, Team Carousel
- **CSS Variables**: Easy theme customization
- **No Build Required**: Pure HTML, CSS, and JavaScript - just open in browser

## Pages

1. **Home** - Company overview, products, testimonials, clients
2. **About Us** - Company story, mission, team members
3. **Products** - Product listing with Sustain360 and ArborTag
4. **Sustain360** - Carbon intelligence platform details
5. **ArborTag** - Tree monitoring solution details
6. **Contact** - Contact form, FAQ, ways to connect

## Getting Started

1. Clone or download this project
2. Add your images to the `images/` folder
3. Open `index.html` in a browser

### Required Images

The website expects these images in the `images/` folder:

**Home Page:**
- `hero-bg.jpg`
- `about-illustration.png`
- `logo-iiswbm.png`, `logo-cii.png`
- `product-sustain360.jpg`, `product-arbortag.jpg`
- `testimonial-person.jpg`
- `client-1.png` through `client-8.png`

**About Page:**
- `illustration-team-1.png`, `illustration-team-2.png`
- `video-thumbnail.jpg`
- `team-ali-abbas.jpg`, `team-shivakiran.jpg`, `team-saif.jpg`, `team-deepak.jpg`

**Products Pages:**
- `sustain360-preview.jpg`, `arbortag-preview.jpg`
- `sustain360-icon.png`, `arbortag-icon.png`
- Various section images

**Contact Page:**
- `connect-partner.jpg`, `connect-press.jpg`, `connect-social.jpg`

## Customization

### Colors
Edit `css/variables.css` to change the color scheme:
```css
:root {
    --primary-green: #1B4332;
    --dark-green: #0D2818;
    --light-green: #2D6A4F;
    --accent-green: #40916C;
    /* ... more colors */
}
```

### Content
Edit `js/utils/data.js` to update:
- Team members
- FAQ content
- Product features and results

### Components
Each component is self-contained in its own file for easy modification.

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge)

## License

© 2025 NatureMark Systems. All Rights Reserved.
