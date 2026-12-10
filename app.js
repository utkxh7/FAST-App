"use strict";

// Centralized configuration: SGSITS MPOnline ERP personas, VII-Sem EED courses, and Report Eqs. (3.1)-(3.4)
const CONFIG = {
    storagePrefix: "fast-demo-v1:",
    advisoriesKey: "fast-demo-v1:advisories",
    atrKey: "fast-demo-v1:atr",
    sessionKey: "fast-erp-session-v1",
    ratings: [1, 2, 3, 4, 5],
    ratingLabels: {
        1: "Needs improvement",
        2: "Below expectations",
        3: "Satisfactory",
        4: "Very good",
        5: "Excellent"
    },
    credibilityModel: {
        aFull: 75,
        aMid: 50,
        wMin: 0.01,
        wBase: 0.70,
        wCoursework: 0.30
    },
    personas: {
        student: {
            key: "student",
            role: "student",
            roleLabel: "Student Portal",
            sidebarTag: "STUDENT",
            id: "0801EE231024",
            name: "Ayush Malviya",
            avatar: "AM",
            subtitle: "B.Tech VII Semester · Electrical Engineering · Batch E11",
            fastLabel: "Course Feedback (FAST)"
        },
        faculty1: {
            key: "faculty1",
            role: "faculty",
            roleLabel: "Faculty Portal",
            sidebarTag: "FACULTY",
            id: "EED-FAC-01",
            name: "Dr. Arun Parakh",
            avatar: "AP",
            subtitle: "Associate Professor & Project Guide · Dept. of Electrical Engineering",
            fastLabel: "FAST · Course Insights"
        },
        faculty2: {
            key: "faculty2",
            role: "faculty",
            roleLabel: "Faculty Portal",
            sidebarTag: "FACULTY",
            id: "EED-FAC-02",
            name: "Prof. Sheela Singh Saini",
            avatar: "SS",
            subtitle: "Assistant Professor & Co-Guide · Dept. of Electrical Engineering",
            fastLabel: "FAST · Course Insights"
        },
        hod: {
            key: "hod",
            role: "hod",
            roleLabel: "HoD / Coordinator",
            sidebarTag: "HOD EED",
            id: "EED-HOD-01",
            name: "Dr. Shailendra Kumar Sharma",
            avatar: "SK",
            subtitle: "Professor & Head · Department of Electrical Engineering",
            fastLabel: "FAST · ATR & NBA Desk"
        }
    },
    courses: [
        {
            code: "EE42602T",
            title: "Electrical and Hybrid Vehicles",
            meta: "Theory · 4 Credits · Demo Attendance: 88%",
            attendancePct: 88,
            sampleMean: 4.55,
            schedule: "Mon / Wed 11:00 AM · Room EE-204"
        },
        {
            code: "EE42703T",
            title: "Smart Grid: Structure, Monitoring & Control",
            meta: "Theory · 4 Credits · Demo Attendance: 82%",
            attendancePct: 82,
            sampleMean: 4.65,
            schedule: "Tue / Thu 02:00 PM · Smart Grid Seminar Hall"
        },
        {
            code: "EE42498P",
            title: "Major Project Phase I (Lab & Viva)",
            meta: "Practical + Project · 4 Credits · Demo Attendance: 92%",
            attendancePct: 92,
            hasLab: true,
            sampleMean: 4.70,
            schedule: "Fri 03:00 PM · Power Electronics & Drives Lab"
        }
    ],
    extraPortalSubjects: [
        { code: "EE42882P", title: "Industrial Training and Internship", progress: "Completed", status: "ERP record" },
        { code: "EE42998P", title: "Major Project Phase-II", progress: "Upcoming Sem VIII", status: "Scheduled" }
    ],
    questions: [
        ["clarity", "Clarity of explanations"],
        ["pace", "Pace of the lessons or practical sessions"],
        ["practice", "Quality of examples and practice"],
        ["support", "Help with questions and doubts"]
    ],
    positiveWords: new Set([
        "clear", "clearly", "helpful", "excellent", "good", "great",
        "insightful", "useful", "well", "structured", "engaging"
    ]),
    improvementWords: new Set([
        "confusing", "difficult", "fast", "rushed", "hurried", "improve",
        "lack", "missing", "more", "unclear", "slow", "bad", "poor"
    ]),
    negations: new Set(["never", "no", "not"]),
    presets: {
        sec65: {
            mode: "sec65",
            highN: 100, highScore: 4.7, highAtt: 85,
            lowN: 15, lowScore: 1.0, lowAtt: 25, coursework: 1.0,
            label: "Report Sec. 6.5 synthetic benchmark (100 high vs 15 low)"
        },
        sec34: {
            mode: "sec34",
            highN: 55, highScore: 5.0, highAtt: 85,
            lowN: 5, lowScore: 1.0, lowAtt: 10, coursework: 1.0,
            label: "Report Sec. 3.4 worked example (55 at 5.0 vs 5 at 1.0)"
        },
        local: {
            mode: "local",
            highN: 0, highScore: 0, highAtt: 85,
            lowN: 1, lowScore: 1.0, lowAtt: 25, coursework: 1.0,
            label: "Submitted student evaluations blended with 1 synthetic low-attendance outlier"
        }
    },
    defaultNotices: [
        {
            type: "advisory",
            courseCode: "EE42602T",
            author: "Department of Electrical Engineering (Demo)",
            date: "Odd Sem 2026–27",
            text: "Mid-semester feedback window is open inside Course Feedback (FAST) for Batch E11."
        },
        {
            type: "advisory",
            courseCode: "EE42703T",
            author: "Faculty Advisory (Illustrative)",
            date: "Tutorial Prep",
            text: "Review PMU phasor measurement block diagrams and wide-area telemetry slides before Week-7 discussion."
        }
    ],
    defaultAtrActions: [
        {
            courseCode: "EE42498P",
            author: "HoD Office, EED (Sample Template)",
            date: "Closed-Loop Example",
            text: "Updated lab safety & hardware requisition schedule for Major Project Batch E11 batches."
        }
    ]
};

