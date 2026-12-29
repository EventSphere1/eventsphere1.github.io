// =============================================
// EventSphere - CA2 Group Project
// Web Design and Client Side Scripting
//
// Events Page JavaScript
// Developed by: Laura
//
// Functionality:
// - Filter events by category
// - Filter events by ticket price
// - Display events matching both filters
//
// =============================================

//Select the category and price filters 
const categoryFilter = document.getElementById("category-filter");
const priceFilter = document.getElementById("price-filter");

// Select all event cards
const eventCards = document.querySelectorAll(".event-item");

// Function to filter events
function filterEvents(){
    const selectedCategory = categoryFilter.value;
    const selectedPrice = priceFilter.value;

    //Loop through each event card
    eventCards.forEach(function(card) {
        const category = card.dataset.category;
        const price = Number(card.dataset.price);

        //Check if category matches
        const categoryMatch = selectedCategory === "all" || selectedCategory === category;
        //Check if the event matches the selected price range 
        let priceMatch = false;

        if (selectedPrice ==="all") {
            priceMatch = true;
        } else if (selectedPrice ==="under25") {
            priceMatch = price < 25;
        } else if (selectedPrice === "25to50") {
            priceMatch = price >= 25 && price <= 50;
        } else if (selectedPrice === "over50") {
            priceMatch = price > 50;
        }
        //Show or hide events based on both filters
        if (categoryMatch && priceMatch) {
            card.classList.remove("d-none");
        } else {
            card.classList.add("d-none");
        }

    });

}

//Run the filtering function when either dropdown changes 
if (categoryFilter && priceFilter) {
	categoryFilter.addEventListener("change", filterEvents);
	priceFilter.addEventListener("change", filterEvents);
}