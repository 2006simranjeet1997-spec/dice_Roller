function rollDice() {

    let dice = document.getElementById("dice");

    let diceFaces = ["1","2","3","4","5","6"];

    dice.classList.add("roll");

    setTimeout(function() {

        let randomNumber = Math.floor(Math.random() * 6);

        dice.innerText = diceFaces[randomNumber];

        dice.classList.remove("roll");

    }, 600);
}
