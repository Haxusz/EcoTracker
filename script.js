// EcoTrack Carbon Footprint Calculator
// Matches the original C++ calculation logic
const CAR_FACTOR = 0.21;
const ELECTRICITY_FACTOR = 0.50;
const LOW_THRESHOLD = 5.0;

// Get HTML elements
const carbonForm = document.getElementById("carbonForm");
const distanceInput = document.getElementById("distance");
const electricityInput = document.getElementById("electricity");
const resultSection = document.getElementById("resultSection");
const carbonResult = document.getElementById("carbonResult");
const impactBadge = document.getElementById("impactBadge");
const ecoTip = document.getElementById("ecoTip");
const errorMessage = document.getElementById("errorMessage");

// Handle form submission
carbonForm.addEventListener("submit", function(event) {
    event.preventDefault();
    calculateCarbon();
});

// Calculate carbon footprint
function calculateCarbon() {
    const distanceText = distanceInput.value.trim();
    const electricityText = electricityInput.value.trim();
    const distance = Number(distanceText);
    const electricity = Number(electricityText);

    // Validate inputs
    if (distanceText === "" || electricityText === "" ||
        !Number.isFinite(distance) || !Number.isFinite(electricity)) {
        errorMessage.textContent = "Error: Please enter a valid number!";
        resultSection.classList.add("hidden");
        return;
    }
    if (distance < 0 || electricity < 0) {
        errorMessage.textContent = "Error: Value cannot be negative!";
        resultSection.classList.add("hidden");
        return;
    }

    // Calculate using the original C++ formula
    const carbon = (distance * CAR_FACTOR) + (electricity * ELECTRICITY_FACTOR);
    if (!Number.isFinite(carbon)) {
        errorMessage.textContent = "Error: Values are too large!";
        resultSection.classList.add("hidden");
        return;
    }
    errorMessage.textContent = "";
    carbonResult.textContent = carbon.toFixed(2);

    // Display impact level and recommendation
    if (carbon <= LOW_THRESHOLD) {
        impactBadge.textContent = "🌱 Impact Level: LOW";
        impactBadge.className = "impact-badge low-impact";
        ecoTip.textContent = "Keep up your eco-friendly habits!";
    } else {
        impactBadge.textContent = "⚠️ Impact Level: HIGH";
        impactBadge.className = "impact-badge high-impact";
        ecoTip.textContent = "Try public transport and save electricity.";
    }
    resultSection.classList.remove("hidden");
    resultSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
// DARK AND LIGHT MODE TOGGLE
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("ecotrackTheme");

function setTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    themeToggle.setAttribute("aria-pressed", String(isDark));
}

// Load saved theme
setTheme(savedTheme === "dark" ? "dark" : "light");

// Change theme when button is clicked
themeToggle.addEventListener("click", function() {
    const newTheme = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

    setTheme(newTheme);
    localStorage.setItem("ecotrackTheme", newTheme);
});
