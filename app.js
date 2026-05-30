// --- STATE MANAGEMENT ---
const DEFAULT_STATE = {
  theme: 'vibecoding',
  title: 'IndieSuite OS',
  currency: '$',
  statusText: 'Live Payouts',
  statusDot: 'success',
  
  dailyVal: 1240,
  dailyPct: '+12.4%',
  dailyIsUp: true,
  
  weeklyVal: 8450,
  weeklyPct: '+18.7%',
  weeklyIsUp: true,
  
  monthlyVal: 32800,
  monthlyPct: '+24.1%',
  monthlyIsUp: true,
  
  barValues: [120, 240, 180, 420, 310, 590, 450],
  
  donutName1: 'United States',
  donutShare1: 60,
  donutName2: 'Europe (EU)',
  donutShare2: 25,
  donutName3: 'Asia Pacific',
  donutShare3: 15,
  
  p1Name: 'VibeDeck Pro',
  p1Conv: '4.8%',
  p1Sales: 342,
  p1Rev: 18400,
  
  p2Name: 'ShipFast Template',
  p2Conv: '3.1%',
  p2Sales: 210,
  p2Rev: 9600,
  
  p3Name: 'SaaSBoiler.js',
  p3Conv: '2.5%',
  p3Sales: 84,
  p3Rev: 4800
};

let state = { ...DEFAULT_STATE };

// Load state from local storage on startup
function loadState() {
  const savedState = localStorage.getItem('indie_brag_dashboard_state');
  if (savedState) {
    try {
      state = { ...DEFAULT_STATE, ...JSON.parse(savedState) };
    } catch (e) {
      console.error("Failed to parse saved state, using defaults.", e);
    }
  }
}

// Save state to local storage
function saveState() {
  localStorage.setItem('indie_brag_dashboard_state', JSON.stringify(state));
}

// --- DOM ELEMENTS ---
const elements = {
  themeSelect: document.getElementById('theme-select'),
  settingsTrigger: document.getElementById('settings-trigger'),
  settingsModal: document.getElementById('settings-modal'),
  modalCloseX: document.getElementById('modal-close-x'),
  modalCloseCancel: document.getElementById('modal-close-cancel'),
  modalSave: document.getElementById('modal-save'),
  modalPresetFlex: document.getElementById('modal-preset-flex'),
  
  // Displays
  displayTitle: document.getElementById('display-dashboard-title'),
  displayStatusText: document.getElementById('display-status-text'),
  statusDot: document.querySelector('.status-dot'),
  
  displayDaily: document.getElementById('display-stat-daily'),
  displayDailyTrend: document.getElementById('display-daily-trend'),
  displayDailyPct: document.getElementById('display-daily-pct'),
  displayDailySubtext: document.getElementById('display-daily-subtext'),
  
  displayWeekly: document.getElementById('display-stat-weekly'),
  displayWeeklyTrend: document.getElementById('display-weekly-trend'),
  displayWeeklyPct: document.getElementById('display-weekly-pct'),
  displayWeeklySubtext: document.getElementById('display-weekly-subtext'),
  
  displayMonthly: document.getElementById('display-stat-monthly'),
  displayMonthlyTrend: document.getElementById('display-monthly-trend'),
  displayMonthlyPct: document.getElementById('display-monthly-pct'),
  displayMonthlySubtext: document.getElementById('display-monthly-subtext'),
  
  barContainer: document.getElementById('bar-chart-container'),
  
  donutSeg1: document.getElementById('donut-seg-1'),
  donutSeg2: document.getElementById('donut-seg-2'),
  donutSeg3: document.getElementById('donut-seg-3'),
  donutTotalUsers: document.getElementById('donut-total-users'),
  donutLbl1: document.getElementById('donut-lbl-1'),
  donutLbl2: document.getElementById('donut-lbl-2'),
  donutLbl3: document.getElementById('donut-lbl-3'),
  donutVal1: document.getElementById('donut-val-1'),
  donutVal2: document.getElementById('donut-val-2'),
  donutVal3: document.getElementById('donut-val-3'),
  
  productTableBody: document.getElementById('product-table-body'),
  
  // Form Inputs
  inputTitle: document.getElementById('input-dashboard-title'),
  inputCurrency: document.getElementById('input-currency'),
  inputStatusText: document.getElementById('input-status-text'),
  inputStatusDot: document.getElementById('input-status-dot'),
  
  inputDailyVal: document.getElementById('input-daily-val'),
  inputDailyPct: document.getElementById('input-daily-pct'),
  
  inputWeeklyVal: document.getElementById('input-weekly-val'),
  inputWeeklyPct: document.getElementById('input-weekly-pct'),
  
  inputMonthlyVal: document.getElementById('input-monthly-val'),
  inputMonthlyPct: document.getElementById('input-monthly-pct'),
  
  donutName1: document.getElementById('donut-name-1'),
  donutShare1: document.getElementById('donut-share-1'),
  donutName2: document.getElementById('donut-name-2'),
  donutShare2: document.getElementById('donut-share-2'),
  donutName3: document.getElementById('donut-name-3'),
  donutShare3: document.getElementById('donut-share-3'),
  
  p1Name: document.getElementById('p1-name'),
  p1Conv: document.getElementById('p1-conv'),
  p1Sales: document.getElementById('p1-sales'),
  p1Rev: document.getElementById('p1-rev'),
  
  p2Name: document.getElementById('p2-name'),
  p2Conv: document.getElementById('p2-conv'),
  p2Sales: document.getElementById('p2-sales'),
  p2Rev: document.getElementById('p2-rev'),
  
  p3Name: document.getElementById('p3-name'),
  p3Conv: document.getElementById('p3-conv'),
  p3Sales: document.getElementById('p3-sales'),
  p3Rev: document.getElementById('p3-rev')
};

