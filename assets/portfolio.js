const diagram = document.querySelector(".flow");
const controls = diagram.querySelector(".flow-controls");
const scenarioButtons = controls.querySelectorAll("button[data-result]");
const note = diagram.querySelector(".flow-note");

function showScenario(activeButton) {
  diagram.dataset.result = activeButton.dataset.result;
  note.textContent = activeButton.dataset.note;
  scenarioButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button === activeButton));
  });
}

scenarioButtons.forEach((button) => {
  button.addEventListener("click", () => showScenario(button));
});
showScenario(scenarioButtons[0]);
controls.hidden = false;
