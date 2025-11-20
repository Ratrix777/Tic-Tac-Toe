const resetButton = document.querySelector("#resetButton");
const hideButton = document.querySelector("#hideButton");
const endGameScreen = document.querySelector("#endGameScreen");
const winner = document.querySelector("#winner");
const result = document.querySelector("#result");
const field1 = document.querySelector("#field1");
const field2 = document.querySelector("#field2");
const field3 = document.querySelector("#field3");
const field4 = document.querySelector("#field4");
const field5 = document.querySelector("#field5");
const field6 = document.querySelector("#field6");
const field7 = document.querySelector("#field7");
const field8 = document.querySelector("#field8");
const field9 = document.querySelector("#field9");
var whoseTurn = false;  // false - O, true - X
var onlyOnce = false;  // checks the result only once
var whoWon = 0;  // takes the value of whoseField
// whoseField: 0 - nobody's, 1 - X, 2 - O
var whoseField1 = 0, whoseField2 = 0, whoseField3 = 0, whoseField4 = 0, whoseField5 = 0, whoseField6 = 0, whoseField7 = 0, whoseField8 = 0, whoseField9 = 0;
var disabled1 = false, disabled2 = false, disabled3 = false, disabled4 = false, disabled5 = false, disabled6 = false, disabled7 = false, disabled8 = false, disabled9 = false;

function play(field) {
    if (field == 1 && !disabled1) {
        disabled1 = true;
        if (!whoseTurn) {
            field1.value = "X";
            whoseTurn = true;
            whoseField1 = 1;
        }
        else {
            field1.value = "O";
            whoseTurn = false;
            whoseField1 = 2;
        }
    }
    if (field == 2 && !disabled2) {
        disabled2 = true;
        if (!whoseTurn) {
            field2.value = "X";
            whoseTurn = true;
            whoseField2 = 1;
        }
        else {
            field2.value = "O";
            whoseTurn = false;
            whoseField2 = 2;
        }
    }
    if (field == 3 && !disabled3) {
        disabled3 = true;
        if (!whoseTurn) {
            field3.value = "X";
            whoseTurn = true;
            whoseField3 = 1;
        }
        else {
            field3.value = "O";
            whoseTurn = false;
            whoseField3 = 2;
        }
    }
    if (field == 4 && !disabled4) {
        disabled4 = true;
        if (!whoseTurn) {
            field4.value = "X";
            whoseTurn = true;
            whoseField4 = 1;
        }
        else {
            field4.value = "O";
            whoseTurn = false;
            whoseField4 = 2;
        }
    }
    if (field == 5 && !disabled5) {
        disabled5 = true;
        if (!whoseTurn) {
            field5.value = "X";
            whoseTurn = true;
            whoseField5 = 1;
        }
        else {
            field5.value = "O";
            whoseTurn = false;
            whoseField5 = 2;
        }
    }
    if (field == 6 && !disabled6) {
        disabled6 = true;
        if (!whoseTurn) {
            field6.value = "X";
            whoseTurn = true;
            whoseField6 = 1;
        }
        else {
            field6.value = "O";
            whoseTurn = false;
            whoseField6 = 2;
        }
    }
    if (field == 7 && !disabled7) {
        disabled7 = true;
        if (!whoseTurn) {
            field7.value = "X";
            whoseTurn = true;
            whoseField7 = 1;
        }
        else {
            field7.value = "O";
            whoseTurn = false;
            whoseField7 = 2;
        }
    }
    if (field == 8 && !disabled8) {
        disabled8 = true;
        if (!whoseTurn) {
            field8.value = "X";
            whoseTurn = true;
            whoseField8 = 1;
        }
        else {
            field8.value = "O";
            whoseTurn = false;
            whoseField8 = 2;
        }
    }
    if (field == 9 && !disabled9) {
        disabled9 = true;
        if (!whoseTurn) {
            field9.value = "X";
            whoseTurn = true;
            whoseField9 = 1;
        }
        else {
            field9.value = "O";
            whoseTurn = false;
            whoseField9 = 2;
        }
    }
    checkTheResult();
}

