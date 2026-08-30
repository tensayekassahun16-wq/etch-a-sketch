const container = document.querySelector(".container");
let numberOfSquaresPerSide = prompt("enter number of squares per side: ");
let sideLength = Math.floor(960/numberOfSquaresPerSide);

for(let i = 0; i<numberOfSquaresPerSide; i++){
    for(let j = 0; j<numberOfSquaresPerSide; j++){
        const square = document.createElement("div");
        square.style.width = sideLength + "px";
        square.style.height = sideLength + "px";
        square.classList.add("blocks");
        container.appendChild(square);
    }
}