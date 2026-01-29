// Select elements
const title = document.getElementById("title");
const text = document.getElementById("text");
const button = document.getElementById("btn");

// Button click event
button.addEventListener("click", function () {
    // Change text
    title.textContent = "DOM Manipulation Done!";
    text.textContent = "Text changed using JavaScript";

    // Toggle class
    text.classList.toggle("active");

    // Console log for debugging
    console.log("Button clicked");
});