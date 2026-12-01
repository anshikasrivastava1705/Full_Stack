// function helloWorld () {
//     console.log("Hello World !!")
// }

// console.log("Hello");
// window.setTimeout(helloWorld, 5000);
// console.log("World");

//------------------------------------------------------

// function add(a,b) {
//     const ans = a + b;
//     console.log(ans)
// }

// setTimeout (add, 1000, 5, 20);

//------------------------------------------------------

// console.log("START")
// function show() {
//     console.log("HI");
// }
// setTimeout (show,0);
// console.log("END")

//------------------------------------------------------

// function startStopWatch() {
//     setInterval (helper, 1000);
// }

// function helper () {
    // get old value
//     const timeElement = document.getElementById("time");
    // convert it to number
//     const oldValue = timeElement.innerText;
    // add 1 to it
//     const newValue = Number(oldValue) + 1;
    // store new value
//     timeElement.innerText = newValue
// }

//------------------------------------------------------

let seconds = 1;
let id = null;

function display() {
    const timeElement = document.getElementById("time");
    timeElement.innerText = seconds;
    seconds ++ ;
}

function startStopWatch () {
    id = setInterval (display, 1000);

    // document.querySelector("button").style.display = "None"

    document.querySelector("button").disabled = true;

    document.querySelectorAll("button")[1].disabled = false;
}

function stopStopWatch () {
    clearInterval(id)
}