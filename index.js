const container = document.querySelector(".container");
//let numberOfSquaresPerSide = prompt("enter number of squares per side: ");

for(let i = 0; i<100; i++){
    const square = document.createElement("div");
    square.style.backgroundColor = "blue";
    square.style.color = "black";
    square.textContent = "block";
    square.style.margin = "3px";
    square.style.border = "2px solid black";
    container.appendChild(square);
}