const ballContainer = document.getElementById("ballContainer");
const colors = ["Red", "Blue"];
const balls = [];

colors.forEach(color => {
  for (let i = 0; i < 10; i++) {
    balls.push({ color, number: i });
  }
});

balls.forEach(ball => {
  const btn = document.createElement("button");
  btn.innerText = `${ball.number}`;
  btn.style.backgroundColor = ball.color.toLowerCase();
  btn.onclick = () => handlePrediction(ball.color, ball.number);
  ballContainer.appendChild(btn);
});

function handlePrediction(color, number) {
  const mode = localStorage.getItem("resultMode") || "random";
  let resultColor, resultNumber;

  if (mode === "win") {
    resultColor = color;
    resultNumber = number;
  } else if (mode === "lose") {
    resultColor = color === "Red" ? "Blue" : "Red";
    resultNumber = (number + 1) % 10;
  } else if (mode === "close") {
    resultColor = color;
    resultNumber = (number + 1) % 10;
  } else {
    resultColor = Math.random() > 0.5 ? "Red" : "Blue";
    resultNumber = Math.floor(Math.random() * 10);
  }

  const isWin = resultColor === color && resultNumber === number;

  const predictions = JSON.parse(localStorage.getItem("userPredictions")) || [];
  predictions.push({ color, number, result: isWin ? "Win" : "Lose" });
  localStorage.setItem("userPredictions", JSON.stringify(predictions));

  // Show user's selected ball
  const userBallContainer = document.getElementById("userBallContainer");
  userBallContainer.innerHTML = "";
  const userBall = document.createElement("div");
  userBall.className = "user-ball";
  userBall.style.backgroundColor = color.toLowerCase();
  userBall.textContent = number;
  userBallContainer.appendChild(userBall);

  // Show drawn correct ball
  const drawnBallContainer = document.getElementById("drawnBallContainer");
  drawnBallContainer.innerHTML = "";
  const drawnBall = document.createElement("div");
  drawnBall.className = "drawn-ball";
  drawnBall.style.backgroundColor = resultColor.toLowerCase();
  drawnBall.textContent = resultNumber;
  drawnBallContainer.appendChild(drawnBall);

  // Show result message
  const resultMsg = document.getElementById("resultMessage");
  resultMsg.textContent = isWin ? "🎉 You Win!" : "❌ You Lose";
  resultMsg.style.color = isWin ? "green" : "red";
}
