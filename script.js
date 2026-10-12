const resetButton = document.querySelector("#resetButton");
const hideButton = document.querySelector("#hideButton");
const endGameScreen = document.querySelector("#endGameScreen");
const winner = document.querySelector("#winner");
const result = document.querySelector("#result");

const fields = [
    document.querySelector("#field1"),
    document.querySelector("#field2"),
    document.querySelector("#field3"),
    document.querySelector("#field4"),
    document.querySelector("#field5"),
    document.querySelector("#field6"),
    document.querySelector("#field7"),
    document.querySelector("#field8"),
    document.querySelector("#field9")
];

var whoseTurn = false;  // false - O, true - X
var whoseField = [0, 0, 0, 0, 0, 0, 0, 0, 0];  // 0 - nobody's, 1 - X, 2 - O
var disabledField = [false, false, false, false, false, false, false, false, false];

function play(field) {
    if (!disabledField[field]) {
        disabledField[field] = true;

        if (!whoseTurn) {
            fields[field].value = "X";
            whoseTurn = true;
            whoseField[field] = 1;
        }
        else {
            fields[field].value = "O";
            whoseTurn = false;
            whoseField[field] = 2;
        }

        checkTheResult();
    }
}

function checkTheResult() {
    if ((whoseField[0] != 0 && whoseField[0] == whoseField[1] && whoseField[1] == whoseField[2]) || (whoseField[0] != 0 && whoseField[0] == whoseField[4] && whoseField[4] == whoseField[8]) || (whoseField[0] != 0 && whoseField[0] == whoseField[3] && whoseField[3] == whoseField[6])) {
        writeTheResult(whoseField[0]);
        disabledField = [true, true, true, true, true, true, true, true, true];
    }
    else if ((whoseField[8] != 0 && whoseField[8] == whoseField[7] && whoseField[7] == whoseField[6]) || (whoseField[8] != 0 && whoseField[8] == whoseField[5] && whoseField[5] == whoseField[2])) {
        writeTheResult(whoseField[8]);
        disabledField = [true, true, true, true, true, true, true, true, true];
    }
    else if ((whoseField[2] != 0 && whoseField[2] == whoseField[4] && whoseField[4] == whoseField[6]) || (whoseField[3] != 0 && whoseField[3] == whoseField[4] && whoseField[4] == whoseField[5]) || (whoseField[1] != 0 && whoseField[1] == whoseField[4] && whoseField[4] == whoseField[7])) {
        writeTheResult(whoseField[4]);
        disabledField = [true, true, true, true, true, true, true, true, true];
    }
    else if (disabledField.every(v => v === true)) {
        writeTheResult(0);
    }
}

function writeTheResult(whoWon) {
    if (whoWon == 1) {
        result.innerHTML = "!!! YOU WON !!!";
        winner.innerHTML = "X";
        endGameScreen.style.visibility = "visible";
    }
    else if (whoWon == 2) {
        result.innerHTML = "!!! YOU WON !!!";
        winner.innerHTML = "O";
        endGameScreen.style.visibility = "visible";
    }
    else if (whoWon == 0) {
        result.innerHTML = "!!! DRAW !!!";
        winner.innerHTML = "";
        endGameScreen.style.visibility = "visible";
    }
}

resetButton.addEventListener("click", function() {
    whoseTurn = false;
    disabledField = [false, false, false, false, false, false, false, false, false];
    whoseField = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (var i = 0; i < 9; i++) {
        fields[i].value = "";
    }
});

hideButton.addEventListener("click", function() {
    setTimeout(function () {
        endGameScreen.style.visibility = "hidden";
    }, 200);
});

fields[0].addEventListener("click", function() {
    play(0);
});
fields[1].addEventListener("click", function() {
    play(1);
});
fields[2].addEventListener("click", function() {
    play(2);
});
fields[3].addEventListener("click", function() {
    play(3);
});
fields[4].addEventListener("click", function() {
    play(4);
});
fields[5].addEventListener("click", function() {
    play(5);
});
fields[6].addEventListener("click", function() {
    play(6);
});
fields[7].addEventListener("click", function() {
    play(7);
});
fields[8].addEventListener("click", function() {
    play(8);
});
