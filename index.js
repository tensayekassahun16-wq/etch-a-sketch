const container = document.querySelector(".container");
let numberOfSquaresPerSide = 10;

function gridLayout(ns){
    ns = numberOfSquaresPerSide;
    let sideLength = Math.floor(960/ns);
    for(let i = 0; i<ns; i++){
        for(let j = 0; j<ns; j++){
            const square = document.createElement("div");
            square.style.width = sideLength + "px";
            square.style.height = sideLength + "px";
            square.classList.add("blocks");
            container.appendChild(square);
        }
    }
}
gridLayout(numberOfSquaresPerSide);

const btn = document.querySelector(".btn");
btn.addEventListener("click", ()=>{
    container.innerHTML = "";
    let nosps = prompt("enter number of squares per side: ");
    if(nosps>96){
        nosps = 96;
        console.log("for smooth experience limited to 96");
    }
    if(nosps<=0){
        nosps = 10;
        console.log("negative squares per sides don't exist");
    }
    numberOfSquaresPerSide = nosps;
    gridLayout(numberOfSquaresPerSide);
});