const byId = (id) => document.getElementById(id);
const form = byId("feedbackForm");
const receipt = byId("receiptDialog");
const resetDialog = byId("resetDialog");
const courseCards = new Map();

let currentUser = null;
let currentPanel = "dashboard";
let activeCourse = null;
let records = new Map();
let advisories = [];
let atrActions = [];
let storageAvailable = true;
let currentPreset = "sec65";

// Closedby fallback for browsers without native light-dismiss attribute
if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
        const rect = dialog.getBoundingClientRect();
        return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", (e) => { pressedOutside = isOutside(e, dialog); });
        dialog.addEventListener("pointerup", (e) => {
            if (pressedOutside && isOutside(e, dialog)) dialog.close();
        });
    }
}

receipt.addEventListener("close", () => { receipt.returnValue = ""; });

function readJsonList(key, fallback) {
    const raw = localStorage.getItem(key);
    if (raw === null) return [...fallback];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("Invalid stored list");
    return parsed;
}

function readRecord(course) {
    const saved = localStorage.getItem(CONFIG.storagePrefix + course.code);
    if (saved === null) return null;

    const record = JSON.parse(saved);
    const validDraft = record?.status === "draft" &&
        CONFIG.questions.every(([name]) => record.ratings?.[name] === null || CONFIG.ratings.includes(record.ratings?.[name]));
    const validSubmission = record?.status === "submitted" &&
        CONFIG.questions.every(([name]) => CONFIG.ratings.includes(record.ratings?.[name])) &&
        typeof record.reference === "string" &&
        typeof record.submittedAt === "string" &&
        Number.isFinite(Date.parse(record.submittedAt));

    if ((!validDraft && !validSubmission) || typeof record.comment !== "string" ||
        typeof record.flagged !== "boolean" ||
        (record.labRating !== null && !CONFIG.ratings.includes(record.labRating))) {
        throw new Error("Invalid saved feedback record");
    }

    return record;
}

function refreshRecords() {
    const status = byId("storageStatus");
    const msg = byId("storageMessage");
    try {
        records = new Map(CONFIG.courses.map((course) => [course.code, readRecord(course)]));
        advisories = readJsonList(CONFIG.advisoriesKey, CONFIG.defaultNotices);
        atrActions = readJsonList(CONFIG.atrKey, CONFIG.defaultAtrActions);
        storageAvailable = true;
    } catch {
        records = new Map();
        advisories = [...CONFIG.defaultNotices];
        atrActions = [...CONFIG.defaultAtrActions];
        storageAvailable = false;
    }

    status.hidden = storageAvailable;
    msg.textContent = storageAvailable
        ? ""
        : "Saved browser data could not be validated. Use Clear Saved Data to restore the demo.";

    renderAllPanels();
}

function clearDemoStorage() {
    try {
        for (const course of CONFIG.courses) {
            localStorage.removeItem(CONFIG.storagePrefix + course.code);
        }
        localStorage.removeItem(CONFIG.advisoriesKey);
        localStorage.removeItem(CONFIG.atrKey);
    } catch {
        // Storage unavailable
    }
    activeCourse = null;
    byId("feedbackSection").hidden = true;
    refreshRecords();
}

function resolvePersonaFromInput(rawId) {
    const clean = rawId.trim().toUpperCase();
    return Object.values(CONFIG.personas).find((p) => p.id.toUpperCase() === clean) || null;
}

function signInAs(personaKey, initialPanel = "dashboard") {
    const persona = CONFIG.personas[personaKey];
    if (!persona) return;
    currentUser = persona;
    currentPanel = initialPanel;
    try {
        sessionStorage.setItem(CONFIG.sessionKey, JSON.stringify({ key: personaKey, panel: initialPanel }));
    } catch {
        // Ignore session storage quota errors
    }

    byId("loginError").hidden = true;
    byId("loginView").hidden = true;
    byId("erpShell").hidden = false;

    byId("topbarRoleText").textContent = persona.roleLabel;
    byId("topbarAvatar").textContent = persona.avatar;
    byId("topbarUserName").textContent = persona.name;
    byId("topbarUserId").textContent = persona.id;
    byId("sidebarRoleBadge").textContent = persona.sidebarTag;

    buildSidebarMenu();
    refreshRecords();
    showPanel(currentPanel);
}

function logoutToGate() {
    currentUser = null;
    activeCourse = null;
    byId("feedbackSection").hidden = true;
    try {
        sessionStorage.removeItem(CONFIG.sessionKey);
    } catch {
        // Ignore
    }
    byId("erpShell").hidden = true;
    byId("loginView").hidden = false;
    byId("loginId").focus();
}