function checkTheResult() {
    if (!onlyOnce) {
        if (disabled1 == true && disabled2 == true && disabled3 == true && disabled4 == true && disabled5 == true && disabled6 == true && disabled7 == true && disabled8 == true && disabled9 == true) {
            result.innerHTML = "!!! DRAW !!!";
            winner.innerHTML = "";
            endGameScreen.style.visibility = "visible";
            onlyOnce = true;
        }

        if ((whoseField1 != 0 && whoseField2 != 0 && whoseField3 != 0 && whoseField1 == whoseField2 && whoseField2 == whoseField3) || (whoseField1 != 0 && whoseField5 != 0 && whoseField9 != 0 && whoseField1 == whoseField5 && whoseField5 == whoseField9) || (whoseField1 != 0 && whoseField4 != 0 && whoseField7 != 0 && whoseField1 == whoseField4 && whoseField4 == whoseField7)) {
            whoWon = whoseField1;
            disabled1 = true, disabled2 = true, disabled3 = true, disabled4 = true, disabled5 = true, disabled6 = true, disabled7 = true, disabled8 = true, disabled9 = true;
        }
        else if ((whoseField9 != 0 && whoseField8 != 0 && whoseField7 != 0 && whoseField9 == whoseField8 && whoseField8 == whoseField7) || (whoseField9 != 0 && whoseField6 != 0 && whoseField3 != 0 && whoseField9 == whoseField6 && whoseField6 == whoseField3)) {
            whoWon = whoseField9;
            disabled1 = true, disabled2 = true, disabled3 = true, disabled4 = true, disabled5 = true, disabled6 = true, disabled7 = true, disabled8 = true, disabled9 = true;
        }
        else if ((whoseField3 != 0 && whoseField5 != 0 && whoseField7 != 0 && whoseField3 == whoseField5 && whoseField5 == whoseField7) || (whoseField4 != 0 && whoseField5 != 0 && whoseField6 != 0 && whoseField4 == whoseField5 && whoseField5 == whoseField6) || (whoseField2 != 0 && whoseField5 != 0 && whoseField8 != 0 && whoseField2 == whoseField5 && whoseField5 == whoseField8)) {
            whoWon = whoseField5;
            disabled1 = true, disabled2 = true, disabled3 = true, disabled4 = true, disabled5 = true, disabled6 = true, disabled7 = true, disabled8 = true, disabled9 = true;
        }

        if (whoWon == 1) {
            result.innerHTML = "!!! YOU WON !!!";
            winner.innerHTML = "X";
            endGameScreen.style.visibility = "visible";
            onlyOnce = true;
        }
        else if (whoWon == 2) {
            result.innerHTML = "!!! YOU WON !!!";
            winner.innerHTML = "O";
            endGameScreen.style.visibility = "visible";
            onlyOnce = true;
        }
    }
}

resetButton.addEventListener("click", function() {
    whoseField1 = 0, whoseField2 = 0, whoseField3 = 0, whoseField4 = 0, whoseField5 = 0, whoseField6 = 0, whoseField7 = 0, whoseField8 = 0, whoseField9 = 0;
    whoseTurn = false;
    whoWon = 0;
    disabled1 = false, disabled2 = false, disabled3 = false, disabled4 = false, disabled5 = false, disabled6 = false, disabled7 = false, disabled8 = false, disabled9 = false;
    onlyOnce = false;
    field1.value = "";
    field2.value = "";
    field3.value = "";
    field4.value = "";
    field5.value = "";
    field6.value = "";
    field7.value = "";
    field8.value = "";
    field9.value = "";
});

hideButton.addEventListener("click", function() {
    setTimeout(function () {
        endGameScreen.style.visibility = "hidden";
    }, 200);
});

field1.addEventListener("click", function() {
    play(1);
});
field2.addEventListener("click", function() {
    play(2);
});
field3.addEventListener("click", function() {
    play(3);
});
field4.addEventListener("click", function() {
    play(4);
});
field5.addEventListener("click", function() {
    play(5);
});
field6.addEventListener("click", function() {
    play(6);
});
field7.addEventListener("click", function() {
    play(7);
});
field8.addEventListener("click", function() {
    play(8);
});
field9.addEventListener("click", function() {
    play(9);
});
