/* ==========================================================
   script.js — Assignment 3 (builds on A1 + A2)
   ========================================================== */

/* ==========================================================
   NAV TOGGLE (mobile)
   ========================================================== */
const navToggle = document.querySelector(".nav__toggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", !expanded);
});

/* ==========================================================
   THEME TOGGLE (localStorage) — State Management
   ========================================================== */
const themeToggle = document.querySelector(".theme-toggle");

/** Load saved theme from localStorage on page load */
function loadTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

loadTheme();

/* ==========================================================
   GREETING (dynamic, time-based)
   ========================================================== */
const greetingEl = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) greetingEl.textContent = "Good morning!";
else if (hour < 18) greetingEl.textContent = "Good afternoon!";
else greetingEl.textContent = "Good evening!";

/* ==========================================================
   A3: VISITOR NAME — State Management (localStorage)
   Stores and displays visitor's name across sessions.
   ========================================================== */
const visitorPrompt = document.getElementById("visitorPrompt");
const visitorGreeting = document.getElementById("visitorGreeting");
const visitorGreetingText = document.getElementById("visitorGreetingText");
const visitorNameInput = document.getElementById("visitorNameInput");
const visitorNameSave = document.getElementById("visitorNameSave");
const visitorNameClear = document.getElementById("visitorNameClear");

/** Show the greeting if a name is saved, otherwise show the input */
function loadVisitorName() {
  const savedName = localStorage.getItem("visitorName");
  if (savedName) {
    visitorPrompt.hidden = true;
    visitorGreeting.hidden = false;
    visitorGreetingText.textContent = `Welcome back, ${savedName}! 👋`;
  } else {
    visitorPrompt.hidden = false;
    visitorGreeting.hidden = true;
  }
}

visitorNameSave.addEventListener("click", () => {
  const name = visitorNameInput.value.trim();
  if (name.length === 0) return;
  localStorage.setItem("visitorName", name);
  loadVisitorName();
});

/* Allow pressing Enter to save */
visitorNameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") visitorNameSave.click();
});

visitorNameClear.addEventListener("click", () => {
  localStorage.removeItem("visitorName");
  visitorNameInput.value = "";
  loadVisitorName();
});

loadVisitorName();

/* ==========================================================
   A3: SITE VISIT TIMER — Complex Logic (counter)
   Counts how long the visitor has been on the page.
   ========================================================== */
const timerDisplay = document.getElementById("visitTimerDisplay");
let visitSeconds = 0;