function getSidebarSpecForRole(role) {
    const submittedCount = CONFIG.courses.filter((c) => records.get(c.code)?.status === "submitted").length;
    const pendingCount = CONFIG.courses.length - submittedCount;
    const noticeCount = advisories.length + atrActions.length;

    if (role === "student") {
        return [
            { id: "dashboard", label: "Dashboard", clickable: true },
            { label: "My Profile", clickable: false },
            { label: "Fees", clickable: false },
            { label: "Rebranching", clickable: false },
            { label: "Class Timetable", clickable: false },
            { label: "Apply Leave", clickable: false },
            { label: "Visitor Book", clickable: false },
            { label: "Examinations", clickable: false },
            { label: "Training & Placements", clickable: false },
            { label: "Student Support", clickable: false },
            {
                id: "fast",
                label: "Course Feedback (FAST)",
                clickable: true,
                highlight: true,
                badge: pendingCount > 0 ? `${pendingCount} Pending` : "All Done",
                badgeType: pendingCount > 0 ? "live" : "done"
            },
            { label: "Value Added Course", clickable: false },
            { id: "notices", label: "Notice Board", clickable: true, badge: String(noticeCount), badgeType: "live" },
            { label: "TLP", clickable: false }
        ];
    }

    if (role === "faculty") {
        return [
            { id: "dashboard", label: "Dashboard", clickable: true },
            { label: "My Profile", clickable: false },
            { label: "Class Timetable", clickable: false },
            { label: "Attendance Register", clickable: false },
            { label: "Mid-Sem & CIE Marks", clickable: false },
            {
                id: "fast",
                label: "FAST · Course Insights",
                clickable: true,
                highlight: true,
                badge: "ACTIVE",
                badgeType: "live"
            },
            { id: "notices", label: "Notice Board & Advisories", clickable: true, badge: String(noticeCount), badgeType: "live" },
            { label: "Leave & Approvals", clickable: false }
        ];
    }

    return [
        { id: "dashboard", label: "Department Dashboard", clickable: true },
        { label: "Faculty Workload", clickable: false },
        { label: "Examinations Audit", clickable: false },
        {
            id: "fast",
            label: "FAST · ATR & NBA Desk",
            clickable: true,
            highlight: true,
            badge: "HOD",
            badgeType: "live"
        },
        { id: "notices", label: "Notice Board", clickable: true, badge: String(noticeCount), badgeType: "live" },
        { label: "Accreditation Files", clickable: false }
    ];
}

function buildSidebarMenu() {
    if (!currentUser) return;
    const nav = byId("sidebarMenu");
    nav.replaceChildren();

    const items = getSidebarSpecForRole(currentUser.role);
    for (const item of items) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "erp-nav-item";
        if (item.highlight) btn.classList.add("is-fast-highlight");
        if (!item.clickable) {
            btn.classList.add("is-locked");
            btn.disabled = true;
            btn.setAttribute("aria-disabled", "true");
        } else {
            btn.dataset.panel = item.id;
            if (currentPanel === item.id) btn.setAttribute("aria-current", "page");
            btn.addEventListener("click", () => {
                showPanel(item.id);
                byId("erpSidebar").classList.remove("is-open");
                byId("sidebarToggleBtn").setAttribute("aria-expanded", "false");
            });
        }

        const labelSpan = document.createElement("span");
        labelSpan.className = "nav-item-label";
        labelSpan.textContent = item.label;
        btn.append(labelSpan);

        if (item.badge) {
            const badge = document.createElement("span");
            badge.className = `nav-badge ${item.badgeType}`;
            badge.textContent = item.badge;
            btn.append(badge);
        } else if (!item.clickable) {
            const lockTag = document.createElement("span");
            lockTag.className = "nav-badge erp-static";
            lockTag.textContent = "ERP";
            btn.append(lockTag);
        }

        nav.append(btn);
    }
}

