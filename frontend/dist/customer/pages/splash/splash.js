"use strict";
const fill = document.getElementById("progress-fill");
const DURATION = 2500; // ms
const INTERVAL = 50;
let progress = 0;
const timer = setInterval(() => {
    progress += (INTERVAL / DURATION) * 100;
    if (progress >= 100) {
        progress = 100;
        fill.style.width = "100%";
        clearInterval(timer);
        setTimeout(() => {
            window.location.href = "../home/index.html";
        }, 300);
    }
    else {
        fill.style.width = `${progress}%`;
    }
}, INTERVAL);
//# sourceMappingURL=splash.js.map