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
  const MEANING_CARDS = [{"match":"morning preparation","purpose":"Give thanks for waking, the body, the soul and the ability to begin the day with awareness of God.","place":"The opening of the service, before the main sequence of praise and prayer. It moves from waking and washing into the daily blessings and preparation for prayer.","heart":"Shacharit begins by noticing that life itself is a gift. Gratitude comes before requests."},{"match":"korbanot","purpose":"Recall the daily Temple offerings and study passages associated with the Temple service.","place":"Preparatory Torah and Temple-service material, before Hodu and the verses of praise. These are personal readings, not minyan responses.","heart":"Prayer is connected with the daily worship of the Temple and with learning Torah, even when the Temple service is not being performed."},{"match":"hodu and pesukei dezimra","purpose":"Praise God through biblical verses and psalms, framed by the opening and closing blessings of Pesukei Dezimra.","place":"The extended praise sequence between the preparatory readings and the blessings of the Shema; it concludes with Yishtabach.","heart":"Rather than beginning with a list of needs, we spend time naming God's greatness, goodness and care."},{"match":"closing pesukei dezimra","purpose":"Bring the verses of praise to their formal close, culminating in Yishtabach.","place":"This is the hinge between Pesukei Dezimra and the blessings before Shema. In a minyan, communal Kaddish and Barchu belong at this transition; the solo sequence proceeds without those responses.","heart":"The opening movement of praise is completed before the service turns toward creation, covenant, love and God's unity."},{"match":"yotzer or","purpose":"Bless God as Creator of light and darkness, who renews creation, and praise the holiness of the angels.","place":"The first blessing before Shema, following Pesukei Dezimra. It frames the coming declaration of God's unity within the wonder of creation.","heart":"The world is not treated as an abandoned event in the distant past: creation is continually sustained by God."},{"match":"ahavat olam","purpose":"Thank God for enduring love and the gift of Torah, and ask to be drawn close through its words and commandments.","place":"The second blessing before Shema. It turns from God's creation of the world to the covenantal relationship with Israel and prepares the heart for Shema.","heart":"The movement is from seeing divine greatness in the world to responding with love, learning and commitment."},{"match":"shema","purpose":"Proclaim God's oneness and the call to love God; the three biblical paragraphs also speak of mitzvot, teaching, remembrance and the Exodus.","place":"At the heart of the first half of Shacharit, between the preceding blessings and the blessing of redemption. It is recited while wearing Tefillin in the ordinary weekday service.","heart":"Shema is both an affirmation and a way of life: its words are to shape love, learning, home and daily action."},{"match":"emet veyatziv","purpose":"Affirm the truth of God and recall the Exodus and Israel's redemption.","place":"The blessing after Shema, immediately before the Amidah. It concludes with Go'al Yisrael.","heart":"The service moves from declaring God's unity to remembering liberation, then turns directly toward standing in prayer."},{"match":"silent weekday amidah","purpose":"The central standing prayer: nineteen weekday blessings of praise, request and thanksgiving.","place":"The main personal prayer of Shacharit, recited silently while standing. The prayer leader's public repetition, including its congregational responses, is a separate minyan practice.","heart":"After preparation, praise, Shema and redemption, the worshipper stands directly before God with the words of the community and personal intention."},{"match":"personal prayers after the amidah","purpose":"Offer a personal closing petition, asking God to guard speech, guide the heart and grant peace.","place":"These prayers follow the nineteen blessings of the silent Amidah and complete the individual's prayer before the next section of the service.","heart":"The formal structure of the Amidah gives way to a more personal voice, carrying prayer into everyday conduct."},{"match":"vidui","purpose":"Confess wrongdoing before God. Ashamnu gives an alphabetical catalogue of faults in collective language: “we”.","place":"The opening of the ordinary Sunday Tachanun sequence, after the Amidah.","heart":"The shared “we” avoids self-righteousness. Confession is an honest beginning for responsibility, repair and a request for compassion."},{"match":"el erech apayim","purpose":"A personal preamble that invokes God's patience and mercy before the Thirteen Attributes in the communal sequence.","place":"It follows Vidui. In the solo Chabad reader, the minyan-dependent Thirteen Attributes are omitted and the individual continues to the next passage.","heart":"Confession is framed by hope in divine patience, not by despair."},{"match":"nefilat apayim","purpose":"Psalm 25 asks God for guidance, forgiveness and protection, especially in a time of need.","place":"The supplicatory heart of the Sunday Tachanun sequence, following the confessional passages. Follow the posture guidance in the reader and local practice.","heart":"The worshipper asks not only to be forgiven, but to be taught the right path and not abandoned in distress."},{"match":"concluding supplications","purpose":"Continue the personal requests for mercy and help, bringing the Tachanun sequence to its close.","place":"These supplications follow Psalm 25. In the solo sequence, rise when they are complete and continue directly to Ashrei.","heart":"After confession and petition, the person places themselves and the community in God's care."},{"match":"ashrei","purpose":"Praise God's kingship, goodness and sustaining care through Psalm 145, framed by introductory verses.","place":"The opening of the later daily praise sequence, after Tachanun and before Uva Letzion.","heart":"The psalm's ordered praise gives a wide picture of divine care; its central image is God opening a hand and providing for all living beings."},{"match":"lamnatzeach","purpose":"Psalm 20 asks God to answer in a day of distress and grant deliverance.","place":"It appears between Ashrei and Uva Letzion on days when Tachanun is said; omit it when Tachanun is omitted.","heart":"A focused plea for help sits within a wider sequence of praise and remembrance."},{"match":"uva letzion","purpose":"Bring together biblical verses of holiness and redemption with Kedushah de-Sidra, including its Hebrew verses and Aramaic renderings.","place":"It follows Ashrei and, on a Tachanun day, Psalm 20. It is part of the continuing daily prayer sequence and may be recited when praying alone.","heart":"The section joins prayer with the words of Scripture and their traditional explanation, carrying the themes of holiness and redemption forward."},{"match":"tefillah ledavid","purpose":"Psalm 86 gives voice to David's plea that God listen, show mercy, teach the divine way and unite the heart.","place":"It follows Uva Letzion in this Sunday route and precedes Beit Yaakov and the Song of the Day. The project reader notes its Tachanun-day context.","heart":"This is an intimate voice of dependence and trust: asking for help while trying to gather the heart toward serving God."},{"match":"beit yaakov","purpose":"A short sequence of biblical verses and psalms accompanying the close of the daily praise readings.","place":"It follows Tefillah LeDavid and leads into the Sunday Song of the Day.","heart":"The service moves from an individual voice of supplication toward the shared language and memory of Israel."},{"match":"sunday: psalm 24","purpose":"The Sunday Song of the Day is Psalm 24: the earth belongs to God, and the psalm asks who may ascend to the holy place before welcoming the King of Glory.","place":"It follows the preceding daily psalm passages and comes before Hoshieinu. Other weekdays use their own Song of the Day.","heart":"The world belongs to God; approaching holiness is linked with clean hands, a pure heart and integrity."},{"match":"hoshieinu","purpose":"A short closing plea for God to save, gather and bless Israel.","place":"It follows the Sunday Song of the Day and leads into the concluding prayers beginning with Kaveh.","heart":"After praise and remembrance comes an explicit request for salvation and gathering."},{"match":"kaveh","purpose":"A verse of trust from Psalm 27: hope in God, take courage and strengthen the heart.","place":"The opening of the concluding prayer sequence, after Hoshieinu and before Ein Kelokeinu.","heart":"The repeated call to hope turns confidence into patient resolve."},{"match":"ein kelokeinu","purpose":"A liturgical poem praising God's uniqueness through four titles: God, Master, King and Saviour.","place":"It follows Kaveh and precedes Pitum HaKetoret in the concluding sequence.","heart":"The repeated questions and responses build a compact declaration of God's uniqueness and Israel's relationship with Him."},{"match":"pitum haketoret","purpose":"A study passage describing the daily Temple incense, its ingredients, preparation and accompanying verses.","place":"It follows Ein Kelokeinu in the concluding sequence, before the short teachings that follow it. This is a text of study and remembrance, not an instruction to prepare incense.","heart":"The passage keeps the memory of the Temple service within daily prayer and connects the words of the siddur with Torah learning."},{"match":"tana devei eliyahu","purpose":"A teaching that praises daily study of halachah, using a wordplay between “ways” (halikhot) and “laws” (halakhot).","place":"It follows Pitum HaKetoret as one of the short daily study passages near the end of Shacharit.","heart":"Learning is presented as a daily practice with spiritual weight, not merely as information collected for its own sake."},{"match":"amar rabbi elazar","purpose":"A teaching that Torah scholars increase peace in the world, with a wordplay that reads “your children” as “your builders”.","place":"It follows Tana Devei Eliyahu and precedes Aleinu and the customary concluding stages.","heart":"Torah is described as something that builds: learning should contribute to peace, stability and the good of the community."},{"match":"aleinu","purpose":"Declare our duty to praise the Creator and acknowledge God's sovereignty; the second part looks toward a world in which all humanity recognises God.","place":"A major concluding prayer near the end of Shacharit, before the customary final Kaddish and closing verses.","heart":"Aleinu joins a particular Jewish responsibility to a universal hope for the recognition of God's oneness."},{"match":"al tira and ach tzadikim","purpose":"Close with biblical words of trust: do not fear sudden danger; God sustains and delivers; the righteous give thanks.","place":"These verses follow Aleinu and the concluding communal stage in the Chabad sequence. They form the final material in this reader.","heart":"The service finishes with reassurance and trust in God's sustaining care."}];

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
    layers: { ...DEFAULT_LAYERS },
    tapForHelp: false
  };

  function readState() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (stored && typeof stored === "object") {
        state.statuses = stored.statuses && typeof stored.statuses === "object" ? stored.statuses : {};
        state.focusId = typeof stored.focusId === "string" ? stored.focusId : null;
        state.layers = { ...DEFAULT_LAYERS, ...(stored.layers || {}) };
        state.tapForHelp = stored.tapForHelp === true;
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
        layers: state.layers,
        tapForHelp: state.tapForHelp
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

  function meaningCardForTitle(title) {
    const normalised = String(title || "").toLowerCase();
    return MEANING_CARDS.find(card => normalised.includes(card.match)) || null;
  }

  function buildMeaningCard(section) {
    if (!section || !section.meaning) return null;
    const details = document.createElement("details");
    details.className = "meaning-card";
    const summary = document.createElement("summary");
    summary.textContent = "Meaning & purpose";
    const body = document.createElement("div");
    body.className = "meaning-card-body";
    [
      ["Purpose", section.meaning.purpose],
      ["Place in Shacharit", section.meaning.place],
      ["The heart of it", section.meaning.heart]
    ].forEach(([label, value]) => {
      const item = document.createElement("div");
      item.className = "meaning-card-item";
      const heading = document.createElement("strong");
      heading.className = "meaning-card-label";
      heading.textContent = label;
      const paragraph = document.createElement("p");
      paragraph.textContent = value;
      item.append(heading, paragraph);
      body.appendChild(item);
    });
    details.append(summary, body);
    return details;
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
        meaning: meaningCardForTitle(sectionTitle),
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
    root.querySelectorAll(".tap-help").forEach(details => {
      const available = Array.from(details.querySelectorAll(
        ".layer-phrase-transliteration, .layer-phrase-english, .layer-word-transliteration, .layer-word-english"
      )).some(part => !part.hidden);
      details.hidden = !available;
    });
  }

  function isTapHelpSupport(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node.matches(".layer-phrase-transliteration, .layer-phrase-english, .word-gloss-grid, .word-grid, .word-alignment-note")) return true;
    return node.matches(".en") && !!node.querySelector(
      ".layer-phrase-english, .layer-word-english, .word-gloss-grid, .word-grid, ol.gloss, ul.gloss"
    );
  }

  function addTapForHelp(root) {
    const phrases = Array.from(root.querySelectorAll(".layer-phrase-hebrew"));
    phrases.forEach(hebrew => {
      const parent = hebrew.parentElement;
      if (!parent) return;
      const supportNodes = [];
      let sibling = hebrew.nextElementSibling;
      while (sibling && !sibling.matches(".layer-phrase-hebrew")) {
        const next = sibling.nextElementSibling;
        if (isTapHelpSupport(sibling)) supportNodes.push(sibling);
        sibling = next;
      }
      if (!supportNodes.length) return;

      const details = document.createElement("details");
      details.className = "tap-help";
      const summary = document.createElement("summary");
      summary.textContent = "Need help with this phrase?";
      const body = document.createElement("div");
      body.className = "tap-help-content";
      supportNodes.forEach(node => body.appendChild(node));
      details.append(summary, body);
      hebrew.insertAdjacentElement("afterend", details);
    });
  }

  function passageClone(unit) {
    const card = unit.node.cloneNode(true);
    card.classList.add("builder-passage");
    card.querySelectorAll("h3").forEach(heading => heading.remove());
    normaliseLayerClasses(card);
    if (state.tapForHelp) addTapForHelp(card);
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
    const meaningCard = buildMeaningCard(section);
    if (meaningCard) context.appendChild(meaningCard);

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
      const meaningCard = buildMeaningCard(section);
      if (meaningCard) details.appendChild(meaningCard);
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
      const meaningCard = buildMeaningCard(item.section);
      if (meaningCard) body.appendChild(meaningCard);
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
      const meaningCard = buildMeaningCard(item.section);
      if (meaningCard) body.appendChild(meaningCard);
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
      const meaningCard = buildMeaningCard(item.section);
      if (meaningCard) body.appendChild(meaningCard);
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
    const tapControl = document.getElementById("tap-for-help");
    tapControl.checked = state.tapForHelp;
    tapControl.addEventListener("change", () => {
      state.tapForHelp = tapControl.checked;
      saveState();
      renderStudy();
      renderProgress();
    });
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