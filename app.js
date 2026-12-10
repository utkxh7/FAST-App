"use strict";

const courses = [
    { code: "EE-401", title: "Microprocessors, Operating Systems & Embedded Architectures" },
    { code: "EE-402", title: "Linear Control Systems & State Space" },
    { code: "EE-403", title: "Electrical Machines & Drives Laboratory", hasLab: true }
];

const questions = [
    ["clarity", "Clarity of explanations"],
    ["pace", "Pace of the lessons or practical sessions"],
    ["practice", "Quality of examples and practice"],
    ["support", "Help with questions and doubts"]
];

const storagePrefix = "fast-demo-v1:";
const ratings = [1, 2, 3, 4, 5];
const positiveWords = new Set(["clear", "excellent", "good", "helpful", "insightful", "useful", "well"]);
const improvementWords = new Set(["confusing", "difficult", "fast", "improve", "lack", "more", "slow"]);
const negations = new Set(["never", "no", "not"]);
const byId = (id) => document.getElementById(id);

const form = byId("feedbackForm");
const receipt = byId("receiptDialog");
const tabs = document.querySelectorAll("[data-view]");
const courseCards = new Map();
let activeCourse = null;
let records = new Map();
let storageAvailable = false;

function readRecord(course) {
    const saved = localStorage.getItem(storagePrefix + course.code);
    if (saved === null) return null;

    const record = JSON.parse(saved);
    const validDraft = record?.status === "draft" &&
        questions.every(([name]) => record.ratings?.[name] === null || ratings.includes(record.ratings?.[name]));
    const validSubmission = record?.status === "submitted" &&
        questions.every(([name]) => ratings.includes(record.ratings?.[name])) &&
        typeof record.reference === "string" &&
        typeof record.submittedAt === "string" &&
        Number.isFinite(Date.parse(record.submittedAt));

    if ((!validDraft && !validSubmission) || typeof record.comment !== "string" ||
        typeof record.flagged !== "boolean" ||
        (record.labRating !== null && !ratings.includes(record.labRating))) {
        throw new Error("Invalid saved feedback record");
    }

    return record;
}

function refreshRecords() {
    const status = byId("storageStatus");
    try {
        records = new Map(courses.map((course) => [course.code, readRecord(course)]));
        storageAvailable = true;
    } catch {
        records = new Map();
        storageAvailable = false;
    }
    status.hidden = storageAvailable;
    status.textContent = storageAvailable ? "" : "Saved feedback could not be read. Check whether browser storage is available before using the demo.";
    updateDashboard();
}

function initializeCourses() {
    const container = byId("courseCards");
    for (const course of courses) {
        const card = byId("courseCardTemplate").content.firstElementChild.cloneNode(true);
        card.querySelector(".course-code-tag").textContent = course.code;
        card.querySelector(".course-name").textContent = course.title;
        const action = card.querySelector(".course-action");
        action.addEventListener("click", () => openCourse(course));
        courseCards.set(course.code, { action, status: card.querySelector(".status-pill") });
        container.append(card);
    }
}

function initializeRatings() {
    for (const [name, label] of questions) {
        const field = document.createElement("fieldset");
        field.className = "question-item";
        field.setAttribute("aria-describedby", "ratingScale");

        const legend = document.createElement("legend");
        legend.textContent = label;
        field.append(legend);

        const options = document.createElement("div");
        options.className = "rating-options";
        for (const score of ratings) {
            const option = document.createElement("label");
            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = name;
            radio.value = String(score);
            radio.required = true;
            const number = document.createElement("span");
            number.textContent = score;
            option.append(radio, number);
            options.append(option);
        }
        field.append(options);
        byId("ratingFields").append(field);
    }
}

function openCourse(course) {
    refreshRecords();
    if (!storageAvailable) return;

    const record = records.get(course.code);
    if (record?.status === "submitted") {
        hideFormIfSubmitted(course.code);
        openReceipt(course, record);
        return;
    }

    if (activeCourse?.code !== course.code) {
        activeCourse = course;
        form.reset();
        byId("formTitle").textContent = course.code + " · " + course.title;
        byId("labSection").hidden = !course.hasLab;
        if (record) {
            for (const [name] of questions) {
                form.elements.namedItem(name).value = String(record.ratings[name] ?? "");
            }
            form.elements.namedItem("labRating").value = record.labRating ?? "";
            form.elements.namedItem("comment").value = record.comment;
            form.elements.namedItem("flagged").checked = record.flagged;
        }
        byId("formStatus").textContent = record ? "Draft loaded." : "";
        updateSentiment();
    }

    byId("feedbackSection").hidden = false;
    byId("formTitle").focus();
}

function hideFormIfSubmitted(code) {
    if (activeCourse?.code === code) {
        activeCourse = null;
        byId("feedbackSection").hidden = true;
    }
}

