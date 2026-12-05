# Ex07 Smiley Drawing using HTML5 Canvas
## Date:05-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
# index.html
```

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Drawly - Drawing Studio</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <h2>🎨 Yazhini's Drawing place</h2>
        <p>Your Creative Space ✨</p>
    </header>

    <main>
        <div class="intro">
            <h1>Let Your Creativity Flow!</h1>
            <p>Pick your tools, choose your colors and create something beautiful.</p>
        </div>

        <div class="workspace">

            <aside class="toolbar">
                <h2>Drawing Tools</h2>

                <h4>Choose Shape</h4>

                <div class="tools">
                    <button class="tool active" data-tool="freehand">✏️ Free Draw</button>
                    <button class="tool" data-tool="line">📏 Line</button>
                    <button class="tool" data-tool="rectangle">▭ Rectangle</button>
                    <button class="tool" data-tool="circle">◯ Circle</button>
                </div>

                <h4>Drawing Color</h4>
                <input type="color" id="color" value="#8b5cf6">

                <h4>Brush Size: <span id="sizeValue">5</span>px</h4>
                <input type="range" id="size" min="1" max="30" value="5">

                <h4>Quick Colors</h4>
                <div class="colors">
                    <button data-color="#8b5cf6" style="background:#8b5cf6"></button>
                    <button data-color="#f472b6" style="background:#f472b6"></button>
                    <button data-color="#38bdf8" style="background:#38bdf8"></button>
                    <button data-color="#34d399" style="background:#34d399"></button>
                    <button data-color="#facc15" style="background:#facc15"></button>
                    <button data-color="#ef4444" style="background:#ef4444"></button>
                    <button data-color="#222222" style="background:#222222"></button>
                </div>

                <div class="actions">
                    <button id="eraser">🧽 Eraser</button>
                    <button id="clear">🗑 Clear Canvas</button>
                    <button id="download">⬇ Download Drawing</button>
                </div>
            </aside>

            <section class="canvas-area">
                <div class="canvas-heading">
                    <h2>My Canvas</h2>
                    <span>✦ Create something beautiful</span>
                </div>

                <canvas id="canvas"></canvas>

                <p>✨ Your imagination has no limits!</p>
            </section>

        </div>
    </main>

    <footer>
        Made with 💜 by Yazhini | Yazhini's drawing place
    </footer>

    <script src="script.js"></script>
</body>
</html>
```
# script.js
```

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
```
# style.css
```

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', sans-serif;
    background: linear-gradient(135deg, #f5edff, #fff0f6, #eef6ff);
    color: #49375e;
    min-height: 100vh;
}

header {
    background: white;
    padding: 20px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 3px 15px #bba6d322;
}

header h2 {
    color: #8b5cf6;
    font-size: 28px;
}

header p {
    color: #a18bb8;
}

main {
    max-width: 1250px;
    margin: auto;
    padding: 35px 20px;
}

.intro {
    margin-bottom: 25px;
}

.intro h1 {
    font-size: 32px;
    color: #674b91;
    margin-bottom: 8px;
}

.intro p {
    color: #9784a8;
}

.workspace {
    display: grid;
    grid-template-columns: 250px minmax(0, 1fr);
    gap: 22px;
}

.toolbar, .canvas-area {
    background: white;
    padding: 24px;
    border-radius: 20px;
    box-shadow: 0 8px 30px #9674b51a;
}

.toolbar h2 {
    color: #7652a5;
    margin-bottom: 20px;
}

.toolbar h4 {
    margin: 18px 0 10px;
    color: #70538f;
}

.tools {
    display: flex;
    flex-direction: column;
    gap: 9px;
}

button {
    cursor: pointer;
    border: none;
    border-radius: 10px;
    padding: 12px;
    font-size: 14px;
    transition: 0.2s;
}

.tool {
    background: #f5efff;
    color: #70528e;
    text-align: left;
}

.tool:hover, .tool.active {
    background: #8b5cf6;
    color: white;
}

input[type="color"] {
    width: 100%;
    height: 42px;
    border: none;
    background: transparent;
    cursor: pointer;
}

input[type="range"] {
    width: 100%;
    accent-color: #8b5cf6;
    cursor: pointer;
}

.colors {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.colors button {
    width: 28px;
    height: 28px;
    padding: 0;
    border-radius: 50%;
    border: 2px solid white;
    outline: 1px solid #ddd;
}

.actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 25px;
}

.actions button {
    background: #fce7f3;
    color: #a7477b;
    font-weight: 600;
}

.actions button:hover {
    transform: translateY(-2px);
    background: #fbcfe8;
}

#download {
    background: #e9e1ff;
    color: #7045b5;
}

.canvas-area {
    min-width: 0;
}

.canvas-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 18px;
}

.canvas-heading h2 {
    color: #7652a5;
}

.canvas-heading span {
    color: #b49acb;
    font-size: 13px;
}

#canvas {
    display: block;
    width: 100%;
    height: 500px;
    background: #ffffff;
    border: 2px dashed #d9c5f4;
    border-radius: 14px;
    cursor: crosshair;
    touch-action: none;
}

.canvas-area > p {
    text-align: center;
    color: #b09dbf;
    margin-top: 15px;
    font-size: 13px;
}

footer {
    text-align: center;
    padding: 25px;
    color: #9b85b2;
}

@media (max-width: 750px) {
    .workspace {
        grid-template-columns: 1fr;
    }

    .intro h1 {
        font-size: 25px;
    }

    #canvas {
        height: 400px;
    }
}
```


## OUTPUT

![alt text](<Screenshot 2026-12-05 103950.png>)
 ![alt text](<Screenshot 2026-12-05 104206.png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
