var DISCORD_URL = 'https://dsc.gg/ghostbypass';

var TRANSLATIONS = {
    en: {
        enter_swipe: 'Swipe up to enter',
        nav_home: 'HOME',
        nav_products: 'PRODUCTS',
        nav_menu: 'MENU',
        nav_info: 'INFO',
        join_discord: 'Join Ghost Bypass',
        hero_desc: 'The most advanced bypass. Operate in the shadows — zero traces, full control.',
        hero_cta: 'View pricing',
        bento_price_title: 'Pricing',
        bento_price_desc: '7 / 31 / 90 days & Lifetime — from $5.99',
        bento_menu_desc: 'GUI preview',
        bento_info_desc: 'Features & benefits',
        menu_sub: 'Fully interactive menu preview',
        info_tag: 'GHOST BYPASS — OFFICIAL WEBSITE',
        info_heading: 'The most advanced solution on the market.',
        info_sub: 'Built for those who demand the highest quality and reliability.',
        card1_title: 'Maximum Protection',
        card1_desc: 'Advanced architecture ensuring full protection and stability. Zero compromises on security and performance.',
        card2_title: 'Low-Level Architecture',
        card2_desc: 'Built from scratch with a custom technology stack. Optimization at every level — speed and reliability combined.',
        card3_title: 'Stealth Mode',
        card3_desc: 'Active protection against detection. Operate in the background without leaving traces — full discretion in every situation.',
        card4_title: 'Constant Updates',
        card4_desc: 'Our team monitors changes 24/7. Every update is deployed within hours — you are always up to date.',
        card5_title: 'Process Masking',
        card5_desc: 'All processes are dynamically masked at runtime. Your system looks completely standard — zero suspicious activity.',
        card6_title: 'Recording Protection',
        card6_desc: 'Full protection against screen capture. Streamers and recorders see clean output while you operate freely.',
        info_cta_text: 'Ready to join?',
        prod_tag: 'GHOST BYPASS — PRICING',
        prod_heading: 'Choose your access period.',
        prod_sub: 'Setup included in every purchase. No hidden fees.',
        prod_note: 'When you buy access you get: cheat + bypass + setup + quick guide. Everything included in the price.',
        discord_banner_title: 'Buy on our Discord',
        feat_kernel: 'Kernel-level evasion',
        feat_screenshot: 'Anti-screenshot protection',
        feat_cheat_included: 'Cheat included',
        feat_setup: 'Setup included',
        feat_tutorial: 'Tutorial included',
        period_7d: '7 Days Access',
        period_31d: '31 Days Access',
        period_90d: '90 Days Access',
        period_lifetime: 'Lifetime Access',
        prod_buy: 'Buy on Discord',
        badge_popular: 'Most Popular',
        payments_label: 'Payment methods'
    },
    pl: {
        enter_swipe: 'Przeciągnij w górę, aby wejść',
        nav_home: 'Home',
        nav_products: 'Produkty',
        nav_menu: 'Menu',
        nav_info: 'Info',
        join_discord: 'Dołącz do Ghost Bypass',
        hero_desc: 'Najbardziej zaawansowany bypass. Działaj w cieniu — zero śladów, pełna kontrola.',
        hero_cta: 'Zobacz cennik',
        bento_price_title: 'Cennik',
        bento_price_desc: '7 / 31 / 90 dni i Lifetime — od $5.99',
        bento_menu_desc: 'Podgląd GUI',
        bento_info_desc: 'Funkcje i zalety',
        menu_sub: 'W pełni interaktywne menu podglądu',
        info_tag: 'GHOST BYPASS — OFICJALNA STRONA',
        info_heading: 'Najbardziej zaawansowane rozwiązanie na rynku.',
        info_sub: 'Stworzone dla tych, którzy wymagają najwyższej jakości i niezawodności.',
        card1_title: 'Maksymalna ochrona',
        card1_desc: 'Zaawansowana architektura zapewniająca pełną ochronę i stabilność. Zero kompromisów w kwestii bezpieczeństwa i wydajności.',
        card2_title: 'Architektura niskopoziomowa',
        card2_desc: 'Zbudowane od podstaw z własnym stosem technologicznym. Optymalizacja na każdym poziomie — szybkość i niezawodność w jednym.',
        card3_title: 'Tryb niewidoczności',
        card3_desc: 'Aktywna ochrona przed wykrywaniem. Działasz w tle bez zostawiania śladów — pełna dyskrecja w każdej sytuacji.',
        card4_title: 'Ciągłe aktualizacje',
        card4_desc: 'Nasz zespół monitoruje zmiany 24/7. Każda aktualizacja jest wdrażana w ciągu godzin — jesteś zawsze na bieżąco.',
        card5_title: 'Maskowanie procesów',
        card5_desc: 'Wszystkie procesy są dynamicznie maskowane w czasie rzeczywistym. System wygląda całkowicie standardowo — zero podejrzanych aktywności.',
        card6_title: 'Ochrona przed nagrywaniem',
        card6_desc: 'Pełna ochrona przed przechwytywaniem obrazu. Streamerzy i nagrywający widzą czysty output, podczas gdy Ty działasz swobodnie.',
        info_cta_text: 'Gotowy, żeby dołączyć?',
        prod_tag: 'GHOST BYPASS — CENNIK',
        prod_heading: 'Wybierz okres dostępu.',
        prod_sub: 'Setup wliczony w każdy zakup. Żadnych ukrytych opłat.',
        prod_note: 'Kupując dostęp otrzymujesz: cheat + bypass + setup + szybki poradnik. Wszystko w cenie.',
        discord_banner_title: 'Kup na naszym Discordzie',
        feat_kernel: 'Evasion na poziomie kernela',
        feat_screenshot: 'Ochrona przed screenshotami',
        feat_cheat_included: 'Cheat w zestawie',
        feat_setup: 'Setup w zestawie',
        feat_tutorial: 'Tutorial w zestawie',
        period_7d: '7 dni dostępu',
        period_31d: '31 dni dostępu',
        period_90d: '90 dni dostępu',
        period_lifetime: 'Lifetime dostęp',
        prod_buy: 'Kup na Discordzie',
        badge_popular: 'Najpopularniejszy',
        payments_label: 'Metody płatności'
    }
};

