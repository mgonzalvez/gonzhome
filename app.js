const themeToggle = document.querySelector(".theme-toggle");
const themeColorMeta = document.querySelector("#theme-color-meta");

function syncThemeColor(theme) {
  if (themeColorMeta) {
    themeColorMeta.content = theme === "dark" ? "#090b10" : "#f4f7fb";
  }
}

themeToggle?.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";

  document.documentElement.dataset.theme = nextTheme;
  document.documentElement.style.colorScheme = nextTheme;
  syncThemeColor(nextTheme);
  themeToggle.setAttribute(
    "aria-label",
    nextTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
  );

  try {
    localStorage.setItem("gonzhome-theme", nextTheme);
  } catch (_) {}
});

if (themeToggle) {
  themeToggle.setAttribute(
    "aria-label",
    document.documentElement.dataset.theme === "dark"
      ? "Switch to light theme"
      : "Switch to dark theme",
  );
  syncThemeColor(document.documentElement.dataset.theme);
}

document.querySelector("#year").textContent = new Date().getFullYear();
