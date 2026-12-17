# ADITYA — Video Editor & Visual Storyteller

<p align="center">
  <strong>A minimal, cinematic portfolio website for showcasing video editing, cinematography, motion, and visual storytelling work.</strong>
</p>

<p align="center">
  <a href="https://adithybommanahalli-ui.github.io/Portfolio-/">Live Portfolio</a>
  ·
  <a href="https://github.com/adithybommanahalli-ui/Portfolio-">Source Code</a>
</p>

## Illustrated walkthrough

[![Play a project without leaving the portfolio](docs/walkthrough.gif)](https://raw.githubusercontent.com/adithybommanahalli-ui/Portfolio-/main/docs/walkthrough.mp4)

[Download the 12-second video with sound (MP4)](https://raw.githubusercontent.com/adithybommanahalli-ui/Portfolio-/main/docs/walkthrough.mp4)

## Overview

This repository contains my personal creative portfolio website, designed around a **cinematic dark interface** with visual references to professional post-production software.

The site presents selected video work, my creative process, software and editing skills, background, and contact information in a single-page experience.

The design intentionally avoids heavy frameworks and build tooling. It is built with **HTML, CSS, and vanilla JavaScript**, keeping the portfolio lightweight, editable, and easy to deploy as a static website.

## What the Portfolio Showcases

- Video editing and post-production work
- Documentary projects
- Promotional and client videos
- Sports edits
- Motion graphics and visual effects
- Videography and cinematography
- Creative process from research to final delivery
- Editing software and technical skills
- Professional contact information

## Design Direction

The visual language is built around a **minimal brutalist + cinematic aesthetic** with inspiration from professional editing environments such as Adobe After Effects.

### Core design principles

- Dark, high-contrast interface
- Large editorial typography
- Grid-based layouts
- Generous negative space
- Monospace technical labels mixed with modern display typography
- Subtle motion and scroll-based reveals
- Film-grain texture
- Timeline-inspired visual elements
- Professional presentation over unnecessary decoration

The hero section includes an **After Effects-inspired composition panel** with a preview area, timeline, layers, render progress, waveform, and Bezier curve to establish the editing-focused identity of the site.

## Features

### 🎬 Selected Work

The portfolio dynamically builds the work grid from a JavaScript video data collection.

Each project includes:

- Category
- Role
- YouTube video
- Automatically retrieved title
- YouTube thumbnail
- Channel metadata when available
- Responsive project card
- Video playback modal

The current implementation supports standard YouTube URLs and YouTube Shorts.

### ▶️ Video Modal

Selecting a project opens a fullscreen-style video modal with an embedded YouTube player, allowing visitors to watch work without leaving the portfolio.

### ✨ Motion & Interaction

The site uses custom JavaScript and CSS interactions for:

- Scroll reveal animations
- Mobile navigation
- Animated hero elements
- Timeline/playhead effects
- Dynamic frame counters
- Render-progress animation
- Waveform generation
- Interactive project cards
- Video modal transitions

### 📱 Responsive Design

The layout is designed for desktop, tablet, and mobile screens, with a dedicated mobile navigation experience.

### ⚡ Lightweight Architecture

There is no React, Vue, Angular, Next.js, backend server, or package manager requirement for the website itself.

```text
HTML
  ↓
CSS
  ↓
Vanilla JavaScript
  ↓
Static hosting
```

This makes the project easy to maintain and deploy through GitHub Pages or another static hosting provider.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Layout, styling, animation, responsive design |
| Vanilla JavaScript | Interactions and dynamic content |
| YouTube oEmbed | Video metadata retrieval |
| YouTube Embed API | In-page video playback |
| Google Fonts | Inter, Space Grotesk, JetBrains Mono |
| GitHub Pages | Static deployment |

## Project Structure

```text
Portfolio-/
│
├── index.html                 # Main portfolio page
│
├── css/
│   └── style.css              # Complete visual styling and animations
│
├── js/
│   └── main.js                # Interactions, video data and dynamic UI
│
├── asset/
│   ├── aditya.png             # Portfolio profile image
│   └── favicon_io/             # Favicons and web manifest
│       ├── android-chrome-192x192.png
│       ├── android-chrome-512x512.png
│       ├── apple-touch-icon.png
│       ├── favicon-16x16.png
│       ├── favicon-32x32.png
│       ├── favicon.ico
│       └── site.webmanifest
│
└── README.md                  # Project documentation
```

## Video Data

The project list is maintained directly in `js/main.js`.

Example structure:

```javascript
const videos = [
  {
    url: 'https://youtu.be/example',
    category: 'Documentary',
    role: 'Script Writer & Editor'
  },
  {
    url: 'https://youtube.com/shorts/example',
    category: 'Sports Edit',
    role: 'Editor'
  }
];
```

When the page loads, JavaScript extracts each YouTube video ID and requests metadata through YouTube's oEmbed endpoint.

The returned information is used to automatically populate project titles, thumbnails, and channel names.

A small in-memory metadata cache prevents the same video from being requested repeatedly during a page session.

## Local Development

Because this is a static website, no build step is required.

### Option 1 — Open directly

Clone the repository and open `index.html` in a browser.

```bash
git clone https://github.com/adithybommanahalli-ui/Portfolio-.git
cd Portfolio-
```

Then open:

```text
index.html
```

### Option 2 — Run a local server

Using Python:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

Using VS Code, the **Live Server** extension can also be used for convenient development.

## Deployment

The project is compatible with static hosting services.

### GitHub Pages

The portfolio can be deployed directly from the `main` branch because the project does not require a server-side build process.

Typical configuration:

```text
Repository Settings
→ Pages
→ Deploy from branch
→ main
→ /(root)
```

The live portfolio is available at:

**https://adithybommanahalli-ui.github.io/Portfolio-/**

## Customization

### Change portfolio projects

Edit the `videos` array in:

```text
js/main.js
```

Add a project to the `videos` array in [main.js](js/main.js) with its URL, category and your role. Keep the `/shorts/` form of a YouTube Shorts link. The player uses that part of the URL to select the vertical layout. After reloading, check the card title, category and playback on a narrow screen.

### Change visual styling

The main design system is contained in:

```text
css/style.css
```

This includes typography, spacing, responsive breakpoints, animations, cards, navigation, modal styling, and the editing-software-inspired hero panel.

### Change page content

Most static content lives in:

```text
index.html
```

This includes the navigation, hero section, process timeline, skills, about section, and contact section.

## Creative Process

The website presents the workflow used for video projects as:

```text
01  Research
      ↓
02  Story
      ↓
03  Assembly
      ↓
04  Editing
      ↓
05  Sound Design
      ↓
06  Color Grading
      ↓
07  Motion
      ↓
08  Delivery
```

The idea is to communicate that editing is not only about cutting footage; it is a structured process involving storytelling, pacing, sound, color, motion, and final delivery.

## Accessibility & Performance Considerations

The project includes several lightweight accessibility and performance practices:

- Semantic HTML elements such as `nav`, `section`, `article`, and headings
- Accessible labels for interactive navigation and video controls
- `aria-hidden` handling for decorative and modal elements
- Lazy loading for project thumbnails
- Image decoding hints for thumbnails
- No large frontend framework bundle
- Minimal runtime dependencies

YouTube metadata and thumbnails are intentionally loaded only for portfolio projects that are displayed by the page.

## Browser Compatibility

The site uses modern web APIs such as:

- `fetch()`
- `URL`
- `IntersectionObserver`
- CSS animations and transitions
- Responsive CSS features

A modern desktop or mobile browser is recommended for the intended experience.

## Future Improvements

Potential additions to the portfolio include:

- Dedicated project detail pages
- Case-study pages for major projects
- Local thumbnail fallback images
- More advanced scroll-linked timeline animation
- Project filtering by category
- Client testimonials
- Availability/status indicator
- Contact form backend
- Analytics and privacy-friendly visitor statistics
- More motion-graphics demonstrations
- Video showreel section with custom controls

## Credits

### Fonts

- **Inter**
- **Space Grotesk**
- **JetBrains Mono**

Fonts are loaded through Google Fonts in `index.html`.

### Video Platform

Portfolio videos are hosted on YouTube and embedded dynamically.

### Portfolio creator

[Aditya Basavaraj](https://github.com/adithybommanahalli-ui) · Video Editor · Cinematographer · Visual Storyteller · Engineering Student

## License

This repository is primarily a personal portfolio project. Unless otherwise stated, the portfolio design, written content, original assets, and code should not be reused as someone else's portfolio or presented as original work.

---

<p align="center">
  Designed and built to showcase visual storytelling through code and editing.
</p>

## Author

Aditya Basavaraj
