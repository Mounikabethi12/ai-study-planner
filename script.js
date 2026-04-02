// ================= DATA STORE =================
let data = {
    level: "",
    time: "",
    style: []
};

// ================= NAVIGATION =================
function showLogin() {
    hideAll();
    document.getElementById("login").classList.remove("hidden");
}

function showRegister() {
    hideAll();
    document.getElementById("register").classList.remove("hidden");
}

function showHow() {
    hideAll();
    document.getElementById("how").classList.remove("hidden");
}

function start() {
    hideAll();
    document.getElementById("step1").classList.remove("hidden");
    document.getElementById("progress").classList.remove("hidden");
}

function goHome() {
    hideAll();
    document.getElementById("home").classList.remove("hidden");
    document.getElementById("progress").classList.add("hidden");
}

// ================= STEP CONTROL =================
function next(step) {
    hideAll();
    document.getElementById("step" + step).classList.remove("hidden");
    document.getElementById("progress").classList.remove("hidden");

    // progress bar
    document.getElementById("bar").style.width = (step * 25) + "%";
}

function prev(step) {
    next(step);
}

// ================= HIDE ALL =================
function hideAll() {
    let pages = ["home", "login", "register", "how", "step1", "step2", "step3", "step4"];
    pages.forEach(id => {
        let el = document.getElementById(id);
        if (el) el.classList.add("hidden");
    });
}

// ================= SELECTION =================
function selectOne(btn, type) {
    let parent = btn.parentElement;

    Array.from(parent.children).forEach(b => {
        b.classList.remove("selected");
    });

    btn.classList.add("selected");
    data[type] = btn.innerText;
}

function selectMulti(btn, type) {
    btn.classList.toggle("selected");

    if (data[type].includes(btn.innerText)) {
        data[type] = data[type].filter(item => item !== btn.innerText);
    } else {
        data[type].push(btn.innerText);
    }
}

// ================= GENERATE PLAN =================
function generatePlan() {

    let subjects = document.getElementById("subjects").value.split(",");
    let weak = document.getElementById("weak").value.split(",");
    let strong = document.getElementById("strong").value.split(",");
    let days = parseInt(document.getElementById("days").value);
    let hours = parseInt(document.getElementById("hours").value);

    let timeSlot = data.time;

    // ⏰ START TIME
    let startHour = timeSlot === "Morning" ? 6 :
                    timeSlot === "Evening" ? 18 : 21;

    function formatTime(h) {
        let suffix = h >= 12 ? "PM" : "AM";
        let hour = h > 12 ? h - 12 : h;
        if (hour === 0) hour = 12;
        return hour + " " + suffix;
    }

    let res = "<h2>🚀 AI Smart Study Planner</h2>";

    // SUMMARY
    res += `<p><b>Subjects:</b> ${subjects.join(", ")}</p>`;
    res += `<p><b>Weak Subjects:</b> ${weak.join(", ")}</p>`;
    res += `<p><b>Strong Subjects:</b> ${strong.join(", ")}</p>`;
    res += `<p><b>Level:</b> ${data.level}</p>`;
    res += `<p><b>Preferred Time:</b> ${timeSlot}</p>`;
    res += `<p><b>Study Hours:</b> ${hours}</p>`;
    res += `<hr><h3>📅 Smart Daily Plan</h3>`;

    // 🧠 PRIORITY LOGIC
    let planSubjects = [];

    subjects.forEach(sub => {
        sub = sub.trim();

        if (weak.map(x => x.trim()).includes(sub)) {
            planSubjects.push(sub, sub); // repeat weak
        } else {
            planSubjects.push(sub);
        }
    });

    // ⏱️ PLAN GENERATION
    for (let i = 1; i <= days; i++) {

        let subject = planSubjects[i % planSubjects.length];

        let currentHour = startHour;
        let endHour = startHour + hours;

        let dayPlan = `<p><b>Day ${i}: ${subject}</b><br>`;

        while (currentHour < endHour) {

            let studyEnd = currentHour + 1;

            dayPlan += `📘 Study: ${formatTime(currentHour)} - ${formatTime(studyEnd)}<br>`;
            dayPlan += `☕ Break: ${formatTime(studyEnd)} - ${formatTime(studyEnd + 0.25)}<br><br>`;

            currentHour = studyEnd + 0.25;
        }

        dayPlan += "</p>";
        res += dayPlan;
    }

    // 📊 PROGRESS
    res += `<hr><h3>📊 Progress Tracker</h3>`;
    res += `<p>Total Days Planned: ${days}</p>`;
    res += `<p>Status: 0% Completed (Start your journey 🚀)</p>`;

    // 💬 MOTIVATION
    res += `<hr><h3>💡 Motivation</h3>`;
    res += `
    <p>"Success is built on daily consistency, not occasional effort."</p>
    <p>"Discipline is choosing between what you want now and what you want most."</p>
    <p>"Focus on progress, not perfection."</p>
    <p>"Your future is created by what you do today."</p>
    <p>"Small daily improvements lead to massive long-term success."</p>
    `;

    document.getElementById("result").innerHTML = res;
}

// ================= RESET ON REFRESH =================
window.onload = function () {

    // Clear results
    let result = document.getElementById("result");
    if (result) result.innerHTML = "";

    // Clear inputs
    document.querySelectorAll("input").forEach(input => input.value = "");

    // Remove selections
    document.querySelectorAll(".selected").forEach(btn => {
        btn.classList.remove("selected");
    });

    // Reset data
    data = { level: "", time: "", style: [] };

    // Go to home
    goHome();
};