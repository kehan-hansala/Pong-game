const canvas = document.getElementById('game');
const context = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const paddleWidth = 18,
    paddleHeight = 120,
    paddleSpeed = 8,
    ballRadius = 12,
    initialBallSpeed = 5,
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

const com  = creatPaddle(canvas.width - paddleWidth, canvas.height /2 - paddleHeight /2, paddleWidth, paddleHeight, "WHITE");


//DEFINE ball object

const ball = creatBall(canvas.width /2, canvas.height /2, ballRadius, initialBallSpeed,initialBallSpeed, "WHITE");

//Update user paddle position

canvas.addEventListener('mousemove', movePaddle);

function movePaddle(event) {
    const rect = canvas.getBoundingClientRect();
    user.y = event.clientY - rect.top - user.height /2;
}

//check for collision between ball abd paddle

function collision(b, p) {
    return (
        b.x = b.radius > p.x && b.x - b.radius < p.x + p.width && b.y + b.radius > p.y && b.y - b.radius < p.y + p.height
    );
}

//Reset ball position and velocity

function restBall() {
    ball.x = canvas.width /2;
    ball.y = Math.random() * (canvas.height - ball.radius*2) + ball.radius;
    ball.velocityX = -ball.velocityX;
    ball.speed = initialBallSpeed;
}

//update game logic

function update() {
    //check for score and rest ball if necessary

    if(ball.x - ball.radius < 0) {
        com.score++;
        restBall();
    }else if(ball.x + ball.radius > canvas.width) {
        user.score++;
        restBall();
    }

    //update ball position

    ball.x += ball.velocityX;
    ball.y += ball.velocityY;

    //Update computer paddle position based on ball position

    com.y += (ball.y - (com.y + com.height /2)) *0.1;

    //top and bottom walls

    if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
        ball.velocityY = -ball.velocityY;
    }

    // DETERMINE WHICH PADDLE IS  HIT BY THE BALL AND HANDLE COLLISION

    let player = ball.x + ball.radius < canvas.width /2 ? user :com;
    if(collision(ball, player)) {
        const collidePoint = ball.y - (player.y + player.height /2);
        const collisionAngle = (Math.PI /4) * (collidePoint/ (player.height / 2));
        const direction = ball.x + ball.radius < canvas.width /2 ? 1 : -1;
        ball.velocityX = direction * ball.speed * Math.cos(collisionAngle);
        ball.velocityY = ball.speed * Math.sin(collisionAngle);

        //increase ball speed and limit to max speed

        ball.speed += 0.2;
        if (ball.speed > maxBallSpeed) {
            ball.speed = maxBallSpeed
        }
    }


}

//render game on canvas

function render() {
    //clear canvas with black screen

    drawRect(0, 0, canvas.width, canvas.height, 'BLACK');
    drawNet();

    //Draw scores

    drawText(user.score, canvas.width/4, canvas.height /2, "GRAY", 120, 'bold');
    drawText(com.score, (3* canvas.width)/4, canvas.height /2 , "GRAY", 120, 'bold');

    //Draw paddles

    drawRect(user.x , user.y, user.width, user.height, user.color);
    drawRect(com.x, com.y, com.width, com.height, com.color);

    //Draw ball

    drawCircle(ball.x, ball.y, ball.radius, ball.color);
}

//run game loop


function gameLoop() {
    update();
    render();
}

//set gameLoop to run at 60 frame per second

const framePerSec = 60;
setInterval(gameLoop, 1000 / framePerSec);






