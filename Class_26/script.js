// setTimeout(function () {
//     console.log("Woke up");
//     setTimeout(function () {
//         console.log("Brushed teeth");
//         setTimeout(function () {
//             console.log("Had breakfast");
//         }, 1000);
//     }, 1000);
// }, 1000);

//---------------------------------------------------------------

// function showBattery() {
//     const battery = navigator.getBattery();
//     console.log(battery);
// }
// showBattery();


// async function showBattery() {
//     const battery = await navigator.getBattery();
//     console.log(battery);
//     console.log("Level: " + battery.level);
//     console.log("Charging: " + battery.charging);
// }
// showBattery();
// console.log("Before");
// showBattery();
// console.log("After");

//---------------------------------------------------------------

// written by the food app - you can't change this
// function placeOrder(item, callback) {
//     console.log("Order placed: " + item);
//     callback();
//     callback();
// }

// written by you
// placeOrder("Pizza", function () {
//     console.log("Payment of ₹500 done");
// });

//---------------------------------------------------------------

const URL = "https://dummyjson.com/products"
// function getData() {
//     fetch(URL);
// }


async function getData() {
    try {
        const res = await fetch(URL);
        console.log(res);
        const data = await res.json();
        renderUI(data);
    }
    catch (err) {
        alert("Something went wrong!")
        console.log(err);
    }
}


function renderUI(data){
    console.log(data);
    // const products = data.products;
    const {products} = data;
    console.log(products);

    let i = 0;
    while (i<products.length) {
        
        const newContainer = document.createElement("div");
        newContainer.className = "card-container"
        newContainer.innerHTML = `<img src = "${products[i].thumbnail}"> <h3> ${products[i].title} : ${products[i].price} </h3>`
        const parent = document.getElementById("root");
        parent.appendChild(newContainer)
        i++;
    }
}