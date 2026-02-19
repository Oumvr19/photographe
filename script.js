/* ============================================
   LÉA VOSS — Portfolio Photographe
   Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    // ---- Cursor ----
    if (!isTouch) {
        const cur = document.getElementById('cur');
        const ring = document.getElementById('cur-ring');
        let mx = 0, my = 0, rx = 0, ry = 0;

        document.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            cur.style.left = mx + 'px';
            cur.style.top = my + 'px';
        });

        (function loop() {
            rx += (mx - rx) * 0.1;
            ry += (my - ry) * 0.1;
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
            requestAnimationFrame(loop);
        })();

        document.querySelectorAll('a, button, .bento-item, .filter, .svc-card, input, textarea, select').forEach(el => {
            el.addEventListener('mouseenter', () => { cur.classList.add('hover'); ring.classList.add('hover'); });
            el.addEventListener('mouseleave', () => { cur.classList.remove('hover'); ring.classList.remove('hover'); });
        });

        document.addEventListener('mouseleave', () => { ring.classList.add('hide'); cur.style.opacity = '0'; });
        document.addEventListener('mouseenter', () => { ring.classList.remove('hide'); cur.style.opacity = '1'; });
    }


    // ---- Hero Animations ----
    const heroTag = document.getElementById('hero-tag');
    const heroLines = document.querySelectorAll('.hero-line-inner');
    const heroBottom = document.querySelector('.hero-bottom');
    const heroScroll = document.getElementById('hero-scroll');
    const heroYear = document.querySelector('.hero-year');

    setTimeout(() => heroTag && heroTag.classList.add('on'), 300);

    heroLines.forEach((line, i) => {
        setTimeout(() => line.classList.add('on'), 600 + i * 200);
    });

    setTimeout(() => heroBottom && heroBottom.classList.add('on'), 1300);
    setTimeout(() => heroScroll && heroScroll.classList.add('on'), 2000);
    setTimeout(() => heroYear && heroYear.classList.add('on'), 2000);


    // ---- Hero Parallax ----
    if (!isTouch) {
        const heroImg = document.getElementById('hero-img');
        let parallaxActive = true;

        document.addEventListener('mousemove', e => {
            if (!parallaxActive) return;
            const x = (e.clientX / window.innerWidth - 0.5) * 12;
            const y = (e.clientY / window.innerHeight - 0.5) * 8;
            heroImg.style.transform = `scale(1.06) translate(${x}px, ${y}px)`;
        });

        window.addEventListener('scroll', () => {
            parallaxActive = window.scrollY < window.innerHeight;
        }, { passive: true });
    }


    // ---- Nav ----
    const nav = document.getElementById('nav');

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        nav.classList.toggle('show', y > 60);
        nav.classList.toggle('scrolled', y > 160);
    }, { passive: true });


    // ---- Mobile Menu ----
    const burger = document.getElementById('burger');
    const mob = document.getElementById('mob-menu');

    burger.addEventListener('click', () => {
        burger.classList.toggle('on');
        mob.classList.toggle('on');
        document.body.style.overflow = mob.classList.contains('on') ? 'hidden' : '';
    });

    mob.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            burger.classList.remove('on');
            mob.classList.remove('on');
            document.body.style.overflow = '';
        });
    });


    // ---- Scroll Reveal ----
    const reveals = document.querySelectorAll('.reveal');
    const revealObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('on');
                revealObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    reveals.forEach(el => revealObs.observe(el));


    // ---- Gallery Filters ----
    const filters = document.querySelectorAll('.filter');
    const items = document.querySelectorAll('.bento-item');

    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const f = btn.dataset.filter;

            items.forEach((item, i) => {
                if (f === 'all' || item.dataset.cat === f) {
                    item.classList.remove('hide');
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(12px)';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 30 + i * 40);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.97)';
                    setTimeout(() => item.classList.add('hide'), 280);
                }
            });
        });
    });


    // ---- Lightbox ----
    const lb = document.getElementById('lb');
    const lbImg = document.getElementById('lb-img');
    const lbTitle = document.getElementById('lb-title');
    const lbDesc = document.getElementById('lb-desc');
    let lbIdx = 0, lbVisible = [];

    function getVisible() {
        return [...items].filter(i => !i.classList.contains('hide'));
    }

    function openLb(idx) {
        lbVisible = getVisible();
        lbIdx = idx;
        updateLb();
        lb.classList.add('on');
        document.body.style.overflow = 'hidden';
    }

    function closeLb() {
        lb.classList.remove('on');
        document.body.style.overflow = '';
    }

    function updateLb() {
        const item = lbVisible[lbIdx];
        const src = item.querySelector('img').src.replace(/w=\d+/, 'w=1200');
        lbImg.src = src;
        lbImg.alt = item.dataset.title;
        lbTitle.textContent = item.dataset.title;
        lbDesc.textContent = item.dataset.desc;
    }

    function nextLb() { lbIdx = (lbIdx + 1) % lbVisible.length; updateLb(); }
    function prevLb() { lbIdx = (lbIdx - 1 + lbVisible.length) % lbVisible.length; updateLb(); }

    items.forEach(item => {
        item.addEventListener('click', () => {
            openLb(getVisible().indexOf(item));
        });
    });

    document.getElementById('lb-close').addEventListener('click', closeLb);
    document.getElementById('lb-next').addEventListener('click', nextLb);
    document.getElementById('lb-prev').addEventListener('click', prevLb);

    document.addEventListener('keydown', e => {
        if (!lb.classList.contains('on')) return;
        if (e.key === 'Escape') closeLb();
        if (e.key === 'ArrowRight') nextLb();
        if (e.key === 'ArrowLeft') prevLb();
    });

    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });


    // ---- Contact Form ----
    const form = document.getElementById('contact-form');
    const formOk = document.getElementById('form-ok');

    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = document.getElementById('form-btn');
        btn.querySelector('span').textContent = 'Envoi...';
        btn.disabled = true;

        setTimeout(() => {
            form.reset();
            formOk.classList.add('show');
            btn.querySelector('span').textContent = 'Envoyer';
            btn.disabled = false;
            setTimeout(() => formOk.classList.remove('show'), 5000);
        }, 1400);
    });


    // ---- Smooth Scroll ----
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
            e.preventDefault();
            const t = document.querySelector(this.getAttribute('href'));
            if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });


    // ---- Lazy load blur-up ----
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        if (!img.complete) {
            img.style.filter = 'blur(6px)';
            img.style.transition = 'filter .5s ease';
            img.addEventListener('load', () => { img.style.filter = ''; });
        }
    });


    // ---- Subtle parallax on scroll ----
    if (!isTouch) {
        (function scrollFx() {
            const aboutImg = document.querySelector('.about-img img');
            if (aboutImg) {
                const r = document.querySelector('.about-img').getBoundingClientRect();
                if (r.top < window.innerHeight && r.bottom > 0) {
                    const p = (window.innerHeight - r.top) / (window.innerHeight + r.height);
                    aboutImg.style.transform = `translateY(${(p - 0.5) * 20}px) scale(1.01)`;
                }
            }
            requestAnimationFrame(scrollFx);
        })();
    }
});
