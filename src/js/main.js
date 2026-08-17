import "../css/style.css";
import "../css/addToCart.css";
// AOS Import
import AOS from "aos";
import "aos/dist/aos.css";

import products from "../../API/products.json";
import { showProductContainer } from "../../public/homeProductsCard";

// Show Products
showProductContainer(products);

// Initialize AOS
AOS.init({
  duration: 1000,
  once: false,
  offset: 100,
  easing: "ease-in-out",
});

// ====================================================
// DARK / LIGHT MODE TOGGLE SCRIPT
// ====================================================
// document.addEventListener("DOMContentLoaded", () => {
//   const themeToggleBtn = document.getElementById("theme-toggle");
//   const themeIcon = document.getElementById("theme-icon");

//   // LocalStorage se saved theme check karna
//   const savedTheme = localStorage.getItem("theme");

//   if (savedTheme === "dark") {
//     document.body.classList.add("dark-mode");
//     if (themeIcon) {
//       themeIcon.classList.remove("fa-sun");
//       themeIcon.classList.add("fa-moon");
//     }
//   } else {
//     document.body.classList.remove("dark-mode");
//     if (themeIcon) {
//       themeIcon.classList.add("fa-sun");
//       themeIcon.classList.remove("fa-moon");
//     }
//   }

//   // Toggle click listener
//   if (themeToggleBtn) {
//     themeToggleBtn.addEventListener("click", () => {
//       document.body.classList.toggle("dark-mode");

//       if (document.body.classList.contains("dark-mode")) {
//         themeIcon.classList.remove("fa-sun");
//         themeIcon.classList.add("fa-moon");
//         localStorage.setItem("theme", "dark");
//       } else {
//         themeIcon.classList.remove("fa-moon");
//         themeIcon.classList.add("fa-sun");
//         localStorage.setItem("theme", "light");
//       }
//     });
//   }
// });
