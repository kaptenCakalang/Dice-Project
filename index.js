function rollDice() {
    var randomNumber1 = Math.floor(Math.random() * 6) + 1; // Random number between 1 and 6
    var randomNumber2 = Math.floor(Math.random() * 6) + 1; // Random number between 1 and 6

    var image1 = "images/dice" + randomNumber1 + ".png"; // Path for first dice image
    var image2 = "images/dice" + randomNumber2 + ".png"; // Path for second dice image

    console.log(image1);
    var image1Element = document.querySelectorAll("img")[0];
    var image2Element = document.querySelectorAll("img")[1];
    image1Element.setAttribute("src", image1);
    image2Element.setAttribute("src", image2);

    // Add winning condition
    var result = document.querySelector("h1");
    if (randomNumber1 > randomNumber2) {
        result.textContent = "🚩 Player 1 Wins!";
    } else if (randomNumber2 > randomNumber1) {
        result.textContent = "Player 2 Wins! 🚩";
    } else {
        result.textContent = "Draw!";
    }
}

document.querySelector(".roll").addEventListener("click", rollDice);