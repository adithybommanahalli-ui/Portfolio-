/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO — MAIN JAVASCRIPT
   Minimal. Intentional. No dependencies.
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────────
     YOUTUBE PORTFOLIO — VIDEO DATA
     ───────────────────────────────────────────────────────────── */

  const videos = [
    {
      url: 'https://youtu.be/mZu1xl_SjwY?si=IWcpjcFJNUS4IWId',
      category: 'Recent Work',
      role: 'Editor'
    },
    {
      url: 'https://youtu.be/3Cz5BoeKXlA',
      category: 'Documentary',
      role: 'Script Writer & Editor'
    },
    {
      url: 'https://youtu.be/4EuBiALfeHI',
      category: 'Sports Edit',
      role: 'Editor'
    },
    {
      url: 'https://youtu.be/lLyaOzqZaPY',
      category: 'Promotional',
      role: 'Editor'
    },
    {
      url: 'https://youtu.be/gFaIWhh5SJA',
      category: 'Client Work',
      role: 'Videographer & Editor'
    },
    {
      url: 'https://youtu.be/Fm07EM3hIPw',
      category: 'Delivery Video',
      role: 'Videographer & Editor'
    },
    {
      url: 'https://youtube.com/shorts/0sa1uQnqi0Y',
      category: 'Admission Video',
      role: 'Editor'
    },
    {
      url: 'https://youtube.com/shorts/V_rLp_oOnxg',
      category: 'Expo Coverage',
      role: 'Videographer & Editor'
    },
    {
      url: 'https://youtu.be/akMWKE8Nzlw',
      category: 'Sports Edit',
      role: 'Editor'
    },
    {
      url: 'https://youtube.com/shorts/5qi8JwAgidM',
      category: 'Sports Edit',
      role: 'Editor'
    },
    {
      url: 'https://youtube.com/shorts/VPo5byt3Ifo',
      category: 'Historical Edit',
      role: 'Editor'
    }
  ];


  /* ─────────────────────────────────────────────────────────────
     YOUTUBE HELPERS
     ───────────────────────────────────────────────────────────── */

  // Metadata cache to prevent duplicate API calls
  const metadataCache = {};

  /**
   * Extract the video ID from any YouTube URL format.
   * Supports: youtu.be/ID, youtube.com/watch?v=ID, youtube.com/shorts/ID
   */
  function getVideoId(url) {
    try {
      const parsed = new URL(url);

      // youtu.be/VIDEO_ID
      if (parsed.hostname === 'youtu.be') {
        return parsed.pathname.slice(1);
      }

      // youtube.com/shorts/VIDEO_ID
      if (parsed.pathname.startsWith('/shorts/')) {
        return parsed.pathname.split('/shorts/')[1];
      }

      // youtube.com/watch?v=VIDEO_ID
      return parsed.searchParams.get('v');
    } catch {
      return null;
    }
  }

  /**
   * Fetch metadata (title, thumbnail, channel) from YouTube oEmbed.
   * Returns cached data if available.
   */
  async function fetchMetadata(videoId) {
    // Return cached result if available
    if (metadataCache[videoId]) {
      return metadataCache[videoId];
    }

    const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;

    try {
      const response = await fetch(oembedUrl);
      if (!response.ok) throw new Error(`oEmbed error: ${response.status}`);

      const data = await response.json();
      const metadata = {
        title: data.title || 'Untitled',
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        channel: data.author_name || ''
      };

      // Cache the result
      metadataCache[videoId] = metadata;
      return metadata;
    } catch (err) {
      console.warn(`Failed to fetch metadata for ${videoId}:`, err);

      // Fallback with direct thumbnail URL
      const fallback = {
        title: 'Video',
        thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        channel: ''
      };

      metadataCache[videoId] = fallback;
      return fallback;
    }
  }

  /**
   * Create a single portfolio card DOM element.
   */
  function createCard(video, metadata, videoId, index) {
    const article = document.createElement('article');
    article.className = 'work-card';
    article.setAttribute('data-reveal', '');
    article.setAttribute('data-reveal-delay', (index % 2) + 1);
    article.setAttribute('data-video-id', videoId);
    article.setAttribute('data-video-url', video.url);

    // Determine if this is a Shorts video (vertical)
    const isShorts = video.url.includes('/shorts/');

    article.innerHTML = `
      <div class="work-card__visual">
        <div class="work-card__visual-bg"
          style="--card-gradient: linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(8,8,8,0.7) 100%)">
        </div>
        <img
          class="work-card__thumb"
          src="${metadata.thumbnail}"
          alt="${metadata.title}"
          loading="lazy"
          decoding="async"
        />
        <div class="work-card__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
        <div class="work-card__overlay">
          <span class="work-card__cta">Watch ${isShorts ? 'Short' : 'Video'} →</span>
        </div>
      </div>
      <div class="work-card__content">
        <div class="work-card__meta">
          <span class="work-card__category">${video.category}</span>
        </div>
        <h3 class="work-card__title">${metadata.title}</h3>
        <div class="work-card__footer">
          <span class="work-card__role">${video.role}</span>
          ${metadata.channel ? `<span class="work-card__channel">${metadata.channel}</span>` : ''}
        </div>
      </div>
    `;

    return article;
  }


  /* ─────────────────────────────────────────────────────────────
     VIDEO MODAL
     ───────────────────────────────────────────────────────────── */

  function initVideoModal() {
    const modal = document.getElementById('video-modal');
    const backdrop = document.getElementById('video-modal-backdrop');
    const closeBtn = document.getElementById('video-modal-close');
    const player = document.getElementById('video-modal-player');

    if (!modal) return;

    function openModal(videoId) {
      player.innerHTML = `<iframe
        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0"
        allow="autoplay; encrypted-media; fullscreen"
        allowfullscreen
        title="Video player"
      ></iframe>`;

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      // Remove iframe after transition to stop playback
      setTimeout(() => {
        player.innerHTML = '';
      }, 350);
    }

    // Close handlers
    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });

    return { openModal };
  }


  /* ─────────────────────────────────────────────────────────────
     RENDER PORTFOLIO
     ───────────────────────────────────────────────────────────── */

  async function renderPortfolio() {
    const grid = document.getElementById('work-grid');
    if (!grid) return;

    const { openModal } = initVideoModal();

    // Fetch all metadata in parallel
    const metadataPromises = videos.map((video) => {
      const id = getVideoId(video.url);
      return fetchMetadata(id).then((meta) => ({ video, meta, id }));
    });

    const results = await Promise.allSettled(metadataPromises);
    const fragment = document.createDocumentFragment();

    results.forEach((result, index) => {
      if (result.status !== 'fulfilled') return;

      const { video, meta, id } = result.value;
      const card = createCard(video, meta, id, index);

      // Click handler — open modal
      card.addEventListener('click', () => {
        openModal(id);
      });

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);

    // Re-init scroll reveal for the newly created cards
    initScrollReveal();
  }


  // ─── SCROLL REVEAL ───
  // Uses IntersectionObserver to add .revealed class
  function initScrollReveal() {
    const elements = document.querySelectorAll('[data-reveal]:not(.revealed)');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
  }


  // ─── NAVIGATION ───
  function initNav() {
    const nav = document.getElementById('nav');
    const toggle = document.getElementById('nav-toggle');
    const mobile = document.getElementById('nav-mobile');
    const mobileLinks = mobile.querySelectorAll('.nav-mobile__link');
    const navLinks = document.querySelectorAll('.nav__link');

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 50);
      lastScroll = y;
    }, { passive: true });

    // Mobile toggle
    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.toggle('open');
      mobile.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen);
      mobile.setAttribute('aria-hidden', !isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close mobile on link click
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        mobile.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        mobile.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });

    // Active link based on scroll
    const sections = document.querySelectorAll('section[id]');
    const observerNav = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '-80px 0px -50% 0px',
      }
    );

    sections.forEach((section) => observerNav.observe(section));
  }


  // ─── COMP PANEL: TYPING EFFECT ───
  function initCompTyping() {
    const nameEl = document.getElementById('comp-name');
    const cursorEl = document.getElementById('comp-cursor');
    if (!nameEl) return;

    const text = 'COMP_01 — Portfolio_2025.aep';
    let index = 0;

    function type() {
      if (index < text.length) {
        nameEl.textContent += text[index];
        index++;
        setTimeout(type, 55 + Math.random() * 40);
      }
    }

    // Start after a short delay
    setTimeout(type, 800);
  }


  // ─── COMP PANEL: FRAME COUNTER ───
  function initFrameCounter() {
    const counter = document.getElementById('frame-counter');
    if (!counter) return;

    let frame = 0;
    const maxFrames = 14400; // 10 min at 24fps

    setInterval(() => {
      frame = (frame + 1) % maxFrames;
      counter.textContent = String(frame).padStart(5, '0');
    }, 42); // ~24fps
  }


  // ─── COMP PANEL: RENDER PROGRESS ───
  function initRenderProgress() {
    const bar = document.getElementById('render-progress');
    const pct = document.getElementById('render-pct');
    if (!bar || !pct) return;

    let progress = 0;
    const target = 87;

    function step() {
      if (progress < target) {
        // Slow down as it approaches target
        const increment = Math.max(0.1, (target - progress) * 0.008);
        progress = Math.min(progress + increment, target);
        bar.style.width = progress.toFixed(1) + '%';
        pct.textContent = Math.round(progress) + '%';
        requestAnimationFrame(step);
      }
    }

    // Start after panel is visible
    setTimeout(step, 1500);
  }


  // ─── COMP PANEL: WAVEFORM ───
  function initWaveform() {
    const container = document.getElementById('waveform');
    if (!container) return;

    const barCount = 40;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < barCount; i++) {
      const bar = document.createElement('div');
      bar.className = 'waveform-bar';

      // Create a natural-looking waveform pattern
      const position = i / barCount;
      const wave1 = Math.sin(position * Math.PI * 4) * 0.3;
      const wave2 = Math.sin(position * Math.PI * 7 + 1) * 0.2;
      const wave3 = Math.sin(position * Math.PI * 11 + 2) * 0.15;
      const base = 0.15;
      const height = Math.abs(base + wave1 + wave2 + wave3);
      const pxHeight = Math.max(2, Math.min(28, height * 50));

      bar.style.height = pxHeight + 'px';
      fragment.appendChild(bar);
    }

    container.appendChild(fragment);

    // Subtle animation: randomly vary bar heights
    setInterval(() => {
      const bars = container.children;
      const randomIndex = Math.floor(Math.random() * bars.length);
      const bar = bars[randomIndex];
      const currentHeight = parseFloat(bar.style.height);
      const variation = (Math.random() - 0.5) * 4;
      const newHeight = Math.max(2, Math.min(28, currentHeight + variation));
      bar.style.height = newHeight + 'px';
    }, 150);
  }


  // ─── SKILL BARS ───
  function initSkillBars() {
    const fills = document.querySelectorAll('.skill-bar__fill');
    if (!fills.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate all skill bars with stagger
            fills.forEach((fill, i) => {
              setTimeout(() => {
                fill.style.width = fill.dataset.skill + '%';
              }, i * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    // Observe the skills grid container
    const skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid) observer.observe(skillsGrid);
  }


  // ─── SMOOTH SCROLL FOR NAV LINKS ───
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }


  // ─── INIT ───
  function init() {
    initScrollReveal();
    initNav();
    initCompTyping();
    initFrameCounter();
    initRenderProgress();
    initWaveform();
    initSkillBars();
    initSmoothScroll();

    // Generate portfolio cards from YouTube data
    renderPortfolio();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