function saveFeedback(status) {
    if (!activeCourse) return;
    const course = activeCourse;
    const feedbackStatus = byId("formStatus");
    const data = new FormData(form);

    try {
        const current = readRecord(course);
        if (current?.status === "submitted") {
            refreshRecords();
            hideFormIfSubmitted(course.code);
            courseCards.get(course.code).action.focus();
            openReceipt(course, current);
            return;
        }

        const record = {
            status,
            ratings: Object.fromEntries(questions.map(([name]) => [name, Number(data.get(name)) || null])),
            labRating: course.hasLab ? Number(data.get("labRating")) || null : null,
            comment: String(data.get("comment")).trim().slice(0, 1000),
            flagged: data.has("flagged")
        };

        if (status === "submitted") {
            const now = new Date();
            record.submittedAt = now.toISOString();
            record.reference = "FAST-" + course.code + "-" + now.getTime().toString(36).toUpperCase();
        }

        localStorage.setItem(storagePrefix + course.code, JSON.stringify(record));
        records.set(course.code, record);
        updateDashboard();

        if (status === "submitted") {
            hideFormIfSubmitted(course.code);
            courseCards.get(course.code).action.focus();
            openReceipt(course, record);
        } else {
            feedbackStatus.textContent = "Draft saved in this browser.";
        }
    } catch {
        feedbackStatus.textContent = "Could not save feedback. Your answers are still on the form.";
    }
}

function scoreFor(record) {
    const scores = questions.map(([name]) => record.ratings[name]);
    return scores.reduce((total, score) => total + score, 0) / scores.length;
}

function updateDashboard() {
    const submitted = [];
    const scoreList = byId("courseScores");
    scoreList.replaceChildren();

    for (const course of courses) {
        const record = records.get(course.code);
        const isSubmitted = record?.status === "submitted";
        if (isSubmitted) submitted.push(record);

        const { action, status } = courseCards.get(course.code);
        const label = isSubmitted ? "View Receipt" : record ? "Resume Draft" : "Start Evaluation";
        action.textContent = label;
        action.setAttribute("aria-label", label + " for " + course.code);
        action.disabled = !storageAvailable;
        action.classList.toggle("secondary", isSubmitted);
        action.classList.toggle("primary", !isSubmitted);
        status.classList.toggle("completed", isSubmitted);
        status.classList.toggle("pending", !isSubmitted);
        status.textContent = isSubmitted ? "Submitted" : record ? "Draft saved" : "Pending";

        const row = document.createElement("li");
        const name = document.createElement("span");
        name.textContent = course.code + " · " + course.title;
        const value = document.createElement("strong");
        value.textContent = isSubmitted ? scoreFor(record).toFixed(2) + " / 5" : "Awaiting feedback";
        row.append(name, value);
        scoreList.append(row);
    }

    byId("completion").textContent = submitted.length + " of " + courses.length + " submitted";
    byId("totalSubmitted").textContent = submitted.length;
    byId("flaggedCount").textContent = submitted.filter((record) => record.flagged).length;
    byId("overallScore").textContent = submitted.length
        ? (submitted.reduce((total, record) => total + scoreFor(record), 0) / submitted.length).toFixed(2) + " / 5"
        : "—";
}

function updateSentiment() {
    const comment = byId("comment").value.trim();
    const words = comment.toLowerCase().match(/[\p{L}]+(?:['’][\p{L}]+)?/gu) ?? [];
    const topics = new Set();
    let positive = 0;
    let constructive = 0;

    for (const [index, word] of words.entries()) {
        if (positiveWords.has(word)) {
            topics.add(word);
            const negated = words.slice(Math.max(0, index - 2), index)
                .some((previous) => negations.has(previous) || /n['’]t$/.test(previous));
            if (negated) constructive++;
            else positive++;
        } else if (improvementWords.has(word)) {
            topics.add(word);
            constructive++;
        }
    }

    const indicator = byId("sentiment");
    if (topics.size === 0) {
        indicator.textContent = comment ? "Keyword preview · No matching terms" : "Keyword preview will appear here.";
        return;
    }
    const summary = positive && constructive ? "Mixed" : positive ? "Positive" : "Constructive";
    indicator.textContent = "Keyword preview · " + summary + " · " + [...topics].join(", ");
}

function openReceipt(course, record) {
    byId("receiptCourse").textContent = course.code + " · " + course.title;
    byId("receiptReference").textContent = record.reference;
    byId("receiptDate").textContent = new Date(record.submittedAt).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
    });
    byId("receiptScore").textContent = scoreFor(record).toFixed(2) + " / 5";
    byId("receiptLabLabel").hidden = !course.hasLab;
    byId("receiptLab").hidden = !course.hasLab;
    byId("receiptLab").textContent = record.labRating === null ? "Not provided" : record.labRating + " / 5";
    byId("receiptFlag").textContent = record.flagged ? "Yes" : "No";
    if (!receipt.open) receipt.showModal();
}

function showView(view) {
    const studentView = view === "student";
    refreshRecords();
    byId("studentView").hidden = !studentView;
    byId("analyticsView").hidden = studentView;
    for (const tab of tabs) tab.setAttribute("aria-pressed", String(tab.dataset.view === view));
    byId(studentView ? "studentTitle" : "analyticsTitle").focus();
}

initializeRatings();
initializeCourses();
refreshRecords();

for (const tab of tabs) {
    tab.addEventListener("click", () => showView(tab.dataset.view));
}
byId("comment").addEventListener("input", updateSentiment);
byId("saveDraft").addEventListener("click", () => saveFeedback("draft"));
form.addEventListener("submit", (event) => {
    event.preventDefault();
    saveFeedback("submitted");
});
byId("printSummary").addEventListener("click", () => window.print());
byId("printReceipt").addEventListener("click", () => window.print());

window.addEventListener("storage", (event) => {
    if (event.key === null || event.key.startsWith(storagePrefix)) {
        refreshRecords();
        if (records.get(activeCourse?.code)?.status === "submitted") hideFormIfSubmitted(activeCourse.code);
    }
});
