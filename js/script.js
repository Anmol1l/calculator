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
let varNumber
let numberArr = [];
let number;
let anotherNumber = [];


function operate() {
    // number = +prompt("num");
    // operator = prompt ("op");
    // anotherNumber = +prompt("num2");

    if (operator == "+" )
        add(number, anotherNumber);

    else if (operator == "-")
        subtract(number, anotherNumber);
    else if (operator == "*")
        multiply (number, anotherNumber);
    else if (operator == "/")
        divide(number, anotherNumber);

}
// operate()

let numBtn = document.querySelectorAll(".num");


function getNumber1 () {
numBtn.forEach(num => num.addEventListener('click', function() {
    numberArr.push(num.textContent);
    number = +numberArr.join("").replaceAll(" ", "");
    console.log(number)
    displayNumber();

}))
}


let displayNum = document.querySelector("#number-display");
let displayOp = document.querySelector("#operator-display");

function displayNumber() {
    displayNum.textContent = number;
    displayOp.textContent = operator;
    if (operator)
    displayNum.textContent = "";        
}

let opBtn = document.querySelectorAll(".op");


function getOperator() {
    opBtn.forEach(op => op.addEventListener('click', function() {
        operator = op.textContent;
        console.log(operator)
        displayNumber()
    }))
}
getNumber1()
getOperator()


// function getAnotherNumber() {
//     numBtn.
// }




// function displayOperator() {
//     displayOp.textContent = operator;
//     displayNum.textContent = "";
// }