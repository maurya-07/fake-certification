let canvas = document.getElementById("certificateCanvas");
let ctx = canvas.getContext("2d");
let img = new Image();

let name = "Your Name";
let fontSize = 40;
let posX = canvas.width / 2;
let posY = 350;
let textColor = "#333";

// Sliders & Color Picker
const xRange = document.getElementById("xRange");
const yRange = document.getElementById("yRange");
const colorPicker = document.getElementById("colorPicker");

const urlParams = new URLSearchParams(window.location.search);
const templateSrc = urlParams.get("template");

if (templateSrc) {
    img.src = templateSrc;
    img.onload = () => drawCertificate(true);
}

// Select Template
function selectTemplate(templateSrc) {
    window.location.href = `editor.html?template=${encodeURIComponent(templateSrc)}`;
}

// Back Button
function goBack() {
    window.history.back();
}

// Update Name on Input
document.getElementById("nameInput").addEventListener("input", function () {
    name = this.value.trim() || "Your Name";
    drawCertificate(true);
});

// Change Text Color
colorPicker.addEventListener("input", function () {
    textColor = this.value;
    drawCertificate(true);
});

// Draw Certificate
function drawCertificate(showBorder) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px 'Dancing Script', cursive`;
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.fillText(name, posX, posY);

    if (showBorder) {
        let textWidth = ctx.measureText(name).width;
        ctx.strokeStyle = "red";
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 2;
        ctx.strokeRect(posX - textWidth / 2 - 10, posY - fontSize, textWidth + 20, fontSize + 10);
        ctx.setLineDash([]);
    }
}

// Move Text
function moveTextBy(dx, dy) {
    posX += dx;
    posY += dy;
    xRange.value = posX;
    yRange.value = posY;
    drawCertificate(true);
}

// Fine-Tune Position Using Sliders
xRange.addEventListener("input", function () {
    posX = parseFloat(this.value);
    drawCertificate(true);
});

yRange.addEventListener("input", function () {
    posY = parseFloat(this.value);
    drawCertificate(true);
});

// Font Size Controls
function increaseFont() {
    fontSize = Math.min(100, fontSize + 5);
    drawCertificate(true);
}

function decreaseFont() {
    fontSize = Math.max(10, fontSize - 5);
    drawCertificate(true);
}

// Download Certificate
function downloadCertificate() {
    drawCertificate(false);
    let link = document.createElement("a");
    link.download = "certificate.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    drawCertificate(true);
}
