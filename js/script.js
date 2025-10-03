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

    if (op == "+" ) {
        result = add(number, anotherNumber);
    }
    else if (op == "-"){
        result = subtract(number, anotherNumber);
    }
    else if (op == "*"){
        result = multiply (number, anotherNumber);
    }
    else if (op == "/"){
        result = divide(number, anotherNumber);
    }
}


let numBtn = document.querySelectorAll(".num");
let decimalbtn =document.querySelector(".decimal")
let backspaceBtn = document.querySelector(".backspace")


function gettakeNumber1 () {
numBtn.forEach(num => num.addEventListener('click', function() {

        if (takeNumber1 == true && takeNumber2 == false) {
            result = undefined;
            decimalbtn.disabled = false;
            backspaceBtn.disabled = false;

            numberArr.push(num.textContent);

            if(numberArr.includes(" . ")){
                decimalbtn.disabled = true;
            }

            number = Number(numberArr.join("").replaceAll(" ", ""));
            console.log(number)
            displayOnScreen();
        }
}))
}


let displayNum = document.querySelector("#number-display");
// let displayOp = document.querySelector("#operator-display");

function displayOnScreen() {

    if (takeNumber1 == true && !isNaN(number))  {
    displayNum.textContent = number;
    }
    // displayOp.textContent = operator;

    // if (operator)
    //     displayNum.textContent = "";

    if (takeNumber2 == true && !isNaN(anotherNumber)) {
        displayNum.textContent = "";
        displayNum.textContent = anotherNumber; 
    }

    if(!(result === undefined))
        displayNum.textContent = result;

}

let opBtn = document.querySelectorAll(".op");


function getOperator() {
    opBtn.forEach(op => op.addEventListener('click', function() {
        operator = op.textContent;
        console.log(operator)
        takeNumber1 = false;
        takeNumber2 = true;
    }))
}

function getAnotherNumber() {
    numBtn.forEach(num => num.addEventListener('click', function() {
        if (takeNumber1 == false && takeNumber2 == true) {
            decimalbtn.disabled = false;
            backspaceBtn.disabled = false;
            result = undefined;

            anotherNumberArr.push(num.textContent);

            if(anotherNumberArr.includes(" . ")){
                decimalbtn.disabled = true;
            }
            anotherNumber = Number(anotherNumberArr.join("").replaceAll(" ", ""));
            console.log(anotherNumber);
            displayOnScreen();
        }
}))
}

let equalbtn = document.querySelector(".operate") 

function EvaluateResult() {
equalbtn.addEventListener('click', function result(){ 

    if (number || anotherNumber) {
   
    operate(operator)
    displayOnScreen()
    resetAll()
    takeNumber1 = true;
    takeNumber2 = false;
    number = result
    backspaceBtn.disabled = true;

    }
})

}

function resetAll() {

    number = 0
    operator = undefined;
    anotherNumber = 0;
    numberArr.length = 0;
    anotherNumberArr.length = 0;
    // displayOp.textContent = ""

}

let clearBtn = document.querySelector(".clear")
clearBtn.addEventListener('click', () => {
    resetAll();
    result = undefined;
    displayNum.textContent = ""
})

backspaceBtn.addEventListener('click', () => {
    if (takeNumber1 == true && takeNumber2 == false){
        numberArr.pop();
        number = Number(numberArr.join("").replaceAll(" ", ""));
        displayOnScreen();
    }
    else if(takeNumber1 == false && takeNumber2 == true) {
        anotherNumberArr.pop();
        anotherNumber = Number(anotherNumberArr.join("").replaceAll(" ", ""));
        displayOnScreen();
    }
    else if (result) {
        backspaceBtn.disabled = true;
    }

})

gettakeNumber1()
getOperator()
getAnotherNumber()
EvaluateResult()


// function keyboardSupport() {

// }

document.addEventListener('keyup', function(e) {
  let keyNumber = parseInt(e.key);
  if (takeNumber1 == true && takeNumber2 == false && !isNaN(keyNumber)){
    numberArr.push(keyNumber)
    number = Number(numberArr.join("").replaceAll(" ", ""));
    displayOnScreen()
  }
});

document.addEventListener('keyup', function(e) {
    let keyOperator = e.key;
    if (keyOperator == "+" || keyOperator == "-" || keyOperator == "*" || keyOperator == "/")
        {
        operator = keyOperator;
        takeNumber1 = false;
        takeNumber2 = true;
        }

})

document.addEventListener('keyup', function(e) {
  let keyAnotherNumber = parseInt(e.key);
  if (takeNumber1 == false && takeNumber2 == true && !isNaN(keyAnotherNumber)){
    anotherNumberArr.push(keyAnotherNumber)
    anotherNumber = Number(anotherNumberArr.join("").replaceAll(" ", ""));
    displayOnScreen();
  }
});

// document.addEventListener('keyup', function(e) {
//     if (e.key == 'Enter')
//         result()
// })