/* =====================================================================
   ROBO - msaidizi anayekaribisha wageni na kuelezea huduma za Hamdi
   Faili huru: haibadilishi HTML/CSS/JS yako yoyote.
   Inajiwekea CSS yake yenyewe na kuunda robot kwa JavaScript.
   ===================================================================== */
(function roboTour() {
    if (document.getElementById('az-bot')) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    /* ---------- Lugha (SW / EN) ---------- */
    let lang = 'sw';
    try { lang = sessionStorage.getItem('az-bot-lang') || 'sw'; } catch (e) {}

    const UI = {
        sw: { next: 'Ifuatayo ▶', start: '▶ Anza ziara', replay: 'Rudia ↺', close: 'Funga', other: 'EN' },
        en: { next: 'Next ▶', start: '▶ Start tour', replay: 'Replay ↺', close: 'Close', other: 'SW' }
    };

    function greeting() {
        const h = new Date().getHours();
        if (lang === 'sw') return h < 12 ? 'Habari za asubuhi' : h < 16 ? 'Habari za mchana' : h < 19 ? 'Habari za jioni' : 'Habari za usiku';
        return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    }

    /* ---------- Hatua za ziara ---------- */
    const $all = sel => document.querySelectorAll(sel);
    const nth = (sel, n) => () => $all(sel)[n] || null;
    const one = sel => () => document.querySelector(sel);

    const steps = [
        {
            color: '#00ff9c', pos: { x: 'center', y: 'mid' }, mood: 'happy', target: null,
            symbols: ['👋', '✨', '★', '+'],
            title: { sw: '// Karibu', en: '// Welcome' },
            text: () => lang === 'sw'
                ? greeting() + '! 👋 Karibu kwenye website ya Hamdi. Mimi ni Robo, msaidizi wake. Nakuonyesha anachokifanya, tufuatane!'
                : greeting() + '! 👋 Welcome to Hamdi\'s website. I\'m Robo, his assistant. Let me show you what he does, follow me!'
        },
        {
            color: '#00c8ff', pos: { x: 'right', y: 'mid' }, mood: 'happy', target: one('.about-content'),
            symbols: ['👨‍💻', '{ }', '</>', '✦'],
            title: { sw: '// Hamdi ni nani?', en: '// Who is Hamdi?' },
            text: () => lang === 'sw'
                ? 'Hamdi ni Web & App Developer mbunifu. Anajenga websites na apps za simu zinazopendeza, zinazofaa kila ukubwa wa skrini na rahisi kutumia.'
                : 'Hamdi is a creative Web & App Developer. He builds good-looking websites and mobile apps that fit every screen and are easy to use.'
        },
        {
            color: '#00ff9c', pos: { x: 'left', y: 'bottom' }, mood: 'happy', target: nth('.services-box', 0),
            symbols: ['</>', '{ }', '<div>', 'CSS', 'JS', '#'],
            title: { sw: '// 01 Web Development', en: '// 01 Web Development' },
            text: () => lang === 'sw'
                ? 'Websites za kisasa na za haraka, zenye backend imara, zinazofaa kila skrini: simu, tablet na kompyuta. Pia anarekebisha websites zenye matatizo.'
                : 'Modern, fast websites with a solid backend, built to fit every screen: phone, tablet and desktop. He also fixes websites that have problems.'
        },
        {
            color: '#00c8ff', pos: { x: 'right', y: 'top' }, mood: 'happy', target: nth('.services-box', 1),
            symbols: ['📱', 'Flutter', 'Dart', '▶', '◆'],
            title: { sw: '// 02 App Development', en: '// 02 App Development' },
            text: () => lang === 'sw'
                ? 'Apps za simu kwa Flutter na Dart. Code moja tu inatengeneza app ya Android na iOS, unaokoa muda na gharama.'
                : 'Mobile apps with Flutter and Dart. One codebase gives you both an Android and an iOS app, saving time and cost.'
        },
        {
            color: '#ff4fd8', pos: { x: 'left', y: 'mid' }, mood: 'happy', target: nth('.services-box', 2),
            symbols: ['🎨', '✏️', '◆', '●', '▲', '★'],
            title: { sw: '// 03 Graphic Design', en: '// 03 Graphic Design' },
            text: () => lang === 'sw'
                ? 'Logo, mabango (posters) na muonekano wa brand unaokumbukwa na watu.'
                : 'Logos, posters and a brand look that people remember.'
        },
        {
            color: '#ffb84d', pos: { x: 'right', y: 'mid' }, mood: 'happy', target: nth('.services-box', 3),
            symbols: ['📈', '📣', '❤', '★', '↗'],
            title: { sw: '// 04 Digital Marketing', en: '// 04 Digital Marketing' },
            text: () => lang === 'sw'
                ? 'Kukuza uwepo wako mtandaoni na kuwafikia wateja wengi zaidi kupitia social media, kuongeza uelewa na kupata leads.'
                : 'Grow your online presence and reach more customers through social media, awareness and leads.'
        },
        {
            color: '#a78bff', pos: { x: 'left', y: 'top' }, mood: 'happy', target: one('#toolkit .section-head'),
            symbols: ['PHP', 'Py', 'SQL', 'Git', 'API', 'JS', '{ }'],
            title: { sw: '// Tools & Teknolojia', en: '// Tools & Technology' },
            text: () => lang === 'sw'
                ? 'Frontend: HTML5, CSS3, JavaScript na Bootstrap. Backend: PHP, Python, Django, REST APIs na Authentication. Database: SQL, MySQL na PostgreSQL. Pamoja na Git na GitHub.'
                : 'Frontend: HTML5, CSS3, JavaScript and Bootstrap. Backend: PHP, Python, Django, REST APIs and Authentication. Databases: SQL, MySQL and PostgreSQL. Plus Git and GitHub.'
        },
        {
            color: '#5cffb0', pos: { x: 'right', y: 'top' }, mood: 'happy', target: one('.process-steps'),
            symbols: ['💡', '🎨', '⚙️', '🚀', '1', '2', '3', '4'],
            title: { sw: '// Jinsi anavyofanya kazi', en: '// How he works' },
            text: () => lang === 'sw'
                ? 'Hatua nne: kuelewa wazo lako, kubuni muonekano, kujenga na kujaribu, kisha kuzindua na kukusaidia baadaye.'
                : 'Four steps: understand your idea, design the look, build and test, then launch and support you afterwards.'
        },
        {
            color: '#4dd2ff', pos: { x: 'left', y: 'bottom' }, mood: 'happy', target: one('.portfolio-container'),
            symbols: ['🌐', '📱', '✨', '◆'],
            title: { sw: '// Kazi zake', en: '// His work' },
            text: () => lang === 'sw'
                ? 'Hizi ni baadhi ya kazi: Business Website, Landing Page na Mobile App. Mawazo yanayogeuzwa kuwa code.'
                : 'Some of his work: a Business Website, a Landing Page and a Mobile App. Ideas brought to life through code.'
        },
        {
            color: '#ff5c8a', pos: { x: 'left', y: 'mid' }, mood: 'heart', target: one('#contact-form') || one('.contact form'),
            symbols: ['💬', '📞', '✉️', '❤'],
            title: { sw: '// Wasiliana naye', en: '// Get in touch' },
            confetti: true,
            text: () => lang === 'sw'
                ? 'Una wazo? Jaza fomu hii, itafungua WhatsApp na ujumbe wako ukiwa tayari. Karibu tujenge kitu cha ajabu pamoja! 🎉'
                : 'Have an idea? Fill in this form, it opens WhatsApp with your message ready. Let\'s build something amazing together! 🎉'
        }
    ];
    const LAST = steps.length - 1;

    /* ---------- CSS ---------- */
    const css = `
    #az-bot{--c:#00ff9c;--bw:min(285px,calc(100vw - 28px));position:fixed;left:0;top:0;z-index:9998;width:78px;height:98px;pointer-events:none;font-family:'Poppins','Segoe UI',sans-serif;will-change:transform;transition:transform 1.25s cubic-bezier(.45,.05,.2,1)}
    #az-bot.instant{transition:none}
    #az-bot *{box-sizing:border-box}
    .az-body{position:absolute;inset:0;pointer-events:auto;cursor:pointer;filter:drop-shadow(0 0 12px var(--c));animation:az-float 3.2s ease-in-out infinite;-webkit-tap-highlight-color:transparent;transition:filter .5s}
    .az-body::before{content:'';position:absolute;left:50%;top:44%;width:92px;height:92px;margin:-46px 0 0 -46px;border-radius:50%;border:2px solid var(--c);opacity:0;animation:az-ring 2.6s ease-out infinite;pointer-events:none}
    #az-bot.busy .az-body::before{animation:none}
    .az-body:hover{filter:drop-shadow(0 0 20px var(--c)) brightness(1.15)}
    .az-body svg{width:100%;height:100%;overflow:visible;transition:transform .6s cubic-bezier(.3,1.4,.5,1)}
    .c-fill{fill:var(--c);transition:fill .6s}
    .c-stroke{stroke:var(--c);transition:stroke .6s}
    .az-eye{transform-box:fill-box;transform-origin:center;animation:az-blink 4.5s infinite}
    .az-e-happy,.az-e-heart{display:none}
    #az-bot[data-mood=happy] .az-e-normal,#az-bot[data-mood=heart] .az-e-normal{display:none}
    #az-bot[data-mood=happy] .az-e-happy{display:inline}
    #az-bot[data-mood=heart] .az-e-heart{display:inline;animation:az-beat .7s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
    .az-dot-a{animation:az-pulse 1.3s ease-in-out infinite}
    .az-arm{transform-box:fill-box;transform-origin:top center}
    .az-flame{transform-box:fill-box;transform-origin:top center;opacity:.5;animation:az-flame .18s ease-in-out infinite alternate}
    #az-bot.flying .az-flame{opacity:1;transform:scaleY(1.7)}
    #az-bot.waving .az-arm-r{animation:az-wave .55s ease-in-out 5}
    #az-bot.talking .az-arm-l{animation:az-talk .5s ease-in-out infinite alternate}
    #az-bot.talking .az-arm-r{animation:az-talk .5s ease-in-out infinite alternate-reverse}
    #az-bot.hop .az-body{animation:az-hop .8s cubic-bezier(.3,1.6,.5,1)}

    .az-bubble{position:absolute;width:var(--bw);padding:12px 14px 12px;border-radius:16px;background:rgba(5,11,20,.95);border:1px solid var(--c);color:#e9fff6;font-size:13px;line-height:1.55;box-shadow:0 0 22px color-mix(in srgb,var(--c) 35%,transparent),inset 0 0 18px rgba(255,255,255,.03);pointer-events:none;opacity:0;visibility:hidden;transform:translateY(8px) scale(.94);transition:opacity .35s,transform .35s,visibility .35s,border-color .6s,box-shadow .6s;backdrop-filter:blur(6px)}
    .az-bubble.show{visibility:visible}
    .az-bubble.ready{opacity:1;transform:none;pointer-events:auto}
    .az-bubble::after{content:'';position:absolute;width:12px;height:12px;background:#050b14;border:1px solid var(--c);transform:rotate(45deg);transition:border-color .6s}
    #az-bot[data-v=above] .az-bubble{bottom:calc(100% + 14px)}
    #az-bot[data-v=above] .az-bubble::after{bottom:-7px;border-top:0;border-left:0}
    #az-bot[data-v=below] .az-bubble{top:calc(100% + 14px)}
    #az-bot[data-v=below] .az-bubble::after{top:-7px;border-bottom:0;border-right:0}
    #az-bot[data-h=left] .az-bubble{left:0}
    #az-bot[data-h=left] .az-bubble::after{left:33px}
    #az-bot[data-h=right] .az-bubble{right:0}
    #az-bot[data-h=right] .az-bubble::after{right:33px}
    #az-bot[data-h=center] .az-bubble{left:50%;margin-left:calc(var(--bw) / -2)}
    #az-bot[data-h=center] .az-bubble::after{left:calc(50% - 6px)}

    .az-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
    .az-tag{font-family:'Fira Code',monospace;font-size:11px;font-weight:600;color:var(--c);letter-spacing:.3px;transition:color .6s}
    .az-ctl button{border:0;background:transparent;color:#9fe9ff;font-size:12px;cursor:pointer;padding:2px 6px;border-radius:6px;font-family:'Fira Code',monospace}
    .az-ctl button:hover{background:rgba(255,255,255,.1);color:#fff}
    .az-ctl .az-close{font-size:17px;line-height:1}
    .az-caret{display:inline-block;width:7px;height:13px;margin-left:2px;vertical-align:-2px;background:var(--c);animation:az-caret .8s steps(1) infinite}
    .az-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}
    .az-dots{display:flex;gap:4px;flex-wrap:wrap}
    .az-dots i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.2);cursor:pointer;transition:background .3s,transform .3s}
    .az-dots i.on{background:var(--c);transform:scale(1.3);box-shadow:0 0 8px var(--c)}
    .az-btns{display:flex;gap:6px}
    .az-btns button{border:1px solid var(--c);background:transparent;color:var(--c);font-size:11.5px;font-weight:600;padding:5px 10px;border-radius:999px;cursor:pointer;font-family:inherit;transition:background .2s,color .2s}
    .az-btns button:hover{background:var(--c);color:#050b14}
    .az-btns button[disabled]{opacity:.3;pointer-events:none}
    .az-progress{height:2px;margin-top:10px;background:rgba(255,255,255,.08);border-radius:2px;overflow:hidden}
    .az-progress i{display:block;height:100%;width:0;background:var(--c)}

    .az-hl{position:fixed;z-index:9996;display:none;pointer-events:none;border-radius:18px;border:2px solid var(--hc,#00ff9c);box-shadow:0 0 0 4px color-mix(in srgb,var(--hc,#00ff9c) 15%,transparent),0 0 28px color-mix(in srgb,var(--hc,#00ff9c) 55%,transparent),inset 0 0 22px color-mix(in srgb,var(--hc,#00ff9c) 18%,transparent);animation:az-hl-in .5s cubic-bezier(.2,1.3,.4,1)}
    .az-hl::after{content:'';position:absolute;left:0;right:0;height:3px;top:0;background:linear-gradient(90deg,transparent,var(--hc,#00ff9c),transparent);box-shadow:0 0 12px var(--hc,#00ff9c);animation:az-scan 1.8s ease-in-out infinite}
    .az-hl-chip{position:absolute;left:14px;top:-13px;padding:2px 10px;border-radius:999px;background:#050b14;border:1px solid var(--hc,#00ff9c);color:var(--hc,#00ff9c);font:600 11px 'Fira Code',monospace;white-space:nowrap}

    .az-p{position:fixed;z-index:9999;pointer-events:none;font:600 14px 'Fira Code',monospace;white-space:nowrap;will-change:transform,opacity}
    .az-trail{position:fixed;z-index:9997;pointer-events:none;width:9px;height:9px;border-radius:50%;will-change:transform,opacity}

    /* ---- Robo anashika card: kamba za nishati + clamp ---- */
    .az-tether{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:9997;pointer-events:none;display:none;overflow:visible}
    .az-rope-glow{fill:none;stroke:var(--hc,#00ff9c);stroke-width:8;stroke-linecap:round;opacity:.38;filter:drop-shadow(0 0 6px var(--hc,#00ff9c))}
    .az-rope{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-dasharray:3 9;animation:az-flow .5s linear infinite;filter:drop-shadow(0 0 3px var(--hc,#00ff9c))}
    .az-clamp-core{fill:#050b14;stroke:var(--hc,#00ff9c);stroke-width:2.5}
    .az-clamp-dot{fill:var(--hc,#00ff9c)}
    .az-clamp-ring{fill:none;stroke:var(--hc,#00ff9c);stroke-width:1.5;transform-box:fill-box;transform-origin:center;animation:az-clamp 1.2s ease-out infinite}
    #az-bot.holding .az-arm-l,#az-bot.holding.talking .az-arm-l{animation:az-hold-l 1.1s ease-in-out infinite alternate}
    #az-bot.holding .az-arm-r,#az-bot.holding.talking .az-arm-r{animation:az-hold-r 1.1s ease-in-out infinite alternate}

    /* ---- Maneno yanayojiandika: decode + pop + keywords zinazong'aa ---- */
    .az-w{display:inline-block}
    .az-ch{position:relative;display:inline-block;color:transparent}
    .az-ch .az-g{position:absolute;left:0;right:0;top:0;text-align:center;font:600 .92em 'Fira Code',monospace;color:var(--c);text-shadow:0 0 9px var(--c);opacity:.95}
    .az-ch.on{color:#e9fff6;animation:az-pop .55s cubic-bezier(.2,1.6,.4,1)}
    .az-kw .az-ch.on{color:var(--c);font-weight:600;text-shadow:0 0 10px var(--c)}
    .az-bubble::before{content:'';position:absolute;left:14px;right:14px;top:-1px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,var(--c),#fff,var(--c),transparent);background-size:200% 100%;opacity:0;transition:opacity .3s}
    .az-bubble.typing::before{opacity:1;animation:az-stream 1s linear infinite}

    @keyframes az-flow{to{stroke-dashoffset:-24}}
    @keyframes az-clamp{0%{transform:scale(.6);opacity:.9}100%{transform:scale(2.1);opacity:0}}
    @keyframes az-hold-l{0%{transform:rotate(38deg)}100%{transform:rotate(50deg)}}
    @keyframes az-hold-r{0%{transform:rotate(-38deg)}100%{transform:rotate(-50deg)}}
    @keyframes az-pop{0%{transform:translateY(-6px) scale(1.8);color:#fff;text-shadow:0 0 14px var(--c)}100%{transform:none}}
    @keyframes az-stream{0%{background-position:200% 0}100%{background-position:-200% 0}}
    /* ====== TEKNOLOJIA YA BAADAYE ====== */
    .az-fx{position:absolute;inset:0;pointer-events:none}
    .az-fxtop{perspective:520px}
    .az-prog{position:absolute;left:-41px;top:-31px;width:160px;height:160px;opacity:0;transition:opacity .5s;overflow:visible}
    #az-bot.busy .az-prog{opacity:1}
    .az-prog circle{fill:none}
    .az-prog-track{stroke:rgba(255,255,255,.08);stroke-width:2.5}
    .az-prog-arc{stroke:var(--c);stroke-width:2.5;stroke-linecap:round;stroke-dasharray:465;stroke-dashoffset:465;transition:stroke-dashoffset 1s cubic-bezier(.4,0,.2,1),stroke .6s;filter:drop-shadow(0 0 5px var(--c))}
    .az-prog-ticks{stroke:var(--c);stroke-width:3;stroke-dasharray:1.2 8.6;opacity:.4;transform-origin:80px 80px;animation:az-spin 40s linear infinite;transition:stroke .6s}
    .az-pad{position:absolute;left:50%;top:86px;width:120px;height:28px;margin-left:-60px;border-radius:50%;border:1.5px solid var(--c);background:radial-gradient(ellipse at center,color-mix(in srgb,var(--c) 42%,transparent),transparent 72%);box-shadow:0 0 18px var(--c),inset 0 0 14px color-mix(in srgb,var(--c) 40%,transparent);opacity:.7;transition:border-color .6s,box-shadow .6s,opacity .4s}
    .az-pad::before,.az-pad::after{content:'';position:absolute;inset:0;border-radius:50%;border:1px solid var(--c);animation:az-ripple 2.2s ease-out infinite}
    .az-pad::after{animation-delay:1.1s}
    .az-cone{position:absolute;left:50%;top:86px;width:64px;height:26px;margin-left:-32px;background:linear-gradient(to bottom,transparent,color-mix(in srgb,var(--c) 55%,transparent));clip-path:polygon(28% 0,72% 0,100% 100%,0 100%);opacity:.6}
    .az-halo{position:absolute;left:calc(50% - 66px);top:calc(62% - 66px);width:132px;height:132px;border-radius:50%;border:1.5px dashed var(--c);opacity:.5;animation:az-halo 10s linear infinite;transition:border-color .6s,opacity .4s}
    .az-halo::before{content:'';position:absolute;top:-4.5px;left:calc(50% - 4.5px);width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 12px 3px var(--c)}
    .az-halo2{left:calc(50% - 50px);top:calc(62% - 50px);width:100px;height:100px;border:1px solid #00c8ff;opacity:.4;animation:az-halo2 7s linear infinite}
    .az-halo2::before{background:#00c8ff;box-shadow:0 0 12px 3px #00c8ff;width:7px;height:7px;top:-3.5px;left:calc(50% - 3.5px)}
    #az-bot.near .az-halo{opacity:.95}
    #az-bot.near .az-halo2{opacity:.85}
    #az-bot.near .az-pad{opacity:1}
    .az-scanline{position:absolute;left:-16px;right:-16px;top:0;height:3px;background:linear-gradient(90deg,transparent,var(--c),#fff,var(--c),transparent);box-shadow:0 0 14px var(--c);opacity:0}
    .az-scanline.go{animation:az-sweep 1.1s ease-in-out 2}
    .az-aw{transform-box:fill-box;transform-origin:center;opacity:0;animation:az-aw 2s ease-out infinite}
    .az-aw2{animation-delay:1s}
    .az-reactor{transform-box:fill-box;transform-origin:center;animation:az-spin 4s linear infinite}
    #az-bot.busy .az-reactor{animation-duration:1.6s}
    .az-wf{display:none}
    #az-bot.talking .az-mouth{display:none}
    #az-bot.talking .az-wf{display:inline}
    .az-wf rect{transform-box:fill-box;transform-origin:center;animation:az-eq .42s ease-in-out infinite alternate}
    .az-wf rect:nth-child(2n){animation-duration:.31s}
    .az-wf rect:nth-child(3n){animation-duration:.55s}
    .az-wf rect:nth-child(odd){animation-delay:-.2s}
    #az-bot.glitch .az-body svg{animation:az-glitch .4s steps(2,end) 1}
    .az-tele{position:absolute;top:-4px;min-width:122px;padding:5px 8px;border:1px solid var(--c);border-radius:8px;background:rgba(5,11,20,.84);color:var(--c);font:500 10px/1.5 'Fira Code',monospace;white-space:nowrap;opacity:0;transform:translateX(-6px);transition:opacity .3s,transform .3s,border-color .6s,color .6s;box-shadow:0 0 14px color-mix(in srgb,var(--c) 30%,transparent);pointer-events:none}
    .az-tele.on{opacity:.95;transform:none}
    #az-bot[data-h=right] .az-tele{right:96px}
    #az-bot[data-h=left] .az-tele,#az-bot[data-h=center] .az-tele{left:96px}
    .az-beam{fill:var(--hc,#00ff9c);opacity:0}
    .az-beam-scan{stroke:#fff;stroke-width:2;opacity:0;filter:drop-shadow(0 0 5px var(--hc,#00ff9c))}
    .az-ctl .az-snd{font-size:13px}

    @keyframes az-spin{to{transform:rotate(360deg)}}
    @keyframes az-ripple{0%{transform:scale(.4);opacity:.85}100%{transform:scale(1.45);opacity:0}}
    @keyframes az-halo{from{transform:rotateX(74deg) rotateZ(0deg)}to{transform:rotateX(74deg) rotateZ(360deg)}}
    @keyframes az-halo2{from{transform:rotateX(64deg) rotateY(16deg) rotateZ(360deg)}to{transform:rotateX(64deg) rotateY(16deg) rotateZ(0deg)}}
    @keyframes az-sweep{0%{top:0;opacity:0}10%{opacity:1}90%{opacity:1}100%{top:calc(100% - 3px);opacity:0}}
    @keyframes az-aw{0%{transform:scale(1);opacity:.85}100%{transform:scale(4.6);opacity:0}}
    @keyframes az-eq{0%{transform:scaleY(.25)}100%{transform:scaleY(1.55)}}
    @keyframes az-glitch{0%{transform:none}20%{transform:translate(-3px,1px) skewX(6deg);filter:drop-shadow(3px 0 #ff2b6a) drop-shadow(-3px 0 #00e5ff)}40%{transform:translate(3px,-1px) skewX(-5deg);filter:drop-shadow(-3px 0 #ff2b6a) drop-shadow(3px 0 #00e5ff)}60%{transform:translate(-2px,0);filter:drop-shadow(2px 0 #ff2b6a) drop-shadow(-2px 0 #00e5ff);clip-path:inset(32% 0 38% 0)}80%{transform:translate(2px,1px);clip-path:none}100%{transform:none;filter:none}}
    @media (max-width:600px){
        .az-fx{transform:scale(.8)}
        .az-tele{font-size:9px;min-width:104px}
        #az-bot[data-h=right] .az-tele{right:74px}
        #az-bot[data-h=left] .az-tele,#az-bot[data-h=center] .az-tele{left:74px}
    }
    @keyframes az-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
    @keyframes az-hop{0%{transform:translateY(0)}35%{transform:translateY(-34px) rotate(-8deg)}70%{transform:translateY(0) rotate(4deg)}100%{transform:translateY(0)}}
    @keyframes az-ring{0%{transform:scale(.55);opacity:.55}100%{transform:scale(1.5);opacity:0}}
    @keyframes az-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
    @keyframes az-wave{0%,100%{transform:rotate(0)}50%{transform:rotate(-65deg)}}
    @keyframes az-talk{0%{transform:rotate(0)}100%{transform:rotate(-22deg)}}
    @keyframes az-pulse{0%,100%{opacity:1}50%{opacity:.25}}
    @keyframes az-beat{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}
    @keyframes az-flame{0%{transform:scaleY(.8)}100%{transform:scaleY(1.2)}}
    @keyframes az-caret{50%{opacity:0}}
    @keyframes az-scan{0%{top:0;opacity:0}15%{opacity:1}85%{opacity:1}100%{top:calc(100% - 3px);opacity:0}}
    @keyframes az-hl-in{0%{opacity:0;transform:scale(1.06)}100%{opacity:1;transform:none}}

    @media (max-width:600px){
        #az-bot{width:62px;height:78px}
        .az-bubble{font-size:12px;padding:10px 12px}
        #az-bot[data-h=left] .az-bubble::after{left:26px}
        #az-bot[data-h=right] .az-bubble::after{right:26px}
    }
    @media (prefers-reduced-motion:reduce){
        #az-bot,.az-body,.az-body::before,.az-eye,.az-dot-a,.az-flame,.az-caret,.az-hl,.az-hl::after,.az-rope,.az-clamp-ring,.az-ch.on,.az-bubble.typing::before,#az-bot.holding .az-arm,.az-halo,.az-aw,.az-reactor,.az-pad::before,.az-pad::after,.az-wf rect,.az-scanline,.az-prog-ticks,#az-bot.glitch .az-body svg{animation:none!important;transition:none!important}
    }`;
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    /* ---------- Muundo wa robot na bubble ---------- */
    const wrap = document.createElement('div');
    wrap.id = 'az-bot';
    wrap.dataset.mood = 'normal';
    wrap.dataset.h = 'left';
    wrap.dataset.v = 'above';
    wrap.innerHTML = `
        <div class="az-fx">
            <svg class="az-prog" viewBox="0 0 160 160"><circle class="az-prog-track" cx="80" cy="80" r="74"/><circle class="az-prog-arc" cx="80" cy="80" r="74" transform="rotate(-90 80 80)"/><circle class="az-prog-ticks" cx="80" cy="80" r="79"/></svg>
            <i class="az-cone"></i><i class="az-pad"></i>
        </div>
        <div class="az-body" role="button" tabindex="0" aria-label="Robo">
            <svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
                <g class="az-flame"><path d="M32 89 Q40 114 48 89Z" fill="#ffb84d"/><path d="M36 89 Q40 105 44 89Z" fill="#fff3b0"/></g>
                <line x1="40" y1="6" x2="40" y2="16" class="c-stroke" stroke-width="2"/>
                <circle class="az-dot-a c-fill" cx="40" cy="5" r="4"/>
                <circle class="az-aw c-stroke" cx="40" cy="5" r="4" fill="none" stroke-width="1.4"/>
                <circle class="az-aw az-aw2 c-stroke" cx="40" cy="5" r="4" fill="none" stroke-width="1.4"/>
                <rect x="12" y="16" width="56" height="40" rx="12" fill="#0b1a2b" class="c-stroke" stroke-width="2"/>
                <rect x="18" y="24" width="44" height="24" rx="8" fill="#050b14"/>
                <g class="az-e-normal">
                    <ellipse class="az-eye c-fill" id="az-eye-l" cx="30" cy="36" rx="5" ry="6"/>
                    <ellipse class="az-eye c-fill" id="az-eye-r" cx="50" cy="36" rx="5" ry="6"/>
                </g>
                <g class="az-e-happy">
                    <path d="M24 39 Q30 29 36 39" class="c-stroke" stroke-width="3.2" fill="none" stroke-linecap="round"/>
                    <path d="M44 39 Q50 29 56 39" class="c-stroke" stroke-width="3.2" fill="none" stroke-linecap="round"/>
                </g>
                <g class="az-e-heart">
                    <path transform="translate(30 36) scale(1.3)" d="M0 4 C-6 -2 -3 -7 0 -3 C3 -7 6 -2 0 4Z" fill="#ff5c8a"/>
                    <path transform="translate(50 36) scale(1.3)" d="M0 4 C-6 -2 -3 -7 0 -3 C3 -7 6 -2 0 4Z" fill="#ff5c8a"/>
                </g>
                <path d="M33 44 Q40 50 47 44" class="c-stroke az-mouth" stroke-width="2" fill="none" stroke-linecap="round"/>
                <g class="az-wf"><rect class="c-fill" x="29.5" y="41" width="2.2" height="6" rx="1.1"/><rect class="c-fill" x="33" y="41" width="2.2" height="6" rx="1.1"/><rect class="c-fill" x="36.5" y="41" width="2.2" height="6" rx="1.1"/><rect class="c-fill" x="40" y="41" width="2.2" height="6" rx="1.1"/><rect class="c-fill" x="43.5" y="41" width="2.2" height="6" rx="1.1"/><rect class="c-fill" x="47" y="41" width="2.2" height="6" rx="1.1"/><rect class="c-fill" x="50.5" y="41" width="2.2" height="6" rx="1.1"/></g>
                <rect x="20" y="58" width="40" height="30" rx="9" fill="#0b1a2b" stroke="#00c8ff" stroke-width="2"/>
                <circle cx="40" cy="73" r="5" fill="none" class="c-stroke" stroke-width="2"/>
                <circle class="az-dot-a c-fill" cx="40" cy="73" r="2"/>
                <circle class="az-reactor c-stroke" cx="40" cy="73" r="8.6" fill="none" stroke-width="1.6" stroke-dasharray="4 3.4"/>
                <rect class="az-arm az-arm-l" x="10" y="60" width="8" height="22" rx="4" fill="#00c8ff"/>
                <rect class="az-arm az-arm-r" x="62" y="60" width="8" height="22" rx="4" fill="#00c8ff"/>
            </svg>
        </div>
        <div class="az-fx az-fxtop"><i class="az-halo"></i><i class="az-halo az-halo2"></i><span class="az-scanline"></span></div>
        <div class="az-tele"></div>
        <div class="az-bubble">
            <div class="az-head">
                <span class="az-tag"></span>
                <span class="az-ctl"><button class="az-snd" type="button"></button><button class="az-lang" type="button"></button><button class="az-close" type="button" aria-label="Close">&times;</button></span>
            </div>
            <div class="az-msg"><span class="az-text"></span><i class="az-caret"></i></div>
            <div class="az-foot"><div class="az-dots"></div><div class="az-btns"><button class="az-prev" type="button">◀</button><button class="az-next" type="button"></button></div></div>
            <div class="az-progress"><i></i></div>
        </div>`;
    document.body.appendChild(wrap);

    const hl = document.createElement('div');
    hl.className = 'az-hl';
    hl.innerHTML = '<span class="az-hl-chip"></span>';
    document.body.appendChild(hl);

    const tether = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    tether.setAttribute('class', 'az-tether');
    tether.innerHTML = '<polygon class="az-beam"/><line class="az-beam-scan"/>' + [0, 1].map(() =>
        '<path class="az-rope-glow"/><path class="az-rope"/>' +
        '<g class="az-clamp"><circle class="az-clamp-ring" r="10"/><circle class="az-clamp-core" r="5.5"/><circle class="az-clamp-dot" r="2"/></g>'
    ).join('');
    document.body.appendChild(tether);
    const beam = tether.querySelector('.az-beam');
    const beamScan = tether.querySelector('.az-beam-scan');
    const ropes = [0, 1].map(i => ({
        glow: tether.querySelectorAll('.az-rope-glow')[i],
        line: tether.querySelectorAll('.az-rope')[i],
        clamp: tether.querySelectorAll('.az-clamp')[i]
    }));

    const body = wrap.querySelector('.az-body');
    const svg = wrap.querySelector('svg');
    const bubble = wrap.querySelector('.az-bubble');
    const tagEl = wrap.querySelector('.az-tag');
    const textEl = wrap.querySelector('.az-text');
    const caret = wrap.querySelector('.az-caret');
    const dotsEl = wrap.querySelector('.az-dots');
    const prevBtn = wrap.querySelector('.az-prev');
    const nextBtn = wrap.querySelector('.az-next');
    const langBtn = wrap.querySelector('.az-lang');
    const closeBtn = wrap.querySelector('.az-close');
    const progress = wrap.querySelector('.az-progress i');
    const hlChip = hl.querySelector('.az-hl-chip');
    const sndBtn = wrap.querySelector('.az-snd');
    const teleEl = wrap.querySelector('.az-tele');
    const progArc = wrap.querySelector('.az-prog-arc');
    const scanEl = wrap.querySelector('.az-scanline');
    const eyeL = wrap.querySelector('#az-eye-l');
    const eyeR = wrap.querySelector('#az-eye-r');

    steps.forEach((_, i) => {
        const d = document.createElement('i');
        d.addEventListener('click', () => { auto = false; stopProgress(); play(i); });
        dotsEl.appendChild(d);
    });

    /* ---------- Hali ---------- */
    let run = 0;           // kila hatua mpya inafuta ya zamani
    let current = -1;
    let auto = true;       // ziara inaendelea yenyewe
    let active = false;    // ziara/bubble iko wazi
    let cur = { x: -200, y: 200 };
    let curColor = '#00ff9c';
    let trailTimer = null;
    let hlEl = null;

    const wait = (ms, id) => new Promise(res => setTimeout(() => res(id === run), ms));
    const pick = a => a[Math.floor(Math.random() * a.length)];

    /* ---------- Nafasi na harakati ---------- */
    function coords(p) {
        const w = wrap.offsetWidth, h = wrap.offsetHeight, W = window.innerWidth, H = window.innerHeight;
        const x = p.x === 'left' ? 14 : p.x === 'right' ? W - w - 14 : (W - w) / 2;
        const y = p.y === 'bottom' ? H - h - 18 : p.y === 'top' ? 88 : (H - h) / 2;
        return { x, y };
    }

    function setPos(p, instant) {
        const c = coords(p);
        wrap.dataset.h = p.x;
        wrap.dataset.v = p.y === 'top' ? 'below' : 'above';
        if (instant || reduce) wrap.classList.add('instant');
        const dx = c.x - cur.x;
        svg.style.transform = reduce ? '' : 'rotate(' + Math.max(-16, Math.min(16, dx / 18)) + 'deg)';
        wrap.style.transform = 'translate(' + c.x + 'px,' + c.y + 'px)';
        cur = c;
        if (instant || reduce) {
            void wrap.offsetWidth;
            wrap.classList.remove('instant');
        }
    }

    const HOME = { x: 'left', y: 'bottom' };
    let curPos = HOME;
    function moveTo(p, instant) { curPos = p; setPos(p, instant); }

    function setMood(m) { wrap.dataset.mood = m; }
    function wave() {
        wrap.classList.remove('waving');
        void wrap.offsetWidth;
        wrap.classList.add('waving');
    }

    /* ---------- Effects: particles, trail, highlight ---------- */
    function burst(symbols, count, colors, power) {
        if (reduce) return;
        const r = body.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const P = power || 130;
        for (let i = 0; i < count; i++) {
            const el = document.createElement('span');
            el.className = 'az-p';
            el.textContent = pick(symbols);
            const col = Array.isArray(colors) ? pick(colors) : colors;
            el.style.left = cx + 'px';
            el.style.top = cy + 'px';
            el.style.color = col;
            el.style.fontSize = (11 + Math.random() * 12) + 'px';
            el.style.textShadow = '0 0 8px ' + col;
            document.body.appendChild(el);
            const a = Math.random() * Math.PI * 2;
            const d = P * (0.5 + Math.random());
            const dx = Math.cos(a) * d, dy = Math.sin(a) * d - P * 0.3;
            const rot = Math.random() * 360 - 180;
            el.animate([
                { transform: 'translate(-50%,-50%) scale(.3) rotate(0deg)', opacity: 1 },
                { transform: 'translate(calc(-50% + ' + dx + 'px),calc(-50% + ' + dy + 'px)) scale(1) rotate(' + rot / 2 + 'deg)', opacity: 1, offset: 0.55 },
                { transform: 'translate(calc(-50% + ' + dx * 1.1 + 'px),calc(-50% + ' + (dy + 70) + 'px)) scale(.6) rotate(' + rot + 'deg)', opacity: 0 }
            ], { duration: 1000 + Math.random() * 800, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => el.remove();
        }
    }

    function startTrail() {
        if (reduce || trailTimer) return;
        trailTimer = setInterval(() => {
            const r = body.getBoundingClientRect();
            const d = document.createElement('i');
            d.className = 'az-trail';
            d.style.left = (r.left + r.width / 2 - 4 + (Math.random() * 16 - 8)) + 'px';
            d.style.top = (r.top + r.height - 8) + 'px';
            d.style.background = curColor;
            d.style.boxShadow = '0 0 10px ' + curColor;
            document.body.appendChild(d);
            d.animate([
                { transform: 'translateY(0) scale(1)', opacity: .9 },
                { transform: 'translateY(26px) scale(.1)', opacity: 0 }
            ], { duration: 650, easing: 'ease-out' }).onfinish = () => d.remove();
        }, 45);
    }
    function stopTrail() { clearInterval(trailTimer); trailTimer = null; }

    function glide(el) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const top = r.height > vh - 220 ? r.top + window.scrollY - 110 : r.top + window.scrollY - (vh - r.height) / 2;
        window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    }

    function showHL(el, label, color) {
        if (!el) return;
        hlEl = el;
        hl.style.setProperty('--hc', color);
        hlChip.textContent = label;
        grab(el, color);
        hl.style.display = 'block';
        hl.style.animation = 'none';
        void hl.offsetWidth;
        hl.style.animation = '';
        (function follow() {
            if (hlEl !== el) return;
            const r = el.getBoundingClientRect();
            const pad = 8;
            hl.style.left = (r.left - pad) + 'px';
            hl.style.top = (r.top - pad) + 'px';
            hl.style.width = (r.width + pad * 2) + 'px';
            hl.style.height = (r.height + pad * 2) + 'px';
            requestAnimationFrame(follow);
        })();
    }
    function hideHL() { hlEl = null; hl.style.display = 'none'; release(); }

    /* ---------- Robo anashika card: kamba, clamp, card inaelea ---------- */
    let heldEl = null;
    let heldAnims = [];
    let grabT = 0, bootT = -99999;
    let sound = 0;   // 0 = kimya, 1 = sauti za sci-fi, 2 = sauti ya Robo (AI voice)
    try { sound = +sessionStorage.getItem('az-bot-snd') || 0; } catch (e) {}
    let ac = null;

    function sparkAt(x, y, color, n, spread) {
        if (reduce) return;
        for (let i = 0; i < n; i++) {
            const d = document.createElement('i');
            d.className = 'az-trail';
            d.style.cssText = 'left:' + (x - 3) + 'px;top:' + (y - 3) + 'px;width:6px;height:6px;background:' + color + ';box-shadow:0 0 8px ' + color;
            document.body.appendChild(d);
            const a = Math.random() * Math.PI * 2;
            const r = (spread || 30) * (0.4 + Math.random());
            d.animate([
                { transform: 'translate(0,0) scale(1)', opacity: 1 },
                { transform: 'translate(' + Math.cos(a) * r + 'px,' + (Math.sin(a) * r - 10) + 'px) scale(0)', opacity: 0 }
            ], { duration: 500 + Math.random() * 400, easing: 'ease-out' }).onfinish = () => d.remove();
        }
    }

    function handPoints() {
        const r = body.getBoundingClientRect();
        const sx = r.width / 80, sy = r.height / 100;
        // ncha za mikono wakati imeinuliwa
        return [{ x: r.left - 1 * sx, y: r.top + 76 * sy }, { x: r.left + 81 * sx, y: r.top + 76 * sy }];
    }

    function gripPoints(cr, rb) {
        const rcx = rb.left + rb.width / 2, rcy = rb.top + rb.height / 2;
        const bottom = [{ x: cr.left + cr.width * 0.25, y: cr.bottom }, { x: cr.left + cr.width * 0.75, y: cr.bottom }];
        if (rcy > cr.bottom || (rcx > cr.left && rcx < cr.right && rcy > cr.top)) return bottom;
        if (rcy < cr.top) return [{ x: cr.left + cr.width * 0.25, y: cr.top }, { x: cr.left + cr.width * 0.75, y: cr.top }];
        if (rcx < cr.left) return [{ x: cr.left, y: cr.top + cr.height * 0.25 }, { x: cr.left, y: cr.top + cr.height * 0.75 }];
        return [{ x: cr.right, y: cr.top + cr.height * 0.25 }, { x: cr.right, y: cr.top + cr.height * 0.75 }];
    }

    function lift(el) {
        if (reduce || !el.animate) return;
        const r = el.getBoundingClientRect();
        const big = r.height > 380 || r.width > window.innerWidth * 0.7;
        const amp = big ? 4 : 11;
        const sc = big ? 1 : 1.035;
        const rot = big ? 0 : 1.3;
        try {
            el.style.willChange = 'translate, scale, rotate';
            heldAnims.push(el.animate(
                [{ translate: '0 0', scale: '1', rotate: '0deg' }, { translate: '0 ' + (-amp) + 'px', scale: String(sc), rotate: (-rot) + 'deg' }],
                { duration: 520, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'forwards' }
            ));
            heldAnims.push(el.animate(
                [{ translate: '0 ' + (-amp) + 'px', scale: String(sc), rotate: (-rot) + 'deg' }, { translate: '0 ' + (-amp - 6) + 'px', scale: String(sc), rotate: rot + 'deg' }],
                { duration: 1500, delay: 520, easing: 'ease-in-out', iterations: Infinity, direction: 'alternate', fill: 'forwards' }
            ));
        } catch (e) {}
    }

    function grab(el, color) {
        release(true);
        heldEl = el;
        grabT = performance.now();
        sfx('clamp');
        tether.style.setProperty('--hc', color);
        tether.style.display = 'block';
        wrap.classList.add('holding');
        lift(el);

        const g0 = gripPoints(el.getBoundingClientRect(), body.getBoundingClientRect());
        g0.forEach(p => sparkAt(p.x, p.y, color, 7, 38));

        (function tick(now) {
            if (heldEl !== el) return;
            const cr = el.getBoundingClientRect();
            const h = handPoints();
            const g = gripPoints(cr, body.getBoundingClientRect());
            const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
            const straight = dist(h[0], g[0]) + dist(h[1], g[1]);
            const cross = dist(h[0], g[1]) + dist(h[1], g[0]);
            const pairs = straight <= cross ? [[h[0], g[0]], [h[1], g[1]]] : [[h[0], g[1]], [h[1], g[0]]];
            const sw = Math.sin(now / 260) * 7;
            // Macho ya Robo yanascan card kwa mwanga (sekunde ya kwanza)
            const age = performance.now() - grabT;
            if (age < 1700 && !reduce) {
                const rb = body.getBoundingClientRect();
                const eye = { x: rb.left + 40 * rb.width / 80, y: rb.top + 36 * rb.height / 100 };
                const e = facingEdge(cr, rb);
                const f = 1 - age / 1700;
                const p = (age % 650) / 650;
                const lp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
                const A = lp(eye, e[0], p), B = lp(eye, e[1], p);
                beam.setAttribute('points', eye.x + ',' + eye.y + ' ' + e[0].x + ',' + e[0].y + ' ' + e[1].x + ',' + e[1].y);
                beam.style.opacity = (0.3 * f).toFixed(3);
                beamScan.setAttribute('x1', A.x); beamScan.setAttribute('y1', A.y);
                beamScan.setAttribute('x2', B.x); beamScan.setAttribute('y2', B.y);
                beamScan.style.opacity = (0.9 * f).toFixed(3);
            } else {
                beam.style.opacity = 0;
                beamScan.style.opacity = 0;
            }
            pairs.forEach((pr, i) => {
                const a = pr[0], b = pr[1];
                const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + 26 + (i ? sw : -sw);
                const d = 'M' + a.x + ' ' + a.y + ' Q' + mx + ' ' + my + ' ' + b.x + ' ' + b.y;
                ropes[i].glow.setAttribute('d', d);
                ropes[i].line.setAttribute('d', d);
                ropes[i].clamp.setAttribute('transform', 'translate(' + b.x + ' ' + b.y + ')');
            });
            requestAnimationFrame(tick);
        })(performance.now());
    }

    function release(silent) {
        const el = heldEl;
        heldEl = null;
        tether.style.display = 'none';
        beam.style.opacity = 0;
        beamScan.style.opacity = 0;
        wrap.classList.remove('holding');
        heldAnims.forEach(a => { try { a.cancel(); } catch (e) {} });
        heldAnims = [];
        if (el) {
            el.style.willChange = '';
            if (!silent && !reduce && el.animate) {
                try {
                    el.animate([{ translate: '0 -9px' }, { translate: '0 0' }], { duration: 480, easing: 'cubic-bezier(.3,1.8,.5,1)' });
                } catch (e) {}
            }
        }
    }

    /* ====================================================================
       TEKNOLOJIA YA BAADAYE: sauti, AI voice, glitch ya hologram, boot,
       telemetry HUD, progress ring na kuhisi mgeni anapokaribia
       ==================================================================== */
    function facingEdge(cr, rb) {
        const rcx = rb.left + rb.width / 2, rcy = rb.top + rb.height / 2;
        const BL = { x: cr.left, y: cr.bottom }, BR = { x: cr.right, y: cr.bottom };
        const TL = { x: cr.left, y: cr.top }, TR = { x: cr.right, y: cr.top };
        if (rcy > cr.bottom || (rcx > cr.left && rcx < cr.right && rcy > cr.top)) return [BL, BR];
        if (rcy < cr.top) return [TL, TR];
        if (rcx < cr.left) return [TL, BL];
        return [TR, BR];
    }

    function audio() {
        if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
        if (ac && ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
        return ac;
    }
    function tone(f1, f2, dur, type, vol) {
        const a = audio();
        if (!a) return;
        try {
            const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
            o.type = type || 'sine';
            o.frequency.setValueAtTime(f1, t);
            o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
            g.gain.setValueAtTime(vol || 0.04, t);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g); g.connect(a.destination);
            o.start(t); o.stop(t + dur + 0.03);
        } catch (e) {}
    }
    function sfx(k) {
        if (sound !== 1) return;
        if (k === 'blip') tone(1100 + Math.random() * 700, 1500, 0.03, 'square', 0.012);
        else if (k === 'fly') tone(180, 1100, 0.7, 'sawtooth', 0.025);
        else if (k === 'arrive') { tone(520, 880, 0.12, 'triangle', 0.06); setTimeout(() => tone(880, 1320, 0.18, 'triangle', 0.05), 110); }
        else if (k === 'clamp') tone(160, 70, 0.14, 'square', 0.05);
        else if (k === 'boot') [300, 450, 600, 900].forEach((f, i) => setTimeout(() => tone(f, f * 1.2, 0.14, 'triangle', 0.05), i * 140));
        else if (k === 'win') [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, f * 1.01, 0.22, 'triangle', 0.06), i * 110));
    }

    function stopSay() { try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {} }
    function say(str) {
        if (sound !== 2 || !('speechSynthesis' in window)) return;
        try {
            const want = lang === 'sw' ? 'sw' : 'en';
            const vs = speechSynthesis.getVoices();
            const v = vs.find(x => x.lang.toLowerCase().indexOf(want) === 0);
            if (vs.length && !v) return;   // kifaa hakina sauti ya lugha hii
            speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(str.replace(/[^\p{L}\p{N}\s.,!?'&-]/gu, ' ').replace(/\s+/g, ' '));
            if (v) { u.voice = v; u.lang = v.lang; } else u.lang = lang === 'sw' ? 'sw-TZ' : 'en-US';
            u.rate = 1.02; u.pitch = 1.2;
            speechSynthesis.speak(u);
        } catch (e) {}
    }

    function renderSnd() {
        const icons = ['🔇', '🔊', '🗣'];
        const titles = {
            sw: ['Sauti imezimwa', 'Sauti za kielektroniki', 'Sauti ya Robo (AI voice)'],
            en: ['Sound off', 'Sci-fi sounds', 'Robo voice (AI)']
        };
        sndBtn.textContent = icons[sound];
        sndBtn.title = titles[lang][sound];
    }
    renderSnd();
    sndBtn.addEventListener('click', () => {
        sound = (sound + 1) % 3;
        try { sessionStorage.setItem('az-bot-snd', String(sound)); } catch (e) {}
        if (sound !== 2) stopSay();
        if (sound === 1) { audio(); sfx('arrive'); }
        if (sound === 2 && current >= 0) say(steps[current].text());
        renderSnd();
    });

    function glitch() {
        if (reduce) return;
        wrap.classList.remove('glitch');
        void wrap.offsetWidth;
        wrap.classList.add('glitch');
        setTimeout(() => wrap.classList.remove('glitch'), 420);
    }
    function boot() {
        bootT = performance.now();
        glitch();
        scanEl.classList.remove('go');
        void scanEl.offsetWidth;
        scanEl.classList.add('go');
        sfx('boot');
    }
    function setProg(i) {
        progArc.style.strokeDashoffset = i < 0 ? 465 : 465 * (1 - (i + 1) / steps.length);
    }

    // Telemetry HUD: hali ya Robo inasasishwa moja kwa moja
    setInterval(() => {
        const now = performance.now();
        const booting = now - bootT < 3200;
        const show = active || booting;
        teleEl.classList.toggle('on', show);
        if (!show) return;
        let lines;
        if (booting) {
            const L = ['> BOOT SEQUENCE', '> NEURAL CORE  ✓', '> HOLO-DRIVE   ✓', '> SYSTEM ONLINE'];
            lines = L.slice(0, Math.min(L.length, Math.floor((now - bootT) / 650) + 1));
        } else {
            const flying = wrap.classList.contains('flying');
            const st = flying ? 'NAVIGATING' : now - grabT < 1700 ? 'SCANNING' : wrap.classList.contains('talking') ? 'TRANSMITTING' : 'STANDBY';
            lines = ['● ' + st, 'SPD ' + (flying ? Math.round(120 + Math.random() * 140) : 0) + ' km/h', 'LINK ' + (96 + Math.random() * 3.9).toFixed(1) + '%'];
            if (current >= 0) lines.push('TGT ' + steps[current].title[lang].replace('// ', '').slice(0, 18));
        }
        teleEl.innerHTML = lines.map(l => '<div>' + l.replace(/&/g, '&amp;') + '</div>').join('');
    }, 140);

    // Glitch ya hologram mara kwa mara
    setInterval(() => { if (!wrap.classList.contains('flying') && !document.hidden) glitch(); }, 7500);

    // Robo anahisi mgeni anapokaribia
    if (!coarse) {
        window.addEventListener('mousemove', e => {
            const r = body.getBoundingClientRect();
            const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
            wrap.classList.toggle('near', d < 150);
        }, { passive: true });
    }

    /* ---------- Kuandika ujumbe: decode ya herufi + pop + keywords ---------- */
    const GLYPHS = '01{}[]()<>/=;+-*#$%&@?!';
    const KEYWORDS = /^(HTML5?|CSS3?|JavaScript|Bootstrap|PHP|Python|Django|REST|APIs|Authentication|SQL|MySQL|PostgreSQL|Git|GitHub|Flutter|Dart|Android|iOS|WhatsApp|Hamdi|Web|App|Developer|backend|Backend|Frontend|Database|Databases|Logo|Logos|posters|brand|websites|Websites|apps|leads|social)$/;

    async function typeText(str, id) {
        const msg = textEl.parentNode;
        msg.appendChild(caret);
        textEl.textContent = '';
        caret.style.display = '';

        // Jenga herufi zote (zimefichwa) ili mpangilio wa maneno usiruke
        const chars = [];
        const frag = document.createDocumentFragment();
        str.split(/(\s+)/).forEach(tok => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.className = 'az-w';
            if (KEYWORDS.test(tok.replace(/[^A-Za-z0-9]/g, ''))) w.classList.add('az-kw');
            Array.from(tok).forEach(c => {
                const sp = document.createElement('span');
                sp.className = 'az-ch';
                sp.textContent = c;
                w.appendChild(sp);
                chars.push({ el: sp, ch: c });
            });
            frag.appendChild(w);
        });
        textEl.appendChild(frag);

        if (reduce) {
            chars.forEach(c => c.el.classList.add('on'));
            caret.style.display = 'none';
            return true;
        }

        wrap.classList.add('talking');
        bubble.classList.add('typing');
        let next = 0, tickNo = 0;
        const live = [];
        const finalize = L => { L.g.remove(); L.c.el.classList.add('on'); };

        while (next < chars.length || live.length) {
            // herufi 2 mpya kwa kila tick, zinaanza kama alama za code
            for (let k = 0; k < 2 && next < chars.length; k++) {
                const c = chars[next++];
                const plain = /[A-Za-z0-9]/.test(c.ch) && c.ch.charCodeAt(0) < 0x2000;
                if (!plain) { c.el.classList.add('on'); continue; }
                const g = document.createElement('b');
                g.className = 'az-g';
                g.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                c.el.appendChild(g);
                live.push({ c, g, age: 0 });
            }
            for (let j = live.length - 1; j >= 0; j--) {
                const L = live[j];
                if (++L.age >= 4) { finalize(L); live.splice(j, 1); }
                else L.g.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            }
            // cursor inasogea mbele ya herufi inayofuata
            if (next < chars.length) chars[next].el.parentNode.insertBefore(caret, chars[next].el);
            if (tickNo % 2 === 0) sfx('blip');
            if (++tickNo % 3 === 0) {
                const cr = caret.getBoundingClientRect();
                sparkAt(cr.left + 3, cr.top + 7, curColor, 2, 24);
            }
            if (!(await wait(24, id))) return false;
        }

        msg.appendChild(caret);
        caret.style.display = 'none';
        wrap.classList.remove('talking');
        bubble.classList.remove('typing');
        return true;
    }

    function startProgress(ms) {
        progress.style.transition = 'none';
        progress.style.width = '0';
        void progress.offsetWidth;
        progress.style.transition = 'width ' + ms + 'ms linear';
        progress.style.width = '100%';
    }
    function stopProgress() {
        progress.style.transition = 'none';
        progress.style.width = '0';
    }

    /* ---------- Chrome ya bubble (jina, dots, vitufe) ---------- */
    function renderChrome(i) {
        const s = steps[i];
        const ui = UI[lang];
        tagEl.textContent = s.title[lang];
        langBtn.textContent = ui.other;
        closeBtn.title = ui.close;
        renderSnd();
        prevBtn.style.visibility = i === 0 ? 'hidden' : 'visible';
        nextBtn.textContent = i === 0 ? ui.start : i === LAST ? ui.replay : ui.next;
        [...dotsEl.children].forEach((d, k) => d.classList.toggle('on', k === i));
    }

    /* ---------- Hatua moja ya ziara ---------- */
    async function play(i, opts) {
        const keep = opts && opts.keep;
        const id = ++run;
        const s = steps[i];
        current = i;
        active = true;
        wrap.classList.add('busy');
        stopProgress();
        stopTrail();
        curColor = s.color;
        stopSay();
        wrap.style.setProperty('--c', s.color);
        renderChrome(i);
        setProg(i);
        wrap.classList.remove('talking');

        if (!keep) {
            bubble.classList.remove('ready');
            bubble.classList.add('show');
            hideHL();
            setMood('normal');
            wrap.classList.add('flying');
            sfx('fly');
            startTrail();
            const el = s.target && s.target();
            if (el) glide(el);
            moveTo(s.pos);
            if (!(await wait(reduce ? 120 : 1350, id))) return;
            svg.style.transform = '';
            wrap.classList.remove('flying');
            stopTrail();
            burst(s.symbols, 16, s.color, 120);
            if (i === 0) boot(); else { glitch(); sfx('arrive'); }
            if (el) showHL(el, s.title[lang].replace('// ', ''), s.color);
        } else {
            await wait(40, id);
        }

        setMood(s.mood);
        bubble.classList.add('show', 'ready');
        if (i === 0 && !keep) wave();

        const str = s.text();
        say(str);
        if (!(await typeText(str, id))) return;
        wrap.classList.remove('talking');

        if (s.confetti) {
            sfx('win');
            burst(['★', '●', '◆', '▲', '✦', '❤'], 46, ['#00ff9c', '#00c8ff', '#ff4fd8', '#ffb84d', '#a78bff', '#ffffff'], 230);
            wave();
        }

        if (i === LAST) {
            if (auto) {
                if (!(await wait(12000, id))) return;
                finish();
            }
            return;
        }

        if (auto) {
            const d = Math.max(2200 + str.length * 22, sound === 2 ? str.length * 75 : 0);
            startProgress(d);
            if (!(await wait(d, id))) return;
            play(i + 1);
        }
    }

    function finish() {
        run++;
        stopSay();
        setProg(-1);
        stopTrail();
        stopProgress();
        hideHL();
        bubble.classList.remove('ready');
        setTimeout(() => bubble.classList.remove('show'), 350);
        wrap.classList.remove('talking', 'flying', 'busy');
        setMood('normal');
        curColor = '#00ff9c';
        wrap.style.setProperty('--c', '#00ff9c');
        active = false;
        current = -1;
        svg.style.transform = '';
        wrap.classList.add('flying');
        startTrail();
        moveTo(HOME);
        setTimeout(() => { wrap.classList.remove('flying'); stopTrail(); svg.style.transform = ''; wave(); }, reduce ? 50 : 1350);
    }

    /* ---------- Vitufe na matukio ---------- */
    nextBtn.addEventListener('click', () => {
        if (current === LAST) { auto = true; play(0); return; }
        if (current === 0) { auto = true; play(1); return; }
        auto = false;
        stopProgress();
        play(current + 1);
    });
    prevBtn.addEventListener('click', () => {
        auto = false;
        stopProgress();
        play(Math.max(0, current - 1));
    });
    closeBtn.addEventListener('click', finish);
    langBtn.addEventListener('click', () => {
        lang = lang === 'sw' ? 'en' : 'sw';
        try { sessionStorage.setItem('az-bot-lang', lang); } catch (e) {}
        if (current >= 0) play(current, { keep: true });
    });

    function toggle() {
        if (active) finish();
        else { auto = true; play(0); }
    }
    body.addEventListener('click', toggle);
    body.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });

    /* Mgeni akijiscroll mwenyewe, ziara inasimama na yeye anaendesha */
    function takeover() {
        if (active && auto) {
            auto = false;
            stopProgress();
        }
    }
    window.addEventListener('wheel', takeover, { passive: true });
    window.addEventListener('touchmove', takeover, { passive: true });

    window.addEventListener('resize', () => { if (cur.x > -100) setPos(curPos, true); });

    /* Macho yanafuata mouse */
    if (!coarse) {
        window.addEventListener('mousemove', e => {
            if (wrap.dataset.mood !== 'normal') return;
            const r = body.getBoundingClientRect();
            const ang = Math.atan2(e.clientY - (r.top + r.height * 0.4), e.clientX - (r.left + r.width / 2));
            const dx = Math.cos(ang) * 2.5, dy = Math.sin(ang) * 2.5;
            eyeL.setAttribute('cx', 30 + dx); eyeL.setAttribute('cy', 36 + dy);
            eyeR.setAttribute('cx', 50 + dx); eyeR.setAttribute('cy', 36 + dy);
        }, { passive: true });
    }

    /* Anaruka mara kwa mara akiwa amepumzika */
    setInterval(() => {
        if (active || document.hidden) return;
        wrap.classList.remove('hop');
        void wrap.offsetWidth;
        wrap.classList.add('hop');
        wave();
        burst(['✨', '+', '★'], 7, curColor, 55);
        setTimeout(() => wrap.classList.remove('hop'), 900);
    }, 11000);

    /* ---------- Kuanza ---------- */
    let seen = false;
    try { seen = sessionStorage.getItem('az-bot-seen') === '1'; } catch (e) {}

    function begin() {
        if (seen) {
            moveTo(HOME, true);
            return;
        }
        try { sessionStorage.setItem('az-bot-seen', '1'); } catch (e) {}
        // Anaingia kwa kuruka kutoka nje ya skrini
        cur = { x: -160, y: window.innerHeight * 0.5 };
        wrap.classList.add('instant');
        wrap.style.transform = 'translate(' + cur.x + 'px,' + cur.y + 'px)';
        void wrap.offsetWidth;
        wrap.classList.remove('instant');
        auto = true;
        play(0);
    }

    // Subiri boot screen ya website imalizike kabla ya kuanza
    let tries = 0;
    (function waitBoot() {
        const boot = document.getElementById('fx-boot');
        if (boot && tries++ < 50) { setTimeout(waitBoot, 300); return; }
        setTimeout(begin, 700);
    })();
})();
