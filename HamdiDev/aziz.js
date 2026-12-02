/* ============ Menu ya simu ============ */
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

/* ============ Scroll spy + sticky header ============ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    const top = window.scrollY;

    sections.forEach(sec => {
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => link.classList.remove('active'));
            const current = document.querySelector('.navbar a[href*=' + id + ']');
            if (current) current.classList.add('active');
        }
    });

    // Funga menu ya simu wakati wa kuscroll
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
});

// Funga menu baada ya kubonyeza link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});

/* ============ Scroll progress + kitufe cha kurudi juu ============ */
const progressBar = document.getElementById('scroll-progress');
const toTop = document.getElementById('to-top');

function updateScrollUI() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    if (progressBar) progressBar.style.width = percent + '%';
    if (toTop) toTop.classList.toggle('show', window.scrollY > 500);
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('resize', updateScrollUI);
updateScrollUI();

/* ============ Scroll Reveal ============ */
if (typeof ScrollReveal !== 'undefined') {
    ScrollReveal({
        distance: '80px',
        duration: 1800,
        delay: 150
    });

    ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
    ScrollReveal().reveal('.home-img, .services-container, .portfolio-container, .contact form', { origin: 'bottom' });
    ScrollReveal().reveal('.focus-strip, .process-steps, .toolkit-grid, .cta-banner, .section-head', { origin: 'bottom', distance: '50px', duration: 1400 });
    ScrollReveal().reveal('.footer-top > *', { origin: 'bottom', distance: '40px', interval: 120 });
    ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
    ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });
}

/* ============ Typed.js ============ */
if (typeof Typed !== 'undefined') {
    new Typed('.multiple-text', {
        strings: ['Frontend Developer', 'Flutter App Developer', 'Web Designer', 'UI Designer'],
        typeSpeed: 80,
        backSpeed: 60,
        backDelay: 1200,
        loop: true
    });
}

/* ============ Background ya code (Matrix rain) ============ */
(function codeRain() {
    const canvas = document.getElementById('code-bg');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Herufi na alama za programming
    const chars = '01{}[]()<>/=;:+-*&|!?#$%_@HTMLCSSJSPHPAZIZI'.split('');
    const fontSize = 16;
    let columns = 0;
    let drops = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        columns = Math.floor(canvas.width / fontSize);
        drops = Array.from({ length: columns }, () => Math.random() * -50);
    }

    function draw() {
        // Mkia unaofifia
        ctx.fillStyle = 'rgba(5, 11, 20, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = fontSize + 'px "Fira Code", monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            const x = i * fontSize;
            const y = drops[i] * fontSize;
            const m = window.mousePos;
            const near = m && Math.abs(x - m.x) < 90;

            // Herufi ya mbele ni angavu, nyingine kijani cha kawaida
            ctx.fillStyle = near ? '#c8ffe9' : (Math.random() > 0.97 ? '#ffffff' : (Math.random() > 0.5 ? '#00ff9c' : '#00c8ff'));
            ctx.fillText(text, x, y);

            if (y > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i] += near ? 1.1 : 0.5;
        }
    }

    resize();
    window.addEventListener('resize', resize);

    if (reduceMotion) {
        // Picha moja tuli kwa wanaopendelea bila animation
        for (let k = 0; k < 40; k++) draw();
        return;
    }

    let last = 0;
    function loop(time) {
        if (time - last > 45) {
            draw();
            last = time;
        }
        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
})();


/* ============ Kitu cha teknolojia kinachomfuata mouse ============ */
(function cursorHud() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const hud = document.querySelector('.cursor-hud');
    const glow = document.querySelector('.mouse-glow');
    if (!hud || !glow) return;

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let x = mx, y = my;
    let gx = mx, gy = my;

    window.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
        window.mousePos = { x: mx, y: my };
        hud.classList.add('visible');
        glow.classList.add('visible');
    });

    document.addEventListener('mouseleave', () => {
        hud.classList.remove('visible');
        glow.classList.remove('visible');
    });

    document.addEventListener('mouseover', e => {
        const hot = e.target.closest('a, button, .btn, input, textarea, label, #menu-icon');
        hud.classList.toggle('active', !!hot);
    });

    document.addEventListener('mousedown', () => hud.classList.add('pressed'));
    document.addEventListener('mouseup', () => hud.classList.remove('pressed'));

    function follow() {
        // Pete ndogo inamfuata mouse kwa kasi ya haraka, mwanga kwa taratibu zaidi
        x += (mx - x) * 0.2;
        y += (my - y) * 0.2;
        gx += (mx - gx) * 0.08;
        gy += (my - gy) * 0.08;
        hud.style.transform = 'translate(' + x + 'px,' + y + 'px)';
        glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)';
        requestAnimationFrame(follow);
    }
    follow();
})();

/* ============ 3D tilt kwenye kadi + magnetic buttons ============ */
(function hoverEffects() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (reduce || !fine) return;

    document.querySelectorAll('.services-box, .tool-group, .portfolio-box, .contact-card, .info-item').forEach(el => {
        el.addEventListener('mousemove', e => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            el.style.transform = 'perspective(900px) rotateX(' + (-py * 7) + 'deg) rotateY(' + (px * 9) + 'deg) translateY(-4px)';
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });

    document.querySelectorAll('.btn, .social-media a, .to-top').forEach(el => {
        el.addEventListener('mousemove', e => {
            const r = el.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height / 2);
            el.style.transform = 'translate(' + dx * 0.25 + 'px,' + dy * 0.35 + 'px)';
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });
})();

/* ============ Fomu ya mawasiliano (inafungua WhatsApp na ujumbe tayari) ============ */
(function contactForm() {
    const form = document.getElementById('contact-form');
    const note = document.getElementById('form-note');
    if (!form) return;

    // Namba ya WhatsApp (bila +). Badilisha hapa kama ni tofauti.
    const WHATSAPP_NUMBER = '255611861478';

    form.addEventListener('submit', e => {
        e.preventDefault();

        const d = new FormData(form);
        const lines = [
            'Hello Azizi,',
            '',
            'Jina: ' + (d.get('name') || ''),
            'Email: ' + (d.get('email') || ''),
        ];
        if (d.get('phone')) lines.push('Simu: ' + d.get('phone'));
        if (d.get('subject')) lines.push('Mada: ' + d.get('subject'));
        lines.push('', d.get('message') || '');

        const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));

        const btn = form.querySelector('.send-btn');
        btn.classList.add('sent');
        setTimeout(() => btn.classList.remove('sent'), 1100);

        note.textContent = 'Inafungua WhatsApp ili utume ujumbe wako...';
        window.open(url, '_blank', 'noopener');
    });
})();
