/* ============================================================
   main.js — Portfolio Website JavaScript
   Vanilla ES6+ · No frameworks · No libraries
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ----------------------------------------------------------
     0. INITIALIZE BILINGUAL I18N & /english URL ROUTING
     ---------------------------------------------------------- */
  const i18n = window.PORTFOLIO_I18N;
  if (i18n && typeof i18n.initLanguageRouter === 'function') {
    i18n.initLanguageRouter();
  }

  function getActiveLang() {
    return i18n ? i18n.getLang() : (document.documentElement.lang === 'en' ? 'en' : 'id');
  }

  function getActiveUi() {
    return i18n ? i18n.getUi(getActiveLang()) : null;
  }

  /* ----------------------------------------------------------
     UTILITIES & SHARED STATE
     ---------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isTouchDevice = !window.matchMedia('(hover: hover)').matches || 'ontouchstart' in window;

  /* ----------------------------------------------------------
     1. TYPING ANIMATION (Terminal Style)
     ---------------------------------------------------------- */
  (() => {
    const roles = ['Machine Learning Engineer', 'UI/UX Designer', 'Web Developer'];
    const el = document.getElementById('typing-text');
    if (!el) return;

    // Reduced-motion: cycle static text every 3 s
    if (prefersReducedMotion.matches) {
      let idx = 0;
      el.textContent = roles[idx];
      setInterval(() => {
        idx = (idx + 1) % roles.length;
        el.textContent = roles[idx];
      }, 3000);
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const TYPE_SPEED = 80;
    const DELETE_SPEED = 40;
    const PAUSE_AFTER_TYPE = 2000;
    const PAUSE_AFTER_DELETE = 500;

    function tick() {
      const currentRole = roles[roleIndex];

      if (!isDeleting) {
        // Typing forward
        charIndex++;
        el.textContent = currentRole.substring(0, charIndex);

        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(tick, PAUSE_AFTER_TYPE);
          return;
        }
        setTimeout(tick, TYPE_SPEED);
      } else {
        // Deleting
        charIndex--;
        el.textContent = currentRole.substring(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, PAUSE_AFTER_DELETE);
          return;
        }
        setTimeout(tick, DELETE_SPEED);
      }
    }

    tick();
  })();

  /* ----------------------------------------------------------
     2. SPOTLIGHT HOVER EFFECT ON CARDS
     ---------------------------------------------------------- */
  (() => {
    if (isTouchDevice) return;

    const cards = document.querySelectorAll('.spotlight-card');
    if (!cards.length) return;

    cards.forEach((card) => {
      let rafId = null;

      card.addEventListener(
        'mousemove',
        (e) => {
          if (rafId) cancelAnimationFrame(rafId);

          rafId = requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            rafId = null;
          });
        },
        { passive: true }
      );

      card.addEventListener('mouseleave', () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        card.style.removeProperty('--mouse-x');
        card.style.removeProperty('--mouse-y');
      });
    });
  })();

  /* ----------------------------------------------------------
     3. SCROLL REVEAL (IntersectionObserver)
     ---------------------------------------------------------- */
  (() => {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    if (prefersReducedMotion.matches) {
      revealElements.forEach((el) => el.classList.add('active'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  })();

  /* ----------------------------------------------------------
     4. PROJECT FILTER & MODAL (ENHANCED)
     ---------------------------------------------------------- */

  // --- Project Detailed Data (loaded from i18n.js single source of truth) ---
  const projectsData = i18n ? i18n.getProjectsData('id') : {};

  // --- Filter ---
  (() => {
    const filterBtns = document.querySelectorAll('[data-filter]');
    const projectCards = document.querySelectorAll('[data-category]');
    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          const shouldShow = filter === 'all' || category === filter;

          if (shouldShow) {
            card.style.display = '';
            void card.offsetHeight;
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.96)';
            setTimeout(() => {
              if (card.style.opacity === '0') {
                card.style.display = 'none';
              }
            }, 300);
          }
        });
      });
    });
  })();

  // --- Modal Logic ---
  (() => {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalCategory = document.getElementById('modal-category');
    const modalPeriod = document.getElementById('modal-period');
    const modalTools = document.getElementById('modal-tools');
    const modalResults = document.getElementById('modal-results');
    const modalLink = document.getElementById('modal-link');
    const modalLinkText = document.getElementById('modal-link-text');

    const modalProblemSec = document.getElementById('modal-problem-sec');
    const modalProblem = document.getElementById('modal-problem');
    const modalSolutionSec = document.getElementById('modal-solution-sec');
    const modalSolution = document.getElementById('modal-solution');
    const modalProcessSec = document.getElementById('modal-process-sec');
    const modalProcess = document.getElementById('modal-process');

    // Gallery Elements
    const modalGalleryStage = document.getElementById('modal-gallery-stage');
    const modalGalleryPrev = document.getElementById('modal-gallery-prev');
    const modalGalleryNext = document.getElementById('modal-gallery-next');
    const modalGalleryBadge = document.getElementById('modal-gallery-badge');
    const modalGalleryCaption = document.getElementById('modal-gallery-caption');
    const modalGalleryThumbs = document.getElementById('modal-gallery-thumbs');

    let currentProjectId = null;
    let currentGallery = [];
    let currentGalleryIndex = 0;
    let previouslyFocusedElement = null;

    function getActiveProjectsData() {
      return i18n ? i18n.getProjectsData(getActiveLang()) : projectsData;
    }

    function renderGalleryImage(index, animate = false) {
      if (!currentGallery.length) return;
      currentGalleryIndex = (index + currentGallery.length) % currentGallery.length;
      const item = currentGallery[currentGalleryIndex];

      if (modalImage) {
        if (animate) {
          modalImage.style.opacity = '0.35';
          modalImage.style.transform = 'scale(0.985)';
          setTimeout(() => {
            modalImage.src = item.src;
            modalImage.alt = item.alt || '';
            modalImage.style.opacity = '1';
            modalImage.style.transform = 'scale(1)';
          }, 120);
        } else {
          modalImage.src = item.src;
          modalImage.alt = item.alt || '';
        }
      }

      if (modalGalleryBadge) {
        modalGalleryBadge.textContent = `${currentGalleryIndex + 1} / ${currentGallery.length}`;
      }

      if (modalGalleryCaption) {
        modalGalleryCaption.textContent = item.caption || '';
        modalGalleryCaption.style.display = item.caption ? '' : 'none';
      }

      if (modalGalleryThumbs) {
        const thumbs = modalGalleryThumbs.querySelectorAll('.modal__gallery-thumb');
        thumbs.forEach((th, i) => {
          const isActive = i === currentGalleryIndex;
          th.classList.toggle('active', isActive);
          th.setAttribute('aria-selected', isActive ? 'true' : 'false');
          if (isActive) {
            th.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }
        });
      }
    }

    function populateModal(projectId, galleryIndex = 0) {
      const dataMap = getActiveProjectsData();
      const data = dataMap[projectId];
      if (!data) return false;

      currentProjectId = projectId;
      const ui = getActiveUi();
      const thumbPrefix = ui ? ui.thumbAriaPrefix : 'Lihat gambar';

      // Populate Project Info
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalCategory) modalCategory.textContent = data.category;
      if (modalPeriod) modalPeriod.textContent = data.period;

      // Gallery setup
      currentGallery = (data.gallery && data.gallery.length)
        ? data.gallery
        : [{ src: data.image, alt: data.title, caption: '' }];
      currentGalleryIndex = Math.min(galleryIndex, currentGallery.length - 1);

      if (modalGalleryThumbs) {
        modalGalleryThumbs.innerHTML = '';
        if (currentGallery.length > 1) {
          currentGallery.forEach((item, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'modal__gallery-thumb' + (idx === currentGalleryIndex ? ' active' : '');
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', idx === currentGalleryIndex ? 'true' : 'false');
            btn.setAttribute('aria-label', `${thumbPrefix} ${idx + 1}: ${item.alt || item.caption || ''}`);
            btn.innerHTML = `<img src="${item.webp || item.src}" alt="${item.alt || ''}" width="68" height="44" loading="lazy">`;
            btn.addEventListener('click', (e) => {
              e.stopPropagation();
              renderGalleryImage(idx, true);
            });
            modalGalleryThumbs.appendChild(btn);
          });
          modalGalleryThumbs.style.display = 'flex';
          if (modalGalleryPrev) modalGalleryPrev.hidden = false;
          if (modalGalleryNext) modalGalleryNext.hidden = false;
          if (modalGalleryBadge) modalGalleryBadge.style.display = '';
        } else {
          modalGalleryThumbs.style.display = 'none';
          if (modalGalleryPrev) modalGalleryPrev.hidden = true;
          if (modalGalleryNext) modalGalleryNext.hidden = true;
          if (modalGalleryBadge) modalGalleryBadge.style.display = 'none';
        }
      }

      renderGalleryImage(currentGalleryIndex, false);

      // Problem Section
      if (modalProblemSec && modalProblem) {
        if (data.problem && data.problem.length) {
          modalProblemSec.style.display = '';
          modalProblem.innerHTML = Array.isArray(data.problem)
            ? '<ul class="modal__list">' + data.problem.map((item) => `<li>${item}</li>`).join('') + '</ul>'
            : `<p>${data.problem}</p>`;
        } else {
          modalProblemSec.style.display = 'none';
        }
      }

      // Solution Section
      if (modalSolutionSec && modalSolution) {
        if (data.solution && data.solution.length) {
          modalSolutionSec.style.display = '';
          modalSolution.innerHTML = Array.isArray(data.solution)
            ? '<ul class="modal__list">' + data.solution.map((item) => `<li>${item}</li>`).join('') + '</ul>'
            : `<p>${data.solution}</p>`;
        } else {
          modalSolutionSec.style.display = 'none';
        }
      }

      // Process Section
      if (modalProcessSec && modalProcess) {
        if (data.process && data.process.length) {
          modalProcessSec.style.display = '';
          modalProcess.innerHTML = Array.isArray(data.process)
            ? '<ol class="modal__step-list">' +
            data.process.map((step) => `<li><strong>${step.title}:</strong> ${step.desc}</li>`).join('') +
            '</ol>'
            : `<p>${data.process}</p>`;
        } else {
          modalProcessSec.style.display = 'none';
        }
      }

      // Tools badges
      if (modalTools) {
        modalTools.innerHTML = '';
        if (data.tools && data.tools.length) {
          data.tools.forEach((tool) => {
            const badge = document.createElement('span');
            badge.className = 'badge';
            badge.textContent = tool;
            modalTools.appendChild(badge);
          });
        }
      }

      // Results
      if (modalResults) {
        modalResults.innerHTML = data.results ? `<p>${data.results}</p>` : '';
      }

      // Link button
      const langDict = i18n ? i18n.translations[getActiveLang()] : null;
      if (modalLink) {
        if (data.link) {
          modalLink.href = data.link;
          modalLink.style.display = '';
          if (modalLinkText) {
            modalLinkText.textContent = data.linkLabel || (langDict && langDict['modal.defaultLink']) || 'Buka Tautan';
          }
        } else {
          modalLink.href = '#';
          modalLink.style.display = 'none';
        }
      }

      return true;
    }

    function openModal(projectId) {
      previouslyFocusedElement = document.activeElement;
      if (!populateModal(projectId, 0)) return;

      modal.classList.add('active');
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      modal.setAttribute('tabindex', '-1');
      modal.focus();
    }

    function closeModal() {
      currentProjectId = null;
      modal.classList.remove('active');
      document.body.classList.remove('modal-open');
      document.body.style.overflow = '';
      if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
        previouslyFocusedElement = null;
      }
    }

    window.addEventListener('portfolio:langchange', () => {
      if (modal.classList.contains('active') && currentProjectId) {
        populateModal(currentProjectId, currentGalleryIndex);
      }
    });

    // Prev / Next button listeners
    if (modalGalleryPrev) {
      modalGalleryPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        renderGalleryImage(currentGalleryIndex - 1, true);
      });
    }

    if (modalGalleryNext) {
      modalGalleryNext.addEventListener('click', (e) => {
        e.stopPropagation();
        renderGalleryImage(currentGalleryIndex + 1, true);
      });
    }

    // Click stage to zoom in Lightbox
    if (modalGalleryStage) {
      modalGalleryStage.addEventListener('click', (e) => {
        if (e.target.closest('.modal__gallery-btn')) return;
        if (!currentGallery.length) return;
        const currentItem = currentGallery[currentGalleryIndex];
        if (window.openPortfolioLightbox) {
          window.openPortfolioLightbox(currentItem.src, currentItem.caption || currentItem.alt);
        }
      });

      modalGalleryStage.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('.modal__gallery-btn')) return;
          e.preventDefault();
          const currentItem = currentGallery[currentGalleryIndex];
          if (window.openPortfolioLightbox) {
            window.openPortfolioLightbox(currentItem.src, currentItem.caption || currentItem.alt);
          }
        }
      });

      // Touch swipe gestures
      let touchStartX = 0;
      let touchStartY = 0;
      modalGalleryStage.addEventListener('touchstart', (e) => {
        if (e.changedTouches && e.changedTouches.length) {
          touchStartX = e.changedTouches[0].screenX;
          touchStartY = e.changedTouches[0].screenY;
        }
      }, { passive: true });

      modalGalleryStage.addEventListener('touchend', (e) => {
        if (e.changedTouches && e.changedTouches.length) {
          const touchEndX = e.changedTouches[0].screenX;
          const touchEndY = e.changedTouches[0].screenY;
          const diffX = touchEndX - touchStartX;
          const diffY = touchEndY - touchStartY;
          if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
            if (diffX < 0) {
              renderGalleryImage(currentGalleryIndex + 1, true);
            } else {
              renderGalleryImage(currentGalleryIndex - 1, true);
            }
          }
        }
      }, { passive: true });
    }

    // Open modal on project card click (unless clicking link/button)
    document.querySelectorAll('[data-project]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a') || e.target.closest('button')) return;
        openModal(card.getAttribute('data-project'));
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('a') || e.target.closest('button')) return;
          e.preventDefault();
          openModal(card.getAttribute('data-project'));
        }
      });
    });

    // Explicit detail buttons inside cards
    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const projectId = btn.getAttribute('data-open-modal');
        if (projectId) openModal(projectId);
      });
    });

    // Close modal on backdrop click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    // Close button
    const closeBtn = modal.querySelector('.modal-close, [data-modal-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    // Escape and Arrow keys
    document.addEventListener('keydown', (e) => {
      const lightbox = document.getElementById('lightbox');
      const isLightboxActive = lightbox && lightbox.classList.contains('active');

      if (e.key === 'Escape' && modal.classList.contains('active') && !isLightboxActive) {
        closeModal();
      }

      if (modal.classList.contains('active') && !isLightboxActive && currentGallery.length > 1) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          renderGalleryImage(currentGalleryIndex - 1, true);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          renderGalleryImage(currentGalleryIndex + 1, true);
        }
      }
    });

    // Focus trapping
    modal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      if (!modal.classList.contains('active')) return;

      const focusable = modal.querySelectorAll(
        'a[href], button:not([hidden]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first || document.activeElement === modal) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  })();

  /* ----------------------------------------------------------
     5. CERTIFICATE LIGHTBOX
     ---------------------------------------------------------- */
  (() => {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    if (!lightbox) return;

    function openLightbox(imgSrc, caption) {
      if (lightboxImg) lightboxImg.src = imgSrc;
      if (lightboxCaption) lightboxCaption.textContent = caption || '';
      lightbox.classList.add('active');
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      lightbox.setAttribute('tabindex', '-1');
      lightbox.focus();
    }

    // Expose for project gallery zoom
    window.openPortfolioLightbox = openLightbox;

    function closeLightbox() {
      lightbox.classList.remove('active');
      const projectModal = document.getElementById('project-modal');
      const isProjectModalActive = projectModal && projectModal.classList.contains('active');
      if (!isProjectModalActive) {
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
      }
      if (lightboxImg) lightboxImg.src = '';
    }

    // Open on cert card click (unless clicking credential button)
    document.querySelectorAll('.cert-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a') || e.target.closest('button')) return;
        const imgPath = card.getAttribute('data-img');
        const caption = card.getAttribute('data-caption') || '';
        if (imgPath) openLightbox(imgPath, caption);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('a') || e.target.closest('button')) return;
          e.preventDefault();
          const imgPath = card.getAttribute('data-img');
          const caption = card.getAttribute('data-caption') || '';
          if (imgPath) openLightbox(imgPath, caption);
        }
      });
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    const closeBtn = lightbox.querySelector('.lightbox-close, [data-lightbox-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  })();

  /* ----------------------------------------------------------
     6. PERMANENT DARK THEME
     ---------------------------------------------------------- */
  (() => {
    document.documentElement.classList.remove('light');
    document.documentElement.setAttribute('data-theme', 'dark');
    try {
      localStorage.removeItem('theme');
    } catch { }
  })();

  /* ----------------------------------------------------------
     7. COUNT-UP ANIMATION ON STATS (FIXED DECIMAL HANDLING)
     ---------------------------------------------------------- */
  (() => {
    const counters = document.querySelectorAll('.count-up');
    if (!counters.length) return;

    const DURATION = 2000;

    function getDecimals(el) {
      if (!el.hasAttribute('data-decimal')) return 0;
      const val = el.getAttribute('data-decimal');
      if (val === '' || val === 'true') return 2;
      const parsed = parseInt(val, 10);
      return isNaN(parsed) ? 2 : parsed;
    }

    function animateCount(el) {
      const target = parseFloat(el.getAttribute('data-target'));
      const decimals = getDecimals(el);
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const t = Math.min(elapsed / DURATION, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = eased * target;

        el.textContent = current.toFixed(decimals);

        if (t < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target.toFixed(decimals);
        }
      }

      requestAnimationFrame(update);
    }

    if (prefersReducedMotion.matches) {
      counters.forEach((el) => {
        const target = parseFloat(el.getAttribute('data-target'));
        const decimals = getDecimals(el);
        el.textContent = target.toFixed(decimals);
      });
      return;
    }

    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((el) => countObserver.observe(el));
  })();

  /* ----------------------------------------------------------
     8. NAVBAR FUNCTIONALITY
     ---------------------------------------------------------- */
  (() => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
          } else {
            navbar.classList.remove('scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  // --- Active section highlighting ---
  (() => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    if (!navLinks.length || !sections.length) return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { threshold: 0.3, rootMargin: '-70px 0px -40% 0px' }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  })();

  // --- Smooth scroll on nav link click ---
  (() => {
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || !href.startsWith('#')) return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  })();

  // --- Mobile menu drawer toggle ---
  (() => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navBackdrop = document.getElementById('nav-backdrop');
    if (!hamburger || !navMenu) return;

    function openMenu() {
      const langDict = i18n ? i18n.translations[getActiveLang()] : null;
      hamburger.classList.add('active');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.setAttribute('aria-label', (langDict && langDict['nav.hamburgerCloseAria']) || 'Tutup menu navigasi');
      navMenu.classList.add('active');
      if (navBackdrop) navBackdrop.classList.add('active');
      document.body.classList.add('menu-open');
    }

    function closeMenu() {
      const langDict = i18n ? i18n.translations[getActiveLang()] : null;
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', (langDict && langDict['nav.hamburgerOpenAria']) || 'Buka menu navigasi');
      navMenu.classList.remove('active');
      if (navBackdrop) navBackdrop.classList.remove('active');
      document.body.classList.remove('menu-open');
    }

    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.contains('active');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', closeMenu);
    }

    navMenu.querySelectorAll('.nav-link, .btn--mobile-cv, [data-lang-btn]').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMenu();
      }
    });

    document.addEventListener('click', (e) => {
      if (
        navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        closeMenu();
      }
    });
  })();

  /* ----------------------------------------------------------
     9. SCROLL PROGRESS BAR
     ---------------------------------------------------------- */
  (() => {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;

    let ticking = false;

    function updateProgress() {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const maxScroll = scrollHeight - clientHeight;

      const percentage = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
      progressBar.style.width = `${percentage}%`;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            updateProgress();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    updateProgress();
  })();

  /* ----------------------------------------------------------
     10. COMMAND PALETTE (CTRL/CMD+K)
     ---------------------------------------------------------- */
  (() => {
    const palette = document.getElementById('cmd-palette');
    const input = document.getElementById('cmd-input');
    const list = document.getElementById('cmd-list');
    const backdrop = document.getElementById('cmd-backdrop');
    const closeBtn = document.getElementById('cmd-close');
    const searchBtn = document.getElementById('search-btn');

    if (!palette || !input || !list) return;

    let selectedIndex = 0;
    let filteredItems = [];

    function getSearchableItems() {
      const ui = getActiveUi();
      const defs = ui && ui.searchableItems ? ui.searchableItems : [];
      return defs.map((item) => ({
        title: item.title,
        sub: item.sub,
        category: item.category,
        action: () => {
          if (item.type === 'modal') {
            openProjectModal(item.target);
          } else if (item.type === 'download') {
            downloadCV();
          } else if (item.type === 'lang') {
            closePalette();
            if (i18n) i18n.setLanguage(item.target, { updateUrl: true, historyMode: 'push' });
          } else {
            scrollToSection(item.target);
          }
        }
      }));
    }

    function scrollToSection(selector) {
      const el = document.querySelector(selector);
      if (el) {
        closePalette();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }

    function openProjectModal(id) {
      closePalette();
      const modalTrigger = document.querySelector(`[data-open-modal="${id}"]`) || document.querySelector(`[data-project="${id}"]`);
      if (modalTrigger) {
        modalTrigger.click();
      } else {
        scrollToSection('#projects');
      }
    }

    function downloadCV() {
      closePalette();
      const cvLink = document.querySelector('.navbar__cv-btn') || document.querySelector('.btn--mobile-cv');
      if (cvLink) {
        cvLink.click();
      } else {
        const langDict = i18n ? i18n.translations[getActiveLang()] : null;
        const cvHref = (langDict && langDict['nav.cvHref']) || 'assets/cv/CV_Muhammad_Ahsanur_Rafi.pdf';
        window.open(cvHref, '_blank');
      }
    }

    function openPalette() {
      palette.style.display = 'flex';
      void palette.offsetWidth; // trigger layout
      palette.classList.add('active');
      document.body.classList.add('modal-open');
      input.value = '';
      filterItems('');
      setTimeout(() => input.focus(), 60);
    }

    function closePalette() {
      palette.classList.remove('active');
      document.body.classList.remove('modal-open');
      setTimeout(() => {
        if (!palette.classList.contains('active')) {
          palette.style.display = 'none';
        }
      }, 260);
    }

    function renderList() {
      list.innerHTML = '';
      if (filteredItems.length === 0) {
        const ui = getActiveUi();
        const empty = document.createElement('div');
        empty.className = 'cmd-palette__empty';
        empty.textContent = (ui && ui.cmdEmpty) || 'Tidak ada hasil untuk pencarian tersebut.';
        list.appendChild(empty);
        return;
      }

      filteredItems.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = `cmd-palette__item ${index === selectedIndex ? 'selected' : ''}`;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', index === selectedIndex ? 'true' : 'false');

        li.innerHTML = `
          <div class="cmd-palette__item-main">
            <span class="cmd-palette__item-icon">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>
            <div>
              <span class="cmd-palette__item-title">${escapeHTML(item.title)}</span>
              <span class="cmd-palette__item-sub">${escapeHTML(item.sub)}</span>
            </div>
          </div>
          <span class="cmd-palette__item-badge">${escapeHTML(item.category)}</span>
        `;

        li.addEventListener('click', () => {
          item.action();
        });

        li.addEventListener('mouseenter', () => {
          selectedIndex = index;
          updateSelection();
        });

        list.appendChild(li);
      });

      ensureSelectedVisible();
    }

    function escapeHTML(str) {
      return str.replace(/[&<>'"]/g, (tag) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag));
    }

    function updateSelection() {
      const items = list.querySelectorAll('.cmd-palette__item');
      items.forEach((el, idx) => {
        el.classList.toggle('selected', idx === selectedIndex);
        el.setAttribute('aria-selected', idx === selectedIndex ? 'true' : 'false');
      });
      ensureSelectedVisible();
    }

    function ensureSelectedVisible() {
      const selected = list.children[selectedIndex];
      if (selected && typeof selected.scrollIntoView === 'function') {
        selected.scrollIntoView({ block: 'nearest' });
      }
    }

    function filterItems(query) {
      const q = query.toLowerCase().trim();
      const items = getSearchableItems();
      if (!q) {
        filteredItems = items;
      } else {
        filteredItems = items.filter((item) =>
          item.title.toLowerCase().includes(q) ||
          item.sub.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      selectedIndex = 0;
      renderList();
    }

    window.addEventListener('portfolio:langchange', () => {
      if (palette.classList.contains('active')) {
        filterItems(input.value);
      }
    });

    input.addEventListener('input', (e) => {
      filterItems(e.target.value);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filteredItems.length > 0) {
          selectedIndex = (selectedIndex + 1) % filteredItems.length;
          updateSelection();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filteredItems.length > 0) {
          selectedIndex = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
          updateSelection();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      }
    });

    // Global Shortcut: Ctrl+K or Cmd+K
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        if (palette.classList.contains('active')) {
          closePalette();
        } else {
          openPalette();
        }
      }
    });

    if (searchBtn) {
      searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openPalette();
      });
    }

    if (backdrop) backdrop.addEventListener('click', closePalette);
    if (closeBtn) closeBtn.addEventListener('click', closePalette);
  })();
});
