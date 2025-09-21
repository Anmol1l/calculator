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

let numbtn = document.querySelectorAll(".num")

    numbtn.forEach(num => num.addEventListener('click', function() {
        numberArr.push(num.textContent)
        number = numberArr.join("").replaceAll(" ", "");
        displayNumber()
    }))



let display = document.querySelector(".display");

function displayNumber() {
    
    display.textContent = number
}