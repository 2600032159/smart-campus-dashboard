const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;
themeToggle.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", newTheme);
  themeToggle.setAttribute(
    "aria-label",
    newTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  );
});