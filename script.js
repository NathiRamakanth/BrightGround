(function () {
  'use strict';

  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const sidebar = document.getElementById('sidebar');
  if (navToggle && sidebar) {
    navToggle.addEventListener('click', function () {
      const isOpen = sidebar.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.textContent = isOpen ? 'Close' : 'Index';
    });

    sidebar.querySelectorAll('.toc a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 960) {
          sidebar.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.textContent = 'Index';
        }
      });
    });
  }

  // Active TOC section indicator
  const tocLinks = Array.from(document.querySelectorAll('.toc a'));
  const sections = tocLinks
    .map(function (link) {
      const id = link.getAttribute('href').slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            tocLinks.forEach(function (link) {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  // Criteria / Constraints tab switcher
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.tab-panel').forEach(function (panel) {
        panel.classList.toggle('active', panel.id === 'panel-' + target);
      });
    });
  });

  // Minimal HD Photo Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.photo-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const img = btn.querySelector('img');
      const src = img ? img.currentSrc || img.src : btn.getAttribute('data-src');
      const caption = btn.getAttribute('data-caption') || '';
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      lightboxCaption.textContent = caption;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
  });

  // Video player fallback & speaker chapter navigation
  const video = document.getElementById('projectVideo');
  const videoEmbed = document.getElementById('videoEmbed');
  const videoFallback = document.getElementById('videoFallback');
  const localVideoInput = document.getElementById('localVideoInput');
  const embedForm = document.getElementById('embedForm');
  const embedUrlInput = document.getElementById('embedUrlInput');
  const chapterBtns = Array.from(document.querySelectorAll('.chapter-btn'));

  if (video && videoFallback) {
    const source = video.querySelector('source');
    if (source) {
      source.addEventListener('error', function () {
        videoFallback.hidden = false;
      });
    }
    video.addEventListener('error', function () {
      videoFallback.hidden = false;
    });
    video.addEventListener('loadedmetadata', function () {
      videoFallback.hidden = true;
    });

    video.addEventListener('timeupdate', function () {
      const t = video.currentTime;
      let activeIdx = 0;
      chapterBtns.forEach(function (btn, idx) {
        if (t >= Number(btn.getAttribute('data-time'))) activeIdx = idx;
      });
      chapterBtns.forEach(function (btn, idx) {
        btn.classList.toggle('active', idx === activeIdx);
      });
    });
  }

  chapterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const sec = Number(btn.getAttribute('data-time')) || 0;
      chapterBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      if (video && !video.hidden) {
        video.currentTime = sec;
        video.play().catch(function () {});
      }
    });
  });

  if (localVideoInput && video) {
    localVideoInput.addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      if (videoEmbed) {
        videoEmbed.hidden = true;
        videoEmbed.innerHTML = '';
      }
      video.hidden = false;
      video.src = url;
      video.load();
      video.play().catch(function () {});
      if (videoFallback) videoFallback.hidden = true;
    });
  }

  function toEmbedUrl(raw) {
    const url = raw.trim();
    const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
    if (ytMatch) return 'https://www.youtube.com/embed/' + ytMatch[1];
    const gdMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (gdMatch) return 'https://drive.google.com/file/d/' + gdMatch[1] + '/preview';
    return null;
  }

  if (embedForm && embedUrlInput && videoEmbed && video) {
    embedForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const embedSrc = toEmbedUrl(embedUrlInput.value);
      if (!embedSrc) {
        embedUrlInput.setCustomValidity('Enter a valid YouTube or Google Drive video URL.');
        embedUrlInput.reportValidity();
        return;
      }
      embedUrlInput.setCustomValidity('');
      video.pause();
      video.hidden = true;
      videoEmbed.hidden = false;
      videoEmbed.innerHTML = '<iframe src="' + embedSrc + '" allow="autoplay; fullscreen" allowfullscreen title="Team 12 Project Video"></iframe>';
    });
    embedUrlInput.addEventListener('input', function () {
      embedUrlInput.setCustomValidity('');
    });
  }
})();
