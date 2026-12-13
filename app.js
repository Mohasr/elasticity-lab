(() => {
  "use strict";

  const DATA = window.MICRO_QUIZ || { topics: {}, questions: [] };
  const QUESTIONS = Array.isArray(DATA.questions) ? DATA.questions : [];
  const TOPICS = DATA.topics || {};
  const STORE_KEY = "micro-elasticity-v1";
  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));

  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>';
  const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5Z"/></svg>';

  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {};
  } catch (error) {
    stored = {};
  }

  const state = {
    theme: stored.theme === "dark" ? "dark" : "light",
    source: "all",
    topic: "all",
    index: 0,
    view: "quiz",
    responses: stored.responses && typeof stored.responses === "object" ? stored.responses : {}
  };

  const isAnswered = (question) => Boolean(state.responses[question.id]);
  const isCorrect = (question) => Boolean(state.responses[question.id] && state.responses[question.id].correct);

  function filtered() {
    return QUESTIONS.filter((question) => (
      (state.source === "all" || question.source === state.source)
      && (state.topic === "all" || question.topic === state.topic)
    ));
  }

  const current = () => filtered()[state.index] || null;

  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        theme: state.theme,
        responses: state.responses
      }));
    } catch (error) {
      /* Keep working in memory if storage is unavailable. */
    }
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    const button = $("theme-button");
    if (button) button.innerHTML = state.theme === "dark" ? SUN : MOON;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#0d1622" : "#f4f0e4");
  }

  function topicLabel(question) {
    return TOPICS[question.topic] || question.topic;
  }

  function sourceLabel(question) {
    return question.source === "slides" ? "From the slides" : "Practice";
  }

  function stats() {
    const answered = QUESTIONS.filter(isAnswered).length;
    const correct = QUESTIONS.filter(isCorrect).length;
    return { answered, correct, total: QUESTIONS.length };
  }

  function renderTop() {
    const totals = stats();
    const slides = QUESTIONS.filter((question) => question.source === "slides").length;
    const practice = QUESTIONS.length - slides;
    $("top-answered").textContent = totals.answered;
    $("top-total").textContent = totals.total;
    $("fact-total").textContent = totals.total;
    $("fact-slides").textContent = slides;
    $("fact-practice").textContent = practice;
    $("fact-topics").textContent = Object.keys(TOPICS).length;
    const percent = totals.total ? Math.round((totals.answered / totals.total) * 100) : 0;
    $("progress-percent").textContent = `${percent}%`;
    $("progress-fill").style.width = `${percent}%`;
    $("progress-caption").textContent = `${totals.answered} of ${totals.total} answered · ${totals.correct} correct`;
  }

  function renderSourceFilters() {
    const counts = {
      all: QUESTIONS.length,
      slides: QUESTIONS.filter((question) => question.source === "slides").length,
      practice: QUESTIONS.filter((question) => question.source === "practice").length
    };
    const list = $("source-filters");
    if (!list) return;
    list.innerHTML = [
      ["all", "All questions"],
      ["slides", "From the slides"],
      ["practice", "Practice"]
    ].map(([value, label]) => `
      <button type="button" data-source="${value}" class="${state.source === value ? "active" : ""}" aria-pressed="${state.source === value}">
        ${label} <span>${counts[value]}</span>
      </button>`).join("");
  }

  function renderTopicFilters() {
    const list = $("topic-filters");
    if (!list) return;
    const pool = state.source === "all"
      ? QUESTIONS
      : QUESTIONS.filter((question) => question.source === state.source);

    const rows = Object.entries(TOPICS).map(([id, label]) => {
      const count = pool.filter((question) => question.topic === id).length;
      return `
        <button type="button" data-topic="${id}" class="${state.topic === id ? "active" : ""}" ${count === 0 ? "disabled" : ""} aria-pressed="${state.topic === id}">
          <span>${esc(label)}</span><span class="topic-count">${count}</span>
        </button>`;
    }).join("");

    const allPoolCount = pool.length;
    list.innerHTML = `
      <button type="button" data-topic="all" class="${state.topic === "all" ? "active" : ""}" aria-pressed="${state.topic === "all"}">
        <span>All topics</span><span class="topic-count">${allPoolCount}</span>
      </button>${rows}`;
  }

  function renderMap() {
    const list = filtered();
    const map = $("question-map");
    if (!map) return;

    map.innerHTML = list.map((question, index) => {
      const response = state.responses[question.id];
      const status = response ? (response.correct ? "correct" : "wrong") : "unanswered";
      const active = index === state.index ? "current" : "";
      return `<button type="button" class="map-cell ${status} ${active}" data-jump="${index}" title="${esc(question.text)}" aria-label="Question ${index + 1}">${index + 1}</button>`;
    }).join("");
  }

  function renderSidebar() {
    renderTop();
    renderSourceFilters();
    renderTopicFilters();
    renderMap();
  }

  function renderFilterBar() {
    const list = filtered();
    const labels = [];
    if (state.source !== "all") labels.push(state.source === "slides" ? "From the slides" : "Practice");
    if (state.topic !== "all") labels.push(TOPICS[state.topic] || state.topic);
    $("filter-label").textContent = labels.length ? labels.join(" · ") : "All questions";
    $("filter-count").textContent = `${list.length} in view`;
  }

  function renderQuiz() {
    state.view = "quiz";
    $("quiz-view").classList.remove("hidden");
    $("results-view").classList.add("hidden");

    const list = filtered();
    if (!list.length) {
      state.index = 0;
    } else {
      state.index = Math.max(0, Math.min(state.index, list.length - 1));
    }

    renderFilterBar();
    const card = $("question-card");
    const question = current();

    if (!question) {
      card.innerHTML = `
        <div class="empty-state">
          <h2>No questions here.</h2>
          <p>No question matches this source and topic combination. Clear the filters to keep going.</p>
          <button class="primary-button" id="empty-clear" type="button">Clear filters</button>
        </div>`;
      $("prev-button").disabled = true;
      $("next-button").disabled = true;
      $("next-button").textContent = "Next →";
      renderSidebar();
      return;
    }

    $("prev-button").disabled = state.index === 0;
    $("next-button").disabled = false;
    $("next-button").textContent = state.index === list.length - 1 ? "Review results →" : "Next →";

    card.innerHTML = questionCardHtml(question, state.index, list.length);
    renderSidebar();
  }

  function keyLetter(index) {
    return String.fromCharCode(65 + index);
  }

  function optionsFor(question) {
    if (question.type === "tf") {
      return [
        { label: "True", value: "true", key: "T" },
        { label: "False", value: "false", key: "F" }
      ];
    }
    return question.options.map((option, index) => ({
      label: option,
      value: String(index),
      key: keyLetter(index)
    }));
  }

  function answerState(question, option) {
    const response = state.responses[question.id];
    if (!response) return "";
    const isChosen = String(response.value) === String(option.value);
    const isRight = question.type === "tf"
      ? (option.value === "true") === question.answer
      : Number(option.value) === question.answer;
    if (isRight) return "correct";
    if (isChosen) return "wrong";
    return "dimmed";
  }

  function questionCardHtml(question, index, total) {
    const response = state.responses[question.id];
    const answered = Boolean(response);
    const correct = answered && response.correct;
    const options = optionsFor(question);

    const sourceClass = question.source === "slides" ? "slides" : "practice";
    const tagText = question.source === "slides"
      ? `From the slides · ${question.tag}`
      : `Practice · written for this site`;

    const optionHtml = options.map((option) => `
      <button type="button" class="option ${answerState(question, option)}" data-option="${option.value}" ${answered ? "disabled" : ""} aria-pressed="${answered && String(response.value) === String(option.value)}">
        <span class="option-key">${option.key}</span>
        <span class="option-text">${esc(option.label)}</span>
        <span class="option-mark">${answerState(question, option) === "correct" ? CHECK : answerState(question, option) === "wrong" ? CROSS : ""}</span>
      </button>`).join("");

    let feedback = "";
    if (answered) {
      const correctLabel = question.type === "tf"
        ? (question.answer ? "True" : "False")
        : `${keyLetter(question.answer)}. ${question.options[question.answer]}`;
      feedback = `
        <div class="feedback ${correct ? "correct" : "wrong"}">
          <div class="feedback-head">
            <span class="feedback-icon">${correct ? CHECK : CROSS}</span>
            <b>${correct ? "Correct." : "Not quite."}</b>
            ${correct ? "" : `<span class="feedback-fix">Correct answer: ${esc(correctLabel)}</span>`}
          </div>
          <p>${esc(question.explain)}</p>
        </div>`;
    }

    return `
      <div class="q-top">
        <span class="q-number">${String(index + 1).padStart(2, "0")}<small> / ${total}</small></span>
        <span class="source-tag ${sourceClass}">${esc(tagText)}</span>
        <span class="topic-tag">${esc(topicLabel(question))}</span>
      </div>
      <h2 class="q-text">${esc(question.text)}</h2>
      <div class="options ${question.type === "tf" ? "tf-options" : ""}">${optionHtml}</div>
      ${feedback}
      <div class="q-foot">
        <span>${answered ? (correct ? "1 mark" : "0 marks") : "Choose an answer"}</span>
        <span>${question.type === "tf" ? "True / False" : "Multiple choice"}</span>
      </div>`;
  }

  function choose(value) {
    const question = current();
    if (!question || isAnswered(question)) return false;

    let correct;
    let storedValue;
    if (question.type === "tf") {
      storedValue = value === "true";
      correct = storedValue === question.answer;
    } else {
      storedValue = Number(value);
      correct = storedValue === question.answer;
    }

    state.responses[question.id] = { value: storedValue, correct };
    persist();
    renderQuiz();
    return true;
  }

  function goTo(index) {
    const list = filtered();
    if (!list.length) return;
    state.index = Math.max(0, Math.min(index, list.length - 1));
    renderQuiz();
  }

  function nextQuestion() {
    const list = filtered();
    if (!list.length) return;
    if (state.index < list.length - 1) {
      state.index += 1;
      renderQuiz();
    } else {
      renderResults();
    }
    scrollToCard();
  }

  function scrollToCard() {
    const card = $("question-card");
    if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderResults() {
    state.view = "results";
    $("quiz-view").classList.add("hidden");
    const view = $("results-view");
    view.classList.remove("hidden");

    const totals = stats();
    const percent = totals.total ? Math.round((totals.correct / totals.total) * 100) : 0;
    const accuracy = totals.answered ? Math.round((totals.correct / totals.answered) * 100) : 0;

    const topicRows = Object.entries(TOPICS).map(([id, label]) => {
      const items = QUESTIONS.filter((question) => question.topic === id);
      const answered = items.filter(isAnswered).length;
      const correct = items.filter(isCorrect).length;
      const share = items.length ? Math.round((answered / items.length) * 100) : 0;
      const topicAccuracy = answered ? Math.round((correct / answered) * 100) : 0;
      return `
        <div class="topic-row">
          <div class="topic-info">
            <b>${esc(label)}</b>
            <span>${correct} / ${answered} correct · ${answered} / ${items.length} answered</span>
          </div>
          <div class="topic-meter"><i style="width:${share}%"></i></div>
          <span class="topic-accuracy">${topicAccuracy}%</span>
        </div>`;
    }).join("");

    const reviewed = QUESTIONS.filter(isAnswered).map((question) => {
      const response = state.responses[question.id];
      const sourceClass = question.source === "slides" ? "slides" : "practice";
      const answerText = question.type === "tf"
        ? (question.answer ? "True" : "False")
        : `${keyLetter(question.answer)}. ${question.options[question.answer]}`;
      const chosenText = question.type === "tf"
        ? (response.value ? "True" : "False")
        : `${keyLetter(response.value)}. ${question.options[response.value]}`;
      return `
        <details class="review-row ${response.correct ? "correct" : "wrong"}">
          <summary>
            <span class="review-mark">${response.correct ? CHECK : CROSS}</span>
            <span class="review-question">${esc(question.text)}</span>
            <span class="source-tag ${sourceClass}">${esc(question.source === "slides" ? question.tag : "Practice")}</span>
          </summary>
          <div class="review-body">
            <p class="review-line"><b>Your answer:</b> ${esc(chosenText)}</p>
            ${response.correct ? "" : `<p class="review-line"><b>Correct answer:</b> ${esc(answerText)}</p>`}
            <p class="review-why">${esc(question.explain)}</p>
          </div>
        </details>`;
    }).join("");

    view.innerHTML = `
      <div class="results-head">
        <p class="eyebrow">Session review</p>
        <h1>${totals.correct}<span> / ${totals.total}</span></h1>
        <p class="results-sub">${totals.answered} of ${totals.total} answered · ${accuracy}% accuracy on what you attempted</p>
        <div class="result-track"><i style="width:${percent}%"></i></div>
        <div class="result-actions">
          <button class="primary-button" id="results-back" type="button">Back to questions</button>
          <button class="secondary-button" id="results-reset" type="button">Reset progress</button>
        </div>
      </div>

      <section class="results-block">
        <div class="block-head">
          <h2>Coverage by topic</h2>
          <span>Slides + practice</span>
        </div>
        <div class="topic-list-result">${topicRows}</div>
      </section>

      <section class="results-block">
        <div class="block-head">
          <h2>Answers you have given</h2>
          <span>${totals.answered} answered</span>
        </div>
        ${reviewed || `<p class="empty-review">You have not answered any question yet. Head back and start with the first one.</p>`}
      </section>`;

    renderSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetProgress(confirmFirst) {
    if (confirmFirst && !confirm("This clears every answer on the site. Continue?")) return;
    state.responses = {};
    persist();
    state.index = 0;
    renderQuiz();
    renderSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setSource(source) {
    state.source = source;
    state.index = 0;
    renderQuiz();
  }

  function setTopic(topic) {
    state.topic = topic;
    state.index = 0;
    renderQuiz();
  }

  document.addEventListener("click", (event) => {
    const target = event.target;

    if (target.closest("#theme-button")) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      persist();
      applyTheme();
      return;
    }

    const sourceButton = target.closest("[data-source]");
    if (sourceButton) {
      setSource(sourceButton.dataset.source);
      return;
    }

    const topicButton = target.closest("[data-topic]");
    if (topicButton) {
      setTopic(topicButton.dataset.topic);
      return;
    }

    const jump = target.closest("[data-jump]");
    if (jump) {
      goTo(Number(jump.dataset.jump));
      scrollToCard();
      return;
    }

    const option = target.closest("[data-option]");
    if (option) {
      choose(option.dataset.option);
      return;
    }

    if (target.closest("#prev-button")) {
      if (state.index > 0) {
        state.index -= 1;
        renderQuiz();
        scrollToCard();
      }
      return;
    }

    if (target.closest("#next-button")) {
      nextQuestion();
      return;
    }

    if (target.closest("#review-button")) {
      renderResults();
      return;
    }

    if (target.closest("#results-back")) {
      renderQuiz();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (target.closest("#results-reset")) {
      resetProgress(true);
      return;
    }

    if (target.closest("#reset-button")) {
      resetProgress(true);
      return;
    }

    if (target.closest("#clear-filter") || target.closest("#empty-clear")) {
      state.source = "all";
      state.topic = "all";
      state.index = 0;
      renderQuiz();
      return;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (state.view !== "quiz") return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;

    const question = current();
    if (!question) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextQuestion();
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (state.index > 0) {
        state.index -= 1;
        renderQuiz();
        scrollToCard();
      }
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      nextQuestion();
      return;
    }

    if (isAnswered(question)) return;

    const key = event.key.toLowerCase();
    if (question.type === "tf") {
      if (key === "t" || key === "1") { event.preventDefault(); choose("true"); }
      if (key === "f" || key === "2") { event.preventDefault(); choose("false"); }
      return;
    }

    const optionIndex = "abcd".indexOf(key);
    const numberIndex = Number(key) - 1;
    if (optionIndex >= 0) {
      event.preventDefault();
      choose(String(optionIndex));
    } else if (numberIndex >= 0 && numberIndex < question.options.length) {
      event.preventDefault();
      choose(String(numberIndex));
    }
  });

  applyTheme();
  renderQuiz();
})();
