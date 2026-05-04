// -------------------------------
// Rainforest page enhancement
// -------------------------------

// Array of rainforest facts (demonstrates array + loops)
let facts = [
    "Rainforests cover only 6% of Earth’s surface but hold over half of its species.",
    "A single rainforest tree can host hundreds of different insects.",
    "The Amazon River carries 20% of the Earth’s fresh water into the ocean.",
    "Tropical rainforests help regulate global weather and temperature."
];

// Reference to button and display area
let quoteButton = document.getElementById("quoteButton");
let quoteArea = document.getElementById("quoteArea");

// Function to choose a random fact and display it
function showRandomFact() {
    // Generate random index using built-in Math methods
    let index = Math.floor(Math.random() * facts.length);

    // Set innerHTML for visual display (required per rubric)
    quoteArea.innerHTML = facts[index];
}

// Assign the function to button's onclick property (no event listeners)
quoteButton.onclick = showRandomFact;
