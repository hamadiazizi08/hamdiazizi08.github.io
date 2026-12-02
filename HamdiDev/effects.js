/* ==========================================================================
   effects.js  —  Developer / Technology effects layer
   --------------------------------------------------------------------------
   Inaongezwa BAADA ya aziz.js. Haibadilishi code yako ya zamani.
   Kila effect iko kwenye safe() yake: moja ikifeli, nyingine zinaendelea.

   Vipengele:
   1. Boot screen ya terminal          7. Glitch kwenye jina (h1)
   2. HUD (FPS, scroll, cursor, saa)   8. Text-scramble (decode) kwenye vichwa na links
   3. Line-number gutter (kama IDE)    9. Click bits + cursor trail ya 0/1
   4. Code tokens zinazoelea          10. Interactive terminal (#terminal)
   5. 3D tilt + spotlight kwenye cards 11. Command palette (Ctrl + K au "/")
   6. Magnetic buttons                12. Matrix burst + Konami code (↑↑↓↓←→←→ B A)
   ========================================================================== */
(() => {
    'use strict';

    const doc = document;
    const root = doc.documentElement;
    const $ = (s, r = doc) => r.querySelector(s);
    const $$ = (s, r = doc) => Array.from(r.querySelectorAll(s));
    const rand = (a, b) => Math.random() * (b - a) + a;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const safe = (name, fn) => { try { fn(); } catch (err) { console.warn('[fx:' + name + ']', err); } };
    const ready = fn => (doc.readyState === 'loading' ? doc.addEventListener('DOMContentLoaded', fn) : fn());
    const go = id => {
        const el = doc.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    };
    const SECTIONS = [
        ['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Process', 'process'],
        ['Toolkit', 'toolkit'], ['Source', 'editor'], ['Globe', 'globe'], ['Terminal', 'terminal'], ['Portfolio', 'portfolio'], ['Contact', 'contact']
    ];

    root.classList.add('fx-js');

    /* ---------------- Theme + toast (zinatumika na modules nyingine) ---------------- */
    const THEMES = {
        mint: [25, 245, 193], cyan: [0, 229, 255], green: [70, 255, 120],
        purple: [183, 128, 255], amber: [255, 184, 0], red: [255, 72, 100]
    };
    let themeName = 'mint';
    function setTheme(name) {
        const t = THEMES[name];
        if (!t) return false;
        themeName = name;
        root.style.setProperty('--fx-accent', 'rgb(' + t.join(',') + ')');
        root.style.setProperty('--fx-accent-rgb', t.join(','));
        try { localStorage.setItem('fxTheme', name); } catch (e) { /* ignore */ }
        window.dispatchEvent(new Event('fx-theme'));
        return true;
    }

    let toastEl = null, toastTimer = 0;
    function toast(msg) {
        if (!toastEl) {
            toastEl = doc.createElement('div');
            toastEl.className = 'fx-toast';
            toastEl.setAttribute('role', 'status');
            doc.body.appendChild(toastEl);
        }
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
    }

    /* ---------------- Matrix burst ---------------- */
    function matrixBurst(ms = 4000) {
        if (reduce) { toast('Reduced motion is turned on for your device'); return; }
        const c = doc.createElement('canvas');
        c.className = 'fx-matrix-canvas';
        c.setAttribute('aria-hidden', 'true');
        doc.body.appendChild(c);
        const ctx = c.getContext('2d');
        c.width = window.innerWidth;
        c.height = window.innerHeight;
        const fs = 16;
        const cols = Math.ceil(c.width / fs);
        const drops = Array.from({ length: cols }, () => rand(-40, 0));
        const chars = '01{}[]<>/\\=+*#$%&;:アイウエオカキクケコ'.split('');
        const color = getComputedStyle(root).getPropertyValue('--fx-accent').trim() || '#19f5c1';
        const start = performance.now();
        const draw = now => {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = 'rgba(0,0,0,.12)';
            ctx.fillRect(0, 0, c.width, c.height);
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = color;
            ctx.font = fs + 'px "Fira Code", monospace';
            for (let i = 0; i < cols; i++) {
                ctx.fillText(chars[(Math.random() * chars.length) | 0], i * fs, drops[i] * fs);
                if (drops[i] * fs > c.height && Math.random() > .975) drops[i] = 0;
                drops[i]++;
            }
            if (now - start < ms) requestAnimationFrame(draw);
            else { c.classList.add('out'); setTimeout(() => c.remove(), 750); }
        };
        requestAnimationFrame(draw);
    }

    /* ---------------- 1. Boot screen ---------------- */
    function boot() {
        const el = doc.getElementById('fx-boot');
        if (!el) return;
        if (reduce) { el.remove(); return; }
        const lines = $$('.fx-bl', el);
        const bar = $('.fx-bar i', el);
        const pct = $('.fx-pct', el);
        let i = 0, finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            try { sessionStorage.setItem('fxBooted', '1'); } catch (e) { /* ignore */ }
            el.classList.add('done');
            setTimeout(() => el.remove(), 800);
            window.removeEventListener('keydown', finish);
        };
        el.addEventListener('click', finish);
        window.addEventListener('keydown', finish);
        const step = () => {
            if (finished) return;
            if (i < lines.length) {
                lines[i].classList.add('on');
                i++;
                const p = Math.round((i / lines.length) * 100);
                if (bar) bar.style.width = p + '%';
                if (pct) pct.textContent = p + '%';
                setTimeout(step, 380);
            } else {
                setTimeout(finish, 550);
            }
        };
        setTimeout(step, 250);
    }

    /* ---------------- 2. HUD ---------------- */
    let openPalette = () => {};
    let toggleHelp = () => {};
    let visitor = null; // mahali pa mgeni (kinajazwa na globe)
    function hud() {
        const el = doc.createElement('div');
        el.className = 'fx-hud';
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        el.setAttribute('aria-label', 'Open command palette');
        el.innerHTML =
            '<span data-k="path">~/home</span><i>|</i>' +
            '<span>FPS <b data-k="fps">--</b></span><i>|</i>' +
            '<span>SCRL <b data-k="scroll">0%</b></span><i>|</i>' +
            '<span>X <b data-k="x">0</b> Y <b data-k="y">0</b></span><i>|</i>' +
            '<span data-k="clock">--:--:--</span><kbd>Ctrl K</kbd>';
        doc.body.appendChild(el);
        const q = k => $('[data-k="' + k + '"]', el);
        const out = { path: q('path'), fps: q('fps'), scroll: q('scroll'), x: q('x'), y: q('y'), clock: q('clock') };
        let mx = 0, my = 0, frames = 0, last = performance.now();

        const loop = () => { frames++; requestAnimationFrame(loop); };
        loop();

        const refreshScroll = () => {
            const max = Math.max(1, root.scrollHeight - window.innerHeight);
            out.scroll.textContent = Math.round(clamp(window.scrollY / max, 0, 1) * 100) + '%';
            let cur = 'home';
            SECTIONS.forEach(([, id]) => {
                const e = doc.getElementById(id);
                if (e && e.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
            });
            out.path.textContent = '~/' + cur;
        };
        window.addEventListener('scroll', refreshScroll, { passive: true });
        window.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
        refreshScroll();

        setInterval(() => {
            const now = performance.now();
            out.fps.textContent = Math.round((frames * 1000) / (now - last));
            frames = 0; last = now;
            out.x.textContent = mx;
            out.y.textContent = my;
            out.clock.textContent = new Date().toLocaleTimeString('en-GB');
        }, 500);

        el.addEventListener('click', () => openPalette());
        el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPalette(); } });
    }

    /* ---------------- 3. Line-number gutter ---------------- */
    function gutter() {
        const LH = 22;
        const g = doc.createElement('div');
        g.className = 'fx-gutter';
        g.setAttribute('aria-hidden', 'true');
        const inner = doc.createElement('div');
        g.appendChild(inner);
        doc.body.appendChild(g);
        let rows = [], mouseY = -1, scheduled = false;

        const build = () => {
            inner.textContent = '';
            rows = [];
            const n = Math.ceil(window.innerHeight / LH) + 2;
            for (let i = 0; i < n; i++) {
                const d = doc.createElement('div');
                inner.appendChild(d);
                rows.push(d);
            }
        };
        const update = () => {
            scheduled = false;
            const sy = window.scrollY;
            const base = Math.floor(sy / LH);
            const off = sy % LH;
            inner.style.transform = 'translateY(' + -off + 'px)';
            const curRow = mouseY < 0 ? -1 : Math.floor((mouseY + off) / LH);
            rows.forEach((r, i) => {
                r.textContent = base + i + 1;
                r.classList.toggle('cur', i === curRow);
            });
        };
        const schedule = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } };

        build(); update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('pointermove', e => { mouseY = e.clientY; schedule(); }, { passive: true });
        window.addEventListener('resize', () => { build(); schedule(); });
    }

    /* ---------------- 4. Floating code tokens ---------------- */
    function floaters() {
        if (reduce) return;
        const wrap = doc.createElement('div');
        wrap.className = 'fx-floaters';
        wrap.setAttribute('aria-hidden', 'true');
        const tokens = ['const', 'let', '=>', '</>', '{ }', '[ ]', '0x1F', 'import', 'Widget', 'build()', 'git push',
            'flutter run', 'async', 'await', '<div>', 'void main()', 'return', 'npm i', 'class', '#fff', '01101'];
        const count = window.innerWidth < 700 ? 9 : 18;
        for (let i = 0; i < count; i++) {
            const s = doc.createElement('span');
            s.textContent = tokens[(Math.random() * tokens.length) | 0];
            s.style.left = rand(2, 96) + '%';
            s.style.fontSize = rand(11, 17).toFixed(1) + 'px';
            s.style.animationDuration = rand(16, 34).toFixed(1) + 's';
            s.style.animationDelay = (-rand(0, 30)).toFixed(1) + 's';
            s.style.setProperty('--dx', rand(-60, 60).toFixed(0) + 'px');
            s.style.setProperty('--rot', rand(-18, 18).toFixed(0) + 'deg');
            wrap.appendChild(s);
        }
        doc.body.appendChild(wrap);
    }

    /* ---------------- 5 + 6. Tilt, spotlight, magnetic buttons ---------------- */
    function interactive() {
        if (!finePointer || reduce) return;
        const states = new Map();
        let raf = 0;

        const get = (el, kind) => {
            let s = states.get(el);
            if (!s) {
                s = { el, kind, curRX: 0, curRY: 0, curX: 0, curY: 0, tgtRX: 0, tgtRY: 0, tgtX: 0, tgtY: 0 };
                states.set(el, s);
            }
            return s;
        };
        const loop = () => {
            raf = 0;
            let busy = false;
            states.forEach((s, el) => {
                s.curRX += (s.tgtRX - s.curRX) * 0.16;
                s.curRY += (s.tgtRY - s.curRY) * 0.16;
                s.curX += (s.tgtX - s.curX) * 0.18;
                s.curY += (s.tgtY - s.curY) * 0.18;
                const atRest = !s.tgtRX && !s.tgtRY && !s.tgtX && !s.tgtY;
                const settled = Math.abs(s.curRX) < 0.02 && Math.abs(s.curRY) < 0.02 && Math.abs(s.curX) < 0.05 && Math.abs(s.curY) < 0.05;
                if (atRest && settled) {
                    el.style.rotate = '';
                    el.style.translate = '';
                    states.delete(el);
                    return;
                }
                const a = Math.hypot(s.curRX, s.curRY);
                el.style.rotate = a < 0.01 ? '' : s.curRX.toFixed(3) + ' ' + s.curRY.toFixed(3) + ' 0 ' + a.toFixed(3) + 'deg';
                el.style.translate = s.curX.toFixed(2) + 'px ' + s.curY.toFixed(2) + 'px';
                busy = true;
            });
            if (busy) raf = requestAnimationFrame(loop);
        };
        const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

        // [selector, max degrees, glare/spotlight?]
        const TILTS = [
            ['.services-box', 7, true], ['.portfolio-box', 6, true], ['.tool-group', 6, true],
            ['.step', 7, true], ['.about-img', 4, false], ['.photo-frame', 5, false]
        ];
        TILTS.forEach(([sel, max, glare]) => {
            $$(sel).forEach(el => {
                if (glare) {
                    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
                    const g = doc.createElement('span');
                    g.className = 'fx-glare';
                    g.setAttribute('aria-hidden', 'true');
                    el.appendChild(g);
                    el.classList.add('fx-tilt');
                }
                const parent = el.parentElement;
                if (parent && !parent.style.perspective) parent.style.perspective = '1100px';

                el.addEventListener('pointermove', e => {
                    if (e.pointerType === 'touch') return;
                    if (parseFloat(getComputedStyle(el).opacity) < 0.95) return; // ScrollReveal bado inaingia
                    const r = el.getBoundingClientRect();
                    const px = (e.clientX - r.left) / r.width;
                    const py = (e.clientY - r.top) / r.height;
                    const s = get(el, 'tilt');
                    s.tgtRX = (0.5 - py) * 2 * max;
                    s.tgtRY = (px - 0.5) * 2 * max;
                    s.tgtY = glare ? -4 : -2;
                    if (glare) {
                        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
                        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
                    }
                    kick();
                });
                el.addEventListener('pointerleave', () => {
                    const s = states.get(el);
                    if (!s) return;
                    s.tgtRX = s.tgtRY = s.tgtX = s.tgtY = 0;
                    kick();
                });
            });
        });

        // Magnetic buttons
        const mags = $$('.btn, .social-media a, .to-top, .header .logo');
        let mp = null, pending = false;
        doc.addEventListener('pointermove', e => {
            if (e.pointerType === 'touch') return;
            mp = { x: e.clientX, y: e.clientY };
            if (pending) return;
            pending = true;
            requestAnimationFrame(() => {
                pending = false;
                if (!mp) return;
                mags.forEach(el => {
                    const r = el.getBoundingClientRect();
                    if (!r.width || r.bottom < 0 || r.top > window.innerHeight) return;
                    const dx = mp.x - (r.left + r.width / 2);
                    const dy = mp.y - (r.top + r.height / 2);
                    const reach = Math.max(r.width, r.height) / 2 + 60;
                    const existing = states.get(el);
                    if (Math.hypot(dx, dy) < reach) {
                        const s = get(el, 'mag');
                        s.tgtX = clamp(dx * 0.22, -10, 10);
                        s.tgtY = clamp(dy * 0.22, -10, 10);
                        kick();
                    } else if (existing && existing.kind === 'mag' && (existing.tgtX || existing.tgtY)) {
                        existing.tgtX = existing.tgtY = 0;
                        kick();
                    }
                });
            });
        }, { passive: true });
    }

    /* ---------------- Scan beams ---------------- */
    function scanBeams() {
        if (reduce) return;
        $$('.portfolio-thumb, .about-img').forEach(el => {
            if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
            const s = doc.createElement('span');
            s.className = 'fx-scan';
            s.setAttribute('aria-hidden', 'true');
            el.appendChild(s);
        });
    }

    /* ---------------- 7. Glitch name ---------------- */
    let fireGlitch = () => {};
    function glitch() {
        if (reduce) return;
        const h = $('.home-content h1');
        if (!h) return;
        const txt = h.textContent.trim();
        h.classList.add('fx-glitch');
        ['a', 'b'].forEach(k => {
            const s = doc.createElement('span');
            s.className = 'fx-gl ' + k;
            s.setAttribute('aria-hidden', 'true');
            s.textContent = txt;
            h.appendChild(s);
        });
        fireGlitch = () => {
            h.classList.add('glitching');
            setTimeout(() => h.classList.remove('glitching'), 480);
        };
        h.addEventListener('mouseenter', fireGlitch);
        (function loop() { setTimeout(() => { fireGlitch(); loop(); }, rand(3500, 7500)); })();
    }

    /* ---------------- 8. Text scramble ---------------- */
    const GLYPHS = '01<>/{}#$%+=-*';
    function textNodes(el) {
        const out = [];
        const w = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
            acceptNode: n => (n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT)
        });
        while (w.nextNode()) out.push(w.currentNode);
        return out;
    }
    function scramble(el, dur = 700) {
        if (reduce || !el || el._fxScr) return;
        const nodes = textNodes(el).map(n => ({ n, t: n.nodeValue }));
        if (!nodes.length) return;
        el._fxScr = true;
        const prev = { w: el.style.minWidth, h: el.style.minHeight };
        if (getComputedStyle(el).display !== 'inline') {
            el.style.minWidth = el.offsetWidth + 'px';
            el.style.minHeight = el.offsetHeight + 'px';
        }
        const start = performance.now();
        const frame = now => {
            const p = clamp((now - start) / dur, 0, 1);
            nodes.forEach(({ n, t }) => {
                if (p >= 1) { n.nodeValue = t; return; }
                let s = '';
                for (let i = 0; i < t.length; i++) {
                    const ch = t[i];
                    s += /\s/.test(ch) || i / t.length < p ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
                }
                n.nodeValue = s;
            });
            if (p < 1) requestAnimationFrame(frame);
            else {
                el.style.minWidth = prev.w;
                el.style.minHeight = prev.h;
                el._fxScr = false;
            }
        };
        requestAnimationFrame(frame);
    }
    function scrambles() {
        if (reduce) return;
        doc.addEventListener('mouseover', e => {
            const t = e.target.closest && e.target.closest('.navbar a, .btn, .card-link, .project-link, .footer-col a');
            if (t && !t.contains(e.relatedTarget)) scramble(t, 450);
        });
        if (!('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                io.unobserve(en.target);
                setTimeout(() => scramble(en.target, 750), 250);
            });
        }, { threshold: 0.6 });
        $$('.eyebrow, .section-head h2, .heading, .step-label, .box-num, .footer-tag').forEach(el => io.observe(el));
    }

    /* ---------------- 9. Click bits + cursor trail ---------------- */
    function bits() {
        if (reduce) return;
        const spawn = (x, y, cls, dist, dur) => {
            const s = doc.createElement('span');
            s.className = 'fx-bit' + (cls ? ' ' + cls : '');
            s.textContent = Math.random() < 0.5 ? '0' : '1';
            s.style.left = x + 'px';
            s.style.top = y + 'px';
            doc.body.appendChild(s);
            const a = rand(0, Math.PI * 2);
            const d = rand(dist * 0.5, dist);
            const anim = s.animate([
                { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
                { transform: 'translate(calc(-50% + ' + Math.cos(a) * d + 'px), calc(-50% + ' + (Math.sin(a) * d + (cls ? 18 : 0)) + 'px)) scale(.4)', opacity: 0 }
            ], { duration: dur, easing: 'cubic-bezier(.2,.7,.3,1)' });
            anim.onfinish = () => s.remove();
        };
        doc.addEventListener('pointerdown', e => {
            for (let i = 0; i < 10; i++) spawn(e.clientX, e.clientY, '', 85, rand(500, 850));
            const ring = doc.createElement('span');
            ring.className = 'fx-ring';
            ring.style.left = e.clientX + 'px';
            ring.style.top = e.clientY + 'px';
            doc.body.appendChild(ring);
            const an = ring.animate([{ transform: 'scale(1)', opacity: 0.9 }, { transform: 'scale(4.5)', opacity: 0 }], { duration: 550, easing: 'ease-out' });
            an.onfinish = () => ring.remove();
        });
        if (!finePointer) return;
        let lx = 0, ly = 0, lt = 0;
        doc.addEventListener('pointermove', e => {
            const now = performance.now();
            if (now - lt < 55 || Math.hypot(e.clientX - lx, e.clientY - ly) < 14) return;
            lt = now; lx = e.clientX; ly = e.clientY;
            if (doc.querySelectorAll('.fx-bit.trail').length > 26) return;
            spawn(e.clientX, e.clientY, 'trail', 22, 750);
        }, { passive: true });
    }

    /* ---------------- 10. Interactive terminal ---------------- */
    function terminal() {
        const win = $('#term');
        if (!win) return;
        const out = $('.term-out', win);
        const body = $('.term-body', win);
        const form = $('.term-form', win);
        const input = $('#term-input', win);
        if (!out || !body || !form || !input) return;

        const PROMPT = 'hamdi@portfolio:~$';
        const hist = [];
        let hi = 0, busy = false;
        const SAFE_URL = /^(https?:|tel:|mailto:)/i;
        const toEnd = () => { body.scrollTop = body.scrollHeight; };

        function add(parts, cls) {
            const d = doc.createElement('div');
            d.className = 't-line' + (cls ? ' ' + cls : '');
            (Array.isArray(parts) ? parts : [parts]).forEach(p => {
                if (typeof p === 'string') d.appendChild(doc.createTextNode(p));
                else if (p.href && SAFE_URL.test(p.href)) {
                    const a = doc.createElement('a');
                    a.href = p.href;
                    a.textContent = p.text;
                    if (/^https?:/i.test(p.href)) { a.target = '_blank'; a.rel = 'noopener'; }
                    d.appendChild(a);
                } else {
                    const s = doc.createElement('span');
                    s.className = p.cls || '';
                    s.textContent = p.text;
                    d.appendChild(s);
                }
            });
            out.appendChild(d);
            toEnd();
            return d;
        }
        const row = (k, v, w = 16) => add([{ text: k.padEnd(w), cls: 't-key' }, { text: v, cls: 't-dim' }]);

        const cmds = Object.create(null);
        cmds.help = () => {
            add('Available commands:', 't-ok');
            [['help', 'list all commands'], ['whoami', 'who I am'], ['about', 'about me'],
                ['skills', 'languages and tools'], ['services', 'what I offer'], ['projects', 'my work'],
                ['contact', 'ways to reach me'], ['social', 'social media'], ['neofetch', 'system info'],
                ['goto <section>', 'jump to a part of the page'], ['theme <name>', 'change the effects color'],
                ['matrix', 'code rain'], ['sudo hire-me', ';)'], ['date', 'date and time'],
                ['history', 'past commands'], ['keys', 'keyboard shortcuts'], ['whereami', 'where you are on the globe'], ['clear', 'clear the screen']].forEach(([c, d]) => row(c, d));
        };
        cmds.whoami = () => {
            add('Hamdi Developer — Web & Flutter App Developer', 't-ok');
            add('Tanzania · HTML · CSS · JavaScript · Flutter · Dart · PHP · Python · Django · SQL', 't-dim');
        };
        cmds.about = () => {
            add('A creative developer who builds web apps and mobile apps that fit every screen.');
            add('Always ready to learn new technology.', 't-dim');
        };
        cmds.skills = () => {
            row('web', 'HTML5 · CSS3 · JavaScript · Bootstrap', 10);
            row('apps', 'Flutter · Dart · Android · iOS', 10);
            row('backend', 'PHP · Python · Django · REST APIs', 10);
            row('data', 'SQL · MySQL · PostgreSQL', 10);
            row('tools', 'Git · GitHub · Responsive design · Web performance', 10);
        };
        cmds.services = () => {
            ['01  Web Development', '02  App Development', '03  Graphic Design', '04  Digital Marketing'].forEach(s => add(s));
            add("Type 'goto services' to see them.", 't-dim');
        };
        cmds.projects = () => {
            ['Business Website  [Web]', 'Landing Page      [Web]', 'Mobile App        [Flutter · Dart]'].forEach(s => add(s));
            add("Type 'goto portfolio' to see it.", 't-dim');
        };
        cmds.contact = () => {
            const tel = $('a[href^="tel:"]');
            const wa = $('a[href*="wa.link"]');
            if (tel) add([{ text: 'phone      ', cls: 't-key' }, { text: tel.textContent.trim() || 'Call me', href: tel.getAttribute('href') }]);
            if (wa) add([{ text: 'whatsapp   ', cls: 't-key' }, { text: 'Chat with me', href: wa.href }]);
            add("Or type 'sudo hire-me' ;)", 't-dim');
        };
        cmds.social = () => {
            const links = $$('.home-content .social-media a');
            if (!links.length) { add('No links found.', 't-err'); return; }
            links.forEach(a => {
                const label = a.getAttribute('aria-label') || 'link';
                add([{ text: label.padEnd(12), cls: 't-key' }, { text: '→ open', href: a.href }]);
            });
        };
        cmds.neofetch = () => {
            const logo = ['┌─────────┐', '│  </>    │', '│  HAMDI  │', '│  dev    │', '└─────────┘'];
            const info = [
                ['hamdi@portfolio', ''], ['───────────────', ''],
                ['Role', 'Web & Flutter Developer'], ['Stack', 'HTML · CSS · JS · Flutter · Dart · PHP · Python · Django · SQL'],
                ['Location', 'Tanzania'], ['Screen', window.innerWidth + 'x' + window.innerHeight],
                ['Theme', themeName], ['Status', 'Available for work']
            ];
            info.forEach(([k, v], i) => {
                const l = ('  ' + (logo[i] || '')).padEnd(17);
                if (i < 2) add([{ text: l, cls: 't-ok' }, { text: k, cls: i === 0 ? 't-ok' : 't-dim' }]);
                else add([{ text: l, cls: 't-ok' }, { text: k.padEnd(10), cls: 't-key' }, v]);
            });
        };
        cmds.goto = args => {
            const id = (args[0] || '').toLowerCase();
            if (SECTIONS.some(s => s[1] === id)) { add('→ #' + id, 't-ok'); setTimeout(() => go(id), 250); }
            else add('usage: goto ' + SECTIONS.map(s => s[1]).join(' | '), 't-err');
        };
        cmds.theme = args => {
            const n = (args[0] || '').toLowerCase();
            if (!n) { add('themes: ' + Object.keys(THEMES).join(' · '), 't-dim'); add('current: ' + themeName, 't-ok'); }
            else if (setTheme(n)) add('theme → ' + n, 't-ok');
            else add('unknown theme: ' + n, 't-err');
        };
        cmds.matrix = () => { add('Wake up, visitor...', 't-ok'); matrixBurst(4000); };
        cmds.keys = () => { add('Shortcuts → overlay', 't-ok'); setTimeout(() => toggleHelp(), 200); };
        cmds.whereami = () => {
            if (!visitor) { add('Your location is not found yet. Open the globe section to try again.', 't-err'); return; }
            const km = distanceKm(visitor, HOME_GEO);
            row('location', where(visitor), 12);
            row('coords', fmtCoord(visitor), 12);
            row('hamdi', HOME_GEO.place + ' (' + fmtKm(km) + ' from you)', 12);
            add("→ globe", 't-ok');
            setTimeout(() => go('globe'), 400);
        };
        cmds.date = () => add(new Date().toString());
        cmds.echo = args => add(args.join(' '));
        cmds.history = () => { if (!hist.length) add('(empty)', 't-dim'); hist.forEach((h, i) => add(String(i + 1).padStart(3) + '  ' + h, 't-dim')); };
        cmds.clear = () => { out.textContent = ''; };
        cmds.exit = () => { add('logout', 't-dim'); setTimeout(() => go('home'), 250); };
        cmds.sudo = args => {
            if (args.join(' ').toLowerCase() === 'hire-me') {
                add('[sudo] permission granted ✓', 't-ok');
                add('Opening contact form...', 't-dim');
                setTimeout(() => go('contact'), 700);
            } else add('sudo: nice try ;)', 't-err');
        };

        function run(raw) {
            const line = raw.trim();
            add([{ text: PROMPT + ' ', cls: 't-pr' }, line]);
            if (!line) return;
            hist.push(line);
            hi = hist.length;
            const [c, ...args] = line.split(/\s+/);
            const fn = cmds[c.toLowerCase()];
            if (fn) fn(args);
            else add("command not found: " + c + ". Type 'help'.", 't-err');
        }

        function typeCmd(cmd) {
            if (busy) return;
            if (reduce) { run(cmd); return; }
            busy = true;
            input.readOnly = true;
            input.value = '';
            let i = 0;
            const t = setInterval(() => {
                input.value += cmd[i++];
                if (i >= cmd.length) {
                    clearInterval(t);
                    setTimeout(() => { input.value = ''; run(cmd); input.readOnly = false; busy = false; }, 220);
                }
            }, 55);
        }

        form.addEventListener('submit', e => {
            e.preventDefault();
            if (busy) return;
            const v = input.value;
            input.value = '';
            run(v);
        });
        input.addEventListener('keydown', e => {
            if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) input.value = hist[--hi]; }
            else if (e.key === 'ArrowDown') { e.preventDefault(); input.value = hi < hist.length - 1 ? hist[++hi] : ((hi = hist.length), ''); }
            else if (e.key === 'Tab') {
                e.preventDefault();
                const v = input.value.trim().toLowerCase();
                if (!v) return;
                const m = Object.keys(cmds).filter(k => k.startsWith(v));
                if (m.length === 1) input.value = m[0] + ' ';
                else if (m.length > 1) add(m.join('   '), 't-dim');
            }
        });
        body.addEventListener('click', () => {
            if (!String(window.getSelection())) input.focus({ preventScroll: true });
        });
        $$('.term-chips button', win).forEach(b => b.addEventListener('click', () => typeCmd(b.dataset.cmd)));

        add('hamdi.sys — interactive terminal v1.0', 't-dim');
        add("Type 'help' to see all commands, or press a button below.", 't-dim');

        if ('IntersectionObserver' in window) {
            win.classList.add('fx-reveal');
            let played = false;
            const io = new IntersectionObserver(entries => {
                entries.forEach(en => {
                    if (!en.isIntersecting) return;
                    win.classList.add('fx-in');
                    if (!played) { played = true; setTimeout(() => typeCmd('whoami'), 700); }
                    io.disconnect();
                });
            }, { threshold: 0.35 });
            io.observe(win);
        }
    }

    /* ---------------- 11. Command palette ---------------- */
    function palette() {
        const link = sel => { const a = $(sel); return a ? a.href : null; };
        const actions = SECTIONS.map(([label, id]) => ({ label: 'Go to ' + label, hint: '#' + id, run: () => go(id) }));
        actions.push(
            { label: 'Show where I am (globe)', hint: 'globe', run: () => go('globe') },
            { label: 'Keyboard shortcuts', hint: '?', run: () => toggleHelp() },
            { label: 'Run matrix rain', hint: 'effect', run: () => matrixBurst(4000) },
            { label: 'Next theme color', hint: 'effect', run: () => {
                const names = Object.keys(THEMES);
                const n = names[(names.indexOf(themeName) + 1) % names.length];
                setTheme(n); toast('Theme → ' + n);
            } },
            { label: 'Toggle scanlines', hint: 'effect', run: () => { root.classList.toggle('fx-no-scanlines'); } },
            { label: 'Toggle HUD', hint: 'effect', run: () => { root.classList.toggle('fx-no-hud'); } },
            { label: 'Open GitHub', hint: 'link', run: () => { const h = link('.home-content a[href*="github.com"]'); if (h) window.open(h, '_blank', 'noopener'); } },
            { label: 'Chat on WhatsApp', hint: 'link', run: () => { const h = link('a[href*="wa.link"]'); if (h) window.open(h, '_blank', 'noopener'); } },
            { label: 'Call me', hint: 'tel', run: () => { const t = $('a[href^="tel:"]'); if (t) window.location.href = t.getAttribute('href'); } }
        );

        const wrap = doc.createElement('div');
        wrap.className = 'fx-pal';
        wrap.hidden = true;
        wrap.innerHTML =
            '<div class="fx-pal-box" role="dialog" aria-modal="true" aria-label="Command palette">' +
            '<div class="fx-pal-in"><span>&gt;</span><input type="text" placeholder="Type a command or a section…" spellcheck="false" autocomplete="off" aria-label="Search commands"></div>' +
            '<ul class="fx-pal-list" role="listbox"></ul>' +
            '<div class="fx-pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd>select</span><span><kbd>Enter</kbd>open</span><span><kbd>Esc</kbd>close</span></div>' +
            '</div>';
        doc.body.appendChild(wrap);
        const input = $('input', wrap);
        const list = $('.fx-pal-list', wrap);
        let shown = [], sel = 0, prevFocus = null;

        const render = () => {
            const q = input.value.trim().toLowerCase();
            shown = actions.filter(a => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q));
            sel = clamp(sel, 0, Math.max(0, shown.length - 1));
            list.textContent = '';
            if (!shown.length) {
                const li = doc.createElement('li');
                li.className = 'fx-pal-empty';
                li.textContent = 'No results.';
                list.appendChild(li);
                return;
            }
            shown.forEach((a, i) => {
                const li = doc.createElement('li');
                li.setAttribute('role', 'option');
                if (i === sel) li.className = 'sel';
                const t = doc.createElement('span'); t.textContent = a.label;
                const h = doc.createElement('small'); h.textContent = a.hint;
                li.append(t, h);
                li.addEventListener('mousemove', () => { if (sel !== i) { sel = i; render(); } });
                li.addEventListener('click', () => choose(i));
                list.appendChild(li);
            });
            const cur = $('.sel', list);
            if (cur) cur.scrollIntoView({ block: 'nearest' });
        };
        const close = () => {
            wrap.hidden = true;
            if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
        };
        const choose = i => {
            const a = shown[i];
            if (!a) return;
            close();
            setTimeout(a.run, 120);
        };
        openPalette = () => {
            prevFocus = doc.activeElement;
            wrap.hidden = false;
            input.value = '';
            sel = 0;
            render();
            input.focus();
        };

        input.addEventListener('input', () => { sel = 0; render(); });
        input.addEventListener('keydown', e => {
            if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, shown.length); render(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(1, shown.length); render(); }
            else if (e.key === 'Enter') { e.preventDefault(); choose(sel); }
        });
        wrap.addEventListener('mousedown', e => { if (e.target === wrap) close(); });

        doc.addEventListener('keydown', e => {
            const k = (e.key || '').toLowerCase();
            if ((e.ctrlKey || e.metaKey) && k === 'k') {
                e.preventDefault();
                wrap.hidden ? openPalette() : close();
            } else if (k === 'escape' && !wrap.hidden) {
                close();
            } else if (k === '/' && wrap.hidden && !/^(input|textarea|select)$/i.test((e.target.tagName || '')) && !e.target.isContentEditable) {
                e.preventDefault();
                openPalette();
            }
        });
    }

    /* ---------------- 12. Konami code ---------------- */
    function konami() {
        const seq = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
        let pos = 0, on = false;
        doc.addEventListener('keydown', e => {
            const k = (e.key || '').toLowerCase();
            if (k === seq[pos]) {
                pos++;
                if (pos === seq.length) {
                    pos = 0;
                    on = themeName !== 'red';
                    setTheme(on ? 'red' : 'mint');
                    toast(on ? 'ACCESS GRANTED — hacker mode ON' : 'Hacker mode OFF');
                    matrixBurst(3200);
                    fireGlitch();
                }
            } else {
                pos = k === seq[0] ? 1 : 0;
            }
        });
    }

    /* ---------------- 13. Code editor (syntax highlight + typing) ---------------- */
    const JS_RX = /(\/\/.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(const|let|var|function|return|if|else|true|false|null|new|import|from|class|extends|void|final|async|await|override)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_$][\w$]*)(?=\()|\b([A-Z][A-Za-z0-9_]*)\b/g;
    const JS_CLS = ['tk-c', 'tk-s', 'tk-k', 'tk-n', 'tk-f', 'tk-t'];
    const CSS_RX = /(\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(#[0-9a-fA-F]{3,8}\b)|(\.[A-Za-z_][\w-]*)|([a-z-]+(?=\s*:\s))|([A-Za-z-]+(?=\())|(-?\d*\.?\d+(?:px|rem|em|%|s|ms|vh|vw)?)|(:[a-z-]+)/g;
    const CSS_CLS = ['tk-c', 'tk-s', 'tk-n', 'tk-t', 'tk-p', 'tk-f', 'tk-n', 'tk-k'];
    // Python / Django
    const PY_RX = /(#.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(def|class|import|from|return|if|elif|else|for|in|while|True|False|None|self|with|as|pass|raise|try|except|lambda|not|and|or)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()|\b([A-Z][A-Za-z0-9_]*)\b|(@\w+)/g;
    const PY_CLS = ['tk-c', 'tk-s', 'tk-k', 'tk-n', 'tk-f', 'tk-t', 'tk-p'];
    // PHP
    const PHP_RX = /(\/\/.*|#.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(<\?php|\?>|\b(?:function|return|if|else|elseif|foreach|for|while|as|echo|new|class|public|private|protected|require|include|use|null|true|false|try|catch|exit)\b)|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()|\b([A-Z][A-Za-z0-9_]*)\b|(\$[A-Za-z_]\w*)/g;
    const PHP_CLS = ['tk-c', 'tk-s', 'tk-k', 'tk-n', 'tk-f', 'tk-t', 'tk-p'];
    // SQL (hakuna tofauti ya herufi kubwa/ndogo)
    const SQL_RX = /(--.*)|('(?:[^'\\]|\\.)*')|\b(SELECT|FROM|WHERE|JOIN|ON|CREATE|TABLE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|ORDER|BY|GROUP|LIMIT|PRIMARY|KEY|NOT|NULL|DEFAULT|UNIQUE|AND|OR|AS|DESC|ASC|AUTO_INCREMENT|CURRENT_TIMESTAMP)\b|\b(\d+)\b|\b(INT|VARCHAR|TEXT|TIMESTAMP|BOOLEAN|DATE)\b|\b([A-Za-z_]\w*)(?=\()/gi;
    const SQL_CLS = ['tk-c', 'tk-s', 'tk-k', 'tk-n', 'tk-t', 'tk-f'];

    const FILES = {
        'profile.js': {
            label: 'JavaScript', rx: JS_RX, cls: JS_CLS,
            code: [
                'const hamdi = {',
                '  name: "Hamdi Developer",',
                '  role: "Web & Flutter App Developer",',
                '  location: "Tanzania",',
                '  stack: ["HTML", "CSS", "JavaScript", "Flutter", "Dart",',
                '    "PHP", "Python", "Django", "SQL"],',
                '  available: true,',
                '};',
                '',
                'function hire(project) {',
                '  if (hamdi.available) {',
                '    return "Let\'s build " + project + " together!";',
                '  }',
                '}',
                '',
                '// Let us start today',
                'console.log(hire("your idea"));'
            ]
        },
        'app.dart': {
            label: 'Dart · Flutter', rx: JS_RX, cls: JS_CLS,
            code: [
                "import 'package:flutter/material.dart';",
                '',
                'void main() => runApp(const PortfolioApp());',
                '',
                'class PortfolioApp extends StatelessWidget {',
                '  const PortfolioApp({super.key});',
                '',
                '  @override',
                '  Widget build(BuildContext context) {',
                '    return MaterialApp(',
                "      title: 'Hamdi Developer',",
                '      home: const Scaffold(',
                "        body: Center(child: Text('Hello, Flutter!')),",
                '      ),',
                '    );',
                '  }',
                '}'
            ]
        },
        'models.py': {
            label: 'Python · Django', rx: PY_RX, cls: PY_CLS,
            code: [
                '# A simple Django model for my projects',
                'from django.db import models',
                '',
                'class Project(models.Model):',
                '    title = models.CharField(max_length=100)',
                '    stack = models.CharField(max_length=60)',
                '    created_at = models.DateTimeField(auto_now_add=True)',
                '',
                '    def __str__(self):',
                '        return self.title',
                '',
                '# views.py',
                'from django.shortcuts import render',
                '',
                'def project_list(request):',
                '    projects = Project.objects.all()',
                '    return render(request, "projects.html", {"projects": projects})'
            ]
        },
        'api.php': {
            label: 'PHP', rx: PHP_RX, cls: PHP_CLS,
            code: [
                '<?php',
                '// Return one project as JSON (safe: prepared statement)',
                'header("Content-Type: application/json");',
                '',
                '$pdo = new PDO("mysql:host=localhost;dbname=portfolio", $user, $pass);',
                '$id = (int) ($_GET["id"] ?? 0);',
                '',
                '$stmt = $pdo->prepare("SELECT id, title FROM projects WHERE id = :id");',
                '$stmt->execute(["id" => $id]);',
                '',
                'echo json_encode($stmt->fetch(PDO::FETCH_ASSOC));'
            ]
        },
        'schema.sql': {
            label: 'SQL', rx: SQL_RX, cls: SQL_CLS,
            code: [
                '-- A small table for my projects',
                'CREATE TABLE projects (',
                '  id INT PRIMARY KEY AUTO_INCREMENT,',
                '  title VARCHAR(100) NOT NULL,',
                "  stack VARCHAR(60) DEFAULT 'Django',",
                '  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
                ');',
                '',
                'INSERT INTO projects (title, stack)',
                "VALUES ('Portfolio Website', 'HTML, CSS, JS');",
                '',
                'SELECT title, stack',
                'FROM projects',
                'ORDER BY created_at DESC',
                'LIMIT 5;'
            ]
        },
        'style.css': {
            label: 'CSS', rx: CSS_RX, cls: CSS_CLS,
            code: [
                '/* Clean, modern look */',
                '.hero {',
                '  display: grid;',
                '  place-items: center;',
                '  background: #0a0f14;',
                '  color: #19f5c1;',
                '}',
                '',
                '.card:hover {',
                '  transform: translateY(-4px);',
                '  box-shadow: 0 0 24px #19f5c155;',
                '}'
            ]
        }
    };

    function tokenize(code, rx, cls) {
        const out = [];
        let last = 0, m;
        rx.lastIndex = 0;
        while ((m = rx.exec(code))) {
            if (m.index > last) out.push({ t: code.slice(last, m.index), c: '' });
            let ci = -1;
            for (let i = 1; i < m.length; i++) { if (m[i] !== undefined) { ci = i - 1; break; } }
            out.push({ t: m[0], c: cls[ci] || '' });
            last = m.index + m[0].length;
            if (m[0].length === 0) rx.lastIndex++;
        }
        if (last < code.length) out.push({ t: code.slice(last), c: '' });
        return out;
    }

    function editor() {
        const win = $('#ed');
        if (!win) return;
        const codeEl = $('.ed-code code', win);
        const gut = $('.ed-gut', win);
        const tabs = $$('.ed-tabs button', win);
        const pos = $('.ed-pos', win);
        const lang = $$('.ed-lang', win);
        const copy = $('.ed-copy', win);
        if (!codeEl || !gut) return;
        const cache = {};
        let cur = null, timer = 0;

        const getFile = name => {
            if (!cache[name]) {
                const f = FILES[name];
                const code = f.code.join('\n');
                cache[name] = { f, code, tokens: tokenize(code, f.rx, f.cls) };
            }
            return cache[name];
        };
        const paint = (file, n, caret) => {
            const frag = doc.createDocumentFragment();
            let left = n;
            for (const tk of file.tokens) {
                if (left <= 0) break;
                const text = tk.t.slice(0, left);
                left -= text.length;
                if (tk.c) { const s = doc.createElement('span'); s.className = tk.c; s.textContent = text; frag.appendChild(s); }
                else frag.appendChild(doc.createTextNode(text));
            }
            if (caret) { const c = doc.createElement('span'); c.className = 'ed-caret'; frag.appendChild(c); }
            codeEl.textContent = '';
            codeEl.appendChild(frag);
            const lines = file.code.slice(0, n).split('\n');
            if (pos) pos.textContent = 'Ln ' + lines.length + ', Col ' + (lines[lines.length - 1].length + 1);
        };
        const open = (name, animate) => {
            clearInterval(timer);
            cur = name;
            tabs.forEach(b => {
                const on = b.dataset.file === name;
                b.classList.toggle('on', on);
                b.setAttribute('aria-selected', on ? 'true' : 'false');
            });
            const file = getFile(name);
            lang.forEach(l => { l.textContent = file.f.label; });
            gut.textContent = file.code.split('\n').map((_, i) => i + 1).join('\n');
            const total = file.code.length;
            if (!animate || reduce) { paint(file, total, false); return; }
            let n = 0;
            timer = setInterval(() => {
                n = Math.min(total, n + 2);
                paint(file, n, true);
                if (n >= total) { clearInterval(timer); paint(file, total, true); }
            }, 14);
        };

        tabs.forEach(b => b.addEventListener('click', () => { if (b.dataset.file !== cur) open(b.dataset.file, true); }));
        if (copy) {
            copy.addEventListener('click', () => {
                if (!cur || !navigator.clipboard) { toast("Copying isn't possible here"); return; }
                navigator.clipboard.writeText(getFile(cur).code).then(
                    () => toast('Code copied ✓'),
                    () => toast('Could not copy')
                );
            });
        }

        if ('IntersectionObserver' in window) {
            win.classList.add('fx-reveal');
            const io = new IntersectionObserver(entries => {
                entries.forEach(en => {
                    if (!en.isIntersecting) return;
                    win.classList.add('fx-in');
                    open('profile.js', true);
                    io.disconnect();
                });
            }, { threshold: 0.3 });
            io.observe(win);
        } else {
            open('profile.js', false);
        }
    }

    /* ---------------- 14. Live stats (zinahesabiwa kutoka kwenye ukurasa wenyewe) ---------------- */
    function stats() {
        const strip = $('.focus-strip');
        if (!strip) return;
        const items = [
            [$$('.services-box').length, 'Services'],
            [$$('.portfolio-box').length, 'Featured work'],
            [$$('.tool-group li').length, 'Tools & languages'],
            [$$('.step').length, 'Steps to launch']
        ].filter(([n]) => n > 0);
        if (!items.length) return;
        const wrap = doc.createElement('section');
        wrap.className = 'fx-stats';
        wrap.setAttribute('aria-label', 'Quick stats');
        wrap.style.setProperty('--n', items.length);
        const pad = n => String(n).padStart(2, '0');
        items.forEach(([n, label]) => {
            const d = doc.createElement('div');
            d.className = 'fx-stat';
            const b = doc.createElement('b');
            b.dataset.to = n;
            b.textContent = reduce ? pad(n) : '00';
            const s = doc.createElement('span');
            s.textContent = label;
            d.append(b, s);
            wrap.appendChild(d);
        });
        strip.after(wrap);
        if (reduce || !('IntersectionObserver' in window)) { $$('.fx-stat b', wrap).forEach(b => { b.textContent = pad(b.dataset.to); }); return; }
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                io.disconnect();
                const start = performance.now();
                const bs = $$('.fx-stat b', wrap);
                const tick = now => {
                    const p = clamp((now - start) / 1200, 0, 1);
                    const e = 1 - Math.pow(1 - p, 3);
                    bs.forEach(b => { b.textContent = pad(Math.round(+b.dataset.to * e)); });
                    if (p < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            });
        }, { threshold: 0.5 });
        io.observe(wrap);
    }

    /* ---------------- 15. Constellation kwenye hero ---------------- */
    function constellation() {
        if (reduce) return;
        const home = $('.home');
        if (!home) return;
        if (getComputedStyle(home).position === 'static') home.style.position = 'relative';
        ['.home-content', '.home-img'].forEach(sel => {
            const e = $(sel, home);
            if (e && getComputedStyle(e).position === 'static') { e.style.position = 'relative'; e.style.zIndex = '1'; }
        });
        const c = doc.createElement('canvas');
        c.className = 'fx-const';
        c.setAttribute('aria-hidden', 'true');
        home.insertBefore(c, home.firstChild);
        const ctx = c.getContext('2d');
        let W = 0, H = 0, nodes = [], rgb = '25,245,193', visible = true;
        const mouse = { x: -9999, y: -9999 };
        const readRGB = () => { rgb = getComputedStyle(root).getPropertyValue('--fx-accent-rgb').trim() || rgb; };
        const size = () => {
            const r = home.getBoundingClientRect();
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            W = r.width; H = r.height;
            c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const n = clamp(Math.round((W * H) / 17000), 18, 70);
            nodes = Array.from({ length: n }, () => ({ x: rand(0, W), y: rand(0, H), vx: rand(-0.25, 0.25), vy: rand(-0.25, 0.25) }));
        };
        readRGB(); size();
        let rt = 0;
        window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 200); });
        window.addEventListener('fx-theme', readRGB);
        window.addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
        if ('IntersectionObserver' in window) new IntersectionObserver(en => { visible = en[0].isIntersecting; }).observe(home);

        const draw = () => {
            requestAnimationFrame(draw);
            if (!visible || doc.hidden) return;
            ctx.clearRect(0, 0, W, H);
            const r = home.getBoundingClientRect();
            const mx = mouse.x - r.left, my = mouse.y - r.top;
            for (const n of nodes) {
                n.x += n.vx; n.y += n.vy;
                if (n.x < 0 || n.x > W) n.vx *= -1;
                if (n.y < 0 || n.y > H) n.vy *= -1;
                const dx = mx - n.x, dy = my - n.y, d = Math.hypot(dx, dy);
                if (d < 140 && d > 0) { n.x += (dx / d) * 0.35; n.y += (dy / d) * 0.35; }
            }
            ctx.lineWidth = 1;
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < 120) {
                        ctx.strokeStyle = 'rgba(' + rgb + ',' + ((1 - d / 120) * 0.35).toFixed(3) + ')';
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
                const dm = Math.hypot(a.x - mx, a.y - my);
                if (dm < 160) {
                    ctx.strokeStyle = 'rgba(' + rgb + ',' + ((1 - dm / 160) * 0.6).toFixed(3) + ')';
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke();
                }
                ctx.fillStyle = 'rgba(' + rgb + ',.75)';
                ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
            }
        };
        draw();
    }

    /* ---------------- 16. Vim-style keys + shortcuts overlay ---------------- */
    function help() {
        const rows = [
            ['Ctrl K  /  /', 'command palette'], ['?', 'show these shortcuts'],
            ['g h', 'Home'], ['g a', 'About'], ['g s', 'Services'], ['g r', 'Process'],
            ['g k', 'Toolkit'], ['g e', 'Source (editor)'], ['g w', 'Globe (where you are)'], ['g t', 'Terminal'], ['g p', 'Portfolio'],
            ['g c', 'Contact'], ['j  /  k', 'scroll down / up'], ['G', 'bottom of the page'], ['↑↑↓↓←→←→ B A', '???']
        ];
        const wrap = doc.createElement('div');
        wrap.className = 'fx-pal';
        wrap.hidden = true;
        wrap.innerHTML =
            '<div class="fx-pal-box" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">' +
            '<div class="fx-pal-in"><span>?</span><strong style="color:#fff;font-weight:500">Keyboard shortcuts</strong></div>' +
            '<ul class="fx-help-list"></ul>' +
            '<div class="fx-pal-foot"><span><kbd>Esc</kbd>close</span></div></div>';
        doc.body.appendChild(wrap);
        const ul = $('.fx-help-list', wrap);
        rows.forEach(([k, d]) => {
            const li = doc.createElement('li');
            const kb = doc.createElement('kbd'); kb.textContent = k;
            const sp = doc.createElement('span'); sp.textContent = d;
            li.append(kb, sp);
            ul.appendChild(li);
        });
        toggleHelp = () => { wrap.hidden = !wrap.hidden; };
        wrap.addEventListener('mousedown', e => { if (e.target === wrap) wrap.hidden = true; });
        doc.addEventListener('keydown', e => { if (e.key === 'Escape' && !wrap.hidden) wrap.hidden = true; });
    }

    function keys() {
        const MAP = { h: 'home', a: 'about', s: 'services', r: 'process', k: 'toolkit', e: 'editor', w: 'globe', t: 'terminal', p: 'portfolio', c: 'contact' };
        let armed = false, timer = 0;
        doc.addEventListener('keydown', e => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            const t = e.target;
            if (t && (/^(input|textarea|select)$/i.test(t.tagName || '') || t.isContentEditable)) return;
            const k = e.key;
            if (armed) {
                armed = false;
                clearTimeout(timer);
                const id = k === 'g' ? 'home' : MAP[(k || '').toLowerCase()];
                if (id) { e.preventDefault(); go(id); toast('→ #' + id); }
                return;
            }
            if (k === 'g') { armed = true; toast('g → h a s r k e w t p c'); timer = setTimeout(() => { armed = false; }, 1200); return; }
            if (k === 'G') { window.scrollTo({ top: root.scrollHeight, behavior: reduce ? 'auto' : 'smooth' }); return; }
            if (k === 'j' || k === 'k') { window.scrollBy({ top: k === 'j' ? 140 : -140, behavior: reduce ? 'auto' : 'smooth' }); return; }
            if (k === '?') { e.preventDefault(); toggleHelp(); }
        });
    }

    /* ---------------- 18. Globe: "Uko hapa" ---------------- */
    // Mahali pako (Azizi). Badilisha lat/lon ukitaka mji kamili, mfano Dar es Salaam: -6.79, 39.28
    const HOME_GEO = { lat: -6.37, lon: 34.89, place: 'Tanzania', tz: 'Africa/Dar_es_Salaam' };
    // Mask ya ardhi ya dunia (gridi ya 2°, 180x90, bits zimebanwa kwa base64) kutoka Natural Earth
    const LAND_B64 = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf4AP/gAAAAAAAAAAAAAAAAAAAAAAAX/z///+AAAAAAAABAAAAAAAAAAAAAYd8P///wAA+AAAAAA8AAAAAAAAAAAwAnw////4AAIAAAAAAGAAAAAAAAAAADivwAf//wAAAAADAAf/wAHYAAAAAADoi3sAP//gAAAAAMAD///sAAAAgBgACfwz/AD/+gAAA4AEHf///+/8gBAP/7/nJdjwD/+AAAH/AA7f///////f4P//////h8H/gAAAf/6//f////////Mf/////9H4D8AeAA+ev///////////AP/////4A0B4AAAD5/////////////Af3////gHgA4AAAH5///////////LwAHgH///gHkAAAAAH4/////////+CIAABAB///4D+AAAAGCx/////////4A8AAIAAf///n/gAAAOCD/////////wA4AAAAAf///n/wAAAbP///////////AgAAAAAP/////wAAADf//////////9AAAAAAAF////0YAAAB///////////9AAAAAAAD////8EAAAB///////////5AAAAAAAD////2AAAAB/f5fP//////wAAAAAAAD////gAAAAfxnwPP//////jAAAAAAAD////AAAAAPCb3/n/////+CAAAAAAAD///8AAAAAfALf/n////+ECAAAAAAAB///8AAAAAGHQP/n/////mMAAAAAAAA///8AAAAAH+Ai///////E8AAAAAAAAf//wAAAAAP/AA///////BgAAAAAAAAP//gAAAAAf/73///////gAAAAAAAAAD/AQAAAAAf////f/////gAAAAAAAAAF+AQAAAAB///+/n/////AAAAAAAAAAC+AAAAAAB///+f0H////AAAAAAAAAAAeAwAAAAD////f/B///8gAAAAAAAAAAeGEAAAAH////v+B/z/AAAAAAAAAAAAPMAgAAAD////n+A/B+gAAAAAAAAAAAD8AAAAAD////n4AeB/AgAAAAAAAAAAAPAAAAAH////3gAcAfAgAAAAAAAAAAADAAAAAD////6AAcAfggAAAAAAAAAAABDwAAAD////8wAMATAIAAAAAAAAAAAAr/AAAB/////gAKASAAAAAAAAAAAAAAH/gAAA/////gACAAAIAAAAAAAAAAAAH/8AAAaH///AAAAsGAAAAAAAAAAAAAH/+AAAAB//+AAAAUOAAAAAAAAAAAAAP/+AAAAB//8AAAAYegAAAAAAAAAAAAP//gAAAD//4AAAAMeBgAAAAAAAAAAAP//8AAAB//wAAAAGdiuAAAAAAAAAAAf///AAAA//wAAAACAQHgAAAAAAAAAAP///gAAA//wAAAABwAHwgAAAAAAAAAH///AAAA//wAAAAACIDQIAAAAAAAAAH//+AAAAf/wAAAAAAAAAAAAAAAAAAAD//+AAAA//wgAAAAABxAAAAAAAAAAAD//+AAAA//wgAAAAAPxgBAAAAAAAAAA//8AAAA//jgAAAAAf5gAAAAAAAAAAAf/8AAAA//DgAAAAAf/gAAAAAAAAAAAf/8AAAAf/DAAAAAD//4CAAAAAAAAAAf/wAAAAf/DAAAAAH//4AAAAAAAAAAAf/AAAAAf+CAAAAAH//8AAAAAAAAAAAf/AAAAAP8AAAAAAH//+AAAAAAAAAAA/+AAAAAP8AAAAAAH//+AAAAAAAAAAA/+AAAAAH4AAAAAAD//+AAAAAAAAAAA/8AAAAAHwAAAAAADwf8AAAAAAAAAAA/gAAAAAAAAAAAAACAH4AIAAAAAAAAB/wAAAAAAAAAAAAAAAD4AEAAAAAAAAB+AAAAAAAAAAAAAAAAAAAGAAAAAAAAB6AAAAAAAAAAAAAAAAAwAMAAAAAAAAA8AAAAAAAAAAAAAAAAAQAYAAAAAAAAB4AAAAAAAAAAAAAAAAAAAwAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAACAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAeAAIP+f/gAAAAAAAAAAAMAAAAAAABP/+H//////AAAAAAAAAAA+AAAAAf////8////////AAAAAAAOEAPAAAB///////////////gAAAP//T//8AAAH//////////////+AAAH/////4AAAH///////////////8AAE//////4ABw////////////////8AAAD//////gCA////////////////wAAAf/////////////////////////+A/4A///////////////////////////////////////////////////////////////////////////////////////';
    const R_EARTH = 6371;
    const toRad = d => d * Math.PI / 180;
    const toDeg = r => r * 180 / Math.PI;
    const vec3 = (lat, lon) => {
        const p = toRad(lat), l = toRad(lon);
        return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
    };
    function distanceKm(a, b) {
        const dLat = toRad(b.lat - a.lat), dLon = toRad(b.lon - a.lon);
        const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
        return 2 * R_EARTH * Math.asin(Math.min(1, Math.sqrt(h)));
    }
    function midpoint(a, b) {
        const va = vec3(a.lat, a.lon), vb = vec3(b.lat, b.lon);
        const m = [va[0] + vb[0], va[1] + vb[1], va[2] + vb[2]];
        const len = Math.hypot(m[0], m[1], m[2]);
        if (len < 0.2) return { lat: a.lat, lon: a.lon };
        return { lat: toDeg(Math.asin(m[1] / len)), lon: toDeg(Math.atan2(m[0], m[2])) };
    }
    const fmtKm = km => Math.round(km).toLocaleString('en-US') + ' km';
    const where = v => [v.city, v.country].filter(Boolean).join(', ') || 'Your location';
    const fmtCoord = v => Math.abs(v.lat).toFixed(2) + '°' + (v.lat >= 0 ? 'N' : 'S') + '  ' +
        Math.abs(v.lon).toFixed(2) + '°' + (v.lon >= 0 ? 'E' : 'W');
    const timeIn = tz => {
        try {
            const o = { hour: '2-digit', minute: '2-digit' };
            if (tz) o.timeZone = tz;
            return new Date().toLocaleTimeString('en-GB', o);
        } catch (e) { return '--:--'; }
    };

    function decodeLand() {
        const bin = atob(LAND_B64);
        const pts = [];
        for (let r = 0; r < 90; r++) {
            for (let c = 0; c < 180; c++) {
                const i = r * 180 + c;
                if (bin.charCodeAt(i >> 3) & (128 >> (i & 7))) pts.push(vec3(89 - 2 * r, -179 + 2 * c));
            }
        }
        return pts;
    }

    function fetchJSON(url, ms) {
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), ms || 6000);
        return fetch(url, { signal: ctl.signal, cache: 'no-store', referrerPolicy: 'no-referrer' })
            .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            .finally(() => clearTimeout(t));
    }
    const clean = s => (s && s !== 'nil' ? String(s).slice(0, 60) : '');
    async function lookupIP() {
        try {
            const j = await fetchJSON('https://get.geojs.io/v1/ip/geo.json');
            const lat = parseFloat(j.latitude), lon = parseFloat(j.longitude);
            if (isFinite(lat) && isFinite(lon)) return { lat, lon, city: clean(j.city), country: clean(j.country) };
        } catch (e) { /* jaribu huduma ya pili */ }
        try {
            const j = await fetchJSON('https://ipapi.co/json/');
            const lat = parseFloat(j.latitude), lon = parseFloat(j.longitude);
            if (isFinite(lat) && isFinite(lon)) return { lat, lon, city: clean(j.city), country: clean(j.country_name) };
        } catch (e) { /* hakuna */ }
        return null;
    }

    function globe() {
        const sec = $('#globe');
        const cv = sec && $('#globe-cv', sec);
        if (!cv) return;
        const ctx = cv.getContext('2d');
        const land = decodeLand();
        const statusEl = $('.gl-status', sec);
        const rowsEl = $('.gl-rows', sec);

        let W = 0, R = 0, dpr = 1, rgb = '25,245,193';
        let lon0 = 35, lat0 = 12, tween = null, spin = !reduce, dragging = false, holdUntil = 0;
        let visible = false, seen = false, introDone = false, last = performance.now();
        let arc = null, timeEls = {};
        let cL = 1, sL = 0, cA = 1, sA = 0;

        const readRGB = () => { rgb = getComputedStyle(root).getPropertyValue('--fx-accent-rgb').trim() || rgb; };
        const size = () => {
            dpr = Math.min(2, window.devicePixelRatio || 1);
            const w = Math.round(cv.clientWidth);
            if (!w) return;
            W = w;
            cv.width = Math.round(W * dpr);
            cv.height = Math.round(W * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            R = W * 0.42;
        };
        const setView = () => {
            const l = toRad(lon0), a = toRad(lat0);
            cL = Math.cos(l); sL = Math.sin(l); cA = Math.cos(a); sA = Math.sin(a);
        };
        const proj = (v, k) => {
            k = k || 1;
            const x = v[0] * k, y = v[1] * k, z = v[2] * k;
            const x1 = x * cL - z * sL, z1 = x * sL + z * cL;
            const y2 = y * cA - z1 * sA, z2 = y * sA + z1 * cA;
            return [W / 2 + x1 * R, W / 2 - y2 * R, z2, x1, y2];
        };

        // Gridi ya latitude/longitude
        const grat = [];
        for (let la = -60; la <= 60; la += 30) {
            const line = [];
            for (let lo = -180; lo <= 180; lo += 6) line.push(vec3(la, lo));
            grat.push(line);
        }
        for (let lo = -180; lo < 180; lo += 30) {
            const line = [];
            for (let la = -90; la <= 90; la += 6) line.push(vec3(la, lo));
            grat.push(line);
        }

        // Mstari (great-circle arc) kati ya mgeni na Azizi
        const buildArc = () => {
            arc = null;
            if (!visitor) return;
            const a = vec3(visitor.lat, visitor.lon), b = vec3(HOME_GEO.lat, HOME_GEO.lon);
            const om = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1));
            const so = Math.sin(om);
            if (om < 0.01 || so < 0.02) return;
            const h = 0.06 + 0.22 * Math.min(1, om / Math.PI);
            const pts = [];
            for (let i = 0; i <= 72; i++) {
                const t = i / 72;
                const k1 = Math.sin((1 - t) * om) / so, k2 = Math.sin(t * om) / so;
                pts.push({ v: [k1 * a[0] + k2 * b[0], k1 * a[1] + k2 * b[1], k1 * a[2] + k2 * b[2]], k: 1 + h * Math.sin(Math.PI * t) });
            }
            arc = pts;
        };

        const marker = (g, c, label, dy, now) => {
            const p = proj(vec3(g.lat, g.lon));
            if (p[2] <= 0.03) return;
            const t = reduce ? 0.4 : now;
            const ph = ((t / 1500) + (dy > 0 ? 0.5 : 0)) % 1;
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = 'rgba(' + c + ',' + ((1 - ph) * 0.8).toFixed(3) + ')';
            ctx.beginPath(); ctx.arc(p[0], p[1], 4 + ph * 22, 0, 7); ctx.stroke();
            ctx.fillStyle = 'rgb(' + c + ')';
            ctx.shadowColor = 'rgb(' + c + ')'; ctx.shadowBlur = 14;
            ctx.beginPath(); ctx.arc(p[0], p[1], 4.4, 0, 7); ctx.fill();
            ctx.shadowBlur = 0;
            const fs = Math.max(10, Math.round(W * 0.026));
            ctx.font = '500 ' + fs + 'px "Fira Code", monospace';
            const tw = ctx.measureText(label).width + 14;
            let x = p[0] + 10;
            if (x + tw > W - 2) x = p[0] - 10 - tw;
            const y = p[1] + dy - fs;
            ctx.fillStyle = 'rgba(4,8,12,.82)';
            ctx.fillRect(x, y, tw, fs + 8);
            ctx.strokeStyle = 'rgba(' + c + ',.65)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + .5, y + .5, tw - 1, fs + 7);
            ctx.fillStyle = '#fff';
            ctx.fillText(label, x + 7, y + fs);
        };

        const draw = now => {
            requestAnimationFrame(draw);
            const dt = Math.min(64, now - last);
            last = now;
            if (!visible || doc.hidden || !W) return;

            if (tween) {
                const t = clamp((now - tween.t0) / tween.dur, 0, 1);
                const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                lon0 = tween.l0 + (tween.l1 - tween.l0) * e;
                lat0 = tween.a0 + (tween.a1 - tween.a0) * e;
                if (t >= 1) { tween = null; holdUntil = now + 3500; lon0 = ((lon0 + 540) % 360) - 180; }
            } else if (spin && !dragging && now > holdUntil) {
                lon0 = ((lon0 + dt * 0.007 + 540) % 360) - 180;
            }
            setView();

            ctx.clearRect(0, 0, W, W);
            const c = W / 2;
            // mwanga wa nje
            let g = ctx.createRadialGradient(c, c, R * 0.9, c, c, R * 1.38);
            g.addColorStop(0, 'rgba(' + rgb + ',.22)'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
            ctx.fillStyle = g; ctx.fillRect(0, 0, W, W);
            // mwili wa dunia
            g = ctx.createRadialGradient(c - R * 0.35, c - R * 0.35, R * 0.1, c, c, R);
            g.addColorStop(0, 'rgba(' + rgb + ',.16)'); g.addColorStop(1, 'rgba(4,8,12,.93)');
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.fill();

            // gridi
            ctx.lineWidth = 1;
            ctx.strokeStyle = 'rgba(' + rgb + ',.13)';
            ctx.beginPath();
            for (const line of grat) {
                let pen = false;
                for (const v of line) {
                    const p = proj(v);
                    if (p[2] > 0) { pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true; } else pen = false;
                }
            }
            ctx.stroke();

            // ardhi (dots)
            const ds = Math.max(1.4, R * 0.0105);
            ctx.fillStyle = 'rgb(' + rgb + ')';
            for (const v of land) {
                const p = proj(v);
                if (p[2] <= 0) continue;
                ctx.globalAlpha = 0.22 + 0.7 * p[2];
                ctx.fillRect(p[0] - ds / 2, p[1] - ds / 2, ds, ds);
            }
            ctx.globalAlpha = 1;

            // ukingo
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = 'rgba(' + rgb + ',.55)';
            ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.stroke();

            // mstari kati yetu
            if (arc) {
                const pp = arc.map(a => proj(a.v, a.k));
                const vis = p => p[2] > 0 || (p[3] * p[3] + p[4] * p[4]) > 1;
                ctx.lineWidth = 2;
                ctx.setLineDash([7, 6]);
                ctx.lineDashOffset = reduce ? 0 : -now * 0.03;
                ctx.strokeStyle = 'rgba(' + rgb + ',.95)';
                ctx.shadowColor = 'rgb(' + rgb + ')'; ctx.shadowBlur = 10;
                ctx.beginPath();
                let pen = false;
                for (const p of pp) {
                    if (vis(p)) { pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true; } else pen = false;
                }
                ctx.stroke();
                ctx.setLineDash([]);
                if (!reduce) {
                    const p = pp[Math.floor(((now / 2600) % 1) * 72)];
                    if (p && vis(p)) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p[0], p[1], 3.2, 0, 7); ctx.fill(); }
                }
                ctx.shadowBlur = 0;
            }

            marker(HOME_GEO, '255,211,122', 'HAMDI · TZ', 26, now);
            if (visitor) marker(visitor, rgb, 'YOU · ' + (visitor.city || visitor.country || 'here'), -12, now);
        };

        const focusOn = (g, dur) => {
            const tgt = { lat: clamp(g.lat, -70, 70), lon: g.lon };
            const d = ((tgt.lon - lon0 + 540) % 360) - 180;
            if (reduce) { lon0 += d; lat0 = tgt.lat; return; }
            tween = { t0: performance.now(), dur: dur || 1700, l0: lon0, l1: lon0 + d, a0: lat0, a1: tgt.lat };
        };

        // Kuburuta globe kwa mouse / kidole
        let px = 0, py = 0;
        cv.addEventListener('pointerdown', e => {
            dragging = true; tween = null; px = e.clientX; py = e.clientY;
            try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
            cv.classList.add('grab');
        });
        cv.addEventListener('pointermove', e => {
            if (!dragging) return;
            lon0 -= (e.clientX - px) * 0.35;
            if (e.pointerType !== 'touch') lat0 = clamp(lat0 + (e.clientY - py) * 0.35, -80, 80);
            px = e.clientX; py = e.clientY;
        });
        const endDrag = () => { dragging = false; holdUntil = performance.now() + 2500; cv.classList.remove('grab'); };
        cv.addEventListener('pointerup', endDrag);
        cv.addEventListener('pointercancel', endDrag);

        // Kadi ya maelezo
        const STATUS = {
            search: ['Finding your location…', 'search'],
            ok: ['Location found (estimated from IP)', 'ok'],
            gps: ['Exact location (GPS)', 'ok'],
            fail: ["Couldn't find your location", 'err']
        };
        const setStatus = k => {
            if (!statusEl) return;
            statusEl.textContent = STATUS[k][0];
            statusEl.dataset.state = STATUS[k][1];
        };
        const row = (k, v, id) => {
            const d = doc.createElement('div');
            d.className = 'gl-row';
            const dt = doc.createElement('dt'); dt.textContent = k;
            const dd = doc.createElement('dd'); dd.textContent = v;
            if (id) timeEls[id] = dd;
            d.append(dt, dd);
            rowsEl.appendChild(d);
        };
        const renderCard = () => {
            if (!rowsEl) return;
            rowsEl.textContent = '';
            timeEls = {};
            if (!visitor) {
                row('You', '—');
                row('Hamdi', HOME_GEO.place);
                row('My time', timeIn(HOME_GEO.tz), 'az');
                return;
            }
            const km = distanceKm(visitor, HOME_GEO);
            row('You', where(visitor));
            row('Coordinates', fmtCoord(visitor));
            row('Hamdi', HOME_GEO.place);
            row('Distance', km < 80 ? "We're very close!" : fmtKm(km) + '  ·  ~' + Math.max(1, Math.round(km / 850)) + ' h by plane');
            row('Your time', timeIn(), 'me');
            row('My time', timeIn(HOME_GEO.tz), 'az');
        };
        setInterval(() => {
            if (timeEls.me) timeEls.me.textContent = timeIn();
            if (timeEls.az) timeEls.az.textContent = timeIn(HOME_GEO.tz);
        }, 1000);

        const playIntro = () => {
            if (introDone || !visitor || !seen) return;
            introDone = true;
            focusOn(visitor, 1800);
            setTimeout(() => { if (!dragging && visitor) focusOn(midpoint(visitor, HOME_GEO), 2400); }, 3600);
        };
        const setVisitor = v => {
            visitor = v;
            buildArc();
            renderCard();
            setStatus(v.precise ? 'gps' : 'ok');
            try { sessionStorage.setItem('fxGeo', JSON.stringify(v)); } catch (e) { /* ignore */ }
            playIntro();
        };
        const afterBoot = fn => {
            let n = 0;
            const t = setInterval(() => {
                if (!doc.getElementById('fx-boot') || ++n > 40) { clearInterval(t); setTimeout(fn, 600); }
            }, 250);
        };

        const gps = () => {
            if (!navigator.geolocation) { toast('Your device does not support GPS'); return; }
            setStatus('search');
            navigator.geolocation.getCurrentPosition(pos => {
                const n = { lat: pos.coords.latitude, lon: pos.coords.longitude, city: '', country: '', precise: true };
                if (visitor && distanceKm(visitor, n) < 300) { n.city = visitor.city; n.country = visitor.country; }
                introDone = false;
                setVisitor(n);
                toast('Exact location (GPS) found ✓');
            }, () => {
                setStatus(visitor ? (visitor.precise ? 'gps' : 'ok') : 'fail');
                toast('GPS permission was not given');
            }, { timeout: 10000, maximumAge: 600000 });
        };

        const spinBtn = $('[data-act="spin"]', sec);
        const syncSpin = () => {
            if (!spinBtn) return;
            spinBtn.setAttribute('aria-pressed', String(spin));
            spinBtn.classList.toggle('on', spin);
        };
        $$('.gl-btn', sec).forEach(b => b.addEventListener('click', () => {
            const act = b.dataset.act;
            if (act === 'me') { visitor ? focusOn(visitor) : toast('Your location is not found yet'); }
            else if (act === 'hamdi') focusOn(HOME_GEO);
            else if (act === 'both') focusOn(visitor ? midpoint(visitor, HOME_GEO) : HOME_GEO, 2000);
            else if (act === 'spin') { spin = !spin; syncSpin(); }
            else if (act === 'gps') gps();
        }));

        readRGB(); size(); syncSpin(); renderCard();
        window.addEventListener('resize', size);
        window.addEventListener('fx-theme', readRGB);
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(en => {
                visible = en[0].isIntersecting;
                if (visible) { seen = true; size(); playIntro(); }
            }, { threshold: 0.2 }).observe(sec);
        } else { visible = seen = true; }
        requestAnimationFrame(draw);

        // Tafuta mahali pa mgeni
        let cached = null;
        try { cached = JSON.parse(sessionStorage.getItem('fxGeo')); } catch (e) { /* ignore */ }
        if (cached && Number.isFinite(cached.lat) && Number.isFinite(cached.lon)) {
            setVisitor({ lat: cached.lat, lon: cached.lon, city: clean(cached.city), country: clean(cached.country), precise: !!cached.precise });
        } else {
            setStatus('search');
            lookupIP().then(v => {
                if (!v) { setStatus('fail'); return; }
                setVisitor(v);
                afterBoot(() => toast('Welcome! Looks like you are visiting from ' + where(v)));
            });
        }
    }

    /* ---------------- 19. Toolkit: filter + mchoro wa Frontend → Backend → Database ---------------- */
    function toolkit() {
        const sec = $('#toolkit');
        const grid = sec && $('.toolkit-grid', sec);
        if (!grid) return;
        const groups = $$('.tool-group', grid);
        const tabs = $$('.stack-filter button', sec);
        const nodes = $$('.flow-node', sec);
        let cur = 'all';
        const apply = cat => {
            cur = cat;
            tabs.forEach(b => {
                const on = b.dataset.cat === cat;
                b.classList.toggle('on', on);
                b.setAttribute('aria-pressed', String(on));
            });
            nodes.forEach(n => {
                const on = n.dataset.cat === cat;
                n.classList.toggle('active', on);
                n.setAttribute('aria-pressed', String(on));
            });
            grid.classList.toggle('is-filtered', cat !== 'all');
            groups.forEach(g => {
                const show = cat === 'all' || g.dataset.cat === cat;
                if (show && g.hidden) {
                    g.hidden = false;
                    if (!reduce && g.animate) {
                        g.animate([{ opacity: 0, transform: 'translateY(16px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' });
                    }
                } else if (!show) {
                    g.hidden = true;
                }
            });
        };
        tabs.forEach(b => b.addEventListener('click', () => apply(b.dataset.cat)));
        nodes.forEach(n => n.addEventListener('click', () => apply(cur === n.dataset.cat ? 'all' : n.dataset.cat)));
    }

    /* ---------------- 17. Console greeting + theme restore ---------------- */
    function consoleArt() {
        console.log('%c<Hamdi/>', 'color:#19f5c1;font:700 22px monospace;text-shadow:0 0 8px #19f5c1');
        console.log('%cLike poking around in the code? Welcome! Try Ctrl+K, ? or the Konami code.', 'color:#8be9fd;font:13px monospace');
    }
    function restoreTheme() {
        try {
            const t = localStorage.getItem('fxTheme');
            if (t && THEMES[t]) setTheme(t);
        } catch (e) { /* ignore */ }
    }

    /* ---------------- Init ---------------- */
    ready(() => {
        safe('theme', restoreTheme);
        safe('console', consoleArt);
        safe('boot', boot);
        safe('scanlines', () => {
            const s = doc.createElement('div');
            s.className = 'fx-scanlines';
            s.setAttribute('aria-hidden', 'true');
            doc.body.appendChild(s);
        });
        safe('floaters', floaters);
        safe('gutter', gutter);
        safe('hud', hud);
        safe('palette', palette);
        safe('interactive', interactive);
        safe('scanBeams', scanBeams);
        safe('glitch', glitch);
        safe('scrambles', scrambles);
        safe('bits', bits);
        safe('terminal', terminal);
        safe('konami', konami);
        safe('help', help);
        safe('keys', keys);
        safe('stats', stats);
        safe('constellation', constellation);
        safe('editor', editor);
        safe('globe', globe);
        safe('toolkit', toolkit);
    });
})();
