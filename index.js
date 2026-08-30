const container = document.querySelector(".container");

function gridLayout(ns){
    let sideLength = Math.floor(960/ns);
    for(let i = 0; i<ns; i++){
        for(let j = 0; j<ns; j++){
            const square = document.createElement("div");
            square.style.width = sideLength + "px";
            square.style.height = sideLength + "px";
            square.classList.add("blocks");
            square.addEventListener("mouseenter", ()=>{
                const r = Math.floor(Math.random()*256);
                const g = Math.floor(Math.random()*256);
                const b = Math.floor(Math.random()*256);
                square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            });
            container.appendChild(square);
        }
    }
}
gridLayout(10);

const btn = document.querySelector(".btn");
btn.addEventListener("click", ()=>{
    container.innerHTML = "";
    let nosps = prompt("enter number of squares per side: ");
    if(nosps>192){
        nosps = 192;
        console.log("for smooth experience limited to 96");
    }
    if(nosps<=0){
        nosps = 10;
        console.log("negative squares per sides don't exist");
    }
    gridLayout(nosps);
});