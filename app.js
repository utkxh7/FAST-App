/**
 * FAST — Feedback Assessment & Solution Tool
 * Client-Side Interactive Prototype Logic
 * SGSITS Indore · Department of Electrical Engineering
 */

// Current student state
const state = {
    student: {
        name: "Utkarsh Gupta",
        enrollment: "0801EE231109",
        batch: "Batch E11",
        semester: "7th Sem B.Tech EE",
        department: "Department of Electrical Engineering"
    },
    currentCourse: "EE-401",
    ratings: {
        clarity: 5,
        pace: 4,
        numericals: 4,
        doubts: 5,
        lab_equip: "good",
        lab_conduct: "excellent"
    },
    isAnonymous: true,
    viewMode: "student" // "student" or "faculty"
};

// Rating labels
const ratingHints = {
    1: "1 — Needs Major Improvement",
    2: "2 — Below Expectations",
    3: "3 — Satisfactory / Average",
    4: "4 — Very Good / Effective",
    5: "5 — Exemplary / Outstanding"
};

document.addEventListener("DOMContentLoaded", () => {
    initStarRatings();
    initSentimentAnalyzer();
    initTabs();
    initAnonymousToggle();
});

// ===== STAR RATINGS =====
function initStarRatings() {
    const starGroups = document.querySelectorAll(".star-rating-group");
    starGroups.forEach(group => {
        const field = group.getAttribute("data-field");
        const hintEl = group.querySelector(".rating-text-hint");
        const stars = group.querySelectorAll(".star-btn");

        stars.forEach(star => {
            star.addEventListener("click", () => {
                const val = parseInt(star.getAttribute("data-val"), 10);
                state.ratings[field] = val;
                updateStarDisplay(group, val, hintEl);
            });

            star.addEventListener("mouseenter", () => {
                const val = parseInt(star.getAttribute("data-val"), 10);
                highlightStars(stars, val);
            });
        });

        group.addEventListener("mouseleave", () => {
            const currentVal = state.ratings[field] || 0;
            updateStarDisplay(group, currentVal, hintEl);
        });

        // Initialize default
        const defaultVal = state.ratings[field] || 4;
        updateStarDisplay(group, defaultVal, hintEl);
    });
}

function highlightStars(stars, val) {
    stars.forEach(s => {
        const starVal = parseInt(s.getAttribute("data-val"), 10);
        if (starVal <= val) {
            s.style.color = "#f59e0b";
        } else {
            s.style.color = "#cbd5e1";
        }
    });
}

function updateStarDisplay(group, val, hintEl) {
    const stars = group.querySelectorAll(".star-btn");
    stars.forEach(s => {
        const starVal = parseInt(s.getAttribute("data-val"), 10);
        if (starVal <= val) {
            s.classList.add("active");
            s.style.color = "#f59e0b";
        } else {
            s.classList.remove("active");
            s.style.color = "#cbd5e1";
        }
    });
    if (hintEl) {
        hintEl.textContent = ratingHints[val] || `${val} Stars`;
    }
}

// ===== REAL-TIME SENTIMENT ANALYZER (AI Engine Simulation) =====
function initSentimentAnalyzer() {
    const textarea = document.getElementById("qualitativeText");
    const indicator = document.getElementById("sentimentIndicator");
    const keywordsBox = document.getElementById("detectedKeywords");

    if (!textarea || !indicator) return;

    const positiveWords = ["insightful", "clear", "excellent", "great", "good", "helpful", "well", "appreciate", "best", "effective", "structured", "engaging", "interactive", "thorough", "supportive"];
    const constructiveWords = ["improve", "slow", "fast", "pace", "difficult", "hard", "problem", "issue", "lack", "more", "delay", "tutorials", "practice", "confusing", "equipment", "sound"];

    textarea.addEventListener("input", () => {
        const text = textarea.value.toLowerCase();
        if (text.trim().length === 0) {
            indicator.className = "sentiment-indicator-pill neutral";
            indicator.innerHTML = `<span>⚖️</span> Neutral (Awaiting Input)`;
            keywordsBox.innerHTML = `<span class="label">Detected Topics:</span> <span class="keyword-badge">Pedagogy</span> <span class="keyword-badge">Course Work</span>`;
            return;
        }

        let posCount = 0;
        let conCount = 0;
        const foundKeywords = new Set();

        const words = text.split(/\W+/);
        words.forEach(w => {
            if (positiveWords.includes(w)) {
                posCount++;
                foundKeywords.add(w);
            }
            if (constructiveWords.includes(w)) {
                conCount++;
                foundKeywords.add(w);
            }
        });

        if (posCount >= conCount && posCount > 0) {
            const pct = Math.min(96, 70 + posCount * 6);
            indicator.className = "sentiment-indicator-pill positive";
            indicator.innerHTML = `<span>😊</span> Positive (${pct}%) — Favorable Sentiment`;
        } else if (conCount > posCount) {
            const pct = Math.min(92, 65 + conCount * 6);
            indicator.className = "sentiment-indicator-pill constructive";
            indicator.innerHTML = `<span>💡</span> Constructive (${pct}%) — Actionable Feedback`;
        } else {
            indicator.className = "sentiment-indicator-pill neutral";
            indicator.innerHTML = `<span>⚖️</span> Balanced (50%) — Neutral Tone`;
        }

        // Render detected topic tags
        if (foundKeywords.size > 0) {
            let tagsHtml = `<span class="label">AI Identified Focus:</span>`;
            foundKeywords.forEach(k => {
                tagsHtml += `<span class="keyword-badge">#${k}</span>`;
            });
            keywordsBox.innerHTML = tagsHtml;
        }
    });
}

