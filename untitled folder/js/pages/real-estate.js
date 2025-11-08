/* /js/pages/real-estate.js */

document.addEventListener("DOMContentLoaded", () => {
  const filterForm = document.getElementById("filter-form");
  if (!filterForm) return;

  filterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applyFilters();
  });

  // Also apply filters on change for a more dynamic feel
  filterForm.querySelectorAll("select").forEach(select => {
    select.addEventListener("change", applyFilters);
  });

  function applyFilters() {
    const filters = {
      type: document.getElementById("filter-type").value,
      location: document.getElementById("filter-location").value,
      budget: document.getElementById("filter-budget").value,
    };

    console.log("Applying filters:", filters); // For testing

    const allProperties = document.querySelectorAll(".property-card");

    allProperties.forEach(property => {
      const propertyType = property.dataset.type;
      const propertyLocation = property.dataset.location;
      const propertyPrice = parseInt(property.dataset.price, 10);

      let show = true;

      // Type filter
      if (filters.type && propertyType !== filters.type) {
        show = false;
      }

      // Location filter
      if (filters.location && propertyLocation !== filters.location) {
        show = false;
      }

      // Budget filter
      if (filters.budget) {
        const [min, max] = filters.budget.split('-').map(Number);
        if (propertyPrice < min || propertyPrice > max) {
          show = false;
        }
      }

      // Show or hide the card
      if (show) {
        property.style.display = "block";
      } else {
        property.style.display = "none";
      }
    });
  }
});