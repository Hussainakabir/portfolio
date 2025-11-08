// Array of colors
const colors = ["#FF5733", "#33FF57", "#3357FF", "#FFD700", "#FF33A8", "#00CED1"];
// get the button element
const button = document.getElementById("colorBtn");
// add click event listener
button.addEventListener("click", function() {
    //pick a random  color
    const randomcolor = colors[Math.floor(Math.random() * colors.length)];
    //change background
    document.body.style.backgroundColor = randomcolor;
});