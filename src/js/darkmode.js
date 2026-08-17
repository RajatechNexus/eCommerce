// ====================================================
// GLOBAL DARK / LIGHT MODE TOGGLE SCRIPT (darkmode.js)
// ====================================================

// 1. Page load hone se pehle hi localStorage check karke class add karna (Zero Screen-Flash)
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.documentElement.classList.add("dark-mode");
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  // Sun/Moon Icon Update Karne Ka Helper Function
  function updateIcon(isDark) {
    if (!themeIcon) return; // Agar kisi page par icon na ho toh error nahi aayega

    if (isDark) {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    } else {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
    }
  }

  // 2. Page ready hone par Body Class aur Icon Sync karo
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    updateIcon(true);
  } else {
    document.body.classList.remove("dark-mode");
    updateIcon(false);
  }

  // 3. Toggle Click Listener (Works Globally)
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const isDarkMode = document.body.classList.toggle("dark-mode");

      if (isDarkMode) {
        document.documentElement.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
        updateIcon(true);
      } else {
        document.documentElement.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
        updateIcon(false);
      }
    });
  }
});
