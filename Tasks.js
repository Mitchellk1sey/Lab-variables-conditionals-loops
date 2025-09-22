//task 1 
function task_1() {
    let firstNumber = prompt("Input any number you want: ");
    firstNumber = parseInt(firstNumber);

    document.querySelector("#qty").innerHTML = `Quantity: ${firstNumber}`;

    let secondNumber = prompt("input the percentage amount you want to take:");
    secondNumber = parseInt(secondNumber);

    let percentageNumber = secondNumber * 0.01; 
    let product = firstNumber * percentageNumber; 

    document.querySelector("#task1output").innerHTML = `${secondNumber}% of Quantity, ${firstNumber}, is ${product}`;
}
//task 2 
function task_2() {
    let grade = prompt("Enter a number between 1 - 100: ");
    grade = parseInt(grade); 

    let letterGrade_if = "";
    let letterGrade_switch = "";

    if (grade >= 91 && grade <= 100) {
        letterGrade_if = "A";
    }
    else if (grade >= 81 && grade <= 90) {
        letterGrade_if = "B";
    }
    else if (grade >= 71 && grade <= 80) {
        letterGrade_if = "C";
    }
    else if (grade >= 61 && grade <= 70) {
        letterGrade_if = "D";
    } 
    else if (grade >= 0 && grade <= 60) {
        letterGrade_if = "F";
    }
    else {
        letterGrade_if = "invalid number";
    }

    // switch statement 
    switch (true) {
        case (grade >= 91 && grade <= 100):
            letterGrade_switch = "A";
            break;
        case (grade >= 81 && grade <= 90):
            letterGrade_switch = "B";
            break;
        case (grade >= 71 && grade <= 80):
            letterGrade_switch = "C";
            break;
        case (grade >= 61 && grade <= 70):
            letterGrade_switch = "D";
            break; 
        case (grade >= 0 && grade <= 60):
            letterGrade_switch = "F";
            break; 
        default: 
            letterGrade_switch = "Invalid number";
    }
    document.querySelector("#task2output").innerHTML = `(a) If-Else: Your grade is ${letterGrade_if}<br>(b) Switch: Your grade is ${letterGrade_switch}`;
}
//task 3
function task_3() {
    let professor = prompt("Enter the punishing professor's name: ");
    let punishmentLine = prompt("Enter the line to be written: ");

    let times = prompt("How many times should the line be written?");
    times = parseInt(times);

    document.querySelector("#task3output").innerHTML = `Professor ${professor} ordered Harry to write the following line ${times} times. Check the console!`;

    for (let i = 1; i <= times; i++) {
        console.log(`${i}: ${punishmentLine}`);
    }
}
//task 4
function task_4() {
    let professor = prompt("Enter the punishing professor's name: ");
    let punishmentLine = prompt ("Enter the line to be written: ");
    let times = prompt("How mant times should the line be written: ");
    
    if (isNaN(times) || times <=0) {
        alert("You need to enter a valid number");
        return; 
    }

    let output = `Professor ${professor} ordered Harry to write the following line ${times} times. Check the console!`;

    let i = 1; 
    while (i <= times) {
        output += `${i}: ${punishmentLine}<br>`;
        i++;
    }
    document.querySelector("#task4output").innerHTML = output;
}

//task 5  
const task_5 = () => {
    let professor = prompt("Enter the punishing professor's name: ");
    let punishmentLine = prompt ("Enter the line to be written: ");
    let times = prompt("How mant times should the line be written: ");
    
let output = `Professor ${professor} ordered Harry to write the following line ${times} times. Check the console!`;

let i = 1; 
while (i <= times) {
    output += `${i}: ${punishmentLine}<br>`;
    i++;
}
document.querySelector("#task5output").innerHTML = output; 
}
//task 6
function task_6() {
    let output = "";
    output += "<h2>First strategy: nested loops</h2>";
    for (let factor1 = 1; factor1 <= 12; factor1++) {
        for (let factor2 = 1; factor2 <= 12; factor2++) {
            output += `${factor1} x ${factor2} = ${factor1 * factor2}<br>`;
        }
        output += "<br>";
    }

    output += "<h2>Second Strategy: function in a loop</h2>";
    function createtables(factor) {
        for (let i = 1; i <=12; i++) {
            output += `${factor} x ${i} = ${factor * i}<br>`;
        }
        output += "<br>";
    }

    for (let factor1 = 1; factor1 <= 12; factor1++) {
        createtables(factor1);
    }

    output += "<h2>third strategy: funciton calls another function </h2>";
    const displaytables = (num, delimiter) => {
        for (let i = 1; i <= delimiter; i++) {
            output += `${num} x ${i} = ${num * 1}<br>`;
        }
        output += "<br>";
    };

    const alltables = (limiter) => {
        for (let factor = 1; factor <= 12; factor++) {
            displaytables(factor, limiter);
        }
    };

    alltables(12);
    document.querySelector("#task6output").innerHTML = output; 
}

//task 7 
function task_7() {
    let output = "<h2>Task 7: hoisting</h2>";
    /*
    hoisting in javascript is when certian declarations are moved to the top of the code before it runs. it doesn't physically move the code.
    for functions, complete function declarations are available anywhere, even if you call them before they show in the file. 
    for variables, I used the var which is hoisted once it is given an assigned line. 
    */
    //example for hoisting
    showresult(); 
    function showresult() {
        output += "function hoisting: i was able to run add numbers before it was defined" + addNumbers(5, 7) + "<br>";
    }
    function addNumbers(a, b) {
        return a + b; 
    }

    output += "variable hoisitng with var: <br>";
    output += `before declaration, color = ${color}<br>`;
    var color = "blue";
    output +=  `after declaration, color = ${color}<br>`;

    document.querySelector("#task7output").innerHTML = output; 

    
}