var LANG_KEY = 'ghost_lang';

function applyLang(lang) {
    if (!TRANSLATIONS[lang]) return;
    var t = TRANSLATIONS[lang];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            if (key === 'info_heading' && t[key].indexOf('\n') !== -1) {
                el.innerHTML = t[key].replace('\n', '<br>');
            } else {
                el.textContent = t[key];
            }
        }
    });

    var langBtn = document.querySelector('.language-switcher-button');
    if (langBtn) langBtn.textContent = lang.toUpperCase();

    document.documentElement.lang = lang;
    sessionStorage.setItem(LANG_KEY, lang);
}

function hackerTextEffect(element, finalText, interval, duration) {
    interval = interval || 40;
    duration = duration || 2000;
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';
    var frame = 0;
    var totalFrames = Math.floor(duration / interval);
    var revealIndex = 0;
    var id = setInterval(function () {
        if (frame < totalFrames / 2) {
            element.textContent = finalText.split('').map(function (c) {
                return c === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)];
            }).join('');
        } else {
            element.textContent = finalText.split('').map(function (c, i) {
                if (c === ' ') return ' ';
                if (i < revealIndex) return c;
                return chars[Math.floor(Math.random() * chars.length)];
            }).join('');
            revealIndex++;
            if (revealIndex > finalText.length) {
                clearInterval(id);
                element.textContent = finalText;
            }
        }
        frame++;
    }, interval);
}

function initCounter() {
    var countEl = document.getElementById('visitor-count');
    if (!countEl) return;

    var namespace = 'ghoststrona';
    var key = 'visitors';
    var alreadyCounted = sessionStorage.getItem('ghost_counted') === 'true';
    var cachedCount = sessionStorage.getItem('ghost_count');

    if (cachedCount !== null) {
        countEl.textContent = formatCount(parseInt(cachedCount, 10));
        if (alreadyCounted) return;
    }

    sessionStorage.setItem('ghost_counted', 'true');

    fetch('https://api.counterapi.dev/v1/' + namespace + '/' + key + '/up')
        .then(function (r) {
            if (!r.ok) throw new Error();
            return r.json();
        })
        .then(function (data) {
            var n = data.count !== undefined ? data.count
                : data.value !== undefined ? data.value : null;
            if (n === null) throw new Error();
            sessionStorage.setItem('ghost_count', n);
            countEl.textContent = formatCount(n);
        })
        .catch(function () {
            countEl.textContent = cachedCount !== null ? formatCount(parseInt(cachedCount, 10)) : '—';
        });
}

function formatCount(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return n.toString();
}

function initCanvas() {
    var canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var particles = [];
    var count = 55;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function spawn() {
        particles = [];
        for (var i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.5 + 0.3,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                a: Math.random() * 0.4 + 0.1
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,' + p.a + ')';
            ctx.fill();
        }
        for (var j = 0; j < particles.length; j++) {
            for (var k = j + 1; k < particles.length; k++) {
                var dx = particles[j].x - particles[k].x;
                var dy = particles[j].y - particles[k].y;
                var dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[j].x, particles[j].y);
                    ctx.lineTo(particles[k].x, particles[k].y);
                    ctx.strokeStyle = 'rgba(255,255,255,' + (0.06 * (1 - dist / 120)) + ')';
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }

    resize();
    spawn();
    draw();
    window.addEventListener('resize', function () {
        resize();
        spawn();
    });
}

function initBentoGlow() {
    document.querySelectorAll('.bento-card').forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
            var rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width * 100) + '%');
            card.style.setProperty('--my', ((e.clientY - rect.top) / rect.height * 100) + '%');
        });
    });
}

function initVideo() {
    var vid = document.getElementById('bg-video');
    if (!vid) return;
    vid.play().catch(function () {});
}

