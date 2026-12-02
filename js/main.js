/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO — MAIN JAVASCRIPT
   Minimal. Intentional. No dependencies.
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────────
     GOOGLE DRIVE PORTFOLIO — VIDEO DATA
     ───────────────────────────────────────────────────────────── */

  const videos = [

    /* ═══ DOCUMENTARY ═══ */
    {
      title: 'Documentary Edit on G Mallikarjunappa — About His Life',
      url: 'https://drive.google.com/file/d/1ipPnYVn0LCDySc9lSBg5EWQOz216uMLQ/view?usp=sharing',
      timestamp: '4:31',
      category: 'Documentary',
      role: 'Editor'
    },

    /* ═══ MOTION POSTERS / MOTION GRAPHICS ═══ */
    {
      title: 'NKPC Electronics Harihara, Davangere — Motion Poster',
      url: 'https://drive.google.com/file/d/1wTxrQpB1uYncQoLLs56iVc0K-hk4Dp_9/view?usp=sharing',
      timestamp: '0:12',
      category: 'Motion Posters / Motion Graphics',
      role: 'Editor'
    },
    {
      title: 'Orange Motors Davangere — Tips for Car to Last Longer',
      url: 'https://drive.google.com/file/d/1xxo4GmlXNuiUfR1iyp1GlejD32BfqLAl/view?usp=sharing',
      timestamp: '0:04',
      category: 'Motion Posters / Motion Graphics',
      role: 'Editor'
    },
    {
      title: 'Pointers Motion Graphics Edit — On Your SMSF Details',
      url: 'https://drive.google.com/file/d/1aaaVKTTHgzmFJWfYhRMHYa6_3_giFZFr/view?usp=sharing',
      timestamp: '0:01',
      category: 'Motion Posters / Motion Graphics',
      role: 'Editor'
    },
    {
      title: 'Pointers Motion Graphics Edit — Super Is Frozen in SMSF',
      url: 'https://drive.google.com/file/d/1Mhyt2phr6jn7oJ0hf_75uLU87OlE0b5s/view?usp=sharing',
      timestamp: '0:02',
      category: 'Motion Posters / Motion Graphics',
      role: 'Editor'
    },
    {
      title: 'Shri Sharada Healthcare — Motion Graphics on Pregnant Women Healthcare',
      url: 'https://drive.google.com/file/d/1xI-KB6fzsLFyoknnEaXY3B4HFVBPGpwl/view?usp=sharing',
      timestamp: '0:02',
      category: 'Motion Posters / Motion Graphics',
      role: 'Editor'
    },

    /* ═══ EVENTS / FUNCTIONS ═══ */
    {
      title: 'Anand PU College Davangere — Anandothsava 2026 (Delight Event Management)',
      url: 'https://drive.google.com/file/d/1AbbbdrrEjG_T6kXmOaPzeprIPNpgllsH/view?usp=sharing',
      timestamp: '0:07',
      category: 'Events / Functions',
      role: 'Editor'
    },
    {
      title: 'Client Satyanarayan Pooje Function Edit',
      url: 'https://drive.google.com/file/d/1HLIXN7Z7n9DOngIPzcJ9_IAKPF1Qgjvz/view?usp=sharing',
      timestamp: '0:03',
      category: 'Events / Functions',
      role: 'Editor'
    },

    /* ═══ REELS ═══ */
    {
      title: 'Lord Jagannath Rath Yatra Edit',
      url: 'https://drive.google.com/file/d/1RUj9s5awCxEj9UpPn04xH5JJTQ3oOYoL/view?usp=sharing',
      timestamp: '0:16',
      category: 'Reels',
      role: 'Editor'
    },
    {
      title: 'Neymar Jr Edit with Great Transitions & Effects',
      url: 'https://drive.google.com/file/d/10i6hzmrNncV70ltz33692yCkB-tZPxoZ/view?usp=sharing',
      timestamp: '0:02',
      category: 'Reels',
      role: 'Editor'
    },
    {
      title: 'RCB 2026 Squad — Money Heist Inspired Edit',
      url: 'https://drive.google.com/file/d/1-KqtFeNIcfrbvh_R8m5NTkxqpzDx3gB5/view?usp=sharing',
      timestamp: '0:01',
      category: 'Reels',
      role: 'Editor'
    },
    {
      title: 'Best Team in IPL — RCB Edit',
      url: 'https://drive.google.com/file/d/1CwDTzAmZZXnPmmVmewPpjqw1mE2wYcWH/view?usp=sharing',
      timestamp: '0:06',
      category: 'Reels',
      role: 'Editor'
    },
    {
      title: 'Chatrapathi Shivaji Edit',
      url: 'https://drive.google.com/file/d/1_aXFG8rU9kxTCVLFSF5-P_4YOepP1ptB/view?usp=sharing',
      timestamp: '0:10',
      category: 'Reels',
      role: 'Editor'
    },
    {
      title: 'Chatrapathi Shivaji Maharaj Edit',
      url: 'https://drive.google.com/file/d/1aSfMRJZ10v-JtoK48Z7y0zkEfOoRzEKa/view?usp=sharing',
      timestamp: '0:10',
      category: 'Reels',
      role: 'Editor'
    },
    {
      title: 'Tarakeshwara Temple Hangal Edit',
      url: 'https://drive.google.com/file/d/16ww4WmqvTUZlRveMwJbfEy4tXNOAQot-/view?usp=sharing',
      timestamp: '0:07',
      category: 'Reels',
      role: 'Editor'
    },

    /* ═══ EDUCATIONAL ═══ */
    {
      title: 'Winners Career Academy — Govt Exams 2026',
      url: 'https://drive.google.com/file/d/19gHz5Q7_pgYW-DLmua0kVv3ron629gcj/view?usp=sharing',
      timestamp: '0:01',
      category: 'Educational',
      role: 'Editor'
    },
    {
      title: 'INSD Davangere — Fashion Designing Faculty Explaining INSD System',
      url: 'https://drive.google.com/file/d/1NmpsW2mxDS5GAko9yQzpSuTXqmXAhA8_/view?usp=sharing',
      timestamp: '0:09',
      category: 'Educational',
      role: 'Editor'
    },

    /* ═══ COMMERCIAL ═══ */
    {
      title: 'Supreme Computers Davangere — CCTV Camera Promotion',
      url: 'https://drive.google.com/file/d/1rSuk3PxOSnveXrjG0smgPoRXX_avf3Qx/view?usp=sharing',
      timestamp: '0:02',
      category: 'Commercial',
      role: 'Editor'
    },
    {
      title: 'New Shop Owner Feedback on Ambika Furnitures, Ratnakala Interiors',
      url: 'https://drive.google.com/file/d/1MwDsl9a7eeFa62y0JamEXPaUwVhHVXEx/view?usp=sharing',
      timestamp: '0:09',
      category: 'Commercial',
      role: 'Editor'
    },
    {
      title: 'Client Feedback on Ambika Furnitures, Ratnakala Interiors (House)',
      url: 'https://drive.google.com/file/d/1OFxu5KUPjoLF5NH1Bcv4bvgyw0HTG2vH/view?usp=sharing',
      timestamp: '0:07',
      category: 'Commercial',
      role: 'Editor'
    },

    /* ═══ LUXURY ═══ */
    {
      title: 'Hotel Pumerai Honnavar — Workers Intro',
      url: 'https://drive.google.com/file/d/1iQO8gibToNy7s2BuzxaStSwwrGBqlDZj/view?usp=sharing',
      timestamp: '0:00',
      category: 'Luxury',
      role: 'Editor'
    },
    {
      title: 'Hotel Pumerai Honnavar — Delicious Rasmalai Edit (Eno Eno Aagide)',
      url: 'https://drive.google.com/file/d/1gjbDw6MZEam3YDj3f_fjO8fneVtW5IbK/view?usp=sharing',
      timestamp: '0:02',
      category: 'Luxury',
      role: 'Editor'
    },
    {
      title: 'Hotel Pumerai Honnavar — Delicious Rasmalai Edit (Hum Tere Pyar Mein Sara Aalam)',
      url: 'https://drive.google.com/file/d/1KjuFEXSQE_oJO4dTG1sG1GUBTSBr22T1/view?usp=sharing',
      timestamp: '0:10',
      category: 'Luxury',
      role: 'Editor'
    },
    {
      title: 'Hotel Pumerai Honnavar — Chefs Cooking Edit',
      url: 'https://drive.google.com/file/d/1oZrYgmOyI3JsrEi1JZqUOZrkhqByXnJj/view?usp=sharing',
      timestamp: '0:20',
      category: 'Luxury',
      role: 'Editor'
    },
    {
      title: 'Hotel Pumerai Honnavar — Breaking Bad Edit (Business & Chemistry)',
      url: 'https://drive.google.com/file/d/1vXMt9XCE9v5LIl3Nh-F3NAao0MO9CiwE/view?usp=sharing',
      timestamp: '0:04',
      category: 'Luxury',
      role: 'Editor'
    },
    {
      title: 'Hotel Pumerai Honnavar — Workers Respect Towards Customers (Premium Edit)',
      url: 'https://drive.google.com/file/d/1rfaqzDPN8dMgGx3JwM9EvEMtsdhfYEC8/view?usp=sharing',
      timestamp: '0:05',
      category: 'Luxury',
      role: 'Editor'
    },
    {
      title: 'Hotel Pumerai Honnavar Chefs — "The Art and the Artist" Edit',
      url: 'https://drive.google.com/file/d/1YQfb1l1Q55uwvi8_OTCOxsxof_PIJXNX/view?usp=sharing',
      timestamp: '0:02',
      category: 'Luxury',
      role: 'Editor'
    },
    {
      title: 'Hotel Pumerai Honnavar — Happy Independence Day Edit',
      url: 'https://drive.google.com/file/d/1iU6Cc6rk7P7hgvgXGVT6Wqs8Rk-Tt8a9/view?usp=sharing',
      timestamp: '0:30',
      category: 'Luxury',
      role: 'Editor'
    },
    {
      title: 'Hotel Pumerai Honnavar — Room Tour (Premium Relaxed Stay)',
      url: 'https://drive.google.com/file/d/1CA2Xa1WSDE1aOmSPCV4gXthjqTW8jZ2u/view?usp=sharing',
      timestamp: '0:04',
      category: 'Luxury',
      role: 'Editor'
    },
    {
      title: 'Hotel Pumerai Honnavar — Full Tour',
      url: 'https://drive.google.com/file/d/1gywM4ufM97dQeMJRRSIA1dNChzuONbjL/view?usp=sharing',
      timestamp: '0:09',
      category: 'Luxury',
      role: 'Editor'
    },

    /* ═══ PROMOTIONAL ═══ */
    {
      title: 'Seven Hills Architecture — Origin School Built in Just 40 Days',
      url: 'https://drive.google.com/file/d/1omLWdi2fWAczOnN12EmnrDj05UHjhn1s/view?usp=sharing',
      timestamp: '0:59',
      category: 'Promotional',
      role: 'Editor'
    },
    {
      title: 'Classy Cars Davangere — Introduction on 2nd Hand Suzuki Swift',
      url: 'https://drive.google.com/file/d/1jNoDpHrzKKFT01Ee_eWv_lJHbaD-ecRY/view?usp=sharing',
      timestamp: '0:01',
      category: 'Promotional',
      role: 'Editor'
    },
    {
      title: 'Deepu Car Detailing Studio Davangere — Introduction to Car PPF',
      url: 'https://drive.google.com/file/d/1TtZIyKZRWP1R2aSDXdWKK34t89z-T9j1/view?usp=sharing',
      timestamp: '0:06',
      category: 'Promotional',
      role: 'Editor'
    },

    /* ═══ UNIVERSITY ═══ */
    {
      title: 'GM University Tour Edit',
      url: 'https://drive.google.com/file/d/1J8wW9Z1RZSnJrJsKJA8HCjEgz_yEGBoA/view?usp=sharing',
      timestamp: '0:01',
      category: 'University',
      role: 'Editor'
    },
    {
      title: 'GM University CSE Dept — Admission Open 2026-2027 BTech CSE Promotion',
      url: 'https://drive.google.com/file/d/1ZFmsIGMhODu5e4hKVP6lVfQLC-IFIarF/view?usp=drive_link',
      timestamp: '0:01',
      category: 'University',
      role: 'Editor'
    },
    {
      title: 'GM University CSE Department Introduction',
      url: 'https://drive.google.com/file/d/1W-c9-rZUzcJAaGUt0ndTrmh2ICnk8nbx/view?usp=sharing',
      timestamp: '0:01',
      category: 'University',
      role: 'Editor'
    },

    /* ═══ CAR DELIVERY ═══ */
    {
      title: 'Client Car Delivery — Tata Mass Edit',
      url: 'https://drive.google.com/file/d/18zhrRU2FB4dsWd5tmxPhjXVrnLMDgIDY/view?usp=drive_link',
      timestamp: '1:03',
      category: 'Car Delivery',
      role: 'Editor'
    },
    {
      title: 'Client Car Delivery — Toyota Car Full Mass Edit',
      url: 'https://drive.google.com/file/d/1ZFmsIGMhODu5e4hKVP6lVfQLC-IFIarF/view?usp=drive_link',
      timestamp: '0:51',
      category: 'Car Delivery',
      role: 'Editor'
    }

  ];


  /* ─────────────────────────────────────────────────────────────
     GOOGLE DRIVE HELPERS
     ───────────────────────────────────────────────────────────── */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Extract the file ID from a Google Drive URL.
   * Supports: drive.google.com/file/d/ID/... and ?id=ID
   */
  function getVideoId(url) {
    try {
      const parsed = new URL(url);
      const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (match) return match[1];
      return parsed.searchParams.get('id');
    } catch {
      return null;
    }
  }

  function getThumbnailUrl(fileId) {
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`;
  }

  function getDirectStreamUrl(fileId) {
    return `https://drive.usercontent.google.com/download?id=${fileId}&export=download`;
  }

  function parseTimestampSeconds(ts) {
    if (!ts) return 0;
    const parts = String(ts).trim().split(':').map(Number);
    if (parts.some(Number.isNaN)) return 0;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return Number(ts) || 0;
  }

  // Capture a frame at a requested timestamp from direct Drive MP4 streams
  // (falls back silently to Drive's default thumbnail for large/non-CORS files).
  const frameCache = new Map();
  const captureQueue = [];
  let activeCaptures = 0;
  const MAX_CONCURRENT_CAPTURES = 4;

  function runNextCapture() {
    if (activeCaptures >= MAX_CONCURRENT_CAPTURES || !captureQueue.length) return;
    const job = captureQueue.shift();
    activeCaptures++;

    const { img, fileId, seconds } = job;
    const cacheKey = `${fileId}@${seconds}`;

    if (frameCache.has(cacheKey)) {
      img.src = frameCache.get(cacheKey);
      img.style.display = '';
      activeCaptures--;
      runNextCapture();
      return;
    }

    const tempVideo = document.createElement('video');
    tempVideo.crossOrigin = 'anonymous';
    tempVideo.muted = true;
    tempVideo.playsInline = true;
    tempVideo.preload = 'auto';

    let settled = false;
    const cleanup = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      tempVideo.onloadedmetadata = null;
      tempVideo.onseeked = null;
      tempVideo.onerror = null;
      tempVideo.removeAttribute('src');
      tempVideo.load();
      activeCaptures--;
      runNextCapture();
    };

    const timer = setTimeout(cleanup, 15000);

    const captureFrame = () => {
      try {
        const vw = tempVideo.videoWidth;
        const vh = tempVideo.videoHeight;
        if (vw > 0 && vh > 0) {
          const maxW = 720;
          const scale = vw > maxW ? maxW / vw : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(vw * scale);
          canvas.height = Math.round(vh * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(tempVideo, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          frameCache.set(cacheKey, dataUrl);
          img.src = dataUrl;
          img.style.display = '';
        }
      } catch {
        // Keep fallback Drive thumbnail if canvas capture fails
      } finally {
        cleanup();
      }
    };

    tempVideo.onloadedmetadata = () => {
      const duration = Number.isFinite(tempVideo.duration) ? tempVideo.duration : seconds;
      const target = seconds <= 0 ? Math.min(0.05, duration) : Math.min(seconds, Math.max(0.05, duration - 0.1));
      tempVideo.currentTime = target;
    };

    tempVideo.onseeked = () => {
      const drawWhenReady = () => {
        if (settled) return;
        if (tempVideo.readyState >= 2) {
          setTimeout(captureFrame, 50);
        } else {
          tempVideo.addEventListener('canplay', () => setTimeout(captureFrame, 50), { once: true });
        }
      };
      drawWhenReady();
    };

    tempVideo.onerror = cleanup;
    tempVideo.src = getDirectStreamUrl(fileId);
  }

  function initTimestampThumbnails(grid) {
    const cards = [...grid.querySelectorAll('.work-card[data-timestamp]')];
    if (!cards.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        observer.unobserve(card);

        const img = card.querySelector('.work-card__thumb');
        const fileId = card.dataset.videoId;
        const seconds = parseTimestampSeconds(card.dataset.timestamp);
        if (!img || !fileId) return;

        captureQueue.push({ img, fileId, seconds });
        runNextCapture();
      });
    }, { rootMargin: '250px 0px' });

    cards.forEach((card) => observer.observe(card));
  }

  /* ─────────────────────────────────────────────────────────────
     BORDER GLOW HANDLERS
     ───────────────────────────────────────────────────────────── */

  const getCenterOfElement = (el) => {
    const rect = el.getBoundingClientRect();
    return [rect.width / 2, rect.height / 2];
  };

  const getEdgeProximity = (el, x, y) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    let kx = Infinity;
    let ky = Infinity;
    if (dx !== 0) kx = cx / Math.abs(dx);
    if (dy !== 0) ky = cy / Math.abs(dy);
    return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
  };

  const getCursorAngle = (el, x, y) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    if (dx === 0 && dy === 0) return 0;
    const radians = Math.atan2(dy, dx);
    let degrees = radians * (180 / Math.PI) + 90;
    if (degrees < 0) degrees += 360;
    return degrees;
  };

  const handlePointerMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const edge = getEdgeProximity(card, x, y);
    const angle = getCursorAngle(card, x, y);

    card.style.setProperty('--mx', x + 'px');
    card.style.setProperty('--my', y + 'px');
    card.style.setProperty('--edge-proximity', (edge * 100).toFixed(3));
    card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`);
  };

  /**
   * Create a single portfolio card DOM element.
   */
  function createCard(video, videoId, index) {
    const article = document.createElement('article');
    article.className = 'work-card border-glow-card';
    article.setAttribute('data-reveal', '');
    article.setAttribute('data-reveal-delay', (index % 2) + 1);
    article.setAttribute('data-video-id', videoId);
    article.setAttribute('data-category', video.category);
    article.setAttribute('data-video-url', video.url);
    if (video.timestamp) article.setAttribute('data-timestamp', video.timestamp);

    const safeTitle = escapeHtml(video.title);
    const safeCategory = escapeHtml(video.category);
    const safeRole = escapeHtml(video.role || 'Editor');
    const thumbUrl = getThumbnailUrl(videoId);

    article.innerHTML = `
      <span class="edge-light"></span>
      <div class="border-glow-inner">
        <div class="work-card__visual">
          <div class="work-card__visual-bg"
            style="--card-gradient: linear-gradient(135deg, rgba(var(--accent-rgb),0.16) 0%, rgba(var(--bg-rgb),0.7) 100%)">
          </div>
          <img
            class="work-card__thumb"
            src="${thumbUrl}"
            alt="${safeTitle}"
            loading="lazy"
            decoding="async"
            onerror="this.style.display='none'"
          />
          <div class="work-card__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <div class="work-card__overlay">
            <span class="work-card__cta">Watch Video</span>
          </div>
        </div>
        <div class="work-card__content">
          <div class="work-card__meta">
            <span class="work-card__category">${safeCategory}</span>
          </div>
          <h3 class="work-card__title" title="${safeTitle}">${safeTitle}</h3>
          <div class="work-card__footer">
            <span class="work-card__role">${safeRole}</span>
          </div>
        </div>
      </div>
    `;

    article.addEventListener('pointermove', handlePointerMove);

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
    const titleEl = document.getElementById('video-modal-title');
    const driveLink = document.getElementById('video-modal-drive');

    if (!modal) return;

    function openModal(videoId, video) {
      modal.classList.remove('is-short');
      if (titleEl) titleEl.textContent = video.title || 'Video';
      if (driveLink) driveLink.href = video.url;

      const mountPreviewIframe = () => {
        player.innerHTML = `<iframe
          src="https://drive.google.com/file/d/${videoId}/preview"
          allow="autoplay; encrypted-media; fullscreen"
          allowfullscreen
          title="${escapeHtml(video.title || 'Video player')}"
        ></iframe>`;
      };

      // Prefer native MP4 stream so videos play at full uploaded resolution (e.g. 1080p);
      // automatically fall back to Drive's /preview iframe if Drive serves a scan interstitial or unsupported codec.
      const videoEl = document.createElement('video');
      videoEl.controls = true;
      videoEl.autoplay = true;
      videoEl.playsInline = true;
      videoEl.preload = 'auto';
      videoEl.src = getDirectStreamUrl(videoId);

      videoEl.addEventListener('loadedmetadata', () => {
        if (videoEl.videoHeight > videoEl.videoWidth) {
          modal.classList.add('is-short');
        }
      });

      videoEl.addEventListener('error', () => {
        if (modal.classList.contains('open')) {
          mountPreviewIframe();
        }
      });

      player.innerHTML = '';
      player.appendChild(videoEl);

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      const activeVideo = player.querySelector('video');
      if (activeVideo) {
        activeVideo.pause();
        activeVideo.removeAttribute('src');
        activeVideo.load();
      }

      // Remove player contents after transition to stop playback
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

  function renderPortfolio() {
    const grid = document.getElementById('work-grid');
    if (!grid) return;

    const { openModal } = initVideoModal();
    const fragment = document.createDocumentFragment();

    videos.forEach((video, index) => {
      const id = getVideoId(video.url);
      if (!id) return;

      const card = createCard(video, id, index);

      // Click handler — open modal
      card.addEventListener('click', () => {
        openModal(id, video);
      });

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
    initFilters(grid);
    initTimestampThumbnails(grid);

    // Re-init scroll reveal for the newly created cards
    initScrollReveal();
  }


  // ─── SCROLL REVEAL ───
  // Uses IntersectionObserver to add .revealed class
  function initScrollReveal() {
    if (!loaded) return;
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

  // ─── HEADER INIT — OPTICAL GLASS LENS ───
  function initHeader() {
    const header = document.getElementById('site-header');
    const glass = header?.querySelector('.header__glass');
    const navLinks = document.querySelectorAll('.nav__link');
    const mobileOverlay = document.getElementById('nav-mobile');
    const toggleBtn = document.getElementById('nav-toggle');

    if (!header || !glass) return;

    let ticking = false;

    // ── Scroll behaviour ──────────────────────────────────────────
    // 1. Toggle .header--scrolled for subtle shadow/opacity shift
    // 2. Drive --scroll-reflection: a CSS custom property that
    //    moves a faint horizontal light band across the glass,
    //    simulating an environment reflection on a curved lens.
    const onScroll = () => {
      const y = window.scrollY;
      // Scrolled state
      header.classList.toggle('header--scrolled', y > 40);

      // Internal reflection position (0 → 1 over first 800px)
      const reflectionPos = Math.min(y / 800, 1);
      glass.style.setProperty('--scroll-reflection', reflectionPos.toFixed(3));

      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    }, { passive: true });

    // ── Cursor highlight ──────────────────────────────────────────
    // The glass subtly brightens near the mouse, simulating
    // light refraction at the cursor angle on a curved surface.
    glass.addEventListener('mousemove', (e) => {
      const rect = glass.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width).toFixed(3);
      const y = ((e.clientY - rect.top) / rect.height).toFixed(3);
      glass.style.setProperty('--cursor-x', x);
      glass.style.setProperty('--cursor-y', y);
    });
    glass.addEventListener('mouseleave', () => {
      glass.style.removeProperty('--cursor-x');
      glass.style.removeProperty('--cursor-y');
    });

    // ── Active link tracking ──────────────────────────────────────
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-40% 0px -60% 0px', threshold: 0 });
    sections.forEach(sec => sectionObserver.observe(sec));

    // ── Mobile toggle ─────────────────────────────────────────────
    if (toggleBtn && mobileOverlay) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = mobileOverlay.classList.toggle('open');
        toggleBtn.classList.toggle('open', isOpen);
        toggleBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Menu');
        mobileOverlay.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      });

      mobileOverlay.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mobileOverlay.classList.remove('open');
          toggleBtn.classList.remove('open');
          toggleBtn.setAttribute('aria-label', 'Menu');
          mobileOverlay.setAttribute('aria-hidden', 'true');
        });
      });
    }
  }


  // Removed legacy Gooey Nav implementation – replaced by initHeader.


  // Dock component removed – not needed for the new navigation.



  /* ═══ MOTION LAYER ═══ */
  let loaded = false;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tc = (p, total) => {
    const f = Math.floor(p * total * 24);
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(Math.floor(f / 86400))}:${pad(Math.floor(f / 1440) % 60)}:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`;
  };
  const thumbs = () => [...new Set(videos.map((v) => getVideoId(v.url)).filter(Boolean))]
    .map((id) => getThumbnailUrl(id));

  function runPreloader() {
    const el = document.getElementById('preload');
    const bar = document.getElementById('preload-bar');
    const t = document.getElementById('preload-tc');
    const done = () => {
      loaded = true;
      document.body.classList.remove('is-loading');
      el && el.classList.add('done');
      initScrollReveal();
    };
    if (!el || reduce) { if (el) el.remove(); return done(); }
    const start = performance.now(), dur = 1300;
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      bar.style.width = p * 100 + '%';
      t.textContent = tc(p, 1);
      if (p < 1) requestAnimationFrame(tick); else { done(); setTimeout(() => el.remove(), 1000); }
    })(start);
  }

  function initCursor() {
    const c = document.getElementById('cursor');
    if (!c || !matchMedia('(pointer: fine)').matches) return;
    const label = document.getElementById('cursor-label');
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; });
    (function loop() {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      c.style.transform = `translate(${cx}px,${cy}px)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', (e) => {
      const card = e.target.closest('.work-card');
      const link = e.target.closest('a,button,.chip');
      c.classList.toggle('is-play', !!card);
      c.classList.toggle('is-link', !card && !!link);
      label.textContent = card ? 'Play' : '';
    });
  }

  function initHeroReel() {
    const reel = document.getElementById('hero-reel');
    const frame = document.querySelector('.comp-preview__frame');
    const list = thumbs();
    if (reel) {
      const cols = innerWidth < 900 ? 3 : 7;
      for (let c = 0; c < cols; c++) {
        const col = document.createElement('div');
        col.className = 'reel-col';
        const set = list.filter((_, i) => i % cols === c);
        const items = set.length ? set : list.slice(0, 4);
        col.innerHTML = [...items, ...items].map((s) => `<img src="${s}" alt="" loading="lazy" onerror="this.style.display='none'">`).join('');
        reel.appendChild(col);
      }
    }
    if (frame && list.length) {
      const picks = list.slice(0, 8);
      const imgs = picks.map((s) => {
        const im = document.createElement('img');
        im.src = s; im.alt = ''; im.decoding = 'async';
        im.addEventListener('error', () => { im.style.display = 'none'; });
        frame.insertBefore(im, frame.firstChild);
        return im;
      });
      let i = 0;
      const show = () => {
        imgs.forEach((im) => { im.classList.remove('on'); });
        void frame.offsetWidth;
        imgs[i % imgs.length].classList.add('on');
        i++;
      };
      show();
      if (!reduce) setInterval(show, 5000);
    }
  }

  function initTimelineBar() {
    const track = document.getElementById('tl-track');
    const head = document.getElementById('tl-head');
    const fill = document.getElementById('tl-fill');
    const out = document.getElementById('tl-tc');
    if (!track) return;
    const names = { hero: 'Intro', work: 'Work', process: 'Process', skills: 'Skills', about: 'About', contact: 'Contact' };
    const secs = [...document.querySelectorAll('section[id]')];
    const build = () => {
      track.querySelectorAll('.tl__clip').forEach((n) => n.remove());
      const max = document.documentElement.scrollHeight - innerHeight;
      secs.forEach((s) => {
        const clip = document.createElement('div');
        clip.className = 'tl__clip';
        clip.style.left = Math.min(s.offsetTop / max, 1) * 100 + '%';
        clip.textContent = names[s.id] || s.id;
        track.appendChild(clip);
      });
    };
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
      head.style.left = p * 100 + '%';
      fill.style.width = p * 100 + '%';
      out.textContent = tc(p, 300);
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', () => { build(); update(); });
    setTimeout(build, 1500); setTimeout(build, 4000); build(); update();
    // scrub the page by dragging the bar
    const seek = (e) => {
      const r = track.getBoundingClientRect();
      const p = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
      scrollTo({ top: p * (document.documentElement.scrollHeight - innerHeight), behavior: 'auto' });
    };
    track.parentElement.style.pointerEvents = 'auto';
    track.addEventListener('pointerdown', (e) => { track.setPointerCapture(e.pointerId); seek(e); track.onpointermove = seek; });
    track.addEventListener('pointerup', () => { track.onpointermove = null; });
  }

  function initFilters(grid) {
    const box = document.getElementById('work-filters');
    if (!box || box.children.length) return;
    const cats = [...new Set(videos.map((v) => v.category))];
    const mk = (label, cat) => {
      const b = document.createElement('button');
      b.className = 'chip'; b.type = 'button'; b.textContent = label;
      b.setAttribute('aria-pressed', cat === 'all');
      b.addEventListener('click', () => {
        box.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
        grid.querySelectorAll('.work-card').forEach((card) => {
          card.classList.toggle('is-hidden', cat !== 'all' && card.dataset.category !== cat);
        });
      });
      box.appendChild(b);
    };
    mk('All', 'all');
    cats.forEach((c) => mk(c, c));
    box.classList.add('revealed');
  }

  function initProcessScroll() {
    const sec = document.getElementById('process');
    const track = document.getElementById('process-track');
    if (!sec || !track) return;
    const nodes = [...track.querySelectorAll('.process-node')];
    const wide = () => matchMedia('(min-width: 900px)').matches && !reduce;
    const update = () => {
      if (!wide()) { track.style.removeProperty('--px'); return; }
      const r = sec.getBoundingClientRect();
      const p = Math.min(Math.max(-r.top / (sec.offsetHeight - innerHeight), 0), 1);
      const dist = Math.max(track.scrollWidth - (innerWidth - 2 * parseFloat(getComputedStyle(sec.firstElementChild).paddingLeft)), 0);
      track.style.setProperty('--px', -p * dist + 'px');
      const idx = Math.min(nodes.length - 1, Math.floor(p * nodes.length * 0.999));
      nodes.forEach((n, i) => n.classList.toggle('is-active', i === idx));
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update); update();
  }

  function initAboutMotion() {
    const q = document.querySelector('.about-quote');
    const img = document.querySelector('.about-portrait');
    if (q) {
      q.innerHTML = q.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
    }
    const words = q ? [...q.querySelectorAll('.w')] : [];
    const update = () => {
      if (words.length) {
        const r = q.getBoundingClientRect();
        const p = Math.min(Math.max((innerHeight * 0.85 - r.top) / (innerHeight * 0.55), 0), 1);
        words.forEach((w, i) => w.classList.toggle('lit', i / words.length < p));
      }
      if (img && !reduce) {
        const r = img.parentElement.getBoundingClientRect();
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        img.style.setProperty('--py', (p * -6).toFixed(2) + '%');
      }
    };
    addEventListener('scroll', update, { passive: true }); update();
  }

  function initMagnetic() {
    if (!matchMedia('(pointer: fine)').matches || reduce) return;
    document.querySelectorAll('.btn, .contact__email, .contact__social').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    const meta = document.querySelector('meta[name="theme-color"]');
    const root = document.documentElement;
    const apply = (t) => {
      root.setAttribute('data-theme', t);
      if (meta) meta.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim());
      if (btn) btn.setAttribute('aria-label', t === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    };
    apply(root.getAttribute('data-theme') || 'dark');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.classList.add('theme-anim');
      apply(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      setTimeout(() => root.classList.remove('theme-anim'), 600);
    });
  }

  function initPalette() {
    const btn = document.getElementById('palette-toggle');
    const label = document.getElementById('palette-name');
    const root = document.documentElement;
    const meta = document.querySelector('meta[name="theme-color"]');
    const list = [['violet', 'Violet & Mint'], ['coral', 'Coral Sunset'], ['ocean', 'Ocean Cyan'], ['lime', 'Forest Lime']];
    if (!btn) return;
    let timer;
    btn.addEventListener('click', () => {
      const cur = list.findIndex((p) => p[0] === root.getAttribute('data-palette'));
      const next = list[(cur + 1) % list.length];
      root.classList.add('theme-anim');
      root.setAttribute('data-palette', next[0]);
      try { localStorage.setItem('palette', next[0]); } catch (e) {}
      if (meta) meta.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim());
      label.textContent = next[1];
      label.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => { label.classList.remove('show'); root.classList.remove('theme-anim'); }, 1800);
    });
  }

  // ─── INIT ───
  function init() {
    initTheme();
    initPalette();
    runPreloader();
    initHeader(); // new premium header init
    initCursor();
    initHeroReel();
    initTimelineBar();
    initProcessScroll();
    initAboutMotion();
    initMagnetic();
    initCompTyping();
    initFrameCounter();
    initRenderProgress();
    initWaveform();
    initSkillBars();
    initSmoothScroll();

    // Old components removed
    // initGooeyNav();
    // initDock();

    // Generate portfolio cards from Google Drive data
    renderPortfolio();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();