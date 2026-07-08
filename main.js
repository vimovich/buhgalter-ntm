(function(){
  "use strict";

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector('.site-header');
  function onScroll(){
    if(!header) return;
    if(window.scrollY > 12){ header.classList.add('is-scrolled'); }
    else{ header.classList.remove('is-scrolled'); }

    var toTop = document.querySelector('.to-top');
    if(toTop){
      if(window.scrollY > 600){ toTop.classList.add('is-visible'); }
      else{ toTop.classList.remove('is-visible'); }
    }
  }
  document.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var burger = document.querySelector('.burger');
  var mobileNav = document.querySelector('.mobile-nav');
  if(burger && mobileNav){
    burger.addEventListener('click', function(){
      var open = mobileNav.classList.toggle('is-open');
      burger.classList.toggle('is-active', open);
      burger.setAttribute('aria-expanded', open ? 'true':'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        mobileNav.classList.remove('is-open');
        burger.classList.remove('is-active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Desktop dropdown (touch/click support) ---------- */
  document.querySelectorAll('.has-dropdown > .nav-link').forEach(function(link){
    link.addEventListener('click', function(e){
      if(window.matchMedia('(hover: none)').matches){
        e.preventDefault();
        link.parentElement.classList.toggle('is-open');
      }
    });
  });

  /* ---------- Back to top ---------- */
  var toTopBtn = document.querySelector('.to-top');
  if(toTopBtn){
    toTopBtn.addEventListener('click', function(){
      window.scrollTo({ top:0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduceMotion){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }

  /* ---------- Count-up numbers ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function animateCount(el){
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1400;
    var start = null;
    if(reduceMotion){ el.textContent = target + suffix; return; }
    function step(ts){
      if(!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if(progress < 1){ requestAnimationFrame(step); }
      else { el.textContent = target + suffix; }
    }
    requestAnimationFrame(step);
  }
  if('IntersectionObserver' in window && counters.length){
    var co = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          animateCount(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold:.4 });
    counters.forEach(function(el){ co.observe(el); });
  } else {
    counters.forEach(function(el){
      el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || '');
    });
  }

  /* ---------- Course filter tabs ---------- */
  var tabBtns = document.querySelectorAll('.tab-btn');
  var groups = document.querySelectorAll('[data-category]');
  if(tabBtns.length && groups.length){
    tabBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        tabBtns.forEach(function(b){ b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var filter = btn.getAttribute('data-filter');
        groups.forEach(function(g){
          if(filter === 'all' || g.getAttribute('data-category') === filter){
            g.style.display = '';
          } else {
            g.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------- Forms (static demo submit) ---------- */
  document.querySelectorAll('form[data-demo-form]').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var card = form.closest('.form-card') || form.parentElement;
      var success = card ? card.querySelector('.form-success') : null;
      if(card) card.classList.add('is-sent');
      if(success) success.classList.add('is-visible');
      form.reset();
    });
  });

  /* ---------- Floating contact widget ---------- */
  var fab = document.querySelector('.fab-contact');
  var fabToggle = document.querySelector('.fab-toggle');
  if(fab && fabToggle){
    fabToggle.addEventListener('click', function(e){
      e.stopPropagation();
      var open = fab.classList.toggle('is-open');
      fabToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function(e){
      if(fab.classList.contains('is-open') && !fab.contains(e.target)){
        fab.classList.remove('is-open');
        fabToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && fab.classList.contains('is-open')){
        fab.classList.remove('is-open');
        fabToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll('.js-year').forEach(function(el){
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Hero subtle parallax on pointer move ---------- */
  var heroVisual = document.querySelector('.hero-visual');
  if(heroVisual && !reduceMotion && window.matchMedia('(hover: hover)').matches){
    heroVisual.addEventListener('mousemove', function(e){
      var rect = heroVisual.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - .5;
      var y = (e.clientY - rect.top) / rect.height - .5;
      heroVisual.querySelectorAll('.float-stamp').forEach(function(el, i){
        var depth = (i + 1) * 6;
        el.style.transform = 'translate(' + (x * depth) + 'px,' + (y * depth) + 'px)';
      });
    });
    heroVisual.addEventListener('mouseleave', function(){
      heroVisual.querySelectorAll('.float-stamp').forEach(function(el){ el.style.transform = ''; });
    });
  }

})();
