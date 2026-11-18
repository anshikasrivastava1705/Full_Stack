// window.console.log("Hello");
// window.alert("Hii");

console.log(window);

console.log(document.title);
// document.title = "My Page";

window.console.dir(window.document);

console.log(document.body.children);
console.log(document.body.children[0]);
console.log(document.body.children[1].children);
console.log(document.body.children[1].children[0]);


const res = document.querySelectorAll("ul p");
console.log(res);

const title = document.getElementById("title");
console.log (title);
title.style.color = "crimson";
title.style.backgroundColor = "lightpink";


const bag = document.getElementsByClassName("item special");
console.log(bag);

// console.log(document.querySelector(".special"));
// console.log(document.querySelectorAll(".special")[0]);

console.log(document.querySelector(".note"));

const par = document.querySelector("p");
console.log(par);
par.style.color = "blue";


const note = document.querySelector(".note");
console.log(note.innerText);
console.log(note.innerHTML);
note.innerText = "Prices in <i>USD</i>";
note.innerHTML = "Prices in <i>USD</i>";


const newItem = document.createElement("li");
newItem.innerText = "Eraser";
console.log(newItem);
const parent = document.getElementById("list");
parent.appendChild(newItem);