// ============================================
// EDIT ONLY INSIDE THE QUOTES "" BELOW!
// ============================================

const MY_NAME = "Vaishnavi";

const MY_BRANCH = "1st Year Engineering Student | CSE Data Science";

const MY_BIO =
  "I am a curious engineering student passionate about programming, technology, problem-solving and building creative projects. I am continuously learning and improving my skills.";

let THEME = "dark";

const ACCENT_COLOR = "teal";

const MY_QUALITIES = [
  "Problem Solver",
  "Fast Learner",
  "Creative Thinker",
  "Team Player",
  "Curious Learner"
];

const SKILLS = [
  "C Programming (Learning)",
  "HTML",
  "CSS",
  "JavaScript (Learning)",
  "Git & GitHub",
  "VS Code"
];

const PROJECTS = [
  "My First Portfolio | A personal website created using HTML, CSS and JavaScript.",
  "C Programming Practice | Beginner programs to improve logical thinking and coding skills.",
  "Future Data Science Project | Exploring data science and planning my first project."
];

const HOBBIES = [
  "🎨 Creative Design",
  "💻 Coding",
  "📚 Learning Technology",
  "♟️ Chess",
  "🎵 Music"
];

// ============================================
// WEBSITE ENGINE - DO NOT EDIT BELOW
// ============================================

const COLOR_MAP = {
  teal: "#14b8a6",
  blue: "#3b82f6",
  purple: "#a855f7",
  pink: "#ec4899",
  green: "#22c55e",
  orange: "#f97316",
  gold: "#d4a853",
  red: "#ef4444"
};

function applyThemeAndColor() {
  const color =
    COLOR_MAP[ACCENT_COLOR.toLowerCase()] || COLOR_MAP.teal;

  document.documentElement.style.setProperty("--accent", color);
  document.documentElement.style.setProperty(
    "--accent-soft",
    color + "26"
  );

  const isLight = THEME === "light";

  document.body.classList.toggle("light-mode", isLight);

  document.getElementById("themeToggle").textContent =
    isLight ? "🌙 Dark" : "☀️ Light";
}

function renderPortfolio() {
  document.title = MY_NAME + " | Portfolio";

  document.getElementById("navName").textContent = MY_NAME;

  document.getElementById("heroName").textContent = MY_NAME;

  document.getElementById("heroBranch").textContent = MY_BRANCH;

  document.getElementById("heroBio").textContent = MY_BIO;

  document.getElementById("footerText").textContent =
    "Made with ❤️ by " + MY_NAME;

  // Qualities
  document.getElementById("qualitiesList").innerHTML =
    MY_QUALITIES.map(
      quality => `<span class="quality-tag">${quality}</span>`
    ).join("");

  // Skills
  document.getElementById("skillsGrid").innerHTML =
    SKILLS.map(
      skill => `<div class="pill-card">${skill}</div>`
    ).join("");

  // Projects
  document.getElementById("projectsGrid").innerHTML =
    PROJECTS.map(project => {
      const [title, description] = project.split("|");

      return `
        <div class="project-card">
          <h3>${title.trim()}</h3>
          <p>${description.trim()}</p>
        </div>
      `;
    }).join("");

  renderHobbies();
}

// Render hobbies
function renderHobbies() {
  document.getElementById("hobbiesGrid").innerHTML =
    HOBBIES.map(
      hobby => `<div class="pill-card">${hobby}</div>`
    ).join("");
}

// Add new hobby
document.getElementById("hobbyForm").addEventListener("submit", event => {
  event.preventDefault();

  const input = document.getElementById("hobbyInput");

  const value = input.value.trim();

  if (value) {
    HOBBIES.push(value);
    input.value = "";
    renderHobbies();
  }
});

// Dark and light theme switch
document.getElementById("themeToggle").addEventListener("click", () => {
  THEME = THEME === "dark" ? "light" : "dark";

  applyThemeAndColor();
});

// Start website
applyThemeAndColor();
renderPortfolio();