/* ===========================================================
   SZKLANA KUŹNIA — interactions
   =========================================================== */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = matchMedia('(hover: none), (pointer: coarse)').matches;
  const isLite = reduce || isTouch || innerWidth < 900;
  const debounce = (fn, ms = 160) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const rafThrottle = (fn) => { let id = 0; return (...a) => { if (id) return; id = requestAnimationFrame(() => { id = 0; fn(...a); }); }; };
  const lazySrc = (img, src) => {
    if (!img || !src || img.getAttribute('src')) return;
    img.src = src;
    img.removeAttribute('data-src');
  };

  /* ---------------- DATA ---------------- */
  // Portfolio: 24 hand-made glass works, sorted into categories.
  const portfolio = [
    { img: 'p1.jpg', title: 'Patera leśna', cat: 'patery', tag: 'Patera' },
    { img: 'p2.jpg', title: 'Misa bursztynowa', cat: 'naczynia', tag: 'Naczynie' },
    { img: 'p3.jpg', title: 'Patera unikat', cat: 'patery', tag: 'Patera' },
    { img: 'p4.jpg', title: 'Szklany listek', cat: 'dekoracje', tag: 'Dekoracja' },
    { img: 'p5.jpg', title: 'Patera złocista', cat: 'patery', tag: 'Patera' },
    { img: 'p6.jpg', title: 'Misa fakturowa', cat: 'naczynia', tag: 'Naczynie' },
    { img: 'p7.jpg', title: 'Szklany ptaszek', cat: 'dekoracje', tag: 'Dekoracja' },
    { img: 'p8.jpg', title: 'Talerzyk dekoracyjny', cat: 'dekoracje', tag: 'Dekoracja' },
    { img: 'p9.jpg', title: 'Misa dymna', cat: 'naczynia', tag: 'Naczynie' },
    { img: 'p10.jpg', title: 'Misa surowa', cat: 'naczynia', tag: 'Naczynie' },
    { img: 'p11.jpg', title: 'Patera mozaikowa', cat: 'patery', tag: 'Patera' },
    { img: 'p12.jpg', title: 'Szklany kwiat', cat: 'dekoracje', tag: 'Dekoracja' },
    { img: 'p13.jpg', title: 'Patera fala', cat: 'patery', tag: 'Patera' },
    { img: 'p14.jpg', title: 'Miseczka tęczowa', cat: 'naczynia', tag: 'Naczynie' },
    { img: 'p15.jpg', title: 'Łyżeczka szklana', cat: 'sztucce', tag: 'Sztućce' },
    { img: 'p16.jpg', title: 'Widelczyk szklany', cat: 'sztucce', tag: 'Sztućce' },
    { img: 'p17.jpg', title: 'Zestaw sztućców', cat: 'sztucce', tag: 'Sztućce' },
    { img: 'p18.jpg', title: 'Patera pastelowa', cat: 'patery', tag: 'Patera' },
    { img: 'p19.jpg', title: 'Misa głęboka', cat: 'naczynia', tag: 'Naczynie' },
    { img: 'p20.jpg', title: 'Dekor ścienny', cat: 'dekoracje', tag: 'Dekoracja' },
    { img: 'p21.jpg', title: 'Łyżki do deseru', cat: 'sztucce', tag: 'Sztućce' },
    { img: 'p22.jpg', title: 'Szklane sztućce', cat: 'sztucce', tag: 'Sztućce' },
    { img: 'p23.jpg', title: 'Patera wieczorna', cat: 'patery', tag: 'Patera' },
    { img: 'p24.jpg', title: 'Misa lustrzana', cat: 'naczynia', tag: 'Naczynie' },
    { img: 'p25.jpg', title: 'Patery fusingowe', cat: 'patery', tag: 'Patera' },
    { img: 'p26.jpg', title: 'Szklane tulipany', cat: 'dekoracje', tag: 'Dekoracja' },
    { img: 'p27.jpg', title: 'Szklana mozaika', cat: 'dekoracje', tag: 'Dekoracja' },
    { img: 'p28.jpg', title: 'Zielona rzeźba', cat: 'dekoracje', tag: 'Dekoracja' },
    { img: 'p29.jpg', title: 'Forma lodowa', cat: 'dekoracje', tag: 'Dekoracja' },
    { img: 'p30.jpg', title: 'Błękitna forma', cat: 'dekoracje', tag: 'Dekoracja' },
  ];

  const workshops = [
    { t: 'Wytop w piecu — fusing', price: 'od 95 zł', d: 'Tworzenie szklanych cudów wg indywidualnego projektu. Dziecko lub dorosły decyduje, co chce zrobić — wycinam elementy z szyby lub proponujemy ulubione motywy (koty, ptaszki). Maluje się elementy i wypala dzieło w piecu. Odbiór prac kolejnego dnia.', meta: ['od 4 lat', 'min. 4 osoby', '1,5 h', '95 zł/os.'] },
    { t: 'Zdobienie wypalonych elementów', price: 'od 75 zł', d: 'Tworzenie z wcześniej wypalonych elementów: zdobienie farbami i szkiełkami, klejenie szklanych części. Stworzone dzieła można zabrać od razu.', meta: ['od 4 lat', 'min. 6 osób', '~1 h', '75 zł/os.'] },
    { t: 'Szkło dla dorosłych i nastolatków', price: 'od 150 zł', d: 'Pełen proces: tworzenie szkła wraz z wycinaniem i zdobieniem — dla starszych uczestników. Bardziej zaawansowane projekty i większa swoboda twórcza.', meta: ['od 12 lat', '3–6 osób', '2,5 h', '150 zł'] },
    { t: 'Grawerowanie i zdobienie szkła', price: 'od 75 zł', d: 'Technika grawerowania na szkle połączona ze zdobieniem. Dla dzieci od 8 lat, nastolatków i dorosłych. Konieczna obecność osoby dorosłej przy udziale dzieci.', meta: ['od 8 lat', 'min. 4 osoby', '1–1,5 h', '75 zł'] },
    { t: 'Warsztaty wyjazdowe & grupowe', price: 'od 600 zł', d: 'Dojeżdżamy do szkół, przedszkoli i świetlic — cały rok, również zimą. Można zrealizować każdą wersję warsztatów. Warto zebrać kilka grup, wtedy koszty dojazdu rozkładają się na wszystkich.', meta: ['grupy', 'cały rok', 'dojazd', 'od 600 zł'] },
    { t: 'Monotypia i malarstwo', price: 'od 75 zł', d: 'Ulubiona technika prowadzącej — monotypia dla każdej grupy wiekowej bez ograniczeń. Także kursy kilkudniowe dla osób chcących zgłębić tajniki fusingu (podstawy — 3 dni).', meta: ['każdy wiek', 'min. 4 osoby', 'kursy', '75 zł/os.'] },
  ];

  const shop = [
    { img: 'patera-rozowa-1.jpg', title: 'Patera różowa', cat: 'Patera · unikat', price: '250,00 zł', swatch: 'Unikat' },
    { img: 'miseczki-2.jpg', title: 'Miseczki na lody', cat: 'Komplet · 2 szt.', price: '150,00 zł', swatch: 'Komplet' },
    { img: 'miseczki-4.jpg', title: 'Miseczki na lody', cat: 'Komplet · 2 szt.', price: '120,00 zł', swatch: 'Komplet' },
    { img: 'patera-unikat-1.jpg', title: 'Patera unikat', cat: 'Patera · ręcznie', price: '290,00 zł', swatch: 'Unikat' },
    { img: 'patera-2-1.jpg', title: 'Patera dekoracyjna', cat: 'Patera · fusing', price: '230,00 zł', swatch: 'Nowość' },
    { img: 'miseczki-3.jpg', title: 'Miseczki na lody', cat: 'Komplet · pastel', price: '140,00 zł', swatch: 'Komplet' },
  ];

  const IMG = 'assets/img/';

  const museum = ['m01', 'm02', 'm03', 'm04a', 'm04b', 'm05', 'm06', 'm07', 'm08', 'm09', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'm17', 'm18', 'm19', 'm20', 'm21', 'm22', 'm23', 'm24', 'm25', 'm26', 'm27', 'm28'];

  /* Portfolio is rendered by the orbit carousel module (see below). */

  /* ---------------- RENDER: workshops accordion ---------------- */
  const acc = $('#acc');
  if (acc) workshops.forEach((w, i) => {
    const item = document.createElement('div');
    item.className = 'acc-item' + (i === 0 ? ' open' : '');
    item.dataset.idx = i;
    item.innerHTML = `
      <button class="acc-head">
        <span class="acc-num">0${i + 1}</span>
        <span class="acc-title">${w.t}</span>
        <span class="acc-price">${w.price}</span>
        <span class="acc-toggle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg></span>
      </button>
      <div class="acc-body"><div class="acc-body-inner">
        <p>${w.d}</p>
        <div class="meta">${w.meta.map(m => `<span>${m}</span>`).join('')}</div>
        <button class="acc-reserve" type="button" data-cta="reserve" data-idx="${i}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 2v4M16 2v4M3 10h18M5 6h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><path d="m9 15 2 2 4-4"/></svg>
          Zarezerwuj miejsce
        </button>
      </div></div>`;
    acc.appendChild(item);
  });

  const accItems = $$('.acc-item');
  const workImgs = $$('#workMedia img');
  const setBody = (it) => {
    const body = $('.acc-body', it);
    body.style.maxHeight = it.classList.contains('open') ? body.scrollHeight + 'px' : '0px';
  };
  accItems.forEach((it) => {
    $('.acc-head', it).addEventListener('click', () => {
      const wasOpen = it.classList.contains('open');
      accItems.forEach((o) => { o.classList.remove('open'); setBody(o); });
      if (!wasOpen) { it.classList.add('open'); setBody(it); }
      const idx = +it.dataset.idx;
      workImgs.forEach((im) => im.classList.toggle('show', +im.dataset.idx === idx));
    });
    it.addEventListener('mouseenter', () => {
      const idx = +it.dataset.idx;
      workImgs.forEach((im) => im.classList.toggle('show', +im.dataset.idx === idx));
    });
  });
  requestAnimationFrame(() => accItems.forEach(setBody));
  window.addEventListener('resize', debounce(() => accItems.forEach(setBody)), { passive: true });

  /* ---------------- Shop coverflow carousel (lazy Swiper — skiper49 port) ---------------- */
  const shopSlides = $('#shopSlides');
  const shopDetail = $('#shopDetail');
  const shopStage = $('#shopStage');
  const ICON_CART = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 6h15l-1.5 9h-12L6 6ZM6 6 5 3H2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>';
  let shopCatEl, shopTitleEl, shopPriceEl, shopBuyBtn;
  let currentShopItem = null;

  const renderShopDetail = (s) => {
    if (!shopDetail || !s) return;
    currentShopItem = s;
    if (!shopCatEl) {
      shopDetail.innerHTML = `
        <div class="shop-cat"></div>
        <h3></h3>
        <div class="shop-detail-foot">
          <span class="shop-price"></span>
          <button class="shop-buy" type="button">${ICON_CART} Kup / zapytaj</button>
        </div>`;
      shopCatEl = $('.shop-cat', shopDetail);
      shopTitleEl = shopDetail.querySelector('h3');
      shopPriceEl = $('.shop-price', shopDetail);
      shopBuyBtn = $('.shop-buy', shopDetail);
      shopBuyBtn.addEventListener('click', () => {
        if (currentShopItem) openContactChoice('buy', currentShopItem);
      });
    }
    shopCatEl.textContent = s.cat;
    shopTitleEl.textContent = s.title;
    shopPriceEl.textContent = s.price;
    shopBuyBtn.setAttribute('aria-label', `Kup lub zapytaj o ${s.title}`);
  };

  let shopSwiper = null;
  const mountShopSwiper = () => {
    if (shopSwiper || !shopSlides || !window.Swiper) return shopSwiper;
    shop.forEach((s) => {
      const slide = document.createElement('div');
      slide.className = 'swiper-slide';
      slide.innerHTML = `
        <article class="shop-slide">
          <span class="shop-badge">${s.swatch}</span>
          <img src="${IMG}shop/${s.img}" alt="${s.title}" loading="lazy" decoding="async" draggable="false" />
        </article>`;
      shopSlides.appendChild(slide);
    });
    const coverflow = isLite
      ? { rotate: 0, stretch: 0, depth: 60, modifier: 1, slideShadows: false }
      : { rotate: 40, stretch: 0, depth: 100, modifier: 1, slideShadows: true };
    shopSwiper = new Swiper('#shopSwiper', {
      effect: 'coverflow',
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 'auto',
      loop: shop.length > 2,
      spaceBetween: 0,
      speed: isLite ? 0 : 650,
      watchSlidesProgress: false,
      coverflowEffect: coverflow,
      pagination: { el: '.shop-pagination', clickable: true },
      navigation: { nextEl: '#shopNext', prevEl: '#shopPrev' },
      keyboard: { enabled: true, onlyInViewport: true },
      on: {
        init(sw) { renderShopDetail(shop[sw.realIndex]); },
        slideChange(sw) { renderShopDetail(shop[sw.realIndex]); },
      },
    });
    return shopSwiper;
  };

  const loadSwiper = () => new Promise((resolve) => {
    if (window.Swiper) { resolve(mountShopSwiper()); return; }
    if (!document.querySelector('link[data-swiper]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = 'assets/vendor/swiper.min.css'; link.dataset.swiper = '';
      document.head.appendChild(link);
    }
    const s = document.createElement('script');
    s.src = 'assets/vendor/swiper.min.js';
    s.onload = () => resolve(mountShopSwiper());
    document.body.appendChild(s);
  });

  renderShopDetail(shop[0]);
  if (shopStage) {
    const shopIO = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { loadSwiper(); shopIO.disconnect(); }
    }, { rootMargin: '280px' });
    shopIO.observe(shopStage);
  }

  /* ---------------- RENDER: mini muzeum marquee ---------------- */
  const mzA = $('#mzRowA'), mzB = $('#mzRowB');
  if (mzA && mzB) {
    const half = Math.ceil(museum.length / 2);
    const rowItems = (list) => list.map((m) => `<figure class="mz-item" data-mz="${m}"><img data-src="${IMG}museum/${m}.jpg" alt="Szklana Kuźnia — galeria i mini muzeum" loading="lazy" decoding="async" /></figure>`).join('');
    // duplicate content so translateX(-50%) loops seamlessly
    const a = museum.slice(0, half), b = museum.slice(half);
    mzA.innerHTML = rowItems(a) + rowItems(a);
    mzB.innerHTML = rowItems(b) + rowItems(b);
    const museumSec = $('.museum');
    if (museumSec) {
      const mzIO = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        $$('.mz-item img[data-src]', museumSec).forEach((img) => lazySrc(img, img.dataset.src));
        mzIO.disconnect();
      }, { rootMargin: '320px' });
      mzIO.observe(museumSec);
    }
  }

  /* ---------------- RENDER: media (TV, radio, press) ---------------- */
  const ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7L8 5z"/></svg>',
    tv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2" y="7" width="20" height="13" rx="2"/><path d="m8 3 4 4 4-4"/></svg>',
    read: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5"/></svg>',
    listen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 13a8 8 0 0 1 16 0M4 13v4a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2zM20 13v4a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>',
  };
  const ytThumb = (id, big) => `https://i.ytimg.com/vi/${id}/${big ? 'maxresdefault' : 'hqdefault'}.jpg`;

  const featuredVideo = { id: 'euQxtMAzsgA', badge: 'TV Domo+', meta: '„Daleko od miasta” · reportaż · 24 min', title: 'Wizyta w Szklanej Kuźni' };
  const videos = [
    { id: 's3JmSu8IIpQ', outlet: 'Educare · 2014', title: 'Szklana Kuźnia, Wolimierz' },
    { id: 'yk9S4n2Avlw', outlet: 'Pogórze Izerskie', title: 'Aktywnie po Pogórzu (cz. I)' },
    { id: 'mZMxBVYUKdQ', outlet: 'Wolimierz', title: 'Aranżacja i dekoracja wnętrz' },
  ];
  const press = [
    { outlet: 'Weranda Country', title: 'Agroturystyka jak galeria sztuki', meta: 'Magazyn · maj 2018', kind: 'read', url: 'https://www.werandacountry.pl/rekodzielo/rzemioslo/agroturystyka-jak-galeria-sztuki-szklana-kuznia-w-gorach-izerskich' },
    { outlet: 'Świat Szkła', title: 'Szklany świat Magdy', meta: 'Magazyn · 04/2017', kind: 'read', url: 'https://swiat-szkla.pl/article/13289-szklany-wiat-magdy' },
    { outlet: 'Świat Szkła', title: '„Bardzo piękny to świat”', meta: 'Magazyn · 10/2018', kind: 'read', url: 'https://swiat-szkla.pl/article/14966-bardzo-pikny-to-wiat' },
    { outlet: 'Polskie Radio Trójka', title: 'Nietypowe dzieła sztuki', meta: 'Audycja · 2018', kind: 'listen', url: 'https://www.polskieradio.pl/9/306/Artykul/2074578,Szklana-Kuznia-czyli-nietypowe-dziela-sztuki' },
    { outlet: 'Polskie Radio Trójka', title: 'Kuźnia talentów w Górach Izerskich', meta: 'Reportaż · 2016', kind: 'listen', url: 'https://www.polskieradio.pl/9/325/Artykul/1590145,Kuznia-talentow-w-Gorach-Izerskich' },
    { outlet: 'Studio Reportażu PR', title: 'W Szklanej Kuźni', meta: 'Reportaż radiowy', kind: 'listen', url: 'https://reportaz.polskieradio.pl/artykul/1589935' },
    { outlet: 'Sielskie życie', title: 'Dom i szklana pracownia', meta: 'Artykuł · PDF', kind: 'pdf', url: 'https://szklanakuznia.pl/prasa/szklo3.pdf' },
    { outlet: 'Echa Izerskie', title: 'Sekrety domu „Na wzgórzu”', meta: 'Kwartalnik · 2011', kind: 'pdf', url: 'https://szklanakuznia.pl/prasa/echaizerskie.pdf' },
    { outlet: 'Nowiny Jeleniogórskie', title: 'Tysiące produktów spod Śnieżki', meta: 'Prasa regionalna', kind: 'read', url: 'https://www.nj24.pl/article/tysiace-produktow-spod-sniezki-i-kuchnia-maklowicza' },
    { outlet: 'Góry Izerskie', title: 'Piękna i użyteczna', meta: 'Profil · foto M. Kasztelan', kind: 'read', url: 'https://www.goryizerskie.pl/?file=art&art_id=2907' },
  ];
  const kindLabel = { read: 'Czytaj', listen: 'Słuchaj', pdf: 'PDF' };
  const outlets = ['TV Domo+', 'Polskie Radio Trójka', 'Weranda Country', 'Świat Szkła', 'Nowiny Jeleniogórskie', 'Echa Izerskie', 'Góry Izerskie', 'Studio Reportażu PR', 'TIMM Magazyn', 'Maja Kasztelan'];

  const mf = $('#mediaFeatured');
  if (mf) {
    mf.innerHTML = `
      <div class="vid vid-feat" data-yt="${featuredVideo.id}" role="button" tabindex="0" aria-label="Odtwórz reportaż: ${featuredVideo.title}">
        <img class="vid-poster" data-src="${ytThumb(featuredVideo.id, false)}" alt="${featuredVideo.title} — ${featuredVideo.badge}" loading="lazy" decoding="async" />
        <span class="vid-badge">${ICON.tv}${featuredVideo.badge}</span>
        <div class="vid-overlay"></div>
        <button class="v-play" type="button" tabindex="-1" aria-hidden="true">${ICON.play}</button>
        <div class="vid-cap"><div class="vc-meta">${featuredVideo.meta}</div><h3>${featuredVideo.title}</h3></div>
      </div>`;
  }
  const mv = $('#mediaVideos');
  if (mv) {
    mv.innerHTML = videos.map((v) => `
      <div class="vid vcard" data-yt="${v.id}" role="button" tabindex="0" aria-label="Odtwórz: ${v.title}">
        <img class="vid-poster" data-src="${ytThumb(v.id, true)}" data-fallback="${ytThumb(v.id, false)}" alt="${v.title} — ${v.outlet}" loading="lazy" decoding="async" />
        <div class="vid-overlay"></div>
        <button class="v-play" type="button" tabindex="-1" aria-hidden="true">${ICON.play}</button>
        <div class="vid-cap"><div class="vc-meta">${v.outlet}</div><h4>${v.title}</h4></div>
      </div>`).join('');
  }
  const mp = $('#mediaPress');
  if (mp) {
    mp.innerHTML = press.map((p) => `
      <a class="pcard" href="${p.url}" target="_blank" rel="noopener">
        <div class="pc-top"><span class="pc-outlet">${p.outlet}</span><span class="pc-kind">${ICON[p.kind]}${kindLabel[p.kind]}</span></div>
        <h4>${p.title}</h4>
        <div class="pc-foot"><span class="pc-meta">${p.meta}</span><span class="pc-go">${ICON.arrow}</span></div>
      </a>`).join('');
  }
  const mo = $('#mediaOutlets');
  if (mo) mo.innerHTML = outlets.map((o) => `<span class="chip">${o}</span>`).join('');

  /* lazy-load YouTube poster images when media section nears viewport */
  const mediaSec = $('#media');
  if (mediaSec) {
    const mediaIO = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      $$('.vid-poster[data-src]', mediaSec).forEach((img) => {
        img.addEventListener('error', () => {
          const fb = img.dataset.fallback;
          if (fb && img.src !== fb) img.src = fb;
        }, { once: true });
        lazySrc(img, img.dataset.src);
      });
      mediaIO.disconnect();
    }, { rootMargin: '320px' });
    mediaIO.observe(mediaSec);
  }

  /* facade YouTube loader (load only on demand) */
  const loadVid = (vid) => {
    if (vid.classList.contains('active')) return;
    const id = vid.dataset.yt;
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    iframe.title = $('.vid-cap h3, .vid-cap h4', vid)?.textContent || 'Wideo — Szklana Kuźnia';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
    // YouTube needs a valid Referer to identify the embedding site, otherwise it throws "Error 153".
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.setAttribute('allowfullscreen', '');
    vid.insertBefore(iframe, vid.firstChild);
    vid.classList.add('active');
  };
  document.addEventListener('click', (e) => {
    const vid = e.target.closest('.vid[data-yt]');
    if (vid) loadVid(vid);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const vid = e.target.closest && e.target.closest('.vid[data-yt]');
    if (vid && document.activeElement === vid) { e.preventDefault(); loadVid(vid); }
  });

  /* ---------------- 360 virtual tour (facade load) ---------------- */
  const tourFrame = $('#tourFrame');
  if (tourFrame) {
    let tourLoaded = false;
    const startTour = () => {
      if (tourLoaded) return; tourLoaded = true;
      const iframe = document.createElement('iframe');
      iframe.src = tourFrame.dataset.pano;
      iframe.title = 'Wirtualny spacer 360° — Szklana Kuźnia';
      iframe.loading = 'lazy';
      iframe.allow = 'fullscreen; accelerometer; gyroscope';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.setAttribute('allowfullscreen', '');
      tourFrame.insertBefore(iframe, tourFrame.firstChild);
      tourFrame.classList.add('active');
      setTimeout(() => tourFrame.classList.add('show-hint'), 700);
      setTimeout(() => tourFrame.classList.remove('show-hint'), 5500);
    };
    $('#tourPlay').addEventListener('click', startTour);
    $('#tourFs').addEventListener('click', () => {
      if (!tourLoaded) startTour();
      const el = tourFrame;
      if (el.requestFullscreen) el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    });
  }

  /* ---------------- Lightbox (generic) ---------------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let lbItems = [], lbIdx = 0;
  const showLB = () => {
    const it = lbItems[lbIdx];
    if (!it) return;
    lbImg.src = it.src;
    lbImg.alt = it.title || '';
    lbCap.textContent = it.tag ? `${it.title} — ${it.tag}` : (it.title || '');
  };
  const openLightbox = (items, idx) => {
    if (!lb || !lbImg) return;
    lbItems = items; lbIdx = Math.max(0, idx);
    showLB();
    lb.classList.add('open');
    document.body.classList.add('no-scroll');
  };
  const moveLB = (d) => { lbIdx = (lbIdx + d + lbItems.length) % lbItems.length; showLB(); };
  const closeLB = () => { if (!lb) return; lb.classList.remove('open'); document.body.classList.remove('no-scroll'); };
  // Mini-muzeum tiles open the same lightbox
  const mzWrap = $('.mz-mask');
  if (mzWrap) {
    const museumItems = museum.map((m) => ({ src: `${IMG}museum/${m}.jpg`, title: 'Galeria & mini muzeum', tag: 'Wolimierz' }));
    mzWrap.addEventListener('click', (e) => {
      const fig = e.target.closest('.mz-item');
      if (!fig) return;
      openLightbox(museumItems, museum.indexOf(fig.dataset.mz));
    });
  }
  if (lb && lbImg && lbCap) {
    $('#lbClose')?.addEventListener('click', closeLB);
    $('#lbNext')?.addEventListener('click', () => moveLB(1));
    $('#lbPrev')?.addEventListener('click', () => moveLB(-1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLB();
      if (e.key === 'ArrowRight') moveLB(1);
      if (e.key === 'ArrowLeft') moveLB(-1);
    });
  }

  /* ---------------- Portfolio orbit carousel (vanilla port of watermelon radial-carousel) ---------------- */
  const orbit = $('#orbit');
  if (orbit) {
    const ring = $('#orbitRing');
    const stageImg = $('#orbitImg');
    const capTitle = $('#orbitTitle'), capTag = $('#orbitTag');
    const numEl = $('#orbitNum'), totalEl = $('#orbitTotal');
    let list = portfolio.slice();   // current (filtered) items
    let nodes = [];                 // thumbnail buttons for the current list
    let active = 0;
    let rot = 0;                    // ring rotation, in degrees
    let expanded = false;

    const radius = () => {
      const w = innerWidth;
      if (w < 480) return 116;
      if (w < 768) return 150;
      if (w < 1100) return 198;
      return 234;
    };

    const layout = () => {
      const r = radius();
      const n = list.length || 1;
      nodes.forEach((node, i) => {
        const ang = (i / n) * Math.PI * 2 - Math.PI / 2 + (rot * Math.PI) / 180;
        const y = Math.sin(ang) * r;
        node.style.setProperty('--x', `${(Math.cos(ang) * r).toFixed(1)}px`);
        node.style.setProperty('--y', `${y.toFixed(1)}px`);
        if (expanded) {
          // depth: items toward the bottom (closer) are larger / brighter / on top
          const depth = (y + r) / (2 * r);
          node.style.setProperty('--s', (0.7 + depth * 0.55).toFixed(3));
          node.style.opacity = (0.42 + depth * 0.58).toFixed(3);
          node.style.zIndex = String(20 + Math.round(depth * 60));
        }
        node.classList.toggle('is-active', i === active);
      });
    };

    const setActive = (i) => {
      active = (i % list.length + list.length) % list.length;
      const p = list[active];
      stageImg.src = `${IMG}portfolio/${p.img}`;
      stageImg.alt = p.title;
      capTitle.textContent = p.title;
      capTag.textContent = p.tag;
      numEl.textContent = String(active + 1).padStart(2, '0');
      layout();
    };

    let bloomT = 0;
    let ringReady = false;
    const expand = () => {
      if (!ringReady) { build(); ringReady = true; }
      expanded = true;
      orbit.classList.add('expanded', 'blooming');
      layout();
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      clearTimeout(bloomT);
      bloomT = setTimeout(() => orbit.classList.remove('blooming'), 720);
    };
    const collapse = () => {
      expanded = false;
      orbit.classList.add('blooming');
      orbit.classList.remove('expanded', 'spinning', 'grabbing');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      cancelAnimationFrame(raf);
      nodes.forEach((n) => { n.style.opacity = ''; n.style.zIndex = ''; n.style.removeProperty('--s'); });
      clearTimeout(bloomT);
      bloomT = setTimeout(() => orbit.classList.remove('blooming'), 720);
    };

    const build = () => {
      ring.innerHTML = '';
      nodes = list.map((p, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'orbit-item';
        b.style.setProperty('--d', `${i * 16}ms`);
        b.setAttribute('aria-label', `${p.title} — ${p.tag}`);
        b.innerHTML = `<img data-src="${IMG}portfolio/${p.img}" alt="${p.title}" loading="lazy" decoding="async" draggable="false" />`;
        b.addEventListener('click', () => {
          if (dragMoved || !expanded) return;
          setActive(i); collapse();
        });
        ring.appendChild(b);
        lazySrc(b.querySelector('img'), `${IMG}portfolio/${p.img}`);
        return b;
      });
      totalEl.textContent = String(list.length).padStart(2, '0');
      layout();
    };

    /* drag-to-rotate with light inertia (only while expanded) */
    let dragging = false, dragMoved = false, lastX = 0, vel = 0, raf = 0;
    const down = (e) => {
      if (!expanded) return;
      dragging = true; dragMoved = false; vel = 0;
      cancelAnimationFrame(raf);
      lastX = e.clientX;
      orbit.classList.add('grabbing', 'spinning');
      if (ring.setPointerCapture && e.pointerId != null) { try { ring.setPointerCapture(e.pointerId); } catch (_) { } }
    };
    const move = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      if (Math.abs(dx) > 2) dragMoved = true;
      const step = dx * 0.34;
      rot += step; vel = step;
      layout();
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      orbit.classList.remove('grabbing');
      const decay = () => {
        if (Math.abs(vel) < 0.04) { orbit.classList.remove('spinning'); return; }
        rot += vel; vel *= 0.92; layout();
        raf = requestAnimationFrame(decay);
      };
      decay();
      setTimeout(() => { dragMoved = false; }, 40);
    };
    ring.addEventListener('pointerdown', down);

    /* controls */
    $('#orbitExpand').addEventListener('click', (e) => { e.stopPropagation(); expand(); });
    $('#orbitHub').addEventListener('click', (e) => { e.stopPropagation(); collapse(); });
    $('#orbitPrev').addEventListener('click', () => setActive(active - 1));
    $('#orbitNext').addEventListener('click', () => setActive(active + 1));
    stageImg.addEventListener('click', () => {
      const items = list.map((p) => ({ src: `${IMG}portfolio/${p.img}`, title: p.title, tag: p.tag }));
      openLightbox(items, active);
    });
    orbit.addEventListener('click', (e) => { if (expanded && e.target === orbit) collapse(); });
    const orbitInView = () => { const r = orbit.getBoundingClientRect(); return r.top < innerHeight * 0.7 && r.bottom > innerHeight * 0.3; };
    document.addEventListener('keydown', (e) => {
      if (expanded && e.key === 'Escape') { collapse(); return; }
      if (lb?.classList?.contains('open') || !orbitInView()) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); setActive(active + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); setActive(active - 1); }
    });

    /* category filters rebuild the carousel */
    $('#filters').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      $$('#filters button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      list = f === 'all' ? portfolio.slice() : portfolio.filter((p) => p.cat === f);
      active = 0; rot = 0;
      ringReady = false;
      if (expanded) collapse();
      build(); ringReady = true; setActive(0);
    });

    window.addEventListener('resize', debounce(layout), { passive: true });
    setActive(0);
  }

  /* ---------------- Theme toggle ---------------- */
  const root = document.documentElement;
  const saved = localStorage.getItem('sk-theme');
  if (saved) root.dataset.theme = saved;
  const themeBtn = $('#themeBtn');
  const applyTheme = () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem('sk-theme', next);
  };
  // Skiper-UI inspired "circle" reveal via the View Transition API
  if (themeBtn) themeBtn.addEventListener('click', () => {
    if (reduce || !document.startViewTransition) { applyTheme(); return; }
    const r = themeBtn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(() => applyTheme());
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 620, easing: 'cubic-bezier(0.16,1,0.3,1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  });

  /* ---------------- View on Map (vanilla port of watermelon-ui) ---------------- */
  const vom = $('#vom');
  if (vom) {
    let built = false;
    const buildMap = () => {
      if (built) return; built = true;
      const addr = encodeURIComponent(vom.dataset.address);
      const iframe = document.createElement('iframe');
      iframe.title = 'Mapa — Szklana Kuźnia';
      iframe.loading = 'lazy';
      iframe.setAttribute('allowfullscreen', '');
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.src = `https://maps.google.com/maps?q=${addr}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
      iframe.addEventListener('load', () => vom.classList.add('loaded'));
      $('#vomMapwrap').appendChild(iframe);
    };
    const openMap = () => { buildMap(); vom.classList.add('open'); if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 650); };
    const closeMap = () => { vom.classList.remove('open'); };
    vom.addEventListener('click', (e) => { if (!vom.classList.contains('open') && !e.target.closest('.vom-close')) openMap(); });
    $('#vomClose').addEventListener('click', (e) => { e.stopPropagation(); closeMap(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && vom.classList.contains('open')) closeMap(); });
  }

  /* ---------------- Mobile menu ---------------- */
  const mm = $('#mobileMenu');
  const burger = $('#burger');
  if (burger && mm) {
    burger.addEventListener('click', () => {
      mm.classList.toggle('open');
      document.body.classList.toggle('no-scroll', mm.classList.contains('open'));
    });
    $$('#mobileMenu nav a').forEach((a) => a.addEventListener('click', () => {
      mm.classList.remove('open');
      document.body.classList.remove('no-scroll');
    }));
  }

  /* ---------------- Footer year ---------------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Contact choice (e-mail / WhatsApp, prefilled message) ---------------- */
  const CONTACT_EMAIL = 'kuznia@szklanakuznia.pl';
  const CONTACT_WA = '48669480669';
  const enc = encodeURIComponent;
  const mailtoHref = (subject, body) => `mailto:${CONTACT_EMAIL}?subject=${enc(subject)}&body=${enc(body)}`;
  const waHref = (text) => `https://wa.me/${CONTACT_WA}?text=${enc(text)}`;

  const ctaMessage = (kind, data = {}) => {
    if (kind === 'buy') return {
      tag: 'Zakup',
      title: 'Kup lub zapytaj o produkt',
      sub: `${data.title} — ${data.price}`,
      subject: `Zapytanie o produkt: ${data.title}`,
      body: `Dzień dobry, jestem zainteresowany/a zakupem produktu „${data.title}” (${data.price}) z galerii Szklanej Kuźni. Proszę o informację o dostępności i sposobie zakupu.`,
    };
    if (kind === 'reserve') return {
      tag: 'Rezerwacja',
      title: 'Zarezerwuj miejsce na warsztat',
      sub: `${data.t} — ${data.price}`,
      subject: `Rezerwacja warsztatu: ${data.t}`,
      body: `Dzień dobry, chciałbym/chciałabym zarezerwować miejsce na warsztat „${data.t}” (${data.price}). Proszę o dostępne terminy i szczegóły.`,
    };
    return {
      tag: 'Wizyta',
      title: 'Umów wizytę w pracowni',
      sub: 'Galeria, mini muzeum i warsztaty — Wolimierz.',
      subject: 'Umówienie wizyty — Szklana Kuźnia',
      body: 'Dzień dobry, chciałbym/chciałabym umówić wizytę w Szklanej Kuźni. Proszę o dostępne terminy.',
    };
  };

  const ctaModal = $('#ctaModal');
  const ctaTag = $('#ctaModalTag'), ctaTitle = $('#ctaModalTitle'), ctaSub = $('#ctaModalSub');
  const ctaEmailLink = $('#ctaEmail'), ctaWaLink = $('#ctaWhatsApp');
  let ctaLastFocus = null;

  const closeContactChoice = () => {
    if (!ctaModal) return;
    ctaModal.classList.remove('open');
    ctaModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    ctaLastFocus?.focus?.();
  };

  const openContactChoice = (kind, data) => {
    const m = ctaMessage(kind, data || {});
    if (ctaEmailLink) ctaEmailLink.href = mailtoHref(m.subject, m.body);
    if (ctaWaLink) ctaWaLink.href = waHref(m.body);
    if (!ctaModal) { location.href = mailtoHref(m.subject, m.body); return; }
    ctaTag.textContent = m.tag;
    ctaTitle.textContent = m.title;
    ctaSub.textContent = m.sub;
    ctaLastFocus = document.activeElement;
    ctaModal.classList.add('open');
    ctaModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    ctaWaLink?.focus?.();
  };

  if (ctaModal) {
    ctaModal.querySelectorAll('[data-cta-close]').forEach((el) => el.addEventListener('click', closeContactChoice));
    [ctaEmailLink, ctaWaLink].forEach((el) => el?.addEventListener('click', () => setTimeout(closeContactChoice, 80)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && ctaModal.classList.contains('open')) closeContactChoice();
    });
  }

  /* Global triggers: any [data-cta] element. data-channel="wa|mail" skips the chooser. */
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-cta]');
    if (!trigger) return;
    const kind = trigger.dataset.cta;
    let data = {};
    if (kind === 'reserve') data = workshops[+trigger.dataset.idx] || {};
    else if (kind === 'buy') data = currentShopItem || {};
    const channel = trigger.dataset.channel;
    if (channel) {
      const m = ctaMessage(kind, data);
      if (channel === 'wa') window.open(waHref(m.body), '_blank', 'noopener');
      else location.href = mailtoHref(m.subject, m.body);
      return;
    }
    openContactChoice(kind, data);
  });

  /* ---------------- Custom cursor (single RAF with Lenis below) ---------------- */
  const dot = $('#cursorDot'), ring = $('#cursorRing');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, cursorOn = false;
  const hov = 'a, button, .orbit-item, .orbit-stage, .shop-slide, .shop-nav, .shop-buy, .mz-item, .vid, .vom, input, textarea';
  if (!isLite && dot && ring) {
    addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%,-50%)`;
      document.body.classList.add('cursor-ready');
      cursorOn = true;
    }, { passive: true });
    document.addEventListener('pointerover', (e) => { if (e.target.closest(hov)) ring.classList.add('is-hover'); });
    document.addEventListener('pointerout', (e) => {
      if (e.target.closest(hov) && !e.relatedTarget?.closest?.(hov)) ring.classList.remove('is-hover');
    });
  }

  /* ---------------- Nav hide/show + active + progress ---------------- */
  const nav = $('#nav'), progress = $('#progress');
  const navLinks = $$('#navLinks a');
  let lastY = 0, curSection = 'top';
  const sections = $$('main section[id], header[id]');
  const onScroll = rafThrottle(() => {
    const y = scrollY;
    const h = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    if (nav) nav.classList.toggle('hide', y > lastY && y > 400);
    lastY = y;
    let cur = 'top';
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop - 200 <= y) cur = sections[i].id;
      else break;
    }
    if (cur !== curSection) {
      curSection = cur;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
    }
  });
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- Magnetic buttons (enhanced — ring scales to element) ---------------- */
  if (!isLite) $$('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.25;
      const dy = (e.clientY - r.top - r.height / 2) * 0.35;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
      // Scale cursor ring to button size
      if (ring) {
        const maxDim = Math.max(r.width, r.height);
        ring.style.width = `${maxDim * 1.1}px`;
        ring.style.height = `${maxDim * 1.1}px`;
        ring.style.borderRadius = '50%';
      }
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      if (ring) {
        ring.style.width = '';
        ring.style.height = '';
      }
    });
  });

  /* ---------------- Lenis smooth scroll (desktop only) ---------------- */
  let lenis = null;
  if (!isLite && window.Lenis) {
    lenis = new Lenis({ duration: 1.05, smoothWheel: true, lerp: 0.12, wheelMultiplier: 0.9 });
    lenis.on('scroll', onScroll);
  }

  /* one RAF loop for Lenis + cursor ring */
  if (lenis || (!isLite && ring)) {
    const masterLoop = (t) => {
      if (lenis) lenis.raf(t);
      if (cursorOn && ring) {
        rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%,-50%)`;
      }
      requestAnimationFrame(masterLoop);
    };
    requestAnimationFrame(masterLoop);
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset: -80 });
    else t.scrollIntoView({ behavior: 'smooth' });
  }));
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.shop-buy');
    if (!btn) return;
    const contact = document.getElementById('kontakt');
    if (!contact) return;
    if (lenis) lenis.scrollTo(contact, { offset: -80 });
    else contact.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------------- Scroll reveals (IntersectionObserver — lighter than per-element ScrollTrigger) ---------------- */
  const initRevealIO = () => {
    const revealAll = () => {
      $$('.reveal, [data-stagger]').forEach((el) => {
        el.classList.add('in');
        if (el.matches('[data-stagger]')) {
          [...el.children].forEach((child, i) => child.style.setProperty('--i', i));
        }
      });
    };
    if (!('IntersectionObserver' in window)) { revealAll(); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add('in');
        if (el.matches('[data-stagger]')) {
          [...el.children].forEach((child, i) => child.style.setProperty('--i', i));
        }
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    $$('.reveal, [data-stagger]').forEach((el) => io.observe(el));
  };

  /* ---------------- GSAP — hero entrance + parallax + counters ---------------- */
  const initGSAP = () => {
    initRevealIO();
    if (reduce || !window.gsap) {
      // Fallback: show everything immediately
      $$('[data-count]').forEach((el) => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
      $$('.hero-tag, .hero-line, .hero-sub, .hero-cta, .hero-scroll').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);

    /* — Hero entrance timeline — */
    const heroTl = gsap.timeline({ delay: 0.4, defaults: { ease: 'expo.out' } });
    heroTl
      .to('.hero-tag', { y: 0, opacity: 1, duration: 1 })
      .to('.hero-line', { y: 0, opacity: 1, duration: 1.3, stagger: 0.12 }, '-=0.7')
      .to('.hero-sub', { y: 0, opacity: 1, duration: 0.9 }, '-=0.7')
      .to('.hero-cta', { y: 0, opacity: 1, duration: 0.9 }, '-=0.6')
      .to('.hero-scroll', { opacity: 1, duration: 1.2 }, '-=0.4');

    /* — About collage parallax — */
    const aboutCollage = $('[data-parallax-group]');
    if (aboutCollage && !isLite) {
      $$('[data-depth]', aboutCollage).forEach((el) => {
        const depth = parseFloat(el.dataset.depth) || 0.1;
        gsap.fromTo(el, { y: depth * -80 }, {
          y: depth * 80,
          ease: 'none',
          scrollTrigger: {
            trigger: aboutCollage,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      });
    }

    /* — CTA band parallax background — */
    const ctaBg = $('.cta-band .cta-bg img');
    if (ctaBg && !isLite) {
      gsap.fromTo(ctaBg, { y: '-15%' }, {
        y: '15%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.cta-band',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    }

    /* — Stat counters with scale pop — */
    $$('[data-count]').forEach((el) => {
      const end = +el.dataset.count, suf = el.dataset.suffix || '';
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => {
          const o = { v: 0 };
          gsap.to(o, {
            v: end, duration: 1.8, ease: 'power2.out',
            onUpdate: () => { el.textContent = Math.round(o.v) + suf; },
            onComplete: () => {
              gsap.fromTo(el, { scale: 1.08 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' });
            },
          });
        },
      });
    });

    /* — Section header enhanced reveals (GSAP-powered for key sections) — */
    if (!isLite) {
      $$('.sec-tag').forEach((tag) => {
        gsap.fromTo(tag, { x: -30, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: tag, start: 'top 88%', once: true },
        });
      });

      /* — Process steps cascade — */
      const processSteps = $$('.process-grid .step');
      if (processSteps.length) {
        processSteps.forEach((step, i) => {
          gsap.fromTo(step,
            { y: 50, opacity: 0, scale: 0.95 },
            {
              y: 0, opacity: 1, scale: 1,
              duration: 0.8,
              delay: i * 0.1,
              ease: 'back.out(1.2)',
              scrollTrigger: { trigger: '.process-grid', start: 'top 80%', once: true },
            }
          );
        });
      }

      /* — Hero video parallax (slow zoom + drift) — */
      const heroVidEl = $('.hero-video-bg');
      if (heroVidEl) {
        gsap.to(heroVidEl, {
          scale: 1.15,
          y: '12%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    }
  };

  /* ---------------- Hero video autoplay fallback ---------------- */
  const heroVid = $('.hero-video-bg');
  if (heroVid) heroVid.play().catch(() => { });

  /* ---------------- Preloader — fast exit, no artificial delay ---------------- */
  const loader = $('#loader'), bar = $('#loaderBar'), pct = $('#loaderPct');
  let booted = false;
  const finishBoot = () => {
    if (booted) return;
    booted = true;
    if (bar) bar.style.width = '100%';
    if (pct) pct.textContent = '100%';
    if (loader) loader.classList.add('done');
    initGSAP();
    onScroll();
  };
  requestAnimationFrame(finishBoot);
  window.addEventListener('load', finishBoot, { once: true });
  setTimeout(finishBoot, 900);

  /* pause decorative animations when tab hidden or section off-screen */
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('is-paused', document.hidden);
  });
  if ('IntersectionObserver' in window) {
    const pauseIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('offscreen', !e.isIntersecting));
    }, { threshold: 0 });
    $$('.marquee, .museum').forEach((el) => pauseIO.observe(el));
  }

  /* ---------------- Live "open now" status (nav pill + mobile menu) ---------------- */
  (() => {
    const targets = [
      { root: $('#navStatus'), label: $('#navStatusLabel'), sub: $('#navStatusSub') },
      { root: $('#mmStatus'), label: $('#mmStatusLabel'), sub: $('#mmStatusSub') },
    ].filter((t) => t.root);
    if (!targets.length) return;

    // weekly opening hours [open, close] in 24h; null = closed (by appointment)
    const HOURS = { 0: null, 1: [10, 18], 2: [10, 18], 3: [10, 18], 4: [10, 18], 5: [10, 18], 6: [10, 16] };
    const DAYS = ['niedz.', 'pon.', 'wt.', 'śr.', 'czw.', 'pt.', 'sob.'];
    const fmt = (h, m = 0) => `${h}:${String(m).padStart(2, '0')}`;
    const nextOpen = (from) => {
      for (let i = 1; i <= 7; i++) {
        const d = (from.getDay() + i) % 7, hrs = HOURS[d];
        if (hrs) return `${DAYS[d]} ${fmt(hrs[0])}`;
      }
      return 'po umówieniu';
    };
    const compute = () => {
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      const hrs = HOURS[now.getDay()];
      if (hrs) {
        const open = hrs[0] * 60, close = hrs[1] * 60;
        if (mins >= open && mins < close) {
          const soon = close - mins <= 60;
          return { state: soon ? 'is-soon' : 'is-open', label: soon ? 'Zamykamy wkrótce' : 'Czynne teraz', sub: `do ${fmt(hrs[1])}` };
        }
        if (mins < open) return { state: 'is-closed', label: 'Teraz zamknięte', sub: `otw. ${fmt(hrs[0])}` };
      }
      return { state: 'is-closed', label: 'Teraz zamknięte', sub: `otw. ${nextOpen(new Date())}` };
    };
    const apply = () => {
      const s = compute();
      targets.forEach(({ root, label, sub }) => {
        root.classList.remove('is-open', 'is-soon', 'is-closed');
        root.classList.add(s.state);
        if (label) label.textContent = s.label;
        if (sub) sub.textContent = s.sub;
      });
    };
    apply();
    setInterval(apply, 60000);
  })();

  /* ---------------- Persistent mobile action bar ---------------- */
  const mbWa = $('#mbWa');
  if (mbWa) mbWa.href = waHref(ctaMessage('visit').body);

})();