// ===== ANONYMOUS TOGGLE =====
function initAnonymousToggle() {
    const toggle = document.getElementById("anonymityToggle");
    const label = document.getElementById("anonymityLabel");
    if (!toggle || !label) return;

    toggle.addEventListener("change", (e) => {
        state.isAnonymous = e.target.checked;
        if (state.isAnonymous) {
            label.innerHTML = `<strong>🔒 100% Anonymized Submission</strong><span style="color:#bfdbfe">Identity stripped via SHA-256 salt · Faculty sees aggregate ratings</span>`;
        } else {
            label.innerHTML = `<strong>👤 Attributed Submission</strong><span style="color:#bfdbfe">Submitting as Utkarsh Gupta (0801EE231109)</span>`;
        }
    });
}

// ===== TABS & VIEW SWITCHER =====
function initTabs() {
    const viewTabs = document.querySelectorAll(".view-tab-btn");
    viewTabs.forEach(btn => {
        btn.addEventListener("click", () => {
            viewTabs.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const target = btn.getAttribute("data-view");
            switchView(target);
        });
    });
}

function switchView(target) {
    const studentContainer = document.getElementById("studentViewContainer");
    const analyticsContainer = document.getElementById("analyticsViewContainer");
    const subnav = document.querySelector(".portal-subnav");

    if (target === "faculty" || target === "hod") {
        studentContainer.style.display = "none";
        analyticsContainer.classList.add("active");
        if (subnav) subnav.style.display = "none";
        
        // Update user pill for faculty preview
        document.querySelector(".user-name").textContent = target === "hod" ? "Dr. Arun Parakh (HoD)" : "Faculty Review Portal";
        document.querySelector(".user-role").textContent = target === "hod" ? "Head of Dept · EE" : "Professor · EE";
    } else {
        studentContainer.style.display = "block";
        analyticsContainer.classList.remove("active");
        if (subnav) subnav.style.display = "flex";
        
        document.querySelector(".user-name").textContent = "Utkarsh Gupta";
        document.querySelector(".user-role").textContent = "0801EE231109 · 4th Year EE";
    }
}

// ===== SUBMISSION & RECEIPT MODAL =====
function submitFeedback() {
    const btn = document.getElementById("submitFormBtn");
    btn.innerHTML = `<span>⏳</span> Submitting via Secure Queue...`;
    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = `<span>✅</span> Submitted`;
        openReceiptModal();
        btn.disabled = false;
        btn.innerHTML = `<span>🚀</span> Submit Feedback Evaluation`;

        // Update card status for EE-401
        const card401 = document.getElementById("card-EE401");
        if (card401) {
            const pill = card401.querySelector(".status-pill");
            pill.className = "status-pill completed";
            pill.innerHTML = `<span>✓</span> Submitted`;
            
            const actionBtn = card401.querySelector(".card-action-btn");
            actionBtn.className = "card-action-btn secondary";
            actionBtn.innerHTML = `<span>📄</span> View Receipt`;
            actionBtn.onclick = openReceiptModal;
        }

        // Increment notice stat
        const doneStat = document.getElementById("statCompletedCount");
        if (doneStat) doneStat.textContent = "4 / 4";
        const pendStat = document.getElementById("statPendingCount");
        if (pendStat) pendStat.textContent = "0 Pending";
    }, 800);
}

function openReceiptModal() {
    const modal = document.getElementById("receiptModal");
    if (!modal) return;
    
    // Generate simulated dynamic receipt
    const randomHash = Math.random().toString(36).substring(2, 8).toUpperCase();
    const token = `FAST-2026-EE401-${randomHash}`;
    document.getElementById("modalReceiptToken").textContent = token;
    document.getElementById("modalTimestamp").textContent = new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

    modal.classList.add("active");
}

function closeReceiptModal() {
    const modal = document.getElementById("receiptModal");
    if (modal) modal.classList.remove("active");
}

function scrollToForm() {
    const el = document.getElementById("feedbackFormSection");
    if (el) el.scrollIntoView({ behavior: "smooth" });
}
