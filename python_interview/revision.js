const storageKey = "python-revision-lab-v1";
const byId = (id) => document.getElementById(id);
const modeNames = ["Quiz", "Flashcard", "Exercise"];
const readingMode = modeNames.length;
const modeButtons = [...byId("modes").querySelectorAll("button")];
const lessonButtons = [];
const itemCount = revisionLessons.reduce(
  (total, lesson) => total + lesson.slice(2).reduce((sum, group) => sum + group.length, 0),
  0,
);

let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  // The page still works in browsers that block local storage for local files.
}
function indexOrZero(value, length) {
  return Number.isInteger(value) && value >= 0 && value < length ? value : 0;
}

let lessonIndex = indexOrZero(saved.lessonIndex, revisionLessons.length);
let mode = saved.mode === undefined ? readingMode : indexOrZero(saved.mode, readingMode + 1);
const currentGroup = () => revisionLessons[lessonIndex][2 + mode];
let itemIndex = indexOrZero(saved.itemIndex, currentGroup()?.length ?? 0);
const completed = new Set(Array.isArray(saved.completed) ? saved.completed : []);
const key = (lesson, group, item) => [lesson, group, item].join("/");

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      lessonIndex, mode, itemIndex, completed: [...completed],
    }));
  } catch {
    byId("save-note").textContent = "This browser blocks local storage. Progress is kept until you close or reload the page.";
  }
}

function element(tag, label, className) {
  const node = document.createElement(tag);
  if (label !== undefined) node.textContent = label;
  if (className) node.className = className;
  return node;
}

function button(label, handler, className) {
  const node = element("button", label, className);
  node.type = "button";
  node.addEventListener("click", handler);
  return node;
}

function groupCount(lesson, group) {
  return revisionLessons[lesson][2 + group].filter(
    (_, index) => completed.has(key(lesson, group, index)),
  ).length;
}

function updateProgress() {
  let total = 0;
  revisionLessons.forEach((lesson, index) => {
    const counts = lesson.slice(2).map((_, group) => groupCount(index, group));
    const sum = counts.reduce((a, b) => a + b, 0);
    total += sum;
    const maximum = lesson.slice(2).reduce((total, group) => total + group.length, 0);
    lessonButtons[index].lastChild.textContent = (sum === maximum ? "✓ " : "") + sum + "/" + maximum;
    if (index === lessonIndex) lessonButtons[index].setAttribute("aria-current", "step");
    else lessonButtons[index].removeAttribute("aria-current");
  });
  modeButtons.forEach((node) => {
    const index = Number(node.dataset.mode);
    node.setAttribute("aria-pressed", String(index === mode));
    const count = node.querySelector("span");
    if (count) count.textContent = groupCount(lessonIndex, index) + "/" + revisionLessons[lessonIndex][2 + index].length;
  });
  byId("progress").max = itemCount;
  byId("progress").value = total;
  byId("total").textContent = total + " / " + itemCount;
  byId("item-status").textContent = completed.has(key(lessonIndex, mode, itemIndex)) ? "✓ Reviewed" : "";
}

function markComplete() {
  completed.add(key(lessonIndex, mode, itemIndex));
  updateProgress();
  save();
}

function feedback(message, tone = "") {
  const node = byId("feedback");
  node.dataset.tone = tone;
  node.textContent = message;
}

function showQuiz(container, item) {
  const [, options, explanation, snippet] = item;
  if (snippet) {
    const pre = element("pre");
    pre.append(element("code", snippet));
    container.append(pre);
  }
  const choices = element("div", undefined, "choices");
  const offset = (lessonIndex + itemIndex) % options.length;
  const buttons = [];
  let solved = false;
  options.forEach((_, displayedIndex) => {
    const index = (displayedIndex + offset) % options.length;
    const choice = button(options[index], () => {
      if (solved) return;
      buttons.forEach((node) => node.classList.remove("wrong"));
      if (index === 0) {
        solved = true;
        choice.classList.add("correct");
        buttons.forEach((node) => {
          if (node !== choice) node.disabled = true;
        });
        choice.setAttribute("aria-disabled", "true");
        markComplete();
        feedback("Correct. " + explanation, "correct");
      } else {
        choice.classList.add("wrong");
        feedback("Try another answer.", "wrong");
      }
    }, "choice");
    buttons.push(choice);
    choices.append(choice);
  });
  container.append(choices);
}

function showFlashcard(container, item) {
  const answer = element("p", item[1], "flash-answer");
  answer.id = "flash-answer";
  answer.hidden = true;
  const review = button("Mark reviewed", () => {
    markComplete();
    feedback("Saved as reviewed.", "correct");
  });
  review.hidden = true;
  const flip = button("Reveal answer", () => {
    answer.hidden = !answer.hidden;
    review.hidden = answer.hidden;
    flip.setAttribute("aria-expanded", String(!answer.hidden));
    flip.textContent = answer.hidden ? "Reveal answer" : "Hide answer";
  }, "primary");
  flip.setAttribute("aria-controls", answer.id);
  flip.setAttribute("aria-expanded", "false");
  container.append(element("p", "Say your answer aloud, then reveal the card."), answer);
  const actions = element("div", undefined, "actions");
  actions.append(flip, review);
  container.append(actions);
}

