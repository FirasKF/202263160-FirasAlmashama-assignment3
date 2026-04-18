# Assignment 3 – Advanced Portfolio Website

## 📌 Project Description

This is an advanced version of my personal portfolio website, building on Assignments 1 and 2.
It demonstrates API integration, complex application logic, state management, performance optimization, and clean code practices.

The website showcases my background, skills, and projects with dynamic, interactive features.

---

## 🚀 Features

### 🔹 API Integration
- **GitHub Repos API** — Fetches and displays my latest public repositories live from GitHub
- **Fun Fact API** — Fetches random facts with loading and error handling

### 🔹 Complex Logic
- **Filter + Sort** — Projects can be filtered by tag AND sorted by name (A-Z / Z-A) or date (newest / oldest)
- **Multi-step Form Validation** — Name (min 2 chars), email (regex), message (min 10 chars) with field-level error messages
- **Site Visit Timer** — Tracks how long the visitor has been on the page (displayed in real time)

### 🔹 State Management
- **Light/Dark Theme** — Toggled and saved in localStorage, persists across sessions
- **Visitor Name** — Stored in localStorage, displays personalized greeting on return visits
- **Collapsible Sections** — Show/hide About section with a toggle button

### 🔹 Performance
- CSS preloading (link rel="preload")
- Lazy loading on images (loading="lazy")
- Debounced search input to reduce unnecessary renders
- Efficient DOM manipulation (single render function)

### 🔹 Accessibility
- Skip-to-content link
- ARIA labels and aria-live regions
- Semantic HTML5 elements
- Keyboard-accessible navigation

### 🔹 Dynamic Content
- Time-based greeting (morning/afternoon/evening)
- Projects rendered dynamically via JavaScript
- GitHub repos rendered from live API data

---

## 📂 Project Structure

id-name-assignment3/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
└── .gitignore

---

## 🛠️ Setup Instructions

   1. **Clone the repository:**
   git clone https://github.com/FirasKF/202263160-FirasAlmashama-assignment3.git
   2. **Navigate to the project folder:**
   cd id-name-assignment3
   3. **Open in browser:**
   - Double-click `index.html`, or
   - Use a live server extension in VS Code (recommended)

> No build tools, dependencies, or installations required — it is pure HTML, CSS, and JavaScript.

---

## 🤖 AI Usage Summary

AI tools (Ask AI) were used to assist with:
- Planning and implementing new features (GitHub API, sorting, timer, visitor name)
- Generating and reviewing JavaScript logic
- Writing documentation files
- Debugging and code quality improvements

Full details are documented in [`docs/ai-usage-report.md`](docs/ai-usage-report.md).

---

## 📎 Links

- **GitHub Repository:** [https://github.com/FirasKF/202263160-FirasAlmashama-assignment3](https://github.com/FirasKF/202263160-FirasAlmashama-assignment3)
- **Live Demo:** *(Add GitHub Pages or Netlify link here if deployed)*
