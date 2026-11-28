/**
 * Malki's 19th Birthday Celebration
 * Modern, Interactive & Aesthetic Experience
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. DATA: 21 SPECIAL PHOTOS WITH SWEET CAPTIONS
  // ==========================================================================
  const photos = [
    { id: 1, src: 'assets/images/malki-1.jpeg', category: 'radiance', title: 'Radiant Smile', desc: 'The smile that lights up any dark day.' },
    { id: 2, src: 'assets/images/malki-2.jpeg', category: 'smiles', title: 'Pure Happiness', desc: 'Unfiltered joy and effortless charm.' },
    { id: 3, src: 'assets/images/malki-3.jpeg', category: 'radiance', title: 'Elegance Personified', desc: 'Grace in every little gesture.' },
    { id: 4, src: 'assets/images/malki-4.jpeg', category: 'vibes', title: 'Golden Hour Glow', desc: 'Sunshine looks good on you, Malki.' },
    { id: 5, src: 'assets/images/malki-5.jpeg', category: 'smiles', title: 'Heartwarming Vibe', desc: 'Always bringing comfort and laughter.' },
    { id: 6, src: 'assets/images/malki-6.jpeg', category: 'vibes', title: 'Iconic Moment', desc: 'Looking effortlessly aesthetic.' },
    { id: 7, src: 'assets/images/malki-7.jpeg', category: 'radiance', title: 'Breathtaking Soul', desc: 'Beauty that starts from deep within.' },
    { id: 8, src: 'assets/images/malki-8.jpeg', category: 'smiles', title: 'Sweetest Expression', desc: 'Nobody has a laugh as contagious as yours.' },
    { id: 9, src: 'assets/images/malki-9.jpeg', category: 'vibes', title: 'Queen Energy', desc: 'Standing tall, confident, and inspiring.' },
    { id: 10, src: 'assets/images/malki-10.jpeg', category: 'radiance', title: 'Gentle Glow', desc: 'Peaceful, calm, and wonderfully genuine.' },
    { id: 11, src: 'assets/images/malki-11.jpeg', category: 'smiles', title: 'Candid Joy', desc: 'Caught in the happiest little second.' },
    { id: 12, src: 'assets/images/malki-12.jpeg', category: 'vibes', title: 'Timeless Beauty', desc: 'A portrait worth a million sweet memories.' },
    { id: 13, src: 'assets/images/malki-13.jpeg', category: 'radiance', title: 'Precious Moments', desc: 'Grateful for every second shared together.' },
    { id: 14, src: 'assets/images/malki-14.jpeg', category: 'vibes', title: 'Birthday Royalty', desc: 'Turning 19 with infinite grace and poise.' },
    { id: 15, src: 'assets/images/malki-15.jpeg', category: 'smiles', title: 'Heart of Gold', desc: 'The kindest friend anyone could dream of.' },
    { id: 16, src: 'assets/images/malki-16.jpeg', category: 'radiance', title: 'Sparkling Eyes', desc: 'Full of dreams, brilliance, and magic.' },
    { id: 17, src: 'assets/images/malki-17.jpeg', category: 'vibes', title: 'Effortless Style', desc: 'Always turning heads without even trying.' },
    { id: 18, src: 'assets/images/malki-18.jpeg', category: 'smiles', title: 'Cheer & Warmth', desc: 'Warm like hot chocolate on a rainy day.' },
    { id: 19, src: 'assets/images/malki-19.jpeg', category: 'radiance', title: 'Forever Cherished', desc: 'A friend who became my favorite family.' },
    { id: 20, src: 'assets/images/malki-20.jpeg', category: 'vibes', title: 'Unmatched Aura', desc: 'One in eight billion. Truly irreplaceable.' },
    { id: 21, src: 'assets/images/malki-21.jpeg', category: 'smiles', title: 'The Brightest 19', desc: 'Cheers to your most wonderful year yet!' }
  ];

  // ==========================================================================
  // 2. DATA: 19 REASONS WHY WE LOVE MALKI
  // ==========================================================================
  const reasons = [
    { num: 1, icon: 'fa-heart', title: 'Your Radiant Smile', desc: 'It instantly brightens any room and turns any rough day into pure joy.' },
    { num: 2, icon: 'fa-hands-holding-heart', title: 'Your Golden Heart', desc: 'You genuinely care, listen, and show empathy like nobody else.' },
    { num: 3, icon: 'fa-face-laugh-beam', title: 'The Contagious Laugh', desc: 'Your funny giggle makes everyone around you burst into laughter too.' },
    { num: 4, icon: 'fa-comments', title: 'Late-Night Heart-to-Hearts', desc: 'Our deep talks where hours pass like minutes and every secret is safe.' },
    { num: 5, icon: 'fa-crown', title: 'Unmatched Style & Grace', desc: 'You carry yourself with natural elegance, effortlessly turning heads.' },
    { num: 6, icon: 'fa-shield-heart', title: 'Fierce Loyalty', desc: 'You stand by those you love with unwavering loyalty and protection.' },
    { num: 7, icon: 'fa-ear-listen', title: 'The Best Listener', desc: 'You always understand even the things left unsaid.' },
    { num: 8, icon: 'fa-sparkles', title: 'Your Magnetic Energy', desc: 'Life is just 100x more fun, colorful, and exciting when you are around.' },
    { num: 9, icon: 'fa-hand-peace', title: '100% Authentic', desc: 'You stay true to who you are without pretense, and that is rare and precious.' },
    { num: 10, icon: 'fa-sun', title: 'Pure Sunshine Soul', desc: 'You bring warmth, positivity, and reassurance wherever you go.' },
    { num: 11, icon: 'fa-face-smile-wink', title: 'The Cutest Expressions', desc: 'Your dramatic reactions, facial expressions, and cute little habits.' },
    { num: 12, icon: 'fa-utensils', title: 'Food & Coffee Adventures', desc: 'Every snack trip, dessert craving, and food date is top-tier memories.' },
    { num: 13, icon: 'fa-dumbbell', title: 'Resilience & Strength', desc: 'You face challenges with admirable courage and come out even stronger.' },
    { num: 14, icon: 'fa-book-open', title: 'Your Ambition & Dreams', desc: 'Watching you pursue your aspirations makes everyone so proud of you.' },
    { num: 15, icon: 'fa-people-group', title: 'Making Others Feel Valued', desc: 'You make people feel seen, heard, appreciated, and loved.' },
    { num: 16, icon: 'fa-couch', title: 'Comfort in Silence', desc: 'We can sit in total silence together and it still feels like home.' },
    { num: 17, icon: 'fa-camera-retro', title: 'Creating Core Memories', desc: 'From silly spontaneous moments to milestone celebrations.' },
    { num: 18, icon: 'fa-wand-magic-sparkles', title: 'Being My Safe Haven', desc: 'Knowing I can always count on you is one of life’s greatest blessings.' },
    { num: 19, icon: 'fa-gem', title: 'Simply Being YOU, Malki', desc: 'Because you are one of a kind, irreplaceable, and my favorite person forever!' }
  ];

  // ==========================================================================
  // 3. DATA: SWEET COMPLIMENTS & AFFIRMATIONS
  // ==========================================================================
  const affirmations = [
    "Malki, your smile alone has the power to turn anyone's worst day into something wonderful.",
    "You are not just turning 19, you are stepping into your most powerful, radiant era yet.",
    "Having you as a best friend feels like winning the ultimate cosmic lottery.",
    "Your kindness is a quiet superpower that makes the entire world softer.",
    "Never forget: you are capable of achieving every single dream tucked in your heart.",
    "Malki, you bring an unmatched elegance and aesthetic vibe wherever you walk.",
    "You are loved for who you are, celebrated for your growth, and cherished forever.",
    "The world is undeniably brighter, funnier, and sweeter with Malki in it.",
    "May your 19th year bring you peace, effortless abundance, and pure happiness!"
  ];

  // ==========================================================================
  // 4. AUDIO PLAYER & SOUNDTRACK SYSTEM
  // ==========================================================================
  const audioPlayer = document.getElementById('audioPlayer');
  const musicPill = document.getElementById('musicPill');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const musicInfo = document.getElementById('musicInfo');
  const musicTitle = document.getElementById('musicTitle');
  const musicStatus = document.getElementById('musicStatus');
  const trackMenuBtn = document.getElementById('trackMenuBtn');
  const trackDropdown = document.getElementById('trackDropdown');
  const trackOptions = document.querySelectorAll('.track-option');

  let audioCtx = null;
  let isPlayingMusic = false;
  let currentMode = 'audio'; // 'audio' or 'synth'
  let synthTimer = null;

  // ==========================================================================
  // ENVELOPE / LETTER OPENING GATEWAY LOGIC
  // ==========================================================================
  const letterGate = document.getElementById('letterGate');
  const openLetterBtn = document.getElementById('openLetterBtn');
  const tearPromptTag = document.getElementById('tearPromptTag');
  const gateEnvelope = document.getElementById('gateEnvelope');
  let isGateOpened = false;

  function playPaperTearEffect() {
    try {
      initAudioContext();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;

      // Noise buffer for realistic crisp paper tear
      const bufferSize = audioCtx.sampleRate * 0.22;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.Q.setValueAtTime(2.5, now);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      noise.start(now);

      // Sweet celebratory chimes accompanying the unsealing
      [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, idx) => {
        playTone(f, 0.9, now + 0.12 + idx * 0.08, 1);
      });
    } catch(e) {}
  }

  function openBirthdayLetter() {
    if (isGateOpened) return;
    isGateOpened = true;

    // 1. Play paper tear & chime sound effect
    playPaperTearEffect();

    // 2. Visual opening: fold flap & slide letter preview
    if (letterGate) {
      letterGate.classList.add('opening');
    }

    // 3. Erupt colorful confetti & sparkles
    triggerCelebrationConfetti();

    // 4. Start playing calm sweet birthday song with smooth volume fade-in
    if (audioPlayer) {
      currentMode = 'audio';
      audioPlayer.src = 'assets/audio/happy-birthday-calm.mp3';
      audioPlayer.volume = 0;
      audioPlayer.play().then(() => {
        let vol = 0;
        const fade = setInterval(() => {
          vol += 0.05;
          if (vol >= 0.8) {
            vol = 0.8;
            clearInterval(fade);
          }
          audioPlayer.volume = vol;
        }, 60);
      }).catch(err => {
        console.log('Audio autoplay prevented:', err);
      });

      isPlayingMusic = true;
      if (musicPill) musicPill.classList.add('playing');
      if (musicTitle) musicTitle.textContent = 'Calm Birthday Melody 🎂';
      if (musicStatus) musicStatus.textContent = 'Now Playing • Soft Vibes 💖';
    }

    // 5. Stage 2: smooth fade-out of gate and unlock page scrolling
    setTimeout(() => {
      if (letterGate) {
        letterGate.classList.add('opened');
      }
      document.body.classList.remove('gate-active');
      showToast('💌 Special delivery for Malki opened! Happy 19th Birthday! 💖✨');
    }, 700);

    setTimeout(() => {
      if (letterGate) letterGate.style.display = 'none';
    }, 1500);
  }

  if (openLetterBtn) openLetterBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openBirthdayLetter();
  });
  if (tearPromptTag) tearPromptTag.addEventListener('click', (e) => {
    e.stopPropagation();
    openBirthdayLetter();
  });
  if (gateEnvelope) {
    gateEnvelope.addEventListener('click', () => {
      if (!isGateOpened) openBirthdayLetter();
    });
  }

  // Sound effects synthesizer (for chimes, celebrations & fallback synth)
  function initAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playTone(freq, dur, startTime, harmonicMultiplier = 1) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * harmonicMultiplier, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(0.12, startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    osc.stop(startTime + dur);
  }

  function playChimeEffect() {
    try {
      initAudioContext();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
        playTone(f, 0.7, now + idx * 0.08, 1);
      });
    } catch(e) {}
  }

  // Synthesizer Birthday Melody
  const melodyNotes = [
    { freq: 261.63, dur: 0.35 }, { freq: 261.63, dur: 0.35 }, { freq: 293.66, dur: 0.7 }, { freq: 261.63, dur: 0.7 },
    { freq: 349.23, dur: 0.7 }, { freq: 329.63, dur: 1.2 },
    { freq: 261.63, dur: 0.35 }, { freq: 261.63, dur: 0.35 }, { freq: 293.66, dur: 0.7 }, { freq: 261.63, dur: 0.7 },
    { freq: 392.00, dur: 0.7 }, { freq: 349.23, dur: 1.2 },
    { freq: 261.63, dur: 0.35 }, { freq: 261.63, dur: 0.35 }, { freq: 523.25, dur: 0.7 }, { freq: 440.00, dur: 0.7 },
    { freq: 349.23, dur: 0.7 }, { freq: 329.63, dur: 0.7 }, { freq: 293.66, dur: 1.1 },
    { freq: 466.16, dur: 0.35 }, { freq: 466.16, dur: 0.35 }, { freq: 440.00, dur: 0.7 }, { freq: 349.23, dur: 0.7 },
    { freq: 392.00, dur: 0.7 }, { freq: 349.23, dur: 1.6 }
  ];

  function startSynthMelodyLoop() {
    if (!audioCtx) return;
    let accumulatedTime = audioCtx.currentTime + 0.1;

    melodyNotes.forEach(note => {
      playTone(note.freq, note.dur, accumulatedTime, 1);
      playTone(note.freq / 2, note.dur * 0.9, accumulatedTime, 1);
      accumulatedTime += note.dur * 0.95;
    });

    const totalDur = (accumulatedTime - audioCtx.currentTime) * 1000;
    synthTimer = setTimeout(() => {
      if (isPlayingMusic && currentMode === 'synth') {
        startSynthMelodyLoop();
      }
    }, totalDur + 1200);
  }

  function playTrack() {
    initAudioContext();
    isPlayingMusic = true;
    musicPill.classList.add('playing');
    musicStatus.textContent = 'Now Playing • Soft Vibes 💖';

    if (currentMode === 'synth') {
      if (audioPlayer) audioPlayer.pause();
      startSynthMelodyLoop();
    } else if (audioPlayer) {
      if (synthTimer) clearTimeout(synthTimer);
      audioPlayer.play().catch(err => {
        console.log('Playback waiting for user gesture', err);
      });
    }
  }

  function pauseTrack() {
    isPlayingMusic = false;
    musicPill.classList.remove('playing');
    musicStatus.textContent = 'Paused • Tap to play';

    if (audioPlayer) audioPlayer.pause();
    if (synthTimer) clearTimeout(synthTimer);
  }

  function toggleMusic() {
    if (isPlayingMusic) {
      pauseTrack();
    } else {
      playTrack();
      showToast(`🎶 Playing: ${musicTitle.textContent}`);
    }
  }

  if (musicToggleBtn) musicToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMusic();
  });

  if (musicInfo) musicInfo.addEventListener('click', toggleMusic);

  // Track Switcher Menu
  if (trackMenuBtn && trackDropdown) {
    trackMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      trackDropdown.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.track-picker-wrap')) {
        trackDropdown.classList.remove('open');
      }
    });
  }

  trackOptions.forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      trackOptions.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');

      const src = opt.getAttribute('data-src');
      const title = opt.getAttribute('data-title');
      const type = opt.getAttribute('data-type');

      musicTitle.textContent = title;
      trackDropdown.classList.remove('open');

      if (type === 'synth') {
        currentMode = 'synth';
        if (isPlayingMusic) {
          playTrack();
        }
      } else if (src && audioPlayer) {
        currentMode = 'audio';
        audioPlayer.src = src;
        if (isPlayingMusic) {
          audioPlayer.play();
        }
      }

      showToast(`🎵 Switched to: ${title}`);
    });
  });

  // Fallback audio resumption if paused
  let hasTriggeredAutoplay = false;
  document.addEventListener('click', () => {
    if (isGateOpened && !hasTriggeredAutoplay && !isPlayingMusic) {
      hasTriggeredAutoplay = true;
      playTrack();
    }
  });

  // ==========================================================================
  // 5. AMBIENT BACKGROUND PARTICLES (PETALS & SPARKLES)
  // ==========================================================================
  const ambientCanvas = document.getElementById('ambient-canvas');
  const ctx = ambientCanvas.getContext('2d');
  let width, height;
  let particles = [];

  function resizeAmbientCanvas() {
    width = ambientCanvas.width = window.innerWidth;
    height = ambientCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeAmbientCanvas);
  resizeAmbientCanvas();

  class FloatingParticle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 4 + 1.5;
      this.speedY = Math.random() * 0.6 + 0.2;
      this.speedX = Math.sin(Math.random() * Math.PI) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.2;
      this.type = Math.random() > 0.4 ? 'petal' : 'sparkle';
      this.color = Math.random() > 0.5 ? '#ff85ab' : (Math.random() > 0.5 ? '#c084fc' : '#f6c876');
      this.rotation = Math.random() * 360;
      this.rotSpeed = (Math.random() - 0.5) * 1.5;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX + Math.sin(this.y * 0.01) * 0.3;
      this.rotation += this.rotSpeed;

      if (this.y < -20 || this.x < -20 || this.x > width + 20) {
        this.y = height + 10;
        this.x = Math.random() * width;
      }
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;

      if (this.type === 'petal') {
        // Soft romantic petal shape
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 1.5, this.size, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Glowing star sparkle
        ctx.beginPath();
        ctx.arc(0, 0, this.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
      }
      ctx.restore();
    }
  }

  for (let i = 0; i < 45; i++) {
    particles.push(new FloatingParticle());
  }

  function animateAmbientParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateAmbientParticles);
  }
  animateAmbientParticles();

  // ==========================================================================
  // 6. CONFETTI CANNON SYSTEM
  // ==========================================================================
  const confettiBtn = document.getElementById('confettiBtn');

  function triggerCelebrationConfetti() {
    playChimeEffect();
    const colors = ['#ff5e8e', '#ff85ab', '#a855f7', '#c084fc', '#f6c876', '#ffffff', '#38bdf8'];
    const count = 120;

    for (let i = 0; i < count; i++) {
      createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
    }
  }

  function createConfettiPiece(color) {
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.zIndex = '9999';
    el.style.pointerEvents = 'none';

    // Shapes: rectangle, circle, heart
    const shape = Math.random();
    const size = Math.random() * 10 + 6;
    el.style.width = size + 'px';
    el.style.height = (shape > 0.5 ? size : size * 1.8) + 'px';
    el.style.backgroundColor = color;
    el.style.borderRadius = shape > 0.7 ? '50%' : '2px';

    const startX = Math.random() * window.innerWidth;
    const startY = -20;
    el.style.left = startX + 'px';
    el.style.top = startY + 'px';
    el.style.boxShadow = `0 0 10px ${color}`;

    document.body.appendChild(el);

    const destX = startX + (Math.random() - 0.5) * 300;
    const destY = window.innerHeight + 50;
    const duration = Math.random() * 2500 + 1800;
    const rotation = Math.random() * 720;

    const anim = el.animate([
      { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${destX - startX}px, ${destY}px) rotate(${rotation}deg)`, opacity: 0 }
    ], {
      duration: duration,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });

    anim.onfinish = () => el.remove();
  }

  confettiBtn.addEventListener('click', () => {
    triggerCelebrationConfetti();
    showToast('✨ Sending infinite love and blessings to Malki! 💖');
  });

  // ==========================================================================
  // 7. POPULATE 19 REASONS GRID
  // ==========================================================================
  const reasonsGrid = document.getElementById('reasonsGrid');
  const reasonsProgress = document.getElementById('reasonsProgress');
  const discoveredCount = document.getElementById('discoveredCount');
  const revealAllBtn = document.getElementById('revealAllBtn');
  let revealedCards = new Set();

  function updateReasonsProgress() {
    const count = revealedCards.size;
    discoveredCount.textContent = count;
    const pct = (count / reasons.length) * 100;
    reasonsProgress.style.width = pct + '%';

    if (count === reasons.length) {
      revealAllBtn.textContent = 'All 19 Revealed! 💖';
      revealAllBtn.style.background = 'var(--primary)';
      revealAllBtn.style.color = '#fff';
    }
  }

  if (reasonsGrid) {
    reasons.forEach(r => {
      const card = document.createElement('div');
      card.className = 'reason-card';
      card.setAttribute('data-id', r.num);

      card.innerHTML = `
        <div class="reason-card-inner">
          <div class="reason-front">
            <div class="reason-number">#${r.num}</div>
            <div class="reason-front-hint">Tap to reveal <i class="fa-solid fa-sparkle"></i></div>
          </div>
          <div class="reason-back">
            <i class="fa-solid ${r.icon} reason-back-icon"></i>
            <h4 style="font-size: 1.05rem; color: var(--gold); margin-bottom: 0.25rem;">${r.title}</h4>
            <p class="reason-back-text">${r.desc}</p>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        card.classList.toggle('revealed');
        if (card.classList.contains('revealed')) {
          revealedCards.add(r.num);
          playChimeEffect();
        } else {
          revealedCards.delete(r.num);
        }
        updateReasonsProgress();
      });

      reasonsGrid.appendChild(card);
    });
  }

  if (revealAllBtn) {
    revealAllBtn.addEventListener('click', () => {
      document.querySelectorAll('.reason-card').forEach(card => {
        card.classList.add('revealed');
        revealedCards.add(parseInt(card.getAttribute('data-id')));
      });
      updateReasonsProgress();
      triggerCelebrationConfetti();
      showToast('✨ All 19 reasons unlocked for Malki! 💖');
    });
  }

  // ==========================================================================
  // 8. POPULATE POLAROID PHOTO GALLERY & LIGHTBOX
  // ==========================================================================
  const polaroidGrid = document.getElementById('polaroidGrid');
  const filterPills = document.querySelectorAll('.filter-pill');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxBadge = document.getElementById('lightboxBadge');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxSubtitle = document.getElementById('lightboxSubtitle');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxLikeBtn = document.getElementById('lightboxLikeBtn');
  const likeCountSpan = document.getElementById('likeCount');

  let currentPhotoIndex = 0;
  let currentFilteredList = [...photos];
  const likedPhotos = new Set();

  function renderPolaroids(filter = 'all') {
    if (!polaroidGrid) return;
    polaroidGrid.innerHTML = '';
    currentFilteredList = filter === 'all' 
      ? [...photos] 
      : photos.filter(p => p.category === filter);

    currentFilteredList.forEach((p, idx) => {
      const item = document.createElement('div');
      item.className = 'polaroid-item';
      item.innerHTML = `
        <div class="polaroid-tape"></div>
        <div class="polaroid-img-box">
          <img src="${p.src}" alt="${p.title}" loading="lazy">
        </div>
        <div class="polaroid-label">
          <span class="polaroid-caption">${p.title}</span>
          <span class="polaroid-heart"><i class="fa-solid fa-heart"></i></span>
        </div>
      `;

      item.addEventListener('click', () => {
        openLightbox(idx);
      });

      polaroidGrid.appendChild(item);
    });
  }

  // Gallery Filters
  if (filterPills.length) {
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const cat = pill.getAttribute('data-filter');
        renderPolaroids(cat);
      });
    });
  }

  if (polaroidGrid) {
    renderPolaroids('all');
  }

  // Lightbox functions
  function openLightbox(index) {
    currentPhotoIndex = index;
    updateLightboxContent();
    lightboxModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function updateLightboxContent() {
    const item = currentFilteredList[currentPhotoIndex];
    if (!item) return;

    lightboxImg.src = item.src;
    lightboxBadge.textContent = `Moment #${item.id} of 21`;
    lightboxTitle.textContent = item.title;
    lightboxSubtitle.textContent = item.desc;

    // Like button state
    if (likedPhotos.has(item.id)) {
      lightboxLikeBtn.classList.add('liked');
      lightboxLikeBtn.innerHTML = `<i class="fa-solid fa-heart"></i> Loved!`;
    } else {
      lightboxLikeBtn.classList.remove('liked');
      lightboxLikeBtn.innerHTML = `<i class="fa-regular fa-heart"></i> Send Love`;
    }
  }

  function prevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + currentFilteredList.length) % currentFilteredList.length;
    updateLightboxContent();
  }

  function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % currentFilteredList.length;
    updateLightboxContent();
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', prevPhoto);
  lightboxNext.addEventListener('click', nextPhoto);

  lightboxLikeBtn.addEventListener('click', () => {
    const item = currentFilteredList[currentPhotoIndex];
    if (!item) return;

    if (!likedPhotos.has(item.id)) {
      likedPhotos.add(item.id);
      playChimeEffect();
      lightboxLikeBtn.classList.add('liked');
      lightboxLikeBtn.innerHTML = `<i class="fa-solid fa-heart"></i> Loved!`;
      showToast(`💖 Loved photo #${item.id}!`);
      triggerCelebrationConfetti();
    } else {
      likedPhotos.delete(item.id);
      lightboxLikeBtn.classList.remove('liked');
      lightboxLikeBtn.innerHTML = `<i class="fa-regular fa-heart"></i> Send Love`;
    }
  });

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevPhoto();
    if (e.key === 'ArrowRight') nextPhoto();
  });

  // Hero Polaroid Fan clicks
  document.querySelectorAll('.fan-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.getAttribute('data-index')) || 0;
      openLightbox(idx);
    });
  });

  // Silky 3D mouse parallax on hero polaroid fan
  const polaroidFanContainer = document.querySelector('.hero-polaroid-container');
  const polaroidFan = document.getElementById('polaroidFan') || document.querySelector('.polaroid-fan');

  if (polaroidFanContainer && polaroidFan) {
    let currentTiltX = 0, currentTiltY = 0;
    let targetTiltX = 0, targetTiltY = 0;
    let isHovering = false;

    polaroidFanContainer.addEventListener('mousemove', (e) => {
      const rect = polaroidFanContainer.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltX = x * 12; // max rotation Y
      targetTiltY = -y * 8;  // max rotation X
      isHovering = true;
    });

    polaroidFanContainer.addEventListener('mouseleave', () => {
      targetTiltX = 0;
      targetTiltY = 0;
      isHovering = false;
    });

    function updateFanParallax() {
      currentTiltX += (targetTiltX - currentTiltX) * 0.08;
      currentTiltY += (targetTiltY - currentTiltY) * 0.08;

      if (isHovering || Math.abs(currentTiltX) > 0.01 || Math.abs(currentTiltY) > 0.01) {
        polaroidFan.style.transform = `rotateY(${currentTiltX.toFixed(2)}deg) rotateX(${currentTiltY.toFixed(2)}deg)`;
      } else {
        polaroidFan.style.transform = '';
      }
      requestAnimationFrame(updateFanParallax);
    }
    requestAnimationFrame(updateFanParallax);
  }

  // ==========================================================================
  // 9. INTERACTIVE 19 BIRTHDAY CANDLES & CAKE
  // ==========================================================================
  const candlesWrapper = document.getElementById('candlesWrapper');
  const blowCandlesBtn = document.getElementById('blowCandlesBtn');
  const relightCandlesBtn = document.getElementById('relightCandlesBtn');
  const wishSuccessBox = document.getElementById('wishSuccessBox');
  const cakeBackdropGlow = document.getElementById('cakeBackdropGlow');

  // Realistic natural placement of 19 candles on the 3D cake top ellipse (260x86)
  // Two concentric arcs that naturally frame the center golden topper
  const candlePositions = [
    // Back Arc (10 candles, slightly smaller perspective, z-index 10)
    { x: 32,  y: 26, z: 10, scale: 0.90, type: 'pink', delay: 0.1 },
    { x: 52,  y: 19, z: 10, scale: 0.90, type: 'alt',  delay: 0.3 },
    { x: 74,  y: 14, z: 10, scale: 0.90, type: 'gold', delay: 0.5 },
    { x: 96,  y: 11, z: 10, scale: 0.90, type: 'pink', delay: 0.2 },
    { x: 118, y: 9,  z: 10, scale: 0.90, type: 'alt',  delay: 0.7 },
    { x: 142, y: 9,  z: 10, scale: 0.90, type: 'pink', delay: 0.4 },
    { x: 164, y: 11, z: 10, scale: 0.90, type: 'gold', delay: 0.6 },
    { x: 186, y: 14, z: 10, scale: 0.90, type: 'alt',  delay: 0.2 },
    { x: 208, y: 19, z: 10, scale: 0.90, type: 'pink', delay: 0.8 },
    { x: 228, y: 26, z: 10, scale: 0.90, type: 'gold', delay: 0.3 },

    // Front Arc (9 candles, foreground perspective, z-index 20)
    { x: 42,  y: 45, z: 20, scale: 1.02, type: 'gold', delay: 0.4 },
    { x: 64,  y: 52, z: 20, scale: 1.02, type: 'pink', delay: 0.6 },
    { x: 86,  y: 58, z: 20, scale: 1.02, type: 'alt',  delay: 0.1 },
    { x: 108, y: 62, z: 20, scale: 1.02, type: 'pink', delay: 0.5 },
    { x: 130, y: 64, z: 20, scale: 1.02, type: 'gold', delay: 0.3 },
    { x: 152, y: 62, z: 20, scale: 1.02, type: 'alt',  delay: 0.7 },
    { x: 174, y: 58, z: 20, scale: 1.02, type: 'pink', delay: 0.2 },
    { x: 196, y: 52, z: 20, scale: 1.02, type: 'gold', delay: 0.8 },
    { x: 218, y: 45, z: 20, scale: 1.02, type: 'alt',  delay: 0.4 }
  ];

  // Render the 19 interactive candles
  if (candlesWrapper) {
    candlePositions.forEach((pos, idx) => {
      const candle = document.createElement('div');
      candle.className = `candle ${pos.type === 'alt' ? 'alt-color' : (pos.type === 'gold' ? 'gold-color' : '')}`;
      candle.style.left = `${pos.x}px`;
      candle.style.top = `${pos.y}px`;
      candle.style.zIndex = pos.z;
      candle.style.transform = `translate(-50%, -100%) scale(${pos.scale})`;
      candle.title = `Candle #${idx + 1} • Click to blow out`;

      candle.innerHTML = `
        <div class="candle-base"></div>
        <div class="candle-wax"></div>
        <div class="candle-wick"></div>
        <div class="candle-flame" style="animation-delay: -${pos.delay}s;"></div>
        <div class="candle-smoke"></div>
      `;

      candle.addEventListener('click', () => {
        candle.classList.toggle('blown-out');
        playChimeEffect();
        checkAllCandlesBlown();
      });

      candlesWrapper.appendChild(candle);
    });
  }

  function checkAllCandlesBlown() {
    const totalCandles = document.querySelectorAll('.candle');
    const blownCount = document.querySelectorAll('.candle.blown-out').length;

    if (blownCount === totalCandles.length) {
      triggerWishCelebration();
    }
  }

  function blowAllCandles() {
    document.querySelectorAll('.candle').forEach(c => c.classList.add('blown-out'));
    if (cakeBackdropGlow) cakeBackdropGlow.classList.add('candles-out');
    triggerWishCelebration();
  }

  function relightCandles() {
    document.querySelectorAll('.candle').forEach(c => c.classList.remove('blown-out'));
    if (cakeBackdropGlow) cakeBackdropGlow.classList.remove('candles-out');
    wishSuccessBox.classList.remove('show');
    blowCandlesBtn.style.display = 'inline-flex';
    relightCandlesBtn.style.display = 'none';
    showToast('✨ 19 Candles relit! Make another wish!');
  }

  function triggerWishCelebration() {
    triggerCelebrationConfetti();
    playChimeEffect();
    if (cakeBackdropGlow) cakeBackdropGlow.classList.add('candles-out');
    wishSuccessBox.classList.add('show');
    blowCandlesBtn.style.display = 'none';
    relightCandlesBtn.style.display = 'inline-flex';
    showToast('🎂 19th Birthday Wish granted! Happy Birthday Malki!');
  }

  blowCandlesBtn.addEventListener('click', blowAllCandles);
  relightCandlesBtn.addEventListener('click', relightCandles);

  // ==========================================================================
  // 10. AFFIRMATION / COMPLIMENT MACHINE
  // ==========================================================================
  const affirmationText = document.getElementById('affirmationText');
  const newAffirmationBtn = document.getElementById('newAffirmationBtn');
  let lastAffirmationIndex = -1;

  newAffirmationBtn.addEventListener('click', () => {
    let nextIdx;
    do {
      nextIdx = Math.floor(Math.random() * affirmations.length);
    } while (nextIdx === lastAffirmationIndex && affirmations.length > 1);

    lastAffirmationIndex = nextIdx;

    affirmationText.style.opacity = '0';
    setTimeout(() => {
      affirmationText.textContent = `“${affirmations[nextIdx]}”`;
      affirmationText.style.opacity = '1';
    }, 200);

    triggerCelebrationConfetti();
    playChimeEffect();
  });

  // ==========================================================================
  // 11. LETTER ACTIONS (SEAL & COPY)
  // ==========================================================================
  const waxSealBtn = document.getElementById('waxSealBtn');
  const copyWishBtn = document.getElementById('copyWishBtn');

  waxSealBtn.addEventListener('click', () => {
    playChimeEffect();
    triggerCelebrationConfetti();
    showToast('💌 Sealed with infinite hugs and unconditional love for Malki! ❤️');
  });

  copyWishBtn.addEventListener('click', () => {
    const letterText = document.querySelector('.letter-body').innerText;
    navigator.clipboard.writeText(letterText).then(() => {
      showToast('📋 Birthday letter copied to clipboard!');
    }).catch(() => {
      showToast('💌 Copied with love!');
    });
  });

  // ==========================================================================
  // 12. WISH WALL & CUSTOM WISH SUBMISSION
  // ==========================================================================
  const wishWallGrid = document.getElementById('wishWallGrid');
  const wishAuthorInput = document.getElementById('wishAuthorInput');
  const wishMessageInput = document.getElementById('wishMessageInput');
  const submitWishBtn = document.getElementById('submitWishBtn');

  const noteColors = ['note-pink', 'note-purple', 'note-gold', 'note-cyan'];

  submitWishBtn.addEventListener('click', () => {
    const author = wishAuthorInput.value.trim() || 'A Secret Admirer';
    const message = wishMessageInput.value.trim();

    if (!message) {
      showToast('⚠️ Please write a sweet wish for Malki first!');
      wishMessageInput.focus();
      return;
    }

    const randomColor = noteColors[Math.floor(Math.random() * noteColors.length)];
    const randomRot = (Math.random() * 6 - 3).toFixed(1);

    const newNote = document.createElement('div');
    newNote.className = `wish-sticky-note ${randomColor}`;
    newNote.style.transform = `rotate(${randomRot}deg)`;
    newNote.innerHTML = `
      <div class="pin"><i class="fa-solid fa-thumbtack"></i></div>
      <p class="wish-text">“${escapeHtml(message)}”</p>
      <span class="wish-author">— ${escapeHtml(author)} 💖</span>
    `;

    wishWallGrid.insertBefore(newNote, wishWallGrid.firstChild);
    wishMessageInput.value = '';
    wishAuthorInput.value = '';

    triggerCelebrationConfetti();
    playChimeEffect();
    showToast('📌 Your wish has been pinned to Malki’s wall!');
  });

  function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
  }

  // ==========================================================================
  // 13. TOAST NOTIFICATION
  // ==========================================================================
  const toastNotification = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer = null;

  function showToast(message) {
    toastMsg.textContent = message;
    toastNotification.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 3200);
  }

  // ==========================================================================
  // 14. MOBILE NAVIGATION DRAWER
  // ==========================================================================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
    });
  });

  // Active navigation highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navItem = document.querySelector(`.nav-link[href*="${sectionId}"]`);
      if (navItem) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navItem.classList.add('active');
        } else {
          navItem.classList.remove('active');
        }
      }
    });
  });

});
