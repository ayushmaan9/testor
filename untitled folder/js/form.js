/* /js/form.js */

// Global form submission handler
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lead-form").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitButton = form.querySelector('button[type="submit"]');
      const originalButtonText = submitButton.textContent;
      submitButton.textContent = "Sending...";
      submitButton.disabled = true;

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Add a source field to know which form was submitted
      data.formSource = form.id || "Unknown Form";

      try {
        const response = await fetch(CONFIG.API_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error(`Server Error: ${response.statusText}`);
        }

        const result = await response.json();
        
        // Success
        alert("Thank you! Your query has been received. We will contact you shortly.");
        form.reset();
        
        // If it's a modal form, close the modal
        if (form.closest(".modal-content")) {
          modal.close();
        }

      } catch (error) {
        console.error("Form submission error:", error);
        alert("There was an error submitting your request. Please try again or contact us via WhatsApp.");
      } finally {
        // Restore button state
        submitButton.textContent = originalButtonText;
        submitButton.disabled = false;
      }
    });
  });
});