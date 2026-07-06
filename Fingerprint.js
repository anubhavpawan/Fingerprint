const scanner = document.getElementById("scanner");
const status = document.getElementById("status");
const line = document.querySelector(".scan-line");
const fingerprint = document.querySelector(".fingerprint");

let scanning = false;

scanner.addEventListener("click", () => {

    if(scanning) return;

    scanning = true;

    status.innerHTML = "Scanning...";

    line.classList.remove("scan");

    void line.offsetWidth;

    line.classList.add("scan");

    const ripple = document.createElement("div");
    ripple.className = "ripple";
    scanner.appendChild(ripple);

    setTimeout(() => {

        ripple.remove();

        fingerprint.classList.add("success");
        scanner.classList.add("success-ring");
        scanner.classList.add("unlock");

        status.innerHTML = "✅ Access Granted";

    },2200);

    setTimeout(() => {

        fingerprint.classList.remove("success");
        scanner.classList.remove("success-ring");
        scanner.classList.remove("unlock");

        line.classList.remove("scan");

        status.innerHTML = "Touch Sensor";

        scanning = false;

    },4200);

});