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

let number, operator, anotherNumber;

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

