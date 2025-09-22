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
let takeNumber1 = true;

function operate() {

    if (operator == "+" )
        add(number, anotherNumber);

    else if (operator == "-")
        subtract(number, anotherNumber);
    else if (operator == "*")
        multiply (number, anotherNumber);
    else if (operator == "/")
        divide(number, anotherNumber);

}

let numBtn = document.querySelectorAll(".num");


function gettakeNumber1 () {
numBtn.forEach(num => num.addEventListener('click', function() {
        if (takeNumber1 == true) {
            
            numberArr.push(num.textContent);
            number = +numberArr.join("").replaceAll(" ", "");
            console.log(number)
            displayNumber();
        }
}))
}


let displayNum = document.querySelector("#number-display");
let displayOp = document.querySelector("#operator-display");

function displayNumber() {
    displayNum.textContent = number;
    displayOp.textContent = operator;
    if (operator)
    displayNum.textContent = "";
    if (takeNumber1 == false)  
        displayNum.textContent = anotherNumber; 
}

let opBtn = document.querySelectorAll(".op");


function getOperator() {
    opBtn.forEach(op => op.addEventListener('click', function() {
        operator = op.textContent;
        console.log(operator)
        displayNumber()
        takeNumber1 = false;
    }))
}
gettakeNumber1()
getOperator()

function getAnotherNumber() {
    numBtn.forEach(num => num.addEventListener('click', function() {
        if (takeNumber1 == false) {
            anotherNumberArr.push(num.textContent);
            anotherNumber = +anotherNumberArr.join("").replaceAll(" ", "");
            console.log(anotherNumber);
            displayNumber();
        }
}))
}
getAnotherNumber()
