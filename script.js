// This function is called ONLY when a new recommendation is submitted
function showPopup() {
    alert("Thank you for submitting a new recommendation!");
}

// Handle recommendation form submission
function submitRecommendation() {
    const recommendationInput = document.getElementById("new-recommendation");

    // Check if input is not empty (new recommendation)
    if (recommendationInput.value.trim() !== "") {
        // Trigger popup ONLY for new submissions
        showPopup();

        // Optional: clear input after submission
        recommendationInput.value = "";
    }
}
