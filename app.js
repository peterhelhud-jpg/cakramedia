(function () {
  const STORAGE_KEY = "cakramedia_v2_articles";
  const VERSION_KEY = "cakramedia_v2_version";
  const HOLD_DURATION = 450;

  let articles = [];
  let activeCategory = "Semua";
  let searchQuery = "";
  let activeArticleId = null;

  let holdTimer = null;
  let holdTriggered = false;
  let suppressNextClick = false;

  const navTrack = document.getElementById("navTrack");
  const navPrev = document.getElementById("navPrev");
  const navNext = document.getElementById("navNext");
  const breakingTrack = document.getElementById("breakingTrack");
  const heroSection = document.getElementById("heroSection");
  const heroMain = document.querySelector(".hero-main");
  const heroSide = document.querySelector(".hero-side");
  const daftarBerita = document.getElementById("daftarBerita");
  const judulFeed = document.getElementById("judulFeed");
  const jumlahBerita = document.getElementById("jumlahBerita");
  const popularList = document.querySelector(".popular-list");
  const focusList = document.querySelector(".focus-list");
  const inputCari = document.getElementById("inputCari");
  const btnHapusCari = document.getElementById("btnHapusCari");
  const btnCari = document.getElementById("btnCari");
  const articleModal = document.getElementById("articleModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalContent = document.getElementById("modalContent");
  const closeArticleModal = document.getElementById("closeArticleModal");
  const infoModal = document.getElementById("infoModal");
  const infoModalTitle = document.getElementById("infoModalTitle");
  const infoModalBody = document.getElementById("infoModalBody");
  const closeInfoModal = document.getElementById("closeInfoModal");

  const homePage = document.createElement("div");
  homePage.id = "homePage";

  const readerPage = document.createElement("section");
  readerPage.id = "readerPage";
  readerPage.className = "reader-page";
  readerPage.hidden = true;

  function setupPageViews() {
    const main = document.getElementById("areaUtama");
    if (!main || document.getElementById("homePage")) return;

    while (main.firstChild) {
      homePage.appendChild(main.firstChild);
    }
    main.appendChild(homePage);
    main.appendChild(readerPage);
  }

  function initArticles() {
    const savedRaw = localStorage.getItem(STORAGE_KEY);
    const savedVersion = localStorage.getItem(VERSION_KEY);
    const currentVersion = typeof BERITA_BARU_VERSION !== "undefined" ? BERITA_BARU_VERSION : "1";

    const map = new Map();
    if (savedRaw && savedVersion === currentVersion) {
      JSON.parse(savedRaw).forEach((item) => map.set(item.id, item));
    } else {
      if (typeof DEFAULT_ARTICLES !== "undefined") {
        DEFAULT_ARTICLES.forEach((item) => map.set(item.id, { ...item }));
      }
      if (typeof BERITA_BARU !== "undefined" && Array.isArray(BERITA_BARU)) {
        BERITA_BARU.forEach((item) => {
          if (!map.has(item.id)) map.set(item.id, { ...item });
        });
      }
      localStorage.setItem(VERSION_KEY, currentVersion);
    }

    articles = Array.from(map.values());
    saveArticles();
  }

  function saveArticles() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  }

  function renderBreaking() {
    if (!breakingTrack || !articles.length) return;
    const items = articles.slice(0, 6);
    breakingTrack.innerHTML = [...items, ...items]
      .map((a) => `<span class="breaking-item" data-id="${a.id}">• [${a.category}] ${a.title}</span>`)
      .join("");
  }

  function renderHero() {
    if (!heroSection || !heroMain || !heroSide || !articles.length) return;
    const isHome = activeCategory === "Semua" && searchQuery.trim() === "";
    heroSection.style.display = isHome ? "grid" : "none";
    if (!isHome) return;

    const headlines = articles.filter((a) => a.isHeadline);
    const main = headlines[0] || articles[0];
    const sides = headlines.length > 1 ? headlines.slice(1, 4) : articles.slice(1, 4);

    heroMain.dataset.id = main.id;
    heroMain.innerHTML = `
      <img src="${main.image}" alt="${main.title}" />
      <div class="hero-overlay">
        <span class="lencana-kategori">${main.category}</span>
        <h1>${main.title}</h1>
        <p>${main.excerpt}</p>
        <div class="hero-meta">${main.author} • ${main.date} • ${main.views.toLocaleString("id-ID")}x dibaca</div>
      </div>
    `;

    heroSide.innerHTML = sides
      .map(
        (a) => `
        <article class="hero-side-card" data-id="${a.id}">
          <img src="${a.image}" alt="${a.title}" />
          <div class="hero-side-info">
            <span class="teks-kategori">${a.category}</span>
            <h3>${a.title}</h3>
            <span class="teks-meta">${a.date}</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderFeed() {
    if (!daftarBerita) return;
    const q = searchQuery.trim().toLowerCase();
    const list = articles.filter((a) => {
      const okCat = activeCategory === "Semua" || a.category === activeCategory;
      const okQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return okCat && okQ;
    });

    if (judulFeed) {
      judulFeed.textContent = q
        ? `HASIL PENCARIAN: "${searchQuery.toUpperCase()}"`
        : activeCategory === "Semua"
        ? "BERITA TERKINI"
        : `KANAL ${activeCategory.toUpperCase()}`;
    }

    if (jumlahBerita) {
      jumlahBerita.textContent = `${list.length} Berita`;
    }

    if (!list.length) {
      daftarBerita.innerHTML = `<div class="widget-box"><p>Tidak ada berita yang sesuai.</p></div>`;
      return;
    }

    daftarBerita.innerHTML = list
      .map(
        (a) => `
        <article class="feed-card" data-id="${a.id}">
          <img class="feed-thumb" src="${a.image}" alt="${a.title}" loading="lazy" />
          <div class="feed-body">
            <div>
              <span class="teks-kategori">${a.category}</span>
              <h3>${a.title}</h3>
              <p class="feed-excerpt">${a.excerpt}</p>
            </div>
            <div class="feed-meta">
              <span>${a.author}</span>
              <span>•</span>
              <span>${a.date}</span>
              <span>•</span>
              <span>${a.views.toLocaleString("id-ID")} dibaca</span>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderPopular() {
    if (!popularList) return;
    const top5 = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);
    popularList.innerHTML = top5
      .map(
        (a, i) => `
        <li class="popular-item" data-id="${a.id}">
          <span class="popular-rank">0${i + 1}</span>
          <div class="popular-info">
            <span class="teks-kategori">${a.category}</span>
            <h4>${a.title}</h4>
            <span class="teks-meta">${a.views.toLocaleString("id-ID")}x dibaca</span>
          </div>
        </li>
      `
      )
      .join("");
  }

  function renderSportsFocus() {
    if (!focusList) return;
    const items = articles
      .filter((a) => a.category === "Sepak Bola" || a.category === "Olahraga")
      .slice(0, 4);
    focusList.innerHTML = items
      .map(
        (a) => `
        <div class="focus-item" data-id="${a.id}">
          <img src="${a.image}" alt="${a.title}" loading="lazy" />
          <div>
            <span class="teks-kategori">${a.category}</span>
            <h4>${a.title}</h4>
          </div>
        </div>
      `
      )
      .join("");
  }

  // Popup saat menahan berita: hanya menampilkan gambar dan judul
  function openHoldPreview(id) {
    const art = articles.find((a) => a.id === id);
    if (!art || !articleModal) return;

    modalCategory.textContent = "PRATINJAU";
    modalContent.innerHTML = `
      <img class="preview-img" src="${art.image}" alt="${art.title}" />
      <h2 class="preview-title">${art.title}</h2>
    `;
    articleModal.hidden = false;
  }

  function showHomePage() {
    activeArticleId = null;
    readerPage.hidden = true;
    homePage.hidden = false;
    document.title = "CakraMedia — Portal Berita Terkini";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Klik biasa: masuk ke halaman baca penuh
  function openArticlePage(id) {
    const art = articles.find((a) => a.id === id);
    if (!art) return;

    art.views += 1;
    activeArticleId = art.id;
    saveArticles();
    renderPopular();
    renderFeed();

    const related = articles.filter((a) => a.id !== art.id).slice(0, 3);

    readerPage.innerHTML = `
      <div class="reader-toolbar">
        <button type="button" class="btn-back-home" id="btnKembaliBeranda">← Kembali ke Beranda</button>
        <span class="reader-breadcrumb">Beranda / ${art.category} / Baca Berita</span>
      </div>

      <article class="reader-article">
        <span class="lencana-kategori">${art.category}</span>
        <h1 class="article-detail-title">${art.title}</h1>
        <div class="article-detail-meta">
          Oleh <strong>${art.author}</strong> • ${art.date} • Dibaca ${art.views.toLocaleString("id-ID")} kali
        </div>
        <img class="article-detail-img" src="${art.image}" alt="${art.title}" />
        <p class="article-detail-lead">${art.excerpt}</p>
        <div class="article-detail-text">
          ${art.content.map((p) => `<p>${p}</p>`).join("")}
        </div>
        <div class="reader-footer-bar">
          <span class="teks-meta">CakraMedia Network • Palangka Raya</span>
          <button type="button" class="btn-back-home" id="btnKembaliBawah">← Kembali ke Halaman Utama</button>
        </div>
      </article>

      <div class="related-box">
        <div class="section-header">
          <h2>BERITA LAINNYA UNTUK ANDA</h2>
        </div>
        <div class="related-grid">
          ${related
            .map(
              (r) => `
            <article class="related-card" data-id="${r.id}">
              <img src="${r.image}" alt="${r.title}" loading="lazy" />
              <div class="related-card-body">
                <span class="teks-kategori">${r.category}</span>
                <h4>${r.title}</h4>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    homePage.hidden = true;
    readerPage.hidden = false;
    document.title = `${art.title} — CakraMedia`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function clearHoldTimer() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  }

  document.addEventListener("pointerdown", (e) => {
    const card = e.target.closest("[data-id]");
    if (!card) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    clearHoldTimer();
    holdTriggered = false;
    const articleId = card.dataset.id;

    holdTimer = setTimeout(() => {
      holdTriggered = true;
      suppressNextClick = true;
      openHoldPreview(articleId);
    }, HOLD_DURATION);
  });

  document.addEventListener("pointerup", clearHoldTimer);
  document.addEventListener("pointercancel", clearHoldTimer);

  const INFO_PAGES = {
    redaksi: {
      title: "SUSUNAN REDAKSI CAKRAMEDIA",
      html: `<p><strong>Pemimpin Redaksi:</strong> Razak</p>
             <p><strong>WhatsApp Redaksi:</strong> <a href="https://wa.me/6282358526874" target="_blank">082358526874</a></p>
             <p><strong>Instagram Resmi:</strong> <a href="https://instagram.com/ra_razzq" target="_blank">@ra_razzq</a></p>
             <p><strong>Kanal Liputan:</strong> Nasional, Internasional, Entertainment, Olahraga, dan Sepak Bola.</p>
             <p><strong>Lokasi Redaksi:</strong> Palangka Raya, Kalimantan Tengah.</p>`
    },
    pedoman: {
      title: "PEDOMAN MEDIA SIBER",
      html: `<p>CakraMedia menjalankan praktik jurnalistik sesuai Undang-Undang Pers No. 40 Tahun 1999 dan Pedoman Pemberitaan Media Siber Dewan Pers.</p>
             <p>Setiap berita yang dipublikasikan melalui proses verifikasi fakta, keberimbangan narasumber, serta pembaruan informasi secara berkala.</p>`
    },
    etik: {
      title: "KODE ETIK JURNALISTIK",
      html: `<p>Wartawan CakraMedia bersikap independen, menghasilkan berita yang akurat, berimbang, dan tidak beritikad buruk, serta menghormati hak privasi dan asas praduga tak bersalah.</p>`
    }
  };

  function openInfo(key) {
    const page = INFO_PAGES[key];
    if (!page || !infoModal) return;
    infoModalTitle.textContent = page.title;
    infoModalBody.innerHTML = page.html;
    infoModal.hidden = false;
  }

  document.addEventListener("click", (e) => {
    clearHoldTimer();

    if (suppressNextClick) {
      suppressNextClick = false;
      return;
    }

    if (e.target.closest("#btnKembaliBeranda") || e.target.closest("#btnKembaliBawah")) {
      showHomePage();
      return;
    }

    const card = e.target.closest("[data-id]");
    if (card && !holdTriggered) {
      openArticlePage(card.dataset.id);
      return;
    }

    const pill = e.target.closest(".nav-pill");
    if (pill) {
      document.querySelectorAll(".nav-pill").forEach((b) => b.classList.remove("active"));
      pill.classList.add("active");
      activeCategory = pill.dataset.kategori;
      showHomePage();
      renderHero();
      renderFeed();
      return;
    }

    const jump = e.target.closest("[data-cat-jump]");
    if (jump) {
      e.preventDefault();
      activeCategory = jump.dataset.catJump;
      document.querySelectorAll(".nav-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.kategori === activeCategory);
      });
      showHomePage();
      renderHero();
      renderFeed();
      return;
    }

    const modalLink = e.target.closest("[data-modal]");
    if (modalLink) {
      e.preventDefault();
      openInfo(modalLink.dataset.modal);
    }
  });

  if (inputCari) {
    inputCari.addEventListener("input", () => {
      searchQuery = inputCari.value;
      if (btnHapusCari) btnHapusCari.hidden = searchQuery.length === 0;
      if (activeArticleId) showHomePage();
      renderHero();
      renderFeed();
    });
  }

  if (btnHapusCari) {
    btnHapusCari.addEventListener("click", () => {
      inputCari.value = "";
      searchQuery = "";
      btnHapusCari.hidden = true;
      renderHero();
      renderFeed();
    });
  }

  if (btnCari) {
    btnCari.addEventListener("click", () => {
      searchQuery = inputCari.value;
      if (activeArticleId) showHomePage();
      renderHero();
      renderFeed();
    });
  }

  if (navPrev && navTrack) {
    navPrev.addEventListener("click", () => navTrack.scrollBy({ left: -200, behavior: "smooth" }));
  }

  if (navNext && navTrack) {
    navNext.addEventListener("click", () => navTrack.scrollBy({ left: 200, behavior: "smooth" }));
  }

  if (navTrack) {
    let down = false;
    let startX = 0;
    let scrollLeft = 0;

    navTrack.addEventListener("mousedown", (e) => {
      down = true;
      startX = e.pageX - navTrack.offsetLeft;
      scrollLeft = navTrack.scrollLeft;
    });
    navTrack.addEventListener("mouseleave", () => (down = false));
    navTrack.addEventListener("mouseup", () => (down = false));
    navTrack.addEventListener("mousemove", (e) => {
      if (!down) return;
      e.preventDefault();
      const x = e.pageX - navTrack.offsetLeft;
      navTrack.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });
  }

  const btnBeranda = document.getElementById("btnBeranda");
  if (btnBeranda) {
    btnBeranda.addEventListener("click", (e) => {
      e.preventDefault();
      activeCategory = "Semua";
      if (inputCari) inputCari.value = "";
      searchQuery = "";
      if (btnHapusCari) btnHapusCari.hidden = true;
      document.querySelectorAll(".nav-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.kategori === "Semua");
      });
      showHomePage();
      renderHero();
      renderFeed();
    });
  }

  if (closeArticleModal) {
    closeArticleModal.addEventListener("click", () => (articleModal.hidden = true));
    articleModal.addEventListener("click", (e) => {
      if (e.target === articleModal) articleModal.hidden = true;
    });
  }

  if (closeInfoModal) {
    closeInfoModal.addEventListener("click", () => (infoModal.hidden = true));
    infoModal.addEventListener("click", (e) => {
      if (e.target === infoModal) infoModal.hidden = true;
    });
  }

  setupPageViews();
  initArticles();
  renderBreaking();
  renderHero();
  renderFeed();
  renderPopular();
  renderSportsFocus();
})();