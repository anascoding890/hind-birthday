// =====================================
// BIRTHDAY WEBSITE - PART 1
// =====================================

// ---------- Pages ----------

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const yesBtn = document.getElementById("yesBtn");

// ---------- Word ----------

const ANSWER = "BITCH";

const ROWS = 6;
const COLS = 5;

// ---------- Game ----------

let board = [];

let currentRow = 0;
let currentCol = 0;

let attempts = 0;

// ---------- Buttons ----------

const hintPopup = document.getElementById("hintPopup");
const losePopup = document.getElementById("losePopup");

const closeHint = document.getElementById("closeHint");
const continueBtn = document.getElementById("continueBtn");

// ---------- Letter ----------

const letterClosed = document.getElementById("letterClosed");
const letterOpen = document.getElementById("letterOpen");

// =====================================
// START GAME
// =====================================

yesBtn.addEventListener("click", () => {

    page1.classList.add("hidden");

    page2.classList.remove("hidden");

    page2.style.display = "flex";

    createBoard();

});

// =====================================
// CREATE BOARD
// =====================================

function createBoard(){

    const boardDiv = document.getElementById("board");

    boardDiv.innerHTML = "";

    board = [];

    currentRow = 0;
    currentCol = 0;
    attempts = 0;

    for(let r = 0; r < ROWS; r++){

        board[r] = [];

        for(let c = 0; c < COLS; c++){

            const tile = document.createElement("div");

            tile.className = "tile";

            tile.dataset.row = r;
            tile.dataset.col = c;

            boardDiv.appendChild(tile);

            board[r][c] = tile;

        }

    }

    board[0][0].classList.add("active");

}

// =====================================
// KEYBOARD
// =====================================

document.addEventListener("keydown", keyPressed);

function keyPressed(e){

    if(page2.classList.contains("hidden"))
        return;

    const key = e.key.toUpperCase();

    if(key === "BACKSPACE"){

        eraseLetter();

        return;

    }

    if(key === "ENTER"){

        submitGuess();

        return;

    }

    if(!/^[A-Z]$/.test(key))
        return;

    addLetter(key);

}

// =====================================
// ADD LETTER
// =====================================

function addLetter(letter){

    if(currentCol >= COLS)
        return;

    const tile = board[currentRow][currentCol];

    tile.textContent = letter;

    tile.classList.remove("active");

    currentCol++;

    if(currentCol < COLS){

        board[currentRow][currentCol].classList.add("active");

    }

}

// =====================================
// BACKSPACE
// =====================================

function eraseLetter(){

    if(currentCol <= 0)
        return;

    currentCol--;

    const tile = board[currentRow][currentCol];

    tile.textContent = "";

    tile.classList.add("active");

}
// =====================================
// PART 2 - WORDLE LOGIC
// =====================================

function submitGuess(){

    if(currentCol < COLS)
        return;

    let guess = "";

    for(let i = 0; i < COLS; i++){

        guess += board[currentRow][i].textContent;

    }

    guess = guess.toUpperCase();

    checkGuess(guess);

}

function checkGuess(guess){

    let answer = ANSWER.split("");

    let used = Array(COLS).fill(false);

    // ---------- GREEN ----------

    for(let i = 0; i < COLS; i++){

        if(guess[i] === answer[i]){

            board[currentRow][i].classList.add("correct");
            paintKey(guess[i],"correct");

            used[i] = true;

        }

    }

    // ---------- YELLOW / GRAY ----------

    for(let i = 0; i < COLS; i++){

        if(board[currentRow][i].classList.contains("correct"))
            continue;

        let found = -1;

        for(let j = 0; j < COLS; j++){

            if(!used[j] && guess[i] === answer[j]){

                found = j;
                break;

            }

        }

        if(found != -1){

            used[found] = true;

            board[currentRow][i].classList.add("present");
            paintKey(guess[i],"present");
        }else{

            board[currentRow][i].classList.add("absent");
            paintKey(guess[i],"absent");
        }

    }

    // ---------- FLIP ANIMATION ----------

    for(let i = 0; i < COLS; i++){

        setTimeout(()=>{

            board[currentRow][i].classList.add("flip");

        }, i * 180);

    }

    // ---------- WIN ----------

    if(guess === ANSWER){

        setTimeout(()=>{

            showWin();

        },1300);

        return;

    }

    attempts++;

    // ---------- HINT ----------

    if(attempts === 3){

        hintPopup.classList.remove("hidden");

    }

    // ---------- NEXT ROW ----------

    currentRow++;

    currentCol = 0;

    if(currentRow >= ROWS){

        setTimeout(()=>{

            showLose();

        },1200);

        return;

    }

    board[currentRow][0].classList.add("active");

}

// =====================================
// POPUPS
// =====================================

closeHint.onclick = ()=>{

    hintPopup.classList.add("hidden");

};

continueBtn.onclick = ()=>{

    losePopup.classList.add("hidden");

    page2.classList.add("hidden");

    page3.classList.remove("hidden");

    page3.style.display = "flex";

};
// =====================================
// PART 3 - WIN & LETTER
// =====================================

function showWin(){

    page2.classList.add("hidden");

    page3.classList.remove("hidden");

    page3.style.display = "flex";

}

function showLose(){

    losePopup.classList.remove("hidden");

}

// ==============================
// LETTER
// ==============================

letterClosed.addEventListener("click", () => {

    letterClosed.classList.add("hidden");

    letterOpen.classList.remove("hidden");

});

// ==============================
// VIDEO BUTTON
// ==============================

const videoBtn = document.getElementById("videoBtn");

const page4 = document.getElementById("page4");

videoBtn.addEventListener("click", () => {

    page3.classList.add("hidden");

    page4.classList.remove("hidden");

    document.getElementById("birthdayVideo").play();

});
// ==============================
// WORDLE KEYBOARD
// ==============================

const keys = document.querySelectorAll(".key");

keys.forEach(key => {

    key.addEventListener("click", () => {

        let value = key.dataset.key || key.textContent;

        if(value === "ENTER"){

            submitGuess();
            return;

        }

        if(value === "BACKSPACE" || value === "⌫"){

            eraseLetter();
            return;

        }

        addLetter(value);

    });

});
function paintKey(letter,state){

    const key = [...document.querySelectorAll(".key")].find(
        k => (k.dataset.key || k.textContent) === letter
    );

    if(!key) return;

    if(key.classList.contains("correct")) return;

    if(state === "correct"){

        key.classList.remove("present","absent");
        key.classList.add("correct");

    }else if(state === "present"){

        if(!key.classList.contains("present"))
            key.classList.add("present");

    }else{

        if(
            !key.classList.contains("correct") &&
            !key.classList.contains("present")
        ){
            key.classList.add("absent");
        }

    }

}