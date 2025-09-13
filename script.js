let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let startGameBtn = document.querySelector("#start-game-btn");
let player1Input = document.querySelector("#player1-name");
let player2Input = document.querySelector("#player2-name");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turn = document.querySelector("#turn");
let playerNamesDiv = document.querySelector("#player-names");
let gameArea = document.querySelector("#game-area");
let aboutAuthor = document.querySelector("#about-the-author");
let clickSound = document.querySelector("#Click");
let backgroundMusic = document.querySelector("#background-music");
let changeNamesBtn = document.getElementById("change-names-btn");
let resetScoreBtn = document.getElementById("reset-score-btn");
let winSound = document.querySelector("#win-music");
const themeSelector = document.getElementById("theme-selector");
const body = document.body;

themeSelector.addEventListener("change", (e) => {
    body.classList.remove("theme-blue", "theme-purple", "theme-green");
    const selectedTheme = e.target.value;
    body.classList.add(selectedTheme);
});


let player1, player2;
let namesSet = false;
let startWithO = true;
let turnO = true;
let player1Score = 0;
let player2Score = 0;

resetScoreBtn.addEventListener("click", () => {
    let confirmReset = confirm("Are you sure you want to reset the scores?");
    if (confirmReset) {
        player1Score = 0;
        player2Score = 0;
        document.getElementById("player1-score").innerText = `${player1} (O): 0`;
        document.getElementById("player2-score").innerText = `${player2} (X): 0`;
    }
});

const savedTheme = localStorage.getItem("selectedTheme");
if (savedTheme) {
    body.classList.add(savedTheme);
    themeSelector.value = savedTheme;
}

themeSelector.addEventListener("change", (e) => {
    const selectedTheme = e.target.value;
    localStorage.setItem("selectedTheme", selectedTheme);

    body.classList.remove("theme-blue", "theme-purple", "theme-green", "theme-orange", "theme-red", "theme-black");
    body.classList.add(selectedTheme);
});



changeNamesBtn.addEventListener("click", () => {
    let confirmation = confirm("⚠️ The game will be reset once you change the names. Are you sure?");
    
    if (confirmation) {
        
        player1Input.value = "";
        player2Input.value = "";

        
        namesSet = false;
        startWithO = true;

        playerNamesDiv.classList.remove("hide");
        msgContainer.classList.add("hide");
        gameArea.classList.add("hide");
        aboutAuthor.classList.remove("hide");
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
    }
});



const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

startGameBtn.addEventListener("click", () => {
    player1 = player1Input.value.trim() || "Player 1";
    player2 = player2Input.value.trim() || "Player 2";

    namesSet = true;

    playerNamesDiv.classList.add("hide");
    msgContainer.classList.add("hide");
    gameArea.classList.remove("hide");

    enableBoxes();

    turnO = startWithO;
    if (turnO) {
        turn.innerText = `It is ${player1}'s Turn (O starts)`;
    } else {
        turn.innerText = `It is ${player2}'s Turn (X starts)`;
    }

    document.getElementById("player1-score").innerText = `${player1} (O): ${player1Score}`;
    document.getElementById("player2-score").innerText = `${player2} (X): ${player2Score}`;
    backgroundMusic.play();
});



boxes.forEach((box) => {
    box.addEventListener("click", () => {
        clickSound.currentTime = 0;
        clickSound.play();

        if (turnO) {
            box.innerText = "O";
            turn.innerText = `It is ${player2}'s Turn`;
            turnO = false;
        } else {
            box.innerText = "X";
            turn.innerText = `It is ${player1}'s Turn`;
            turnO = true;
        }

        box.disabled = true;
        checkWinner();
        clearTurnIfAllClicked();
    });
});


const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

function clearTurnIfAllClicked() {
    let allClicked = [...boxes].every((box) => box.disabled === true);
    if (allClicked) {
        turn.innerText = "";
    }
}

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    let winnerName = winner === "O" ? player1 : player2;

    if (winner === "O") {
        player1Score++;
        document.getElementById("player1-score").innerText = `${player1} (O): ${player1Score}`;
    } else {
        player2Score++;
        document.getElementById("player2-score").innerText = `${player2} (X): ${player2Score}`;
    }

    msg.innerText = `🎉 Congratulations, ${winnerName} wins the game! 🎉`;
    msgContainer.classList.remove("hide");

    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;

    winSound.currentTime = 0;
    winSound.play();  

    disableBoxes();
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                turn.innerText = "";
                showWinner(pos1Val);
            }
        }
    }
};

newGameBtn.addEventListener("click", () => {
    msgContainer.classList.add("hide");
    gameArea.classList.remove("hide");

    enableBoxes();

    startWithO = !startWithO;
    turnO = startWithO;
    if (turnO) {
        turn.innerText = `It is ${player1}'s Turn (O starts)`;
    } else {
        turn.innerText = `It is ${player2}'s Turn (X starts)`;
    }

    backgroundMusic.play();
});

resetBtn.addEventListener("click", () => {
    msgContainer.classList.add("hide");
    gameArea.classList.remove("hide");

    enableBoxes();

    startWithO = !startWithO;
    turnO = startWithO;
    if (turnO) {
        turn.innerText = `It is ${player1}'s Turn (O starts)`;
    } else {
        turn.innerText = `It is ${player2}'s Turn (X starts)`;
    }

    backgroundMusic.play();
});