function initDiscordLinks() {
    document.querySelectorAll('[data-discord]').forEach(function (el) {
        el.href = DISCORD_URL;
    });
}

function initLang() {
    var langBtn = document.querySelector('.language-switcher-button');
    var langMenu = document.querySelector('.language-dropdown-menu');
    if (!langBtn || !langMenu) return;

    var savedLang = sessionStorage.getItem(LANG_KEY) || 'pl';
    applyLang(savedLang);

    langBtn.addEventListener('click', function () {
        langMenu.classList.toggle('visible');
    });

    document.addEventListener('click', function (e) {
        if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
            langMenu.classList.remove('visible');
        }
    });

    document.querySelectorAll('.language-option').forEach(function (opt) {
        opt.addEventListener('click', function (e) {
            e.preventDefault();
            applyLang(opt.getAttribute('data-lang'));
            langMenu.classList.remove('visible');
        });
    });
}

function initHamburger() {
    var hamburger = document.getElementById('hamburger');
    var nav = document.getElementById('main-nav');
    if (!hamburger || !nav) return;

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('open');
        nav.classList.toggle('open');
    });

    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('open');
            nav.classList.remove('open');
        });
    });
}

function initAudioToggle() {
    var toggleBtn = document.getElementById('audio-toggle');
    var video = document.getElementById('bg-video');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', function () {
        if (video) {
            video.muted = !video.muted;
            var icon = document.getElementById('audio-icon');
            if (icon) {
                icon.className = video.muted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
            }
            toggleBtn.classList.toggle('muted', video.muted);
        }
    });
}

function initEnterSwipe() {
    var screen = document.getElementById('enter-screen');
    var sheet = document.getElementById('enter-sheet');
    var progress = document.getElementById('enter-progress');
    if (!screen || !sheet) return;

    var dragging = false;
    var startY = 0;
    var offsetY = 0;

    function getThreshold() {
        return Math.min(200, window.innerHeight * 0.25);
    }

    function setOffset(y) {
        offsetY = Math.min(0, y);
        sheet.style.transform = 'translateY(' + offsetY + 'px)';
        var pct = Math.min(100, (Math.abs(offsetY) / getThreshold()) * 100);
        if (progress) progress.style.width = pct + '%';
    }

    function completeEnter() {
        sessionStorage.setItem('ghost_entered', 'true');
        document.body.classList.remove('enter-locked');
        sheet.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease';
        sheet.style.transform = 'translateY(-100%)';
        sheet.style.opacity = '0';
        setTimeout(function () {
            screen.style.display = 'none';
        }, 520);
    }

    function snapBack() {
        sheet.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)';
        setOffset(0);
        setTimeout(function () {
            sheet.style.transition = '';
        }, 350);
    }

    function onRelease() {
        if (!dragging) return;
        dragging = false;
        sheet.classList.remove('dragging');
        if (Math.abs(offsetY) >= getThreshold()) {
            completeEnter();
        } else {
            snapBack();
        }
    }

    function onStart(clientY) {
        dragging = true;
        startY = clientY - offsetY;
        sheet.style.transition = '';
        sheet.classList.add('dragging');
    }

    function onMove(clientY) {
        if (!dragging) return;
        setOffset(clientY - startY);
    }

    screen.addEventListener('touchstart', function (e) {
        onStart(e.touches[0].clientY);
    }, { passive: true });

    screen.addEventListener('touchmove', function (e) {
        onMove(e.touches[0].clientY);
    }, { passive: true });

    screen.addEventListener('touchend', onRelease);
    screen.addEventListener('touchcancel', onRelease);

    screen.addEventListener('mousedown', function (e) {
        e.preventDefault();
        onStart(e.clientY);
    });

    window.addEventListener('mousemove', function (e) {
        if (dragging) onMove(e.clientY);
    });

    window.addEventListener('mouseup', onRelease);

    screen.addEventListener('wheel', function (e) {
        if (e.deltaY >= 0) return;
        var next = offsetY - Math.abs(e.deltaY) * 0.6;
        setOffset(next);
        if (Math.abs(offsetY) >= getThreshold()) {
            completeEnter();
        } else {
            clearTimeout(screen._wheelTimer);
            screen._wheelTimer = setTimeout(snapBack, 120);
        }
    }, { passive: true });

    document.body.classList.add('enter-locked');
}

document.addEventListener('DOMContentLoaded', function () {
    var enterScreen = document.getElementById('enter-screen');
    var alreadyEntered = sessionStorage.getItem('ghost_entered') === 'true';

    initCanvas();
    initBentoGlow();
    initHamburger();
    initLang();
    initDiscordLinks();
    initCounter();

    var titleLeft = document.getElementById('title-left');
    var titleRight = document.getElementById('title-right');
    if (titleLeft) hackerTextEffect(titleLeft, 'GHOST', 40, 2000);
    if (titleRight) hackerTextEffect(titleRight, 'BYPASS', 40, 2000);

    if (enterScreen) {
        if (alreadyEntered) {
            enterScreen.style.display = 'none';
        } else {
            initEnterSwipe();
        }
    }
});
