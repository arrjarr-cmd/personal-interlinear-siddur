/* Incremental Davening Builder — derives passages from the integrated solo reader. */
(function () {
  "use strict";

  const STORAGE_KEY = "personal-interlinear-siddur:davening-builder:v1";
  const SOURCE_PAGE = "learning-sunday-shacharit.html";
  const LAYERS = [
    { key: "phrase-hebrew", label: "Hebrew", group: "Phrase-level" },
    { key: "phrase-transliteration", label: "Transliteration", group: "Phrase-level" },
    { key: "phrase-english", label: "English", group: "Phrase-level" },
    { key: "word-hebrew", label: "Hebrew", group: "Word-level" },
    { key: "word-transliteration", label: "Transliteration", group: "Word-level" },
    { key: "word-english", label: "English", group: "Word-level" }
  ];
  const DEFAULT_LAYERS = Object.fromEntries(LAYERS.map(layer => [layer.key, true]));

  const frame = document.getElementById("source-reader");
  const statusMessage = document.getElementById("builder-status");
  const studyView = document.getElementById("study-view");
  const browseView = document.getElementById("browse-view");
  const practisingView = document.getElementById("practising-view");
  const reviewView = document.getElementById("review-view");
  const practisingLearnedView = document.getElementById("practising-learned-view");
  const lessonContent = document.getElementById("lesson-content");
  const practisingContent = document.getElementById("practising-content");
  const reviewContent = document.getElementById("review-content");
  const practisingLearnedContent = document.getElementById("practising-learned-content");
  const units = [];
  const sections = [];
  let currentIndex = 0;
  let storageAvailable = true;
  let state = {
    statuses: {},
    focusId: null,
    layers: { ...DEFAULT_LAYERS }
  };

  function readState() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (stored && typeof stored === "object") {
        state.statuses = stored.statuses && typeof stored.statuses === "object" ? stored.statuses : {};
        state.focusId = typeof stored.focusId === "string" ? stored.focusId : null;
        state.layers = { ...DEFAULT_LAYERS, ...(stored.layers || {}) };
      }
    } catch (_) {
      storageAvailable = false;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        statuses: state.statuses,
        focusId: state.focusId,
        layers: state.layers
      }));
      storageAvailable = true;
    } catch (_) {
      storageAvailable = false;
    }
    updateStorageNote();
  }

  function updateStorageNote() {
    const note = document.getElementById("storage-note");
    if (!note) return;
    note.textContent = storageAvailable
      ? "Progress is saved in this browser on this device."
      : "This browser is blocking local storage. Progress will remain only until this page is closed.";
    note.classList.toggle("warning-text", !storageAvailable);
  }

  function cleanText(node) {
    return node && node.textContent ? node.textContent.replace(/\s+/g, " ").trim() : "";
  }

  function slugify(value) {
    return value.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 55) || "passage";
  }

  function getStatus(unit) {
    return state.statuses[unit.id] || "not-started";
  }

  function sourceSectionNote(sectionCard) {
    const note = sectionCard.querySelector(".section-body > .context-note");
    return note ? note.cloneNode(true) : null;
  }

  function getPreviousHeading(card) {
    let previous = card.previousElementSibling;
    while (previous) {
      if (/^H[23]$/.test(previous.tagName) && cleanText(previous)) return cleanText(previous);
      previous = previous.previousElementSibling;
    }
    return "";
  }

  function extractSource() {
    const doc = frame.contentDocument;
    if (!doc) throw new Error("The integrated reader document is not accessible.");
    const cards = Array.from(doc.querySelectorAll("#prayer-sections > .section-card"));
    if (!cards.length) throw new Error("The integrated reader did not provide any Shacharit sections.");

    cards.forEach((sectionCard, sectionIndex) => {
      const trigger = sectionCard.querySelector(".section-trigger .section-title");
      const sectionTitle = cleanText(trigger) || ("Shacharit section " + (sectionIndex + 1));
      const content = sectionCard.querySelector(".prayer-content");
      if (!content) return;

      const section = {
        id: "section-" + (sectionIndex + 1) + "-" + slugify(sectionTitle),
        title: sectionTitle,
        note: sourceSectionNote(sectionCard),
        units: []
      };

      const candidates = Array.from(content.querySelectorAll(".segment, .unit"))
        .filter(node => !node.parentElement.closest(".segment, .unit"));
      const sourceUnits = candidates.length ? candidates : [content];
      const repeatedTitles = new Map();

      sourceUnits.forEach((node, unitIndex) => {
        const ownHeading = node === content ? null : node.querySelector("h3");
        const previousHeading = node === content ? "" : getPreviousHeading(node);
        let label = cleanText(ownHeading) || previousHeading;
        const isPhrase = node.classList && node.classList.contains("unit") && !ownHeading;
        if (!label) label = "Passage " + (unitIndex + 1);

        const occurrence = (repeatedTitles.get(label) || 0) + 1;
        repeatedTitles.set(label, occurrence);
        if (isPhrase) label += " · phrase " + occurrence;

        const id = section.id + "--" + slugify(label) + (occurrence > 1 ? "-" + occurrence : "");
        const copy = node.cloneNode(true);
        normaliseLayerClasses(copy);
        section.units.push({
          id: id,
          sectionId: section.id,
          sectionTitle: sectionTitle,
          title: label,
          node: copy
        });
      });

      if (section.units.length) {
        section.units.forEach(unit => units.push(unit));
        sections.push(section);
      }
    });

    if (!units.length) throw new Error("The Shacharit sources loaded, but no learning passages could be identified.");
  }

  function normaliseLayerClasses(root) {
    root.querySelectorAll(".word-gloss-he").forEach(el => el.classList.remove("layer-phrase-hebrew"));
    root.querySelectorAll(".word-gloss-tr").forEach(el => el.classList.remove("layer-phrase-transliteration"));
    root.querySelectorAll(".word-gloss-en").forEach(el => el.classList.remove("layer-phrase-english"));
  }

  function applyLayers(root) {
    LAYERS.forEach(layer => {
      root.querySelectorAll(".layer-" + layer.key).forEach(el => {
        el.hidden = !state.layers[layer.key];
      });
    });

    root.querySelectorAll(".word-gloss-grid, .word-grid").forEach(grid => {
      const cells = Array.from(grid.querySelectorAll(".word-gloss-cell, .word-cell"));
      cells.forEach(cell => {
        const visibleParts = Array.from(cell.querySelectorAll(
          ".layer-word-hebrew, .layer-word-transliteration, .layer-word-english"
        )).some(part => !part.hidden);
        cell.hidden = !visibleParts;
      });
      grid.hidden = !cells.some(cell => !cell.hidden);
    });
  }

  function passageClone(unit) {
    const card = unit.node.cloneNode(true);
    card.classList.add("builder-passage");
    card.querySelectorAll("h3").forEach(heading => heading.remove());
    normaliseLayerClasses(card);
    applyLayers(card);
    return card;
  }

  function statusLabel(value) {
    return value === "comfortable" ? "Comfortable for davening"
      : value === "practising" ? "Practising"
      : "Not started";
  }

  function renderProgress() {
    const comfortable = units.filter(unit => getStatus(unit) === "comfortable").length;
    const practising = units.filter(unit => getStatus(unit) === "practising").length;
    const progress = document.getElementById("comfortable-progress");
    progress.max = units.length || 1;
    progress.value = comfortable;
    document.getElementById("progress-count").textContent = comfortable + " of " + units.length;
    document.getElementById("progress-summary").textContent =
      comfortable + " comfortable for davening · " + practising + " being practised";
    const suggestion = suggestedIndex();
    const title = document.getElementById("suggested-title");
    const button = document.getElementById("open-suggestion");
    if (suggestion === null) {
      title.textContent = "Every mapped passage is marked comfortable.";
      button.disabled = true;
      button.textContent = "All comfortable";
    } else {
      title.textContent = units[suggestion].title + " · " + units[suggestion].sectionTitle;
      button.disabled = false;
      button.textContent = "Open next passage";
    }
    document.getElementById("suggested-caption").textContent = suggestion === null
      ? "Continue reviewing, or revisit any passage whenever you like."
      : "A suggestion, not a required sequence. You can choose any passage.";
    updateStorageNote();
    renderBrowse();
    renderPractising();
    renderPractisingLearned();
    renderReview();
  }

  function suggestedIndex() {
    if (!units.length) return null;
    const focus = units.findIndex(unit => unit.id === state.focusId);
    if (focus >= 0 && getStatus(units[focus]) !== "comfortable") return focus;
    const start = focus >= 0 ? focus + 1 : 0;
    for (let i = start; i < units.length; i++) {
      if (getStatus(units[i]) !== "comfortable") return i;
    }
    for (let i = 0; i < start && i < units.length; i++) {
      if (getStatus(units[i]) !== "comfortable") return i;
    }
    return null;
  }

  function setMode(mode) {
    const views = { study: studyView, practising: practisingView, "practising-learned": practisingLearnedView, browse: browseView, review: reviewView };
    Object.entries(views).forEach(([name, view]) => {
      view.hidden = name !== mode;
    });
    document.querySelectorAll("[data-mode]").forEach(button => {
      const active = button.dataset.mode === mode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function selectUnit(index) {
    if (!units.length) return;
    currentIndex = Math.max(0, Math.min(units.length - 1, index));
    state.focusId = units[currentIndex].id;
    saveState();
    renderStudy();
    setMode("study");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderStudy() {
    const unit = units[currentIndex];
    if (!unit) return;
    document.getElementById("lesson-section").textContent = unit.sectionTitle;
    document.getElementById("lesson-position").textContent = "Passage " + (currentIndex + 1) + " of " + units.length;
    document.getElementById("lesson-title").textContent = unit.title;
    const section = sections.find(item => item.id === unit.sectionId);
    const context = document.getElementById("lesson-context");
    context.replaceChildren();
    const reminder = document.createElement("p");
    reminder.className = "context-note";
    reminder.textContent = "In the service: " + unit.sectionTitle + ". This passage stays in its original prayer sequence.";
    context.appendChild(reminder);
    if (section && section.note) context.appendChild(section.note.cloneNode(true));

    lessonContent.replaceChildren(passageClone(unit));
    const currentStatus = getStatus(unit);
    document.getElementById("lesson-state").textContent = statusLabel(currentStatus);
    document.querySelectorAll("[data-set-status]").forEach(button => {
      const active = button.dataset.setStatus === currentStatus;
      button.classList.toggle("selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.getElementById("previous-passage").disabled = currentIndex === 0;
    document.getElementById("next-passage").disabled = nextUncomfortableIndex(currentIndex) === null;
  }

  function nextUncomfortableIndex(fromIndex) {
    for (let i = fromIndex + 1; i < units.length; i++) {
      if (getStatus(units[i]) !== "comfortable") return i;
    }
    for (let i = 0; i < fromIndex; i++) {
      if (getStatus(units[i]) !== "comfortable") return i;
    }
    return null;
  }

  function renderBrowse() {
    const container = document.getElementById("browse-sections");
    if (!container || !sections.length) return;
    container.replaceChildren();
    sections.forEach(section => {
      const details = document.createElement("details");
      details.className = "service-group";
      const summary = document.createElement("summary");
      const counts = section.units.filter(unit => getStatus(unit) === "comfortable").length;
      summary.textContent = section.title + " · " + counts + "/" + section.units.length + " comfortable";
      details.appendChild(summary);
      const list = document.createElement("div");
      list.className = "passage-list";
      section.units.forEach(unit => {
        const row = document.createElement("div");
        row.className = "passage-row";
        const button = document.createElement("button");
        button.type = "button";
        button.className = "passage-link";
        button.textContent = unit.title;
        button.addEventListener("click", () => {
          const index = units.findIndex(item => item.id === unit.id);
          selectUnit(index);
        });
        const badge = document.createElement("span");
        badge.className = "progress-state state-" + getStatus(unit);
        badge.textContent = statusLabel(getStatus(unit));
        row.append(button, badge);
        list.appendChild(row);
      });
      details.appendChild(list);
      container.appendChild(details);
    });
  }

  function renderPractising() {
    if (!practisingContent) return;
    practisingContent.replaceChildren();

    const practisingSections = sections.map(section => ({
      section: section,
      units: section.units.filter(unit => getStatus(unit) === "practising")
    })).filter(item => item.units.length);

    const total = practisingSections.reduce((sum, item) => sum + item.units.length, 0);
    const count = document.getElementById("practising-count");
    count.textContent = total + " passage" + (total === 1 ? "" : "s") + " being practised";

    if (!total) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "Nothing is marked Practising at the moment. When you mark a passage as Practising, it will appear here.";
      practisingContent.appendChild(empty);
      return;
    }

    practisingSections.forEach(item => {
      const details = document.createElement("details");
      details.className = "review-group";
      details.open = true;
      const summary = document.createElement("summary");
      summary.textContent = item.section.title + " · " + item.units.length + " being practised";
      details.appendChild(summary);

      const body = document.createElement("div");
      body.className = "review-group-body";
      item.units.forEach(unit => {
        const heading = document.createElement("button");
        heading.type = "button";
        heading.className = "practice-passage-title";
        heading.textContent = unit.title;
        heading.setAttribute("aria-label", "Open " + unit.title + " in the passage learner");
        heading.addEventListener("click", () => {
          const index = units.findIndex(candidate => candidate.id === unit.id);
          selectUnit(index);
        });
        body.append(heading, passageClone(unit));
      });
      details.appendChild(body);
      practisingContent.appendChild(details);
    });
    applyLayers(practisingContent);
  }

  function renderPractisingLearned() {
    if (!practisingLearnedContent) return;
    practisingLearnedContent.replaceChildren();

    const selectedSections = sections.map(section => ({
      section: section,
      units: section.units.filter(unit => {
        const status = getStatus(unit);
        return status === "practising" || status === "comfortable";
      })
    })).filter(item => item.units.length);

    const total = selectedSections.reduce((sum, item) => sum + item.units.length, 0);
    const practising = units.filter(unit => getStatus(unit) === "practising").length;
    const comfortable = units.filter(unit => getStatus(unit) === "comfortable").length;
    document.getElementById("practising-learned-count").textContent =
      total + " passage" + (total === 1 ? "" : "s") +
      " · " + practising + " practising · " + comfortable + " comfortable";

    if (!total) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No passages are marked Practising or Comfortable for davening yet. In Learn a passage, mark any passage as Practising or Comfortable for davening and it will appear here.";
      practisingLearnedContent.appendChild(empty);
      return;
    }

    selectedSections.forEach(item => {
      const details = document.createElement("details");
      details.className = "review-group";
      details.open = true;
      const summary = document.createElement("summary");
      summary.textContent = item.section.title + " · " + item.units.length +
        " passage" + (item.units.length === 1 ? "" : "s");
      details.appendChild(summary);

      const body = document.createElement("div");
      body.className = "review-group-body";
      item.units.forEach(unit => {
        const status = getStatus(unit);
        const header = document.createElement("div");
        header.className = "practice-passage-heading";

        const heading = document.createElement("button");
        heading.type = "button";
        heading.className = "practice-passage-title";
        heading.textContent = unit.title;
        heading.setAttribute("aria-label", "Open " + unit.title + " in the passage learner");
        heading.addEventListener("click", () => {
          const index = units.findIndex(candidate => candidate.id === unit.id);
          selectUnit(index);
        });

        const badge = document.createElement("span");
        badge.className = "progress-state state-" + status;
        badge.textContent = statusLabel(status);
        header.append(heading, badge);
        body.append(header, passageClone(unit));
      });
      details.appendChild(body);
      practisingLearnedContent.appendChild(details);
    });
    applyLayers(practisingLearnedContent);
  }

  function renderReview() {
    if (!reviewContent) return;
    reviewContent.replaceChildren();
    const comfortableSections = sections.map(section => ({
      section: section,
      units: section.units.filter(unit => getStatus(unit) === "comfortable")
    })).filter(item => item.units.length);

    const total = comfortableSections.reduce((sum, item) => sum + item.units.length, 0);
    document.getElementById("review-count").textContent = total + " comfortable passage" + (total === 1 ? "" : "s");
    if (!total) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "Nothing has been added to this practice sequence yet. Work on a passage and mark it comfortable when you can follow and say it with the supports you need.";
      reviewContent.appendChild(empty);
      return;
    }

    comfortableSections.forEach(item => {
      const details = document.createElement("details");
      details.className = "review-group";
      details.open = true;
      const summary = document.createElement("summary");
      summary.textContent = item.section.title + " · " + item.units.length + " passage" + (item.units.length === 1 ? "" : "s");
      details.appendChild(summary);
      const body = document.createElement("div");
      body.className = "review-group-body";
      item.units.forEach(unit => {
        const heading = document.createElement("h3");
        heading.className = "review-passage-title";
        heading.textContent = unit.title;
        body.append(heading, passageClone(unit));
      });
      details.appendChild(body);
      reviewContent.appendChild(details);
    });
    applyLayers(reviewContent);
  }

  function updateStatus(status) {
    const unit = units[currentIndex];
    if (!unit) return;
    if (status === "not-started") delete state.statuses[unit.id];
    else state.statuses[unit.id] = status;
    state.focusId = unit.id;
    saveState();
    renderStudy();
    renderProgress();
    const confirmation = document.getElementById("status-confirmation");
    confirmation.textContent = status === "comfortable"
      ? "Added to your growing davening sequence. You do not need to memorise every word."
      : status === "practising"
        ? "Marked as being practised. Return to it as often as you need."
        : "Progress reset for this passage.";
  }

  function setupLayerControls() {
    document.querySelectorAll("[data-layer-control]").forEach(input => {
      const key = input.dataset.layerControl;
      input.checked = state.layers[key] !== false;
      input.addEventListener("change", () => {
        state.layers[key] = input.checked;
        saveState();
        lessonContent.querySelectorAll(".layer-" + key).forEach(el => { el.hidden = !input.checked; });
        [lessonContent, practisingContent, practisingLearnedContent, reviewContent].forEach(applyLayers);
      });
    });
  }

  function handleReaderMessage(event) {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    const data = event.data || {};
    if (data.type === "siddur:reader-error") {
      statusMessage.textContent = "The source reader could not assemble Shacharit. Open the complete solo reader below, or reload this page.";
      statusMessage.classList.add("warning-text");
      document.getElementById("retry-builder").hidden = false;
      return;
    }
    if (data.type !== "siddur:reader-ready") return;
    try {
      extractSource();
      const savedFocus = units.findIndex(unit => unit.id === state.focusId);
      currentIndex = savedFocus >= 0 ? savedFocus : (suggestedIndex() === null ? 0 : suggestedIndex());
      if (getStatus(units[currentIndex]) === "comfortable") {
        const suggestion = suggestedIndex();
        if (suggestion !== null) currentIndex = suggestion;
      }
      if (!state.focusId || !units.some(unit => unit.id === state.focusId)) {
        state.focusId = units[currentIndex].id;
      }
      document.getElementById("loading-state").hidden = true;
      document.getElementById("builder-app").hidden = false;
      document.getElementById("source-summary").textContent =
        sections.length + " service sections · " + units.length + " learning passages";
      if (data.warningCount) {
        statusMessage.textContent = "The reader is ready, but " + data.warningCount + " source issue(s) were reported. The complete solo reader remains available below.";
        statusMessage.classList.add("warning-text");
      } else {
        statusMessage.textContent = "Shacharit material loaded in its existing service order.";
      }
      renderStudy();
      renderProgress();
      setMode("study");
      saveState();
    } catch (error) {
      statusMessage.textContent = "The learning map could not be prepared: " + error.message;
      statusMessage.classList.add("warning-text");
      document.getElementById("retry-builder").hidden = false;
    }
  }

  function start() {
    readState();
    updateStorageNote();
    window.addEventListener("message", handleReaderMessage);
    frame.addEventListener("load", () => {
      statusMessage.textContent = "Preparing the existing solo Shacharit reader and its word glosses…";
    });
    document.getElementById("retry-builder").addEventListener("click", () => location.reload());
    document.getElementById("open-suggestion").addEventListener("click", () => {
      const index = suggestedIndex();
      if (index !== null) selectUnit(index);
    });
    document.querySelectorAll("[data-mode]").forEach(button => {
      button.addEventListener("click", () => {
        setMode(button.dataset.mode);
        if (button.dataset.mode === "practising") renderPractising();
        if (button.dataset.mode === "practising-learned") renderPractisingLearned();
        if (button.dataset.mode === "review") renderReview();
      });
    });
    document.querySelectorAll("[data-set-status]").forEach(button => {
      button.addEventListener("click", () => updateStatus(button.dataset.setStatus));
    });
    document.getElementById("previous-passage").addEventListener("click", () => selectUnit(currentIndex - 1));
    document.getElementById("next-passage").addEventListener("click", () => {
      const next = nextUncomfortableIndex(currentIndex);
      if (next !== null) selectUnit(next);
    });
    setupLayerControls();
    frame.src = SOURCE_PAGE;
    window.setTimeout(() => {
      if (document.getElementById("loading-state").hidden) return;
      statusMessage.textContent = "The reader is taking longer than expected to load. Check the connection, or open the complete solo reader directly.";
      statusMessage.classList.add("warning-text");
      document.getElementById("retry-builder").hidden = false;
    }, 20000);
  }

  start();
})();