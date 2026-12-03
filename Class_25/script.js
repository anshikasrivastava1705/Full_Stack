function handleInput(e) {
    console.log(e);
    console.log(e.target.value);

    if (e.ctrlKey == true && e.key == "v") {
        alert("Not allowed");
    }
}


let num1 = 0;
let num2 = 0;
let op = "+";

function handleInput1 (n1) {
    num1 = n1.target.value;
}

function handleInput2 (n2) {
    num2 = n2.target.value;
}

function operator(e) {
    op = e.target.value;
}

function Result() {
    let res = 0;
    if (op == "+") {
        res = Number(num1) + Number(num2);
    }
    else if (op == "-") {
        res = Number(num1) - Number(num2);
    }
    const out = document.getElementById("result");
    out.innerText = res;
}

function handleResult () {
    // const result = Number(num1) + Number(num2)
    const result = num1 - -num2
    const out = document.getElementById("result");
    out.innerText = result;
}