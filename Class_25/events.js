function handleInput(e) {
    console.log(e.target.value);
    const result = e.target.value;
    const username = document.getElementById("user-name");
    username.innerText = result;
}

function roll(no) {
    const number = no.target.value;
    const n = document.getElementById("roll");
    n.innerText = number;
}

