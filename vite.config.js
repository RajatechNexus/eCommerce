import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        // Saare HTML Pages
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about.html"),
        addToCart: resolve(__dirname, "addToCart.html"),
        contact: resolve(__dirname, "contact.html"),
        products: resolve(__dirname, "products.html"),

        // Specific JS files jo src/js me hain
        darkModeJs: resolve(__dirname, "src/js/darkMode.js"),
        mainJs: resolve(__dirname, "src/js/main.js"),

        // Specific CSS files jo src/css me hain
        darkModeCss: resolve(__dirname, "src/css/darkMode.css"),
        styleCss: resolve(__dirname, "src/css/style.css"),
      },
    },
  },
});
