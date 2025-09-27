function add (x, y) {
    console.log(x + y);
    return x + y;
    
};

function subtract (x, y) {
    console.log (x - y);
    return x - y;
}

function multiply (x, y) {
    console.log (x * y);
    return x * y;
}

function divide (x, y) {
    console.log (x / y);
    return x / y;
}

let operator;
let numberArr = [];
let number;
let anotherNumberArr = [];
let anotherNumber;
let takeNumber1 = true; let takeNumber2 = false;
let result;
let resetAfterOperate = true;

function operate(op) {

    if (op == " + " ) {
        result = add(number, anotherNumber);
    }
    else if (op == " - "){
        result = subtract(number, anotherNumber);
    }
    else if (op == " * "){
        result = multiply (number, anotherNumber);
    }
    else if (op == " / "){
        result = divide(number, anotherNumber);
    }
}


let numBtn = document.querySelectorAll(".num");


function gettakeNumber1 () {
numBtn.forEach(num => num.addEventListener('click', function() {
        if (takeNumber1 == true && takeNumber2 == false) {
            result = undefined;
            numberArr.push(num.textContent);
            number = +numberArr.join("").replaceAll(" ", "");
            console.log(number)
            displayOnScreen();
        }
}))
}


let displayNum = document.querySelector("#number-display");
let displayOp = document.querySelector("#operator-display");

function displayOnScreen() {

    if (takeNumber1 == true)  {
    displayNum.textContent = number;
    }
    // displayOp.textContent = operator;

    if (operator)
        displayNum.textContent = "";

    if (takeNumber2 == true)  
        displayNum.textContent = anotherNumber; 

    if(!(result === undefined))
        displayNum.textContent = result;

}

let opBtn = document.querySelectorAll(".op");


function getOperator() {
    opBtn.forEach(op => op.addEventListener('click', function() {
        operator = op.textContent;
        console.log(operator)
        displayOnScreen()
        takeNumber1 = false;
        takeNumber2 = true;
    }))
}

function getAnotherNumber() {
    numBtn.forEach(num => num.addEventListener('click', function() {
        if (takeNumber1 == false && takeNumber2 == true) {
            result = undefined;
            anotherNumberArr.push(num.textContent);
            anotherNumber = +anotherNumberArr.join("").replaceAll(" ", "");
            console.log(anotherNumber);
            displayOnScreen();
        }
}))
}

let equalbtn = document.querySelector(".operate") 

function EvaluateResult() {
equalbtn.addEventListener('click', function(){ 
   
    operate(operator)
    displayOnScreen()
    resetAll()
    takeNumber1 = true;
    takeNumber2 = false;
    number = result
})

}

function resetAll() {

    number = 0
    operator = undefined;
    anotherNumber = 0;
    numberArr.length = 0;
    anotherNumberArr.length = 0;
    displayOp.textContent = ""

}



gettakeNumber1()
getOperator()
getAnotherNumber()
EvaluateResult()