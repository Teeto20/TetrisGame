const SHAPES = [
    [
        [0,1,0,0],
        [0,1,0,0],
        [0,1,0,0],
        [0,1,0,0]
    ],
    [
        [0,1,0],
        [0,1,0],
        [1,1,0]    
    ],
    [
        [1,1,0],
        [0,1,1],
        [0,0,0]
    ],
    [
        [0,1,1],
        [1,1,0],
        [0,0,0]
   ],
   [
        [1,1,1],
        [0,1,0],
        [0,0,0]
   ],
   [
        [1,1,1],
        [0,1,0],
        [0,0,0]
   ],
   [
        [1,1],
        [1,1]
   ]
]
const COLORS = [
    "black",
    "red",
    "blue",
    "green",
    "purple",
    "orange",
    "cyan",
    "yellow"
]
const ROWS = 20;
const COLS = 10;

let canvas = document.querySelector("#tetris");
let ctx = canvas.getContext("2d");
let score = document.querySelector("h2");
ctx.scale(30, 30);//block size 30*30 pixels

let pieceObj = null;
let grid = generateGrid();
let scoreCount = 0;



function generateRandomPiece() {
    let ran = Math.floor(Math.random() * 7);
    let piece = SHAPES[ran];
    let colorIndex = ran+1;
    let x = 4;
    let y = 0;
    return { piece, x, y, colorIndex };
}
setInterval(newGameState, 500);
function newGameState(){
    checkGrid();
    if(pieceObj == null){
        pieceObj = generateRandomPiece();
        renderPiece();
    }
    moveDown();
}   
function checkGrid(){
    let count = 0;
    for(let i = 0; i < grid.length; i++){
        let isFull = true;
        for(let j = 0; j < grid[i].length; j++){
            if(grid[i][j] == 0){
                isFull = false;
            }
        }
        if(isFull){
            grid.splice(i, 1);
            grid.unshift([ 0,0,0,0,0,0,0,0,0,0])
            count++;
        }
    }
    if(count == 1){
        scoreCount += 10;
    }
    else if(count == 2){
        scoreCount += 20;
    }
    else if(count == 3){
        scoreCount += 50;
    }
    else if(count > 3){
        scoreCount += 100;
    }   
    score.innerHTML = "Score: " + scoreCount;
}

function renderPiece(){
    let piece = pieceObj.piece;
    for(let i = 0; i < piece.length; i++){
        for(let j = 0; j < piece[i].length; j++){
            if(piece[i][j] == 1){
                ctx.fillStyle = COLORS[pieceObj.colorIndex];
                ctx.fillRect(pieceObj.x + j, pieceObj.y + i, 1, 1);
            }
        }
    }
}

function moveDown(){
    if(!collision(pieceObj.x, pieceObj.y+1))
        pieceObj.y++;
    else{
        for(let i = 0; i < pieceObj.piece.length; i++){
            for(let j = 0; j < pieceObj.piece[i].length; j++){
                if(pieceObj.piece[i][j] == 1){
                    let p = pieceObj.x + j;
                    let q = pieceObj.y + i;
                    grid[q][p] = pieceObj.colorIndex;
                }
            }
        }
        if(pieceObj.y <= 0){
            alert("Game Over! Score: " + scoreCount);
            window.location.href = "index2.html";
            grid = generateGrid();
            scoreCount = 0;
        }
        pieceObj = null;
    }
    renderGrid();
}
function moveLeft(){
    if(!collision(pieceObj.x-1, pieceObj.y))
        pieceObj.x--;
    
    renderGrid();
}
function moveRight(){
    if(!collision(pieceObj.x+1, pieceObj.y))
        pieceObj.x++;
    renderGrid();
}

function collision(x,y, newPiece){
    let piece = newPiece || pieceObj.piece;
    for(let i = 0; i < piece.length; i++){
        for(let j = 0; j < piece[i].length; j++){
            if(piece[i][j] == 1){
                let p = x + j;
                let q = y + i;   
                if(p>=0 && p<COLS && q>=0 && q<ROWS){
                    if(grid[q][p] > 0){
                        return true;
                    }
                } else{
                    return true;
                }
            }   
        }
    }
    return false;
}

function generateGrid(){
    let grid = [];
    for(let i = 0; i < ROWS; i++){
        grid.push([]);
        for(let j = 0; j < COLS; j++){
            grid[i].push(0);
        }
    }
    return grid;
}

function renderGrid(){
    for(let i = 0; i < grid.length; i++){
        for(let j = 0; j < grid[i].length; j++){
            ctx.fillStyle = COLORS[grid[i][j]];
            ctx.fillRect(j, i, 1, 1);
        }
    }
    renderPiece();
}

document.addEventListener("keydown", function(e){
    if(e.key == "ArrowLeft"){
        moveLeft();
    }else if(e.key == "ArrowRight"){
        moveRight();    
    }else if(e.key == "ArrowDown"){
        moveDown();
    }else if(e.key == "ArrowUp"){
        rotatePiece();
    }
    renderGrid();
});
function rotatePiece(){
    let piece = pieceObj.piece;
    let newPiece = [];

    for(let i = 0; i < piece.length; i++){
        newPiece.push([]);
        for(let j = 0; j < piece[i].length; j++){
            newPiece[i].push(0);
        }
    }
    for(let i = 0; i < piece.length; i++){
        for(let j = 0; j < piece[i].length; j++){
            newPiece[i][j] = piece[j][i];
        }
    }
    for(let i = 0; i < newPiece.length; i++){
        newPiece[i] = newPiece[i].reverse();
    }   
    
    if(!collision(pieceObj.x, pieceObj.y, newPiece)){
        pieceObj.piece = newPiece;
    }
    renderGrid();
}

