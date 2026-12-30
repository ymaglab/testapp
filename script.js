const slider = document.getElementById("angleSlider");
const angleValue = document.getElementById("angleValue");
const oppositeValue = document.getElementById("oppositeValue");
const adjacentValue = document.getElementById("adjacentValue");
const triangle = document.getElementById("labTriangle");
const rightMark = document.getElementById("rightMark");
const angleArc = document.getElementById("angleArc");
const angleLabel = document.getElementById("angleLabel");
const baseLabel = document.getElementById("baseLabel");
const heightLabel = document.getElementById("heightLabel");
const hypLabel = document.getElementById("hypLabel");
const discoveryText = document.getElementById("discoveryText");

function updateLab() {
  const degrees = Number(slider.value);
  const radians = degrees * Math.PI / 180;
  const hyp = 10;
  const adjacent = hyp * Math.cos(radians);
  const opposite = hyp * Math.sin(radians);

  // Coordinates are scaled for the SVG illustration.
  const originX = 75, baseY = 285, scale = 27;
  const baseX = originX + adjacent * scale;
  const topY = baseY - opposite * scale;

  triangle.setAttribute("d", `M ${originX} ${baseY} L ${baseX} ${baseY} L ${baseX} ${topY} Z`);
  rightMark.setAttribute("d", `M ${baseX-20} ${baseY} L ${baseX-20} ${baseY-20} L ${baseX} ${baseY-20}`);
  const arcRadius = 48;
  const arcEndX = originX + arcRadius * Math.cos(radians);
  const arcEndY = baseY - arcRadius * Math.sin(radians);
  angleArc.setAttribute("d", `M ${originX+arcRadius} ${baseY} A ${arcRadius} ${arcRadius} 0 0 0 ${arcEndX} ${arcEndY}`);
  angleLabel.setAttribute("x", originX + 58 * Math.cos(radians/2));
  angleLabel.setAttribute("y", baseY - 58 * Math.sin(radians/2));
  angleLabel.textContent = `${degrees}°`;
  baseLabel.setAttribute("x", originX + adjacent * scale / 2 - 32);
  baseLabel.setAttribute("y", baseY + 28);
  heightLabel.setAttribute("x", baseX + 8);
  heightLabel.setAttribute("y", baseY - opposite * scale / 2);
  hypLabel.setAttribute("x", originX + adjacent * scale / 2 - 8);
  hypLabel.setAttribute("y", baseY - opposite * scale / 2 - 10);
  angleValue.textContent = degrees;
  oppositeValue.textContent = opposite.toFixed(1);
  adjacentValue.textContent = adjacent.toFixed(1);

  if (degrees < 30) {
    discoveryText.textContent = "בזווית קטנה, הצלע שמולה קצרה יחסית. נסו להגדיל את הזווית.";
  } else if (degrees > 60) {
    discoveryText.textContent = "בזווית גדולה, הצלע שמולה ארוכה יותר והצלע הצמודה קצרה יותר.";
  } else {
    discoveryText.textContent = "שימו לב: כשהזווית גדלה, הצלע שמולה מתארכת והצלע הצמודה מתקצרת.";
  }
}
slider.addEventListener("input", updateLab);
updateLab();

// Mobile navigation
document.getElementById("menuButton").addEventListener("click", () => {
  document.querySelector(".main-nav").classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
}));

// Short quiz
const questions = [
  {q:"איזו צלע נמצאת מול הזווית הישרה?",a:["ניצב","יתר","זווית חדה"],correct:"יתר",why:"נכון! היתר נמצא תמיד מול הזווית הישרה (90°)."},
  {q:"איך מחשבים סינוס של זווית במשולש ישר זווית?",a:["צמוד ÷ יתר","מול ÷ יתר","מול ÷ צמוד"],correct:"מול ÷ יתר",why:"בדיוק. סינוס הוא היחס בין הצלע שמול הזווית לבין היתר."},
  {q:"אם היתר באורך 10 והזווית גדלה, מה קורה לצלע שמולה?",a:["היא מתארכת","היא מתקצרת","היא נשארת תמיד באותו אורך"],correct:"היא מתארכת",why:"נכון! כאשר היתר קבוע והזווית החדה גדלה, הצלע שמולה מתארכת."}
];
let questionIndex = 0;
let answered = false;
const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextQuestion");
const progress = document.getElementById("quizProgress");

function renderQuestion() {
  const q = questions[questionIndex];
  answered = false;
  questionText.textContent = q.q;
  feedback.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = questionIndex === questions.length - 1 ? "סיום הבוחן" : "לשאלה הבאה ←";
  progress.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
  document.querySelector(".quiz-top span:first-child").textContent = `שאלה ${questionIndex + 1} מתוך ${questions.length}`;
  answersBox.innerHTML = "";
  q.a.forEach(answer => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => chooseAnswer(button, answer));
    answersBox.appendChild(button);
  });
}
function chooseAnswer(button, answer) {
  if (answered) return;
  answered = true;
  const q = questions[questionIndex];
  answersBox.querySelectorAll("button").forEach(b => {
    b.disabled = true;
    if (b.textContent === q.correct) b.classList.add("correct");
  });
  if (answer === q.correct) {
    feedback.textContent = "כל הכבוד! " + q.why;
  } else {
    button.classList.add("wrong");
    feedback.textContent = "לא בדיוק. " + q.why;
  }
  nextButton.disabled = false;
}
nextButton.addEventListener("click", () => {
  if (!answered) return;
  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    questionIndex = 0;
    renderQuestion();
    document.getElementById("questionText").textContent = "סיימתם את הבוחן! כל הכבוד. רוצים לנסות שוב?";
    feedback.textContent = "אפשר לחזור על השאלות ולחזק את ההבנה.";
  }
});
renderQuestion();
