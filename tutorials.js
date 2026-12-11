/* ============================================================
   tutorials.js  —  Tutorial video player & playlist
   ============================================================

   HOW TO UPDATE VIDEOS
   ─────────────────────
   Each object in the VIDEOS array represents one lesson.

   Fields:
     id       – YouTube video ID (the part after ?v= in the URL)
                e.g. for https://www.youtube.com/watch?v=dQw4w9WgXcQ
                the id is  "dQw4w9WgXcQ"
                Set to "" (empty string) if the video isn't ready yet.

     title    – Lesson title shown in the playlist and below the player.
     desc     – Short description shown below the player.
     duration – Approximate run time shown in the playlist (e.g. "12 min").
                Set to "" if unknown yet.

   To add a new lesson  → push a new object to the array.
   To publish a video   → fill in its `id` field.
   To reorder lessons   → move objects within the array;
                          lesson numbers update automatically.
   ============================================================ */

const VIDEOS = [
  {
    id: '',           // ← paste YouTube ID here when ready
    title: 'Introduction to HTML',
    desc:  'An overview of what HTML is, how browsers read it, and the basic structure every page needs.',
    duration: '',
  },
  {
    id: '',
    title: 'Working with Tags & Elements',
    desc:  'Headings, paragraphs, lists, links and images — the everyday building blocks of a webpage.',
    duration: '',
  },
  {
    id: '',
    title: 'Introduction to CSS',
    desc:  'How to connect a stylesheet, the cascade, specificity, and your first visual styling rules.',
    duration: '',
  },
  {
    id: '',
    title: 'The Box Model',
    desc:  'Understanding margin, border, padding and content — and why it matters for every layout you build.',
    duration: '',
  },
  {
    id: '',
    title: 'CSS Flexbox',
    desc:  'Building one-dimensional layouts with Flexbox: alignment, direction, wrapping and gap.',
    duration: '',
  },
  {
    id: '',
    title: 'CSS Grid',
    desc:  'Creating two-dimensional page layouts with Grid: rows, columns, areas and responsive templates.',
    duration: '',
  },
  {
    id: '',
    title: 'Responsive Design & Media Queries',
    desc:  'Making your site look great on every screen size using breakpoints and fluid techniques.',
    duration: '',
  },
  {
    id: '',
    title: 'Introduction to JavaScript',
    desc:  'Variables, data types, functions and how JavaScript connects to your HTML through the DOM.',
    duration: '',
  },
  {
    id: '',
    title: 'DOM Manipulation',
    desc:  'Selecting elements, changing content and styles, and responding to user events.',
    duration: '',
  },
  {
    id: '',
    title: 'Form Validation with JavaScript',
    desc:  'Client-side validation techniques: checking input, showing errors, and improving UX.',
    duration: '',
  },
];


/* ============================================================
   Player logic — no changes needed below when adding videos
   ============================================================ */

