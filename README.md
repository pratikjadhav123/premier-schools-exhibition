# Premier Schools Exhibition - Landing Page

A fully responsive, accessible landing page for the Premier Schools Exhibition - Gurugram 2025.

![Premier Schools Exhibition](assets/images/og-image.jpg)

## 🎯 Project Overview

This landing page is built for the Premier Schools Exhibition, an education fair showcasing 30+ top schools in Gurugram. The page features:

- Hero section with enquiry form
- Statistics showcase
- Participating schools marquee animation
- School category cards
- Pre-schedule CTA section
- Exhibition highlights slider
- Responsive design for all devices

## 🚀 How to Run the Project

### Method 1: Direct Browser

Simply open `index.html` in any modern web browser.

### Method 2: With Live Server (Recommended)

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Method 3: Using Python HTTP Server

```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000
```

### Method 4: Using Node.js

```bash
npx serve .

# Then open the provided URL
```

## 🛠️ Development Setup

### Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)

### Installation

```bash
# Install dependencies
npm install

# Compile SCSS to CSS
npm run sass

# Watch for SCSS changes
npm run sass:watch

# Build minified CSS
npm run build
```

## 📁 Folder Structure

```
premier-schools-exhibition/
├── assets/
│   ├── css/
│   │   └── style.css          # Compiled CSS
│   ├── scss/
│   │   ├── partials/
│   │   │   ├── _variables.scss
│   │   │   ├── _mixins.scss
│   │   │   ├── _base.scss
│   │   │   ├── _header.scss
│   │   │   ├── _hero.scss
│   │   │   ├── _stats.scss
│   │   │   ├── _schools.scss
│   │   │   ├── _choose.scss
│   │   │   ├── _cta.scss
│   │   │   ├── _exhibition.scss
│   │   │   ├── _footer.scss
│   │   │   └── _modal.scss
│   │   └── style.scss         # Main SCSS entry
│   ├── js/
│   │   └── main.js            # JavaScript functionality
│   ├── images/
│   │   ├── hero/              # Hero section images
│   │   ├── schools/           # School logos
│   │   ├── choose/            # School category images
│   │   └── icons/             # SVG icons
│   └── fonts/                 # Custom fonts (if any)
├── index.html                 # Main HTML file
├── package.json               # npm configuration
└── README.md                  # This file
```

## ✅ Features Implemented

### HTML5 Semantic Structure

- Proper use of `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Meaningful heading hierarchy (h1 → h2 → h3)
- Form elements with proper labels
- Skip-to-content link for accessibility

### CSS/SCSS

- **BEM Naming Convention**: All classes follow Block__Element--Modifier pattern
- **SCSS Partials**: Organized into logical modules
- **CSS Variables**: Via SCSS variables for consistency
- **Responsive Design**: Mobile-first approach

### JavaScript Features

- **Form Validation**:
  - Required field validation
  - Phone number format (10 digits)
  - Email format validation
  - Inline error messages
  - Error styling with removal on correction
- **Sliders/Carousels**:
  - Choose School section: Grid on desktop, slider on mobile
  - Exhibition section: Full-width slider with navigation
  - Swipe/touch support
  - Keyboard navigation (Arrow keys)
  - Auto-play with pause on hover/focus
- **Marquee Animation**:
  - Continuous scroll for school logos
  - Alternating left-right and right-left rows
  - Pause on hover/focus
- **Mobile Navigation**:
  - Hamburger menu toggle
  - Smooth transitions
  - Escape key to close

### Accessibility (WCAG 2.2 AA)

- **ARIA Attributes**: Proper roles, labels, and descriptions
- **Focus Management**: Visible focus indicators, focus trapping in modals
- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Reader Support**: Proper announcements, live regions
- **Skip Links**: Skip-to-main-content link
- **Reduced Motion**: Respects `prefers-reduced-motion` preference
- **Color Contrast**: Meets WCAG AA standards

### Responsiveness

Tested and optimized for:

| Device | Width |
|--------|-------|
| Desktop Large | 1920px |
| Desktop | 1440px |
| Desktop Small | 1280px |
| Tablet Landscape | 1024px |
| Tablet Portrait | 768px |
| Mobile Large | 414px |
| Mobile Medium | 390px |
| Mobile Small | 375px |

### Browser Compatibility

- ✅ Chrome (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari (latest 2 versions)
- ✅ Edge (latest 2 versions)
- ✅ iOS Safari
- ✅ Android Chrome

## 📋 Validation Rules

### Form Fields

| Field | Validation | Error Message |
|-------|------------|---------------|
| Parent's Name | Required | "This field is required" |
| Phone Number | Required, 10 digits | "Please enter a valid 10-digit phone number" |
| Grade | Required (select) | "This field is required" |

### Validation Behavior

1. Validation triggers on blur (field loses focus)
2. Error clears on input/change
3. Form submit validates all fields
4. First error field receives focus on submit failure
5. Success modal appears on valid submission

## 🎨 Design Specifications

### Colors

- Primary: `#1e1b4b` (Deep Navy)
- Secondary: `#c4a052` (Gold)
- Accent: `#7c3aed` (Violet)
- Text: `#1f2937`
- Background: `#ffffff`

### Typography

- Headings: Poppins (Bold, Semi-Bold)
- Body: Inter (Regular, Medium)

## ⚠️ Assumptions Made

1. **Images**: Placeholder images are referenced; replace with actual assets
2. **School Logos**: 6 placeholder logos used for marquee animation
3. **Form Backend**: Form submission is mocked (frontend-only demo)
4. **Links**: Navigation links are placeholder (#)
5. **Fonts**: Google Fonts CDN is used for web fonts

## 🔧 Known Limitations

1. Form does not submit to actual backend (demo mode)
2. School logos need to be replaced with actual brand assets
3. Hero images need optimization for production
4. Some SCSS deprecation warnings for `darken()` function (non-breaking)

## 📊 Performance Optimizations

- Lazy loading for below-fold images
- Optimized CSS with minimal redundancy
- Efficient JavaScript with event delegation
- Debounced resize handlers
- Throttled scroll handlers

## 🧪 Testing Checklist

- [x] HTML W3C Validation
- [x] CSS W3C Validation
- [x] WCAG 2.2 AA Accessibility (axe DevTools)
- [x] Cross-browser testing
- [x] Responsive design testing
- [x] Form validation testing
- [x] Keyboard navigation testing
- [x] Screen reader testing

## 📝 Notes for Reviewers

- All interactive elements have visible focus states
- Animations respect `prefers-reduced-motion`
- Form validation is comprehensive with user-friendly messages
- SCSS is organized with clear separation of concerns
- JavaScript is modular and well-documented

---

**Built with ❤️ by Pratik**

*Assignment for SRV Media - Frontend Developer Position*
