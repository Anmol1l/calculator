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

            if(numberArr.includes(".")){
                decimalbtn.disabled = true;
            }

            number = Number(numberArr.join("").replaceAll(" ", ""));
            console.log(number)
            displayOnScreen();
        }
}))
}


let displayNum = document.querySelector("#number-display");

function displayOnScreen() {

    if (takeNumber1 == true && !isNaN(number))  {
    displayNum.textContent = number;
    }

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

            if(anotherNumberArr.includes(".")){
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
equalbtn.addEventListener('click', function (){ 

    if (number && anotherNumber) {
   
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


const allowedNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.']

document.addEventListener('keyup', function(e) {
  let keyNumber = e.key;
  if (allowedNumbers.includes(keyNumber)) {

    if (takeNumber1 == true && takeNumber2 == false){

        result = undefined;
        decimalbtn.disabled = false;
        backspaceBtn.disabled = false;

        numberArr.push(keyNumber)
    

        if(numberArr.indexOf(".") !== numberArr.lastIndexOf(".")){
        numberArr.pop()
        }


        number = Number(numberArr.join("").replaceAll(" ", ""));
        displayOnScreen()
  }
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
  let keyAnotherNumber =e.key;
  if (allowedNumbers.includes(keyAnotherNumber)){

    if (takeNumber1 == false && takeNumber2 == true){

        decimalbtn.disabled = false;
        backspaceBtn.disabled = false;
        result = undefined;

        anotherNumberArr.push(keyAnotherNumber)

        if(numberArr.indexOf(".") !== numberArr.lastIndexOf(".")){
        numberArr.pop()
        }

        anotherNumber = Number(anotherNumberArr.join("").replaceAll(" ", ""));
        displayOnScreen();
  }
}
});

document.addEventListener('keyup', function(e) {
    if (e.key == 'Enter'){

        if (number && anotherNumber) {
            operate(operator)
            displayOnScreen()
            resetAll()
            takeNumber1 = true;
            takeNumber2 = false;
            number = result
            backspaceBtn.disabled = true;
    }
    }
})

document.addEventListener('keyup', function(e) {

    if(e.key == "Backspace") {
        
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
        }

})
