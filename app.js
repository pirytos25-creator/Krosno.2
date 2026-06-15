const districts = [
  { name: "Os. Grota Roweckiego", forVotes: 48, againstVotes: 20, support: 70.6, against: 29.4, points: 6, council: "przeciw", turnout: 3.3, sampleShare: 3.6, noiseOften: 41, noiseNever: 24 },
  { name: "Dz. Zawodzie", forVotes: 102, againstVotes: 65, support: 61.1, against: 38.9, points: 1, council: "przeciw", turnout: 4.7, sampleShare: 8.8, noiseOften: 20, noiseNever: 23 },
  { name: "Dz. Białobrzegi", forVotes: 65, againstVotes: 43, support: 60.2, against: 39.8, points: 0, council: "za", turnout: 3.9, sampleShare: 5.7, noiseOften: 29, noiseNever: 36 },
  { name: "Os. Tysiąclecia", forVotes: 124, againstVotes: 86, support: 59.0, against: 41.0, points: 5, council: "przeciw", turnout: 6.0, sampleShare: 11.0, noiseOften: 45, noiseNever: 22 },
  { name: "Os. Południe", forVotes: 44, againstVotes: 32, support: 57.9, against: 42.1, points: 1, council: "za", turnout: 3.6, sampleShare: 4.0, noiseOften: 24, noiseNever: 29 },
  { name: "Dz. Śródmieście", forVotes: 122, againstVotes: 101, support: 54.7, against: 45.3, points: 6, council: "przeciw", turnout: 9.9, sampleShare: 11.7, noiseOften: 37, noiseNever: 33 },
  { name: "Dz. Krościenko Niżne", forVotes: 48, againstVotes: 40, support: 54.5, against: 45.5, points: 0, council: "za", turnout: 4.0, sampleShare: 4.6, noiseOften: 17, noiseNever: 33 },
  { name: "Dz. Suchodół", forVotes: 43, againstVotes: 36, support: 54.4, against: 45.6, points: 1, council: "przeciw", turnout: 2.6, sampleShare: 4.1, noiseOften: 19, noiseNever: 25 },
  { name: "Dz. Turaszówka", forVotes: 64, againstVotes: 54, support: 54.2, against: 45.8, points: 2, council: "przeciw", turnout: 3.6, sampleShare: 6.2, noiseOften: 22, noiseNever: 32 },
  { name: "Os. Traugutta", forVotes: 115, againstVotes: 102, support: 53.0, against: 47.0, points: 6, council: "za", turnout: 3.5, sampleShare: 11.4, noiseOften: 24, noiseNever: 28 },
  { name: "Dz. Polanka", forVotes: 101, againstVotes: 92, support: 52.3, against: 47.7, points: 7, council: "za", turnout: 4.5, sampleShare: 10.1, noiseOften: 34, noiseNever: 33 },
  { name: "Os. Markiewicza", forVotes: 172, againstVotes: 185, support: 48.2, against: 51.8, points: 6, council: "przeciw", turnout: 4.8, sampleShare: 18.8, noiseOften: 24, noiseNever: 38 }
];

const ages = [
  { label: "Poniżej 18", forVotes: 12, againstVotes: 13, support: 48.0, against: 52.0, count: 25 },
  { label: "18-25", forVotes: 112, againstVotes: 204, support: 35.4, against: 64.6, count: 316 },
  { label: "26-35", forVotes: 242, againstVotes: 244, support: 49.8, against: 50.2, count: 486 },
  { label: "36-50", forVotes: 379, againstVotes: 297, support: 56.1, against: 43.9, count: 676 },
  { label: "51-65", forVotes: 171, againstVotes: 78, support: 68.7, against: 31.3, count: 249 },
  { label: "65+", forVotes: 127, againstVotes: 20, support: 86.4, against: 13.6, count: 147 }
];

const entrepreneurs = [
  { 
    id: "Punkt 01", 
    stance: "za", 
    hours: "6:00-22:00", 
    impact: 1, 
    layoffsCount: "-", 
    comment: "Wnioskuje o ograniczenie sprzedaży w godzinach nocnych od 23:00 do 5:00. Uważa, że obecne godziny otwarcia są wystarczające i zmiana nie uderzy bezpośrednio w ich biznes, ale poprawi bezpieczeństwo." 
  },
  { 
    id: "Punkt 02", 
    stance: "przeciw", 
    hours: "6:00-23:00", 
    impact: 5, 
    layoffsCount: "-", 
    comment: "Zwraca uwagę, że znaczący udział w zyskach (około 20% obrotu nocnego) generuje sprzedaż alkoholu w ostatniej godzinie funkcjonowania. Wprowadzenie ograniczeń zmusi punkt do redukcji zatrudnienia lub skrócenia godzin pracy." 
  },
  { 
    id: "Punkt 03", 
    stance: "przeciw", 
    hours: "8:00-24:00", 
    impact: 5, 
    layoffsCount: "2 (dwa sklepy)", 
    comment: "Udział sprzedaży alkoholu w godzinach nocnych stanowi kluczową część biznesu (30-40%). Zakaz grozi koniecznością likwidacji punktu i zwolnieniem 2 pracowników. Krytykuje promocje wielopakowe (np. 12 piw w cenie 6) w dyskontach oraz politykę cenową sieci Żabka jako główne źródło problemów z alkoholem, a nie małe sklepy nocne." 
  },
  { 
    id: "Punkt 04", 
    stance: "przeciw", 
    hours: "17:00-2:00", 
    impact: 3, 
    layoffsCount: "2 (cały personel)", 
    comment: "Przedsiębiorca zadeklarował konieczność skrócenia godzin otwarcia placówki oraz redukcję zatrudnienia o 2 etaty (zwolnienie całego personelu zatrudnionego na nocną zmianę)." 
  },
  { 
    id: "Punkt 05", 
    stance: "przeciw", 
    hours: "24h · stacja", 
    impact: 5, 
    layoffsCount: "redukcja godzin", 
    comment: "W przypadku zakazu stacja paliw wyłączy sprzedaż alkoholu w godzinach 22:00-6:00. Spodziewa się spadku rentowności całego obiektu, co wymusi redukcję godzin pracy personelu lub zwolnienia. Zwraca uwagę, że na stacji nie dochodzi do zakłóceń porządku, a monitoring i obsługa zapewniają pełne bezpieczeństwo." 
  }
];

const colors = {
  orange: "#ff6a00",
  orangeLight: "#ff9a4d",
  cyan: "#00f0ff",
  cyanLight: "#70f5ff",
  purple: "#bd00ff",
  purpleLight: "#d899ff",
  magenta: "#ff007f",
  magentaLight: "#ff66b2",
  yellow: "#ffe600",
  yellowLight: "#fff37a",
  panel: "#1d1d22",
  line: "#2b2b33",
  text: "#f4f1eb",
  muted: "#a0a0aa",
  red: "#ff0055",
  redLight: "#ff668f",
  amber: "#ffc078",
  green: "#00ff87"
};

const formatPercent = (value) => `${String(value).replace(".", ",")}%`;
const normalize = (value) => value.toLocaleLowerCase("pl-PL").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const clock = document.querySelector("#clock");
const scrollProgress = document.querySelector("#scrollProgress");
const backTop = document.querySelector("#backTop");

function updatePageChrome() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0}%`;
  backTop.classList.toggle("visible", scrollTop > 700);
}

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString("pl-PL");
}

setInterval(updateClock, 1000);
updateClock();
updatePageChrome();
window.addEventListener("scroll", updatePageChrome, { passive: true });
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const observedSections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".topnav a")];
const sectionObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${visible.target.id}`;
    if (isCurrent) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}, { rootMargin: "-20% 0px -68% 0px", threshold: [0.05, 0.2, 0.5] });
