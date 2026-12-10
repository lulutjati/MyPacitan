// ============================================================
// MyPacitan — App Logic
// Merender seluruh konten secara otomatis dari js/data.js:
// slider hero, kartu destinasi, filter kategori, pencarian,
// modal detail + galeri + peta, testimoni, dan statistik.
// ============================================================

(function () {
  "use strict";

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /* ---------- HERO SLIDER (otomatis berganti) ---------- */
  const heroBg = $("#heroBg");
  const heroLabel = $("#heroLabel");
  let slideIdx = 0;
  HERO_SLIDES.forEach((s, i) => {
    const d = document.createElement("div");
    d.className = "hero-slide" + (i === 0 ? " active" : "");
    d.style.backgroundImage = `url("${s.img}")`;
    heroBg.appendChild(d);
  });
  const slides = $$(".hero-slide", heroBg);
  setInterval(() => {
    slides[slideIdx].classList.remove("active");
    slideIdx = (slideIdx + 1) % slides.length;
    slides[slideIdx].classList.add("active");
    heroLabel.textContent = HERO_SLIDES[slideIdx].label;
  }, 5000);
  heroLabel.textContent = HERO_SLIDES[0].label;

  /* ---------- NAVBAR ---------- */
  const header = $("#siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });

  const navToggle = $("#navToggle");
  const navMenu = $("#navMenu");
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    navToggle.classList.toggle("active");
  });
  $$("a", navMenu).forEach((a) =>
    a.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.classList.remove("active");
    })
  );

  /* ---------- RENDER KARTU DESTINASI ---------- */
  const grid = $("#destGrid");
  const resultInfo = $("#resultInfo");

  function starSvg() {
    return '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z"/></svg>';
  }

  function cardHTML(d) {
    return `
      <article class="card glass reveal" data-id="${d.id}">
        <div class="card-media">
          <img src="${d.img}" alt="${d.name}" loading="lazy" />
          <span class="card-badge">${d.cat}</span>
          <span class="card-rating">${starSvg()} ${d.rating.toFixed(1)}</span>
        </div>
        <div class="card-body">
          <h3>${d.name}</h3>
          <p class="card-area">${d.area}</p>
          <p class="card-desc">${d.desc}</p>
          <button class="card-btn" data-open="${d.id}">Lihat Detail
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
        </div>
      </article>`;
  }

  let activeCat = "Semua";
  let query = "";

  function renderGrid() {
    const list = DESTINATIONS.filter((d) => {
      const okCat = activeCat === "Semua" || d.cat === activeCat;
      const q = query.trim().toLowerCase();
      const okQ = !q || (d.name + " " + d.area + " " + d.cat + " " + d.desc).toLowerCase().includes(q);
      return okCat && okQ;
    });
    grid.innerHTML = list.length
      ? list.map(cardHTML).join("")
      : `<div class="empty glass"><p>Tidak ada destinasi yang cocok. Coba kata kunci atau kategori lain.</p></div>`;
    resultInfo.textContent = `Menampilkan ${list.length} dari ${DESTINATIONS.length} destinasi`;
    observeReveals(grid);
    $$("[data-open]", grid).forEach((b) =>
      b.addEventListener("click", () => openModal(b.dataset.open))
    );
  }

  /* ---------- FILTER & PENCARIAN ---------- */
  const chipsWrap = $("#chips");
  const cats = ["Semua", ...new Set(DESTINATIONS.map((d) => d.cat))];
  chipsWrap.innerHTML = cats
    .map((c) => `<button class="chip${c === "Semua" ? " active" : ""}" data-cat="${c}">${c}</button>`)
    .join("");
  $$(".chip", chipsWrap).forEach((chip) =>
    chip.addEventListener("click", () => {
      $$(".chip", chipsWrap).forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeCat = chip.dataset.cat;
      renderGrid();
    })
  );

  const searchInput = $("#searchInput");
  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    renderGrid();
  });
  const heroSearch = $("#heroSearch");
  heroSearch.addEventListener("input", () => {
    query = heroSearch.value;
    searchInput.value = query;
    renderGrid();
  });

  /* ---------- MODAL DETAIL ---------- */
  const modal = $("#modal");
  const modalCard = $("#modalCard");

  function openModal(id) {
    const d = DESTINATIONS.find((x) => x.id === id);
    if (!d) return;
    const gal = [d.img, ...d.gallery];
    modalCard.innerHTML = `
      <button class="modal-close" id="modalClose" aria-label="Tutup">&times;</button>
      <div class="modal-media">
        <img id="modalImg" src="${d.img}" alt="${d.name}" />
        <span class="card-badge">${d.cat}</span>
      </div>
      ${gal.length > 1 ? `<div class="modal-thumbs">${gal.map((g, i) => `<img src="${g}" data-thumb="${g}" class="${i === 0 ? "active" : ""}" alt="Foto ${d.name} ${i + 1}" loading="lazy" />`).join("")}</div>` : ""}
      <div class="modal-body">
        <h3>${d.name}</h3>
        <p class="card-area">${d.area} &nbsp;·&nbsp; ${starSvg()} ${d.rating.toFixed(1)} / 5</p>
        <p>${d.desc}</p>
        <div class="modal-map">
          <iframe title="Peta ${d.name}" src="https://maps.google.com/maps?q=${encodeURIComponent(d.maps)}&t=&z=13&ie=UTF8&iwloc=&output=embed" loading="lazy"></iframe>
        </div>
        <a class="btn-primary" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.maps)}">Buka Rute di Google Maps</a>
      </div>`;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    $("#modalClose").addEventListener("click", closeModal);
    $$("[data-thumb]", modalCard).forEach((t) =>
      t.addEventListener("click", () => {
        $("#modalImg").src = t.dataset.thumb;
        $$("[data-thumb]", modalCard).forEach((x) => x.classList.remove("active"));
        t.classList.add("active");
      })
    );
  }
  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* ---------- TESTIMONI (slider otomatis) ---------- */
  const tWrap = $("#testiTrack");
  tWrap.innerHTML = TESTIMONIALS.map((t) => `
    <figure class="testi glass">
      <blockquote>"${t.text}"</blockquote>
      <figcaption>
        <img src="${t.img}" alt="${t.name}" loading="lazy" />
        <span><strong>${t.name}</strong><small>${t.from}</small></span>
      </figcaption>
    </figure>`).join("");
  let tIdx = 0;
  setInterval(() => {
    tIdx = (tIdx + 1) % TESTIMONIALS.length;
    tWrap.style.transform = `translateX(-${tIdx * 100}%)`;
  }, 6000);

  /* ---------- STATISTIK (hitung naik saat terlihat) ---------- */
  function animateCount(el) {
    const target = Number(el.dataset.count);
    const dur = 1400;
    const t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  const statObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { animateCount(e.target); statObs.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  $$("[data-count]").forEach((el) => statObs.observe(el));

  /* ---------- REVEAL ON SCROLL ---------- */
  let revealObs;
  function observeReveals(scope) {
    if (!revealObs) {
      revealObs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            /* delay dibersihkan setelah animasi selesai, biar hover tidak ikut tertunda */
            setTimeout(() => { e.target.style.transitionDelay = "0ms"; }, 1200);
            revealObs.unobserve(e.target);
          }
        });
      }, { threshold: 0.12 });
    }
    $$(".reveal", scope || document).forEach((el) => {
      /* efek stagger: card muncul berurutan sesuai urutannya di grid */
      if (el.classList.contains("card") && el.parentElement) {
        const idx = Array.from(el.parentElement.children).indexOf(el);
        el.style.transitionDelay = Math.min(idx, 8) * 90 + "ms";
      }
      revealObs.observe(el);
    });
  }

  /* ---------- LAIN-LAIN ---------- */
  $("#yearNow").textContent = new Date().getFullYear();
  const toTop = $("#toTop");
  window.addEventListener("scroll", () => {
    toTop.classList.toggle("show", window.scrollY > 600);
  }, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  renderGrid();
  observeReveals(document);
})();
