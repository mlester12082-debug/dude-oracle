// main.js
import { askDudeOracle } from "./engine.js";

const form = document.querySelector("#oracle-form");
const input = document.querySelector("#question");
const answerSection = document.querySelector("#answer");

const titleEl = document.querySelector("#answer-title");
const bodyEl = document.querySelector("#answer-body");
const reflectionEl = document.querySelector("#answer-reflection");
const routeEl = document.querySelector("#answer-route");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  const result = askDudeOracle(text);

  titleEl.textContent = result.title;
  bodyEl.textContent = result.body;
  reflectionEl.textContent = result.reflection;

  // Optional: show route for debugging, or hide it entirely
  routeEl.textContent = result.route;

  answerSection.classList.remove("hidden");
});
