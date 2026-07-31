
        document.addEventListener("DOMContentLoaded", function() {
            const loadingBar = document.getElementById("loadingBar");
            const statusText = document.getElementById("statusText");
            const startBtn = document.getElementById("startBtn");
            const startOverlay = document.getElementById("startOverlay");
            const openLetterBtn = document.getElementById("openLetterBtn");
            const letterOverlay = document.getElementById("letterOverlay");
            const letterClose = document.getElementById("letterClose");
            const letterBody = document.getElementById("letterBody");
          const questionOverlay = document.getElementById("questionOverlay");
const questionTitle = document.getElementById("questionTitle");
const questionBtns = document.getElementById("questionBtns");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

           const messageText = `Привет, Нураида! Ты всё ещё занимаешь особое место в моём сердце. Мне нравится проводить с тобой время, разговаривать, смеяться. И чем больше мы снова общаемся, тем сильнее я понимаю, что по-прежнему люблю тебя.Если в твоём сердце ещё осталось место для нас, я был бы очень счастлив попробовать построить всё заново.❤️ `;

            // Симуляция загрузки
            let progress = 0;
            const interval = setInterval(function() {
                progress += Math.floor(Math.random() * 15) + 5;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    statusText.innerText = "Ready to run!";
                    startBtn.classList.add("ready");
                }
                loadingBar.style.width = progress + "%";
            }, 120);

            // Клик по кнопке запуска
            startBtn.addEventListener("click", function() {
                startOverlay.style.opacity = "0";
                setTimeout(function() {
                    startOverlay.style.visibility = "hidden";
                    init3DHeart();
                }, 800);
            });

            // Взрыв конфетти при открытии письма
            // Открытие письма с хлопком конфетти и сверхбыстрой печатью
let typingTimer = null;

// Клик по конверту теперь открывает вопрос, а не письмо напрямую
openLetterBtn.addEventListener("click", function() {
    resetNoButton();
    questionOverlay.classList.add("active");

    // Сначала только текст, кнопки скрыты
    questionTitle.innerText = "Ответь на вопрос, чтобы увидеть письмо";
    questionBtns.classList.add("hidden");

    // Через 3 секунды текст меняется на вопрос и появляются кнопки
    setTimeout(function() {
        questionTitle.innerText = "Do you love me?";
        questionBtns.classList.remove("hidden");
    }, 2000);
});

let noFixed = false;
          function resetNoButton() {
    noFixed = false;
    noBtn.style.position = "";
    noBtn.style.left = "";
    noBtn.style.top = "";
    noBtn.style.margin = "";
    noBtn.style.zIndex = "";
}

function moveNoButton() {
    const rect = noBtn.getBoundingClientRect();

    if (!noFixed) {
        noBtn.style.position = 'fixed';
        noBtn.style.left = rect.left + 'px';
        noBtn.style.top = rect.top + 'px';
        noBtn.style.margin = '0';
        noBtn.style.zIndex = '999';
        noFixed = true;
    }

    const pad = 30;
    const maxX = window.innerWidth - rect.width - pad;
    const maxY = window.innerHeight - rect.height - pad;

    let newX = Math.random() * (maxX - pad) + pad;
    let newY = Math.random() * (maxY - pad) + pad;

    const yesRect = yesBtn.getBoundingClientRect();
    const buffer = 80;

    while (
        newX < yesRect.right + buffer &&
        newX + rect.width > yesRect.left - buffer &&
        newY < yesRect.bottom + buffer &&
        newY + rect.height > yesRect.top - buffer
    ) {
        newX = Math.random() * (maxX - pad) + pad;
        newY = Math.random() * (maxY - pad) + pad;
    }

    noBtn.style.left = newX + "px";
    noBtn.style.top = newY + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("touchstart", function(e) {
    e.preventDefault();
    moveNoButton();
});

// Убегает от пальца ещё до касания — ловим движение рядом с кнопкой
document.addEventListener("touchmove", function(e) {
    if (!questionOverlay.classList.contains("active")) return;

    const touch = e.touches[0];
    const rect = noBtn.getBoundingClientRect();
    const dangerZone = 50; // расстояние в пикселях, при котором кнопка убегает

    const closeEnough =
        touch.clientX > rect.left - dangerZone &&
        touch.clientX < rect.right + dangerZone &&
        touch.clientY > rect.top - dangerZone &&
        touch.clientY < rect.bottom + dangerZone;

    if (closeEnough) {
        moveNoButton();
    }
});

yesBtn.addEventListener("click", function() {
    questionOverlay.classList.remove("active");
    openLetterWithEffects();
});

function openLetterWithEffects() {
    letterOverlay.classList.add("active");
    launchConfetti();

    if (typingTimer) {
        clearInterval(typingTimer);
        typingTimer = null;
    }

    letterBody.innerHTML = "";
    let i = 0;

    typingTimer = setInterval(function() {
        if (i < messageText.length) {
            letterBody.innerHTML += messageText.substr(i, 1);
            i += 1;
        } else {
            clearInterval(typingTimer);
            typingTimer = null;
        }
    }, 30);
}

letterClose.addEventListener("click", function() {
    letterOverlay.classList.remove("active");

    if (typingTimer) {
        clearInterval(typingTimer);
        typingTimer = null;
    }
});

letterClose.addEventListener("click", function() {
    letterOverlay.classList.remove("active");

    if (typingTimer) {
        clearInterval(typingTimer);
        typingTimer = null;
    }
});

            // Конфетти
            function launchConfetti() {
                const confettiC = document.getElementById("confettiCanvas");
                const ctx = confettiC.getContext("2d");
              confettiC.width = window.innerWidth;
                confettiC.height = window.innerHeight;

                const particles = [];
                const colors = ['#ff4d6d', '#ff758c', '#ffb6c1', '#ffffff', '#ff85a1'];

                for (let i = 0; i < 130; i++) {
                    particles.push({
                        x: confettiC.width / 2,
                        y: confettiC.height / 2 + 100,
                        vx: (Math.random() - 0.5) * 18,
                        vy: (Math.random() - 0.7) * 20,
                        size: Math.random() * 8 + 4,
                        color: colors[Math.floor(Math.random() * colors.length)],
                        rotation: Math.random() * 360,
                        rotSpeed: (Math.random() - 0.5) * 10,
                        opacity: 1
                    });
                }

                function animateConfetti() {
                    ctx.clearRect(0, 0, confettiC.width, confettiC.height);
                    let alive = false;

                    for (let p of particles) {
                        if (p.opacity > 0) {
                            alive = true;
                            p.x += p.vx;
                            p.y += p.vy;
                            p.vy += 0.3;
                            p.vx *= 0.98;
                            p.rotation += p.rotSpeed;
                            p.opacity -= 0.008;

                            ctx.save();
                            ctx.translate(p.x, p.y);
                            ctx.rotate((p.rotation * Math.PI) / 180);
                            ctx.globalAlpha = Math.max(0, p.opacity);
                            ctx.fillStyle = p.color;
                            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                            ctx.restore();
                        }
                    }

                    if (alive) {
                        requestAnimationFrame(animateConfetti);
                    } else {
                        ctx.clearRect(0, 0, confettiC.width, confettiC.height);
                    }
                }

                animateConfetti();
            }

            // 3D Heart Engine
            function init3DHeart() {
    const canvas = document.getElementById("c");
    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const words = ["i love you", "sweetheart", "forever", "always", "je t'aime", "te amo", "you & me", "my love"];
    const points = [];
    // Было 380 — уменьшаем нагрузку на слабых телефонах
    const totalPoints = 180;

    for (let i = 0; i < totalPoints; i++) {
        const step = (Math.PI * 2 * i) / totalPoints;
        const x = 16 * Math.pow(Math.sin(step), 3);
        const y = -(13 * Math.cos(step) - 5 * Math.cos(2 * step) - 2 * Math.cos(3 * step) - Math.cos(4 * step));
        const z = (Math.random() - 0.5) * 10;

        points.push({
            x: x * 13,
            y: y * 13,
            z: z * 10,
            baseX: x * 13,
            baseY: y * 13,
            baseZ: z * 10,
            word: words[Math.floor(Math.random() * words.length)],
            size: Math.random() * 4 + 10,
            rotatedZ: 0
        });
    }

    let angleY = 0;
    let beatScale = 1;
    let beatTime = 0;
    let lastFont = ""; // чтобы не менять ctx.font без необходимости

    function render() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        beatTime += 0.05;
        beatScale = 1 + Math.sin(beatTime * 2) * 0.08;
        angleY += 0.012;

        const cx = canvas.width / 2;
        const cy = canvas.height / 2 - 20;

        points.sort(function(a, b) { return b.rotatedZ - a.rotatedZ; });

        // Тень задаём один раз на весь кадр, а не на каждую точку
        ctx.shadowBlur = 6;
        ctx.shadowColor = "rgba(255, 45, 85, 0.6)";

        for (let i = 0; i < points.length; i++) {
            let p = points[i];
            const cosY = Math.cos(angleY);
            const sinY = Math.sin(angleY);

            let rx = p.baseX * cosY - p.baseZ * sinY;
            let rz = p.baseX * sinY + p.baseZ * cosY;
            let ry = p.baseY;

            rx *= beatScale;
            ry *= beatScale;
            rz *= beatScale;

            p.rotatedZ = rz;

            const perspective = 400 / (400 + rz);
            const screenX = cx + rx * perspective;
            const screenY = cy + ry * perspective;

            const alpha = Math.max(0.12, Math.min(0.85, (rz + 200) / 300));

            // Меняем шрифт только если размер реально изменился
            const fontStr = "600 " + Math.round(p.size * perspective) + "px 'Montserrat', sans-serif";
            if (fontStr !== lastFont) {
                ctx.font = fontStr;
                lastFont = fontStr;
            }

            ctx.fillStyle = "rgba(255, 77, 109, " + alpha + ")";
            ctx.fillText(p.word, screenX, screenY);
        }

        requestAnimationFrame(render);
    }

    render();
}
        });
Ï