function showPanel(panelId) {
    if (!currentUser) return;
    currentPanel = panelId;
    try {
        sessionStorage.setItem(CONFIG.sessionKey, JSON.stringify({ key: currentUser.key, panel: panelId }));
    } catch {
        // Ignore
    }

    byId("panelDashboard").hidden = panelId !== "dashboard";
    byId("panelNotices").hidden = panelId !== "notices";
    byId("panelStudentFast").hidden = !(panelId === "fast" && currentUser.role === "student");
    byId("panelFacultyFast").hidden = !(panelId === "fast" && currentUser.role === "faculty");
    byId("panelHodFast").hidden = !(panelId === "fast" && currentUser.role === "hod");

    buildSidebarMenu();

    if (panelId === "dashboard") byId("dashHeading")?.focus();
    else if (panelId === "notices") byId("noticesHeading")?.focus();
    else if (currentUser.role === "student") byId("studentFastHeading")?.focus();
    else if (currentUser.role === "faculty") byId("facultyFastHeading")?.focus();
    else byId("hodFastHeading")?.focus();
}

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function renderDashboardPanel() {
    if (!currentUser) return;
    const container = byId("panelDashboard");
    container.replaceChildren();

    const submittedPairs = CONFIG.courses
        .map((c) => ({ course: c, record: records.get(c.code) }))
        .filter((x) => x.record?.status === "submitted");
    const pendingCount = CONFIG.courses.length - submittedPairs.length;

    // 1. Welcome + Notice Preview Top Row (mirrors SGSITS ERP screenshot!)
    const topRow = el("div", "dash-top-row");

    const welcomeCard = el("div", "erp-card welcome-card");
    const profileWrap = el("div", "welcome-profile");
    profileWrap.append(el("div", "erp-photo-avatar", currentUser.avatar));

    const wText = el("div", "welcome-text");
    const h1 = el("h1", "", `Welcome, ${currentUser.name.toUpperCase()}`);
    h1.id = "dashHeading";
    h1.tabIndex = -1;
    wText.append(h1);
    wText.append(el("p", "", `${currentUser.id} · ${currentUser.subtitle}`));
    profileWrap.append(wText);
    welcomeCard.append(profileWrap);

    const openFastBtn = el(
        "button",
        "button primary",
        currentUser.role === "student"
            ? (pendingCount > 0 ? `Open FAST (${pendingCount} Pending)` : "View Submitted Feedback")
            : `Open ${currentUser.fastLabel}`
    );
    openFastBtn.type = "button";
    openFastBtn.addEventListener("click", () => showPanel("fast"));
    welcomeCard.append(openFastBtn);

    // Mini Notice Board Card
    const noticeCard = el("div", "erp-card notice-board-card");
    const nbHead = el("div", "notice-board-head");
    nbHead.append(el("h2", "", "Notice Board"));
    const seeAllBtn = el("button", "mini-link-btn", "Open feed ->");
    seeAllBtn.type = "button";
    seeAllBtn.addEventListener("click", () => showPanel("notices"));
    nbHead.append(seeAllBtn);

    const miniList = el("ul", "mini-notice-list");
    const recentItems = [...atrActions.slice(-1), ...advisories.slice(-2)].reverse().slice(0, 3);
    for (const item of recentItems) {
        const li = document.createElement("li");
        const strong = el("strong", "", `${item.courseCode}: `);
        li.append(strong, document.createTextNode(item.text));
        miniList.append(li);
    }
    noticeCard.append(nbHead, miniList);

    topRow.append(welcomeCard, noticeCard);
    container.append(topRow);

    // 2. Blue / Crimson Split Strip (clean visual echo of MPOnline Session cards, adapted to FAST)
    const sessionCard = el("section", "erp-card session-banner-card");
    sessionCard.append(el("h2", "", "Academic Feedback & Departmental Status (Session 2026–27)"));
    sessionCard.append(el("p", "field-help", "Phase-I integrated portal view showing evaluation cycle progress and closed-loop status."));

    const splitGrid = el("div", "session-split-grid");

    const leftPill = el("div", "session-pill-card");
    const leftHead = el("div", "session-pill-head blue");
    leftHead.append(el("span", "", "Active Odd Semester · FAST Window"), el("span", "tabular", `${submittedPairs.length} / ${CONFIG.courses.length} Done`));
    const leftBody = el("div", "session-pill-body",
        currentUser.role === "student"
            ? (pendingCount > 0 ? `${pendingCount} VII-Sem subjects pending evaluation inside Course Feedback (FAST).` : "All sample VII-Sem evaluations completed and receipts generated.")
            : "Student responses flow anonymously into department aggregates with zero enrollment IDs stored alongside ratings."
    );
    leftPill.append(leftHead, leftBody);

    const rightPill = el("div", "session-pill-card");
    const rightHead = el("div", "session-pill-head crimson");
    rightHead.append(el("span", "", "Closed-Loop & Accreditation Status"), el("span", "tabular", `${atrActions.length} ATR Update(s)`));
    const rightBody = el("div", "session-pill-body",
        `Attendance-Weighted Model (Eqs. 3.2–3.4) configured for Phase-II analytical comparison alongside raw means.`
    );
    rightPill.append(rightHead, rightBody);

    splitGrid.append(leftPill, rightPill);
    sessionCard.append(splitGrid);
    container.append(sessionCard);

    // 3. Bottom 3-Column ERP Widget Row (mirrors Subject Progress | Upcoming Class | Pending Actions)
    const bottomGrid = el("div", "dash-bottom-grid");

    // Widget 1: Subject Progress Table
    const subjWidget = el("section", "erp-card dash-widget");
    subjWidget.append(el("h3", "", "Subject Progress (VII Sem EE)"));
    const table = el("table", "subject-table");
    const thead = document.createElement("thead");
    const trH = document.createElement("tr");
    for (const h of ["Subject", "Attendance", "FAST Status"]) trH.append(el("th", "", h));
    thead.append(trH);
    const tbody = document.createElement("tbody");

    for (const c of CONFIG.courses) {
        const rec = records.get(c.code);
        const tr = document.createElement("tr");
        tr.append(el("td", "", `${c.title} (${c.code})`));
        tr.append(el("td", "tabular", `${c.attendancePct}%`));
        const stText = rec?.status === "submitted" ? "Submitted" : rec ? "Draft" : "Pending";
        const tdSt = document.createElement("td");
        const pill = el("span", `status-pill ${rec?.status === "submitted" ? "completed" : "pending"}`, stText);
        tdSt.append(pill);
        tr.append(tdSt);
        tbody.append(tr);
    }
    for (const ex of CONFIG.extraPortalSubjects) {
        const tr = document.createElement("tr");
        tr.append(el("td", "", `${ex.title} (${ex.code})`));
        tr.append(el("td", "", "—"));
        tr.append(el("td", "", ex.progress));
        tbody.append(tr);
    }
    table.append(thead, tbody);
    subjWidget.append(table);

    // Widget 2: Upcoming Class (spelling fixed!)
    const classWidget = el("section", "erp-card dash-widget");
    classWidget.append(el("h3", "", "Upcoming Class"));
    const classList = el("ul", "erp-list-clean");
    for (const c of CONFIG.courses) {
        const li = document.createElement("li");
        li.append(el("strong", "", `${c.code}: `), document.createTextNode(c.schedule));
        classList.append(li);
    }
    classWidget.append(classList);

    // Widget 3: Role Tasks / Assignments
    const taskWidget = el("section", "erp-card dash-widget");
    taskWidget.append(el("h3", "", currentUser.role === "student" ? "Assignments & Feedback" : "Role Actions"));
    const taskList = el("ul", "erp-list-clean");
    if (currentUser.role === "student") {
        taskList.append(el("li", "", "1. Complete FAST evaluations for EE42602T, EE42703T, and EE42498P."));
        taskList.append(el("li", "", "2. Download or print submission receipts for department records."));
        taskList.append(el("li", "", "3. Check Notice Board for faculty preparation advisories."));
    } else if (currentUser.role === "faculty") {
        taskList.append(el("li", "", "1. Review anonymized course averages & Credibility Simulator in FAST."));
        taskList.append(el("li", "", "2. Publish pre-lecture preparation notes to Student Notice Board."));
    } else {
        taskList.append(el("li", "", "1. Inspect confidential flagged evaluations in ATR & NBA Desk."));
        taskList.append(el("li", "", "2. Record corrective Action Taken notices to close the loop."));
    }
    taskWidget.append(taskList);

    bottomGrid.append(subjWidget, classWidget, taskWidget);
    container.append(bottomGrid);
}

