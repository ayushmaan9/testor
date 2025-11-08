/* /js/loader.js */

// Handles the pre-loader screen
document.addEventListener("DOMContentLoaded", () => {
  const loaderOverlay = document.getElementById("loader-overlay");

  if (loaderOverlay) {
    window.addEventListener("load", () => {
      // Fade out the loader
      loaderOverlay.style.opacity = "0";

      // Remove it from the DOM after transition
      setTimeout(() => {
        loaderOverlay.style.display = "none";
      }, 500); // Matches CSS transition time
    });
  }
});