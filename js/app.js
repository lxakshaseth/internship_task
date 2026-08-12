/**
 * COVID-19 Global Data Dashboard - Main Application Script
 * Enhanced with Live API, Interactive Timeline Scrubber, Hero Particle Canvas,
 * Synthesized Web Audio FX, Sparklines, Country Comparison Tool, and Pro Keyboard Shortcuts.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Application State
  let currentData = { ...BASELINE_DATA };
  let isLiveMode = false;
  let activeTheme = localStorage.getItem('covid_theme') || 'crimson';
  let soundEnabled = true;
  let timelineTimer = null;
  let timelinePlaying = false;

  // Apply Theme
  document.body.setAttribute('data-theme', activeTheme);
  updateThemeSelectorUI(activeTheme);

  // Initialize Canvas & Audio
  initHeroCanvas();
  initDashboard();

  // Hide Loader after smooth delay
  setTimeout(() => {
    const loader = document.getElementById('page-loader');
    if (loader) loader.classList.add('fade-out');
  }, 400);

  // --- INITIALIZATION ---
  function initDashboard() {
    renderMainStats();
    renderTotalCasesTable(currentData.totalCases);
    renderActiveCasesTable(currentData.activeCases);
    renderGrowthChart(currentData.growthByNumber, false);
    renderSpreadGrid(currentData.spread);
    renderFatalitiesTable(currentData.fatalitiesByNumber, false);
    renderRecoveriesSection(currentData.meta.fatalities, currentData.meta.recoveries);
    renderTrendChart(currentData.trend7Days);

    setupEventListeners();
    setupScrollSpy();
    setupAOS();
    setupKeyboardShortcuts();
    setupCompareModal();
  }

  // --- AUDIO SYNTHESIZER ---
  function playUiSound(type = 'click') {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'click') {
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } else if (type === 'toggle') {
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'modal') {
        osc.frequency.setValueAtTime(350, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(700, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.12);
      }
    } catch (e) {
      // Audio context suppressed
    }
  }

  // --- HERO CANVAS PARTICLES ---
  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    });

    const numParticles = 45;
    const particles = Array.from({ length: numParticles }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 2 + 1.5
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(221, 16, 83, 0.4)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(221, 16, 83, ${0.25 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(draw);
    }
    draw();
  }

  // --- MAIN KPI STATS ---
  function renderMainStats() {
    document.getElementById('last-updated-text').innerHTML = `
      <span class="live-indicator"></span>
      Last updated: ${currentData.meta.lastUpdated}
    `;

    animateCounter('kpi-total-cases', currentData.meta.cases);
    document.getElementById('kpi-total-change').innerText = currentData.meta.casesChange;

    animateCounter('kpi-fatalities', currentData.meta.fatalities);
    document.getElementById('kpi-fatalities-change').innerText = currentData.meta.fatalitiesChange;

    animateCounter('kpi-active-cases', currentData.meta.activeCases);
  }

  // --- SECTION 2: TOTAL & ACTIVE CASES TABLES WITH SPARKLINES ---
  function renderTotalCasesTable(list) {
    const container = document.getElementById('total-cases-table');
    if (!container) return;

    container.innerHTML = list.map((item, i) => {
      const sparklineSvg = generateMiniSparkline(i);
      return `
        <div class="infographic-table-row" data-country="${item.country}">
          <div class="table-col">${item.country}</div>
          <div class="table-col-bar-container">
            <div class="table-col-bar" style="${item.style}">${formatNumber(item.value)}</div>
          </div>
          ${sparklineSvg}
          <div class="table-col-change numeral">${item.change || ''}</div>
        </div>
      `;
    }).join('');
  }

  function renderActiveCasesTable(list) {
    const container = document.getElementById('active-cases-table');
    if (!container) return;

    container.innerHTML = list.map((item, i) => {
      const sparklineSvg = generateMiniSparkline(i + 2);
      return `
        <div class="infographic-table-row" data-country="${item.country}">
          <div class="table-col">${item.country}</div>
          <div class="table-col-bar-container">
            ${item.style ? `<div class="table-col-bar" style="${item.style}">${formatNumber(item.value)}</div>` : `<div class="na-cell">N/A</div>`}
          </div>
          ${sparklineSvg}
          <div class="table-col-change numeral">${item.change || ''}</div>
        </div>
      `;
    }).join('');
  }

  function generateMiniSparkline(seed) {
    const points = [
      15 - (seed % 5),
      12 - (seed % 4),
      14 - (seed % 3),
      9 - (seed % 6),
      6 - (seed % 2),
      2
    ];
    const pathD = `M 0 ${points[0]} Q 12 ${points[1]}, 24 ${points[2]} T 48 ${points[4]} L 60 ${points[5]}`;
    return `
      <svg class="row-sparkline" viewBox="0 0 60 20">
        <path d="${pathD}" fill="none" stroke="var(--accent-color)" stroke-width="1.8" />
      </svg>
    `;
  }

  // --- SECTION 3: RECENT GROWTH CHARTS ---
  function renderGrowthChart(list, isPercent) {
    const targetId = isPercent ? 'graph-06' : 'graph-05';
    const container = document.getElementById(targetId);
    if (!container) return;

    container.innerHTML = list.map(item => `
      <div class="vertical-bar-chart-item" data-country="${item.country}">
        <div class="vertical-bar-chart-label-top numeral">${item.topValue}</div>
        <div class="vertical-bar-chart-bar-container">
          <div class="vertical-bar-chart-bar" style="${item.style}"></div>
        </div>
        <div class="vertical-bar-chart-name">${item.country}</div>
        <div class="vertical-bar-chart-label numeral">${item.subValue || ''}</div>
      </div>
    `).join('');
  }

  // --- SECTION 4: VIRUS SPREAD GRID ---
  function renderSpreadGrid(list) {
    const container = document.getElementById('spread-grid-container');
    if (!container) return;

    container.innerHTML = list.map(item => `
      <div class="infographic-grid-item" data-country="${item.country}">
        <div class="infographic-circular">
          <div class="infographic-circular-data" style="${item.style}"></div>
        </div>
        <div class="infographic-circular-caption">${item.country}</div>
        <div class="infographic-circular-caption-sub">${item.stat}</div>
      </div>
    `).join('');
  }

  // --- SECTION 5: FATALITIES TABLES ---
  function renderFatalitiesTable(list, isRate) {
    const targetId = isRate ? 'fatalities-rate-table' : 'fatalities-num-table';
    const container = document.getElementById(targetId);
    if (!container) return;

    container.innerHTML = list.map(item => `
      <div class="infographic-table-row" data-country="${item.country}">
        <div class="table-col">${item.country}</div>
        <div class="table-col-bar-container">
          <div class="table-col-bar death-bar" style="${item.style}">${isRate ? item.value : formatNumber(item.value)}</div>
        </div>
        <div class="table-col-change numeral">${item.change || ''}</div>
      </div>
    `).join('');
  }

  // --- SECTION 6: RECOVERIES SECTION ---
  function renderRecoveriesSection(fatalities, recoveries) {
    const total = fatalities + recoveries;
    const fatPct = ((fatalities / total) * 100).toFixed(1);
    const recPct = ((recoveries / total) * 100).toFixed(1);

    const fatEl = document.getElementById('rec-fatalities-val');
    const recEl = document.getElementById('rec-recoveries-val');

    if (fatEl) fatEl.innerText = formatNumber(fatalities);
    if (recEl) recEl.innerText = formatNumber(recoveries);

    const fatBar = document.getElementById('fatality-bar-fill');
    const recBar = document.getElementById('recovery-bar-fill');

    if (fatBar) fatBar.style.width = `${fatPct}%`;
    if (recBar) recBar.style.width = `${recPct}%`;

    const fatCap = document.querySelector('.comparison-chart-left .comparison-stat-caption');
    const recCap = document.querySelector('.comparison-chart-right .comparison-stat-caption');

    if (fatCap) fatCap.innerText = `Fatalities (${fatPct}%)`;
    if (recCap) recCap.innerText = `Recoveries (${recPct}%)`;
  }

  // --- SECTION 7: TREND DOT CHART & SVG LINE ---
  function renderTrendChart(trendData) {
    const container = document.getElementById('trend-dot-chart');
    const svg = document.getElementById('trend-svg-path');
    if (!container || !svg) return;

    const oldDots = container.querySelectorAll('.dot-chart-dot-col');
    oldDots.forEach(d => d.remove());

    const minCases = 5000000;
    const maxCases = 6300000;
    const usableHeight = 320;

    trendData.forEach((item, idx) => {
      const col = document.createElement('div');
      col.className = 'dot-chart-dot-col';

      const rawCases = typeof item.cases === 'number' ? item.cases : parseInt(item.cases.toString().replace(/,/g, ''), 10) || 5500000;
      const pct = Math.max(0, Math.min(1, (rawCases - minCases) / (maxCases - minCases)));
      const bottomPx = Math.round(50 + pct * (usableHeight - 50));

      const displayDate = idx === 0 ? `${item.day} May` : item.day;

      col.innerHTML = `
        <div class="dot-chart-dot" style="bottom: ${bottomPx}px;" title="${item.label}: ${formatNumber(item.cases)} (${item.newCases})"></div>
        <div class="dot-chart-name">${displayDate}</div>
      `;
      container.appendChild(col);
    });

    setTimeout(() => {
      const dots = container.querySelectorAll('.dot-chart-dot');
      const coords = [];
      const containerRect = container.getBoundingClientRect();

      dots.forEach(dot => {
        const r = dot.getBoundingClientRect();
        const x = r.left + r.width / 2 - containerRect.left;
        const y = r.top + r.height / 2 - containerRect.top;
        coords.push({ x, y });
      });

      if (coords.length > 1) {
        let pathD = `M ${coords[0].x} ${coords[0].y}`;
        for (let i = 0; i < coords.length - 1; i++) {
          const xc = (coords[i].x + coords[i + 1].x) / 2;
          const yc = (coords[i].y + coords[i + 1].y) / 2;
          pathD += ` Q ${coords[i].x} ${coords[i].y}, ${xc} ${yc}`;
        }
        pathD += ` T ${coords[coords.length - 1].x} ${coords[coords.length - 1].y}`;

        const fillD = `${pathD} L ${coords[coords.length - 1].x} ${containerRect.height - 30} L ${coords[0].x} ${containerRect.height - 30} Z`;

        svg.innerHTML = `
          <defs>
            <linearGradient id="trend-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent-color)" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="var(--accent-color)" stop-opacity="0.0"/>
            </linearGradient>
          </defs>
          <path d="${fillD}" fill="url(#trend-gradient)" stroke="none" />
          <path d="${pathD}" fill="none" stroke="var(--accent-color)" stroke-width="3" opacity="0.9" />
        `;
      }
    }, 150);
  }

  // --- EVENT LISTENERS & TOGGLES ---
  function setupEventListeners() {
    // Sound FX Toggle
    const soundBtn = document.getElementById('sound-btn');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundBtn.innerText = soundEnabled ? '🔊 Sound On' : '🔇 Muted';
        playUiSound('toggle');
      });
    }

    // Cases Toggle
    document.querySelectorAll('.toggle-cases-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        playUiSound('toggle');
        document.querySelectorAll('.toggle-cases-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const targetGraph = e.target.getAttribute('data-graph');

        if (targetGraph === 'graph-01') {
          document.getElementById('graph-01').classList.remove('invisible');
          document.getElementById('graph-02').classList.add('invisible');
        } else {
          document.getElementById('graph-02').classList.remove('invisible');
          document.getElementById('graph-01').classList.add('invisible');
        }
      });
    });

    // Growth Toggle
    document.querySelectorAll('.toggle-growth-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        playUiSound('toggle');
        document.querySelectorAll('.toggle-growth-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const targetGraph = e.target.getAttribute('data-graph');

        if (targetGraph === 'graph-05') {
          document.getElementById('graph-05').classList.remove('invisible');
          document.getElementById('graph-06').classList.add('invisible');
        } else {
          renderGrowthChart(currentData.growthByPercent, true);
          document.getElementById('graph-06').classList.remove('invisible');
          document.getElementById('graph-05').classList.add('invisible');
        }
      });
    });

    // Fatalities Toggle
    document.querySelectorAll('.toggle-fatalities-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        playUiSound('toggle');
        document.querySelectorAll('.toggle-fatalities-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const targetGraph = e.target.getAttribute('data-graph');

        if (targetGraph === 'graph-03') {
          document.getElementById('graph-03').classList.remove('invisible');
          document.getElementById('graph-04').classList.add('invisible');
        } else {
          renderFatalitiesTable(currentData.fatalitiesByRate, true);
          document.getElementById('graph-04').classList.remove('invisible');
          document.getElementById('graph-03').classList.add('invisible');
        }
      });
    });

    // Live Search Input
    const searchInput = document.getElementById('cases-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        filterTableRows('total-cases-table', query);
        filterTableRows('active-cases-table', query);
      });
    }

    // Country Detail Modal Trigger
    document.addEventListener('click', (e) => {
      const row = e.target.closest('.infographic-table-row, .vertical-bar-chart-item, .infographic-grid-item');
      if (row && row.dataset.country) {
        playUiSound('modal');
        openCountryModal(row.dataset.country);
      }
    });

    document.getElementById('modal-close-btn').addEventListener('click', () => {
      playUiSound('click');
      closeCountryModal();
    });

    // Timeline Scrubber
    const timelineSlider = document.getElementById('timeline-slider');
    const timelineLabel = document.getElementById('timeline-date-label');
    const timelinePlayBtn = document.getElementById('timeline-play-btn');

    if (timelineSlider && timelineLabel) {
      timelineSlider.addEventListener('input', (e) => {
        const idx = parseInt(e.target.value, 10);
        const item = currentData.trend7Days[idx];
        if (item) {
          timelineLabel.innerText = item.label;
          animateCounter('kpi-total-cases', item.cases);
        }
      });
    }

    if (timelinePlayBtn) {
      timelinePlayBtn.addEventListener('click', () => {
        playUiSound('click');
        if (timelinePlaying) {
          clearInterval(timelineTimer);
          timelinePlaying = false;
          timelinePlayBtn.innerText = '▶';
        } else {
          timelinePlaying = true;
          timelinePlayBtn.innerText = '⏸';
          let step = 0;
          timelineTimer = setInterval(() => {
            timelineSlider.value = step;
            timelineSlider.dispatchEvent(new Event('input'));
            step = (step + 1) % 7;
          }, 900);
        }
      });
    }

    // Copy Briefing Button
    document.getElementById('share-btn').addEventListener('click', () => {
      playUiSound('click');
      const briefingText = `📊 COVID-19 Global Data Briefing (${currentData.meta.lastUpdated})\n• Total Cases: ${formatNumber(currentData.meta.cases)} (${currentData.meta.casesChange})\n• Fatalities: ${formatNumber(currentData.meta.fatalities)} (${currentData.meta.fatalitiesChange})\n• Active Cases: ${formatNumber(currentData.meta.activeCases)}\n• Top Affected: USA, Brazil, Russia, UK, Spain`;
      navigator.clipboard.writeText(briefingText);
      showToast('Briefing copied to clipboard!');
    });

    // Slide-Over Info Pane
    const infoPane = document.getElementById('info-pane');
    const paneBackdrop = document.getElementById('pane-backdrop');

    const openInfoPane = () => {
      playUiSound('modal');
      infoPane.classList.add('open');
      paneBackdrop.classList.add('active');
    };

    document.getElementById('info-open-btn').addEventListener('click', openInfoPane);
    const sideTab = document.getElementById('info-side-tab');
    if (sideTab) sideTab.addEventListener('click', openInfoPane);

    const closePane = () => {
      playUiSound('click');
      infoPane.classList.remove('open');
      paneBackdrop.classList.remove('active');
    };

    document.getElementById('info-close-btn').addEventListener('click', closePane);
    paneBackdrop.addEventListener('click', closePane);

    // Theme Selector
    document.querySelectorAll('.theme-dot').forEach(dot => {
      dot.addEventListener('click', (e) => {
        playUiSound('toggle');
        const theme = e.target.dataset.theme;
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('covid_theme', theme);
        updateThemeSelectorUI(theme);
        renderTrendChart(currentData.trend7Days);
      });
    });

    // Live API Data Toggle
    document.getElementById('live-api-btn').addEventListener('click', toggleLiveApiData);

    // Data Export
    document.getElementById('export-btn').addEventListener('click', () => {
      playUiSound('click');
      exportDataJson();
    });
  }

  // --- SIDE-BY-SIDE COUNTRY COMPARISON MODAL ---
  function setupCompareModal() {
    const compareBtn = document.getElementById('compare-btn');
    const modalOverlay = document.getElementById('compare-modal-overlay');
    const closeBtn = document.getElementById('compare-close-btn');
    const select1 = document.getElementById('compare-c1');
    const select2 = document.getElementById('compare-c2');

    if (!compareBtn || !modalOverlay || !select1 || !select2) return;

    // Populate selects
    const countries = Object.keys(currentData.countryMeta);
    select1.innerHTML = countries.map(c => `<option value="${c}">${currentData.countryMeta[c].flag} ${currentData.countryMeta[c].name}</option>`).join('');
    select2.innerHTML = countries.map(c => `<option value="${c}">${currentData.countryMeta[c].flag} ${currentData.countryMeta[c].name}</option>`).join('');

    select1.value = 'USA';
    select2.value = 'Brz';

    const updateCompareGrid = () => {
      const c1 = select1.value;
      const c2 = select2.value;
      const m1 = currentData.countryMeta[c1];
      const m2 = currentData.countryMeta[c2];

      const item1 = currentData.totalCases.find(i => i.country === c1) || { value: 'N/A' };
      const item2 = currentData.totalCases.find(i => i.country === c2) || { value: 'N/A' };

      document.getElementById('compare-grid-results').innerHTML = `
        <div class="modal-card">
          <div class="stat-caption">${m1.flag} ${m1.name}</div>
          <div class="modal-card-val numeral">${formatNumber(item1.value)}</div>
          <div style="color:var(--text-muted); font-size:0.75rem; margin-top:4px;">Cases/Mil: ${m1.casesPerMil.toLocaleString()}</div>
        </div>
        <div class="modal-card">
          <div class="stat-caption">${m2.flag} ${m2.name}</div>
          <div class="modal-card-val numeral">${formatNumber(item2.value)}</div>
          <div style="color:var(--text-muted); font-size:0.75rem; margin-top:4px;">Cases/Mil: ${m2.casesPerMil.toLocaleString()}</div>
        </div>
        <div class="modal-card">
          <div class="stat-caption">Recovery Rate (${c1})</div>
          <div class="modal-card-val numeral" style="color:#00e676;">${m1.recRate}%</div>
        </div>
        <div class="modal-card">
          <div class="stat-caption">Recovery Rate (${c2})</div>
          <div class="modal-card-val numeral" style="color:#00e676;">${m2.recRate}%</div>
        </div>
      `;
    };

    compareBtn.addEventListener('click', () => {
      playUiSound('modal');
      updateCompareGrid();
      modalOverlay.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
      playUiSound('click');
      modalOverlay.classList.remove('active');
    });

    select1.addEventListener('change', updateCompareGrid);
    select2.addEventListener('change', updateCompareGrid);
  }

  // --- KEYBOARD SHORTCUTS ---
  function setupKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      if (e.key >= '1' && e.key <= '7') {
        const secIdx = parseInt(e.key, 10) - 1;
        const target = document.getElementById(`section-${secIdx}`);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      } else if (e.key === 's' || e.key === 'S' || e.key === '/') {
        e.preventDefault();
        const search = document.getElementById('cases-search');
        if (search) search.focus();
      } else if (e.key === 't' || e.key === 'T') {
        const themes = ['crimson', 'cyan', 'emerald', 'amber'];
        const currentTheme = document.body.getAttribute('data-theme') || 'crimson';
        const nextIdx = (themes.indexOf(currentTheme) + 1) % themes.length;
        const newTheme = themes[nextIdx];
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('covid_theme', newTheme);
        updateThemeSelectorUI(newTheme);
        renderTrendChart(currentData.trend7Days);
      } else if (e.key === 'Escape') {
        closeCountryModal();
        document.getElementById('compare-modal-overlay').classList.remove('active');
        document.getElementById('info-pane').classList.remove('open');
        document.getElementById('pane-backdrop').classList.remove('active');
      }
    });
  }

  // --- LIVE API FETCHING ENGINE ---
  async function toggleLiveApiData() {
    playUiSound('toggle');
    const btnText = document.getElementById('api-btn-text');

    if (isLiveMode) {
      isLiveMode = false;
      currentData = { ...BASELINE_DATA };
      btnText.innerText = 'Live API Data';
      initDashboard();
      showToast('Switched to Historical Baseline');
      return;
    }

    btnText.innerText = 'Fetching...';
    try {
      const globalRes = await fetch('https://disease.sh/v3/covid-19/all');
      const globalData = await globalRes.json();

      const countriesRes = await fetch('https://disease.sh/v3/covid-19/countries?sort=cases');
      const countriesData = await countriesRes.json();

      const top16 = countriesData.slice(0, 16);

      const liveTotalCases = top16.map((c, i) => ({
        country: c.countryInfo.iso2 || c.country.slice(0, 3),
        style: `width: ${Math.max(10, 100 - i * 5)}%`,
        value: c.cases.toString(),
        change: `+${c.todayCases.toLocaleString()}`
      }));

      const liveActiveCases = top16.map((c, i) => ({
        country: c.countryInfo.iso2 || c.country.slice(0, 3),
        style: `width: ${Math.max(10, 95 - i * 5)}%`,
        value: c.active.toString(),
        change: ''
      }));

      const liveFatalitiesNum = top16.map((c, i) => ({
        country: c.countryInfo.iso2 || c.country.slice(0, 3),
        style: `width: ${Math.max(10, 95 - i * 5)}%`,
        value: c.deaths.toString(),
        change: `+${c.todayDeaths.toLocaleString()}`
      }));

      currentData = {
        ...BASELINE_DATA,
        meta: {
          lastUpdated: `Live Real-Time • ${new Date().toLocaleTimeString()}`,
          cases: globalData.cases,
          casesChange: `+${globalData.todayCases.toLocaleString()}`,
          fatalities: globalData.deaths,
          fatalitiesChange: `+${globalData.todayDeaths.toLocaleString()}`,
          activeCases: globalData.active,
          recoveries: globalData.recovered
        },
        totalCases: liveTotalCases,
        activeCases: liveActiveCases,
        fatalitiesByNumber: liveFatalitiesNum
      };

      isLiveMode = true;
      btnText.innerText = 'Revert Baseline';
      initDashboard();
      showToast('Live API Data Loaded!');
    } catch (err) {
      console.error('Failed to fetch live API data:', err);
      showToast('Error loading live data');
      btnText.innerText = 'Live API Data';
    }
  }

  // --- DRILLDOWN MODAL ---
  function openCountryModal(countryCode) {
    const meta = currentData.countryMeta[countryCode] || {
      name: countryCode,
      flag: '🌐',
      pop: 'N/A',
      casesPerMil: 5000,
      recRate: 75.0
    };

    document.getElementById('modal-country-name').innerText = `${meta.flag} ${meta.name}`;

    const cItem = currentData.totalCases.find(c => c.country === countryCode);
    const totalVal = cItem ? cItem.value : 'N/A';

    document.getElementById('modal-total-cases').innerText = formatNumber(totalVal);
    document.getElementById('modal-population').innerText = meta.pop;
    document.getElementById('modal-cases-per-mil').innerText = meta.casesPerMil.toLocaleString();
    document.getElementById('modal-rec-rate').innerText = `${meta.recRate}%`;

    document.getElementById('country-modal-overlay').classList.add('active');
  }

  function closeCountryModal() {
    document.getElementById('country-modal-overlay').classList.remove('active');
  }

  // --- SEARCH FILTER & TOAST ---
  function filterTableRows(tableId, query) {
    const rows = document.querySelectorAll(`#${tableId} .infographic-table-row`);
    rows.forEach(row => {
      const country = row.dataset.country ? row.dataset.country.toLowerCase() : '';
      if (!query || country.includes(query)) {
        row.style.display = 'flex';
      } else {
        row.style.display = 'none';
      }
    });
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }

  function exportDataJson() {
    const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", jsonStr);
    downloadAnchor.setAttribute("download", `covid19_data_${isLiveMode ? 'live' : 'baseline'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Exported JSON data file!');
  }

  function setupScrollSpy() {
    const sections = document.querySelectorAll('.s_section');
    const dots = document.querySelectorAll('.nav-container-circ-container');

    window.addEventListener('scroll', () => {
      let currentIdx = 0;
      const scrollPos = window.scrollY + window.innerHeight / 3;

      sections.forEach((sec, idx) => {
        if (scrollPos >= sec.offsetTop) {
          currentIdx = idx;
        }
      });

      dots.forEach((dot, idx) => {
        if (idx === currentIdx) dot.classList.add('active');
        else dot.classList.remove('active');
      });
    });

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        playUiSound('click');
        const sectionIdx = dot.getAttribute('data-section');
        const targetSec = document.getElementById(`section-${sectionIdx}`);
        if (targetSec) targetSec.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function setupAOS() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('aos-animate');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
  }

  function animateCounter(elementId, endVal) {
    const el = document.getElementById(elementId);
    if (!el) return;

    const end = parseInt(endVal.toString().replace(/,/g, ''), 10);
    if (isNaN(end)) {
      el.innerText = endVal;
      return;
    }

    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(progress * (end - start) + start);

      el.innerText = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.innerText = end.toLocaleString();
      }
    }

    requestAnimationFrame(step);
  }

  function formatNumber(num) {
    if (!num) return '0';
    const clean = num.toString().replace(/,/g, '');
    const val = parseInt(clean, 10);
    return isNaN(val) ? num : val.toLocaleString();
  }

  function updateThemeSelectorUI(theme) {
    document.querySelectorAll('.theme-dot').forEach(dot => {
      if (dot.dataset.theme === theme) dot.classList.add('active');
      else dot.classList.remove('active');
    });
  }
});