function initializeCourses() {
    const container = byId("courseCards");
    for (const course of CONFIG.courses) {
        const card = byId("courseCardTemplate").content.firstElementChild.cloneNode(true);
        card.querySelector(".course-code-tag").textContent = course.code;
        card.querySelector(".course-name").textContent = course.title;
        card.querySelector(".course-meta").textContent = course.meta;
        const action = card.querySelector(".course-action");
        action.addEventListener("click", () => openCourse(course));
        courseCards.set(course.code, {
            action,
            status: card.querySelector(".status-pill"),
            scorePreview: card.querySelector(".course-score-preview")
        });
        container.append(card);
    }
}

function updateLiveFormAverage() {
    const values = CONFIG.questions
        .map(([name]) => Number(form.elements.namedItem(name)?.value))
        .filter((val) => CONFIG.ratings.includes(val));
    const chip = byId("liveFormAverage");
    if (values.length === CONFIG.questions.length) {
        const avg = values.reduce((a, b) => a + b, 0) / values.length;
        chip.textContent = `Score preview: ${avg.toFixed(2)} / 5`;
    } else {
        chip.textContent = `Score preview: ${values.length}/4 rated`;
    }
}

function updateHintForQuestion(field, val) {
    const hint = field.querySelector(".rating-selected-hint");
    if (!hint) return;
    hint.textContent = val ? `${val} · ${CONFIG.ratingLabels[val]}` : "Select 1–5";
}

function initializeRatings() {
    const container = byId("ratingFields");
    for (const [name, label] of CONFIG.questions) {
        const field = document.createElement("fieldset");
        field.className = "question-item";
        field.setAttribute("aria-describedby", "ratingScale");

        const head = el("div", "question-head");
        const legend = el("legend", "", label);
        const hint = el("span", "rating-selected-hint", "Select 1–5");
        head.append(legend, hint);
        field.append(head);

        const options = el("div", "rating-options");
        for (const score of CONFIG.ratings) {
            const option = el("label", "rating-pill");

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = name;
            radio.value = String(score);
            radio.required = true;
            radio.addEventListener("change", () => {
                updateHintForQuestion(field, score);
                updateLiveFormAverage();
            });

            const star = el("span", "star-glyph", "★");
            star.setAttribute("aria-hidden", "true");
            const number = el("span", "tabular", String(score));

            option.append(radio, star, number);
            options.append(option);
        }
        field.append(options);
        container.append(field);
    }
}

function syncRatingHints() {
    const fieldsets = byId("ratingFields").querySelectorAll(".question-item");
    CONFIG.questions.forEach(([name], index) => {
        const val = Number(form.elements.namedItem(name)?.value);
        updateHintForQuestion(fieldsets[index], CONFIG.ratings.includes(val) ? val : null);
    });
    updateLiveFormAverage();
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
        byId("formCourseTag").textContent = course.code + " · " + course.meta;
        byId("formTitle").textContent = course.code + " · " + course.title;
        byId("labSection").hidden = !course.hasLab;

        if (record) {
            for (const [name] of CONFIG.questions) {
                form.elements.namedItem(name).value = String(record.ratings[name] ?? "");
            }
            form.elements.namedItem("labRating").value = record.labRating ?? "";
            form.elements.namedItem("comment").value = record.comment;
            form.elements.namedItem("flagged").checked = record.flagged;
        }
        syncRatingHints();
        byId("formStatus").textContent = record ? "Saved draft loaded from this browser." : "";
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
            ratings: Object.fromEntries(CONFIG.questions.map(([name]) => [name, Number(data.get(name)) || null])),
            labRating: course.hasLab ? Number(data.get("labRating")) || null : null,
            comment: String(data.get("comment")).trim().slice(0, 1000),
            flagged: data.has("flagged")
        };

        if (status === "submitted") {
            const now = new Date();
            record.submittedAt = now.toISOString();
            record.reference = "FAST-" + course.code + "-" + now.getTime().toString(36).toUpperCase();
        }

        localStorage.setItem(CONFIG.storagePrefix + course.code, JSON.stringify(record));
        records.set(course.code, record);
        renderAllPanels();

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
    const scores = CONFIG.questions.map(([name]) => record.ratings[name]);
    return scores.reduce((total, score) => total + score, 0) / scores.length;
}

