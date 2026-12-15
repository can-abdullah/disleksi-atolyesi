/* Disleksi ve Müfredat Atölyesi — Ortak Uygulama ve Animasyon Motoru */
(function () {
  'use strict';

  const AppState = {
    soundEnabled: true,
    stars: 0,
    fontSize: 18,
    rafId: null,
    activeCleanup: null,
    deferredPrompt: null,
    gradeData: null,
    currentSubject: null,
    currentTopic: null
  };

  /* -------------------- SES & TTS -------------------- */
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playTone(freq, duration = 0.16, type = 'sine', delay = 0) {
    if (!AppState.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + delay + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  }

  function playCorrect() { playTone(523.25, 0.11, 'triangle', 0); playTone(659.25, 0.17, 'triangle', 0.08); }
  function playWrong() { playTone(230, 0.18, 'sine', 0); }
  function playWin() {
    playTone(523.25, 0.13, 'triangle', 0);
    playTone(659.25, 0.13, 'triangle', 0.10);
    playTone(783.99, 0.15, 'triangle', 0.20);
    playTone(1046.5, 0.30, 'triangle', 0.32);
  }

  function speak(text, lang = 'tr-TR', rate = 0.9) {
    if (!AppState.soundEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    u.pitch = 1.03;
    window.speechSynthesis.speak(u);
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function showToast(msg) {
    let t = document.getElementById('app-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'app-toast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function addStar(n = 1) {
    AppState.stars += n;
    const el = document.getElementById('star-count');
    const box = document.getElementById('star-box');
    if (el) el.textContent = AppState.stars;
    if (box) {
      box.classList.remove('pop');
      void box.offsetWidth;
      box.classList.add('pop');
      setTimeout(() => box.classList.remove('pop'), 350);
    }
  }

  /* -------------------- KONFETİ -------------------- */
  let confettiPieces = [];
  let confettiRunning = false;
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const colors = ['#3B82F6', '#F59E0B', '#10B981', '#EC4899', '#8B5CF6', '#EF4444'];
    for (let i = 0; i < 85; i++) {
      confettiPieces.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.28,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 11 - 3,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        life: 100 + Math.random() * 40
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      (function step() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiPieces = confettiPieces.filter(p => p.life > 0);
        for (const p of confettiPieces) {
          p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.rot += p.vrot; p.life--;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
        if (confettiPieces.length > 0) requestAnimationFrame(step);
        else confettiRunning = false;
      })();
    }
  }

  /* -------------------- PWA KURULUM & ERİŞİLEBİLİRLİK -------------------- */
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    AppState.deferredPrompt = e;
  });

  function setupTopbar(brandTitle, badgeText, accentColor) {
    if (accentColor) document.documentElement.style.setProperty('--accent', accentColor);
    const header = document.getElementById('app-topbar');
    if (!header) return;
    header.innerHTML = `
      <div class="topbar-inner">
        <div class="brand">
          <div class="brand-badge">${badgeText}</div>
          <span>${brandTitle}</span>
        </div>
        <div class="a11y-controls">
          <div class="theme-dots" title="Zemin Rengi">
            <button class="theme-dot dot-cream active" data-theme="theme-cream" aria-label="Krem"></button>
            <button class="theme-dot dot-yellow" data-theme="theme-yellow" aria-label="Sarı"></button>
            <button class="theme-dot dot-blue" data-theme="theme-blue" aria-label="Mavi"></button>
            <button class="theme-dot dot-green" data-theme="theme-green" aria-label="Yeşil"></button>
          </div>
          <button class="ctrl-btn" id="btn-font-dec" title="Yazıyı Küçült">A-</button>
          <button class="ctrl-btn" id="btn-font-inc" title="Yazıyı Büyüt">A+</button>
          <button class="ctrl-btn" id="btn-spacing" title="Geniş Aralık">↔ Aralık</button>
          <button class="ctrl-btn active" id="btn-sound" title="Ses Aç/Kapat">🔊 Ses</button>
          <button class="ctrl-btn" id="btn-pwa-install" title="Ana Ekrana Ekle">📲 Ana Ekrana Ekle</button>
          <div class="star-box" id="star-box">⭐ <span id="star-count">${AppState.stars}</span></div>
        </div>
      </div>`;

    header.querySelectorAll('.theme-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        header.querySelectorAll('.theme-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        document.body.classList.remove('theme-cream', 'theme-yellow', 'theme-blue', 'theme-green');
        document.body.classList.add(dot.dataset.theme);
      });
    });

    header.querySelector('#btn-font-inc').addEventListener('click', () => {
      AppState.fontSize = Math.min(24, AppState.fontSize + 2);
      document.documentElement.style.setProperty('--font-size', AppState.fontSize + 'px');
    });
    header.querySelector('#btn-font-dec').addEventListener('click', () => {
      AppState.fontSize = Math.max(14, AppState.fontSize - 2);
      document.documentElement.style.setProperty('--font-size', AppState.fontSize + 'px');
    });
    header.querySelector('#btn-spacing').addEventListener('click', (e) => {
      document.body.classList.toggle('wide-spacing');
      e.currentTarget.classList.toggle('active');
    });
    header.querySelector('#btn-sound').addEventListener('click', (e) => {
      AppState.soundEnabled = !AppState.soundEnabled;
      e.currentTarget.classList.toggle('active', AppState.soundEnabled);
      e.currentTarget.textContent = AppState.soundEnabled ? '🔊 Ses' : '🔇 Sessiz';
      if (!AppState.soundEnabled) stopSpeech();
    });
    header.querySelector('#btn-pwa-install').addEventListener('click', async () => {
      if (AppState.deferredPrompt) {
        AppState.deferredPrompt.prompt();
        await AppState.deferredPrompt.userChoice;
        AppState.deferredPrompt = null;
      } else {
        openInstallModal(brandTitle);
      }
    });
  }

  function openInstallModal(appName) {
    let modal = document.getElementById('pwa-modal-backdrop');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'pwa-modal-backdrop';
      modal.className = 'pwa-modal-backdrop';
      modal.innerHTML = `
        <div class="pwa-modal">
          <h3>📲 ${appName} — Ana Ekrana Ekle</h3>
          <p style="font-size:0.9rem;color:#475569;">Bu uygulamayı telefon veya tabletine tek tıkla açılacak şekilde ekleyebilirsin. Yalnızca bu sınıfın içerikleri cihazına kaydedilir:</p>
          <ol>
            <li><strong>iPhone / iPad (Safari):</strong> Alt menüdeki <strong>Paylaş (⬆️)</strong> simgesine dokun → <strong>"Ana Ekrana Ekle"</strong> seçeneğini seç → <strong>Ekle</strong>.</li>
            <li><strong>Android (Chrome):</strong> Sağ üstteki <strong>üç nokta (⋮)</strong> menüsüne dokun → <strong>"Ana ekrana ekle / Uygulamayı yükle"</strong> seçeneğine bas.</li>
          </ol>
          <button class="btn" id="pwa-modal-close" style="width:100%;justify-content:center;">Anladım</button>
        </div>`;
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('show'); });
      modal.querySelector('#pwa-modal-close').addEventListener('click', () => modal.classList.remove('show'));
    }
    modal.classList.add('show');
  }

  /* -------------------- YARDIMCI ÇİZİM ARAÇLARI -------------------- */
  function drawCloud(ctx, x, y, scale, color) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.arc(22, -6, 26, 0, Math.PI * 2);
    ctx.arc(46, 0, 20, 0, Math.PI * 2);
    ctx.arc(22, 10, 22, 0, Math.PI * 2);
    ctx.fill(); ctx.restore();
  }
  function drawTree(ctx, x, y, scale = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.fillStyle = '#78350F'; ctx.fillRect(-3, 0, 6, 14);
    ctx.fillStyle = '#15803D';
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(-12, 2); ctx.lineTo(12, 2); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function drawArrow(ctx, x1, y1, x2, y2, color) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 11 * Math.cos(ang - 0.5), y2 - 11 * Math.sin(ang - 0.5));
    ctx.lineTo(x2 - 11 * Math.cos(ang + 0.5), y2 - 11 * Math.sin(ang + 0.5));
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  function cleanupActiveLesson() {
    if (AppState.rafId) { cancelAnimationFrame(AppState.rafId); AppState.rafId = null; }
    if (typeof AppState.activeCleanup === 'function') { AppState.activeCleanup(); AppState.activeCleanup = null; }
    stopSpeech();
  }

  /* ============================================================
     TÜRKÇE SAYI ↔ YAZI DÖNÜŞTÜRÜCÜ (SAYI BASAMAKLARI İÇİN)
  ============================================================ */
  const ONES_TR = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const TENS_TR = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];

  function threeDigitToTR(n) {
    n = Number(n);
    if (n === 0) return '';
    const y = Math.floor(n / 100);
    const o = Math.floor((n % 100) / 10);
    const b = n % 10;
    const parts = [];
    if (y === 1) parts.push('yüz');
    else if (y > 1) parts.push(ONES_TR[y] + ' yüz');
    if (o > 0) parts.push(TENS_TR[o]);
    if (b > 0) parts.push(ONES_TR[b]);
    return parts.join(' ');
  }

  function numberToTurkishWords(num) {
    num = Math.floor(Math.abs(Number(num)));
    if (isNaN(num)) return '';
    if (num === 0) return 'sıfır';
    const milyon = Math.floor(num / 1000000);
    const bin = Math.floor((num % 1000000) / 1000);
    const birler = num % 1000;
    const out = [];
    if (milyon > 0) out.push(threeDigitToTR(milyon) + ' milyon');
    if (bin > 0) out.push(bin === 1 ? 'bin' : threeDigitToTR(bin) + ' bin');
    if (birler > 0) out.push(threeDigitToTR(birler));
    return out.join(' ');
  }

  function turkishWordsToNumber(rawText) {
    const map = {
      'sifir': 0, 'bir': 1, 'iki': 2, 'uc': 3, 'dort': 4, 'bes': 5, 'alti': 6, 'yedi': 7, 'sekiz': 8, 'dokuz': 9,
      'on': 10, 'yirmi': 20, 'otuz': 30, 'kirk': 40, 'elli': 50, 'altmis': 60, 'yetmis': 70, 'seksen': 80, 'doksan': 90
    };
    const norm = rawText
      .toLocaleLowerCase('tr-TR')
      .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/İ/g, 'i')
      .replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
      .replace(/[^a-z\s]/g, ' ')
      .trim();
    if (!norm) return null;
    if (norm === 'sifir') return 0;

    const words = norm.split(/\s+/);
    let total = 0;
    let current = 0;
    let validFound = false;

    for (const w of words) {
      if (w in map) {
        current += map[w];
        validFound = true;
      } else if (w === 'yuz') {
        current = (current === 0 ? 1 : current) * 100;
        validFound = true;
      } else if (w === 'bin') {
        total += (current === 0 ? 1 : current) * 1000;
        current = 0;
        validFound = true;
      } else if (w === 'milyon') {
        total += (current === 0 ? 1 : current) * 1000000;
        current = 0;
        validFound = true;
      }
    }
    if (!validFound) return null;
    const res = total + current;
    return res <= 999999999 ? res : null;
  }

  /* ============================================================
     DERS MOTORLARI (16 ETKİLEŞİMLİ ANİMASYON MODÜLÜ)
  ============================================================ */
  const Engines = {

    /* 1. SAYI BASAMAKLARI (SAYI ↔ YAZI) */
    'sayi-basamaklari'(root, topic) {
      const cfg = topic.config || {};
      const maxDigits = cfg.maxDigits || 9;
      const defaultNum = cfg.defaultNum || 5243182;
      const presets = cfg.presets || [
        { num: 5243182, label: '5.243.182' },
        { num: 408056, label: '408.056' },
        { num: 90215043, label: '90.215.043' },
        { num: 700000008, label: '700.000.008' }
      ];
      let mode = 'number'; // 'number' | 'text'

      root.innerHTML = `
        <div class="scene-controls">
          <button class="btn" id="pv-mode-num">🔢 Sayıdan Basamaklara Ayır</button>
          <button class="btn btn-secondary" id="pv-mode-txt">✍️ Yazıdan Sayıya & Basamaklara Ayır</button>
        </div>

        <div class="pv-input-row">
          <input type="text" id="pv-input" class="pv-input" value="${defaultNum}" placeholder="Sayı girin (en fazla ${maxDigits} basamak)..." />
          <button class="btn btn-success" id="pv-run-btn">✨ Basamaklara Ayır</button>
          <button class="btn btn-secondary" id="pv-rand-btn">🎲 Rastgele</button>
        </div>

        <div class="pill-group" id="pv-presets" style="justify-content:center;"></div>
        <div class="pv-periods" id="pv-periods"></div>

        <div class="pv-read-box" id="pv-read-box">
          <div class="pv-read-words" id="pv-words"></div>
          <div class="pv-expanded" id="pv-expanded"></div>
          <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
            <button class="btn btn-sm" id="pv-speak-all">🔊 Tamamını Sesli Oku</button>
            <button class="btn btn-sm btn-secondary" id="pv-speak-periods">🧩 Bölük Bölük Dinle</button>
          </div>
        </div>

        <div class="info-card">
          <p>Herhangi bir basamak kartına tıklayarak o rakamın basamak adını ve basamak değerini sesli dinleyebilirsin! Bölükler sağdan sola 3’er 3’er ayrılır.</p>
        </div>
      `;

      const placeNames = [
        'Birler Basamağı', 'Onlar Basamağı', 'Yüzler Basamağı',
        'Binler Basamağı', 'On Binler Basamağı', 'Yüz Binler Basamağı',
        'Milyonlar Basamağı', 'On Milyonlar Basamağı', 'Yüz Milyonlar Basamağı'
      ];
      const periodMeta = [
        { name: 'Milyonlar Bölüğü', color: '#7C3AED', bg: '#F3E8FF', startIdx: 6 },
        { name: 'Binler Bölüğü', color: '#0284C7', bg: '#E0F2FE', startIdx: 3 },
        { name: 'Birler Bölüğü', color: '#16A34A', bg: '#DCFCE7', startIdx: 0 }
      ];

      let currentNumber = defaultNum;

      function formatTRNum(n) { return Number(n).toLocaleString('tr-TR'); }

      function renderPlaceValue(num) {
        currentNumber = num;
        const str = String(num);
        const digits = str.split('').reverse(); // index 0 = birler
        const periodsEl = root.querySelector('#pv-periods');
        periodsEl.innerHTML = '';

        let delayIdx = 0;
        periodMeta.forEach(pm => {
          const groupDigits = [];
          for (let pos = pm.startIdx + 2; pos >= pm.startIdx; pos--) {
            if (pos < digits.length) {
              const d = Number(digits[pos]);
              const pv = d * Math.pow(10, pos);
              groupDigits.push({ pos, d, pv, name: placeNames[pos] });
            }
          }
          if (groupDigits.length === 0) return;

          const box = document.createElement('div');
          box.className = 'pv-period-group';
          box.style.setProperty('--p-color', pm.color);
          box.style.setProperty('--p-bg', pm.bg);
          box.innerHTML = `<div class="pv-period-title">${pm.name}</div><div class="pv-cards-row"></div>`;
          const row = box.querySelector('.pv-cards-row');

          groupDigits.forEach(item => {
            const card = document.createElement('div');
            card.className = 'pv-digit-card';
            card.style.animationDelay = (delayIdx * 75) + 'ms';
            delayIdx++;
            card.innerHTML = `
              <div class="pv-digit-num">${item.d}</div>
              <div class="pv-digit-name">${item.name.replace(' Basamağı', '<br>Basamağı')}</div>
              <div class="pv-digit-val">${formatTRNum(item.pv)}</div>
            `;
            card.addEventListener('click', () => {
              playCorrect();
              speak(`${item.name}: Rakam ${item.d}, basamak değeri ${numberToTurkishWords(item.pv)}`);
            });
            row.appendChild(card);
          });
          periodsEl.appendChild(box);
        });

        const words = numberToTurkishWords(num);
        const capWords = words.charAt(0).toLocaleUpperCase('tr-TR') + words.slice(1);
        root.querySelector('#pv-words').textContent = `🗣️ Okunuşu: ${capWords}  (${formatTRNum(num)})`;

        const expandedParts = [];
        for (let pos = digits.length - 1; pos >= 0; pos--) {
          const d = Number(digits[pos]);
          if (d > 0) expandedParts.push(`${d} × ${formatTRNum(Math.pow(10, pos))}`);
        }
        root.querySelector('#pv-expanded').textContent =
          '➕ Çözümleme: ' + (expandedParts.length ? expandedParts.join(' + ') : '0');
      }

      const inputEl = root.querySelector('#pv-input');
      const presetsEl = root.querySelector('#pv-presets');

      function renderPresets() {
        presetsEl.innerHTML = '';
        presets.forEach(pr => {
          const b = document.createElement('button');
          b.className = 'pill';
          b.textContent = mode === 'number' ? pr.label : numberToTurkishWords(pr.num);
          b.addEventListener('click', () => {
            inputEl.value = mode === 'number' ? String(pr.num) : numberToTurkishWords(pr.num);
            playCorrect();
            renderPlaceValue(pr.num);
          });
          presetsEl.appendChild(b);
        });
      }

      function processInput() {
        const val = inputEl.value.trim();
        if (mode === 'number') {
          const clean = val.replace(/[.\s]/g, '');
          if (!/^\d+$/.test(clean) || clean.length > maxDigits) {
            playWrong();
            showToast(`Lütfen en fazla ${maxDigits} basamaklı bir doğal sayı girin.`);
            return;
          }
          playCorrect();
          renderPlaceValue(Number(clean));
        } else {
          const parsed = turkishWordsToNumber(val);
          if (parsed === null || String(parsed).length > maxDigits) {
            playWrong();
            showToast('Yazı anlaşılamadı. Örnek: "beş milyon iki yüz kırk üç bin yüz seksen iki"');
            return;
          }
          playCorrect();
          renderPlaceValue(parsed);
        }
      }

      root.querySelector('#pv-mode-num').addEventListener('click', () => {
        mode = 'number';
        root.querySelector('#pv-mode-num').className = 'btn';
        root.querySelector('#pv-mode-txt').className = 'btn btn-secondary';
        inputEl.placeholder = `Sayı girin (en fazla ${maxDigits} basamak)...`;
        inputEl.value = String(currentNumber);
        renderPresets();
      });

      root.querySelector('#pv-mode-txt').addEventListener('click', () => {
        mode = 'text';
        root.querySelector('#pv-mode-txt').className = 'btn';
        root.querySelector('#pv-mode-num').className = 'btn btn-secondary';
        inputEl.placeholder = 'Yazıyla sayı girin (örn: üç yüz yirmi dört bin beş yüz on iki)...';
        inputEl.value = numberToTurkishWords(currentNumber);
        renderPresets();
      });

      root.querySelector('#pv-run-btn').addEventListener('click', processInput);
      inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') processInput(); });

      root.querySelector('#pv-rand-btn').addEventListener('click', () => {
        const minVal = Math.pow(10, Math.max(1, maxDigits - 3));
        const maxVal = Math.pow(10, maxDigits) - 1;
        const rnd = Math.floor(minVal + Math.random() * (maxVal - minVal));
        inputEl.value = mode === 'number' ? String(rnd) : numberToTurkishWords(rnd);
        playCorrect();
        renderPlaceValue(rnd);
      });

      root.querySelector('#pv-speak-all').addEventListener('click', () => {
        speak(numberToTurkishWords(currentNumber), 'tr-TR', 0.85);
      });
      root.querySelector('#pv-speak-periods').addEventListener('click', () => {
        const m = Math.floor(currentNumber / 1000000);
        const b = Math.floor((currentNumber % 1000000) / 1000);
        const u = currentNumber % 1000;
        const parts = [];
        if (m > 0) parts.push(`Milyonlar bölüğü: ${threeDigitToTR(m)} milyon.`);
        if (b > 0) parts.push(`Binler bölüğü: ${b === 1 ? 'bin' : threeDigitToTR(b) + ' bin'}.`);
        parts.push(`Birler bölüğü: ${u === 0 ? 'sıfır' : threeDigitToTR(u)}.`);
        speak(parts.join(' '), 'tr-TR', 0.82);
      });

      renderPresets();
      renderPlaceValue(defaultNum);
    },

    /* 2. HARF AVI */
    'harf-avi'(root, topic) {
      const pairs = (topic.config && topic.config.pairs) || [['b','d'], ['p','q'], ['m','n'], ['u','ü']];
      let currentPair = pairs[0];
      let target = currentPair[0];
      let remaining = 0;

      root.innerHTML = `
        <div class="pill-group" id="hunt-levels"></div>
        <div class="hunt-banner">
          <div style="display:flex;align-items:center;gap:14px;">
            <span class="target-letter-big" id="hunt-target-big"></span>
            <div>
              <div style="font-weight:800;">Tüm "<span id="hunt-target-txt"></span>" harflerini bul!</div>
              <div style="font-size:0.88rem;color:var(--muted-text);">Kalan hedef: <strong id="hunt-rem">0</strong></div>
            </div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sm" id="hunt-speak">🔊 Dinle</button>
            <button class="btn btn-sm btn-secondary" id="hunt-new">🔄 Yeni Tur</button>
          </div>
        </div>
        <div class="hunt-grid" id="hunt-grid"></div>
        <div class="feedback-msg" id="hunt-fb"></div>
      `;

      const lvEl = root.querySelector('#hunt-levels');
      pairs.forEach((p, idx) => {
        const b = document.createElement('button');
        b.className = 'pill' + (idx === 0 ? ' active' : '');
        b.textContent = p[0] + ' / ' + p[1];
        b.addEventListener('click', () => {
          lvEl.querySelectorAll('.pill').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          currentPair = p;
          startRound();
        });
        lvEl.appendChild(b);
      });

      function startRound() {
        target = currentPair[Math.floor(Math.random() * 2)];
        const other = target === currentPair[0] ? currentPair[1] : currentPair[0];
        const count = 6 + Math.floor(Math.random() * 3);
        remaining = count;
        const arr = [];
        for (let i = 0; i < count; i++) arr.push(target);
        for (let i = count; i < 16; i++) arr.push(other);
        arr.sort(() => Math.random() - 0.5);

        root.querySelector('#hunt-target-big').textContent = target;
        root.querySelector('#hunt-target-txt').textContent = target;
        root.querySelector('#hunt-rem').textContent = remaining;
        root.querySelector('#hunt-fb').textContent = '';

        const grid = root.querySelector('#hunt-grid');
        grid.innerHTML = '';
        arr.forEach(ch => {
          const btn = document.createElement('button');
          btn.className = 'letter-card';
          btn.textContent = ch;
          btn.addEventListener('click', () => {
            if (btn.classList.contains('correct')) return;
            if (ch === target) {
              btn.classList.add('correct');
              remaining--;
              root.querySelector('#hunt-rem').textContent = remaining;
              if (remaining === 0) {
                playWin(); launchConfetti(); addStar(1);
                root.querySelector('#hunt-fb').textContent = `🎉 Harikasın! Tüm "${target}" harflerini buldun! (+1 Yıldız)`;
                speak('Harikasın! Tüm harfleri buldun.');
              } else {
                playCorrect();
                root.querySelector('#hunt-fb').textContent = '👏 Süper, devam et!';
              }
            } else {
              btn.classList.remove('wrong'); void btn.offsetWidth; btn.classList.add('wrong');
              playWrong();
              root.querySelector('#hunt-fb').textContent = `🔎 Bu "${ch}" harfi, biz "${target}" arıyoruz.`;
            }
          });
          grid.appendChild(btn);
        });
      }

      root.querySelector('#hunt-new').addEventListener('click', startRound);
      root.querySelector('#hunt-speak').addEventListener('click', () => speak('Aradığımız harf: ' + target));
      startRound();
    },

    /* 3. HECE ATÖLYESİ */
    'hece-atolyesi'(root, topic) {
      const words = (topic.config && topic.config.words) || [
        { emoji: '🍎', word: 'elma', syls: ['el', 'ma'] },
        { emoji: '✏️', word: 'kalem', syls: ['ka', 'lem'] },
        { emoji: '🦋', word: 'kelebek', syls: ['ke', 'le', 'bek'] },
        { emoji: '🐢', word: 'kaplumbağa', syls: ['kap', 'lum', 'ba', 'ğa'] }
      ];
      let idx = 0, answer = [], tiles = [], solved = false;

      root.innerHTML = `
        <div class="syllable-stage">
          <div class="word-emoji" id="syl-emoji"></div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-sm btn-secondary" id="syl-speak">🔊 Kelimeyi Dinle</button>
            <button class="btn btn-sm btn-secondary" id="syl-reset">↩ Temizle</button>
            <button class="btn btn-sm" id="syl-next">Sonraki ➡</button>
          </div>
          <div class="answer-slots" id="syl-slots"></div>
          <div class="syllable-bank" id="syl-bank"></div>
          <div class="feedback-msg" id="syl-fb"></div>
        </div>
      `;

      function load() {
        const item = words[idx];
        answer = []; solved = false;
        tiles = item.syls.map((text, id) => ({ text, id, used: false }));
        for (let k = 0; k < 4; k++) {
          tiles.sort(() => Math.random() - 0.5);
          if (tiles.map(t => t.text).join('') !== item.word) break;
        }
        root.querySelector('#syl-emoji').textContent = item.emoji;
        root.querySelector('#syl-fb').textContent = '';
        render();
      }

      function render() {
        const item = words[idx];
        const slots = root.querySelector('#syl-slots');
        const bank = root.querySelector('#syl-bank');
        slots.innerHTML = ''; bank.innerHTML = '';
        for (let i = 0; i < item.syls.length; i++) {
          const s = document.createElement('div');
          s.className = 'slot-box' + (answer[i] ? ' filled' : '') + (solved ? ' solved' : '');
          s.textContent = answer[i] ? answer[i].text : '';
          if (answer[i] && !solved) {
            s.addEventListener('click', () => {
              const rem = answer.splice(i, 1)[0];
              const t = tiles.find(x => x.id === rem.id);
              if (t) t.used = false;
              root.querySelector('#syl-fb').textContent = '';
              render();
            });
          }
          slots.appendChild(s);
        }
        tiles.forEach(t => {
          const b = document.createElement('button');
          b.className = 'syl-tile' + (t.used ? ' used' : '');
          b.textContent = t.text;
          b.addEventListener('click', () => {
            if (t.used || solved) return;
            speak(t.text, 'tr-TR', 0.85);
            t.used = true; answer.push(t);
            render();
            if (answer.length === item.syls.length) {
              if (answer.map(x => x.text).join('') === item.word) {
                solved = true; render(); playWin(); launchConfetti(); addStar(1);
                root.querySelector('#syl-fb').textContent = `🎉 Harika! ${item.syls.join('-')} → ${item.word.toLocaleUpperCase('tr-TR')} (+1 Yıldız)`;
                setTimeout(() => speak('Tebrikler! ' + item.word), 300);
              } else {
                playWrong();
                root.querySelector('#syl-fb').textContent = '🤔 Hecelerin sırasını tekrar deneyelim.';
              }
            }
          });
          bank.appendChild(b);
        });
      }

      root.querySelector('#syl-reset').addEventListener('click', () => { answer = []; solved = false; tiles.forEach(t => t.used = false); root.querySelector('#syl-fb').textContent = ''; render(); });
      root.querySelector('#syl-next').addEventListener('click', () => { idx = (idx + 1) % words.length; load(); });
      root.querySelector('#syl-speak').addEventListener('click', () => speak(words[idx].word, 'tr-TR', 0.82));
      load();
    },

    /* 4. ODAKLI OKUMA & CETVEL */
    'odakli-okuma'(root, topic) {
      const samples = (topic.config && topic.config.samples) || [
        { title: '🌲 Orman Sabahı', text: 'Küçük sincap Fındık sabah erkenden uyandı. Meşe ağacından palamutları toplayıp yuvasına taşıdı.' }
      ];
      let currentText = samples[0].text;
      let rulerOn = true, sylColor = false, rulerY = 36;

      root.innerHTML = `
        <div class="scene-controls" style="justify-content:flex-start;">
          <button class="btn btn-sm" id="rd-ruler-btn">📏 Odak Cetveli: Açık</button>
          <button class="btn btn-sm btn-secondary" id="rd-syl-btn">🎨 Hece Renklendirme: Kapalı</button>
          <button class="btn btn-sm btn-success" id="rd-speak">🔊 Metni Oku</button>
          <button class="btn btn-sm btn-warn" id="rd-stop">⏹ Durdur</button>
        </div>
        <div class="pill-group" id="rd-samples"></div>
        <div class="reading-box-wrapper" id="rd-box">
          <div class="reading-ruler visible" id="rd-ruler"></div>
          <div class="reading-text" id="rd-text"></div>
        </div>
        <div class="custom-text-area">
          <label style="font-weight:700;">✍️ Öğretmen Alanı — Kendi Ders Metnini Yapıştır:</label>
          <textarea id="rd-custom" placeholder="Okutmak istediğiniz metni buraya yazıp ekrana yansıtabilirsiniz..."></textarea>
          <button class="btn btn-sm" id="rd-apply">📄 Metni Yansıt</button>
        </div>
      `;

      function splitTR(word) {
        const vowels = 'aeıioöuüAEIİOÖUÜ';
        const out = []; let w = word;
        while (w.length > 0) {
          let v = -1;
          for (let i = 0; i < w.length; i++) if (vowels.includes(w[i])) { v = i; break; }
          if (v === -1) { if (out.length) out[out.length - 1] += w; else out.push(w); break; }
          let nv = -1;
          for (let i = v + 1; i < w.length; i++) if (vowels.includes(w[i])) { nv = i; break; }
          if (nv === -1) { out.push(w); break; }
          const c = nv - v - 1;
          const cut = c <= 1 ? v + 1 : (c === 2 ? v + 2 : v + 3);
          out.push(w.slice(0, cut)); w = w.slice(cut);
        }
        return out;
      }

      function renderText() {
        const el = root.querySelector('#rd-text');
        el.innerHTML = '';
        currentText.split(/\n+/).filter(Boolean).forEach(line => {
          const p = document.createElement('p');
          if (!sylColor) p.textContent = line;
          else {
            line.split(/(\s+)/).forEach(tok => {
              if (/^\s+$/.test(tok)) p.appendChild(document.createTextNode(tok));
              else splitTR(tok).forEach((s, i) => {
                const sp = document.createElement('span');
                sp.className = i % 2 === 0 ? 'syl-even' : 'syl-odd';
                sp.textContent = s; p.appendChild(sp);
              });
            });
          }
          el.appendChild(p);
        });
      }

      const sEl = root.querySelector('#rd-samples');
      samples.forEach((s, idx) => {
        const b = document.createElement('button');
        b.className = 'pill' + (idx === 0 ? ' active' : '');
        b.textContent = s.title;
        b.addEventListener('click', () => {
          sEl.querySelectorAll('.pill').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          currentText = s.text; renderText();
        });
        sEl.appendChild(b);
      });

      const box = root.querySelector('#rd-box');
      const ruler = root.querySelector('#rd-ruler');
      function moveRuler(y) {
        rulerY = Math.max(0, Math.min(Math.max(0, box.clientHeight - 52), y));
        ruler.style.top = rulerY + 'px';
      }
      box.addEventListener('mousemove', e => { if (rulerOn) moveRuler(e.clientY - box.getBoundingClientRect().top - 26); });
      box.addEventListener('touchmove', e => { if (rulerOn) moveRuler(e.touches[0].clientY - box.getBoundingClientRect().top - 26); }, { passive: true });
      const onKey = e => {
        if (!rulerOn || document.activeElement.tagName === 'TEXTAREA') return;
        if (e.key === 'ArrowDown') { e.preventDefault(); moveRuler(rulerY + 34); }
        if (e.key === 'ArrowUp') { e.preventDefault(); moveRuler(rulerY - 34); }
      };
      window.addEventListener('keydown', onKey);
      AppState.activeCleanup = () => window.removeEventListener('keydown', onKey);

      root.querySelector('#rd-ruler-btn').addEventListener('click', e => {
        rulerOn = !rulerOn; ruler.classList.toggle('visible', rulerOn);
        e.currentTarget.textContent = rulerOn ? '📏 Odak Cetveli: Açık' : '📏 Odak Cetveli: Kapalı';
      });
      root.querySelector('#rd-syl-btn').addEventListener('click', e => {
        sylColor = !sylColor;
        e.currentTarget.textContent = sylColor ? '🎨 Hece Renklendirme: Açık' : '🎨 Hece Renklendirme: Kapalı';
        e.currentTarget.classList.toggle('btn-secondary', !sylColor);
        renderText();
      });
      root.querySelector('#rd-speak').addEventListener('click', () => speak(currentText, 'tr-TR', 0.82));
      root.querySelector('#rd-stop').addEventListener('click', stopSpeech);
      root.querySelector('#rd-apply').addEventListener('click', () => {
        const v = root.querySelector('#rd-custom').value.trim();
        if (!v) return;
        currentText = v;
        sEl.querySelectorAll('.pill').forEach(x => x.classList.remove('active'));
        renderText();
      });
      renderText();
    },

    /* 5. ÇİZİM TAHTASI */
    'cizim-tahtasi'(root, topic) {
      const guides = (topic.config && topic.config.guides) || ['b', 'd', 'p', 'm', 'n', 'a', 'e', ''];
      let guide = guides[0], tool = 'pen', color = '#1D4ED8', size = 10, drawing = false, last = null;

      root.innerHTML = `
        <div class="pill-group" id="dr-guides"></div>
        <div class="draw-toolbar">
          <button class="ctrl-btn active" data-tool="pen">🖊️ Kalem</button>
          <button class="ctrl-btn" data-tool="highlighter">🖍️ Fosforlu</button>
          <button class="ctrl-btn" data-tool="eraser">🧽 Silgi</button>
          <div style="display:flex;gap:7px;margin:0 6px;">
            <button class="color-swatch active" data-c="#1D4ED8" style="background:#1D4ED8;"></button>
            <button class="color-swatch" data-c="#DC2626" style="background:#DC2626;"></button>
            <button class="color-swatch" data-c="#16A34A" style="background:#16A34A;"></button>
            <button class="color-swatch" data-c="#EA580C" style="background:#EA580C;"></button>
            <button class="color-swatch" data-c="#0F172A" style="background:#0F172A;"></button>
          </div>
          <label class="slider-wrap" style="padding:4px 10px;">Kalınlık <input type="range" id="dr-size" min="4" max="26" value="10" style="width:85px;"></label>
          <button class="btn btn-sm btn-secondary" id="dr-clear">🗑️ Temizle</button>
          <button class="btn btn-sm btn-success" id="dr-save">💾 PNG</button>
        </div>
        <div class="canvas-frame"><canvas id="dr-canvas" class="draw-canvas" width="760" height="390"></canvas></div>
      `;

      const canvas = root.querySelector('#dr-canvas');
      const ctx = canvas.getContext('2d');
      const layer = document.createElement('canvas');
      layer.width = canvas.width; layer.height = canvas.height;
      const lctx = layer.getContext('2d');

      function render() {
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 2;
        [95, 195, 295].forEach(y => {
          ctx.beginPath(); ctx.setLineDash(y === 195 ? [8, 8] : []);
          ctx.moveTo(20, y); ctx.lineTo(canvas.width - 20, y); ctx.stroke();
        });
        ctx.setLineDash([]);
        if (guide) {
          ctx.save();
          ctx.font = '700 230px Lexend, Verdana, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.lineWidth = 4; ctx.setLineDash([10, 10]); ctx.strokeStyle = '#94A3B8';
          ctx.strokeText(guide, canvas.width / 2, 200);
          ctx.restore();
        }
        ctx.drawImage(layer, 0, 0);
      }

      const gEl = root.querySelector('#dr-guides');
      guides.forEach((g, idx) => {
        const b = document.createElement('button');
        b.className = 'pill' + (idx === 0 ? ' active' : '');
        b.textContent = g === '' ? 'Boş Tahta' : g;
        b.addEventListener('click', () => {
          gEl.querySelectorAll('.pill').forEach(x => x.classList.remove('active'));
          b.classList.add('active'); guide = g;
          lctx.clearRect(0, 0, layer.width, layer.height); render();
        });
        gEl.appendChild(b);
      });

      const pt = e => {
        const r = canvas.getBoundingClientRect();
        return { x: ((e.clientX - r.left) / r.width) * canvas.width, y: ((e.clientY - r.top) / r.height) * canvas.height };
      };
      canvas.addEventListener('pointerdown', e => { drawing = true; canvas.setPointerCapture(e.pointerId); last = pt(e); });
      canvas.addEventListener('pointermove', e => {
        if (!drawing) return;
        const p = pt(e);
        lctx.save(); lctx.lineCap = 'round'; lctx.lineJoin = 'round';
        if (tool === 'eraser') { lctx.globalCompositeOperation = 'destination-out'; lctx.lineWidth = size * 2.2; }
        else if (tool === 'highlighter') { lctx.globalAlpha = 0.25; lctx.strokeStyle = color; lctx.lineWidth = size * 2.4; }
        else { lctx.strokeStyle = color; lctx.lineWidth = size; }
        lctx.beginPath(); lctx.moveTo(last.x, last.y); lctx.lineTo(p.x, p.y); lctx.stroke();
        lctx.restore(); last = p; render();
      });
      canvas.addEventListener('pointerup', () => drawing = false);
      canvas.addEventListener('pointercancel', () => drawing = false);

      root.querySelectorAll('.draw-toolbar .ctrl-btn').forEach(b => b.addEventListener('click', () => {
        root.querySelectorAll('.draw-toolbar .ctrl-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); tool = b.dataset.tool;
      }));
      root.querySelectorAll('.color-swatch').forEach(s => s.addEventListener('click', () => {
        root.querySelectorAll('.color-swatch').forEach(x => x.classList.remove('active'));
        s.classList.add('active'); color = s.dataset.c;
      }));
      root.querySelector('#dr-size').addEventListener('input', e => size = Number(e.target.value));
      root.querySelector('#dr-clear').addEventListener('click', () => { lctx.clearRect(0, 0, layer.width, layer.height); render(); });
      root.querySelector('#dr-save').addEventListener('click', () => {
        render(); const a = document.createElement('a'); a.download = 'calisma.png'; a.href = canvas.toDataURL('image/png'); a.click();
      });
      render();
    },

    /* 6. KESİRLER */
    'kesirler'(root) {
      let mode = 'pizza', num = 3, den = 4, mission = null;
      const denNames = { 2:'İkide',3:'Üçte',4:'Dörtte',5:'Beşte',6:'Altıda',7:'Yedide',8:'Sekizde',9:'Dokuzda',10:'Onda',11:'On birde',12:'On ikide' };
      const numNames = ['sıfır','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz','on','on bir','on iki'];
      const fracTR = (n, d) => n === 0 ? 'Sıfır' : (n === d ? `${denNames[d]} ${numNames[n]} (1 Tam)` : `${denNames[d]} ${numNames[n]}`);

      root.innerHTML = `
        <div class="scene-controls">
          <button class="btn btn-sm" id="fr-pizza">🍕 Pizza</button>
          <button class="btn btn-sm btn-secondary" id="fr-choco">🍫 Çikolata Barı</button>
          <button class="btn btn-sm btn-warn" id="fr-mbtn">🎯 Mini Görev</button>
        </div>
        <div class="mission-box" id="fr-mbox">
          <span id="fr-mtxt"></span>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sm btn-success" id="fr-mcheck">✅ Kontrol Et</button>
            <button class="btn btn-sm btn-secondary" id="fr-mclose">Kapat</button>
          </div>
        </div>
        <div class="fraction-stage">
          <canvas id="fr-canvas" width="320" height="290" style="max-width:100%;cursor:pointer;"></canvas>
          <div style="display:flex;flex-direction:column;align-items:center;gap:10px;">
            <div class="frac-math">
              <span id="fr-n" style="color:#EA580C;">3</span>
              <div class="frac-bar"></div>
              <span id="fr-d" style="color:#2563EB;">4</span>
            </div>
            <div id="fr-tr" style="font-weight:800;color:#1E3A8A;">Dörtte üç</div>
            <button class="btn btn-sm" id="fr-speak">🔊 Okunuşu Dinle</button>
            <div class="slider-wrap">Pay: <button class="ctrl-btn" id="fr-nm">-</button><button class="ctrl-btn" id="fr-np">+</button></div>
            <div class="slider-wrap">Payda: <button class="ctrl-btn" id="fr-dm">-</button><button class="ctrl-btn" id="fr-dp">+</button></div>
          </div>
        </div>
      `;

      const cv = root.querySelector('#fr-canvas'), ctx = cv.getContext('2d');
      function render() {
        ctx.clearRect(0, 0, cv.width, cv.height);
        root.querySelector('#fr-n').textContent = num;
        root.querySelector('#fr-d').textContent = den;
        root.querySelector('#fr-tr').textContent = fracTR(num, den);
        if (mode === 'pizza') {
          const cx = cv.width / 2, cy = cv.height / 2, r = 118;
          for (let i = 0; i < den; i++) {
            const s = -Math.PI / 2 + (i / den) * Math.PI * 2;
            const e = -Math.PI / 2 + ((i + 1) / den) * Math.PI * 2;
            const f = i < num;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, s, e); ctx.closePath();
            ctx.fillStyle = f ? '#F59E0B' : '#E2E8F0'; ctx.fill();
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r - 11, s, e); ctx.closePath();
            ctx.fillStyle = f ? '#FDE047' : '#F8FAFC'; ctx.fill();
            if (f) { const m = (s + e) / 2; ctx.fillStyle = '#DC2626'; ctx.beginPath(); ctx.arc(cx + Math.cos(m) * 58, cy + Math.sin(m) * 58, 9, 0, Math.PI * 2); ctx.fill(); }
            ctx.strokeStyle = '#78350F'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, s, e); ctx.closePath(); ctx.stroke();
          }
        } else {
          const px = 20, bw = cv.width - 40, bh = 110, ty = (cv.height - bh) / 2, cw = bw / den;
          for (let i = 0; i < den; i++) {
            const f = i < num, x = px + i * cw;
            ctx.fillStyle = f ? '#78350F' : '#F1F5F9'; ctx.fillRect(x, ty, cw, bh);
            if (f) { ctx.fillStyle = '#92400E'; ctx.fillRect(x + 4, ty + 8, Math.max(4, cw - 8), bh - 16); }
            ctx.strokeStyle = '#451A03'; ctx.lineWidth = 3; ctx.strokeRect(x, ty, cw, bh);
          }
        }
      }

      cv.addEventListener('click', () => { num = (num + 1) % (den + 1); playCorrect(); render(); });
      root.querySelector('#fr-np').addEventListener('click', () => { if (num < den) { num++; render(); } });
      root.querySelector('#fr-nm').addEventListener('click', () => { if (num > 0) { num--; render(); } });
      root.querySelector('#fr-dp').addEventListener('click', () => { if (den < 12) { den++; render(); } });
      root.querySelector('#fr-dm').addEventListener('click', () => { if (den > 2) { den--; if (num > den) num = den; render(); } });
      root.querySelector('#fr-pizza').addEventListener('click', () => { mode = 'pizza'; root.querySelector('#fr-pizza').className='btn btn-sm'; root.querySelector('#fr-choco').className='btn btn-sm btn-secondary'; render(); });
      root.querySelector('#fr-choco').addEventListener('click', () => { mode = 'choco'; root.querySelector('#fr-choco').className='btn btn-sm'; root.querySelector('#fr-pizza').className='btn btn-sm btn-secondary'; render(); });
      root.querySelector('#fr-speak').addEventListener('click', () => speak(fracTR(num, den)));

      function newMission() {
        const td = [3, 4, 5, 6, 8][Math.floor(Math.random() * 5)];
        const tn = 1 + Math.floor(Math.random() * (td - 1));
        mission = { num: tn, den: td }; den = td; num = 0; render();
        root.querySelector('#fr-mbox').classList.add('visible');
        root.querySelector('#fr-mtxt').textContent = `🎯 Görev: ${fracTR(tn, td)} (${tn}/${td}) kesrini oluştur!`;
        speak(fracTR(tn, td) + ' kesrini oluştur.');
      }
      root.querySelector('#fr-mbtn').addEventListener('click', newMission);
      root.querySelector('#fr-mclose').addEventListener('click', () => { mission = null; root.querySelector('#fr-mbox').classList.remove('visible'); });
      root.querySelector('#fr-mcheck').addEventListener('click', () => {
        if (!mission) return;
        if (num * mission.den === mission.num * den) {
          playWin(); launchConfetti(); addStar(1);
          root.querySelector('#fr-mtxt').textContent = '🎉 Harika! Doğru kesri oluşturdun! (+1 Yıldız)';
          setTimeout(newMission, 2000);
        } else { playWrong(); showToast(`Hedef: ${mission.num}/${mission.den}`); }
      });
      render();
    },

    /* 7. SAAT OKUMA (1-3. SINIF MATEMATİK) */
    'saat-okuma'(root) {
      let hour = 3, minute = 15;
      root.innerHTML = `
        <div class="fraction-stage" style="background:#EFF6FF;border-color:#BFDBFE;">
          <canvas id="clk-cv" width="280" height="280"></canvas>
          <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
            <div id="clk-digital" style="font-size:2.6rem;font-weight:800;background:#0F172A;color:#38BDF8;padding:8px 22px;border-radius:16px;letter-spacing:0.08em;">03:15</div>
            <div id="clk-tr" style="font-size:1.15rem;font-weight:800;color:#1E3A8A;text-align:center;"></div>
            <div class="scene-controls" style="margin:0;">
              <button class="btn btn-sm btn-secondary" id="clk-h-m">Saat -1</button>
              <button class="btn btn-sm" id="clk-h-p">Saat +1</button>
              <button class="btn btn-sm btn-secondary" id="clk-m-m">Dk -5</button>
              <button class="btn btn-sm" id="clk-m-p">Dk +5</button>
            </div>
            <div class="scene-controls" style="margin:0;">
              <button class="btn btn-sm btn-success" id="clk-speak">🔊 Saati Dinle</button>
              <button class="btn btn-sm btn-warn" id="clk-rand">🎲 Rastgele Saat</button>
            </div>
          </div>
        </div>
        <div class="info-card">
          <p>Kısa ibre <strong>Akrep (Saati)</strong>, uzun mavi ibre <strong>Yelkovan (Dakikayı)</strong> gösterir. Yelkovan 12’deyken tam saat, 3’teyken çeyrek geçiyor, 6’dayken buçuk, 9’dayken çeyrek var okunur.</p>
        </div>
      `;

      const cv = root.querySelector('#clk-cv'), ctx = cv.getContext('2d');
      function readClockTR(h, m) {
        const h12 = h === 0 ? 12 : (h > 12 ? h - 12 : h);
        const nextH = (h12 % 12) + 1;
        if (m === 0) return `Saat tam ${h12}`;
        if (m === 15) return `Saat ${h12}'i çeyrek geçiyor`;
        if (m === 30) return `Saat ${h12} buçuk`;
        if (m === 45) return `Saat ${nextH}'e çeyrek var`;
        if (m < 30) return `Saat ${h12}'i ${m} geçiyor`;
        return `Saat ${nextH}'e ${60 - m} var`;
      }

      function render() {
        ctx.clearRect(0, 0, 280, 280);
        const cx = 140, cy = 140, r = 122;
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 7; ctx.stroke();

        for (let i = 1; i <= 12; i++) {
          const a = (i * 30 - 90) * Math.PI / 180;
          ctx.fillStyle = '#0F172A'; ctx.font = '800 18px Lexend, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(String(i), cx + Math.cos(a) * 95, cy + Math.sin(a) * 95);
        }
        // Akrep (kırmızı, kısa)
        const ha = (((hour % 12) + minute / 60) * 30 - 90) * Math.PI / 180;
        ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ha) * 62, cy + Math.sin(ha) * 62); ctx.stroke();
        // Yelkovan (mavi, uzun)
        const ma = (minute * 6 - 90) * Math.PI / 180;
        ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ma) * 90, cy + Math.sin(ma) * 90); ctx.stroke();
        ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();

        const hh = String(hour).padStart(2, '0'), mm = String(minute).padStart(2, '0');
        root.querySelector('#clk-digital').textContent = `${hh}:${mm}`;
        root.querySelector('#clk-tr').textContent = readClockTR(hour, minute);
      }

      root.querySelector('#clk-h-p').addEventListener('click', () => { hour = (hour % 12) + 1; render(); });
      root.querySelector('#clk-h-m').addEventListener('click', () => { hour = hour === 1 ? 12 : hour - 1; render(); });
      root.querySelector('#clk-m-p').addEventListener('click', () => { minute += 5; if (minute >= 60) { minute = 0; hour = (hour % 12) + 1; } render(); });
      root.querySelector('#clk-m-m').addEventListener('click', () => { minute -= 5; if (minute < 0) { minute = 55; hour = hour === 1 ? 12 : hour - 1; } render(); });
      root.querySelector('#clk-rand').addEventListener('click', () => { hour = 1 + Math.floor(Math.random() * 12); minute = [0, 15, 30, 45, 10, 20, 40, 50][Math.floor(Math.random() * 8)]; playCorrect(); render(); });
      root.querySelector('#clk-speak').addEventListener('click', () => speak(readClockTR(hour, minute)));
      render();
    },

    /* 8. COĞRAFYA: KARADENİZ & EGE YAMAÇ YAĞIŞI */
    'cografya-yagis'(root) {
      let geoMode = 'karadeniz', geoStep = 0;
      const clouds = Array.from({ length: 5 }, (_, i) => ({ t: i / 5, dy: (i % 2) * 14 - 7 }));
      const rain = Array.from({ length: 55 }, () => ({ x: 280 + Math.random() * 190, y: 120 + Math.random() * 210, vy: 4 + Math.random() * 3 }));

      root.innerHTML = `
        <div class="scene-controls">
          <button class="btn btn-sm" id="g-karadeniz">🌊 Karadeniz (Dağlar Kıyıya Paralel)</button>
          <button class="btn btn-sm btn-secondary" id="g-ege">☀️ Ege (Dağlar Kıyıya Dik)</button>
        </div>
        <div class="scene-canvas-wrap"><canvas id="g-cv" class="scene-canvas" width="820" height="420"></canvas></div>
        <div class="scene-controls" id="g-steps">
          <button class="pill active" data-s="0">▶ Otomatik</button>
          <button class="pill" data-s="1">1. Nemli Hava</button>
          <button class="pill" data-s="2">2. Dağlara Ulaşma</button>
          <button class="pill" data-s="3">3. Yağış / Geçiş</button>
        </div>
        <div class="info-card">
          <p id="g-info"></p>
          <button class="btn btn-sm" id="g-speak">🔊 Sesli Anlat</button>
        </div>
      `;

      const cv = root.querySelector('#g-cv'), ctx = cv.getContext('2d');
      function updateText() {
        const k = [
          'Karadeniz’de dağlar kıyıya PARALEL uzanır. Denizden gelen nemli hava dik dağlara çarpıp yükselir, soğur ve denize bakan yamaca her mevsim bol yamaç yağışı bırakır.',
          '1. Aşama: Karadeniz üzerinden buharlaşan nemli hava kütlesi rüzgarla kıyıya doğru ilerler.',
          '2. Aşama: Kıyıya paralel uzanan dağlar duvar gibi set oluşturur. Nemli hava yamaca çarpıp zorunlu olarak yükselir.',
          '3. Aşama: Yükselip soğuyan bulutlar yağışı denize bakan yamaca bırakır! Kıyı yemyeşil olur, dağın arkası daha kurak kalır.'
        ];
        const e = [
          'Ege’de dağlar kıyıya DİK uzanır. Denizden gelen nemli hava ve bulutlar, dağların arasındaki geniş vadilerden geçerek iç kesimlere kadar rahatça ulaşır.',
          '1. Aşama: Ege Denizi’nden gelen ılık ve nemli hava kıyıya doğru ilerler.',
          '2. Aşama: Dağlar kıyıya dik uzandığı için arada geniş vadiler vardır; bulutlar engele takılmadan içeri süzülür.',
          '3. Aşama: Deniz etkisi ve yağış iç kesimlere kadar yayılır; kıyı ile iç kesim arasındaki iklim farkı azalır.'
        ];
        root.querySelector('#g-info').textContent = (geoMode === 'karadeniz' ? k : e)[geoStep];
      }

      root.querySelector('#g-karadeniz').addEventListener('click', () => { geoMode = 'karadeniz'; root.querySelector('#g-karadeniz').className='btn btn-sm'; root.querySelector('#g-ege').className='btn btn-sm btn-secondary'; updateText(); });
      root.querySelector('#g-ege').addEventListener('click', () => { geoMode = 'ege'; root.querySelector('#g-ege').className='btn btn-sm'; root.querySelector('#g-karadeniz').className='btn btn-sm btn-secondary'; updateText(); });
      root.querySelectorAll('#g-steps .pill').forEach(p => p.addEventListener('click', () => {
        root.querySelectorAll('#g-steps .pill').forEach(x => x.classList.remove('active'));
        p.classList.add('active'); geoStep = Number(p.dataset.s); updateText();
      }));
      root.querySelector('#g-speak').addEventListener('click', () => speak(root.querySelector('#g-info').textContent));
      updateText();

      function loop(time) {
        const w = cv.width, h = cv.height;
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, geoMode === 'karadeniz' ? '#93C5FD' : '#BAE6FD');
        sky.addColorStop(1, '#F0F9FF');
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

        if (geoMode === 'karadeniz') {
          ctx.fillStyle = '#0284C7'; ctx.fillRect(0, 330, 310, 90);
          ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2.5;
          for (let r = 0; r < 3; r++) {
            ctx.beginPath();
            for (let x = 0; x <= 300; x += 15) {
              const wy = 345 + r * 22 + Math.sin(x * 0.05 + time * 0.004 + r) * 3;
              if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
            }
            ctx.stroke();
          }
          ctx.fillStyle = '#166534';
          ctx.beginPath(); ctx.moveTo(260, 420); ctx.lineTo(295, 330); ctx.lineTo(435, 130); ctx.lineTo(525, 105); ctx.lineTo(525, 420); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#A16207';
          ctx.beginPath(); ctx.moveTo(525, 105); ctx.lineTo(665, 315); ctx.lineTo(820, 335); ctx.lineTo(820, 420); ctx.lineTo(525, 420); ctx.closePath(); ctx.fill();
          [[325,305],[355,265],[385,225],[415,185],[345,325],[395,290],[450,240]].forEach(([tx,ty]) => drawTree(ctx, tx, ty, 0.95));

          if (geoStep === 0 || geoStep === 1) {
            const sh = (time * 0.05) % 40;
            drawArrow(ctx, 60 + sh, 270, 145 + sh, 270, '#0284C7');
            drawArrow(ctx, 130 + sh, 230, 215 + sh, 230, '#0284C7');
          }
          if (geoStep === 0 || geoStep === 2) {
            const lf = (time * 0.04) % 30;
            drawArrow(ctx, 280 + lf * 0.7, 265 - lf, 360 + lf * 0.7, 175 - lf, '#1D4ED8');
          }
          clouds.forEach(c => {
            if (geoStep === 0) c.t = (c.t + 0.0022) % 1;
            let pr = c.t;
            if (geoStep === 1) pr = 0.15 + c.t * 0.25;
            if (geoStep === 2) pr = 0.45 + c.t * 0.22;
            if (geoStep === 3) pr = 0.65 + c.t * 0.30;
            const cx = 40 + pr * 410;
            const cy = cx > 240 ? 220 - ((cx - 240) / 210) * 140 + c.dy : 220 + c.dy;
            drawCloud(ctx, cx, cy, cx > 300 ? 1.1 : 0.9, cx > 300 ? '#475569' : '#FFFFFF');
          });
          if (geoStep === 0 || geoStep === 3) {
            ctx.strokeStyle = '#1D4ED8'; ctx.lineWidth = 2.6;
            rain.forEach(r => {
              r.y += r.vy; r.x += 0.6;
              const sl = 330 - ((r.x - 295) / 230) * 220;
              if (r.y > Math.min(345, sl + 25) || r.x > 495) { r.x = 300 + Math.random() * 175; r.y = 95 + Math.random() * 55; }
              ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x + 3, r.y + 13); ctx.stroke();
            });
          }
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 16px Lexend, sans-serif';
          ctx.fillText('KARADENİZ (Nem Kaynağı)', 22, 390);
          ctx.fillStyle = '#0F172A'; ctx.fillText('⛰️ Kıyıya Paralel Dik Dağlar', 370, 52);
          ctx.fillStyle = '#DCFCE7'; ctx.fillText('🌧️ Bol Yamaç Yağışı', 300, 395);
          ctx.fillStyle = '#FEF3C7'; ctx.fillText('🏜️ İç Kesim (Az Yağış)', 605, 395);
        } else {
          ctx.fillStyle = '#0284C7'; ctx.fillRect(0, 0, 210, h);
          ctx.fillStyle = '#86EFAC'; ctx.fillRect(210, 0, w - 210, h);
          ctx.fillStyle = '#0284C7';
          [105, 225, 345].forEach(vy => { ctx.beginPath(); ctx.ellipse(215, vy, 38, 28, 0, 0, Math.PI * 2); ctx.fill(); });
          [45, 165, 285].forEach((ry, i) => {
            ctx.fillStyle = '#92400E';
            ctx.beginPath(); ctx.moveTo(220, ry + 32); ctx.lineTo(280, ry - 12); ctx.lineTo(430, ry - 18); ctx.lineTo(610, ry - 10); ctx.lineTo(740, ry + 32); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#FEF3C7'; ctx.font = '700 13px Lexend, sans-serif';
            ctx.fillText('⛰️ Dağ Sırası ' + (i + 1) + ' (Kıyıya Dik)', 330, ry + 20);
          });
          const mx = (time * 0.08) % 520;
          [110, 230, 355].forEach((vy, i) => {
            let ax = 120 + ((mx + i * 160) % 580);
            if (geoStep === 1) ax = 90 + (ax % 120);
            if (geoStep === 2) ax = 240 + (ax % 210);
            if (geoStep === 3) ax = 460 + (ax % 260);
            drawArrow(ctx, ax - 45, vy, ax + 10, vy, '#0369A1');
            drawCloud(ctx, ax + 10, vy - 10, 0.72, '#FFFFFF');
          });
          ctx.fillStyle = '#FFFFFF'; ctx.font = '700 17px Lexend, sans-serif'; ctx.fillText('EGE DENİZİ', 34, 48);
          ctx.fillStyle = '#065F46'; ctx.font = '700 15px Lexend, sans-serif'; ctx.fillText('⬅ Vadiden İç Kesime Nem Geçişi ➡', 465, 396);
        }
        AppState.rafId = requestAnimationFrame(loop);
      }
      AppState.rafId = requestAnimationFrame(loop);
    },

    /* 9. SU DÖNGÜSÜ */
    'su-dongusu'(root) {
      let temp = 22;
      const vapors = Array.from({ length: 18 }, () => ({ x: 70 + Math.random() * 250, y: 230 + Math.random() * 110, sp: 0.7 + Math.random() * 0.9 }));
      const precip = Array.from({ length: 48 }, () => ({ x: 420 + Math.random() * 260, y: 110 + Math.random() * 200, vy: 2.5 + Math.random() * 2.5 }));
      root.innerHTML = `
        <div class="scene-canvas-wrap"><canvas id="w-cv" class="scene-canvas" width="820" height="420"></canvas></div>
        <div class="scene-controls">
          <div class="slider-wrap">🌡️ Sıcaklık: <strong id="w-val">22°C</strong> <input type="range" id="w-sl" min="-5" max="35" value="22"></div>
          <span class="pill active" id="w-badge">🌧️ Yağmur Yağıyor</span>
        </div>
        <div class="info-card">
          <p id="w-info">Güneş ısısıyla denizden buharlaşan su yükselir, soğuyup bulut oluşturur ve yağmur olarak yeryüzüne döner. Sıcaklığı 0°C altına düşürüp kar yağışını gözlemle!</p>
          <button class="btn btn-sm" id="w-speak">🔊 Sesli Anlat</button>
        </div>
      `;
      const cv = root.querySelector('#w-cv'), ctx = cv.getContext('2d');
      root.querySelector('#w-sl').addEventListener('input', e => {
        temp = Number(e.target.value);
        root.querySelector('#w-val').textContent = temp + '°C';
        root.querySelector('#w-badge').textContent = temp <= 0 ? '❄️ Kar Yağıyor' : (temp < 15 ? '🌧️ Serin Yağmur' : '☀️ Hızlı Buharlaşma');
      });
      root.querySelector('#w-speak').addEventListener('click', () => speak(root.querySelector('#w-info').textContent));
      function loop(time) {
        const w = cv.width, h = cv.height, cold = temp <= 0, ef = Math.max(0.25, (temp + 8) / 26);
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, cold ? '#CBD5E1' : '#7DD3FC'); g.addColorStop(1, '#F0F9FF');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = cold ? '#FDE68A' : '#FACC15'; ctx.beginPath(); ctx.arc(105, 80, 34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = cold ? '#38BDF8' : '#0284C7'; ctx.fillRect(0, 330, 410, 90);
        ctx.fillStyle = cold ? '#E2E8F0' : '#22C55E';
        ctx.beginPath(); ctx.moveTo(380, 420); ctx.lineTo(410, 330); ctx.lineTo(590, 220); ctx.lineTo(740, 155); ctx.lineTo(820, 240); ctx.lineTo(820, 420); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#0EA5E9'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(640, 215); ctx.quadraticCurveTo(510, 290, 395, 345); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;
        vapors.forEach(v => { v.y -= v.sp * ef; if (v.y < 115) { v.y = 328; v.x = 65 + Math.random() * 270; } ctx.beginPath(); ctx.moveTo(v.x, v.y); ctx.quadraticCurveTo(v.x + 8, v.y - 10, v.x, v.y - 20); ctx.stroke(); });
        const cd = Math.sin(time * 0.0012) * 14;
        drawCloud(ctx, 220 + cd, 90, 1.0, '#FFFFFF'); drawCloud(ctx, 470 + cd, 82, 1.35, '#64748B'); drawCloud(ctx, 585 - cd * 0.6, 95, 1.2, '#475569');
        precip.forEach(p => {
          p.y += cold ? p.vy * 0.45 : p.vy * 1.45;
          if (p.y > 315) { p.y = 105 + Math.random() * 25; p.x = 445 + Math.random() * 235; }
          if (cold) { ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill(); }
          else { ctx.strokeStyle = '#1D4ED8'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2, p.y + 12); ctx.stroke(); }
        });
        ctx.fillStyle = '#0F172A'; ctx.font = '700 15px Lexend, sans-serif';
        ctx.fillText('1. Buharlaşma ↑', 145, 295); ctx.fillText('2. Yoğuşma', 350, 52); ctx.fillText(cold ? '3. Yağış (Kar) ↓' : '3. Yağış (Yağmur) ↓', 520, 175);
        AppState.rafId = requestAnimationFrame(loop);
      }
      AppState.rafId = requestAnimationFrame(loop);
    },

    /* 10. FOTOSENTEZ */
    'fotosentez'(root) {
      let isDay = true;
      root.innerHTML = `
        <div class="scene-controls">
          <button class="btn btn-sm" id="ph-day">☀️ Gündüz (Işık Var)</button>
          <button class="btn btn-sm btn-secondary" id="ph-night">🌙 Gece (Işık Yok)</button>
        </div>
        <div class="scene-canvas-wrap"><canvas id="ph-cv" class="scene-canvas" width="820" height="420"></canvas></div>
        <div class="info-card">
          <p id="ph-info">Gündüz güneş ışığı altında bitki; kökleriyle su (H₂O), yapraklarıyla karbondioksit (CO₂) alır. Kendi besinini üretir ve oksijen (O₂) verir.</p>
          <button class="btn btn-sm" id="ph-speak">🔊 Sesli Anlat</button>
        </div>
      `;
      const cv = root.querySelector('#ph-cv'), ctx = cv.getContext('2d');
      root.querySelector('#ph-day').addEventListener('click', () => { isDay = true; root.querySelector('#ph-day').className='btn btn-sm'; root.querySelector('#ph-night').className='btn btn-sm btn-secondary'; root.querySelector('#ph-info').textContent='Gündüz güneş ışığı altında bitki; kökleriyle su (H₂O), yapraklarıyla karbondioksit (CO₂) alır. Kendi besinini üretir ve oksijen (O₂) verir.'; });
      root.querySelector('#ph-night').addEventListener('click', () => { isDay = false; root.querySelector('#ph-night').className='btn btn-sm'; root.querySelector('#ph-day').className='btn btn-sm btn-secondary'; root.querySelector('#ph-info').textContent='Gece ışık olmadığı için fotosentez durur. Bitkiler fotosentez yapmak için ışık enerjisine ihtiyaç duyar.'; });
      root.querySelector('#ph-speak').addEventListener('click', () => speak(root.querySelector('#ph-info').textContent));
      function loop(time) {
        const w = cv.width, h = cv.height;
        ctx.fillStyle = isDay ? '#BAE6FD' : '#0F172A'; ctx.fillRect(0, 0, w, 315);
        ctx.fillStyle = '#78350F'; ctx.fillRect(0, 315, w, h - 315);
        if (isDay) {
          ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(110, 80, 38, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(250,204,21,0.65)'; ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -time * 0.04;
          for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(145, 95 + i * 16); ctx.lineTo(355, 165 + i * 24); ctx.stroke(); }
          ctx.setLineDash([]);
        } else {
          ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.arc(110, 80, 28, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(124, 72, 25, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = '#D97706'; ctx.lineWidth = 5;
        [[410,315,360,375],[410,315,410,390],[410,315,460,375]].forEach(([a,b,c,d]) => { ctx.beginPath(); ctx.moveTo(a,b); ctx.lineTo(c,d); ctx.stroke(); });
        ctx.strokeStyle = '#15803D'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(410, 320); ctx.lineTo(410, 140); ctx.stroke();
        [[355,225,58,24,-0.35],[465,200,58,24,0.35],[365,155,48,20,-0.5],[455,145,48,20,0.5]].forEach(([x,y,rx,ry,r]) => {
          ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.fillStyle = isDay ? '#22C55E' : '#166534';
          ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        });
        ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(410, 125, 22, 0, Math.PI * 2); ctx.fill();
        if (isDay) {
          const p = (time * 0.00055) % 1;
          for (let i = 0; i < 3; i++) {
            const wp = (p + i / 3) % 1;
            ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(410, 380 - wp * 190, 9, 0, Math.PI * 2); ctx.fill();
            const ox = 505 + wp * 140, oy = 185 - wp * 95;
            ctx.fillStyle = '#0EA5E9'; ctx.beginPath(); ctx.arc(ox, oy, 15, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFF'; ctx.font = '700 12px Lexend, sans-serif'; ctx.fillText('O₂', ox - 8, oy + 4);
          }
          for (let i = 0; i < 2; i++) {
            const cp = (p + i * 0.5) % 1, cx = 190 + cp * 155;
            ctx.fillStyle = '#64748B'; ctx.beginPath(); ctx.arc(cx, 240, 15, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#FFF'; ctx.font = '700 11px Lexend, sans-serif'; ctx.fillText('CO₂', cx - 11, 244);
          }
          ctx.fillStyle = '#0F172A'; ctx.font = '700 15px Lexend, sans-serif';
          ctx.fillText('CO₂ Girer ➡', 180, 282); ctx.fillText('O₂ Çıkar ➡', 565, 138);
          ctx.fillStyle = '#FEF08A'; ctx.fillText('💧 Kökten Su (H₂O)', 475, 368);
        } else {
          ctx.fillStyle = '#F8FAFC'; ctx.font = '700 18px Lexend, sans-serif'; ctx.fillText('🌙 Işık Yok → Fotosentez Durdu', 270, 58);
        }
        AppState.rafId = requestAnimationFrame(loop);
      }
      AppState.rafId = requestAnimationFrame(loop);
    },

    /* 11. DÜNYA'NIN DÖNÜŞÜ */
    'dunya-donusu'(root) {
      let ang = 0, spd = 1.5;
      root.innerHTML = `
        <div class="scene-canvas-wrap"><canvas id="ea-cv" class="scene-canvas" width="820" height="420"></canvas></div>
        <div class="scene-controls">
          <div class="slider-wrap">⏩ Dönüş Hızı: <input type="range" id="ea-sl" min="0" max="4" step="0.5" value="1.5"></div>
          <span class="pill active" id="ea-st">🇹🇷 Türkiye'de: ☀️ Gündüz</span>
        </div>
        <div class="info-card">
          <p>Dünya kendi ekseni etrafında batıdan doğuya doğru 24 saatte bir tam tur döner. Güneş'e bakan tarafta gündüz, diğer tarafta gece oluşur.</p>
          <button class="btn btn-sm" id="ea-speak">🔊 Sesli Anlat</button>
        </div>
      `;
      const cv = root.querySelector('#ea-cv'), ctx = cv.getContext('2d');
      root.querySelector('#ea-sl').addEventListener('input', e => spd = Number(e.target.value));
      root.querySelector('#ea-speak').addEventListener('click', () => speak("Dünya kendi ekseni etrafında batıdan doğuya doğru 24 saatte bir tam tur döner. Güneşe bakan tarafta gündüz, diğer tarafta gece oluşur."));
      function loop() {
        const w = cv.width, h = cv.height;
        ctx.fillStyle = '#0B1120'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        for (let i = 0; i < 40; i++) ctx.fillRect((i * 97) % w, (i * 53) % h, 2, 2);
        const sg = ctx.createRadialGradient(85, h / 2, 20, 85, h / 2, 130);
        sg.addColorStop(0, '#FEF08A'); sg.addColorStop(0.5, '#F59E0B'); sg.addColorStop(1, 'rgba(245,158,11,0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(85, h / 2, 130, 0, Math.PI * 2); ctx.fill();
        for (let y = 110; y <= 310; y += 50) drawArrow(ctx, 185, y, 330, y, 'rgba(253,224,71,0.55)');
        const cx = 540, cy = h / 2, r = 118;
        ang = (ang + 0.012 * spd) % (Math.PI * 2);
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
        ctx.fillStyle = '#0284C7'; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
        ctx.fillStyle = '#22C55E';
        for (let k = -1; k <= 1; k++) {
          if (Math.cos(ang + k * 2.1) > -0.25) {
            ctx.beginPath(); ctx.ellipse(cx + Math.sin(ang + k * 2.1) * r, cy - 25 + k * 35, 38, 26, 0.3, 0, Math.PI * 2); ctx.fill();
          }
        }
        const trX = cx + Math.cos(ang) * (r * 0.72), trY = cy - 28;
        ctx.fillStyle = 'rgba(2,6,23,0.72)'; ctx.fillRect(cx, cy - r, r, r * 2);
        if (Math.sin(ang) >= -0.15) {
          ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(trX, trY, 9, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#FFF'; ctx.lineWidth = 2.5; ctx.stroke();
          ctx.fillStyle = '#FFF'; ctx.font = '700 13px Lexend, sans-serif'; ctx.fillText('🇹🇷 TR', trX - 18, trY - 14);
        }
        ctx.restore();
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#FEF08A'; ctx.font = '700 16px Lexend, sans-serif'; ctx.fillText('☀️ GÜNEŞ', 48, 390);
        ctx.fillStyle = '#BAE6FD'; ctx.fillText('☀️ GÜNDÜZ', cx - 108, 54);
        ctx.fillStyle = '#94A3B8'; ctx.fillText('🌙 GECE', cx + 32, 54);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const st = ca < -0.25 ? '☀️ Gündüz' : (ca > 0.25 ? '🌙 Gece' : (sa > 0 ? '🌇 Akşam' : '🌅 Sabah'));
        root.querySelector('#ea-st').textContent = "🇹🇷 Türkiye'de: " + st;
        AppState.rafId = requestAnimationFrame(loop);
      }
      AppState.rafId = requestAnimationFrame(loop);
    },

    /* 12. MADDENİN HALLERİ (TANECİK ANİMASYONU) */
    'maddenin-halleri'(root) {
      let temp = -10;
      const particles = Array.from({ length: 30 }, (_, i) => ({
        gx: 255 + (i % 6) * 58, gy: 245 + Math.floor(i / 6) * 32,
        x: 255 + (i % 6) * 58, y: 245 + Math.floor(i / 6) * 32,
        vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.5) * 4
      }));
      root.innerHTML = `
        <div class="scene-canvas-wrap"><canvas id="mt-cv" class="scene-canvas" width="820" height="400"></canvas></div>
        <div class="scene-controls">
          <div class="slider-wrap">🔥 Sıcaklık: <strong id="mt-val">-10°C</strong> <input type="range" id="mt-sl" min="-20" max="130" value="-10"></div>
          <span class="pill active" id="mt-badge">🧊 Katı Hal (Buz)</span>
        </div>
        <div class="info-card">
          <p id="mt-info">Katı halde tanecikler birbirine çok yakındır ve sadece oldukları yerde titreşirler. Sıcaklığı artırarak erimeyi (0°C) ve kaynamayı (100°C) gözlemle!</p>
          <button class="btn btn-sm" id="mt-speak">🔊 Sesli Anlat</button>
        </div>
      `;
      const cv = root.querySelector('#mt-cv'), ctx = cv.getContext('2d');
      root.querySelector('#mt-sl').addEventListener('input', e => {
        temp = Number(e.target.value);
        root.querySelector('#mt-val').textContent = temp + '°C';
        const b = root.querySelector('#mt-badge'), inf = root.querySelector('#mt-info');
        if (temp < 0) {
          b.textContent = '🧊 Katı Hal (Buz)';
          inf.textContent = 'Katı halde tanecikler düzenli dizilidir ve sadece titreşim hareketi yaparlar. Belirli bir şekilleri vardır.';
        } else if (temp < 100) {
          b.textContent = '💧 Sıvı Hal (Su)';
          inf.textContent = '0°C üzerinde buz eridi! Sıvı halde tanecikler birbirinin üzerinden kayarak öteleme ve dönme hareketi yaparlar.';
        } else {
          b.textContent = '💨 Gaz Hal (Su Buharı)';
          inf.textContent = '100°C üzerinde su kaynayıp gaza geçti! Gaz tanecikleri aralarında büyük boşluklarla çok hızlı ve serbest hareket ederler.';
        }
      });
      root.querySelector('#mt-speak').addEventListener('click', () => speak(root.querySelector('#mt-info').textContent));
      function loop() {
        ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, cv.width, cv.height);
        // Beher (kap)
        ctx.fillStyle = temp < 0 ? '#E0F2FE' : (temp < 100 ? '#DBEAFE' : '#FEF3C7');
        ctx.fillRect(210, 70, 400, 305);
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(210, 60); ctx.lineTo(210, 375); ctx.lineTo(610, 375); ctx.lineTo(610, 60); ctx.stroke();

        const isSolid = temp < 0, isLiquid = temp >= 0 && temp < 100;
        particles.forEach(p => {
          if (isSolid) {
            p.x += (p.gx - p.x) * 0.15 + (Math.random() - 0.5) * 1.4;
            p.y += (p.gy - p.y) * 0.15 + (Math.random() - 0.5) * 1.4;
          } else if (isLiquid) {
            p.x += p.vx * 0.7; p.y += p.vy * 0.6;
            if (p.x < 230 || p.x > 590) p.vx *= -1;
            if (p.y < 215 || p.y > 358) p.vy *= -1;
            p.y = Math.max(215, Math.min(358, p.y));
          } else {
            p.x += p.vx * 2.1; p.y += p.vy * 2.1;
            if (p.x < 230 || p.x > 590) p.vx *= -1;
            if (p.y < 85 || p.y > 358) p.vy *= -1;
          }
          ctx.fillStyle = isSolid ? '#0284C7' : (isLiquid ? '#2563EB' : '#EA580C');
          ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
        });
        ctx.fillStyle = '#0F172A'; ctx.font = '800 18px Lexend, sans-serif';
        ctx.fillText(isSolid ? 'KATI (Sadece Titreşim)' : (isLiquid ? 'SIVI (Akışkan & Kayma)' : 'GAZ (Hızlı & Serbest Hareket)'), 280, 42);
        AppState.rafId = requestAnimationFrame(loop);
      }
      AppState.rafId = requestAnimationFrame(loop);
    },

    /* 13. BASİT ELEKTRİK DEVRESİ */
    'elektrik-devresi'(root) {
      let swOn = true, batteries = 1, flow = 0;
      root.innerHTML = `
        <div class="scene-controls">
          <button class="btn btn-sm btn-success" id="el-sw">🔌 Anahtar: KAPALI (Işık Yanıyor)</button>
          <div class="slider-wrap">🔋 Pil Sayısı: <strong id="el-bval">1</strong> <input type="range" id="el-bsl" min="1" max="3" value="1" style="width:100px;"></div>
        </div>
        <div class="scene-canvas-wrap"><canvas id="el-cv" class="scene-canvas" width="820" height="400"></canvas></div>
        <div class="info-card">
          <p id="el-info">Anahtar kapalıyken devre tamamlanır, elektrik enerjisi kablolardan akarak ampulü yakar. Pil sayısını artırdıkça ampulün parlaklığı artar!</p>
          <button class="btn btn-sm" id="el-speak">🔊 Sesli Anlat</button>
        </div>
      `;
      const cv = root.querySelector('#el-cv'), ctx = cv.getContext('2d');
      root.querySelector('#el-sw').addEventListener('click', e => {
        swOn = !swOn;
        e.currentTarget.textContent = swOn ? '🔌 Anahtar: KAPALI (Işık Yanıyor)' : '⭕ Anahtar: AÇIK (Işık Sönük)';
        e.currentTarget.className = swOn ? 'btn btn-sm btn-success' : 'btn btn-sm btn-warn';
      });
      root.querySelector('#el-bsl').addEventListener('input', e => {
        batteries = Number(e.target.value);
        root.querySelector('#el-bval').textContent = batteries;
      });
      root.querySelector('#el-speak').addEventListener('click', () => speak(root.querySelector('#el-info').textContent));
      function loop() {
        ctx.fillStyle = swOn ? '#0F172A' : '#1E293B'; ctx.fillRect(0, 0, cv.width, cv.height);
        // Kablo dikdörtgeni
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 8;
        ctx.strokeRect(160, 105, 500, 210);
        // Ampul (üst orta)
        const bx = 410, by = 105;
        if (swOn) {
          const glowR = 55 + batteries * 32;
          const gr = ctx.createRadialGradient(bx, by, 10, bx, by, glowR);
          gr.addColorStop(0, 'rgba(253,224,71,0.95)');
          gr.addColorStop(1, 'rgba(253,224,71,0)');
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(bx, by, glowR, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = swOn ? '#FEF08A' : '#475569';
        ctx.beginPath(); ctx.arc(bx, by, 30, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 3; ctx.stroke();

        // Piller (alt orta)
        const startX = 410 - (batteries * 64) / 2;
        for (let i = 0; i < batteries; i++) {
          const px = startX + i * 64;
          ctx.fillStyle = '#0284C7'; ctx.fillRect(px, 292, 54, 46);
          ctx.fillStyle = '#F59E0B'; ctx.fillRect(px + 54, 305, 7, 20);
          ctx.fillStyle = '#FFF'; ctx.font = '800 16px Lexend, sans-serif'; ctx.fillText('1.5V', px + 8, 321);
        }

        // Anahtar (sol kenar)
        ctx.fillStyle = '#1E293B'; ctx.fillRect(145, 175, 30, 70);
        ctx.strokeStyle = swOn ? '#22C55E' : '#EF4444'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(160, 240);
        if (swOn) ctx.lineTo(160, 180); else ctx.lineTo(125, 190);
        ctx.stroke();

        // Elektron akışı
        if (swOn) {
          flow = (flow + 1.2 * batteries) % 100;
          ctx.fillStyle = '#38BDF8';
          const perim = 2 * (500 + 210);
          for (let k = 0; k < 18; k++) {
            const d = ((k / 18) * perim + flow * 14) % perim;
            let ex = 160, ey = 105;
            if (d < 500) { ex = 160 + d; ey = 105; }
            else if (d < 710) { ex = 660; ey = 105 + (d - 500); }
            else if (d < 1210) { ex = 660 - (d - 710); ey = 315; }
            else { ex = 160; ey = 315 - (d - 1210); }
            ctx.beginPath(); ctx.arc(ex, ey, 6, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.fillStyle = '#F8FAFC'; ctx.font = '700 15px Lexend, sans-serif';
        ctx.fillText('💡 Ampul (Parlaklık: ' + (swOn ? '★'.repeat(batteries) : 'Sönük') + ')', 310, 48);
        ctx.fillText('🔋 Güç Kaynağı (' + batteries + ' Pil)', 325, 372);
        ctx.fillText('🔌 Anahtar', 42, 215);
        AppState.rafId = requestAnimationFrame(loop);
      }
      AppState.rafId = requestAnimationFrame(loop);
    },

    /* 14. GÜNEŞ SİSTEMİ */
    'gunes-sistemi'(root) {
      const planets = [
        { name: 'Merkür', r: 58, sz: 6, sp: 0.025, c: '#94A3B8', info: 'Merkür: Güneş’e en yakın ve en küçük gezegendir. İç (karasal) gezegendir.' },
        { name: 'Venüs', r: 84, sz: 9, sp: 0.019, c: '#FBBF24', info: 'Venüs: Kalın atmosferi nedeniyle Güneş sisteminin en sıcak gezegenidir.' },
        { name: 'Dünya', r: 112, sz: 10, sp: 0.015, c: '#38BDF8', info: 'Dünya: Üzerinde yaşam olduğu bilinen tek gezegendir. Tek doğal uydusu Ay’dır.' },
        { name: 'Mars', r: 140, sz: 8, sp: 0.012, c: '#EF4444', info: 'Mars: Yüzeyindeki demir oksitten dolayı Kızıl Gezegen olarak bilinir.' },
        { name: 'Jüpiter', r: 180, sz: 18, sp: 0.008, c: '#D97706', info: 'Jüpiter: Güneş sisteminin en büyük gezegenidir. Dış (gazsal) gezegendir.' },
        { name: 'Satürn', r: 222, sz: 15, sp: 0.006, c: '#FDE047', ring: true, info: 'Satürn: Buz ve kaya parçalarından oluşan görkemli halkalarıyla tanınır.' },
        { name: 'Uranüs', r: 262, sz: 12, sp: 0.0045, c: '#67E8F9', info: 'Uranüs: Yan yatmış varil gibi dönen buz devidir.' },
        { name: 'Neptün', r: 298, sz: 12, sp: 0.0035, c: '#3B82F6', info: 'Neptün: Güneş’e en uzak ve en rüzgarlı gezegendir.' }
      ];
      let selected = 2, t0 = 0;
      root.innerHTML = `
        <div class="pill-group" id="ss-pills" style="justify-content:center;"></div>
        <div class="scene-canvas-wrap"><canvas id="ss-cv" class="scene-canvas" width="820" height="420"></canvas></div>
        <div class="info-card">
          <p id="ss-info">${planets[2].info}</p>
          <button class="btn btn-sm" id="ss-speak">🔊 Gezegeni Dinle</button>
        </div>
      `;
      const pEl = root.querySelector('#ss-pills');
      planets.forEach((pl, i) => {
        const b = document.createElement('button');
        b.className = 'pill' + (i === selected ? ' active' : '');
        b.textContent = pl.name;
        b.addEventListener('click', () => {
          pEl.querySelectorAll('.pill').forEach(x => x.classList.remove('active'));
          b.classList.add('active'); selected = i;
          root.querySelector('#ss-info').textContent = pl.info;
          playCorrect();
        });
        pEl.appendChild(b);
      });
      root.querySelector('#ss-speak').addEventListener('click', () => speak(planets[selected].info));
      const cv = root.querySelector('#ss-cv'), ctx = cv.getContext('2d');
      function loop() {
        t0 += 1;
        const cx = cv.width / 2, cy = cv.height / 2;
        ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.fill();
        planets.forEach((pl, i) => {
          ctx.strokeStyle = i === selected ? 'rgba(56,189,248,0.8)' : 'rgba(148,163,184,0.25)';
          ctx.lineWidth = i === selected ? 2.5 : 1;
          ctx.beginPath(); ctx.ellipse(cx, cy, pl.r * 1.25, pl.r * 0.62, 0, 0, Math.PI * 2); ctx.stroke();
          const a = t0 * pl.sp + i * 0.9;
          const x = cx + Math.cos(a) * pl.r * 1.25, y = cy + Math.sin(a) * pl.r * 0.62;
          if (pl.ring) {
            ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.ellipse(x, y, pl.sz + 10, 6, -0.3, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.fillStyle = pl.c; ctx.beginPath(); ctx.arc(x, y, pl.sz, 0, Math.PI * 2); ctx.fill();
          if (i === selected) {
            ctx.strokeStyle = '#FFF'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, pl.sz + 5, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = '#FFF'; ctx.font = '700 13px Lexend, sans-serif'; ctx.fillText(pl.name, x - 20, y - pl.sz - 9);
          }
        });
        AppState.rafId = requestAnimationFrame(loop);
      }
      AppState.rafId = requestAnimationFrame(loop);
    },

    /* 15. İNGİLİZCE KELİME KARTLARI */
    'ingilizce-kartlar'(root, topic) {
      const cards = (topic.config && topic.config.cards) || [
        { emoji: '🍎', en: 'Apple', tr: 'Elma' },
        { emoji: '📚', en: 'Book', tr: 'Kitap' },
        { emoji: '🏫', en: 'School', tr: 'Okul' }
      ];
      let quizTarget = null;
      root.innerHTML = `
        <div class="scene-controls">
          <button class="btn btn-sm btn-warn" id="en-quiz-btn">🎧 Dinle & Bul Oyunu</button>
          <button class="btn btn-sm btn-secondary" id="en-repeat-btn" style="display:none;">🔊 Tekrar Dinle</button>
        </div>
        <div class="feedback-msg" id="en-fb" style="margin-bottom:12px;">Kartlara tıklayarak İngilizce telaffuzunu dinle ve Türkçesini gör!</div>
        <div class="en-grid" id="en-grid"></div>
      `;
      const grid = root.querySelector('#en-grid');
      cards.forEach((c) => {
        const div = document.createElement('div');
        div.className = 'en-card';
        div.innerHTML = `<div class="en-emoji">${c.emoji}</div><div class="en-word">${c.en}</div><div class="en-tr" style="visibility:hidden;">${c.tr}</div>`;
        div.addEventListener('click', () => {
          if (quizTarget) {
            if (c.en === quizTarget.en) {
              playWin(); launchConfetti(); addStar(1);
              div.classList.add('flipped'); div.querySelector('.en-tr').style.visibility = 'visible';
              root.querySelector('#en-fb').textContent = `🎉 Harika! "${c.en}" = ${c.tr} (+1 Yıldız)`;
              quizTarget = null; root.querySelector('#en-repeat-btn').style.display = 'none';
            } else { playWrong(); root.querySelector('#en-fb').textContent = '🤔 Tekrar dinleyip başka karta bak!'; }
          } else {
            div.classList.toggle('flipped');
            const trEl = div.querySelector('.en-tr');
            trEl.style.visibility = div.classList.contains('flipped') ? 'visible' : 'hidden';
            speak(c.en, 'en-US', 0.85);
          }
        });
        grid.appendChild(div);
      });
      root.querySelector('#en-quiz-btn').addEventListener('click', () => {
        quizTarget = cards[Math.floor(Math.random() * cards.length)];
        root.querySelectorAll('.en-card').forEach(el => { el.classList.remove('flipped'); el.querySelector('.en-tr').style.visibility = 'hidden'; });
        root.querySelector('#en-repeat-btn').style.display = 'inline-flex';
        root.querySelector('#en-fb').textContent = '🎧 Duyduğun İngilizce kelimenin kartına tıkla!';
        speak(quizTarget.en, 'en-US', 0.82);
      });
      root.querySelector('#en-repeat-btn').addEventListener('click', () => { if (quizTarget) speak(quizTarget.en, 'en-US', 0.82); });
    },

    /* 16. TARİH / SOSYAL BİLGİLER ZAMAN ŞERİDİ */
    'tarih-zaman-seridi'(root, topic) {
      const events = (topic.config && topic.config.events) || [
        { year: '1919', icon: '🚢', title: 'Samsun’a Çıkış', desc: '19 Mayıs 1919’da Mustafa Kemal Atatürk Samsun’a çıkarak Milli Mücadele’yi başlattı.' }
      ];
      let idx = 0;
      root.innerHTML = `
        <div class="timeline-bar" id="tl-bar"></div>
        <div class="tl-stage">
          <div style="font-size:3.5rem;" id="tl-icon"></div>
          <div class="tl-year" id="tl-year"></div>
          <div class="tl-title" id="tl-title"></div>
          <p id="tl-desc" style="font-size:1.02rem;color:#334155;"></p>
          <div class="scene-controls" style="margin-top:16px;margin-bottom:0;">
            <button class="btn btn-sm btn-secondary" id="tl-prev">⬅ Önceki</button>
            <button class="btn btn-sm" id="tl-speak">🔊 Sesli Dinle</button>
            <button class="btn btn-sm btn-secondary" id="tl-next">Sonraki ➡</button>
          </div>
        </div>
      `;
      const bar = root.querySelector('#tl-bar');
      function render() {
        bar.innerHTML = '';
        events.forEach((ev, i) => {
          const b = document.createElement('button');
          b.className = 'tl-node' + (i === idx ? ' active' : '');
          b.innerHTML = `<div style="font-size:1.3rem;">${ev.icon}</div><div>${ev.year}</div>`;
          b.addEventListener('click', () => { idx = i; playCorrect(); render(); });
          bar.appendChild(b);
        });
        const cur = events[idx];
        root.querySelector('#tl-icon').textContent = cur.icon;
        root.querySelector('#tl-year').textContent = cur.year;
        root.querySelector('#tl-title').textContent = cur.title;
        root.querySelector('#tl-desc').textContent = cur.desc;
      }
      root.querySelector('#tl-prev').addEventListener('click', () => { idx = (idx - 1 + events.length) % events.length; render(); });
      root.querySelector('#tl-next').addEventListener('click', () => { idx = (idx + 1) % events.length; render(); });
      root.querySelector('#tl-speak').addEventListener('click', () => { const c = events[idx]; speak(`${c.year}, ${c.title}. ${c.desc}`); });
      render();
    },

    /* 17. DENKLEM TERAZİSİ (7-8. SINIF MATEMATİK) */
    'denklem-terazi'(root) {
      const problems = [
        { a: 2, b: 3, c: 11 },
        { a: 3, b: 2, c: 14 },
        { a: 2, b: 5, c: 13 },
        { a: 4, b: 1, c: 17 }
      ];
      let pIdx = 0, step = 0; // 0: ax+b=c, 1: ax=c-b, 2: x=(c-b)/a
      root.innerHTML = `
        <div class="scene-controls">
          <button class="btn btn-sm" id="eq-s1">1. Adım: Sabit Sayıyı İki Kefeden Çıkar</button>
          <button class="btn btn-sm btn-success" id="eq-s2">2. Adım: x’i Yalnız Bırak (Böl)</button>
          <button class="btn btn-sm btn-secondary" id="eq-next">🔄 Yeni Denklem</button>
        </div>
        <div class="scene-canvas-wrap"><canvas id="eq-cv" class="scene-canvas" width="820" height="360"></canvas></div>
        <div class="info-card">
          <p id="eq-info"></p>
          <button class="btn btn-sm" id="eq-speak">🔊 Adımı Dinle</button>
        </div>
      `;
      const cv = root.querySelector('#eq-cv'), ctx = cv.getContext('2d');
      function render() {
        const { a, b, c } = problems[pIdx];
        const xVal = (c - b) / a;
        ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, cv.width, cv.height);
        // Terazi gövdesi
        ctx.fillStyle = '#334155'; ctx.fillRect(398, 175, 24, 150); ctx.fillRect(310, 315, 200, 18);
        ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(180, 185); ctx.lineTo(640, 185); ctx.stroke();
        // Sol ve Sağ Kefeler
        ctx.fillStyle = '#CBD5E1'; ctx.fillRect(120, 185, 200, 14); ctx.fillRect(500, 185, 200, 14);

        // Sol kefe kutuları
        const xCount = step < 2 ? a : 1;
        for (let i = 0; i < xCount; i++) {
          ctx.fillStyle = '#2563EB'; ctx.fillRect(132 + i * 44, 132, 38, 48);
          ctx.fillStyle = '#FFF'; ctx.font = '800 20px Lexend, sans-serif'; ctx.fillText('x', 145 + i * 44, 164);
        }
        if (step === 0) {
          ctx.fillStyle = '#F59E0B'; ctx.fillRect(132 + xCount * 44 + 8, 144, 48, 36);
          ctx.fillStyle = '#FFF'; ctx.font = '800 18px Lexend, sans-serif'; ctx.fillText('+' + b, 142 + xCount * 44 + 8, 169);
        }
        // Sağ kefe ağırlığı
        const rightVal = step === 0 ? c : (step === 1 ? (c - b) : xVal);
        ctx.fillStyle = '#16A34A'; ctx.fillRect(550, 128, 100, 52);
        ctx.fillStyle = '#FFF'; ctx.font = '800 24px Lexend, sans-serif';
        ctx.fillText(String(rightVal), 585, 163);

        // Denklem metni
        const eqText = step === 0 ? `${a}x + ${b} = ${c}` : (step === 1 ? `${a}x = ${c - b}` : `x = ${xVal}`);
        ctx.fillStyle = '#0F172A'; ctx.font = '800 32px Lexend, sans-serif';
        ctx.fillText(eqText, 330, 62);

        const msgs = [
          `Terazi dengede: ${a}x + ${b} = ${c}. Dengeyi bozmamak için iki kefeden de ${b} çıkaralım!`,
          `İki taraftan ${b} çıkardık: ${a}x = ${c - b}. Şimdi x'i bulmak için iki tarafı da ${a}'e bölelim!`,
          `🎉 Harika! İki tarafı ${a}'e böldük ve denklemi çözdük: x = ${xVal}!`
        ];
        root.querySelector('#eq-info').textContent = msgs[step];
      }
      root.querySelector('#eq-s1').addEventListener('click', () => { step = 1; playCorrect(); render(); });
      root.querySelector('#eq-s2').addEventListener('click', () => { step = 2; playWin(); launchConfetti(); addStar(1); render(); });
      root.querySelector('#eq-next').addEventListener('click', () => { pIdx = (pIdx + 1) % problems.length; step = 0; render(); });
      root.querySelector('#eq-speak').addEventListener('click', () => speak(root.querySelector('#eq-info').textContent));
      render();
    }
  };

  /* ============================================================
     ÖĞRENCİ SINIF UYGULAMASI (KLASÖR GEZGİNİ)
  ============================================================ */
  function initGradeApp(gradeData) {
    AppState.gradeData = gradeData;
    const isTeacherMode = new URLSearchParams(window.location.search).get('ogretmen') === '1';

    setupTopbar(`${gradeData.label} Ders Atölyesi`, String(gradeData.grade), gradeData.color);
    renderSubjectsView(isTeacherMode);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    }
  }

  function renderBreadcrumbs(isTeacherMode) {
    const bar = document.getElementById('app-breadcrumbs');
    if (!bar) return;
    const gd = AppState.gradeData;
    let html = `<div class="breadcrumbs">`;
    if (!AppState.currentSubject) {
      html += `<span class="crumb-current">📁 ${gd.label} Dersleri</span>`;
    } else if (!AppState.currentTopic) {
      html += `<button class="crumb-btn" id="bc-home">📁 ${gd.label}</button><span class="crumb-sep">›</span><span class="crumb-current">${AppState.currentSubject.icon} ${AppState.currentSubject.name}</span>`;
    } else {
      html += `<button class="crumb-btn" id="bc-home">📁 ${gd.label}</button><span class="crumb-sep">›</span><button class="crumb-btn" id="bc-subj">${AppState.currentSubject.icon} ${AppState.currentSubject.name}</button><span class="crumb-sep">›</span><span class="crumb-current">${AppState.currentTopic.title}</span>`;
    }
    html += `</div>`;
    if (isTeacherMode) {
      html += `<a class="teacher-back-link" href="../index.html">⬅ Tüm Sınıflar (Öğretmen)</a>`;
    }
    bar.innerHTML = html;

    const homeBtn = bar.querySelector('#bc-home');
    if (homeBtn) homeBtn.addEventListener('click', () => { cleanupActiveLesson(); AppState.currentSubject = null; AppState.currentTopic = null; renderSubjectsView(isTeacherMode); });
    const subjBtn = bar.querySelector('#bc-subj');
    if (subjBtn) subjBtn.addEventListener('click', () => { cleanupActiveLesson(); AppState.currentTopic = null; renderTopicsView(AppState.currentSubject, isTeacherMode); });
  }

  function renderSubjectsView(isTeacherMode) {
    cleanupActiveLesson();
    AppState.currentSubject = null; AppState.currentTopic = null;
    renderBreadcrumbs(isTeacherMode);

    const gd = AppState.gradeData;
    const main = document.getElementById('app-main');
    main.innerHTML = `
      <div class="hero-card">
        <div>
          <h1>🎒 ${gd.label} — ${gd.level} Müfredatı</h1>
          <p>${gd.subtitle}</p>
        </div>
        <div style="font-weight:800;background:rgba(255,255,255,0.18);padding:10px 16px;border-radius:14px;">
          📂 ${gd.subjects.length} Ders Klasörü
        </div>
      </div>
      <div class="folder-grid" id="subject-grid"></div>
    `;

    const grid = main.querySelector('#subject-grid');
    gd.subjects.forEach(subj => {
      const card = document.createElement('button');
      card.className = 'folder-card';
      card.style.setProperty('--folder-color', subj.color);
      card.style.setProperty('--folder-soft', subj.soft);
      card.innerHTML = `
        <div class="folder-top">
          <div class="folder-icon">${subj.icon}</div>
          <div>
            <div class="folder-title">${subj.name}</div>
            <div class="folder-meta">${subj.topics.length} etkileşimli konu</div>
          </div>
        </div>
        <div class="folder-desc">${subj.desc}</div>
      `;
      card.addEventListener('click', () => renderTopicsView(subj, isTeacherMode));
      grid.appendChild(card);
    });
  }

  function renderTopicsView(subj, isTeacherMode) {
    cleanupActiveLesson();
    AppState.currentSubject = subj; AppState.currentTopic = null;
    renderBreadcrumbs(isTeacherMode);

    const main = document.getElementById('app-main');
    main.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">${subj.icon} ${subj.name} Klasörü</h2>
            <p class="panel-subtitle">İşlemek istediğin animasyonlu konuyu seç.</p>
          </div>
          <button class="btn btn-sm btn-secondary" id="back-to-subj">⬅ Derslere Dön</button>
        </div>
        <div class="topic-grid" id="topic-grid"></div>
      </div>
    `;
    main.querySelector('#back-to-subj').addEventListener('click', () => renderSubjectsView(isTeacherMode));

    const grid = main.querySelector('#topic-grid');
    subj.topics.forEach(topic => {
      const card = document.createElement('div');
      card.className = 'topic-card';
      card.innerHTML = `
        <span class="topic-badge">${topic.badge || '🎬 Animasyon'}</span>
        <div>
          <h3 style="font-size:1.1rem;font-weight:800;color:#0F172A;margin-bottom:4px;">${topic.icon} ${topic.title}</h3>
          <p style="font-size:0.88rem;color:var(--muted-text);">${topic.desc}</p>
        </div>
        <button class="btn btn-sm" style="align-self:flex-start;">▶ Dersi Başlat</button>
      `;
      card.addEventListener('click', () => renderLessonView(subj, topic, isTeacherMode));
      grid.appendChild(card);
    });
  }

  function renderLessonView(subj, topic, isTeacherMode) {
    cleanupActiveLesson();
    AppState.currentSubject = subj; AppState.currentTopic = topic;
    renderBreadcrumbs(isTeacherMode);

    const main = document.getElementById('app-main');
    main.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2 class="panel-title">${topic.icon} ${topic.title}</h2>
            <p class="panel-subtitle">${topic.desc}</p>
          </div>
          <button class="btn btn-sm btn-secondary" id="back-to-topics">⬅ Konulara Dön</button>
        </div>
        <div id="lesson-stage"></div>
      </div>
    `;
    main.querySelector('#back-to-topics').addEventListener('click', () => renderTopicsView(subj, isTeacherMode));

    const stage = main.querySelector('#lesson-stage');
    const engineFn = Engines[topic.engine];
    if (engineFn) engineFn(stage, topic);
    else stage.innerHTML = '<p>Bu konu için motor yüklenemedi.</p>';
  }

  /* ============================================================
     ÖĞRETMEN ANA PORTALI (1-8. SINIF KLASÖRLERİ)
  ============================================================ */
  function initTeacherPortal(gradesList) {
    setupTopbar('Disleksi & Müfredat Atölyesi (Öğretmen)', '1-8', '#1E3A8A');
    const main = document.getElementById('app-main');
    main.innerHTML = `
      <div class="hero-card">
        <div>
          <h1>🎓 1–8. Sınıf Öğretmen Klasör Paneli</h1>
          <p>Güncel MEB müfredatına uygun ders klasörlerine girin veya öğrencinize <strong>sadece kendi sınıfını</strong> açan izole PWA linkini tek tıkla kopyalayıp gönderin.</p>
        </div>
      </div>
      <div class="folder-grid" id="grades-grid"></div>
    `;
    const grid = main.querySelector('#grades-grid');
    gradesList.forEach(g => {
      const card = document.createElement('div');
      card.className = 'folder-card';
      card.style.setProperty('--folder-color', g.color);
      card.style.setProperty('--folder-soft', g.soft);
      card.style.cursor = 'default';
      card.innerHTML = `
        <div class="folder-top">
          <div class="folder-icon">${g.grade}</div>
          <div>
            <div class="folder-title">${g.label}</div>
            <div class="folder-meta">${g.level} • ${g.subjectCount} Ders</div>
          </div>
        </div>
        <div class="folder-desc">${g.summary}</div>
        <div class="folder-actions">
          <a class="btn btn-sm" href="./sinif-${g.grade}/index.html?ogretmen=1">📂 Sınıfa Gir</a>
          <button class="btn btn-sm btn-secondary copy-link-btn" data-g="${g.grade}">📋 Öğrenci Linki</button>
        </div>
      `;
      card.querySelector('.copy-link-btn').addEventListener('click', async () => {
        const studentUrl = new URL(`./sinif-${g.grade}/`, window.location.href).href;
        try {
          await navigator.clipboard.writeText(studentUrl);
          showToast(`✅ ${g.label} öğrenci linki kopyalandı!`);
        } catch {
          prompt(`${g.label} Öğrenci Linki:`, studentUrl);
        }
      });
      grid.appendChild(card);
    });

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    }
  }

  window.AtolyeEngine = { initGradeApp, initTeacherPortal };
})();
