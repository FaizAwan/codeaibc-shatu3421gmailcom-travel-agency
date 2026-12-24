// SafarTravels — app logic (demo, browser-only; bookings localStorage mein save hoti hain)
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const fmtPKR = (n) => "Rs " + n.toLocaleString("en-PK");

  // ---------- Populate city selects ----------
  const cityOptions = () => CITIES.map((c) => `<option value="${c.name}">${c.name}</option>`).join("");
  $("searchCity").insertAdjacentHTML("beforeend", cityOptions());
  $("filterCity").insertAdjacentHTML("beforeend", cityOptions());

  // ---------- Cities grid ----------
  $("cityGrid").innerHTML = CITIES.map((c) => `
    <button class="city-card" type="button" data-city="${c.name}">
      <strong>${c.name}</strong><span>${c.tagline}</span>
    </button>`).join("");

  // ---------- Packages ----------
  function renderPackages() {
    const city = $("filterCity").value;
    const budget = Number($("filterBudget").value) || Infinity;
    const list = PACKAGES.filter(
      (p) => (!city || p.city === city) && p.price <= budget
    );
    $("pkgEmpty").hidden = list.length > 0;
    $("pkgGrid").innerHTML = list.map((p) => `
      <article class="pkg-card">
        <div class="pkg-media"><img src="${p.image}" alt="${p.alt}" loading="lazy" width="800" height="500"></div>
        <div class="pkg-body">
          <h3>${p.title}</h3>
          <div class="pkg-meta">
            <span class="chip">${p.city}</span>
            <span class="chip">${p.days} din</span>
            <span class="chip">${p.khana ? "Khana included" : "Khana apna"}</span>
          </div>
          <p class="pkg-places">${p.places.join(" · ")}</p>
          <div class="pkg-foot">
            <div class="pkg-price">${fmtPKR(p.price)}<small>per person (demo)</small></div>
            <button class="btn btn-ghost" type="button" data-detail="${p.id}">Details</button>
          </div>
        </div>
      </article>`).join("");
  }
  $("filterCity").addEventListener("change", renderPackages);
  $("filterBudget").addEventListener("change", renderPackages);
  $("clearFilters").addEventListener("click", () => {
    $("filterCity").value = "";
    $("filterBudget").value = "";
    renderPackages();
  });

  // ---------- Hero search ----------
  $("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const city = $("searchCity").value;
    const persons = Math.max(1, Number($("searchPersons").value) || 1);
    const date = $("searchDate").value;
    $("filterCity").value = city;
    $("filterBudget").value = "";
    renderPackages();
    const msg = city
      ? `${city} ke ${PACKAGES.filter((p) => p.city === city).length} packages dikhaye ja rahe hain${date ? ` (${date}, ${persons} persons)` : ""}.`
      : `Sab packages dikhaye ja rahe hain${date ? ` (${date}, ${persons} persons)` : ""}.`;
    $("searchNote").textContent = msg;
    document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
  });

  // City card click -> filter
  $("cityGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-city]");
    if (!btn) return;
    $("filterCity").value = btn.dataset.city;
    renderPackages();
    document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
  });

  // ---------- Modal ----------
  const modal = $("bookingModal");
  let currentPkg = null;

  function openModal(html) {
    $("modalBody").innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("modalClose").focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    currentPkg = null;
  }
  $("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  function detailsHTML(p) {
    return `
      <h3 id="modalTitle">${p.title}</h3>
      <div class="pkg-meta">
        <span class="chip">${p.city}</span><span class="chip">${p.days} din</span>
        <span class="chip">${fmtPKR(p.price)} / person</span>
      </div>
      <div class="info-grid">
        <div class="info-box"><strong>Hotel</strong>${p.hotel}</div>
        <div class="info-box"><strong>Transport</strong>${p.transport}</div>
        <div class="info-box"><strong>Khana</strong>${p.khana ? "Included (breakfast + dinner)" : "Not included — apna intezaam"}</div>
      </div>
      <h4>Day-by-day plan</h4>
      <ul class="plan-list">
        ${p.plan.map((step, i) => `<li><span class="plan-day">Day ${i + 1}</span><span>${step}</span></li>`).join("")}
      </ul>
      <hr class="divider">
      <form class="booking-form" id="bookingForm">
        <div class="field"><label for="bName">Naam</label><input type="text" id="bName" required autocomplete="name"></div>
        <div class="field"><label for="bMobile">Mobile number</label><input type="tel" id="bMobile" required inputmode="tel" placeholder="03xx-xxxxxxx"></div>
        <div class="field"><label for="bDate">Tareekh</label><input type="date" id="bDate" required value="${$("searchDate").value || ""}"></div>
        <div class="field"><label for="bPersons">Persons</label><input type="number" id="bPersons" min="1" max="20" value="${Math.max(1, Number($("searchPersons").value) || 2)}" required></div>
        <div class="total-line" id="totalLine" aria-live="polite"></div>
        <div class="full"><button class="btn btn-primary btn-block" type="submit">Booking confirm karein</button></div>
        <p class="form-note full" id="bookNote" role="status"></p>
      </form>`;
  }

  function updateTotal() {
    if (!currentPkg) return;
    const persons = Math.max(1, Number($("bPersons").value) || 1);
    const total = currentPkg.price * persons;
    $("totalLine").innerHTML = `<span>Total (${persons} × ${fmtPKR(currentPkg.price)})</span><span>${fmtPKR(total)}</span>`;
    return total;
  }

  function showBooking(pkg) {
    currentPkg = pkg;
    openModal(detailsHTML(pkg));
    $("bPersons").addEventListener("input", updateTotal);
    updateTotal();
    $("bookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("bName").value.trim();
      const mobile = $("bMobile").value.trim();
      const date = $("bDate").value;
      const persons = Math.max(1, Number($("bPersons").value) || 1);
      const note = $("bookNote");
      if (!name || !/^(\+92|0)?3\d{2}[- ]?\d{7}$/.test(mobile.replace(/\s/g, ""))) {
        note.textContent = "Sahi mobile number likhein (03xx-xxxxxxx).";
        note.className = "form-note full err";
        return;
      }
      if (!date) {
        note.textContent = "Tareekh chunein.";
        note.className = "form-note full err";
        return;
      }
      const total = pkg.price * persons;
      const ref = "ST-" + Date.now().toString(36).toUpperCase().slice(-6);
      const booking = { ref, pkgId: pkg.id, name, mobile, date, persons, total, madeAt: new Date().toISOString() };
      try {
        const all = JSON.parse(localStorage.getItem("safarBookings") || "[]");
        all.push(booking);
        localStorage.setItem("safarBookings", JSON.stringify(all));
      } catch (err) { /* storage unavailable — demo continues */ }
      const msg =
        `Assalam-o-Alaikum SafarTravels!\n` +
        `Booking Reference: ${ref}\n` +
        `Package: ${pkg.title} (${pkg.city})\n` +
        `Naam: ${name}\nMobile: ${mobile}\n` +
        `Tareekh: ${date}\nPersons: ${persons}\n` +
        `Total: ${fmtPKR(total)}\n` +
        `(Demo booking — koi payment nahi hui)`;
      $("modalBody").innerHTML = `
        <h3 id="modalTitle">Booking confirmed!</h3>
        <div class="confirm-box">
          <p>Aapka reference number:</p>
          <p class="ref-num">${ref}</p>
          <p class="confirm-msg" id="confirmMsg">${msg.replace(/</g, "&lt;")}</p>
          <button class="btn btn-primary btn-block" type="button" id="copyBtn">Message copy karein</button>
        </div>
        <p class="form-note ok" style="margin-top:.7rem">Demo confirmation — humari team (demo) 24 ghantay mein call karegi.</p>`;
      $("copyBtn").addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(msg);
          showToast("Message copy ho gaya!");
        } catch (err) {
          showToast("Copy nahi hua — manually select kar lein.");
        }
      });
    });
  }

  // ---------- Package detail / booking clicks ----------
  $("pkgGrid").addEventListener("click", (e) => {
    const detailBtn = e.target.closest("[data-detail]");
    if (detailBtn) {
      const pkg = PACKAGES.find((p) => p.id === detailBtn.dataset.detail);
      if (pkg) showBooking(pkg);
    }
  });

  // ---------- Reviews ----------
  $("reviewGrid").innerHTML = REVIEWS.map((r) => `
    <article class="review-card">
      <div class="stars" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
      <p>“${r.text}”</p>
      <footer>${r.name} — ${r.city}</footer>
    </article>`).join("");

  // ---------- FAQ accordion ----------
  $("faqList").innerHTML = FAQS.map((f, i) => `
    <div class="faq-item">
      <button class="faq-q" type="button" aria-expanded="false" aria-controls="faqA${i}">${f.q}</button>
      <div class="faq-a" id="faqA${i}" hidden>${f.a}</div>
    </div>`).join("");
  $("faqList").addEventListener("click", (e) => {
    const q = e.target.closest(".faq-q");
    if (!q) return;
    const a = document.getElementById(q.getAttribute("aria-controls"));
    const open = q.getAttribute("aria-expanded") === "true";
    q.setAttribute("aria-expanded", String(!open));
    a.hidden = open;
  });

  // ---------- Contact form ----------
  $("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const note = $("contactNote");
    const name = $("cName").value.trim();
    const mobile = $("cMobile").value.trim();
    if (!name || !mobile) {
      note.textContent = "Naam aur mobile number zaroori hain.";
      note.className = "form-note err";
      return;
    }
    note.textContent = `Shukriya ${name}! (Demo) Hum aap se jald rabta karenge.`;
    note.className = "form-note ok";
    e.target.reset();
  });

  // ---------- Mobile nav ----------
  $("navToggle").addEventListener("click", () => {
    const nav = $("mainNav");
    const open = nav.classList.toggle("open");
    $("navToggle").setAttribute("aria-expanded", String(open));
  });
  $("mainNav").addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      $("mainNav").classList.remove("open");
      $("navToggle").setAttribute("aria-expanded", "false");
    }
  });

  // ---------- Toast ----------
  let toastTimer;
  function showToast(text) {
    const t = $("toast");
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2500);
  }

  // ---------- Init ----------
  renderPackages();
})();