// --- RENDER FUNCTIONS ---

// Helper to format currencies neatly (e.g. 32800 -> $32,800)
function formatCurrency(val) {
  const parsed = parseFloat(val);
  if (isNaN(parsed)) return `${state.currency}0`;
  return `${state.currency}${parsed.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

function updateThemeClasses() {
  document.body.className = '';
  document.body.classList.add(`theme-${state.theme}`);
  elements.themeSelect.value = state.theme;
}

function renderUI() {
  // Update header titles & badges
  elements.displayTitle.textContent = state.title;
  elements.displayStatusText.textContent = state.statusText;
  
  if (state.statusDot === 'success') {
    elements.statusDot.style.background = 'var(--success-color)';
    elements.statusDot.style.boxShadow = '0 0 8px var(--success-glow)';
  } else {
    elements.statusDot.style.background = 'var(--accent-solid)';
    elements.statusDot.style.boxShadow = '0 0 8px var(--accent-glow)';
  }
  
  // Render main stats
  elements.displayDaily.textContent = formatCurrency(state.dailyVal);
  elements.displayDailyPct.textContent = state.dailyPct;
  setTrendClass(elements.displayDailyTrend, state.dailyPct);
  
  elements.displayWeekly.textContent = formatCurrency(state.weeklyVal);
  elements.displayWeeklyPct.textContent = state.weeklyPct;
  setTrendClass(elements.displayWeeklyTrend, state.weeklyPct);
  
  elements.displayMonthly.textContent = formatCurrency(state.monthlyVal);
  elements.displayMonthlyPct.textContent = state.monthlyPct;
  setTrendClass(elements.displayMonthlyTrend, state.monthlyPct);
  
  // Render 7-day Bar chart
  renderBarChart();
  
  // Render Donut chart
  renderDonutChart();
  
  // Render Table
  renderProductTable();
}

function setTrendClass(badgeEl, pctString) {
  const cleanPct = pctString.trim();
  badgeEl.className = 'stat-badge-trend';
  
  // Update the SVG indicator based on trend sign
  if (cleanPct.startsWith('-')) {
    badgeEl.classList.add('trend-down');
    badgeEl.innerHTML = `
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
      <span>${cleanPct}</span>
    `;
  } else {
    badgeEl.classList.add('trend-up');
    badgeEl.innerHTML = `
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
      <span>${cleanPct.startsWith('+') ? cleanPct : '+' + cleanPct}</span>
    `;
  }
}

function renderBarChart() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  // Save reference to the grid overlay
  const gridOverlay = elements.barContainer.querySelector('.chart-grid-lines');
  
  // Remove all child elements (columns) except grid lines
  Array.from(elements.barContainer.children).forEach(child => {
    if (child !== gridOverlay) {
      elements.barContainer.removeChild(child);
    }
  });
  
  const maxVal = Math.max(...state.barValues, 100);
  
  days.forEach((day, index) => {
    const val = state.barValues[index] || 0;
    const heightPercent = Math.min(Math.max((val / maxVal) * 90, 5), 90); // keep between 5% and 90%
    
    const colDiv = document.createElement('div');
    colDiv.className = 'chart-column';
    
    colDiv.innerHTML = `
      <div class="bar-wrapper">
        <div class="bar-fill" style="height: ${heightPercent}%;" data-tooltip="${formatCurrency(val)}"></div>
      </div>
      <span class="bar-label">${day}</span>
    `;
    elements.barContainer.appendChild(colDiv);
  });
}

function renderDonutChart() {
  let s1 = parseFloat(state.donutShare1) || 0;
  let s2 = parseFloat(state.donutShare2) || 0;
  let s3 = parseFloat(state.donutShare3) || 0;
  
  const total = s1 + s2 + s3;
  if (total === 0) {
    s1 = 100; s2 = 0; s3 = 0;
  } else if (Math.abs(total - 100) > 0.1) {
    // Normalize to 100 if user input something else
    s1 = Math.round((s1 / total) * 100);
    s2 = Math.round((s2 / total) * 100);
    s3 = 100 - s1 - s2;
  }
  
  elements.donutTotalUsers.textContent = `100%`;
  
  // Math: circumference is 100.
  // segment 1: dasharray="s1 rest", offset="0"
  elements.donutSeg1.setAttribute('stroke-dasharray', `${s1} ${100 - s1}`);
  elements.donutSeg1.setAttribute('stroke-dashoffset', '0');
  
  // segment 2: dasharray="s2 rest", offset="-s1"
  elements.donutSeg2.setAttribute('stroke-dasharray', `${s2} ${100 - s2}`);
  elements.donutSeg2.setAttribute('stroke-dashoffset', `-${s1}`);
  
  // segment 3: dasharray="s3 rest", offset="-(s1 + s2)"
  elements.donutSeg3.setAttribute('stroke-dasharray', `${s3} ${100 - s3}`);
  elements.donutSeg3.setAttribute('stroke-dashoffset', `-${s1 + s2}`);
  
  // Labels & legends
  elements.donutLbl1.textContent = state.donutName1;
  elements.donutVal1.textContent = `${s1}%`;
  
  elements.donutLbl2.textContent = state.donutName2;
  elements.donutVal2.textContent = `${s2}%`;
  
  elements.donutLbl3.textContent = state.donutName3;
  elements.donutVal3.textContent = `${s3}%`;
}

function renderProductTable() {
  const p1Initial = state.p1Name ? state.p1Name.substring(0, 2).toUpperCase() : 'VP';
  const p2Initial = state.p2Name ? state.p2Name.substring(0, 2).toUpperCase() : 'ST';
  const p3Initial = state.p3Name ? state.p3Name.substring(0, 2).toUpperCase() : 'SB';
  
  elements.productTableBody.innerHTML = `
    <tr>
      <td>
        <div class="product-info-cell">
          <div class="product-avatar">${p1Initial}</div>
          <span class="product-name">${state.p1Name}</span>
        </div>
      </td>
      <td><span class="p-pill p-active">Active</span></td>
      <td class="txt-bold">${state.p1Conv}</td>
      <td>${state.p1Sales}</td>
      <td class="txt-bold">${formatCurrency(state.p1Rev)}</td>
    </tr>
    <tr>
      <td>
        <div class="product-info-cell">
          <div class="product-avatar">${p2Initial}</div>
          <span class="product-name">${state.p2Name}</span>
        </div>
      </td>
      <td><span class="p-pill p-active">Active</span></td>
      <td class="txt-bold">${state.p2Conv}</td>
      <td>${state.p2Sales}</td>
      <td class="txt-bold">${formatCurrency(state.p2Rev)}</td>
    </tr>
    <tr>
      <td>
        <div class="product-info-cell">
          <div class="product-avatar">${p3Initial}</div>
          <span class="product-name">${state.p3Name}</span>
        </div>
      </td>
      <td><span class="p-pill p-pending">Pending</span></td>
      <td class="txt-bold">${state.p3Conv}</td>
      <td>${state.p3Sales}</td>
      <td class="txt-bold">${formatCurrency(state.p3Rev)}</td>
    </tr>
  `;
}

// --- CONFIG MODAL & INPUT POPULATING ---

function openSettingsModal() {
  // Populate form with current state
  elements.inputTitle.value = state.title;
  elements.inputCurrency.value = state.currency;
  elements.inputStatusText.value = state.statusText;
  elements.inputStatusDot.value = state.statusDot;
  
  elements.inputDailyVal.value = state.dailyVal;
  elements.inputDailyPct.value = state.dailyPct;
  
  elements.inputWeeklyVal.value = state.weeklyVal;
  elements.inputWeeklyPct.value = state.weeklyPct;
  
  elements.inputMonthlyVal.value = state.monthlyVal;
  elements.inputMonthlyPct.value = state.monthlyPct;
  
  for (let i = 0; i < 7; i++) {
    const input = document.getElementById(`bar-v-${i}`);
    if (input) input.value = state.barValues[i] || 0;
  }
  
  elements.donutName1.value = state.donutName1;
  elements.donutShare1.value = state.donutShare1;
  elements.donutName2.value = state.donutName2;
  elements.donutShare2.value = state.donutShare2;
  elements.donutName3.value = state.donutName3;
  elements.donutShare3.value = state.donutShare3;
  
  elements.p1Name.value = state.p1Name;
  elements.p1Conv.value = state.p1Conv;
  elements.p1Sales.value = state.p1Sales;
  elements.p1Rev.value = state.p1Rev;
  
  elements.p2Name.value = state.p2Name;
  elements.p2Conv.value = state.p2Conv;
  elements.p2Sales.value = state.p2Sales;
  elements.p2Rev.value = state.p2Rev;
  
  elements.p3Name.value = state.p3Name;
  elements.p3Conv.value = state.p3Conv;
  elements.p3Sales.value = state.p3Sales;
  elements.p3Rev.value = state.p3Rev;
  
  elements.settingsModal.classList.add('active');
}

function closeSettingsModal() {
  elements.settingsModal.classList.remove('active');
}

function saveSettingsFromForm() {
  state.title = elements.inputTitle.value;
  state.currency = elements.inputCurrency.value;
  state.statusText = elements.inputStatusText.value;
  state.statusDot = elements.inputStatusDot.value;
  
  state.dailyVal = parseFloat(elements.inputDailyVal.value) || 0;
  state.dailyPct = elements.inputDailyPct.value;
  
  state.weeklyVal = parseFloat(elements.inputWeeklyVal.value) || 0;
  state.weeklyPct = elements.inputWeeklyPct.value;
  
  state.monthlyVal = parseFloat(elements.inputMonthlyVal.value) || 0;
  state.monthlyPct = elements.inputMonthlyPct.value;
  
  for (let i = 0; i < 7; i++) {
    const input = document.getElementById(`bar-v-${i}`);
    if (input) state.barValues[i] = parseFloat(input.value) || 0;
  }
  
  state.donutName1 = elements.donutName1.value;
  state.donutShare1 = parseFloat(elements.donutShare1.value) || 0;
  state.donutName2 = elements.donutName2.value;
  state.donutShare2 = parseFloat(elements.donutShare2.value) || 0;
  state.donutName3 = elements.donutName3.value;
  state.donutShare3 = parseFloat(elements.donutShare3.value) || 0;
  
  state.p1Name = elements.p1Name.value;
  state.p1Conv = elements.p1Conv.value;
  state.p1Sales = parseInt(elements.p1Sales.value) || 0;
  state.p1Rev = parseFloat(elements.p1Rev.value) || 0;
  
  state.p2Name = elements.p2Name.value;
  state.p2Conv = elements.p2Conv.value;
  state.p2Sales = parseInt(elements.p2Sales.value) || 0;
  state.p2Rev = parseFloat(elements.p2Rev.value) || 0;
  
  state.p3Name = elements.p3Name.value;
  state.p3Conv = elements.p3Conv.value;
  state.p3Sales = parseInt(elements.p3Sales.value) || 0;
  state.p3Rev = parseFloat(elements.p3Rev.value) || 0;
  
  saveState();
  renderUI();
  closeSettingsModal();
}

// --- ⚡ THE FLEX BRAG GENERATOR ⚡ ---
const RICH_PRODUCTS = [
  { name: 'Shipped.ly AI', conv: '6.4%', salesMultiplier: 1.8 },
  { name: 'VibeFlow Premium', conv: '5.2%', salesMultiplier: 1.5 },
  { name: 'PromptDecker Pro', conv: '7.8%', salesMultiplier: 2.2 },
  { name: 'FormSpark.io', conv: '4.9%', salesMultiplier: 1.3 },
  { name: 'VoiceNotes Pro', conv: '8.1%', salesMultiplier: 2.5 },
  { name: 'AutoSaaS Kit', conv: '5.7%', salesMultiplier: 1.7 }
];

const RICH_TITLES = [
  'SoloUnicorn Inc.',
  'HyperGrowth Suite',
  'VibeCapital OS',
  'Nexus SaaS Hub',
  'Matrix Core Labs',
  'Summit Ventures'
];

const RICH_STATUSES = [
  'Direct Payouts Active',
  'Stripe Connection 100%',
  'Audited Revenue Sync',
  'Instant Settled Feed'
];

const DONUT_GROUPS = [
  { n1: 'USA & Canada', n2: 'Europe (EU/UK)', n3: 'Rest of World' },
  { n1: 'Direct Traffic', n2: 'Organic Search', n3: 'Social Referrals' },
  { n1: 'Desktop Web Users', n2: 'iOS Native App', n3: 'Android Client' }
];

function generateFlexPreset() {
  // Generate random successful title and status
  const title = RICH_TITLES[Math.floor(Math.random() * RICH_TITLES.length)];
  const status = RICH_STATUSES[Math.floor(Math.random() * RICH_STATUSES.length)];
  
  // High Daily Income
  const daily = Math.floor(2500 + Math.random() * 6500); // 2,500 - 9,000
  const dailyTrend = `+${(15 + Math.random() * 45).toFixed(1)}%`;
  
  // Weekly aligned around 6-7x daily with variance
  const weekly = Math.floor(daily * (6.2 + Math.random() * 1.5));
  const weeklyTrend = `+${(25 + Math.random() * 60).toFixed(1)}%`;
  
  // Monthly aligned around 4x weekly
  const monthly = Math.floor(weekly * (3.8 + Math.random() * 0.8));
  const monthlyTrend = `+${(35 + Math.random() * 95).toFixed(1)}%`;
  
  // Create 7 random gorgeous bar chart heights (high success daily values)
  const bars = [];
  for (let i = 0; i < 7; i++) {
    // Weekend boost or random daily spikes
    const dayMult = (i === 5 || i === 6) ? (1.2 + Math.random() * 0.5) : (0.7 + Math.random() * 0.6);
    bars.push(Math.floor(daily * dayMult));
  }
  
  // Product setups
  const shuffledProducts = [...RICH_PRODUCTS].sort(() => 0.5 - Math.random());
  
  const p1 = shuffledProducts[0];
  const p1Sales = Math.floor(450 + Math.random() * 400);
  const p1Rev = Math.floor(p1Sales * (45 + Math.random() * 30));
  
  const p2 = shuffledProducts[1];
  const p2Sales = Math.floor(250 + Math.random() * 200);
  const p2Rev = Math.floor(p2Sales * (30 + Math.random() * 20));
  
  const p3 = shuffledProducts[2];
  const p3Sales = Math.floor(100 + Math.random() * 120);
  const p3Rev = Math.floor(p3Sales * (20 + Math.random() * 15));
  
  // Audience segment setup
  const dGroup = DONUT_GROUPS[Math.floor(Math.random() * DONUT_GROUPS.length)];
  const sh1 = Math.floor(52 + Math.random() * 18); // 52 - 70%
  const sh2 = Math.floor(18 + Math.random() * 12); // 18 - 30%
  const sh3 = 100 - sh1 - sh2;
  
  // Update state values
  state.title = title;
  state.statusText = status;
  state.dailyVal = daily;
  state.dailyPct = dailyTrend;
  state.weeklyVal = weekly;
  state.weeklyPct = weeklyTrend;
  state.monthlyVal = monthly;
  state.monthlyPct = monthlyTrend;
  state.barValues = bars;
  
  state.donutName1 = dGroup.n1;
  state.donutShare1 = sh1;
  state.donutName2 = dGroup.n2;
  state.donutShare2 = sh2;
  state.donutName3 = dGroup.n3;
  state.donutShare3 = sh3;
  
  state.p1Name = p1.name;
  state.p1Conv = p1.conv;
  state.p1Sales = p1Sales;
  state.p1Rev = p1Rev;
  
  state.p2Name = p2.name;
  state.p2Conv = p2.conv;
  state.p2Sales = p2Sales;
  state.p2Rev = p2Rev;
  
  state.p3Name = p3.name;
  state.p3Conv = p3.conv;
  state.p3Sales = p3Sales;
  state.p3Rev = p3Rev;
  
  // Immediately save and re-render open forms & visual panels
  saveState();
  renderUI();
  
  // Trigger form refreshing so inputs show generated values right away
  openSettingsModal();
}

// --- EVENT LISTENERS ---

// Theme selection switcher
elements.themeSelect.addEventListener('change', (e) => {
  state.theme = e.target.value;
  saveState();
  updateThemeClasses();
});

// Modal actions
elements.settingsTrigger.addEventListener('click', openSettingsModal);
elements.modalCloseX.addEventListener('click', closeSettingsModal);
elements.modalCloseCancel.addEventListener('click', closeSettingsModal);
elements.modalSave.addEventListener('click', saveSettingsFromForm);
elements.modalPresetFlex.addEventListener('click', generateFlexPreset);

// Close modal when clicking on the blurred overlay background directly
elements.settingsModal.addEventListener('click', (e) => {
  if (e.target === elements.settingsModal) {
    closeSettingsModal();
  }
});

// Keyboard shortcuts (Escape key to exit modal)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && elements.settingsModal.classList.contains('active')) {
    closeSettingsModal();
  }
});

// --- INITIAL LOAD ---
function init() {
  loadState();
  updateThemeClasses();
  renderUI();
}

init();