function computeAlpha(attendancePct) {
    const { aFull, aMid } = CONFIG.credibilityModel;
    if (attendancePct >= aFull) return 1.0;
    if (attendancePct >= aMid) return attendancePct / aFull;
    return (2 / 3) * ((attendancePct / aMid) ** 2);
}

function computeCredibilityWeight(attendancePct, courseworkRatio) {
    const { wMin, wBase, wCoursework } = CONFIG.credibilityModel;
    return Math.max(wMin, computeAlpha(attendancePct) * (wBase + wCoursework * courseworkRatio));
}

function updateCredibilitySimulator() {
    const preset = CONFIG.presets[currentPreset];
    const highAtt = Number(byId("simHighAtt").value);
    const lowAtt = Number(byId("simLowAtt").value);
    const coursework = Number(byId("simCoursework").value);

    byId("simHighAttVal").textContent = `${highAtt}%`;
    byId("simLowAttVal").textContent = `${lowAtt}%`;
    byId("simCourseworkVal").textContent = coursework.toFixed(2);

    const submitted = CONFIG.courses
        .map((c) => records.get(c.code))
        .filter((r) => r?.status === "submitted");

    let highN = preset.highN;
    let highScore = preset.highScore;
    if (currentPreset === "local") {
        highN = submitted.length || 1;
        highScore = submitted.length
            ? submitted.reduce((acc, r) => acc + scoreFor(r), 0) / submitted.length
            : 4.6;
    }

    const alphaA = computeAlpha(highAtt);
    const wA = computeCredibilityWeight(highAtt, coursework);
    const alphaB = computeAlpha(lowAtt);
    const wB = computeCredibilityWeight(lowAtt, coursework);

    const rawMean = (highN * highScore + preset.lowN * preset.lowScore) / (highN + preset.lowN);
    const weightedMean = (highN * wA * highScore + preset.lowN * wB * preset.lowScore) / (highN * wA + preset.lowN * wB);
    const delta = weightedMean - rawMean;
    const deltaText = `${delta >= 0 ? "+" : ""}${delta.toFixed(2)}`;

    byId("simRawMean").textContent = `${rawMean.toFixed(2)} / 5`;
    byId("simWeightedMean").textContent = `${weightedMean.toFixed(2)} / 5`;
    byId("simWeightReadout").textContent = `α = ${alphaB.toFixed(3)} · w = ${wB.toFixed(3)}`;
    byId("simDeltaNote").textContent = `${preset.label} (α_A = ${alphaA.toFixed(3)}, w_A = ${wA.toFixed(3)}). Net shift: ${deltaText}.`;

    byId("facRawKpi").textContent = `${rawMean.toFixed(2)} / 5`;
    byId("facWeightedKpi").textContent = `${weightedMean.toFixed(2)} / 5`;
    byId("facDeltaKpi").textContent = deltaText;
}

function renderStudentAndFacultyLists(submittedPairs) {
    const stuScores = byId("studentCourseScores");
    const facList = byId("facultyCourseBreakdown");
    stuScores.replaceChildren();
    facList.replaceChildren();

    for (const course of CONFIG.courses) {
        const record = records.get(course.code);
        const isSubmitted = record?.status === "submitted";

        const { action, status, scorePreview } = courseCards.get(course.code);
        const label = isSubmitted ? "View Receipt" : record ? "Resume Draft" : "Start Evaluation";
        action.textContent = label;
        action.setAttribute("aria-label", label + " for " + course.code);
        action.disabled = !storageAvailable;
        action.classList.toggle("secondary", isSubmitted);
        action.classList.toggle("primary", !isSubmitted);

        status.classList.toggle("completed", isSubmitted);
        status.classList.toggle("pending", !isSubmitted);
        status.textContent = isSubmitted ? "Submitted" : record ? "Draft saved" : "Pending";

        scorePreview.textContent = isSubmitted
            ? `Teaching score: ${scoreFor(record).toFixed(2)} / 5 · ${record.reference}`
            : record
                ? "Draft saved in this browser"
                : "Not evaluated yet";

        // Student submitted list
        const sRow = document.createElement("li");
        sRow.append(el("span", "", `${course.code} · ${course.title}`));
        const sScore = isSubmitted ? scoreFor(record) : 0;
        sRow.append(el("strong", "tabular", isSubmitted ? `${sScore.toFixed(2)} / 5` : "Awaiting feedback"));
        const sTrack = el("div", "score-bar-track");
        const sFill = el("div", "score-bar-fill");
        sFill.style.width = isSubmitted ? `${(sScore / 5) * 100}%` : "0%";
        sTrack.append(sFill);
        sRow.append(sTrack);
        stuScores.append(sRow);

        // Faculty anonymized course insight row (illustrative demo baseline blended cleanly if student submitted)
        const fRow = document.createElement("li");
        const facScore = isSubmitted ? ((course.sampleMean * 10 + sScore) / 11) : course.sampleMean;
        const sourceTag = isSubmitted ? "10 demo + your submission (ID stripped)" : "Illustrative demo cohort";
        fRow.append(el("span", "", `${course.code} · ${course.title} (${sourceTag})`));
        fRow.append(el("strong", "tabular", `${facScore.toFixed(2)} / 5`));
        const fTrack = el("div", "score-bar-track");
        const fFill = el("div", "score-bar-fill");
        fFill.style.width = `${(facScore / 5) * 100}%`;
        fTrack.append(fFill);
        fRow.append(fTrack);
        facList.append(fRow);
    }

    const totalSub = submittedPairs.length;
    const pendingCount = CONFIG.courses.length - totalSub;
    const flaggedCount = submittedPairs.filter(({ record }) => record.flagged).length;

    byId("completion").textContent = `${totalSub} of ${CONFIG.courses.length} submitted`;
    byId("pendingStat").textContent = `${pendingCount} Pending`;
    byId("flagStat").textContent = `${flaggedCount} Marked`;

    byId("totalSubmitted").textContent = String(totalSub);
    byId("flaggedCount").textContent = String(flaggedCount);
    byId("overallScore").textContent = totalSub
        ? (submittedPairs.reduce((total, { record }) => total + scoreFor(record), 0) / totalSub).toFixed(2) + " / 5"
        : "—";
}

