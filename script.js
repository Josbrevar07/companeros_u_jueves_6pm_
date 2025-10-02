const questions = [
  "Alvarado Montero María del Mar",
  "González González Mariana",
  "López Mora Camila María",
  "Peña Rodríguez Kiara",
  "Cortés Cortés Edith Vanessa",
  "Brenes Saborío Samantha Tatiana",
  "Arrieta Sancho Sebastián",
  "Carmona Araya Sofía",
  "Quesada Castro Juan Antonio",
  "Ramírez Parajeles Valeria",
  "Sánchez Hernández María Gabriela",
  "Contreras Gutiérrez Walter",
  "Portuguez Bernal Stefanie Saray",
  "Ortega Alvarado Katherine Vanessa",
  "Benavides Aguilar Darian Yireth",
  "Reyes Hernández Jared Alexánder",
  "Dávila Toruño Daniela Massiel",
  "Fonseca Valverde Valery Dennise",
  "Pérez Mena Davis Gerard",
  "Coto Gonzáles David Gerardo",
  "Oses Alpizar Jeimmy Andrea",
  "Fernández Osorno Leyberth José",
];

const wheel = document.getElementById("wheel");
const ctx = wheel.getContext("2d");
const questionContainer = document.getElementById("question-container");
let angle = 0;
let spinning = false;

function drawWheel() {
  const numSegments = questions.length;
  const segmentAngle = (2 * Math.PI) / numSegments;

  for (let i = 0; i < numSegments; i++) {
    ctx.beginPath();
    ctx.moveTo(250, 250);
    ctx.arc(250, 250, 250, i * segmentAngle, (i + 1) * segmentAngle);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? "#FFDDC1" : "#FFABAB";
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(250, 250);
    ctx.rotate((i + 0.5) * segmentAngle);
    ctx.textAlign = "right";
    ctx.fillStyle = "#000";
    ctx.font = "16px Arial";
    ctx.fillText(questions[i], 240, 10);
    ctx.restore();
  }
}

function spinWheel() {
  if (spinning) return;
  spinning = true;
  const spinAngle = Math.random() * 10 + 10;
  const spinTime = 3000;
  const startTime = Date.now();

  function animate() {
    const currentTime = Date.now();
    const elapsedTime = currentTime - startTime;
    if (elapsedTime < spinTime) {
      angle += spinAngle * (1 - elapsedTime / spinTime);
      angle %= 2 * Math.PI;
      ctx.clearRect(0, 0, wheel.width, wheel.height);
      ctx.save();
      ctx.translate(250, 250);
      ctx.rotate(angle);
      ctx.translate(-250, -250);
      drawWheel();
      ctx.restore();
      requestAnimationFrame(animate);
    } else {
      spinning = false;
      const selectedSegment = Math.floor(
        (angle / (2 * Math.PI)) * questions.length
      );
      questionContainer.textContent = questions[selectedSegment];
    }
  }

  animate();
}

drawWheel();
