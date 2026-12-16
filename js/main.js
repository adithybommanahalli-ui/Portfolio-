/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO — MAIN JAVASCRIPT
   Minimal. Intentional. No dependencies.
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────────
     PORTFOLIO — VIDEO DATA (Google Drive)
     ───────────────────────────────────────────────────────────── */

  const videos = [
    /* ── Documentary ── */
    { title: "The Life of G. Mallikarjunappa", url: "https://drive.google.com/file/d/1ipPnYVn0LCDySc9lSBg5EWQOz216uMLQ/view?usp=sharing", thumbnail: 'thumbnail/01_1ipPnYVn0LCDySc9lSBg5EWQOz216uMLQ.jpg', category: "Documentary", role: 'Editor', featured: true, preview: 'preview/01.mp4', duration: '11:48' },

    /* ── Motion Graphics ── */
    { title: "NKPC Electronics — Smart Living in Harihara", url: "https://drive.google.com/file/d/1wTxrQpB1uYncQoLLs56iVc0K-hk4Dp_9/view?usp=sharing", thumbnail: 'thumbnail/02_1wTxrQpB1uYncQoLLs56iVc0K-hk4Dp_9.jpg', category: "Motion Graphics", role: 'Editor', preview: 'preview/02.mp4', duration: '0:18' },
    { title: "Orange Motors — How to Make Your Car Last Longer", url: "https://drive.google.com/file/d/1xxo4GmlXNuiUfR1iyp1GlejD32BfqLAl/view?usp=sharing", thumbnail: 'thumbnail/03_1xxo4GmlXNuiUfR1iyp1GlejD32BfqLAl.jpg', category: "Motion Graphics", role: 'Editor', preview: 'preview/03.mp4', duration: '0:33' },
    { title: "Pointers — Understanding Your SMSF Balance", url: "https://drive.google.com/file/d/1aaaVKTTHgzmFJWfYhRMHYa6_3_giFZFr/view?usp=sharing", thumbnail: 'thumbnail/04_1aaaVKTTHgzmFJWfYhRMHYa6_3_giFZFr.jpg', category: "Motion Graphics", role: 'Editor', preview: 'preview/04.mp4', duration: '0:35' },
    { title: "Pointers — Is Your Super Frozen?", url: "https://drive.google.com/file/d/1Mhyt2phr6jn7oJ0hf_75uLU87OlE0b5s/view?usp=sharing", thumbnail: 'thumbnail/05_1Mhyt2phr6jn7oJ0hf_75uLU87OlE0b5s.jpg', category: "Motion Graphics", role: 'Editor', preview: 'preview/05.mp4', duration: '0:40' },
    { title: "Shri Sharada Healthcare — Care During Pregnancy", url: "https://drive.google.com/file/d/1xI-KB6fzsLFyoknnEaXY3B4HFVBPGpwl/view?usp=sharing", thumbnail: 'thumbnail/06_1xI-KB6fzsLFyoknnEaXY3B4HFVBPGpwl.jpg', category: "Motion Graphics", role: 'Editor', preview: 'preview/06.mp4', duration: '0:44' },

    /* ── Events ── */
    { title: "Anandothsava 2026 — Anand PU College, Davangere", url: "https://drive.google.com/file/d/1AbbbdrrEjG_T6kXmOaPzeprIPNpgllsH/view?usp=sharing", thumbnail: 'thumbnail/07_1AbbbdrrEjG_T6kXmOaPzeprIPNpgllsH_upright.jpg', category: "Events", role: 'Editor', featured: true, preview: 'preview/07.mp4', duration: '1:01' },
    { title: "Satyanarayana Pooja — A Family Celebration", url: "https://drive.google.com/file/d/1HLIXN7Z7n9DOngIPzcJ9_IAKPF1Qgjvz/view?usp=sharing", thumbnail: 'thumbnail/08_1HLIXN7Z7n9DOngIPzcJ9_IAKPF1Qgjvz.jpg', category: "Events", role: 'Editor', featured: true, preview: 'preview/08.mp4', duration: '2:42' },

    /* ── Reels ── */
    { title: "Lord Jagannath Rath Yatra", url: "https://drive.google.com/file/d/1RUj9s5awCxEj9UpPn04xH5JJTQ3oOYoL/view?usp=sharing", thumbnail: 'thumbnail/09_1RUj9s5awCxEj9UpPn04xH5JJTQ3oOYoL.jpg', category: "Reels", role: 'Editor', featured: true, preview: 'preview/09.mp4', duration: '0:24' },
    { title: "Neymar Jr. — A Study in Transitions", url: "https://drive.google.com/file/d/10i6hzmrNncV70ltz33692yCkB-tZPxoZ/view?usp=sharing", thumbnail: 'thumbnail/10_10i6hzmrNncV70ltz33692yCkB-tZPxoZ.jpg', category: "Reels", role: 'Editor', featured: true, preview: 'preview/10.mp4', duration: '0:24' },
    { title: "RCB 2026 Squad — A Money Heist Tribute", url: "https://drive.google.com/file/d/1-KqtFeNIcfrbvh_R8m5NTkxqpzDx3gB5/view?usp=sharing", thumbnail: 'thumbnail/11_1-KqtFeNIcfrbvh_R8m5NTkxqpzDx3gB5.jpg', category: "Reels", role: 'Editor', featured: true, preview: 'preview/11.mp4', duration: '0:24' },
    { title: "RCB — The Best Team in the IPL", url: "https://drive.google.com/file/d/1CwDTzAmZZXnPmmVmewPpjqw1mE2wYcWH/view?usp=sharing", thumbnail: 'thumbnail/12_1CwDTzAmZZXnPmmVmewPpjqw1mE2wYcWH.jpg', category: "Reels", role: 'Editor', preview: 'preview/12.mp4', duration: '0:18' },
    { title: "Chhatrapati Shivaji — In Silhouette", url: "https://drive.google.com/file/d/1_aXFG8rU9kxTCVLFSF5-P_4YOepP1ptB/view?usp=sharing", thumbnail: 'thumbnail/13_1_aXFG8rU9kxTCVLFSF5-P_4YOepP1ptB.jpg', category: "Reels", role: 'Editor', preview: 'preview/13.mp4', duration: '0:15' },
    { title: "Chhatrapati Shivaji Maharaj — The Saffron Flag", url: "https://drive.google.com/file/d/1aSfMRJZ10v-JtoK48Z7y0zkEfOoRzEKa/view?usp=sharing", thumbnail: 'thumbnail/14_1aSfMRJZ10v-JtoK48Z7y0zkEfOoRzEKa.jpg', category: "Reels", role: 'Editor', preview: 'preview/14.mp4', duration: '0:19' },
    { title: "Tarakeshwara Temple, Hangal", url: "https://drive.google.com/file/d/16ww4WmqvTUZlRveMwJbfEy4tXNOAQot-/view?usp=sharing", thumbnail: 'thumbnail/15_16ww4WmqvTUZlRveMwJbfEy4tXNOAQot-.jpg', category: "Reels", role: 'Editor', preview: 'preview/15.mp4', duration: '0:15' },

    /* ── Educational ── */
    { title: "Winners Career Academy — Government Exams 2026", url: "https://drive.google.com/file/d/19gHz5Q7_pgYW-DLmua0kVv3ron629gcj/view?usp=sharing", thumbnail: 'thumbnail/16_19gHz5Q7_pgYW-DLmua0kVv3ron629gcj.jpg', category: "Educational", role: 'Editor', preview: 'preview/16.mp4', duration: '0:57' },
    { title: "INSD Davangere — Inside the Fashion Design Program", url: "https://drive.google.com/file/d/1NmpsW2mxDS5GAko9yQzpSuTXqmXAhA8_/view?usp=sharing", thumbnail: 'thumbnail/17_1NmpsW2mxDS5GAko9yQzpSuTXqmXAhA8_.jpg', category: "Educational", role: 'Editor', preview: 'preview/17.mp4', duration: '1:21' },

    /* ── Commercial ── */
    { title: "Supreme Computers — CCTV Cameras", url: "https://drive.google.com/file/d/1rSuk3PxOSnveXrjG0smgPoRXX_avf3Qx/view?usp=sharing", thumbnail: 'thumbnail/18_1rSuk3PxOSnveXrjG0smgPoRXX_avf3Qx.jpg', category: "Commercial", role: 'Editor', preview: 'preview/18.mp4', duration: '0:47' },
    { title: "Ambika Furniture & Ratnakala Interiors — A Shop Owner’s Story", url: "https://drive.google.com/file/d/1MwDsl9a7eeFa62y0JamEXPaUwVhHVXEx/view?usp=sharing", thumbnail: 'thumbnail/19_1MwDsl9a7eeFa62y0JamEXPaUwVhHVXEx.jpg', category: "Commercial", role: 'Editor', preview: 'preview/19.mp4', duration: '1:25' },
    { title: "Ambika Furniture & Ratnakala Interiors — A Homeowner’s Story", url: "https://drive.google.com/file/d/1OFxu5KUPjoLF5NH1Bcv4bvgyw0HTG2vH/view?usp=sharing", thumbnail: 'thumbnail/20_1OFxu5KUPjoLF5NH1Bcv4bvgyw0HTG2vH.jpg', category: "Commercial", role: 'Editor', preview: 'preview/20.mp4', duration: '0:56' },

    /* ── Luxury ── */
    { title: "Hotel Pumerai — Meet the Team", url: "https://drive.google.com/file/d/1iQO8gibToNy7s2BuzxaStSwwrGBqlDZj/view?usp=sharing", thumbnail: 'thumbnail/21_1iQO8gibToNy7s2BuzxaStSwwrGBqlDZj.jpg', category: "Luxury", role: 'Editor', preview: 'preview/21.mp4', duration: '0:09' },
    { title: "Hotel Pumerai — Rasmalai to “Eno Eno Aagide”", url: "https://drive.google.com/file/d/1gjbDw6MZEam3YDj3f_fjO8fneVtW5IbK/view?usp=sharing", thumbnail: 'thumbnail/22_1gjbDw6MZEam3YDj3f_fjO8fneVtW5IbK.jpg', category: "Luxury", role: 'Editor', preview: 'preview/22.mp4', duration: '0:24' },
    { title: "Hotel Pumerai — Rasmalai to “Hum Tere Pyar Mein”", url: "https://drive.google.com/file/d/1KjuFEXSQE_oJO4dTG1sG1GUBTSBr22T1/view?usp=sharing", thumbnail: 'thumbnail/23_1KjuFEXSQE_oJO4dTG1sG1GUBTSBr22T1.jpg', category: "Luxury", role: 'Editor', preview: 'preview/23.mp4', duration: '0:25' },
    { title: "Hotel Pumerai — Inside the Kitchen", url: "https://drive.google.com/file/d/1oZrYgmOyI3JsrEi1JZqUOZrkhqByXnJj/view?usp=sharing", thumbnail: 'thumbnail/24_1oZrYgmOyI3JsrEi1JZqUOZrkhqByXnJj.jpg', category: "Luxury", role: 'Editor', preview: 'preview/24.mp4', duration: '1:07' },
    { title: "Hotel Pumerai — A Breaking Bad Tribute", url: "https://drive.google.com/file/d/1vXMt9XCE9v5LIl3Nh-F3NAao0MO9CiwE/view?usp=sharing", thumbnail: 'thumbnail/25_1vXMt9XCE9v5LIl3Nh-F3NAao0MO9CiwE.jpg', category: "Luxury", role: 'Editor', preview: 'preview/25.mp4', duration: '1:07' },
    { title: "Hotel Pumerai — Welcoming Guests", url: "https://drive.google.com/file/d/1rfaqzDPN8dMgGx3JwM9EvEMtsdhfYEC8/view?usp=sharing", thumbnail: 'thumbnail/26_1rfaqzDPN8dMgGx3JwM9EvEMtsdhfYEC8.jpg', category: "Luxury", role: 'Editor', preview: 'preview/26.mp4', duration: '0:12' },
    { title: "Hotel Pumerai — The Art and the Artist", url: "https://drive.google.com/file/d/1YQfb1l1Q55uwvi8_OTCOxsxof_PIJXNX/view?usp=sharing", thumbnail: 'thumbnail/27_1YQfb1l1Q55uwvi8_OTCOxsxof_PIJXNX.jpg', category: "Luxury", role: 'Editor', preview: 'preview/27.mp4', duration: '0:33' },
    { title: "Hotel Pumerai — Independence Day", url: "https://drive.google.com/file/d/1iU6Cc6rk7P7hgvgXGVT6Wqs8Rk-Tt8a9/view?usp=sharing", thumbnail: 'thumbnail/28_1iU6Cc6rk7P7hgvgXGVT6Wqs8Rk-Tt8a9.jpg', category: "Luxury", role: 'Editor', preview: 'preview/28.mp4', duration: '0:36' },
    { title: "Hotel Pumerai — A Look Inside the Rooms", url: "https://drive.google.com/file/d/1CA2Xa1WSDE1aOmSPCV4gXthjqTW8jZ2u/view?usp=sharing", thumbnail: 'thumbnail/29_1CA2Xa1WSDE1aOmSPCV4gXthjqTW8jZ2u.jpg', category: "Luxury", role: 'Editor', preview: 'preview/29.mp4', duration: '0:38' },
    { title: "Hotel Pumerai — A Tour of the Honnavar Property", url: "https://drive.google.com/file/d/1gywM4ufM97dQeMJRRSIA1dNChzuONbjL/view?usp=sharing", thumbnail: 'thumbnail/30_1gywM4ufM97dQeMJRRSIA1dNChzuONbjL.jpg', category: "Luxury", role: 'Editor', preview: 'preview/30.mp4', duration: '2:58' },

    /* ── Promotional ── */
    { title: "Seven Hills Architecture — Building Origin School in 40 Days", url: "https://drive.google.com/file/d/1omLWdi2fWAczOnN12EmnrDj05UHjhn1s/view?usp=sharing", thumbnail: 'thumbnail/31_1omLWdi2fWAczOnN12EmnrDj05UHjhn1s.jpg', category: "Promotional", role: 'Editor', preview: 'preview/31.mp4', duration: '1:58' },
    { title: "Classy Cars — A Pre-Owned Suzuki Swift", url: "https://drive.google.com/file/d/1jNoDpHrzKKFT01Ee_eWv_lJHbaD-ecRY/view?usp=sharing", thumbnail: 'thumbnail/32_1jNoDpHrzKKFT01Ee_eWv_lJHbaD-ecRY.jpg', category: "Promotional", role: 'Editor', preview: 'preview/32.mp4', duration: '0:45' },
    { title: "Deepu Car Detailing Studio — Paint Protection Film", url: "https://drive.google.com/file/d/1TtZIyKZRWP1R2aSDXdWKK34t89z-T9j1/view?usp=sharing", thumbnail: 'thumbnail/33_1TtZIyKZRWP1R2aSDXdWKK34t89z-T9j1.jpg', category: "Promotional", role: 'Editor', preview: 'preview/33.mp4', duration: '1:18' },

    /* ── University ── */
    { title: "GM University — Campus Tour", url: "https://drive.google.com/file/d/1J8wW9Z1RZSnJrJsKJA8HCjEgz_yEGBoA/view?usp=sharing", thumbnail: 'thumbnail/34_1J8wW9Z1RZSnJrJsKJA8HCjEgz_yEGBoA.jpg', category: "University", role: 'Editor', featured: true, preview: 'preview/34.mp4', duration: '0:35' },
    { title: "GM University — B.Tech CSE Admissions 2026–27", url: "https://drive.google.com/file/d/1h86WCaSfL37Z8GLXDryWRWwygxoeomcs/view?usp=sharing", thumbnail: 'thumbnail/35_1h86WCaSfL37Z8GLXDryWRWwygxoeomcs.jpg', category: "University", role: 'Editor', preview: 'preview/35.mp4', duration: '0:29' },
    { title: "GM University — Inside the CSE Department", url: "https://drive.google.com/file/d/1W-c9-rZUzcJAaGUt0ndTrmh2ICnk8nbx/view?usp=sharing", thumbnail: 'thumbnail/36_1W-c9-rZUzcJAaGUt0ndTrmh2ICnk8nbx.jpg', category: "University", role: 'Editor', featured: true, preview: 'preview/36.mp4', duration: '4:44' },

    /* ── Car Delivery ── */
    { title: "Tata — Delivery Day", url: "https://drive.google.com/file/d/18zhrRU2FB4dsWd5tmxPhjXVrnLMDgIDY/view?usp=sharing", thumbnail: 'thumbnail/37_18zhrRU2FB4dsWd5tmxPhjXVrnLMDgIDY.jpg', category: "Car Delivery", role: 'Editor', preview: 'preview/37.mp4', duration: '1:51' },
    { title: "Toyota — Delivery Day", url: "https://drive.google.com/file/d/1ZFmsIGMhODu5e4hKVP6lVfQLC-IFIarF/view?usp=sharing", thumbnail: 'thumbnail/38_1ZFmsIGMhODu5e4hKVP6lVfQLC-IFIarF.jpg', category: "Car Delivery", role: 'Editor', preview: 'preview/38.mp4', duration: '2:15' },
  ];


  /* ─────────────────────────────────────────────────────────────
     GOOGLE DRIVE HELPERS
     Files must be shared as "Anyone with the link → Viewer".
     ───────────────────────────────────────────────────────────── */

  /** Extract the Drive file ID from a /file/d/ID/... or ?id=ID link. */
  function getVideoId(url) {
    const m = String(url).match(/\/d\/([\w-]+)/) || String(url).match(/[?&]id=([\w-]+)/);
    return m ? m[1] : null;
  }
  const drivePreview = (id) => `https://drive.google.com/file/d/${id}/preview?autoplay=1`;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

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

  // Fetch a silent clip only after a deliberate hover. Keep the still on failure.
  function attachPreview(card, src) {
    const thumb = card.querySelector('.work-card__thumb');
    let timer, clip;
    function stop() {
      clearTimeout(timer);
      if (!clip) return;
      clip.pause();
      clip.removeAttribute('src');
      clip.load();
      clip.remove();
      clip = null;
    }
    card.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch' || !matchMedia('(any-hover: hover)').matches ||
          matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
      stop();
      timer = setTimeout(() => {
        const video = document.createElement('video');
        clip = video;
        video.className = 'work-card__preview';
        video.muted = true;
        video.playsInline = true;
        video.loop = true;
        video.setAttribute('aria-hidden', 'true');
        video.src = src;
        thumb.after(video);
        video.play().then(() => video.classList.add('playing')).catch(() => {
          if (clip === video) stop();
        });
      }, 220);
    });
    ['pointerleave', 'pointercancel', 'click'].forEach(type => card.addEventListener(type, stop));
  }

  /**
   * Create a single portfolio card DOM element.
   */
  function createCard(video, metadata, videoId, index) {
    const article = document.createElement('article');
    article.className = 'work-card border-glow-card';
    article.setAttribute('data-reveal', '');
    article.setAttribute('data-reveal-delay', (index % 2) + 1);
    article.tabIndex = 0;
    article.setAttribute('role', 'button');
    article.setAttribute('aria-label', 'Play ' + video.title);
    article.setAttribute('aria-haspopup', 'dialog');
    article.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        article.click();
      }
    });
    article.setAttribute('data-video-id', videoId);
    article.setAttribute('data-category', video.category);
    article.setAttribute('data-video-url', video.url);

    article.innerHTML = `
      <span class="edge-light"></span>
      <div class="border-glow-inner">
        <div class="work-card__visual">
          <div class="work-card__visual-bg"
            style="--card-gradient: linear-gradient(135deg, rgba(var(--accent-rgb),0.16) 0%, rgba(var(--bg-rgb),0.7) 100%)">
          </div>
          <img
            class="work-card__thumb"
            src="${metadata.thumbnail}"
            alt="${esc(metadata.title)}"
            referrerpolicy="no-referrer"
            loading="lazy"
            decoding="async"
          />
          <div class="work-card__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <span class="work-card__duration">${esc(video.duration)}</span>
          <div class="work-card__overlay">
            <span class="work-card__cta">Watch Video</span>
          </div>
        </div>
        <div class="work-card__content">
          <div class="work-card__meta">
            <span class="work-card__category">${video.category}</span>
          </div>
          <h3 class="work-card__title">${esc(metadata.title)}</h3>
          <div class="work-card__footer">
            <span class="work-card__role">${video.role}</span>
            ${metadata.channel ? `<span class="work-card__channel">${metadata.channel}</span>` : ''}
          </div>
        </div>
      </div>
    `;

    // Local thumbnails preserve the aspect ratio: use it to pick portrait/landscape styling and player shape
    const thumb = article.querySelector('.work-card__thumb');
    article.querySelector('.work-card__visual').style.setProperty('--thumb', `url("${metadata.thumbnail}")`);
    const setOrient = () => { article.dataset.orient = thumb.naturalHeight > thumb.naturalWidth ? 'portrait' : 'landscape'; };
    if (thumb.complete && thumb.naturalWidth) setOrient(); else thumb.addEventListener('load', setOrient);
    thumb.addEventListener('error', () => { thumb.style.display = 'none'; });

    attachPreview(article, video.preview);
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

    if (!modal) return;

    let revealTimer, slowTimer, currentFrame, opener;
    function clearLoading() {
      clearTimeout(revealTimer);
      clearTimeout(slowTimer);
      player.classList.remove('is-loading');
      player.setAttribute('aria-busy', 'false');
    }

    function openModal(videoId, isShort, video, card) {
      opener = card;
      clearLoading();
      modal.classList.toggle('is-short', !!isShort);
      player.setAttribute('aria-busy', 'true');
      player.classList.add('is-loading');
      player.innerHTML = `<div class="video-modal__loading" role="status">
        <img src="${esc(video.thumbnail)}" alt="">
        <div class="video-modal__brand">ADI.FX <span>${esc(video.duration)}</span></div>
        <div class="video-modal__caption">
          <div class="video-modal__signal" aria-hidden="true">
            ${[12,24,38,19,28,44,32,15,26,36,18,10].map((height,i) =>
              `<i style="height:${height}px;animation-delay:-${i * 137}ms"></i>`).join('')}
          </div>
          <strong>${esc(video.title)}</strong>
          <span class="video-modal__status">Loading video…</span>
          <button type="button" hidden>Show player</button>
        </div>
      </div>`;
      const show = player.querySelector('button');
      const reveal = (media) => {
        if (media !== currentFrame) return;
        if (document.activeElement === show) closeBtn.focus();
        media.inert = false;
        clearLoading();
      };
      show.addEventListener('click', () => reveal(currentFrame));
      function mount(media) {
        clearTimeout(slowTimer);
        currentFrame = media;
        media.title = video.title;
        media.inert = true;
        player.appendChild(media);
        slowTimer = setTimeout(() => {
          player.querySelector('.video-modal__status').textContent = 'Still loading…';
          show.hidden = false;
        }, 8000);
      }
      function useDrive() {
        const frame = document.createElement('iframe');
        frame.allow = 'autoplay; fullscreen';
        frame.addEventListener('load', () => {
          if (frame === currentFrame && frame.inert) {
            revealTimer = setTimeout(() => reveal(frame), 1400);
          }
        }, { once: true });
        frame.src = drivePreview(videoId);
        mount(frame);
      }

      // MP4s are keyed by Drive ID so sorting or filtering cannot change the source.
      const base = document.querySelector('meta[name="video-base"]')?.content;
      if (base) {
        const movie = document.createElement('video');
        movie.controls = true;
        movie.playsInline = true;
        movie.poster = video.thumbnail;
        movie.addEventListener('canplay', () => reveal(movie), { once: true });
        const fallback = () => {
          if (movie !== currentFrame) return;
          movie.pause();
          movie.remove();
          movie.removeAttribute('src');
          movie.load();
          player.classList.add('is-loading');
          player.setAttribute('aria-busy', 'true');
          player.querySelector('.video-modal__status').textContent = 'Opening backup player…';
          show.hidden = true;
          useDrive();
        };
        movie.addEventListener('error', fallback, { once: true });
        movie.src = base + encodeURIComponent(videoId) + '.mp4';
        mount(movie);
        movie.play().catch(error => {
          if (error.name === 'NotAllowedError') reveal(movie);
          else if (error.name !== 'AbortError') fallback();
        });
      } else {
        useDrive();
      }
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus({ preventScroll: true });
    }

    function closeModal() {
      const media = currentFrame;
      currentFrame = null;
      if (media instanceof HTMLVideoElement) {
        media.pause();
        media.removeAttribute('src');
        media.load();
      }
      clearLoading();
      player.replaceChildren();
      opener?.focus({ preventScroll: true });
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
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

    const results = videos.map((video) => {
      const id = getVideoId(video.url);
      return { status: 'fulfilled', value: { video, id, meta: { title: video.title, thumbnail: video.thumbnail, channel: '' } } };
    });
    const fragment = document.createDocumentFragment();

    results.forEach((result, index) => {
      if (result.status !== 'fulfilled') return;

      const { video, meta, id } = result.value;
      const card = createCard(video, meta, id, index);

      // Click handler — open modal
      card.addEventListener('click', () => {
        openModal(id, card.dataset.orient === 'portrait', video, card);
      });

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
    initFilters(grid);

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

    const text = 'COMP_01 — Portfolio_2026.aep';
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
          const offset = matchMedia('(max-width: 899px)').matches ? document.getElementById('site-header').offsetHeight - 20 : 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: reduce ? 'instant' : 'smooth' });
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
      const setMenu = (open) => {
        mobileOverlay.classList.toggle('open', open);
        document.body.classList.toggle('menu-open', open);
        toggleBtn.classList.toggle('open', open);
        toggleBtn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
        toggleBtn.setAttribute('aria-expanded', String(open));
        mobileOverlay.setAttribute('aria-hidden', String(!open));
      };
      toggleBtn.addEventListener('click', () => setMenu(!mobileOverlay.classList.contains('open')));
      mobileOverlay.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && mobileOverlay.classList.contains('open')) {
          setMenu(false);
          toggleBtn.focus();
        }
      });
      matchMedia('(min-width: 900px)').addEventListener('change', () => setMenu(false));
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
  const thumbs = () => videos.map((v) => v.thumbnail);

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
    let seen = false;
    try { seen = !!sessionStorage.getItem('introSeen'); } catch (e) {}
    if (!reduce && !seen) { if (el) el.remove(); return playIntro(done); }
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
    const list = innerWidth < 900 ? thumbs().slice(0, 12) : thumbs();
    if (reel) {
      const cols = innerWidth < 900 ? 3 : 7;
      for (let c = 0; c < cols; c++) {
        const col = document.createElement('div');
        col.className = 'reel-col';
        const set = list.filter((_, i) => i % cols === c);
        const items = set.length ? set : list.slice(0, 4);
        col.innerHTML = [...items, ...items].map((s) => `<img src="${s}" alt="" loading="lazy">`).join('');
        reel.appendChild(col);
      }
    }
    if (frame) {
      const picks = videos.filter(video => video.featured).map(video => video.thumbnail);
      const imgs = picks.map((s, i) => {
        const im = document.createElement('img');
        im.src = s; im.alt = ''; im.decoding = 'async';
        frame.insertBefore(im, frame.firstChild);
        return im;
      });
      let i = 0;
      const show = () => {
        imgs.forEach((im, k) => { im.classList.remove('on'); });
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
    new ResizeObserver(() => { build(); update(); }).observe(document.body);
    build(); update();
    // scrub the page by dragging the bar
    const seek = (e) => {
      const r = track.getBoundingClientRect();
      const p = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
      scrollTo({ top: p * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' });
    };
    track.parentElement.style.pointerEvents = 'auto';
    track.addEventListener('pointerdown', (e) => { track.setPointerCapture(e.pointerId); seek(e); track.onpointermove = seek; });
    track.addEventListener('lostpointercapture', () => { track.onpointermove = null; });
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
        const mobile = matchMedia('(max-width: 899px)').matches;
        const resetScroll = mobile && grid.getBoundingClientRect().top < box.getBoundingClientRect().bottom;
        box.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
        grid.querySelectorAll('.work-card').forEach((card) => {
          card.classList.toggle('is-hidden', cat !== 'all' && card.dataset.category !== cat);
        });
        if (mobile) {
          box.scrollTo({ left: b.offsetLeft - (box.clientWidth - b.offsetWidth) / 2, behavior: reduce ? 'instant' : 'smooth' });
          if (resetScroll) grid.scrollIntoView({ block: 'start', behavior: 'instant' });
        }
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
    const list = [['violet', 'Violet & Mint'], ['coral', 'Coral Sunset'], ['ocean', 'Ocean Cyan'], ['lime', 'Forest Lime'], ['copper', 'Copper Noir']];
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


  /* ═══ CINEMATIC INTRO ═══ */
  function playIntro(done) {
    const txt = (s) => (document.querySelector(s)?.textContent || '').replace(/\s+/g, ' ').trim();
    const bio = "I'm Aditya, an engineering student, Cinematographer, Video Editor passionate about turning real moments into cinematic stories. From documentaries to promotional films and motion graphics, every project is crafted with purpose, emotion, and attention to detail.";
    const statement = txt('.hero__title');
    const cta = txt('.contact__sub') || 'Let’s work together';
    const points = txt('.hero__label').split('·').map((s) => s.trim()).filter(Boolean).slice(0, 3);
    const counts = {};
    videos.forEach((v) => { counts[v.category] = (counts[v.category] || 0) + 1; });
    const cats = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 3);
    const sets = cats.map((c) => videos.filter((v) => v.category === c).slice(0, 3).map((v) => v.thumbnail));
    sets.flat().forEach((s) => { const i = new Image(); i.src = s; });
    const wave = (d, w) => `<path d="${d}" stroke="url(#sg)" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    const root = document.createElement('div');
    root.className = 'intro'; root.id = 'intro'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'ADI.FX intro');
    root.innerHTML = `
      <div class="in-prog"></div><div class="in-line"></div>
      <div class="in-bg"><svg viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><defs>
        <linearGradient id="sg" x1="0" x2="1"><stop offset="0" style="stop-color:var(--c1)" stop-opacity="0"/><stop offset=".5" style="stop-color:var(--c2)" stop-opacity=".85"/><stop offset="1" style="stop-color:var(--c1)" stop-opacity="0"/></linearGradient>
        <filter id="sb" filterUnits="userSpaceOnUse" x="-600" y="-500" width="2800" height="1900"><feGaussianBlur stdDeviation="16"/></filter></defs>
        <g filter="url(#sb)">${wave('M-200 700C200 480 620 860 1000 600S1500 520 1800 640', 90)}${wave('M-200 820C260 640 700 900 1100 720S1500 700 1800 780', 60)}</g>
        <g filter="url(#sb)">${wave('M-200 420C240 260 640 560 1040 380S1500 300 1800 420', 70)}${wave('M-200 240C300 120 700 340 1100 200S1500 160 1800 260', 50)}</g></svg></div>
      <div class="in-dust" id="in-dust" aria-hidden="true"></div>
      <div class="in-stage" id="in-stage">
        <div class="in-glow"></div>
        <div class="in-head">
          <p class="in-meta"><span>Video Editor</span><i></i><span>Cinematographer</span></p>
          <h1 class="in-title" aria-label="ADI.FX"><span class="in-fill" aria-hidden="true">ADI.FX</span><span class="in-out" aria-hidden="true">ADI.FX</span></h1>
        </div>
        <img class="in-photo" src="asset/bgremove.png" alt="" onerror="this.remove()">
        <div class="in-flare"></div>
        <div class="in-info" id="in-info">
          <div class="in-col in-left">
            <p class="in-el in-hi"><em>Hi, I’m</em><b>Aditya</b></p>
            <p class="in-el in-bio" id="in-bio"></p>
          </div>
          <div class="in-col in-right">
            <div class="in-el in-stat"><b id="in-count">0</b><span>Works</span></div>
            <ul class="in-list" id="in-list">${points.map((p, i) => `<li><small>0${i + 1}</small><span><b>${p}</b></span></li>`).join('')}</ul>
          </div>
        </div>
      </div>
      <div class="in-frames" id="in-frames"><h2 id="in-cat"></h2>
        <div class="in-row"><div class="in-f"><img alt=""></div><div class="in-f"><img alt=""></div><div class="in-f"><img alt=""></div></div>
        <div class="in-dots">${cats.map(() => '<i></i>').join('')}</div></div>
      <div class="in-end" id="in-end"><p>${statement}</p><a class="in-cta" href="#contact"><img src="asset/bgremove.png" alt="" onerror="this.remove()"><span>${cta}</span></a></div>
      <div class="in-ctrl">
        <button class="in-ctl" id="in-pal" type="button" aria-label="Change colour palette"><span class="palette-dot"></span><span class="in-pal-name" id="in-pal-name" aria-live="polite"></span></button>
        <button class="in-ctl" id="in-th" type="button" aria-label="Switch light or dark theme">
          <svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          <svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        </button>
        <button class="in-skip" type="button">Skip intro</button></div>`;
    document.body.appendChild(root);
    const $ = (s) => root.querySelector(s);
    const stage = $('#in-stage');
    // dust
    const dust = $('#in-dust');
    if (!reduce) for (let k = 0; k < 22; k++) {
      const d = document.createElement('i'), s = 1 + Math.random() * 2.5;
      d.style.cssText = `left:${Math.random() * 100}%;top:${30 + Math.random() * 65}%;width:${s}px;height:${s}px;--dur:${5 + Math.random() * 6}s;--del:${Math.random() * 6}s`;
      dust.appendChild(d);
    }
    // fit title to its zone (never wider than the screen)
    const fitTitle = () => {
      const t = $('.in-title'); t.style.fontSize = '';
      const max = innerWidth * (innerWidth < 761 ? 0.9 : 0.8);
      const w = t.getBoundingClientRect().width;
      if (w > max) t.style.fontSize = parseFloat(getComputedStyle(t).fontSize) * (max / w) + 'px';
    };
    window.addEventListener('resize', fitTitle);
    fitTitle(); if (document.fonts) document.fonts.ready.then(fitTitle);
    // pointer parallax
    if (matchMedia('(pointer: fine)').matches && !reduce) {
      addEventListener('pointermove', (e) => {
        root.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3));
        root.style.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(3));
      });
    }
    const timers = []; let finished = false;
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const total = 20000;
    root.style.setProperty('--total', total + 'ms');
    const finish = () => {
      if (finished) return; finished = true;
      timers.forEach(clearTimeout);
      try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
      window.removeEventListener('resize', fitTitle);
      root.classList.add('exit');
      done();
      setTimeout(() => root.remove(), 1300);
    };
    // colour + theme controls inside the intro reuse the site's own switchers
    let palTimer;
    $('#in-pal').addEventListener('click', () => {
      document.getElementById('palette-toggle')?.click();
      const lab = $('#in-pal-name');
      lab.textContent = document.getElementById('palette-name')?.textContent || '';
      lab.classList.add('show');
      clearTimeout(palTimer);
      palTimer = setTimeout(() => lab.classList.remove('show'), 1800);
    });
    $('#in-th').addEventListener('click', () => document.getElementById('theme-toggle')?.click());
    $('.in-skip').addEventListener('click', finish);
    $('.in-cta').addEventListener('click', finish);
    addEventListener('keydown', (e) => { if (e.key === 'Escape') finish(); }, { once: true });
    const typeText = (el, s, ms) => {
      el.classList.add('typing');
      const t0 = performance.now();
      (function step(now) {
        if (finished) return;
        const n = Math.min(s.length, Math.floor(((now - t0) / ms) * s.length));
        el.textContent = s.slice(0, n);
        if (n < s.length) requestAnimationFrame(step); else el.classList.remove('typing');
      })(t0);
    };
    const countTo = (el, n, ms) => {
      const t0 = performance.now();
      (function step(now) {
        const p = Math.min((now - t0) / ms, 1);
        el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3)));
        if (p < 1 && !finished) requestAnimationFrame(step);
      })(t0);
    };
    const frames = $('#in-frames');
    const dots = [...root.querySelectorAll('.in-dots i')];
    const showSet = (i) => {
      frames.classList.remove('on');
      at(520, () => {
        $('#in-cat').textContent = cats[i];
        frames.querySelectorAll('.in-f img').forEach((im, k) => { im.src = sets[i][k % sets[i].length]; });
        dots.forEach((d, k) => d.classList.toggle('on', k === i));
        frames.classList.add('on');
      });
    };
    requestAnimationFrame(() => root.classList.add('play'));
    // 1 — title + portrait
    at(1500, () => stage.classList.add('photo'));
    at(2300, () => stage.classList.add('meta'));
    // 2 — introduction (columns beside the portrait; stacked on mobile)
    at(4200, () => { stage.classList.add('info'); $('.in-hi').classList.add('on'); });
    at(4900, () => { $('#in-bio').classList.add('on'); typeText($('#in-bio'), bio, 3400); });
    at(6000, () => { $('.in-stat').classList.add('on'); countTo($('#in-count'), videos.length, 1200); });
    at(6900, () => $('#in-list').querySelectorAll('li').forEach((li, k) => at(k * 450, () => li.classList.add('on'))));
    // 3 — showcase
    at(10200, () => stage.classList.add('out'));
    at(10400, () => root.classList.add('waves', 'scene3'));
    at(10900, () => showSet(0));
    if (cats[1]) at(13300, () => showSet(1));
    if (cats[2]) at(15700, () => showSet(2));
    // 4 — close
    at(18000, () => { frames.classList.remove('on'); root.classList.remove('scene3'); });
    at(18400, () => $('#in-end').classList.add('on'));
    at(total, finish);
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