observedSections.forEach((section) => sectionObserver.observe(section));

const districtList = document.querySelector("#districtList");
const districtReadout = document.querySelector("#districtReadout");
const districtEmpty = document.querySelector("#districtEmpty");
const districtSearch = document.querySelector("#districtSearch");
const sortButtons = [...document.querySelectorAll("#sortSeg button")];
let districtSort = "support";
let selectedDistrict = null;

function noiseClass(value) {
  if (value >= 38) return "high";
  if (value >= 30) return "mid";
  return "low";
}

function renderDistrictReadout(district) {
  selectedDistrict = district.name;
  const majority = district.support >= 50 ? "za ograniczeniem" : "przeciw ograniczeniu";
  const councilAgreement = (district.support >= 50 && district.council === "za") || (district.support < 50 && district.council === "przeciw");
  districtReadout.innerHTML = `
    <p class="readout-kicker">Odczyt jednostki</p>
    <h3>${district.name}</h3>
    <p>Większość mieszkańców: <b>${majority}</b>. Rada jest ${district.council}, więc jej stanowisko ${councilAgreement ? "jest zgodne" : "nie jest zgodne"} z przewagą głosów mieszkańców.</p>
    <div class="readout-stats">
      <div class="readout-stat"><span>Za</span><strong>${district.forVotes} · ${formatPercent(district.support)}</strong></div>
      <div class="readout-stat"><span>Przeciw</span><strong>${district.againstVotes} · ${formatPercent(district.against)}</strong></div>
      <div class="readout-stat"><span>Punkty po 22:00</span><strong>${district.points}</strong></div>
      <div class="readout-stat"><span>Frekwencja lokalna</span><strong>${formatPercent(district.turnout)}</strong></div>
      <div class="readout-stat"><span>Udział w próbie</span><strong>${formatPercent(district.sampleShare)}</strong></div>
      <div class="readout-stat"><span>Zakłócenia „często”</span><strong>${formatPercent(district.noiseOften)}</strong></div>
    </div>
    <div class="readout-note">Frekwencja oznacza udział mieszkańców danej jednostki w ankiecie. Udział w próbie pokazuje, jaką część wszystkich odpowiedzi stanowiła ta jednostka.</div>
  `;
}

function renderDistricts() {
  const query = normalize(districtSearch.value.trim());
  const filtered = districts.filter((district) => normalize(district.name).includes(query));
  const sorted = [...filtered].sort((a, b) => {
    if (districtSort === "noise") return b.noiseOften - a.noiseOften;
    if (districtSort === "turnout") return b.turnout - a.turnout;
    return b.support - a.support;
  });

  districtList.innerHTML = "";
  districtEmpty.hidden = sorted.length > 0;

  sorted.forEach((district) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `district-card${selectedDistrict === district.name ? " selected" : ""}`;
    card.setAttribute("aria-label", `${district.name}, ${formatPercent(district.support)} za ograniczeniem`);
    card.innerHTML = `
      <span class="district-name">
        <strong>${district.name}</strong>
        <small>rada: ${district.council} · punkty: ${district.points}</small>
      </span>
      <span class="vote-bar" aria-hidden="true">
        <span class="for" style="width:${district.support}%">${formatPercent(district.support)}</span>
        <span class="against" style="width:${district.against}%">${formatPercent(district.against)}</span>
      </span>
      <span class="district-context">
        <span>frekw. ${formatPercent(district.turnout)}</span>
        <span class="noise-pill ${noiseClass(district.noiseOften)}">zakłócenia ${formatPercent(district.noiseOften)}</span>
      </span>
    `;
    card.addEventListener("click", () => {
      renderDistrictReadout(district);
      renderDistricts();
    });
    districtList.appendChild(card);
  });
}

sortButtons.forEach((button) => {
  button.addEventListener("click", () => {
    districtSort = button.dataset.sort;
    sortButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderDistricts();
  });
});

districtSearch.addEventListener("input", renderDistricts);
renderDistricts();

const entrepreneurGrid = document.querySelector("#entrepreneurGrid");
if (entrepreneurGrid) {
  entrepreneurs.forEach((item) => {
    const card = document.createElement("article");
    card.className = "entrepreneur-card interactive-tile";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-expanded", "false");
    card.setAttribute("aria-label", `${item.id}. Zobacz szczegóły wypowiedzi.`);
    
    const dots = [1, 2, 3, 4, 5].map((value) => `<i class="${value <= item.impact ? "on" : ""}"></i>`).join("");
    card.innerHTML = `
      <div class="entrepreneur-top">
        <span>${item.id}</span>
        <div class="badge-group">
          <span class="stance ${item.stance === "za" ? "for" : "against"}">${item.stance.toUpperCase()}</span>
          <span class="chevron-icon" aria-hidden="true">▼</span>
        </div>
      </div>
      <div class="entrepreneur-hours"><small>Godziny otwarcia</small>${item.hours}</div>
      <div class="impact-label"><span>Deklarowany spadek dochodu</span><span>${item.impact}/5</span></div>
      <div class="impact-dots" aria-hidden="true">${dots}</div>
      
      <div class="collapsible-wrapper">
        <div class="collapsible-content">
          <div class="detail-divider" aria-hidden="true"></div>
          <div class="entrepreneur-details">
            <div class="detail-row">
              <span>Redukcja etatów:</span>
              <strong>${item.layoffsCount === "-" ? "Brak" : item.layoffsCount}</strong>
            </div>
            <p class="detail-comment">„${item.comment}”</p>
          </div>
        </div>
      </div>
    `;
    entrepreneurGrid.appendChild(card);
  });
}