(function () {
  'use strict';

  /* ── Element references ───────────────────────────────────── */
  const layout       = document.getElementById('tutLayout');
  const iframe       = document.getElementById('tutIframe');
  const comingSoon   = document.getElementById('tutComingSoon');
  const videoNumber  = document.getElementById('tutVideoNumber');
  const videoTitle   = document.getElementById('tutVideoTitle');
  const videoDesc    = document.getElementById('tutVideoDesc');
  const playlistList = document.getElementById('tutPlaylistList');
  const countEl      = document.getElementById('tutCount');

  /* ── State ────────────────────────────────────────────────── */
  let currentIndex = 0;

  /* ── YouTube URL builder ──────────────────────────────────── */
  function buildSrc(videoId) {
    /* enablejsapi=1 lets us listen for the ended event via postMessage */
    return `https://www.youtube-nocookie.com/embed/${videoId}?enablejsapi=1&rel=0&modestbranding=1`;
  }

  /* ── Load a lesson into the player ───────────────────────── */
  function loadVideo(index) {
    currentIndex = index;
    const video = VIDEOS[index];

    /* Update meta text */
    videoNumber.textContent = `Lesson ${index + 1}`;
    videoTitle.textContent  = video.title;
    videoDesc.textContent   = video.desc;

    /* Show iframe or coming-soon overlay */
    if (video.id) {
      iframe.src = buildSrc(video.id);
      iframe.removeAttribute('aria-hidden');
      comingSoon.setAttribute('aria-hidden', 'true');
      comingSoon.classList.remove('is-visible');
    } else {
      iframe.src = '';
      iframe.setAttribute('aria-hidden', 'true');
      comingSoon.removeAttribute('aria-hidden');
      comingSoon.classList.add('is-visible');
    }

    /* Shrink layout back to normal (in case fullscreen ended) */
    exitExpanded();

    /* Update active state in playlist */
    playlistList.querySelectorAll('.tut-playlist__item').forEach((item, i) => {
      item.classList.toggle('tut-playlist__item--active', i === index);
      item.setAttribute('aria-current', i === index ? 'true' : 'false');
    });

    /* Scroll active item into view inside the playlist panel */
    const activeItem = playlistList.querySelector('.tut-playlist__item--active');
    if (activeItem) {
      activeItem.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  /* ── Build playlist DOM ───────────────────────────────────── */
  function buildPlaylist() {
    const available = VIDEOS.filter((v) => v.id).length;
    countEl.textContent =
      available === VIDEOS.length
        ? `${VIDEOS.length} lessons`
        : `${available} of ${VIDEOS.length} lessons available`;

    VIDEOS.forEach((video, index) => {
      const li = document.createElement('li');
      li.className = 'tut-playlist__item';
      li.setAttribute('role', 'button');
      li.setAttribute('tabindex', '0');
      li.setAttribute('aria-current', 'false');

      const hasVideo = Boolean(video.id);

      li.innerHTML = `
        <span class="tut-playlist__item-number">${index + 1}</span>
        <span class="tut-playlist__item-body">
          <span class="tut-playlist__item-title">${video.title}</span>
          ${video.duration
            ? `<span class="tut-playlist__item-duration">${video.duration}</span>`
            : !hasVideo
            ? `<span class="tut-playlist__item-soon">Coming soon</span>`
            : ''}
        </span>
        <span class="tut-playlist__item-icon" aria-hidden="true">
          ${hasVideo
            ? `<svg viewBox="0 0 24 24" fill="none" width="20" height="20"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5"/><polygon points="10,8 17,12 10,16" fill="currentColor"/></svg>`
            : `<svg viewBox="0 0 24 24" fill="none" width="20" height="20"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/></svg>`}
        </span>`;

      /* Click or Enter/Space to load */
      li.addEventListener('click', () => loadVideo(index));
      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          loadVideo(index);
        }
      });

      playlistList.appendChild(li);
    });
  }

  /* ── Expanded (full-width) player state ───────────────────── */
  function enterExpanded() {
    layout.classList.add('tut-layout--expanded');
  }

  function exitExpanded() {
    layout.classList.remove('tut-layout--expanded');
  }

  /* ── Listen for YouTube player events via postMessage ─────── */
  window.addEventListener('message', (event) => {
    /* YouTube sends JSON strings; ignore anything else */
    if (!event.origin.includes('youtube')) return;

    let data;
    try {
      data = JSON.parse(event.data);
    } catch {
      return;
    }

    /* PlayerState: -1=unstarted, 0=ended, 1=playing, 2=paused, 3=buffering, 5=cued */
    if (data.event === 'infoDelivery' && data.info) {
      if (data.info.playerState === 1) {
        /* Video is playing — expand layout to give it more room */
        enterExpanded();
      }
      if (data.info.playerState === 0) {
        /* Video ended — shrink back so playlist is visible again */
        exitExpanded();

        /* Auto-advance to next available video */
        const next = VIDEOS.findIndex(
          (v, i) => i > currentIndex && v.id
        );
        if (next !== -1) {
          loadVideo(next);
        }
      }
    }
  });

  /* ── Initialise ───────────────────────────────────────────── */
  function init() {
    buildPlaylist();
    /* Load first available video, or first item if none ready */
    const firstAvailable = VIDEOS.findIndex((v) => v.id);
    loadVideo(firstAvailable !== -1 ? firstAvailable : 0);
  }

  init();
})();