/** Format seconds into "Xm Ys" string */
function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}m ${secs}s`;
}

setInterval(() => {
  visitSeconds++;
  timerDisplay.textContent = formatTime(visitSeconds);
}, 1000);

/* ==========================================================
   A3: SECTION SHOW/HIDE — State Management
   Toggle visibility of collapsible sections.
   ========================================================== */
document.querySelectorAll(".toggle-section-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target;
    const target = document.getElementById(targetId);

    if (!target) return;

    const isVisible = !target.hidden;
    target.hidden = isVisible;
    btn.setAttribute("aria-expanded", !isVisible);
    btn.textContent = isVisible ? "Show Section" : "Hide Section";
  });
});

/* ==========================================================
   PROJECTS DATA (A2 base + A3: dates added for sorting)
   ========================================================== */
const projects = [
  {
    title: "Portfolio Website",
    desc: "A responsive portfolio built with HTML, CSS, and JavaScript.",
    tags: ["html", "css", "responsive"],
    date: "2025-12-01",
    img: "assets/images/project1.png"
  },
  {
    title: "Task Manager",
    desc: "Simple JavaScript app to manage tasks with localStorage.",
    tags: ["javascript"],
    date: "2026-01-15",
    img: "assets/images/project2.png"
  },
  {
    title: "Landing Page",
    desc: "Modern responsive landing page design.",
    tags: ["html", "css", "responsive"],
    date: "2026-03-10",
    img: "assets/images/project3.png"
  }
];

const projectsContainer = document.getElementById("projectsContainer");
const searchInput = document.getElementById("projectSearch");
const sortSelect = document.getElementById("projectSort");
const filterButtons = document.querySelectorAll(".filter-btn");
const emptyMsg = document.getElementById("noProjectsMsg");

let currentFilter = "all";

/* ==========================================================
   A3: DEBOUNCE UTILITY — Performance optimization
   Prevents rapid-fire function calls on user input.
   ========================================================== */
function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* ==========================================================
   RENDER PROJECTS (filter + search + sort)
   ========================================================== */
function renderProjects() {
  const searchValue = searchInput.value.toLowerCase();
  const sortValue = sortSelect.value;

  /* Step 1: Filter */
  let filtered = projects.filter((project) => {
    const matchesFilter =
      currentFilter === "all" || project.tags.includes(currentFilter);
    const matchesSearch =
      project.title.toLowerCase().includes(searchValue) ||
      project.desc.toLowerCase().includes(searchValue);
    return matchesFilter && matchesSearch;
  });

  /* Step 2: Sort */
  switch (sortValue) {
    case "name-az":
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "name-za":
      filtered.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "date-newest":
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
      break;
    case "date-oldest":
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
      break;
    default:
      break; // keep original order
  }

  /* Step 3: Render */
  projectsContainer.innerHTML = "";

  if (filtered.length === 0) {
    emptyMsg.textContent = "No projects found.";
    emptyMsg.classList.add("visible");
    return;
  }

  emptyMsg.textContent = "";
  emptyMsg.classList.remove("visible");

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project fade-in";

    card.innerHTML = `
      <img src="${project.img}" alt="${project.title}" class="project__img" loading="lazy" />
      <div class="project__body">
        <h3 class="project__title">${project.title}</h3>
        <p class="project__desc">${project.desc}</p>
        <time class="project__date" datetime="${project.date}">
          ${new Date(project.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
        </time>
        <ul class="project__tags">
          ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
        </ul>
        <div class="project__links">
          <a href="#" class="link">Live</a>
          <a href="#" class="link">Code</a>
        </div>
      </div>
    `;

    projectsContainer.appendChild(card);
  });

  /* Re-observe new fade-in elements */
  document.querySelectorAll(".project.fade-in:not(.is-visible)").forEach((el) => {
    observer.observe(el);
  });
}

/* Filter buttons */
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});

/* Search with debounce for performance */
searchInput.addEventListener("input", debounce(renderProjects, 300));

/* Sort */
sortSelect.addEventListener("change", renderProjects);

/* Initial render */
renderProjects();

/* ==========================================================
   A3: GITHUB REPOS API — API Integration
   Fetches public repositories from GitHub for the portfolio.
   ========================================================== */
const ghContainer = document.getElementById("ghReposContainer");
const ghLoading = document.getElementById("ghLoading");
const ghError = document.getElementById("ghError");

async function fetchGitHubRepos() {
  ghLoading.classList.add("visible");
  ghError.textContent = "";
  ghError.classList.remove("visible");
  ghContainer.innerHTML = "";

  try {
    const res = await fetch(
      "https://api.github.com/users/FirasKF/repos?sort=updated&per_page=6"
    );

    if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);

    const repos = await res.json();

    if (repos.length === 0) {
      ghError.textContent = "No public repositories found.";
      ghError.classList.add("visible");
      return;
    }

    repos.forEach((repo) => {
      const card = document.createElement("article");
      card.className = "card fade-in";

      card.innerHTML = `
        <h3 class="card__title">
          <a href="${repo.html_url}" target="_blank" rel="noreferrer" class="link">${repo.name}</a>
        </h3>
        <p class="card__text">${repo.description || "No description available."}</p>
        <ul class="card__meta">
          ${repo.language ? `<li>🟢 ${repo.language}</li>` : ""}
          <li>⭐ ${repo.stargazers_count}</li>
          <li>🍴 ${repo.forks_count}</li>
        </ul>
      `;

      ghContainer.appendChild(card);
    });

    /* Observe new cards for fade-in */
    ghContainer.querySelectorAll(".fade-in:not(.is-visible)").forEach((el) => {
      observer.observe(el);
    });
  } catch (error) {
    ghError.textContent =
      "Unable to load repositories. Please try again later.";
    ghError.classList.add("visible");
    console.error("GitHub API fetch failed:", error);
  } finally {
    ghLoading.classList.remove("visible");
  }
}

/* Fetch repos on page load */
fetchGitHubRepos();

/* ==========================================================
   FUN FACT API (A2)
   ========================================================== */
const factBtn = document.getElementById("funFactBtn");
const factText = document.getElementById("funFactText");
const factLoading = document.getElementById("funFactLoading");
const factError = document.getElementById("funFactError");

factBtn.addEventListener("click", async () => {
  factLoading.classList.add("visible");
  factError.classList.remove("visible");
  factText.textContent = "";

  try {
    const res = await fetch(
      "https://uselessfacts.jsph.pl/random.json?language=en"
    );
    if (!res.ok) throw new Error("Failed");
    const data = await res.json();
    factText.textContent = data.text;
  } catch (error) {
    factError.textContent = "Failed to load fact. Try again.";
    factError.classList.add("visible");
  } finally {
    factLoading.classList.remove("visible");
  }
});

/* ==========================================================
   FORM VALIDATION (A2 + A3: enhanced multi-step checks)
   ========================================================== */
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("contactName");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const formStatus = document.getElementById("formStatus");

/** Validate email format using regex */
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Validate a single field and return true if valid */
function validateField(input, errorEl, checks) {
  for (const check of checks) {
    if (!check.test()) {
      errorEl.textContent = check.msg;
      input.classList.add("input--invalid");
      return false;
    }
  }
  errorEl.textContent = "";
  input.classList.remove("input--invalid");
  return true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  /* Clear previous status */
  formStatus.textContent = "";
  formStatus.className = "form__status";

  /* A3: Multi-step validation with specific rules per field */
  const isNameValid = validateField(nameInput, nameError, [
    { test: () => nameInput.value.trim() !== "", msg: "Please enter your name." },
    { test: () => nameInput.value.trim().length >= 2, msg: "Name must be at least 2 characters." }
  ]);

  const isEmailValid = validateField(emailInput, emailError, [
    { test: () => emailInput.value.trim() !== "", msg: "Please enter your email." },
    { test: () => validateEmail(emailInput.value), msg: "Enter a valid email address." }
  ]);

  const isMessageValid = validateField(messageInput, messageError, [
    { test: () => messageInput.value.trim() !== "", msg: "Please enter a message." },
    { test: () => messageInput.value.trim().length >= 10, msg: "Message must be at least 10 characters." }
  ]);

  if (!isNameValid || !isEmailValid || !isMessageValid) {
    formStatus.textContent = "Please fix the errors above and try again.";
    formStatus.className = "form__status error";
    return;
  }

  /* All valid */
  formStatus.textContent = "Message sent successfully!";
  formStatus.className = "form__status success";
  form.reset();
});

/* ==========================================================
   FADE-IN ON SCROLL (IntersectionObserver)
   ========================================================== */
const faders = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.15 }
);

faders.forEach((el) => observer.observe(el));

/* ==========================================================
   FOOTER YEAR
   ========================================================== */
document.getElementById("year").textContent = new Date().getFullYear();
