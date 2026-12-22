const container=document.querySelector("#grid-container");
const button=document.querySelector("#resize-btn");
function createGride(size) {
    container.innerHTML="";
    let squareSize=640/size;
    for(let i=0;i<size*size;i++){
        const square=document.createElement("div");
        square.classList.toggle("grid-square");
        square.style.width=`${squareSize}px`;
        square.style.height=`${squareSize}px`;
        square.addEventListener("mouseover",function(){
            square.style.backgroundColor="blue";
        })
        container.appendChild(square);
    }

    
}
button.addEventListener("click",function(){
    let ask=Number(prompt("Enter a number(1-100): "));
    if(!ask || ask<1 || ask>100){
        alert("Please enter a valid number between 1-100.")
        return;
    }
    
    createGride(ask);
})