function tokens(source) {
  // Preserve quoted text and token boundaries while allowing spacing around operators.
  return JSON.stringify(source.match(/"[^"]*"|'[^']*'|[\w]+|[^\s]/g) || []);
}

function showExercise(container, item) {
  const [, snippet, solutions, hint] = item;
  const [before, after] = snippet.split("___");
  const pre = element("pre");
  const code = element("code");
  code.append(before, element("mark", "___"), after);
  pre.append(code);
  const form = element("form");
  const label = element("label", "Fill in the blank");
  const field = element("input");
  field.id = "code-answer";
  field.autocomplete = "off";
  field.spellcheck = false;
  field.setAttribute("autocapitalize", "off");
  field.setAttribute("aria-describedby", "feedback");
  label.htmlFor = field.id;
  const check = element("button", "Check answer", "primary");
  check.type = "submit";
  const actions = element("div", undefined, "actions");
  actions.append(check, button("Hint", () => feedback(hint)), button("Show solution", () => {
    const solution = element("code", solutions[0]);
    feedback("One solution is ");
    byId("feedback").append(solution);
  }));
  form.append(label, field, actions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!field.value.trim()) {
      feedback("Enter the code that goes in the blank.", "wrong");
      return;
    }
    const normalize = solutions[0] === "UNIQUE" ? (value) => tokens(value.toUpperCase()) : tokens;
    if (solutions.some((solution) => normalize(solution) === normalize(field.value))) {
      feedback("Correct. " + hint, "correct");
      markComplete();
    } else {
      feedback("That answer doesn't match. Try the hint or compare it with the solution.", "wrong");
    }
  });
  container.append(pre, form);
}

const renderActivity = [showQuiz, showFlashcard, showExercise];

function render() {
  const [title, description] = revisionLessons[lessonIndex];
  byId("lesson-label").textContent = "Lesson " + String(lessonIndex + 1).padStart(2, "0");
  byId("title").textContent = title;
  byId("description").textContent = description;
  const reading = mode === readingMode;
  byId("reading").hidden = !reading;
  byId("practice").hidden = reading;
  if (reading) {
    // The HTML comes from the local lesson files at build time.
    byId("lesson-text").innerHTML = revisionLessonHtml[revisionNotes[lessonIndex]];
    updateProgress();
    save();
    return;
  }
  const group = currentGroup();
  const current = group[itemIndex];
  byId("counter").textContent = modeNames[mode] + " " + (itemIndex + 1) + " of " + group.length;
  byId("prompt").textContent = current[0];
  byId("previous").disabled = itemIndex === 0;
  const atEnd = itemIndex === group.length - 1;
  const finalMode = mode === modeNames.length - 1;
  byId("next").disabled = atEnd && finalMode && lessonIndex === revisionLessons.length - 1;
  byId("next").textContent = !atEnd ? "Next →" : !finalMode ? "Next mode →" : byId("next").disabled ? "Last exercise" : "Next lesson →";
  byId("activity").replaceChildren();
  feedback("");
  renderActivity[mode](byId("activity"), current);
  updateProgress();
  save();
}

byId("lesson-menu").querySelector("summary span").textContent = revisionLessons.length + " topics";

revisionLessons.forEach(([title], index) => {
  const entry = button(undefined, () => {
    lessonIndex = index;
    mode = readingMode;
    itemIndex = 0;
    if (matchMedia("(max-width: 760px)").matches) byId("lesson-menu").open = false;
    render();
    byId("title").focus();
  }, "lesson");
  entry.append(element("span", String(index + 1).padStart(2, "0")), element("span", title), element("span"));
  lessonButtons.push(entry);
  byId("lessons").append(entry);
});
modeButtons.forEach((node) => node.addEventListener("click", () => {
  mode = Number(node.dataset.mode);
  itemIndex = 0;
  render();
}));
byId("start-quiz").addEventListener("click", () => {
  mode = itemIndex = 0;
  render();
  byId("prompt").focus();
});
byId("previous").addEventListener("click", () => {
  itemIndex -= 1;
  render();
  byId("prompt").focus();
});
byId("next").addEventListener("click", () => {
  if (itemIndex + 1 < currentGroup().length) itemIndex += 1;
  else {
    itemIndex = 0;
    if (mode + 1 < modeNames.length) mode += 1;
    else {
      mode = readingMode;
      lessonIndex += 1;
    }
  }
  render();
  byId(mode === readingMode ? "title" : "prompt").focus();
});
if (matchMedia("(max-width: 760px)").matches) byId("lesson-menu").open = false;
render();
