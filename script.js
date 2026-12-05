
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("color");
const sizePicker = document.getElementById("size");
const sizeValue = document.getElementById("sizeValue");

let currentTool = "freehand";
let currentColor = "#8b5cf6";
let brushSize = 5;
let isDrawing = false;

let startX = 0;
let startY = 0;
let savedImage = null;

// Set canvas size correctly
function setupCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
}

setupCanvas();

// Get mouse or touch position
function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
}

// Select shape
document.querySelectorAll(".tool").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".tool").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        currentTool = button.dataset.tool;
    });
});

// Select drawing color
colorPicker.addEventListener("input", () => {
    currentColor = colorPicker.value;
});

// Quick colors
document.querySelectorAll(".colors button").forEach(button => {
    button.addEventListener("click", () => {
        currentColor = button.dataset.color;
        colorPicker.value = currentColor;
    });
});

// Change brush size
sizePicker.addEventListener("input", () => {
    brushSize = Number(sizePicker.value);
    sizeValue.textContent = brushSize;
});

// Eraser
document.getElementById("eraser").addEventListener("click", () => {
    currentTool = "eraser";

    document.querySelectorAll(".tool").forEach(btn => {
        btn.classList.remove("active");
    });
});

// Start drawing
canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();

    const pos = getPosition(e);

    startX = pos.x;
    startY = pos.y;

    isDrawing = true;

    canvas.setPointerCapture(e.pointerId);

    if (currentTool === "freehand" || currentTool === "eraser") {
        ctx.beginPath();
        ctx.moveTo(startX, startY);

        ctx.strokeStyle =
            currentTool === "eraser" ? "#ffffff" : currentColor;

        ctx.lineWidth =
            currentTool === "eraser" ? brushSize * 3 : brushSize;
    } else {
        savedImage = ctx.getImageData(
            0, 0, canvas.width, canvas.height
        );
    }
});

// Draw shapes
function drawShape(x, y) {
    ctx.putImageData(savedImage, 0, 0);

    ctx.beginPath();
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = brushSize;

    if (currentTool === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
    }

    else if (currentTool === "rectangle") {
        ctx.rect(
            startX,
            startY,
            x - startX,
            y - startY
        );
    }

    else if (currentTool === "circle") {
        const radius = Math.sqrt(
            (x - startX) ** 2 + (y - startY) ** 2
        );

        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
    }

    ctx.stroke();
}

// Draw while moving
canvas.addEventListener("pointermove", (e) => {
    if (!isDrawing) return;

    e.preventDefault();

    const pos = getPosition(e);

    if (currentTool === "freehand" || currentTool === "eraser") {
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    } else {
        drawShape(pos.x, pos.y);
    }
});

// Stop drawing
function stopDrawing(e) {
    if (!isDrawing) return;

    isDrawing = false;

    if (currentTool === "freehand" || currentTool === "eraser") {
        ctx.closePath();
    }

    if (e && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
    }
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("lostpointercapture", () => {
    isDrawing = false;
});

// Clear canvas
document.getElementById("clear").addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// Download drawing
document.getElementById("download").addEventListener("click", () => {
    const link = document.createElement("a");

    link.download = "My-Drawing.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
});
