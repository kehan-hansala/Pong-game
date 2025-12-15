const canvas = document.getElementById('game');
const context = document.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const paddleWidth = 18,
    paddleHeight = 120,
    paddleSpeed = 8,
    ballRadius = 12,
    initialBallSpeed = 8,
    maxBallSpeed = 40,
    netWidth = 5,
    netColor = "WHITE";

//Draw net on canvas

function drawNet() {
    for (let i = 0; i<= canvas.height; i+= 15) {
        drawRect(canvas.width/2 - netWidth/2, i, netWidth, 10, netColor);
    }
}

//Draw rectangle on canvas

function drawRect(x, y, width, height, color) {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
}

//Draw a circle on canvas
function drawCircle(x, y , radius, color) {
    context.fillStyle = color;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2, false);
    context.closePath();
    context.fill();
}

//Draw text on canvas

function drawText(text, x, y, color, fontSize = 60, fontWeight = "bold", font = "courier New") {
    context.fillStyle = color;
    context.font = `${fontWeight} ${fontSize}px ${font}`;
    context.textAling = "center";
    context.fillText(text, x, y);
}

//Creat a paddle object

function creatPaddle(x, y, width, height, color) {
    return{x, y, width, height, color, score:0};
}

//creat a ball object

function creatBall(x, y, radius, velocityX, velocityY, color) {
    return{x, y, radius, velocityX, velocityY, color, speed: initialBallSpeed};
}

//Define user and computer paddle object

const user = creatPaddle(0, canvas.height/2 - paddleHeight / 2, paddleWidth, paddleHeight, "WHITE");

const com  = creatPaddle(canvas.width /2, canvas.height /2, ballRadius, initialBallSpeed, initialBallSpeed, "White");

//Define Ball Object

const ball = creatBall(canvas.width /s, canvas.heght / 2,)












