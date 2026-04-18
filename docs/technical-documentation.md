# Technical Documentation — Assignment 3

---

## Overview

This project is an advanced portfolio website built with HTML, CSS, and JavaScript.
It extends Assignments 1 and 2 by adding API integration, complex logic, state management, and performance optimizations.

---

## Technologies Used

- HTML5 (semantic, accessible)
- CSS3 (Flexbox, Grid, responsive design, custom properties)
- JavaScript ES6+ (async/await, IntersectionObserver, localStorage, fetch API)
- GitHub REST API
- Git and GitHub for version control

---

## Architecture

index.html          → Page structure and content
css/styles.css      → All styling (existing A1/A2 + appended A3 styles)
js/script.js        → All interactivity and dynamic behavior
docs/               → Documentation files
assets/images/      → Image assets


All JavaScript is in a single file organized into clearly labeled sections with comments.

---

## Implemented Features

### 1. API Integration

#### GitHub Repositories API
- **Endpoint:** `https://api.github.com/users/FirasKF/repos?sort=updated&per_page=6`
- Fetches the 6 most recently updated public repositories
- Displays repo name (linked), description, language, stars, and forks
- Shows loading state while fetching
- Displays error message if the API fails
- Cards use the same `.card` component as the rest of the site

#### Fun Fact API (from A2)
- **Endpoint:** `https://uselessfacts.jsph.pl/random.json?language=en`
- Triggered by button click
- Loading and error states handled

---

### 2. Complex Logic

#### Project Filter + Sort (Multi-step)
- Users can **filter** projects by tag (All, HTML, CSS, JavaScript, Responsive)
- Users can **sort** filtered results by:
  - Name A-Z / Z-A
  - Date Newest / Oldest
- Filter and sort work **together** — sorting applies to the filtered subset
- A `date` field was added to each project in the data array

#### Multi-step Form Validation
- Each field has **multiple validation rules** checked in order:
  - Name: not empty → minimum 2 characters
  - Email: not empty → valid format (regex)
  - Message: not empty → minimum 10 characters
- Uses a reusable `validateField()` function that accepts an array of checks
- Invalid fields receive a red border via `.input--invalid` class
- Error messages are specific to the failed rule

#### Site Visit Timer
- Counts seconds since page load using `setInterval`
- Displays as "Xm Ys" in a fixed-position badge (bottom-right)
- Updates every second

---

### 3. State Management

| Feature | Storage | Behavior |
|---|---|---|
| Light/Dark Theme | `localStorage("theme")` | Persists across page reloads |
| Visitor Name | `localStorage("visitorName")` | Shows personalized greeting on return |
| Collapsible Sections | DOM state (`hidden` attribute) | Toggle About section visibility |

---

### 4. Performance Optimizations

| Optimization | Details |
|---|---|
| CSS Preloading | `<link rel="preload" href="css/styles.css" as="style">` |
| Lazy Loading | `loading="lazy"` on images |
| Debounced Search | 300ms debounce on project search input |
| Efficient Rendering | Single `renderProjects()` function handles filter + search + sort |
| Minimal DOM Queries | Elements cached in variables at the top of each section |

---

### 5. Accessibility

- Skip-to-content link
- `aria-label` on all interactive sections
- `aria-live="polite"` on dynamic content (loading, errors, empty states)
- `aria-expanded` on toggle buttons
- Semantic HTML5 (`<main>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
- Form labels linked to inputs via `for`/`id`

---

## JavaScript Structure

| Section | Purpose |
|---|---|
| Nav Toggle | Mobile menu open/close |
| Theme Toggle | Dark/light mode with localStorage |
| Greeting | Time-based dynamic greeting |
| Visitor Name | localStorage save/load/clear |
| Visit Timer | setInterval counter |
| Section Toggle | Show/hide collapsible sections |
| Projects Data | Array with title, desc, tags, date, img |
| Debounce | Utility function for input performance |
| Render Projects | Filter → Sort → Render pipeline |
| GitHub Repos API | Fetch and render repo cards |
| Fun Fact API | Fetch random facts |
| Form Validation | Multi-step field validation |
| Fade-in Observer | IntersectionObserver for scroll animations |
| Footer Year | Dynamic copyright year |

---

## File Responsibilities

- `index.html` → Structure and content of the website
- `css/styles.css` → Styling, layout, animations
- `js/script.js` → Interactivity and dynamic behavior
- `docs/ai-usage-report.md` → AI usage explanation
- `docs/technical-documentation.md` → Technical details

---

## Testing

| Test | Result |
|---|---|
| Navigation toggle on mobile | Pass |
| Theme persists after reload | Pass |
| Visitor name persists after reload | Pass |
| Project filter buttons | Pass |
| Project sort dropdown | Pass |
| Filter + sort combined | Pass |
| Project search (debounced) | Pass |
| GitHub repos load on page load | Pass |
| GitHub API error handling | Pass |
| Fun fact loads on click | Pass |
| Fun fact error handling | Pass |
| Form validation (all rules) | Pass |
| Collapsible About section | Pass |
| Site timer counts up | Pass |
| Layout responsive on mobile | Pass |
| Cross-browser (Chrome, Firefox, Edge) | Pass |

---

## Future Improvements

- Deploy to GitHub Pages or Netlify
- Add backend for real form submission (e.g., Formspree)
- Add more projects with real live/code links
- Implement service worker for offline support
- Add unit tests for validation functions
