let logs = [];
let data = [3,5,2,6,4];

/* SPLASH AUTO */
window.onload = function () {
    setTimeout(() => {
        document.getElementById("splash").style.display = "none";
        document.getElementById("loginScreen").style.display = "block";
    }, 3000);
};

/* LOGIN */
function login() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if (p === "1234" && u.trim() !== "") {

        document.getElementById("loginScreen").style.display = "none";
        document.getElementById("dashboard").style.display = "block";

        document.getElementById("userInfo").innerText =
            "Logged in as: " + u;

        addLog("SYSTEM BOOT → Farid SOC v4.1.0 online");
        addLog("ACCESS GRANTED → " + u);

    } else {
        document.getElementById("loginMsg").innerText = "ACCESS DENIED";
    }
}

/* PASSWORD AI */
function analyzePassword() {
    let p = document.getElementById("passwordInput").value;
    let score = 0;

    if (p.length > 8) score += 25;
    if (/[A-Z]/.test(p)) score += 25;
    if (/[0-9]/.test(p)) score += 25;
    if (/[^A-Za-z0-9]/.test(p)) score += 25;

    let status = score < 50 ? "WEAK" : score < 75 ? "MEDIUM" : "STRONG";

    document.getElementById("passwordResult").innerText =
        status + " (" + score + "%)";

    addLog("Password AI scan → " + score + "%");
}

/* THREAT ENGINE */
function runThreat() {
    let threats = [
        "No threat detected",
        "Suspicious login pattern",
        "Firewall blocked intrusion",
        "Brute-force attempt detected"
    ];

    let r = threats[Math.floor(Math.random() * threats.length)];
    document.getElementById("threatResult").innerText = r;

    addLog("Threat Engine → " + r);
    updateGraph();
}

/* RISK ENGINE */
function risk() {
    let v = Math.random();
    let level = v < 0.3 ? "LOW" : v < 0.7 ? "MEDIUM" : "HIGH";

    document.getElementById("riskResult").innerText = level;

    addLog("Risk Analysis → " + level);
    updateGraph();
}

/* LOG SYSTEM */
function addLog(msg) {
    let time = new Date().toLocaleTimeString();
    logs.push("[" + time + "] " + msg);

    document.getElementById("logBox").innerHTML =
        logs.slice(-12).join("<br>");
}

/* GRAPH */
function drawGraph() {
    let c = document.getElementById("graph");
    let ctx = c.getContext("2d");

    ctx.clearRect(0,0,c.width,c.height);
    ctx.strokeStyle = "#00ff9f";
    ctx.beginPath();

    data.forEach((v,i) => {
        let x = i * 50 + 20;
        let y = 150 - v * 15;

        if (i === 0) ctx.moveTo(x,y);
        else ctx.lineTo(x,y);
    });

    ctx.stroke();
}

function updateGraph() {
    data.shift();
    data.push(Math.floor(Math.random()*8)+1);
    drawGraph();
}

window.onload = drawGraph;