function renderHodAtrPanel(submittedPairs) {
    const tbody = byId("hodAtrTableBody");
    tbody.replaceChildren();

    const flaggedEntries = submittedPairs.filter(({ record }) => record.flagged);
    byId("hodFlaggedCount").textContent = String(flaggedEntries.length);
    byId("hodResolvedCount").textContent = String(atrActions.length);

    for (const { course, record } of flaggedEntries) {
        const tr = document.createElement("tr");
        tr.append(el("td", "", course.code));
        tr.append(el("td", "", record.comment
            ? `Anonymous student flag: "${record.comment.slice(0, 90)}${record.comment.length > 90 ? "…" : ""}"`
            : "Anonymous student flag (no comment text entered)"
        ));
        tr.append(el("td", "", "Pending HoD review & assignment"));
        const tdSt = document.createElement("td");
        tdSt.append(el("span", "status-pill pending", "Flagged in demo"));
        tr.append(tdSt);
        tbody.append(tr);
    }

    for (const act of atrActions) {
        const tr = document.createElement("tr");
        tr.append(el("td", "", act.courseCode));
        tr.append(el("td", "", `${act.author} · ${act.date}`));
        tr.append(el("td", "", act.text));
        const tdSt = document.createElement("td");
        tdSt.append(el("span", "status-pill completed", "Published to Notice Board"));
        tr.append(tdSt);
        tbody.append(tr);
    }
}

function renderNoticesPanel() {
    if (!currentUser) return;
    byId("advisoryComposerCard").hidden = currentUser.role === "student";

    const list = byId("noticeFeedList");
    list.replaceChildren();

    const combined = [
        ...atrActions.map((a) => ({ ...a, kind: "atr", badge: "ATR Action" })).reverse(),
        ...advisories.map((n) => ({ ...n, kind: "advisory", badge: "Faculty Advisory" })).reverse()
    ];

    for (const item of combined) {
        const card = el("article", `notice-feed-card ${item.kind === "atr" ? "atr" : ""}`);
        const top = el("div", "notice-feed-top");
        top.append(
            el("h3", "", `${item.courseCode} · ${item.badge}`),
            el("span", "notice-feed-meta", `${item.author} · ${item.date}`)
        );
        card.append(top, el("p", "", item.text));
        list.append(card);
    }
}

function renderAllPanels() {
    const submittedPairs = [];
    for (const course of CONFIG.courses) {
        const rec = records.get(course.code);
        if (rec?.status === "submitted") submittedPairs.push({ course, record: rec });
    }
    renderStudentAndFacultyLists(submittedPairs);
    renderHodAtrPanel(submittedPairs);
    updateCredibilitySimulator();
    renderDashboardPanel();
    renderNoticesPanel();
    buildSidebarMenu();
}

