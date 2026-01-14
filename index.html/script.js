const canvas = document.getElementById('scratchCanvas');
const ctx = canvas.getContext('2d');
const finalMessage = document.getElementById('finalMessage');
let isFinished = false;

function init() {
    canvas.width = 300;
    canvas.height = 300;

    // Üst katmanı Kalp şeklinde çiz
    ctx.fillStyle = '#ff85a2'; // Kazınacak alan pembe
    ctx.beginPath();
    ctx.moveTo(150, 290);
    ctx.bezierCurveTo(20, 190, -40, 50, 50, 20);
    ctx.bezierCurveTo(100, -10, 150, 50, 150, 50);
    ctx.bezierCurveTo(150, 50, 200, -10, 250, 20);
    ctx.bezierCurveTo(340, 50, 280, 190, 150, 290);
    ctx.fill();
}

function scratch(e) {
    if (isFinished) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;
    if (e.touches) {
        x = e.touches[0].clientX - rect.left;
        y = e.touches[0].clientY - rect.top;
    } else {
        x = e.clientX - rect.left;
        y = e.clientY - rect.top;
    }

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();

    checkScratchPercentage();
}

function checkScratchPercentage() {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
        if (imageData.data[i] === 0) transparentPixels++;
    }

    // %50'si kazındıysa konfetiyi patlat
    if (transparentPixels > (imageData.data.length / 4) * 0.5 && !isFinished) {
        isFinished = true;
        canvas.style.display = 'none'; // Canvası gizle tamamen görsün
        finalMessage.classList.remove('hidden');
        
        // Konfeti Patlatma
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff4d6d', '#ff85a2', '#ffffff']
        });
    }
}

// Uçuşan Kalpler
setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '❤️';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}, 400);

canvas.addEventListener('touchmove', (e) => { e.preventDefault(); scratch(e); }, { passive: false });
canvas.addEventListener('mousemove', (e) => { if (e.buttons === 1) scratch(e); });

window.onload = init;
