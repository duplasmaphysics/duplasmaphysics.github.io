(() => {
    const hero = document.querySelector(".hero");

    if (!hero) return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const canvas = document.createElement("canvas");
    canvas.className = "plasma-animation";
    canvas.setAttribute("aria-hidden", "true");
    hero.prepend(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w, h;
    let particles = [];

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = hero.clientWidth;
        h = hero.clientHeight;

        canvas.width = w * dpr;
        canvas.height = h * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        particles = Array.from({length: 130}, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            speed: 0.2 + Math.random() * 0.7,
            phase: Math.random() * Math.PI * 2,
            size: 0.5 + Math.random() * 1.8
        }));
    }

    resize();
    window.addEventListener("resize", resize);

    function animate(time) {
        ctx.clearRect(0, 0, w, h);

        const t = time * 0.001;

        for (let j = 0; j < 9; j++) {
            ctx.beginPath();

            for (let x = 0; x <= w; x += 8) {

                const y = h * 0.5
                    + Math.sin(x * 0.006 + t + j * 0.6) * 65
                    + Math.sin(x * 0.012 - t * 0.5) * 35
                    + (j - 4) * 18;

                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            ctx.strokeStyle = `hsla(${190 + j * 13}, 90%, 65%, 0.18)`;
            ctx.lineWidth = 1.3;
            ctx.shadowBlur = 14;
            ctx.shadowColor = "#815dff";
            ctx.stroke();
        }

        for (const p of particles) {
            p.x += p.speed;
            p.y += Math.sin(t + p.phase) * 0.25;

            if (p.x > w) p.x = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = "#b8dfff";
            ctx.shadowBlur = 8;
            ctx.fill();
        }

        ctx.shadowBlur = 0;

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
})();