function createCharts() {
  if (!window.Chart) {
    document.querySelectorAll(".chart-box").forEach((box) => {
      box.innerHTML = "<p style='color:#a0a0aa;font-size:12px'>Nie udało się załadować biblioteki wykresów. Dane tekstowe pozostają dostępne w opisach sekcji.</p>";
    });
    return;
  }

  Chart.defaults.color = colors.muted;
  Chart.defaults.font.family = '"SFMono-Regular", Consolas, monospace';
  Chart.defaults.font.size = 10;

  const grid = { color: colors.line };
  const tooltip = {
    backgroundColor: "#111114",
    borderColor: colors.line,
    borderWidth: 1,
    titleColor: colors.text,
    bodyColor: colors.muted,
    padding: 11
  };

  const noiseOrder = [...districts].sort((a, b) => b.noiseOften - a.noiseOften);
  new Chart(document.querySelector("#noiseChart"), {
    type: "bar",
    data: {
      labels: noiseOrder.map((item) => item.name.replace(/^(Dz\.|Os\.)\s/, "")),
      datasets: [{
        data: noiseOrder.map((item) => item.noiseOften),
        backgroundColor: noiseOrder.map((item) => item.noiseOften >= 38 ? colors.red : item.noiseOften >= 30 ? colors.amber : colors.purple),
        borderRadius: 5,
        barThickness: 13
      }]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { label: (ctx) => `Często: ${ctx.parsed.x}%` } } },
      scales: {
        x: { max: 50, grid, ticks: { callback: (value) => `${value}%` } },
        y: { grid: { display: false } }
      }
    }
  });

  new Chart(document.querySelector("#scatterChart"), {
    type: "bubble",
    data: {
      datasets: [{
        data: districts.map((item) => ({ x: item.points, y: item.support, r: 5 + item.sampleShare / 2, name: item.name })),
        backgroundColor: districts.map((item) => item.support >= 50 ? "rgba(0, 240, 255, 0.72)" : "rgba(255, 0, 85, 0.72)"),
        borderColor: colors.cyanLight,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { ...tooltip, callbacks: { label: (ctx) => `${ctx.raw.name}: ${formatPercent(ctx.raw.y)} za, ${ctx.raw.x} punktów` } }
      },
      scales: {
        x: { min: -0.5, max: 7.5, grid, ticks: { stepSize: 1 }, title: { display: true, text: "Punkty czynne po 22:00" } },
        y: { min: 40, max: 75, grid, ticks: { callback: (value) => `${value}%` }, title: { display: true, text: "Poparcie ograniczenia" } }
      }
    }
  });

  new Chart(document.querySelector("#entrepreneurChart"), {
    type: "doughnut",
    data: {
      labels: ["Za", "Przeciw"],
      datasets: [{ data: [1, 4], backgroundColor: [colors.yellow, colors.panel], borderColor: "#111114", borderWidth: 3 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "68%",
      plugins: { legend: { display: false }, tooltip }
    }
  });

  new Chart(document.querySelector("#ageChart"), {
    type: "bar",
    data: {
      labels: ages.map((item) => item.label),
      datasets: [
        { label: "Za", data: ages.map((item) => item.support), backgroundColor: colors.cyan, borderRadius: 4, stack: "age" },
        { label: "Przeciw", data: ages.map((item) => item.against), backgroundColor: colors.panel, borderRadius: 4, stack: "age" }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom", labels: { boxWidth: 11, padding: 16 } }, tooltip },
      scales: {
        x: { stacked: true, grid: { display: false } },
        y: { stacked: true, max: 100, grid, ticks: { callback: (value) => `${value}%` } }
      }
    }
  });

  new Chart(document.querySelector("#agePopulationChart"), {
    type: "bar",
    data: {
      labels: ages.map((item) => item.label),
      datasets: [{
        data: ages.map((item) => item.count),
        backgroundColor: ages.map((item) => item.label === "36-50" ? colors.cyan : colors.cyanLight),
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { label: (ctx) => `${ctx.parsed.y} osób` } } },
      scales: { x: { grid: { display: false } }, y: { grid } }
    }
  });

  new Chart(document.querySelector("#sexChart"), {
    type: "bar",
    data: {
      labels: ["Kobiety · 42%", "Mężczyźni · 58%"],
      datasets: [
        { label: "Za", data: [74, 41], backgroundColor: colors.cyan, borderRadius: 4, stack: "sex" },
        { label: "Przeciw", data: [26, 59], backgroundColor: colors.panel, borderRadius: 4, stack: "sex" }
      ]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom", labels: { boxWidth: 11, padding: 16 } }, tooltip },
      scales: {
        x: { stacked: true, max: 100, grid, ticks: { callback: (value) => `${value}%` } },
        y: { stacked: true, grid: { display: false } }
      }
    }
  });
}

window.addEventListener("load", createCharts);

// ==========================================================================
// INTERACTIVE CODE (MODALS, GLOW, SANDBOX SIMULATOR, COMPARATOR, TABLE)
// ==========================================================================

// --- MOUSE GLOW & TILT EFFECTS ---
function initInteractiveEffects() {
  const cards = document.querySelectorAll('.interactive-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      
      // 3D Tilt Effect
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3; // max 3 deg
      const rotateY = ((x - centerX) / centerX) * 3; // max 3 deg
      
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// --- MODAL ENGINE ---
const modalData = {
  "kpi-01": {
    title: "Ważne ankiety i forma ich złożenia",
    subtitle: "Szczegóły frekwencji i zwrotu formularzy",
    content: `
      <p>Konsultacje społeczne odbyły się w okresie od listopada 2025 do marca 2026 roku. Mieszkańcy Krosna złożyli łącznie <strong>1 951 ankiet</strong>, z czego <strong>1 905 ankiet uznano za ważne</strong>.</p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>1 905</strong>
          <span>Ważne głosy mieszkańców</span>
        </div>
        <div class="modal-detail-card">
          <strong>46</strong>
          <span>Odrzucone formularze (niewypełnione, duplikaty)</span>
        </div>
        <div class="modal-detail-card">
          <strong>5,1%</strong>
          <span>Wskaźnik frekwencji (wobec dorosłej ludności)</span>
        </div>
      </div>
      <h4>Kanały zbierania opinii mieszkańców:</h4>
      <table class="modal-table">
        <thead>
          <tr>
            <th>Kanał zwrotu</th>
            <th>Liczba głosów</th>
            <th>Udział w próbie</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Wersja elektroniczna (Formularz online)</td>
            <td>1 707</td>
            <td>89,6%</td>
          </tr>
          <tr>
            <td>Wersja papierowa (UM / Dzielnice)</td>
            <td>198</td>
            <td>10,4%</td>
          </tr>
        </tbody>
      </table>
      <p class="insight"><b>Komentarz:</b> Liczba 1 905 ankiet to jak na warunki konsultacji społecznych w Krośnie bardzo wysoki wynik, przewyższający frekwencją większość dotychczasowych ankiet miejskich. Dobrowolność udziału powoduje jednak, że próba wykazuje naturalne odchylenia demograficzne.</p>
    `
  },
  "kpi-02": {
    title: "Główny wynik i rozkład poparcia",
    subtitle: "Różnica głosów zwolenników i przeciwników",
    content: `
      <p>Ogólny wynik ankiet mieszkańców wskazuje na przewagę osób popierających nocny zakaz handlu detalicznego alkoholem (na wynos).</p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>1 049 (55,1%)</strong>
          <span>Głosy ZA ograniczeniem</span>
        </div>
        <div class="modal-detail-card">
          <strong>856 (44,9%)</strong>
          <span>Głosy PRZECIW ograniczeniu</span>
        </div>
        <div class="modal-detail-card">
          <strong>+193</strong>
          <span>Różnica głosów (p.p. +10,2)</span>
        </div>
      </div>
      <h4>Zróżnicowanie ze względu na płeć (Pytanie o płeć):</h4>
      <table class="modal-table">
        <thead>
          <tr>
            <th>Płeć</th>
            <th>Głosy ważne</th>
            <th>Poparcie (ZA)</th>
            <th>Sprzeciw (PRZECIW)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Kobiety (42% próby)</td>
            <td>796</td>
            <td><strong>74,0%</strong> (589 gł.)</td>
            <td>26,0% (207 gł.)</td>
          </tr>
          <tr>
            <td>Mężczyźni (58% próby)</td>
            <td>1 098</td>
            <td>41,0% (450 gł.)</td>
            <td><strong>59,0%</strong> (648 gł.)</td>
          </tr>
        </tbody>
      </table>
      <p class="insight"><b>Kluczowy wniosek:</b> Wynik ten pokazuje wyraźną spolaryzowaną strukturę. Kobiety w przeważającej mierze (prawie 3/4) popierają regulację, podczas gdy mężczyźni w większości są jej przeciwni. Decyzja ta ujawnia różne postrzeganie problemów zakłócania spokoju i wolności handlowej.</p>
    `
  },
  "kpi-advisory": {
    title: "Opinie Ciał Doradczych Prezydenta Krosna",
    subtitle: "Komplet rekomendacji w sprawie nocnej sprzedaży",
    content: `
      <p>Przed podjęciem decyzji o skierowaniu projektu uchwały pod obradę Rady Miasta Krosna, Prezydent zasięgnął opinii kluczowych organów doradczych i konsultacyjnych. <strong>Wszystkie 5 ciał doradczych poparło zakaz nocnej sprzedaży.</strong></p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>5 z 5</strong>
          <span>Opinii pozytywnych (za zakazem)</span>
        </div>
        <div class="modal-detail-card">
          <strong>100%</strong>
          <span>Jednomyślność organów</span>
        </div>
        <div class="modal-detail-card">
          <strong>1 remis</strong>
          <span>Rozstrzygnięty głosem przewodniczącego</span>
        </div>
      </div>
      <div class="modal-charts-grid">
        <div class="modal-chart-wrapper">
          <div class="modal-chart-title">Konsensus ciał doradczych</div>
          <div class="modal-chart-canvas-box"><canvas id="modalChartAdvisory"></canvas></div>
        </div>
        <div class="modal-chart-wrapper">
          <div class="modal-chart-title">Waga opinii doradczych</div>
          <div class="modal-chart-canvas-box"><canvas id="modalChartAdvisoryPolar"></canvas></div>
        </div>
      </div>
      <p class="insight" style="margin-top:14px;"><b>Kluczowa obserwacja:</b> Szczególnie istotne było poparcie Krośnieńskiej Rady Biznesu (reprezentującej przedsiębiorców) oraz Miejskiej Rady Działalności Pożytku Publicznego, w której przy remisie głosów ostatecznego wsparcia dla zakazu udzielił Przewodniczący swoim głosem.</p>
    `
  },
  "kpi-03": {
    title: "Uchwały i opinie Rad Dzielnic i Osiedli",
    subtitle: "Stanowiska samorządów osiedlowych",
    content: `
      <p>Krosno dzieli się na 12 jednostek pomocniczych (dzielnice i osiedla). Ich rady miały ustawowy obowiązek zaopiniowania projektu uchwały.</p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>5 jednostek</strong>
          <span>Rady ZA ograniczeniem</span>
        </div>
        <div class="modal-detail-card">
          <strong>7 jednostek</strong>
          <span>Rady PRZECIW ograniczeniu</span>
        </div>
      </div>
      <h4>Wykaz stanowisk i powiązanie z głosem mieszkańców:</h4>
      <table class="modal-table">
        <thead>
          <tr>
            <th>Jednostka</th>
            <th>Stanowisko Rady</th>
            <th>Głos mieszkańców</th>
            <th>Zgodność opinii</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Os. Grota Roweckiego</td><td>PRZECIW</td><td>70,6% ZA</td><td><span style="color:var(--purple)">Rozbieżność</span></td></tr>
          <tr><td>Dz. Zawodzie</td><td>PRZECIW</td><td>61,1% ZA</td><td><span style="color:var(--purple)">Rozbieżność</span></td></tr>
          <tr><td>Dz. Białobrzegi</td><td>ZA</td><td>60,2% ZA</td><td><span style="color:var(--green)">Zgodność</span></td></tr>
          <tr><td>Os. Tysiąclecia</td><td>PRZECIW</td><td>59,0% ZA</td><td><span style="color:var(--purple)">Rozbieżność</span></td></tr>
          <tr><td>Os. Południe</td><td>ZA</td><td>57,9% ZA</td><td><span style="color:var(--green)">Zgodność</span></td></tr>
          <tr><td>Dz. Śródmieście</td><td>PRZECIW</td><td>54,7% ZA</td><td><span style="color:var(--purple)">Rozbieżność</span></td></tr>
          <tr><td>Dz. Krościenko Niżne</td><td>ZA</td><td>54,5% ZA</td><td><span style="color:var(--green)">Zgodność</span></td></tr>
          <tr><td>Dz. Suchodół</td><td>PRZECIW</td><td>54,4% ZA</td><td><span style="color:var(--purple)">Rozbieżność</span></td></tr>
          <tr><td>Dz. Turaszówka</td><td>PRZECIW</td><td>54,2% ZA</td><td><span style="color:var(--purple)">Rozbieżność</span></td></tr>
          <tr><td>Os. Traugutta</td><td>ZA</td><td>53,0% ZA</td><td><span style="color:var(--green)">Zgodność</span></td></tr>
          <tr><td>Dz. Polanka</td><td>ZA</td><td>52,3% ZA</td><td><span style="color:var(--green)">Zgodność</span></td></tr>
          <tr><td>Os. Markiewicza</td><td>PRZECIW</td><td>48,2% ZA (51,8% przeciw)</td><td><span style="color:var(--green)">Zgodność</span></td></tr>
        </tbody>
      </table>
      <p class="insight"><b>Uderzająca obserwacja:</b> Aż w 7 na 12 jednostek pomocniczych doszło do rozbieżności między wolą mieszkańców a decyzją Rady. Szczególnie jaskrawy przykład to os. Grota Roweckiego, gdzie aż 70,6% mieszkańców popiera zakaz, podczas gdy Rada wydała opinię negatywną.</p>
    `
  },
  "kpi-04": {
    title: "Rozmieszczenie i rodzaje punktów sprzedaży",
    subtitle: "Infrastruktura objęta regulacjami w Krośnie",
    content: `
      <p>Zakaz dotyczyłby sklepów i stacji benzynowych prowadzących sprzedaż napojów alkoholowych do spożycia poza miejscem sprzedaży.</p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>41 punktów</strong>
          <span>Objęte zakazem nocnym</span>
        </div>
        <div class="modal-detail-card">
          <strong>35</strong>
          <span>Sklepy monopolowe i spożywcze</span>
        </div>
        <div class="modal-detail-card">
          <strong>6</strong>
          <span>Całodobowe stacje benzynowe</span>
        </div>
      </div>
      <h4>Gęstość punktów w jednostkach (czynne po 22:00):</h4>
      <table class="modal-table">
        <thead>
          <tr>
            <th>Jednostka</th>
            <th>Liczba punktów</th>
            <th>Poparcie zakazu</th>
            <th>Częste zakłócanie spokoju</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Dz. Polanka</td><td>7</td><td>52,3%</td><td>34,0%</td></tr>
          <tr><td>Os. Grota Roweckiego</td><td>6</td><td>70,6%</td><td>41,0%</td></tr>
          <tr><td>Dz. Śródmieście</td><td>6</td><td>54,7%</td><td>37,0%</td></tr>
          <tr><td>Os. Traugutta</td><td>6</td><td>53,0%</td><td>24,0%</td></tr>
          <tr><td>Os. Markiewicza</td><td>6</td><td>48,2%</td><td>24,0%</td></tr>
          <tr><td>Os. Tysiąclecia</td><td>5</td><td>59,0%</td><td>45,0%</td></tr>
          <tr><td>Dz. Turaszówka</td><td>2</td><td>54,2%</td><td>22,0%</td></tr>
          <tr><td>Dz. Suchodół</td><td>1</td><td>54,4%</td><td>19,0%</td></tr>
          <tr><td>Os. Południe</td><td>1</td><td>57,9%</td><td>24,0%</td></tr>
          <tr><td>Dz. Zawodzie</td><td>1</td><td>61,1%</td><td>20,0%</td></tr>
          <tr><td>Dz. Białobrzegi</td><td>0</td><td>60,2%</td><td>29,0%</td></tr>
          <tr><td>Dz. Krościenko Niżne</td><td>0</td><td>54,5%</td><td>17,0%</td></tr>
        </tbody>
      </table>
    `
  },
  "summary-01": {
    title: "Szczegółowa analiza opinii mieszkańców",
    subtitle: "Różnice wieku, płci i lokalizacji",
    content: `
      <p>Analiza ankiet mieszkańców Krosna pokazuje, że poparcie dla nocnych ograniczeń jest wyraźnie zakotwiczone w strukturze wiekowej i płci.</p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>44 lata</strong>
          <span>Średnia wieku zwolennika</span>
        </div>
        <div class="modal-detail-card">
          <strong>35 lat</strong>
          <span>Średnia wieku przeciwnika</span>
        </div>
        <div class="modal-detail-card">
          <strong>193 głosy</strong>
          <span>Przewaga zwolenników</span>
        </div>
      </div>
      <h4>Najważniejsze czynniki różnicujące poparcie:</h4>
      <ul>
        <li><strong>Wiek:</strong> Im starsza grupa wiekowa, tym wyższy odsetek głosów ZA (od 35,4% poparcia u najmłodszych do 86,4% poparcia u seniorów).</li>
        <li><strong>Płeć:</strong> Kobiety zdecydowanie częściej niż mężczyźni odczuwają niepokój i hałas nocny, co skutkuje 74% poparciem z ich strony.</li>
        <li><strong>Doświadczenie uciążliwości:</strong> Osoby deklarujące, że doświadczają uciążliwości „często” (np. Os. Tysiąclecia, Grota-Roweckiego), w przeważającej części popierały zakaz.</li>
      </ul>
    `
  },
  "summary-02": {
    title: "Stanowiska i argumentacja Rad Lokalnych",
    subtitle: "Podsumowanie debat w Radach Dzielnic",
    content: `
      <p>Rady Osiedli i Dzielnic odgrywają rolę ciał doradczych. W trakcie procedowania opinii odbyły się sesje lokalne, na których ścierały się dwa bloki argumentów.</p>
      <h4>Główne argumenty rad sprzeciwiających się zakazowi (7 rad):</h4>
      <ul>
        <li>Obawa przed wzrostem sprzedaży nielegalnej (odżycie tzw. „melin” lub rozwój handlu z bagażnika).</li>
        <li>Przeniesienie popytu na alkohol do gmin ościennych (np. Jedlicze, Miejsce Piastowe, Krościenko Wyżne), przez co Krosno straci wpływy podatkowe, a zjawisko hałasu nie zniknie.</li>
        <li>Ekonomiczne uderzenie w lokalnych przedsiębiorców, zwłaszcza mniejsze sklepy osiedlowe, dla których obrót nocny stanowi istotną część marży.</li>
      </ul>
      <h4>Główne argumenty rad popierających zakaz (5 rad):</h4>
      <ul>
        <li>Potrzeba ochrony spokoju mieszkańców w godzinach nocnych.</li>
        <li>Ograniczenie dewastacji wspólnej przestrzeni miejskiej (place zabaw, parki, skwery osiedlowe).</li>
        <li>Poprawa bezpieczeństwa i odciążenie patroli policyjnych w rejonach punktów całodobowych.</li>
      </ul>
    `
  },
  "summary-03": {
    title: "Tło instytucjonalne i analiza statystyk służb",
    subtitle: "Komentarz metodologiczny do danych Policji i SOR",
    content: `
      <p>Biuro Innowacji Społecznych UM Krosna w raporcie podkreśla konieczność ostrożnej interpretacji twardych statystyk dostarczonych przez policję, pogotowie i szpital.</p>
      <h4>Dlaczego dane te nie dają prostych odpowiedzi?</h4>
      <ul>
        <li><strong>Brak korelacji miejsca zakupu:</strong> Interwencja policji z powodu zakłócenia spokoju nie zawiera informacji, czy sprawcy nabyli alkohol po 22:00, czy też pili alkohol kupiony wcześniej w supermarkecie lub w pubie.</li>
        <li><strong>Czas i dzień tygodnia:</strong> Interwencje gromadzą się głównie w weekendy, co sugeruje powiązanie z ogólnym życiem towarzyskim miasta, a nie tylko samym funkcjonowaniem stacji paliw czy sklepów nocnych.</li>
        <li><strong>Specyfika zgłoszeń pogotowia:</strong> Bardzo niska liczba zgłoszeń dotyczących wyłącznie upojenia alkoholowego w godzinach nocnych (~4 rocznie) pokazuje, że problem kliniczny zatruć nie jest dominujący.</li>
      </ul>
    `
  },
  "evidence-01": {
    title: "Statystyki Policji: Zakłócanie porządku publicznego",
    subtitle: "Analiza zgłoszeń KMP w Krośnie w 2024 r.",
    content: `
      <p>Zgłoszenia dotyczące zakłócania spokoju nocnego i porządku publicznego stanowią najliczniejszą kategorię spraw w statystykach nocnych.</p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>595</strong>
          <span>Zgłoszeń w całym 2024 roku</span>
        </div>
        <div class="modal-detail-card">
          <strong>354 (59,5%)</strong>
          <span>Incydenty w godz. 22:00 - 6:00</span>
        </div>
      </div>
      <div class="modal-charts-grid">
        <div class="modal-chart-wrapper">
          <div class="modal-chart-title">Dobowy rozkład zgłoszeń</div>
          <div class="modal-chart-canvas-box"><canvas id="modalChartEvidence01"></canvas></div>
        </div>
        <div class="modal-chart-wrapper">
          <div class="modal-chart-title">Udział godzin nocnych</div>
          <div class="modal-chart-canvas-box"><canvas id="modalChartEvidence01Pie"></canvas></div>
        </div>
      </div>
      <p class="insight" style="margin-top:14px;"><b>Analiza:</b> Odsetek 59,5% zdarzeń w nocy potwierdza, że uciążliwości hałasu nocnego są realnym problemem zgłaszanym przez mieszkańców, co koreluje z wysokim odsetkiem odpowiedzi o zakłócaniu spokoju na osiedlach.</p>
    `
  },
  "evidence-02": {
    title: "Policja: Spożywanie alkoholu w miejscach niedozwolonych",
    subtitle: "Rozkład czasowy wykroczeń z art. 43(1) UWT",
    content: `
      <p>Wykroczenia polegające na spożywaniu alkoholu w miejscach publicznych (parki, place zabaw, ulice) są rejestrowane głównie w ciągu dnia.</p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>369</strong>
          <span>Wykroczeń ujawnionych w 2024 r.</span>
        </div>
        <div class="modal-detail-card">
          <strong>62 (16,8%)</strong>
          <span>Zdarzenia w godz. 22:00 - 6:00</span>
        </div>
      </div>
      <div class="modal-charts-grid" style="grid-template-columns: 1fr;">
        <div class="modal-chart-wrapper" style="min-height: 230px;">
          <div class="modal-chart-title">Dobowy rozkład mandatów za spożywanie publiczne</div>
          <div class="modal-chart-canvas-box" style="height: 180px;"><canvas id="modalChartEvidence02"></canvas></div>
        </div>
      </div>
      <p class="insight" style="margin-top:14px;"><b>Analiza:</b> Niska liczba interwencji nocnych w tej kategorii wynika z faktu, że picie w miejscach publicznych po ciemku jest trudniejsze do wykrycia, a osoby pijące gromadzą się w miejscach ustronnych bądź na posesjach prywatnych.</p>
    `
  },
  "evidence-03": {
    title: "Analiza interwencji Pogotowia Ratunkowego",
    subtitle: "Wyjazdy do stanów nagłych związanych z alkoholem",
    content: `
      <p>Dane z Pogotowia Ratunkowego w Krośnie obejmują wezwania do osób nieprzytomnych, z urazami po spożyciu oraz w stanie upojenia alkoholowego.</p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>121 wezwań</strong>
          <span>Łącznie w latach 2022-2025 (ICD-10: T51)</span>
        </div>
        <div class="modal-detail-card">
          <strong>~15% wezwań</strong>
          <span>Odpada na godziny nocne (22:00 - 6:00)</span>
        </div>
      </div>
      <div class="modal-charts-grid">
        <div class="modal-chart-wrapper">
          <div class="modal-chart-title">Roczny trend interwencji (2022-2025)</div>
          <div class="modal-chart-canvas-box"><canvas id="modalChartEvidence03Trend"></canvas></div>
        </div>
        <div class="modal-chart-wrapper">
          <div class="modal-chart-title">Miejsce zdarzenia w 2025 r.</div>
          <div class="modal-chart-canvas-box"><canvas id="modalChartEvidence03Space"></canvas></div>
        </div>
      </div>
      <p class="insight" style="margin-top:14px;"><b>Analiza trendu:</b> Na przestrzeni lat 2022-2025 widoczny jest stały spadek interwencji pogotowia związanych z upojeniem (z 45 do 22 wyjazdów rocznie). Równolegle nastąpiło przeniesienie interwencji z przestrzeni publicznej do mieszkań prywatnych.</p>
    `
  },
  "evidence-04": {
    title: "KMP Krosno: Doprowadzenia do wytrzeźwienia",
    subtitle: "Zatrzymania w policyjnych pomieszczeniach dla osób zatrzymanych",
    content: `
      <p>Policja w Krośnie realizuje doprowadzenia do wytrzeźwienia w sytuacjach, gdy osoba nietrzeźwa stwarza zagrożenie dla życia własnego lub innych albo powoduje zgorszenie.</p>
      <div class="modal-detail-grid">
        <div class="modal-detail-card">
          <strong>256 osób</strong>
          <span>Doprowadzone w 2024 roku</span>
        </div>
        <div class="modal-detail-card">
          <strong>Tendencja spadkowa</strong>
          <span>W stosunku do lat 2022-2023 (ok. 300 rocznie)</span>
        </div>
      </div>
      <p>Policja informuje, że znaczny odsetek tych zatrzymań ma związek z interwencjami domowymi (np. przemoc w rodzinie pod wpływem alkoholu), a nie tylko z osobami zatrzymywanymi na ulicy czy w okolicach nocnych punktów sprzedaży.</p>
    `
  }
};

let activeModalCharts = [];

function getModalThemeClass(modalId) {
  if (modalId === "kpi-01" || modalId === "summary-01" || modalId === "evidence-03") return "theme-cyan";
  if (modalId === "kpi-02") return "theme-orange";
  if (modalId === "kpi-advisory") return "theme-magenta";
  if (modalId === "kpi-03" || modalId === "summary-02") return "theme-purple";
  if (modalId === "kpi-04" || modalId === "evidence-04") return "theme-amber";
  if (modalId === "summary-03" || modalId === "evidence-02") return "theme-green";
  if (modalId === "evidence-01") return "theme-red";
  return "theme-orange"; // default
}

function destroyModalCharts() {
  activeModalCharts.forEach(chart => {
    if (chart) chart.destroy();
  });
  activeModalCharts = [];
}

function renderModalCharts(modalId) {
  destroyModalCharts();

  if (!window.Chart) return;

  const tooltip = {
    backgroundColor: "#111114",
    borderColor: colors.line,
    borderWidth: 1,
    titleColor: colors.text,
    bodyColor: colors.muted,
    padding: 11
  };

  const grid = { color: colors.line };

  if (modalId === "kpi-advisory") {
    const ctx1 = document.querySelector("#modalChartAdvisory");
    if (ctx1) {
      const chart1 = new Chart(ctx1, {
        type: "doughnut",
        data: {
          labels: ["Opinie pozytywne (Za)", "Opinie negatywne (Przeciw)"],
          datasets: [{
            data: [5, 0],
            backgroundColor: [colors.magenta, colors.panel],
            borderColor: "#18181e",
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "70%",
          plugins: { legend: { display: false }, tooltip }
        }
      });
      activeModalCharts.push(chart1);
    }

    const ctx2 = document.querySelector("#modalChartAdvisoryPolar");
    if (ctx2) {
      const chart2 = new Chart(ctx2, {
        type: "polarArea",
        data: {
          labels: ["Seniorzy", "Niepełnosprawni", "Biznes", "Pożytek Publ.", "MKRPA"],
          datasets: [{
            data: [1, 1, 1, 1, 1],
            backgroundColor: [
              "rgba(255, 0, 127, 0.8)",
              "rgba(255, 0, 127, 0.6)",
              "rgba(255, 0, 127, 0.4)",
              "rgba(255, 0, 127, 0.5)",
              "rgba(255, 0, 127, 0.7)"
            ],
            borderColor: "#18181e",
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip },
          scales: {
            r: {
              grid: { color: "rgba(255, 255, 255, 0.05)" },
              angleLines: { color: "rgba(255, 255, 255, 0.05)" },
              ticks: { display: false }
            }
          }
        }
      });
      activeModalCharts.push(chart2);
    }
  } else if (modalId === "evidence-01") {
    const ctx1 = document.querySelector("#modalChartEvidence01");
    if (ctx1) {
      const chart1 = new Chart(ctx1, {
        type: "bar",
        data: {
          labels: ["Dzień (6-22)", "Noc (22-6)"],
          datasets: [{
            label: "Liczba zdarzeń",
            data: [241, 354],
            backgroundColor: [colors.panel, colors.red],
            borderRadius: 5,
            barThickness: 25
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip },
          scales: { x: { grid: { display: false } }, y: { grid } }
        }
      });
      activeModalCharts.push(chart1);
    }

    const ctx2 = document.querySelector("#modalChartEvidence01Pie");
    if (ctx2) {
      const chart2 = new Chart(ctx2, {
        type: "pie",
        data: {
          labels: ["Dzień (40,5%)", "Noc (59,5%)"],
          datasets: [{
            data: [241, 354],
            backgroundColor: ["#1c1c24", colors.red],
            borderColor: "#18181e",
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip }
        }
      });
      activeModalCharts.push(chart2);
    }
  } else if (modalId === "evidence-02") {
    const ctx = document.querySelector("#modalChartEvidence02");
    if (ctx) {
      const chart = new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Dzień (6-22)", "Noc (22-6)"],
          datasets: [{
            label: "Mandaty/Pouczenia",
            data: [307, 62],
            backgroundColor: [colors.green, colors.panel],
            borderRadius: 5,
            barThickness: 30
          }]
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip },
          scales: { x: { grid }, y: { grid: { display: false } } }
        }
      });
      activeModalCharts.push(chart);
    }
  } else if (modalId === "evidence-03") {
    const ctx1 = document.querySelector("#modalChartEvidence03Trend");
    if (ctx1) {
      const chart1 = new Chart(ctx1, {
        type: "line",
        data: {
          labels: ["2022", "2023", "2024", "2025"],
          datasets: [{
            label: "Wezwania",
            data: [45, 32, 22, 22],
            borderColor: colors.cyan,
            backgroundColor: "rgba(0, 240, 255, 0.08)",
            fill: true,
            tension: 0.3,
            borderWidth: 2,
            pointBackgroundColor: colors.cyanLight,
            pointRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip },
          scales: { x: { grid: { display: false } }, y: { min: 10, max: 50, grid } }
        }
      });
      activeModalCharts.push(chart1);
    }

    const ctx2 = document.querySelector("#modalChartEvidence03Space");
    if (ctx2) {
      const chart2 = new Chart(ctx2, {
        type: "doughnut",
        data: {
          labels: ["Prywatna", "Publiczna"],
          datasets: [{
            data: [13, 9],
            backgroundColor: [colors.cyan, colors.panel],
            borderColor: "#18181e",
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "68%",
          plugins: { legend: { display: false }, tooltip }
        }
      });
      activeModalCharts.push(chart2);
    }
  }
}

function initModalEngine() {
  const modalOverlay = document.querySelector("#modalOverlay");
  const modalClose = document.querySelector("#modalClose");
  const modalContent = document.querySelector("#modalContent");
  const triggerCards = document.querySelectorAll("[data-modal]");

  if (!modalOverlay || !modalClose || !modalContent) return;

  function openModal(modalId) {
    const data = modalData[modalId];
    if (!data) return;

    modalContent.innerHTML = `
      <h3>${data.title}</h3>
      <div class="modal-subtitle">${data.subtitle}</div>
      <div class="modal-body-text">
        ${data.content}
      </div>
    `;

    // Apply color-theme class to container dynamically
    const themeClass = getModalThemeClass(modalId);
    const container = modalOverlay.querySelector(".modal-container");
    container.className = "modal-container " + themeClass;

    // Ensure hud-corners exist for diegetic effect
    let corners = container.querySelector(".hud-corners");
    if (!corners) {
      corners = document.createElement("div");
      corners.className = "hud-corners";
      container.appendChild(corners);
    }

    // Ensure status indicator exists
    let status = container.querySelector(".modal-hud-status");
    if (!status) {
      status = document.createElement("div");
      status.className = "modal-hud-status";
      container.appendChild(status);
    }
    status.innerHTML = `<span>SYSTEM HUD // PROJECTING CONTEXT [${modalId.toUpperCase()}]</span>`;

    modalOverlay.classList.add("active");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // block background scroll
    modalClose.focus();

    // Trigger Chart.js render in modal after animation
    setTimeout(() => {
      renderModalCharts(modalId);
    }, 120);
  }

  function closeModal() {
    modalOverlay.classList.remove("active");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // restore scroll
    destroyModalCharts();
  }

  triggerCards.forEach(card => {
    card.addEventListener("click", () => {
      const modalId = card.getAttribute("data-modal");
      openModal(modalId);
    });

    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const modalId = card.getAttribute("data-modal");
        openModal(modalId);
      }
    });
  });

  modalClose.addEventListener("click", closeModal);
  
  modalOverlay.addEventListener("click", e => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });
}

// --- DEMOGRAPHIC SIMULATOR ---
function initDemographicSimulator() {
  const slidersContainer = document.querySelector("#weightSliders");
  const simResultPercent = document.querySelector("#simResultPercent");
  const simResultBar = document.querySelector("#simResultBar");
  const simResultDetails = document.querySelector("#simResultDetails");
  const presetRaw = document.querySelector("#presetRaw");
  const presetGus = document.querySelector("#presetGus");

  if (!slidersContainer || !simResultPercent || !simResultBar) return;

  // Real demography target shares in Krosno (estimations based on average structure)
  // Ages groups: Under 18, 18-25, 26-35, 36-50, 51-65, 65+
  const gusWeights = [1.9, 0.6, 0.5, 0.7, 1.8, 3.1];

  // Render sliders
  slidersContainer.innerHTML = ages.map((age, index) => `
    <div class="slider-group">
      <label for="weight-slider-${index}">${age.label} lat</label>
      <input type="range" id="weight-slider-${index}" class="weight-slider" min="0.1" max="3.0" step="0.1" value="1.0" aria-label="Waga dla grupy ${age.label} lat">
      <span class="weight-value" id="weight-val-${index}">1.0x</span>
    </div>
  `).join("");

  const sliders = document.querySelectorAll(".weight-slider");

  function calculateSimulation() {
    let weightedFor = 0;
    let weightedAgainst = 0;

    ages.forEach((age, index) => {
      const weight = parseFloat(sliders[index].value);
      const valSpan = document.querySelector(`#weight-val-${index}`);
      if (valSpan) valSpan.textContent = `${weight.toFixed(1)}x`;

      weightedFor += age.forVotes * weight;
      weightedAgainst += age.againstVotes * weight;
    });

    const total = weightedFor + weightedAgainst;
    const supportPercent = (weightedFor / total) * 100;

    simResultPercent.textContent = `${supportPercent.toFixed(1).replace(".", ",")}%`;
    simResultBar.style.width = `${supportPercent}%`;
    
    if (simResultDetails) {
      simResultDetails.textContent = `${Math.round(weightedFor)} za | ${Math.round(weightedAgainst)} przeciw (przeliczone głosy)`;
    }

    // Toggle preset buttons active status if they match values
    const isRaw = Array.from(sliders).every(s => parseFloat(s.value) === 1.0);
    const isGus = Array.from(sliders).every((s, idx) => parseFloat(s.value) === gusWeights[idx]);

    presetRaw.classList.toggle("active", isRaw);
    presetGus.classList.toggle("active", isGus);
  }

  sliders.forEach(slider => {
    slider.addEventListener("input", calculateSimulation);
  });

  presetRaw.addEventListener("click", () => {
    sliders.forEach(slider => {
      slider.value = 1.0;
    });
    calculateSimulation();
  });

  presetGus.addEventListener("click", () => {
    sliders.forEach((slider, index) => {
      slider.value = gusWeights[index];
    });
    calculateSimulation();
  });

  calculateSimulation();
}

// --- DISTRICT COMPARATOR ---
function initDistrictComparator() {
  const compareA = document.querySelector("#compareA");
  const compareB = document.querySelector("#compareB");
  const compareResults = document.querySelector("#compareResults");

  if (!compareA || !compareB || !compareResults) return;

  // Populate selects (we use districts array)
  const sortedNames = [...districts].map(d => d.name).sort((a,b) => a.localeCompare(b, 'pl'));
  
  sortedNames.forEach(name => {
    const optA = document.createElement("option");
    optA.value = name;
    optA.textContent = name;
    if (name === "Os. Grota Roweckiego") optA.selected = true;
    compareA.appendChild(optA);

    const optB = document.createElement("option");
    optB.value = name;
    optB.textContent = name;
    if (name === "Os. Markiewicza") optB.selected = true;
    compareB.appendChild(optB);
  });

  function updateComparison() {
    const distA = districts.find(d => d.name === compareA.value);
    const distB = districts.find(d => d.name === compareB.value);

    if (!distA || !distB) return;

    // Helper to render a row comparison
    function renderCompRow(label, valA, valB, percentA, percentB, displayA, displayB) {
      return `
        <div class="comp-row">
          <div class="comp-row-label">${label}</div>
          <div class="comp-bars">
            <span class="comp-val-a">${displayA || valA}</span>
            <div class="comp-bar-container">
              <span class="fill-a" style="width: ${percentA}%"></span>
              <span class="fill-b" style="width: ${percentB}%"></span>
            </div>
            <span class="comp-val-b">${displayB || valB}</span>
          </div>
        </div>
      `;
    }

    // Max values for normalization in comparison bar
    const maxPoints = Math.max(...districts.map(d => d.points)) || 7;
    const maxTurnout = Math.max(...districts.map(d => d.turnout)) || 10;
    const maxNoise = Math.max(...districts.map(d => d.noiseOften)) || 50;

    compareResults.innerHTML = `
      ${renderCompRow("Poparcie zakazu", `${distA.support}%`, `${distB.support}%`, distA.support / 2, distB.support / 2, formatPercent(distA.support), formatPercent(distB.support))}
      ${renderCompRow("Frekwencja lokalna", `${distA.turnout}%`, `${distB.turnout}%`, (distA.turnout / maxTurnout) * 50, (distB.turnout / maxTurnout) * 50, formatPercent(distA.turnout), formatPercent(distB.turnout))}
      ${renderCompRow("Punkty sprzedaży 22-6", distA.points, distB.points, (distA.points / maxPoints) * 50, (distB.points / maxPoints) * 50)}
      ${renderCompRow("Zakłócenia spokoju (często)", `${distA.noiseOften}%`, `${distB.noiseOften}%`, (distA.noiseOften / maxNoise) * 50, (distB.noiseOften / maxNoise) * 50, formatPercent(distA.noiseOften), formatPercent(distB.noiseOften))}
      <div class="comp-row">
        <div class="comp-row-label">Opinia Rady Dzielnicy</div>
        <div class="comp-bars" style="grid-template-columns: 1fr auto 1fr;">
          <span class="comp-val-a" style="text-align:right; font-weight:800; text-transform:uppercase; color:${distA.council === 'za' ? 'var(--green)' : 'var(--muted)'}">${distA.council}</span>
          <span class="vs-badge" style="border:none; background:var(--panel-soft)">RADA</span>
          <span class="comp-val-b" style="text-align:left; font-weight:800; text-transform:uppercase; color:${distB.council === 'za' ? 'var(--green)' : 'var(--muted)'}">${distB.council}</span>
        </div>
      </div>
    `;
  }

  compareA.addEventListener("change", updateComparison);
  compareB.addEventListener("change", updateComparison);

  updateComparison();
}

// --- DATA EXPLORER & CSV/JSON EXPORT ---
function initDataExplorer() {
  const tableBody = document.querySelector("#rawTableBody");
  const searchInput = document.querySelector("#tableSearch");
  const headers = document.querySelectorAll("#rawDataTable th.sortable");
  const exportCsv = document.querySelector("#exportCsv");
  const exportJson = document.querySelector("#exportJson");

  if (!tableBody) return;

  let sortColumn = "name";
  let sortAsc = true;

  function renderTable() {
    const query = normalize(searchInput.value.trim());
    
    // Filter
    const filtered = districts.filter(d => normalize(d.name).includes(query));

    // Sort
    filtered.sort((a, b) => {
      let valA, valB;
      if (sortColumn === "name") {
        valA = a.name;
        valB = b.name;
        return sortAsc ? valA.localeCompare(valB, 'pl') : valB.localeCompare(valA, 'pl');
      } else if (sortColumn === "za") {
        valA = a.forVotes;
        valB = b.forVotes;
      } else if (sortColumn === "pr") {
        valA = a.againstVotes;
        valB = b.againstVotes;
      } else if (sortColumn === "zaP") {
        valA = a.support;
        valB = b.support;
      } else if (sortColumn === "noise") {
        valA = a.noiseOften;
        valB = b.noiseOften;
      }

      return sortAsc ? valA - valB : valB - valA;
    });

    tableBody.innerHTML = filtered.map(d => `
      <tr>
        <td style="font-family:var(--sans); font-weight:700;">${d.name}</td>
        <td>${d.forVotes}</td>
        <td>${d.againstVotes}</td>
        <td style="color:var(--orange-light); font-weight:800;">${formatPercent(d.support)}</td>
        <td style="color:${d.noiseOften >= 38 ? 'var(--red)' : d.noiseOften >= 30 ? 'var(--amber)' : 'var(--green)'}">${formatPercent(d.noiseOften)}</td>
      </tr>
    `).join("");

    // Update header icons
    headers.forEach(header => {
      const col = header.getAttribute("data-sort");
      const icon = header.querySelector(".sort-icon");
      if (col === sortColumn) {
        icon.textContent = sortAsc ? " ▲" : " ▼";
        header.style.color = "var(--text)";
      } else {
        icon.textContent = " ⇅";
        header.style.color = "";
      }
    });
  }

  // Bind sort headers
  headers.forEach(header => {
    header.addEventListener("click", () => {
      const col = header.getAttribute("data-sort");
      if (sortColumn === col) {
        sortAsc = !sortAsc;
      } else {
        sortColumn = col;
        sortAsc = true;
      }
      renderTable();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", renderTable);
  }

  // Export CSV
  if (exportCsv) {
    exportCsv.addEventListener("click", () => {
      let csv = "Jednostka;Głosy Za;Głosy Przeciw;Poparcie (%);Zakłócenia Często (%)\r\n";
      districts.forEach(d => {
        csv += `${d.name};${d.forVotes};${d.againstVotes};${d.support.toString().replace('.', ',')};${d.noiseOften.toString().replace('.', ',')}\r\n`;
      });
      
      const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csv], { type: "text/csv;charset=utf-8;" }); // Add BOM for Excel
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.setAttribute("download", "raport_alkohol_krosno_dzielnice.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  // Export JSON
  if (exportJson) {
    exportJson.addEventListener("click", () => {
      const dataStr = JSON.stringify(districts, null, 2);
      const blob = new Blob([dataStr], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.setAttribute("download", "raport_alkohol_krosno_dzielnice.json");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  renderTable();
}

// --- LIVE TERMINAL LOGS ---
function initTerminalLogs() {
  const logBox = document.querySelector("#terminalLogs");
  if (!logBox) return;

  const phrases = [
    "Projecting HUD hologram coordinates...",
    "Active theme nodes: CYAN, MAGENTA, PURPLE...",
    "Loading President's Advisory Council opinion...",
    "Consensus matrix 5:0 - RECORD SECURED",
    "Analyzing district node parameters...",
    "GUS demographic weighting profiles: LOADED",
    "Updating demographic coefficient GUS...",
    "Syncing SPPR Krosno emergency data...",
    "SPPR: 121 calls registered, trend: declining...",
    "Evaluating link distribution error (11 business cases lost)...",
    "Refreshing correlation scatter chart...",
    "Generating CSV data exports...",
    "Waiting for user node queries..."
  ];

  let phraseIndex = 0;

  setInterval(() => {
    // Get current log lines
    const lines = Array.from(logBox.querySelectorAll(".log-line"));
    if (lines.length === 0) return;
    
    // Select phrase
    const nextPhrase = phrases[phraseIndex];
    phraseIndex = (phraseIndex + 1) % phrases.length;
    
    // Create new line element
    const newLine = document.createElement("div");
    newLine.className = "log-line blinking-text";
    newLine.innerHTML = `▸ ${nextPhrase}<span class="cursor-blink">_</span>`;
    
    // Modify previous last line to remove blinking/cursor
    const last = lines[lines.length - 1];
    if (last) {
      last.classList.remove("blinking-text");
      const cursor = last.querySelector(".cursor-blink");
      if (cursor) cursor.remove();
    }
    
    // Remove first line if count exceeds 5 to maintain clean display
    if (lines.length >= 5) {
      lines[0].remove();
    }
    
    // Append new line
    logBox.appendChild(newLine);
  }, 4000);
}

// --- COLLAPSIBLE TILES MECHANISM ---
function initCollapsibleTiles() {
  const tiles = document.querySelectorAll(".interactive-tile");
  
  tiles.forEach((tile) => {
    const toggleTile = () => {
      const isExpanded = tile.classList.contains("expanded");
      
      if (isExpanded) {
        tile.classList.remove("expanded");
        tile.setAttribute("aria-expanded", "false");
      } else {
        tile.classList.add("expanded");
        tile.setAttribute("aria-expanded", "true");
      }
    };

    tile.addEventListener("click", toggleTile);

    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleTile();
      }
    });
  });
}

// Initialize all custom additions when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  initInteractiveEffects();
  initModalEngine();
  initDemographicSimulator();
  initDistrictComparator();
  initDataExplorer();
  initTerminalLogs();
  initCollapsibleTiles();
});
