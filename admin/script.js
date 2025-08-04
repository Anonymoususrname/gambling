function setMode() {
  const mode = document.getElementById("resultMode").value;
  localStorage.setItem("resultMode", mode);
  document.getElementById("status").innerText = `Mode set to: ${mode}`;
  showPredictions();
}

function showPredictions() {
  const list = document.getElementById("predictionList");
  const predictions = JSON.parse(localStorage.getItem("userPredictions")) || [];

  list.innerHTML = predictions
    .map((p, i) => `
      <li>
        <strong>User ${i + 1}:</strong>
        Color: ${p.color}, Number: ${p.number}
        → Result: ${p.result || "Pending"}
      </li>
    `)
    .join("");
}

window.onload = showPredictions;
