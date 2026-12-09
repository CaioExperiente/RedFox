(function () {
  'use strict';

  /* =========================================================================
   * CONFIGURAÇÃO RÁPIDA DO REDFOX (edite aqui ao publicar)
   * - whatsappNumber: DDI + DDD + número, somente dígitos (ex: "5575999999999")
   * - githubRepo: "usuario/repositorio" para buscar automaticamente o .exe
   *   na aba GitHub Releases (deixe vazio "" para usar o link local).
   * ========================================================================= */
  var REDFOX_CONFIG = {
    whatsappNumber: '5571999731500',
    githubRepo: 'CaioExperiente/RedFox'
  };

  var root = document.documentElement;

  /* ===== Theme Toggle ===== */
  var themeBtn = document.getElementById('theme-toggle');
  var sunIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  var moonIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function syncThemeBtn() {
    if (!themeBtn) return;
    var isLight = root.getAttribute('data-theme') === 'light';
    themeBtn.innerHTML = isLight ? moonIcon : sunIcon;
    themeBtn.setAttribute('aria-label', isLight ? 'Ativar tema escuro' : 'Ativar tema claro');
    themeBtn.setAttribute('title', isLight ? 'Ativar tema escuro' : 'Ativar tema claro');
  }

  if (themeBtn) {
    syncThemeBtn();
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('redfox-theme', next); } catch (e) {}
      syncThemeBtn();
    });
  }

  /* ===== Mobile Menu Drawer ===== */
  var menuBtn = document.getElementById('menu-toggle');
  var navMenu = document.getElementById('nav-menu');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', function () {
      var open = navMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ===== Scroll Progress Bar ===== */
  var progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    var updateProgress = function () {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ===== Hero Floating Sparks ===== */
  var sparksHost = document.getElementById('hero-sparks');
  if (sparksHost && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    for (var sp = 0; sp < 14; sp++) {
      var dot = document.createElement('span');
      dot.className = 'spark';
      dot.style.left = (6 + (sp * 7.1) % 88) + '%';
      dot.style.setProperty('--s', (3 + (sp % 3) * 1.5) + 'px');
      dot.style.setProperty('--d', (7 + (sp % 5) * 1.8) + 's');
      dot.style.setProperty('--delay', (-sp * 0.9) + 's');
      dot.style.setProperty('--dx', ((sp % 2 === 0 ? 1 : -1) * (14 + (sp % 4) * 10)) + 'px');
      sparksHost.appendChild(dot);
    }
  }

  /* ===== Scroll Reveal (with subtle stagger inside grids) ===== */
  var reveals = document.querySelectorAll('.reveal');
  document.querySelectorAll('.grid, .gallery, .platforms, .pricing-grid').forEach(function (container) {
    container.querySelectorAll('.reveal').forEach(function (child, idx) {
      child.style.transitionDelay = Math.min(idx * 65, 320) + 'ms';
    });
  });
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          setTimeout(function () { entry.target.style.transitionDelay = '0ms'; }, 600);
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ===== Native Dialog Lightbox ===== */
  var lb = document.getElementById('lightbox');
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot-btn'));
  if (lb && shots.length) {
    var lbImg = document.getElementById('lb-img');
    var lbTitle = document.getElementById('lb-title');
    var lbCaption = document.getElementById('lb-caption');
    var lbPrev = document.getElementById('lb-prev');
    var lbNext = document.getElementById('lb-next');
    var lbClose = document.getElementById('lb-close');
    var currentIdx = 0;
    var triggerEl = null;

    function showShot(idx) {
      currentIdx = (idx + shots.length) % shots.length;
      var btn = shots[currentIdx];
      var src = btn.getAttribute('data-full') || btn.querySelector('img').getAttribute('src');
      var title = btn.getAttribute('data-title') || '';
      var desc = btn.getAttribute('data-desc') || '';
      lbImg.src = src;
      lbImg.alt = title;
      lbTitle.textContent = title + ' (' + (currentIdx + 1) + ' de ' + shots.length + ')';
      lbCaption.textContent = desc;
    }

    shots.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        triggerEl = btn;
        showShot(i);
        if (typeof lb.showModal === 'function') lb.showModal();
        else lb.setAttribute('open', '');
      });
    });

    if (lbPrev) lbPrev.addEventListener('click', function () { showShot(currentIdx - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { showShot(currentIdx + 1); });
    if (lbClose) lbClose.addEventListener('click', function () { lb.close(); });

    lb.addEventListener('click', function (e) {
      if (e.target === lb) lb.close();
    });

    lb.addEventListener('close', function () {
      if (triggerEl) triggerEl.focus();
    });

    document.addEventListener('keydown', function (e) {
      if (!lb.open) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); showShot(currentIdx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showShot(currentIdx + 1); }
    });
  }

  /* ===== Copy buttons for code snippets ===== */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = btn.parentElement.querySelector('code');
      if (!code) return;
      var text = code.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          var prev = btn.textContent;
          btn.textContent = 'Copiado!';
          setTimeout(function () { btn.textContent = prev; }, 1600);
        });
      }
    });
  });

  /* ===== Planos + Contato WhatsApp com mensagem pré-preenchida ===== */
  var PLANOS = {
    mensal: {
      label: 'Plano Mensal (R$ 120/mês)',
      msg: 'Olá! Tenho interesse em adquirir a licença do RedFox no Plano Mensal (R$ 120/mês). Como faço para ativar?'
    },
    trimestral: {
      label: 'Plano Trimestral (R$ 320 a cada 3 meses)',
      msg: 'Olá! Tenho interesse em adquirir a licença do RedFox no Plano Trimestral (R$ 320 a cada 3 meses). Como faço para ativar?'
    },
    anual: {
      label: 'Plano Anual (R$ 1.150/ano)',
      msg: 'Olá! Tenho interesse em adquirir a licença do RedFox no Plano Anual (R$ 1.150/ano). Como faço para ativar?'
    },
    duvida: {
      label: 'Dúvida / Demonstração',
      msg: 'Olá! Gostaria de tirar uma dúvida sobre o disparador RedFox e conhecer melhor os planos.'
    }
  };

  var selectedPlan = 'trimestral';
  var planChips = document.querySelectorAll('.plan-chip');
  var nomeInput = document.getElementById('contato-nome');
  var empresaInput = document.getElementById('contato-empresa');
  var msgPreview = document.getElementById('contato-preview');
  var waBtn = document.getElementById('contato-wa-btn');

  function buildWhatsAppMessage() {
    var base = (PLANOS[selectedPlan] || PLANOS.mensal).msg;
    var nome = nomeInput ? nomeInput.value.trim() : '';
    var empresa = empresaInput ? empresaInput.value.trim() : '';
    var extras = [];
    if (nome) extras.push('Nome: ' + nome);
    if (empresa) extras.push('Empresa: ' + empresa);
    return extras.length ? base + '\n' + extras.join(' | ') : base;
  }

  function updateContactUI() {
    planChips.forEach(function (chip) {
      var active = chip.getAttribute('data-plan') === selectedPlan;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    var text = buildWhatsAppMessage();
    if (msgPreview) msgPreview.textContent = text;
    if (waBtn) {
      var num = String(REDFOX_CONFIG.whatsappNumber || '').replace(/\D/g, '');
      waBtn.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(text);
    }
  }

  planChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      selectedPlan = chip.getAttribute('data-plan') || 'mensal';
      updateContactUI();
    });
  });

  document.querySelectorAll('[data-select-plan]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectedPlan = btn.getAttribute('data-select-plan') || 'mensal';
      updateContactUI();
      var contato = document.getElementById('contato');
      if (contato) contato.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  if (nomeInput) nomeInput.addEventListener('input', updateContactUI);
  if (empresaInput) empresaInput.addEventListener('input', updateContactUI);
  if (msgPreview || waBtn) updateContactUI();

  /* ===== GitHub Releases API Loader (igual ao GameOrbit) ===== */
  function formatMB(bytes) {
    return (bytes / (1024 * 1024)).toFixed(1).replace('.', ',') + ' MB';
  }

  function applyReleaseData(rel) {
    if (!rel || !rel.assets) return;
    var exeAsset = rel.assets.find(function (a) { return /\.exe$/i.test(a.name); });
    var shaAsset = rel.assets.find(function (a) { return /sha256/i.test(a.name); });
    var dlExe = document.getElementById('dl-exe');
    var dlExeMeta = document.getElementById('dl-exe-meta');
    var relVersion = document.getElementById('release-version');
    var relDate = document.getElementById('release-date');
    var relStatus = document.getElementById('release-status');
    var relAll = document.getElementById('release-all-link');
    var shaLink = document.getElementById('release-sha-link');

    if (relVersion && rel.tag_name) relVersion.textContent = 'RedFox ' + rel.tag_name;
    if (relDate && rel.published_at) {
      var d = new Date(rel.published_at);
      relDate.textContent = 'Publicada em ' + d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    }
    if (exeAsset && dlExe) {
      dlExe.href = exeAsset.browser_download_url;
      dlExe.removeAttribute('download');
      if (dlExeMeta) dlExeMeta.textContent = exeAsset.name + ' · ' + formatMB(exeAsset.size);
    }
    if (shaAsset && shaLink) shaLink.href = shaAsset.browser_download_url;
    if (relAll && rel.html_url) {
      relAll.href = 'https://github.com/' + REDFOX_CONFIG.githubRepo + '/releases';
      relAll.style.display = '';
    }
    if (relStatus) {
      relStatus.textContent = 'Download direto via GitHub Releases (' + REDFOX_CONFIG.githubRepo + ').';
    }
  }

  if (REDFOX_CONFIG.githubRepo && REDFOX_CONFIG.githubRepo.indexOf('/') > 0) {
    var cacheKey = 'redfox-gh-release-' + REDFOX_CONFIG.githubRepo;
    try {
      var cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
      if (cached && (Date.now() - cached.ts) < 600000) {
        applyReleaseData(cached.data);
      } else {
        fetch('https://api.github.com/repos/' + REDFOX_CONFIG.githubRepo + '/releases/latest', {
          headers: { Accept: 'application/vnd.github+json' }
        })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (data) {
            if (!data) return;
            try { sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data: data })); } catch (e) {}
            applyReleaseData(data);
          })
          .catch(function () {});
      }
    } catch (e) {}
  }
})();
