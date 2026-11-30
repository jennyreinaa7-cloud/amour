(() => {
    /* =========================================================
       DATA — silakan ubah sesuai kenangan kalian
       ========================================================= */
    const MEMORIES = [
        { title: "Awal Mula", text: "Hari ketika kamu meminta tolong untuk belajar bersama di suatu tempat bersamaku.", date: "Chapter 01", emoji: "🌙", bg: "linear-gradient(160deg,#2b1a6b,#7a4bb5 60%,#ff9ec7)", tape: "", r: -4, sticker: "✨" },
        { title: "Berjalan Bersama", text: "Olahraga yang membuatku merasa ada yang menemani aku setelah pupus harapanku diangkatan.", date: "Chapter 02", emoji: "😆", bg: "linear-gradient(160deg,#ffcfe2,#ffe9c7 60%,#c9b6ff)", tape: "gold", r: 3, sticker: "🎀" },
        { title: "Birthday Moment", text: "Perayaan kecil, sederhana yang membuatku berkesan hingga saat ini.", date: "Chapter 03", emoji: "🌸", bg: "linear-gradient(160deg,#8fe3ff,#c9b6ff 55%,#ffd1e3)", tape: "lilac", r: -2, sticker: "💫" },
        { title: "Support system", text: "Moment indah diberikan support secara langsung dengan pakaian indahku ini.", date: "Chapter 04", emoji: "🍜", bg: "linear-gradient(160deg,#ffd98a,#ff9ec7 60%,#a35bd6)", tape: "", r: 4, sticker: "🍓" },
        { title: "Faculty Moment", text: "Potret foto sederhana bersamanya di lingkungan fakultas selama menjadi mahasiswa.", date: "Chapter 05", emoji: "⭐", bg: "linear-gradient(160deg,#0f0a3a,#3b2373 55%,#8d5bc7)", tape: "gold", r: -3, sticker: "🌟" },
        { title: "Teduh Matamu", text: "Tempat di mana aku pertama kali merasakan kejujuran, rasa tenang di rumah baruku.", date: "Chapter 06", emoji: "💗", bg: "linear-gradient(160deg,#ffe3ef,#ff9ec7 55%,#c2185b)", tape: "lilac", r: 2, sticker: "💌" },
    ];

    const REASONS = [
        { ico: "🕊️", title: "Sabarmu", back: "Kamu sabar dengan cara yang jarang orang punya dan itu bikin aku merasa aman." },
        { ico: "🔥", title: "Caramu Berjuang", back: "Aku bangga banget sama semua proses yang lagi kamu jalanin sekarang." },
        { ico: "🌙", title: "Caramu Menenangkan", back: "Kamu selalu punya cara buat bikin aku tenang, bahkan di hari paling berisik." },
        { ico: "💎", title: "Tulusmu", back: "Kamu cowok yang benar dan tulus, meski sering kamu tunjukkan dengan cara yang berbeda." },
        { ico: "✨", title: "Teduh Matamu", back: "Dari teduh matamu, aku bisa merasakan kejujuran itu sejak pertama kali." },
        { ico: "🏰", title: "Kamu, Rumahku", back: "Selalu usahain yang terbaik dan selalu jadi tempat aku ingin pulang." },
    ];

    const LETTER = `Hai, Sayang.

Aku sengaja bikin halaman kecil ini supaya setiap kali kamu lagi capek, lagi ngerasa sendirian, atau lagi butuh pengingat tentang seberapa berartinya kamu, kamu bisa buka ini lagi.

Terima kasih ya, sudah jadi laki-laki yang sabar, yang selalu usahain yang terbaik, dan yang selalu punya cara buat bikin aku tenang. Aku tau ga setiap hari itu mudah buat kamu, dan aku bangga banget sama semua proses yang lagi kamu jalanin sekarang.

Aku berharap aku bisa terus ada di sampingmu, nemenin setiap prosesmu, dan jadi orang pertama yang dukung kamu tanpa bikin kamu ngerasa sendirian. Kamu ga perlu minder sama aku, dan aku ada di sini bukan buat ngebanding-bandingin, tapi buat nguatin. Aku juga perempuan, dan aku pengen kita jalanin ini dengan serius, dengan tujuan yang jelas, bukan sekadar main-main.

Aku ini gadis yang sedang berusaha menempuh masa depan dengan fokusku sendiri. Aku tau kita masih sama-sama belum punya apa-apa, dan setidaknya aku ingin bisa menggapai itu perlahan. Dalam perjalanan itu, aku juga membutuhkan support tambahan selain dari mama, ayah, dan keluarga keciku di rumah dan izinkan aku untuk berharap pada orang yang sedang aku kejar.

Alasanku memilihmu sederhana: aku tau kamu cowok yang benar dan tulus, meski kamu sering memperlihatkannya ke orang lain dengan cara yang berbeda. Aku melihat itu sejak pertama kali aku merasakannya, dan dari teduh matamu aku bisa merasakan kejujuran itu. Jujur, aku adalah gadis yang membutuhkan jawaban dari kamu.

Aku sadar, selama ini mungkin kita lebih sering berjalan di batas yang nyaman sebagai teman. Tapi semakin lama aku mengenalmu, melihat caramu, dan merasakan nyamannya ada di dekatmu, perasaanku pelan-pelan tumbuh lebih dalam dari sekadar itu.

Untuk sekarang, bolehkah aku minta izin untuk meminta lebih dari yang biasanya kamu anggap sebagai....? Aku ingin hadir lebih dekat, menemani, dan memperjuangkan ini secara serius bersamamu.

Namun, kalaupun memang belum bisa, terima kasih banyak sudah pernah hadir dan menjadi bagian baik di hari-hariku. Maaf juga kalau perasaanku ini lancang dan meminta lebih dari ruang yang kamu siapkan. Aku tau aku sering sekali membuat ulah, sampai akhirnya kamu marah sama aku

Aku juga tau kalo aku selalu bikin kamu sebel, dan semua yang kamu mau terkadang tidak sepenuhnya aku lakukan dengan benar ada saja yang membuatmu jengkel, fatal, yaa begitu. Tapi kamu tau? sejauh ini, aku sering banget netesin air mata, hanya gegara aku gamau bikin kamu sedih, kenapa-napa hanya karena ulahku. Maaf yaa sayang maaf sekali lagi.

Foto-foto dan tulisan di halaman ini baru sebagian kecil dari perjalanan kita. Masih banyak tempat yang belum kita datangi, banyak makanan yang belum kita coba, dan banyak mimpi yang harus kita wujudkan bareng-bareng.

Tetap jadi kamu yang aku kenal, ya. Aku selalu ada di sini, di barisan paling depan buat dukung kamu.

Always rooting for you.

With all my heart, always.`;

    /* =========================================================
       Helpers
       ========================================================= */
    const $ = s => document.querySelector(s);
    const store = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
    };

    /* =========================================================
       Background particles: glitter, light dust, petals, shooting stars
       ========================================================= */
    const bg = $('#bg'), bctx = bg.getContext('2d');
    const fx = $('#fx') || (() => { const c = document.createElement('canvas'); c.id = 'fx'; document.body.appendChild(c); return c; })();
    const fctx = fx.getContext('2d');
    let W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
        W = innerWidth; H = innerHeight;
        [bg, fx].forEach(c => { c.width = W * DPR; c.height = H * DPR; c.style.width = W + 'px'; c.style.height = H + 'px'; });
        bctx.setTransform(DPR, 0, 0, DPR, 0, 0); fctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize(); addEventListener('resize', resize);

    const rand = (a, b) => a + Math.random() * (b - a);
    const COLORS = ['255,217,138', '255,158,199', '201,182,255', '143,227,255', '255,255,255'];
    const PETAL = ['255,182,213', '255,206,226', '255,160,200', '246,190,255'];
    const area = () => W * H;
    let parts = [];
    function makePart(type, init) {
        const p = { type, x: rand(0, W), y: init ? rand(0, H) : (type === 'petal' ? -20 : H + 20), t: rand(0, Math.PI * 2) };
        if (type === 'star') { p.y = rand(0, H); p.r = rand(.4, 1.6); p.tw = rand(.01, .04); p.c = COLORS[Math.floor(rand(0, 5))]; p.vy = rand(-.04, -.01); p.vx = 0; }
        if (type === 'glitter') { p.r = rand(1.2, 3.2); p.tw = rand(.03, .08); p.c = COLORS[Math.floor(rand(0, 4))]; p.vy = rand(-.35, -.1); p.vx = rand(-.15, .15); }
        if (type === 'dust') { p.r = rand(1.5, 4.5); p.c = COLORS[Math.floor(rand(0, 4))]; p.vy = rand(-.45, -.12); p.vx = rand(-.2, .2); p.a = rand(.25, .7); }
        if (type === 'petal') { p.r = rand(5, 10); p.c = PETAL[Math.floor(rand(0, 4))]; p.vy = rand(.35, .9); p.vx = rand(-.3, .4); p.rot = rand(0, 6.28); p.vr = rand(-.02, .02); p.flip = rand(0, 6.28); }
        return p;
    }
    function seed() {
        parts = [];
        const k = area() / (1280 * 800);
        const n = { star: Math.round(170 * k) + 40, glitter: Math.round(60 * k) + 16, dust: Math.round(45 * k) + 12, petal: Math.round(18 * k) + 6 };
        for (const t in n) for (let i = 0; i < n[t]; i++) parts.push(makePart(t, true));
    }
    seed(); addEventListener('resize', () => { clearTimeout(seed._t); seed._t = setTimeout(seed, 300); });

    let shooting = [];
    function spawnShooting() {
        shooting.push({ x: rand(W * .2, W), y: rand(0, H * .4), vx: -rand(7, 11), vy: rand(2.5, 4.5), life: 1 });
        setTimeout(spawnShooting, rand(3500, 8000));
    }
    setTimeout(spawnShooting, 2500);

    function sparkle(ctx, x, y, r, c, a) {
        ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a;
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 4);
        g.addColorStop(0, `rgba(${c},.9)`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 4, 0, 7); ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.moveTo(0, -r * 3.2); ctx.quadraticCurveTo(r * .35, -r * .35, r * 3.2, 0); ctx.quadraticCurveTo(r * .35, r * .35, 0, r * 3.2);
        ctx.quadraticCurveTo(-r * .35, r * .35, -r * 3.2, 0); ctx.quadraticCurveTo(-r * .35, -r * .35, 0, -r * 3.2); ctx.fill();
        ctx.restore();
    }
    let scrollY0 = 0;
    function drawBg() {
        bctx.clearRect(0, 0, W, H);
        const sy = scrollY;
        const dScroll = (sy - scrollY0); scrollY0 = sy;
        for (const p of parts) {
            p.t += p.tw || .01;
            p.x += p.vx + (p.type === 'petal' ? Math.sin(p.t) * .5 : Math.sin(p.t * .5) * .08);
            p.y += p.vy - dScroll * (p.type === 'star' ? .02 : p.type === 'petal' ? .25 : .12);
            if (p.type === 'star') {
                if (p.y < -5) p.y = H + 5; if (p.y > H + 5) p.y = -5;
                const a = .35 + Math.sin(p.t) * .35 + .3;
                bctx.fillStyle = `rgba(${p.c},${Math.max(0, a)})`; bctx.beginPath(); bctx.arc(p.x, p.y, p.r, 0, 7); bctx.fill();
                if (p.r > 1.35) sparkle(bctx, p.x, p.y, p.r * .6, p.c, Math.max(0, a) * .6);
            } else if (p.type === 'glitter') {
                const a = Math.max(0, Math.sin(p.t));
                sparkle(bctx, p.x, p.y, p.r, p.c, a);
            } else if (p.type === 'dust') {
                const g = bctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
                g.addColorStop(0, `rgba(${p.c},${p.a})`); g.addColorStop(1, `rgba(${p.c},0)`);
                bctx.fillStyle = g; bctx.beginPath(); bctx.arc(p.x, p.y, p.r * 3, 0, 7); bctx.fill();
            } else if (p.type === 'petal') {
                p.rot += p.vr; p.flip += .03;
                bctx.save(); bctx.translate(p.x, p.y); bctx.rotate(p.rot); bctx.scale(1, Math.abs(Math.cos(p.flip)) * .8 + .2);
                const g = bctx.createLinearGradient(-p.r, 0, p.r, 0);
                g.addColorStop(0, `rgba(${p.c},.85)`); g.addColorStop(1, `rgba(255,240,248,.6)`);
                bctx.fillStyle = g; bctx.beginPath();
                bctx.moveTo(0, -p.r); bctx.bezierCurveTo(p.r, -p.r * .6, p.r * .8, p.r * .7, 0, p.r); bctx.bezierCurveTo(-p.r * .8, p.r * .7, -p.r, -p.r * .6, 0, -p.r);
                bctx.fill(); bctx.restore();
            }
            if (p.type !== 'star') {
                if (p.y < -30 || p.y > H + 30 || p.x < -30 || p.x > W + 30) { Object.assign(p, makePart(p.type, false)); if (p.type !== 'petal' && dScroll < 0) { p.y = -20; } if (p.type === 'petal' && dScroll > 40) { p.y = H + 20; } }
            }
        }
        for (const s of shooting) {
            s.x += s.vx; s.y += s.vy; s.life -= .012;
            const g = bctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
            g.addColorStop(0, `rgba(255,250,230,${s.life})`); g.addColorStop(1, 'rgba(255,200,230,0)');
            bctx.strokeStyle = g; bctx.lineWidth = 2; bctx.lineCap = 'round';
            bctx.beginPath(); bctx.moveTo(s.x, s.y); bctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14); bctx.stroke();
            sparkle(bctx, s.x, s.y, 1.6, '255,240,200', s.life);
        }
        shooting = shooting.filter(s => s.life > 0);
    }

    /* FX layer: cursor trail + bursts */
    let fxp = [];
    const HEART = (ctx, s) => { ctx.beginPath(); ctx.moveTo(0, s * .3); ctx.bezierCurveTo(0, 0, -s * .5, 0, -s * .5, s * .3); ctx.bezierCurveTo(-s * .5, s * .6, 0, s * .75, 0, s); ctx.bezierCurveTo(0, s * .75, s * .5, s * .6, s * .5, s * .3); ctx.bezierCurveTo(s * .5, 0, 0, 0, 0, s * .3); ctx.fill(); };
    function burst(x, y, n = 40, opts = {}) {
        for (let i = 0; i < n; i++) {
            const ang = rand(0, Math.PI * 2), sp = rand(2, opts.power || 7);
            fxp.push({
                x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - (opts.up || 2), g: .12, life: 1, decay: rand(.008, .02),
                r: rand(2, 5), c: COLORS[Math.floor(rand(0, 5))], kind: Math.random() < (opts.hearts ?? .45) ? 'heart' : 'spark', rot: rand(0, 6), vr: rand(-.1, .1)
            });
        }
    }
    let lastTrail = 0;
    addEventListener('pointermove', e => {
        const now = performance.now(); if (now - lastTrail < 22) return; lastTrail = now;
        fxp.push({ x: e.clientX, y: e.clientY, vx: rand(-.6, .6), vy: rand(-.2, .9), g: .02, life: 1, decay: rand(.02, .035), r: rand(1, 2.4), c: COLORS[Math.floor(rand(0, 5))], kind: 'spark' });
    }, { passive: true });
    function drawFx() {
        fctx.clearRect(0, 0, W, H);
        for (const p of fxp) {
            p.vy += p.g; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.life -= p.decay;
            if (p.kind === 'heart') {
                p.rot += p.vr; fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.rot); fctx.globalAlpha = Math.max(0, p.life);
                fctx.fillStyle = Math.random() < .5 ? '#ff7eb3' : '#ffb3d1'; fctx.shadowColor = '#ff9ec7'; fctx.shadowBlur = 10; HEART(fctx, p.r * 3); fctx.restore();
            } else sparkle(fctx, p.x, p.y, p.r, p.c, Math.max(0, p.life));
        }
        fxp = fxp.filter(p => p.life > 0);
    }
    (function loop() { drawBg(); drawFx(); requestAnimationFrame(loop); })();

    /* =========================================================
       Build scrapbook
       ========================================================= */
    const book = $('#book');
    MEMORIES.forEach((m, i) => {
        const idx = i + 1;
        const savedT = store.get('mem-t-' + idx), savedP = store.get('mem-p-' + idx);
        const w = document.createElement('div'); w.className = 'polaroid-wrap reveal';
        w.innerHTML = `
    <div class="polaroid tilt" style="--r:${m.r}deg">
      <div class="tape ${m.tape}"></div>
      <div class="photo" data-idx="${idx}" style="background-image:${m.bg}">
        <div class="ill"><b>${m.emoji}</b></div>
        <div class="shine"></div>
        <div class="up">📷 ganti foto</div>
      </div>
      <div class="cap">
        <h3 contenteditable="true" spellcheck="false" data-k="mem-t-${idx}">${savedT || m.title}</h3>
        <p contenteditable="true" spellcheck="false" data-k="mem-d-${idx}">${store.get('mem-d-' + idx) || m.text}</p>
        <span class="date">${m.date}</span>
      </div>
      <div class="sticker">${m.sticker}</div>
    </div>`;
        book.appendChild(w);
        const photo = w.querySelector('.photo');
        const setImg = src => { photo.style.backgroundImage = `url("${src}")`; photo.classList.add('has-img'); };
        if (savedP) setImg(savedP);
        else { // coba muat dari folder photos/1.jpg ... 6.jpg
            ['first.jpg', 'jogging.jpg', 'birthday.jpg', 'mc.jpg', 'ppmb.jpg', 'teduh.jpg'].reduceRight((next, ext) => () => { const im = new Image(); im.onload = () => setImg(im.src); im.onerror = next; im.src = `photos/${idx}.${ext}`; }, () => { })();
        }
    });
    book.addEventListener('input', e => { const k = e.target.dataset.k; if (k) store.set(k, e.target.innerText); });
    let photoTarget = null;
    book.addEventListener('click', e => {
        const ph = e.target.closest('.photo'); if (!ph) return;
        photoTarget = ph; $('#photoFile').click();
    });
    $('#photoFile').addEventListener('change', e => {
        const f = e.target.files[0]; if (!f || !photoTarget) return;
        const rd = new FileReader();
        rd.onload = () => {
            // kompres supaya muat di localStorage
            const im = new Image(); im.onload = () => {
                const c = document.createElement('canvas'), s = Math.min(1, 700 / Math.max(im.width, im.height));
                c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
                const url = c.toDataURL('image/jpeg', .82);
                photoTarget.style.backgroundImage = `url("${url}")`; photoTarget.classList.add('has-img');
                store.set('mem-p-' + photoTarget.dataset.idx, url);
                const r = photoTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 30);
            }; im.src = rd.result;
        };
        rd.readAsDataURL(f); e.target.value = '';
    });

    /* Build flip cards */
    const cards = $('#cards');
    REASONS.forEach(r => {
        const d = document.createElement('div'); d.className = 'flip reveal';
        d.innerHTML = `<div class="inner"><div class="face front"><div class="ico">${r.ico}</div><h3>${r.title}</h3><small>balik kartu</small></div>
  <div class="face back"><p>“${r.back}”</p><span>♡</span></div></div>`;
        d.addEventListener('click', () => { d.classList.toggle('flipped'); const b = d.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, 18, { power: 5 }); });
        cards.appendChild(d);
    });

    /* Wishes */
    document.querySelectorAll('.orb').forEach(o => o.addEventListener('click', () => {
        if (o.classList.contains('lit')) return;
        o.classList.add('lit'); o.querySelector('p').textContent = o.dataset.wish;
        const b = o.querySelector('.ball').getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, 50, { hearts: .25 });
    }));

    /* =========================================================
       Reveal + 3D tilt + hero parallax
       ========================================================= */
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .15 });
    document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 0.12 + 's'; io.observe(el); });

    document.addEventListener('pointermove', e => {
        const t = e.target.closest && e.target.closest('.tilt');
        document.querySelectorAll('.tilt.tilting').forEach(x => { if (x !== t) { x.classList.remove('tilting'); x.style.transform = ''; } });
        if (t) {
            const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
            t.classList.add('tilting');
            t.style.transform = `rotate(0deg) rotateY(${px * 22}deg) rotateX(${-py * 22}deg) translateZ(30px) scale(1.04)`;
            const sh = t.querySelector('.shine'); if (sh) sh.style.backgroundPosition = `${px * 100}% ${py * 100}%`;
        }
    }, { passive: true });

    const layers = [...document.querySelectorAll('.layer')];
    let mx = 0, my = 0;
    addEventListener('pointermove', e => { mx = e.clientX / W - .5; my = e.clientY / H - .5; applyParallax(); }, { passive: true });
    addEventListener('scroll', applyParallax, { passive: true });
    function applyParallax() {
        const s = scrollY;
        layers.forEach(l => {
            const d = +l.dataset.depth;
            const base = l.classList.contains('castle') ? 'translateX(-50%) ' : '';
            l.style.transform = `${base}translate3d(${-mx * d}px,${-my * d + s * d * 0.02}px,0)`;
        });
    }

    /* =========================================================
       Music
       ========================================================= */
    const audio = $('#bgm'), player = $('#player'), status = $('#trkStatus');
    let usingSynth = false, synth = null, fileOk = true;
    audio.volume = .75;
    audio.addEventListener('error', () => { fileOk = false; });
    function setUI(playing, msg) {
        player.classList.toggle('playing', playing);
        $('#icoPlay').style.display = playing ? 'none' : ''; $('#icoPause').style.display = playing ? '' : 'none';
        if (msg) status.textContent = msg;
    }
    async function playMusic() {
        if (usingSynth) { synth.start(); setUI(true, 'melodi kotak musik ♪'); return; }
        try {
            if (!fileOk) throw new Error('nofile');
            await audio.play(); setUI(true, 'sedang diputar ♪');
        } catch (err) {
            // file lagu belum ada -> mainkan melodi kotak musik sebagai pengganti
            usingSynth = true; synth = synth || MusicBox(); synth.start();
            setUI(true, 'melodi kotak musik ♪ hijau.mp3');
        }
    }
    function pauseMusic() {
        if (usingSynth && synth) synth.stop(); else audio.pause();
        setUI(false, 'dijeda');
    }
    $('#playBtn').addEventListener('click', () => { player.classList.contains('playing') ? pauseMusic() : playMusic(); });
    $('#pickBtn').addEventListener('click', () => $('#songFile').click());
    $('#songFile').addEventListener('change', e => {
        const f = e.target.files[0]; if (!f) return;
        if (synth) synth.stop(); usingSynth = false; fileOk = true;
        audio.src = URL.createObjectURL(f); audio.play().then(() => setUI(true, 'sedang diputar ♪')).catch(() => { });
    });

    /* Soft music-box melody generated with Web Audio (fallback) */
    function MusicBox() {
        const AC = window.AudioContext || window.webkitAudioContext; const ac = new AC();
        const master = ac.createGain(); master.gain.value = .0; master.connect(ac.destination);
        // simple reverb
        const conv = ac.createConvolver(); const len = ac.sampleRate * 2.6, buf = ac.createBuffer(2, len, ac.sampleRate);
        for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
        conv.buffer = buf; const wet = ac.createGain(); wet.gain.value = .45; conv.connect(wet); wet.connect(master);
        const dry = ac.createGain(); dry.gain.value = .7; dry.connect(master);
        const f = n => 440 * Math.pow(2, (n - 69) / 12);
        // progression: C - G/B - Am - F (I–V–vi–IV)
        const chords = [[48, 55, 60, 64, 67, 72], [47, 55, 59, 62, 67, 71], [45, 52, 57, 60, 64, 69], [41, 48, 53, 57, 60, 65]];
        const melody = [[76, 74, 72, 74, 76, null, 79, null], [74, null, 71, 72, 74, null, null, null], [72, 74, 76, null, 72, 69, null, null], [69, 72, 77, 76, 74, 72, null, null],
        [76, 74, 72, 74, 76, 79, 81, null], [79, null, 74, 76, 79, null, null, null], [76, 77, 79, null, 76, 72, null, null], [74, 72, 72, null, null, null, null, null]];
        const beat = 60 / 76 / 2; let bar = 0, next = 0, timer = null, on = false;
        function note(freq, t, dur, vol, type = 'sine') {
            const o = ac.createOscillator(), g = ac.createGain(), o2 = ac.createOscillator(), g2 = ac.createGain();
            o.type = type; o.frequency.value = freq; o2.type = 'sine'; o2.frequency.value = freq * 4.01;
            g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
            g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(vol * .15, t + .005); g2.gain.exponentialRampToValueAtTime(.0001, t + dur * .4);
            o.connect(g); o2.connect(g2);[g, g2].forEach(x => { x.connect(dry); x.connect(conv); });
            o.start(t); o2.start(t); o.stop(t + dur + .05); o2.stop(t + dur + .05);
        }
        function schedule() {
            while (next < ac.currentTime + .3) {
                const ch = chords[bar % 4], mel = melody[bar % 8];
                for (let s = 0; s < 8; s++) {
                    const t = next + s * beat;
                    note(f(ch[[0, 2, 3, 4, 5, 4, 3, 2][s]]), t, 1.8, .07, 'triangle');
                    if (mel[s]) note(f(mel[s] + 12 * 0), t, 2.2, .11, 'sine');
                }
                note(f(ch[0] - 12), next, beat * 8, .06, 'sine');
                next += beat * 8; bar++;
            }
        }
        return {
            start() {
                if (on) return; on = true; ac.resume(); if (next < ac.currentTime) next = ac.currentTime + .1;
                master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(.9, ac.currentTime, .8);
                schedule(); timer = setInterval(schedule, 120);
            },
            stop() { on = false; clearInterval(timer); master.gain.setTargetAtTime(0, ac.currentTime, .3); setTimeout(() => { if (!on) next = 0; }, 800); }
        };
    }

    /* =========================================================
       Opening
       ========================================================= */
    $('#openBtn').addEventListener('click', e => {
        burst(e.clientX, e.clientY, 80, { power: 9 });
        playMusic();
        $('#opening').classList.add('hide');
        document.body.classList.remove('locked');
        $('#main').classList.add('show');
        player.classList.add('show');
        setTimeout(() => { $('#opening').style.display = 'none'; }, 1800);
        applyParallax();
    });

    /* =========================================================
       Envelope + typewriter letter
       ========================================================= */
    const env = $('#envelope'), modal = $('#letterModal'), typed = $('#typed'), body = $('#paperBody'), finale = $('#finale');
    let typing = false, timerT = null, pos = 0, opened = false, userScrolled = false;
    const firstLineEnd = LETTER.indexOf('\n');
    function render(n) {
        const head = LETTER.slice(0, Math.min(n, firstLineEnd)), rest = n > firstLineEnd ? LETTER.slice(firstLineEnd, n) : '';
        typed.innerHTML = '';
        const s = document.createElement('span'); s.className = 'first'; s.textContent = head; typed.appendChild(s);
        if (rest) typed.appendChild(document.createTextNode(rest));
        if (n < LETTER.length) { const c = document.createElement('span'); c.className = 'caret'; typed.appendChild(c); }
    }
    function step() {
        if (pos >= LETTER.length) { finish(); return; }
        pos++; render(pos);
        if (!userScrolled) body.scrollTop = body.scrollHeight;
        const ch = LETTER[pos - 1];
        let d = 22;
        if ('.?!'.includes(ch)) d = 380; else if (ch === ',') d = 150; else if (ch === '\n') d = 260; else if (ch === '—' || ch === ':') d = 200;
        timerT = setTimeout(step, d * (0.75 + Math.random() * .5));
    }
    function finish() {
        clearTimeout(timerT); typing = false; pos = LETTER.length; render(pos);
        $('#skipBtn').style.display = 'none';
        setTimeout(() => {
            finale.classList.add('show');
            if (!userScrolled) setTimeout(() => body.scrollTop = body.scrollHeight, 200);
            const r = modal.querySelector('.paper').getBoundingClientRect();
            burst(r.left + r.width / 2, r.bottom - 120, 120, { power: 10, hearts: .6, up: 4 });
        }, 500);
    }
    body.addEventListener('wheel', () => { userScrolled = true; }, { passive: true });
    body.addEventListener('touchmove', () => { userScrolled = true; }, { passive: true });
    body.addEventListener('scroll', () => { if (body.scrollHeight - body.scrollTop - body.clientHeight < 20) userScrolled = false; }, { passive: true });

    function openLetter() {
        if (opened) { modal.classList.add('show'); return; }
        opened = true;
        env.classList.add('open'); $('#envHint').textContent = '✦ suratnya terbuka ✦';
        const r = env.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 3, 70, { hearts: .6 });
        setTimeout(() => {
            modal.classList.add('show'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked');
            setTimeout(() => { typing = true; pos = 0; render(0); step(); }, 1100);
        }, 1900);
    }
    env.addEventListener('click', openLetter);
    env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLetter(); } });
    $('#skipBtn').addEventListener('click', finish);
    $('#closeBtn').addEventListener('click', () => {
        modal.classList.remove('show'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked');
        if (env.classList.contains('open')) $('#envHint').textContent = '✦ ketuk lagi untuk membaca ulang ✦';
    });
    modal.addEventListener('click', e => { if (e.target === modal) $('#closeBtn').click(); });
})();