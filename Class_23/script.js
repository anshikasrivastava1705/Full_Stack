//Function Declaration
// function add(a,b) {
//     const ans = a + b;
//     return ans;
// }

// function calculate (x,y) {
//     const res = add(x,y);
//     console.log(res);
// }

// calculate (10,20);

//-----------------------------------------------------

//(Named) Function Assignment
//const a = 18;
//const b = "Hi";
//const abc = function xyz() {}

//-----------------------------------------------------

//(Anonymous) Function Assignment
//const a = 18;
//const b = "Hi";
//const abc = function () {}

//-----------------------------------------------------

//(Arrow) Function Assignment
//const abc = () => {}

//-----------------------------------------------------

function add(a,b) {
    const ans = a + b;
    return ans;
}

function mul (a,b) {
    const ans = a * b;
    return ans;
}

function even (a,b) {
    if (a % 2 == 0 || b % 2 == 0) {
        return "Yes"
    }
    else {
        return "No"
    }
}
function calculate (x,y,z) {   //Higher Order Function
    const res = z(x,y);
    console.log(res);
}

const m = 10;
const n = 20;
calculate (m, n, add);      //Callback
calculate (m, n, mul);
calculate (m, n, even);