let boxes = document.querySelectorAll(".cell");
let reset = document.querySelector("#reset-button");
let turn = true;
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newGameBtn = document.querySelector("#new-btn");
let count=0;
const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
const resetGame = () => {
    enableboxs();
    msgcontainer.classList.add("hide");
    count=0;
}
const showwinner = (winner) => {
    msg.innerText = `Winner is ${winner}.`;
    msgcontainer.classList.remove("hide");
    disableboxs();
}
const Draw = () => {
    msg.innerText = `Draw`;
    msgcontainer.classList.remove("hide");
    disableboxs();
}

const disableboxs = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableboxs = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");

        if (box.textContent === "") {
            box.textContent = turn ? "X" : "O";
            turn = !turn;
            count++;
            winCheck();
            if(count==9){
                console.log("draw");
                Draw();
            }
        }
    });
});

const winCheck = () => {

    for (let pattren of wins) {
    let box0 = boxes[pattren[0]].innerText;
    let box1 = boxes[pattren[1]].innerText;
    let box2 = boxes[pattren[2]].innerText;

    if(box0 !== "" && box1 !=="" && box2 !==""){
    if(box0 === box1 && box1 === box2){
        console.log(box0 + " is the winner");
        showwinner(box0);
    }
    }
}
};

newGameBtn.addEventListener("click", resetGame);
reset.addEventListener("click",resetGame);