function updateSentiment() {
    const comment = byId("comment").value.trim();
    const rawTokens = comment.match(/[\p{L}]+(?:['’][\p{L}]+)?/gu) ?? [];
    const words = rawTokens.map((token) => token.toLowerCase());
    const topics = new Set();
    let positive = 0;
    let constructive = 0;

    for (let index = 0; index < rawTokens.length; index++) {
        const raw = rawTokens[index];
        const word = words[index];

        // Skip exact uppercase tool name "FAST"
        if (raw === "FAST") continue;

        const negated = words.slice(Math.max(0, index - 2), index)
            .some((prev) => CONFIG.negations.has(prev) || /n['’]t$/.test(prev));

        if (CONFIG.positiveWords.has(word)) {
            topics.add(negated ? `not ${word}` : word);
            if (negated) constructive++;
            else positive++;
        } else if (CONFIG.improvementWords.has(word)) {
            topics.add(negated ? `not ${word}` : word);
            if (negated) positive++;
            else constructive++;
        }
    }

    const indicator = byId("sentiment");
    if (topics.size === 0) {
        indicator.className = "sentiment-badge neutral";
        indicator.textContent = comment ? "Keyword preview · No matching terms" : "Keyword preview will appear here.";
        return;
    }

    const summary = positive && constructive ? "Mixed" : positive ? "Positive" : "Constructive";
    indicator.className = `sentiment-badge ${summary.toLowerCase()}`;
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

function applyPreset(name) {
    currentPreset = name;
    const preset = CONFIG.presets[name];
    byId("simHighAtt").value = String(preset.highAtt);
    byId("simLowAtt").value = String(preset.lowAtt);
    byId("simCoursework").value = String(preset.coursework);

    const map = { sec65: "presetSec65", sec34: "presetSec34", local: "presetLocal" };
    Object.entries(map).forEach(([key, id]) => {
        byId(id).classList.toggle("is-active", key === name);
    });
    updateCredibilitySimulator();
}

// ===== EVENT WIRING =====
initializeRatings();
initializeCourses();
applyPreset("sec65");

byId("togglePasswordBtn").addEventListener("click", (e) => {
    const pwd = byId("loginPassword");
    const show = pwd.type === "password";
    pwd.type = show ? "text" : "password";
    e.currentTarget.setAttribute("aria-pressed", String(show));
    e.currentTarget.textContent = show ? "Hide" : "Show";
});

for (const btn of document.querySelectorAll("[data-role-login]")) {
    btn.addEventListener("click", () => {
        const key = btn.dataset.roleLogin;
        const p = CONFIG.personas[key];
        byId("loginId").value = p.id;
        byId("loginPassword").value = "sgsits-demo";
        signInAs(key, "dashboard");
    });
}

byId("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const idVal = byId("loginId").value;
    const pwdVal = byId("loginPassword").value.trim();
    const errEl = byId("loginError");
    const matched = resolvePersonaFromInput(idVal);

    if (!matched || !pwdVal) {
        errEl.textContent = "Enter a valid demo ID (0801EE231024, EED-FAC-01, EED-FAC-02, or EED-HOD-01) and password, or click a demo card.";
        errEl.hidden = false;
        return;
    }
    errEl.hidden = true;
    signInAs(matched.key, "dashboard");
});

byId("sidebarToggleBtn").addEventListener("click", (e) => {
    const sidebar = byId("erpSidebar");
    const isOpen = sidebar.classList.toggle("is-open");
    e.currentTarget.setAttribute("aria-expanded", String(isOpen));
});

byId("logoutBtn").addEventListener("click", logoutToGate);
byId("switchRoleBtn").addEventListener("click", logoutToGate);

byId("resetDemoBtn").addEventListener("click", () => {
    if (!resetDialog.open) resetDialog.showModal();
});

byId("resetForm").addEventListener("submit", (event) => {
    if (event.submitter?.value === "confirm") {
        clearDemoStorage();
    }
});
resetDialog.addEventListener("close", () => { resetDialog.returnValue = ""; });

byId("repairStorageBtn").addEventListener("click", clearDemoStorage);

byId("closeFormBtn").addEventListener("click", () => {
    const code = activeCourse?.code;
    activeCourse = null;
    byId("feedbackSection").hidden = true;
    if (code && courseCards.get(code)) courseCards.get(code).action.focus();
});

byId("comment").addEventListener("input", updateSentiment);
byId("saveDraft").addEventListener("click", () => saveFeedback("draft"));
form.addEventListener("submit", (event) => {
    event.preventDefault();
    saveFeedback("submitted");
});

byId("facultyAdvisoryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const data = new FormData(e.currentTarget);
    const courseCode = String(data.get("courseCode"));
    const text = String(data.get("message")).trim().slice(0, 240);
    if (!text) return;

    const entry = {
        type: "advisory",
        courseCode,
        author: currentUser.name,
        date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
        text
    };
    const next = [...advisories, entry];
    localStorage.setItem(CONFIG.advisoriesKey, JSON.stringify(next));
    e.currentTarget.reset();
    byId("facultyAdvisoryStatus").textContent = "Advisory published to Student Notice Board.";
    refreshRecords();
});

byId("hodActionForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const data = new FormData(e.currentTarget);
    const courseCode = String(data.get("courseCode"));
    const text = String(data.get("actionText")).trim().slice(0, 220);
    if (!text) return;

    const entry = {
        courseCode,
        author: currentUser.name,
        date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
        text
    };
    const next = [...atrActions, entry];
    localStorage.setItem(CONFIG.atrKey, JSON.stringify(next));
    e.currentTarget.reset();
    byId("hodActionStatus").textContent = "Action Taken notice published cleanly.";
    refreshRecords();
});

for (const printId of ["printStudentSummaryBtn", "printFacultyBtn", "printHodBtn", "printReceipt"]) {
    byId(printId).addEventListener("click", () => window.print());
}

byId("presetSec65").addEventListener("click", () => applyPreset("sec65"));
byId("presetSec34").addEventListener("click", () => applyPreset("sec34"));
byId("presetLocal").addEventListener("click", () => applyPreset("local"));
for (const id of ["simHighAtt", "simLowAtt", "simCoursework"]) {
    byId(id).addEventListener("input", updateCredibilitySimulator);
}

window.addEventListener("storage", (event) => {
    if (event.key === null || event.key.startsWith(CONFIG.storagePrefix)) {
        refreshRecords();
        if (records.get(activeCourse?.code)?.status === "submitted") hideFormIfSubmitted(activeCourse.code);
    }
});

// Restore ERP session cleanly across reload
try {
    const savedSess = sessionStorage.getItem(CONFIG.sessionKey);
    if (savedSess) {
        const parsed = JSON.parse(savedSess);
        if (CONFIG.personas[parsed?.key]) {
            signInAs(parsed.key, parsed.panel || "dashboard");
        }
    }
} catch {
    // Fallback cleanly to login screen
}
