// ─── STATE ─────────────────────────────────────────────────────────────────
const state = {
  dest: null, budget: 2000, hotel: null,
  schedule: {
    day1: { morning:[], afternoon:[], evening:[] },
    day2: { morning:[], afternoon:[], evening:[] },
    day3: { morning:[], afternoon:[], evening:[] }
  },
  mapOpen: false, map: null, markers: [],
  searchQuery: '', typeFilter: 'all',
  pendingAddId: null
};

// ─── INIT ──────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  const destId = params.get('dest') || 'barcelona';
  const savedBudget = parseInt(localStorage.getItem('wandr-global-budget')) || 2000;
  const initialBudget = parseInt(params.get('budget')) || savedBudget;
  const dest = DESTINATIONS[destId];
  if (!dest) { location.href = 'index.html'; return; }

  state.dest = dest;
  state.budget = initialBudget;
  state.hotel = dest.hotels[2] || dest.hotels[0];

  initUI();
  initDate();
  renderBrowse();
  renderDays();
  renderHotelSection();
  updateBudget();
  initMap();
  loadSaved();

  document.getElementById('budget-input').value = state.budget;
  document.getElementById('budget-range').value = budgetToSlider(state.budget);
  syncRangeFill();

  document.getElementById('budget-input').addEventListener('input', e => {
    state.budget = parseFloat(e.target.value) || 0;
    document.getElementById('budget-range').value = budgetToSlider(state.budget);
    syncRangeFill(); updateBudget();
    localStorage.setItem('wandr-global-budget', state.budget);
  });
  document.getElementById('budget-range').addEventListener('input', e => {
    const b = sliderToBudget(parseInt(e.target.value));
    state.budget = b;
    document.getElementById('budget-input').value = b;
    syncRangeFill(); updateBudget();
    localStorage.setItem('wandr-global-budget', b);
  });

  document.getElementById('start-date').addEventListener('change', () => { renderDays(); updateSummary(); });
  document.getElementById('btn-map').addEventListener('click', toggleMap);
  document.getElementById('btn-generate').addEventListener('click', generatePlan);
  document.getElementById('btn-generate-2').addEventListener('click', generatePlan);
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => { if(e.target===e.currentTarget) closeModal(); });
  document.getElementById('btn-copy-link').addEventListener('click', copyLink);
  document.getElementById('btn-share').addEventListener('click', shareTrip);
  document.getElementById('btn-clear').addEventListener('click', clearSchedule);
  document.getElementById('btn-auto-sort').addEventListener('click', autoSort);
  document.getElementById('btn-print').addEventListener('click', () => generatePlan());
  document.getElementById('btn-save').addEventListener('click', saveTrip);
  document.getElementById('btn-export-csv').addEventListener('click', exportCSV);
  document.getElementById('btn-calc-planner').addEventListener('click', () => {
    const w = document.getElementById('calc-wrapper');
    w.style.display = w.style.display === 'none' ? 'block' : 'none';
  });

  document.getElementById('browse-search').addEventListener('input', e => {
    state.searchQuery = e.target.value.toLowerCase();
    renderBrowse();
  });
  document.getElementById('browse-chips').addEventListener('click', e => {
    const chip = e.target.closest('.browse-chip'); if (!chip) return;
    document.querySelectorAll('.browse-chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    state.typeFilter = chip.dataset.type;
    renderBrowse();
  });

  document.addEventListener('keydown', e => { if(e.key==='Escape') closeSlotPicker(); });
  document.addEventListener('click', e => {
    if (!e.target.closest('.slot-picker') && !e.target.closest('.btn-add-place')) closeSlotPicker();
  });

  document.getElementById('calc-keypad-planner').addEventListener('click', e => {
    const btn = e.target.closest('.calc-btn'); if(!btn) return;
    if(btn.dataset.num !== undefined) pCalcInput(btn.dataset.num);
    else if(btn.dataset.op) pCalcOp(btn.dataset.op);
    else if(btn.dataset.action) pCalcAction(btn.dataset.action);
    renderPCalc();
  });
});

function syncRangeFill() {
  const v = parseInt(document.getElementById('budget-range').value);
  document.getElementById('topbar-range-fill').style.width = (v/1000)*100 + '%';
}

// ─── UI INIT ───────────────────────────────────────────────────────────────
function initUI() {
  const d = state.dest;
  document.title = `Wandr — ${d.name}`;
  document.getElementById('dest-flag').textContent = d.flag;
  document.getElementById('dest-name').textContent = d.name;
  document.getElementById('budget-symbol').textContent = d.symbol;
  document.getElementById('sum-dest').textContent = `${d.flag} ${d.name}`;
  document.getElementById('btn-generate').style.background = d.accentColor;
  document.getElementById('btn-generate').style.boxShadow = `0 2px 8px ${d.accentColor}55`;
  document.getElementById('btn-generate-2').style.background = d.accentColor;
}

function initDate() {
  const today = new Date(); today.setDate(today.getDate() + 14);
  document.getElementById('start-date').value = today.toISOString().split('T')[0];
  updateSummary();
}

// ─── BROWSE PANEL ──────────────────────────────────────────────────────────
function renderBrowse() {
  const list = document.getElementById('browse-list');
  const scheduled = getScheduledIds();
  let attrs = state.dest.attractions;

  if (state.typeFilter !== 'all') attrs = attrs.filter(a => a.type === state.typeFilter);
  if (state.searchQuery) attrs = attrs.filter(a =>
    a.name.toLowerCase().includes(state.searchQuery) ||
    a.description.toLowerCase().includes(state.searchQuery) ||
    a.type.toLowerCase().includes(state.searchQuery)
  );

  attrs = [...attrs].sort((a,b) => {
    const aIn = scheduled.has(a.id), bIn = scheduled.has(b.id);
    if (aIn !== bIn) return aIn ? 1 : -1;
    return b.rating - a.rating;
  });

  document.getElementById('browse-count').textContent = attrs.length + ' places';
  list.innerHTML = '';

  if (!attrs.length) {
    list.innerHTML = `<div class="browse-empty"><div style="font-size:32px;margin-bottom:8px">🔍</div><div style="font-size:13px;font-weight:700;color:var(--text)">No results</div><div style="font-size:11px;color:var(--text2);margin-top:4px">Try a different search</div></div>`;
    return;
  }

  attrs.forEach(attr => {
    const inSched = scheduled.has(attr.id);
    const colors = TYPE_COLORS[attr.type] || TYPE_COLORS.activity;
    const costStr = attr.cost === 0 ? 'Free' : `${state.dest.symbol}${attr.cost}`;
    const budgetTip = state.budget > 0 && attr.cost > state.budget * 0.15 ? '⚠️' : '';

    const card = document.createElement('div');
    card.className = 'browse-card' + (inSched ? ' added' : '');
    card.innerHTML = `
      <div class="browse-card-main">
        <div class="browse-card-emoji">${attr.emoji}</div>
        <div class="browse-card-info">
          <div class="browse-card-name">${attr.name}</div>
          <div class="browse-card-meta">
            <span class="browse-card-cost">${costStr}</span>
            <span style="color:var(--text3)">·</span>
            <span>⏱ ${attr.duration}h</span>
            <span style="color:var(--text3)">·</span>
            <span style="color:var(--orange)">★ ${attr.rating}</span>
            ${budgetTip ? `<span title="High relative to budget">${budgetTip}</span>` : ''}
          </div>
          <div class="browse-card-desc">${attr.description}</div>
        </div>
      </div>
      <div class="browse-card-foot">
        <span class="browse-type-tag" style="background:${colors.bg};color:${colors.text};border-color:${colors.border}">${attr.type}</span>
        ${inSched
          ? `<span class="browse-added-tag">✓ Added</span>`
          : `<button class="btn-add-place" data-id="${attr.id}">+ Add</button>`
        }
      </div>
    `;

    if (!inSched) {
      card.querySelector('.btn-add-place').addEventListener('click', e => {
        e.stopPropagation();
        openSlotPicker(attr.id, e.currentTarget);
      });
    }

    list.appendChild(card);
  });
}

// ─── SLOT PICKER ───────────────────────────────────────────────────────────
function openSlotPicker(attrId, triggerEl) {
  state.pendingAddId = attrId;
  const picker = document.getElementById('slot-picker');
  const inner = document.getElementById('slot-picker-inner');
  const dayLabels = ['Day 1', 'Day 2', 'Day 3'];
  const dayKeys = ['day1', 'day2', 'day3'];
  const slotIcons = { morning: '🌅', afternoon: '☀️', evening: '🌙' };

  inner.innerHTML = `
    <div class="sp-title">Add to your plan</div>
    ${dayKeys.map((dk, di) => `
      <div class="sp-day">
        <div class="sp-day-label">${dayLabels[di]}</div>
        <div class="sp-slots">
          ${Object.entries(slotIcons).map(([slot, icon]) => {
            const full = state.schedule[dk][slot].length >= 3;
            return `<button class="sp-slot${full ? ' disabled' : ''}" data-day="${dk}" data-slot="${slot}" ${full ? 'disabled' : ''}>
              ${icon} ${slot.charAt(0).toUpperCase() + slot.slice(1)}
              ${full ? '<span class="sp-full">Full</span>' : ''}
            </button>`;
          }).join('')}
        </div>
      </div>
    `).join('')}
  `;

  inner.querySelectorAll('.sp-slot:not(.disabled)').forEach(btn => {
    btn.addEventListener('click', () => {
      addToSlot(state.pendingAddId, btn.dataset.day, btn.dataset.slot);
      closeSlotPicker();
    });
  });

  const rect = triggerEl.getBoundingClientRect();
  picker.style.display = 'block';
  picker.style.bottom = '';
  const spaceBelow = window.innerHeight - rect.bottom;
  if (spaceBelow > 240) {
    picker.style.top = (rect.bottom + 8) + 'px';
  } else {
    picker.style.top = Math.max(10, rect.top - 260) + 'px';
  }
  picker.style.left = Math.min(rect.left, window.innerWidth - 260) + 'px';
  requestAnimationFrame(() => picker.classList.add('open'));
}

function closeSlotPicker() {
  const picker = document.getElementById('slot-picker');
  picker.classList.remove('open');
  setTimeout(() => { if (!picker.classList.contains('open')) picker.style.display = 'none'; }, 200);
  state.pendingAddId = null;
}

function addToSlot(attrId, dayKey, slotKey) {
  const slot = state.schedule[dayKey][slotKey];
  if (slot.length >= 3) { showToast('⚠️ Slot full (max 3 items)'); return; }
  if (getScheduledIds().has(attrId)) { showToast('Already in your plan!'); return; }
  const attr = state.dest.attractions.find(a => a.id === attrId);
  if (!attr) return;
  slot.push(attr);
  const dayNum = dayKey === 'day1' ? 1 : dayKey === 'day2' ? 2 : 3;
  afterChange();
  showToast(`✅ ${attr.name} → Day ${dayNum}`);
}

// ─── PLAN DAYS ─────────────────────────────────────────────────────────────
function renderDays() {
  const container = document.getElementById('plan-days');
  container.innerHTML = '';
  const dayKeys = ['day1', 'day2', 'day3'];
  const dayLabels = ['Day 1', 'Day 2', 'Day 3'];
  const slots = [
    { key: 'morning', icon: '🌅', label: 'Morning', time: '8am – 12pm' },
    { key: 'afternoon', icon: '☀️', label: 'Afternoon', time: '12pm – 6pm' },
    { key: 'evening', icon: '🌙', label: 'Evening', time: '6pm – 10pm' }
  ];

  dayKeys.forEach((dk, di) => {
    const dayEl = document.createElement('div');
    dayEl.className = 'plan-day';
    dayEl.id = `plan-${dk}`;
    const dateStr = getDayDate(di);
    const dayTotal = Object.values(state.schedule[dk]).flat().reduce((s, a) => s + a.cost, 0);

    dayEl.innerHTML = `
      <div class="plan-day-header">
        <div class="plan-day-num">${di + 1}</div>
        <div class="plan-day-info">
          <div class="plan-day-title">${dayLabels[di]}</div>
          ${dateStr ? `<div class="plan-day-date">${dateStr}</div>` : ''}
        </div>
        <div class="plan-day-cost" id="${dk}-cost">${dayTotal > 0 ? `${state.dest.symbol}${dayTotal}` : ''}</div>
      </div>
    `;

    slots.forEach(({ key, icon, label, time }) => {
      const items = state.schedule[dk][key];
      const section = document.createElement('div');
      section.className = `plan-time-section ${key}`;

      const itemsHtml = items.length
        ? items.map(attr => `
          <div class="plan-item">
            <div class="plan-item-emoji">${attr.emoji}</div>
            <div class="plan-item-body">
              <div class="plan-item-name">${attr.name}</div>
              <div class="plan-item-meta">
                <span>${attr.cost === 0 ? '🟢 Free' : `${state.dest.symbol}${attr.cost}`}</span>
                <span>·</span>
                <span>⏱ ${attr.duration}h</span>
                <span>·</span>
                <span style="color:var(--orange)">★ ${attr.rating}</span>
              </div>
            </div>
            <button class="plan-item-remove" data-day="${dk}" data-slot="${key}" data-id="${attr.id}" title="Remove">×</button>
          </div>
        `).join('')
        : `<div class="plan-empty-slot">Tap <strong>+ Add</strong> on a place to schedule it here</div>`;

      section.innerHTML = `
        <div class="plan-time-header ${key}">
          <span class="plan-time-icon">${icon}</span>
          <span class="plan-time-label">${label}</span>
          <span class="plan-time-range">${time}</span>
          ${items.length ? `<span class="plan-time-count">${items.length}</span>` : ''}
        </div>
        <div class="plan-time-items">${itemsHtml}</div>
      `;

      dayEl.appendChild(section);
    });

    container.appendChild(dayEl);
  });

  container.querySelectorAll('.plan-item-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const { day, slot, id } = btn.dataset;
      state.schedule[day][slot] = state.schedule[day][slot].filter(a => a.id !== id);
      afterChange();
    });
  });
}

function getDayDate(offset) {
  const v = document.getElementById('start-date').value;
  if (!v) return '';
  const d = new Date(v + 'T00:00:00');
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function getScheduledIds() {
  const ids = new Set();
  Object.values(state.schedule).forEach(day => Object.values(day).forEach(slot => slot.forEach(a => ids.add(a.id))));
  return ids;
}

function afterChange() {
  renderDays();
  renderBrowse();
  renderHotelSection();
  updateBudget();
  updateSummary();
  if (state.mapOpen) updateMapMarkers();
}

// ─── HOTEL SECTION ─────────────────────────────────────────────────────────
function renderHotelSection() {
  const el = document.getElementById('plan-hotel-section');
  const d = state.dest;
  const tierMap = { luxury: '👑', mid: '⭐', budget: '💚' };

  el.innerHTML = `
    <div class="hotel-section-label">🏨 Where you'll stay</div>
    <div class="hotel-chips" id="hotel-chips">
      ${d.hotels.map(h => `
        <button class="hotel-chip ${state.hotel?.id === h.id ? 'active' : ''}" data-hotel-id="${h.id}" title="${h.description}">
          ${tierMap[h.tier] || '🏨'} ${h.name.split(' ').slice(0, 3).join(' ')}
          <span class="hotel-chip-price">${d.symbol}${h.pricePerNight}/n</span>
        </button>
      `).join('')}
    </div>
    ${state.hotel ? `
      <div class="hotel-detail-strip">
        <span class="hotel-stars">${'★'.repeat(state.hotel.stars)}</span>
        <span class="hotel-detail-text">${state.hotel.description.substring(0, 80)}…</span>
      </div>
    ` : ''}
  `;

  el.querySelectorAll('.hotel-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.hotel = d.hotels.find(h => h.id === btn.dataset.hotelId);
      afterChange();
    });
  });
}

// ─── BUDGET ────────────────────────────────────────────────────────────────
function updateBudget() {
  const d = state.dest, budget = state.budget;
  const flightCost = d.flights.mid;
  const hotelCost = (state.hotel?.pricePerNight || 0) * 2;
  const actCost = Object.values(state.schedule).flatMap(day => Object.values(day).flat()).reduce((s,a) => s + a.cost, 0);
  const foodEst = 3 * 40;
  const total = flightCost + hotelCost + actCost + foodEst;
  const pct = Math.min(100, Math.round((total / Math.max(budget, 1)) * 100));
  const remaining = budget - total;

  const arc = document.getElementById('budget-arc'), circ = 289;
  arc.style.strokeDashoffset = circ - (pct / 100) * circ;
  arc.style.stroke = pct > 90 ? '#FF453A' : pct > 70 ? '#FF9F0A' : d.accentColor;
  document.getElementById('budget-pct').textContent = pct + '%';

  document.getElementById('cost-flight').textContent = `${d.symbol}${flightCost.toLocaleString()}`;
  document.getElementById('cost-hotel').textContent = `${d.symbol}${hotelCost.toLocaleString()}`;
  document.getElementById('cost-activities').textContent = `${d.symbol}${actCost.toLocaleString()}`;
  document.getElementById('cost-food').textContent = `${d.symbol}${foodEst}`;
  document.getElementById('sum-total').textContent = `${d.symbol}${total.toLocaleString()}`;

  const rw = document.getElementById('budget-remaining-wrap');
  rw.className = 'budget-remaining ' + (remaining < 0 ? 'over' : pct > 75 ? 'warn' : 'ok');
  document.getElementById('budget-remaining-label').textContent = remaining < 0 ? 'Over budget by' : 'Remaining';
  document.getElementById('budget-remaining').textContent = `${d.symbol}${Math.abs(remaining).toLocaleString()}`;

  const bmb = document.getElementById('bmb-bar');
  if (bmb) { bmb.style.width = pct + '%'; bmb.style.background = pct > 90 ? '#FF453A' : pct > 70 ? '#FF9F0A' : d.accentColor; }
  const bmbSpent = document.getElementById('bmb-spent');
  const bmbRem = document.getElementById('bmb-remaining');
  if (bmbSpent) bmbSpent.textContent = `${d.symbol}${total.toLocaleString()} spent`;
  if (bmbRem) bmbRem.textContent = `${d.symbol}${Math.abs(remaining).toLocaleString()} ${remaining < 0 ? 'over' : 'left'}`;

  const fill = document.getElementById('plan-budget-fill');
  if (fill) { fill.style.width = pct + '%'; fill.style.background = pct > 90 ? '#FF453A' : pct > 70 ? '#FF9F0A' : d.accentColor; }
  const spEl = document.getElementById('plan-budget-spent');
  const pctEl = document.getElementById('plan-budget-pct');
  const leftEl = document.getElementById('plan-budget-left');
  if (spEl) spEl.textContent = `${d.symbol}${total.toLocaleString()} spent`;
  if (pctEl) pctEl.textContent = `${pct}% of ${d.symbol}${budget.toLocaleString()}`;
  if (leftEl) leftEl.textContent = `${d.symbol}${Math.abs(remaining).toLocaleString()} ${remaining < 0 ? 'over' : 'left'}`;

  const fi = document.getElementById('flight-info');
  if (fi) fi.innerHTML = `<div style="margin-bottom:10px;font-size:12px;color:var(--text2)">${d.flights.note}</div><div style="display:flex;flex-direction:column;gap:6px">${[['🟢 Budget',d.flights.budget,'rgba(48,209,88,0.1)','#15803D'],['🔵 Mid-range',d.flights.mid,'var(--blue-light)','var(--blue)'],['🟡 Business',d.flights.luxury,'#FFF9F0','#D97706']].map(([l,v,bg,c])=>`<div style="display:flex;justify-content:space-between;padding:7px 10px;background:${bg};border-radius:var(--r-sm)"><span style="font-size:12px;font-weight:600;color:${c}">${l}</span><span style="font-size:12px;font-weight:700;color:var(--text)">${d.symbol}${v.toLocaleString()}</span></div>`).join('')}</div>`;
}

// ─── SUMMARY ───────────────────────────────────────────────────────────────
function updateSummary() {
  const d = state.dest, startVal = document.getElementById('start-date').value;
  let datesStr = '—';
  if (startVal) {
    const s = new Date(startVal + 'T00:00:00'), e = new Date(s);
    e.setDate(e.getDate() + 2);
    datesStr = `${s.toLocaleDateString('en-US',{month:'short',day:'numeric'})} – ${e.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}`;
  }
  const allItems = Object.values(state.schedule).flatMap(day => Object.values(day).flat());
  document.getElementById('sum-dates').textContent = datesStr;
  document.getElementById('sum-hotel').textContent = state.hotel?.name || '—';
  document.getElementById('sum-attractions').textContent = `${allItems.length} planned`;
  document.getElementById('sum-time').textContent = `${allItems.reduce((s,a) => s + a.duration, 0).toFixed(1)} hrs`;
}

// ─── GENERATE ──────────────────────────────────────────────────────────────
function generatePlan() {
  const d = state.dest, budget = state.budget;
  const flightCost = d.flights.mid, remain = budget - flightCost;
  const ppn = remain * 0.3 / 2;
  const sorted = [...d.hotels].sort((a,b) => Math.abs(a.pricePerNight-ppn) - Math.abs(b.pricePerNight-ppn));
  state.hotel = sorted[0];
  ['day1','day2','day3'].forEach(dk => { state.schedule[dk] = {morning:[],afternoon:[],evening:[]}; });
  const actBudget = (budget - flightCost - (state.hotel.pricePerNight * 2)) * 0.55;
  let spent = 0;
  const available = [...d.attractions].sort((a,b) => b.rating - a.rating);
  const daySlots = [
    {day:'day1',slot:'morning'},{day:'day1',slot:'afternoon'},{day:'day1',slot:'evening'},
    {day:'day2',slot:'morning'},{day:'day2',slot:'afternoon'},{day:'day2',slot:'evening'},
    {day:'day3',slot:'morning'},{day:'day3',slot:'afternoon'},{day:'day3',slot:'evening'}
  ];
  const assigned = new Set();
  daySlots.forEach(({day,slot}) => {
    const match = available.find(a => !assigned.has(a.id) && a.bestTime === slot && spent + a.cost <= actBudget);
    const fallback = available.find(a => !assigned.has(a.id) && spent + a.cost <= actBudget);
    const pick = match || fallback;
    if (pick) { state.schedule[day][slot].push(pick); assigned.add(pick.id); spent += pick.cost; }
  });
  afterChange();
  showToast(`✨ Plan generated for ${d.name}!`);
  openModal();
}

function clearSchedule() {
  if (!confirm('Clear all items?')) return;
  ['day1','day2','day3'].forEach(dk => { state.schedule[dk] = {morning:[],afternoon:[],evening:[]}; });
  afterChange(); showToast('Schedule cleared');
}

function autoSort() {
  const allItems = Object.values(state.schedule).flatMap(d => Object.values(d).flat());
  if (!allItems.length) { showToast('Add some places first!'); return; }
  ['day1','day2','day3'].forEach(dk => { state.schedule[dk] = {morning:[],afternoon:[],evening:[]}; });
  const byTime = {morning:[], afternoon:[], evening:[]};
  allItems.forEach(a => { (byTime[a.bestTime] = byTime[a.bestTime] || []).push(a); });
  const days = ['day1','day2','day3'];
  Object.entries(byTime).forEach(([time, items]) => {
    items.forEach((item, i) => {
      const dk = days[i % 3];
      if (state.schedule[dk][time].length < 3) state.schedule[dk][time].push(item);
    });
  });
  afterChange(); showToast('✅ Sorted by best time of day!');
}

// ─── MODAL ─────────────────────────────────────────────────────────────────
function openModal() {
  const d = state.dest;
  const allItems = Object.values(state.schedule).flatMap(day => Object.values(day).flat());
  if (!allItems.length) { showToast('Add places first!'); return; }
  const fc = d.flights.mid, hc = (state.hotel?.pricePerNight || 0) * 2;
  const ac = allItems.reduce((s,a) => s + a.cost, 0), fe = 120, total = fc + hc + ac + fe;
  const startVal = document.getElementById('start-date').value;
  let datesStr = '3 days';
  if (startVal) {
    const s = new Date(startVal+'T00:00:00'), e = new Date(s);
    e.setDate(e.getDate() + 2);
    datesStr = `${s.toLocaleDateString('en-US',{month:'short',day:'numeric'})} – ${e.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}`;
  }
  const tmap = {morning:'8:00 AM', afternoon:'1:00 PM', evening:'7:00 PM'};
  const days = ['day1','day2','day3'], dlabels = ['Day 1','Day 2','Day 3'];
  document.getElementById('modal-body').innerHTML = `
    <div class="itin-hero" style="background:${d.gradient}"><div style="font-size:26px;margin-bottom:6px">${d.flag}</div><h2>${d.name} in 3 Days</h2><p>${datesStr} · ${d.country}</p></div>
    <div class="itin-meta-row">
      <div class="itin-meta"><div class="itin-meta-val">${allItems.length}</div><div class="itin-meta-label">Experiences</div></div>
      <div class="itin-meta"><div class="itin-meta-val">${allItems.reduce((s,a)=>s+a.duration,0).toFixed(0)}h</div><div class="itin-meta-label">Total time</div></div>
      <div class="itin-meta"><div class="itin-meta-val">${d.symbol}${total.toLocaleString()}</div><div class="itin-meta-label">Est. cost</div></div>
    </div>
    <div style="background:var(--bg2);border-radius:var(--r);padding:14px 16px;margin-bottom:18px">
      <div style="font-size:11px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:10px">Cost Breakdown</div>
      ${[['✈️ Flights',fc],['🏨 Hotel (2 nights)',hc],['🎯 Activities',ac],['🍽️ Food estimate',fe]].map(([l,v])=>`<div style="display:flex;justify-content:space-between;font-size:12px;padding:4px 0"><span style="color:var(--text2)">${l}</span><span style="font-weight:700">${d.symbol}${v.toLocaleString()}</span></div>`).join('')}
      <div style="border-top:1px solid var(--border);padding-top:8px;margin-top:6px;display:flex;justify-content:space-between;font-size:14px;font-weight:800"><span>Total</span><span style="color:${d.accentColor}">${d.symbol}${total.toLocaleString()}</span></div>
    </div>
    ${state.hotel ? `<div style="background:var(--bg2);border-radius:var(--r);padding:12px 14px;margin-bottom:18px;display:flex;gap:12px;align-items:center"><div style="font-size:24px">🏨</div><div><div style="font-size:12px;font-weight:700;margin-bottom:2px">${state.hotel.name}</div><div style="font-size:11px;color:var(--text2)">${'★'.repeat(state.hotel.stars)} · ${d.symbol}${state.hotel.pricePerNight}/night</div></div></div>` : ''}
    ${days.map((dk,di) => {
      const items = Object.entries(state.schedule[dk]).flatMap(([sk,arr]) => arr.map(a => ({...a, slot:sk})));
      if (!items.length) return '';
      const dc = items.reduce((s,a) => s + a.cost, 0);
      return `<div class="itin-day"><div class="itin-day-header"><div class="itin-day-num">${di+1}</div><div class="itin-day-title">${dlabels[di]}</div><div class="itin-day-cost">${d.symbol}${dc}</div></div>${items.map(a=>`<div class="itin-item"><div class="itin-item-time">${tmap[a.slot]}</div><div class="itin-item-emoji">${a.emoji}</div><div class="itin-item-body"><div class="itin-item-name">${a.name}</div><div class="itin-item-desc">${a.description.substring(0,90)}…</div><div class="itin-item-cost">${a.cost===0?'🟢 Free':`${d.symbol}${a.cost}`} · ⏱ ${a.duration}h</div></div></div>`).join('')}</div>`;
    }).join('')}
  `;
  document.getElementById('modal-overlay').classList.add('open');
}
function closeModal() { document.getElementById('modal-overlay').classList.remove('open'); }

// ─── MAP ───────────────────────────────────────────────────────────────────
function initMap() {
  const d = state.dest;
  setTimeout(() => {
    state.map = L.map('map', {zoomControl:true,attributionControl:false}).setView(d.coordinates, d.zoom);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {attribution:'©CartoDB',maxZoom:19}).addTo(state.map);
    updateMapMarkers();
  }, 100);
}

function updateMapMarkers() {
  if (!state.map) return;
  state.markers.forEach(m => state.map.removeLayer(m)); state.markers = [];
  const d = state.dest, scheduled = getScheduledIds();
  d.attractions.forEach(attr => {
    const isSched = scheduled.has(attr.id), color = isSched ? d.accentColor : '#8E8E93';
    const icon = L.divIcon({className:'',html:`<div style="background:${color};color:#fff;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,0.25);border:2px solid #fff">${attr.emoji}</div>`,iconSize:[30,30],iconAnchor:[15,15]});
    const m = L.marker(attr.coordinates, {icon}).addTo(state.map).bindPopup(`<div style="font-family:'Inter',sans-serif"><b>${attr.emoji} ${attr.name}</b><br><span style="font-size:11px;color:#666">${attr.cost===0?'Free':d.symbol+attr.cost} · ⏱ ${attr.duration}h · ★ ${attr.rating}</span></div>`);
    state.markers.push(m);
  });
  if (state.hotel) {
    const hi = L.divIcon({className:'',html:`<div style="background:#fff;border:2px solid ${d.accentColor};border-radius:8px;padding:3px 7px;font-size:10px;font-weight:700;color:${d.accentColor};box-shadow:0 2px 8px rgba(0,0,0,0.15);white-space:nowrap">🏨 ${state.hotel.name.split(' ').slice(0,2).join(' ')}</div>`,iconAnchor:[50,16]});
    state.markers.push(L.marker(state.hotel.coordinates, {icon:hi}).addTo(state.map).bindPopup(`<b>🏨 ${state.hotel.name}</b><br><span style="font-size:11px;color:#666">${'★'.repeat(state.hotel.stars)} · ${d.symbol}${state.hotel.pricePerNight}/night</span>`));
  }
}

function toggleMap() {
  state.mapOpen = !state.mapOpen;
  document.getElementById('map-panel').classList.toggle('open', state.mapOpen);
  document.getElementById('btn-map').classList.toggle('active', state.mapOpen);
  if (state.mapOpen) setTimeout(() => { state.map?.invalidateSize(); updateMapMarkers(); }, 350);
}

// ─── PERSIST ──────────────────────────────────────────────────────────────
function saveTrip() {
  localStorage.setItem('wandr-trip-'+state.dest.id, JSON.stringify({schedule:state.schedule, hotelId:state.hotel?.id, budget:state.budget}));
  showToast('💾 Trip saved!');
}
function loadSaved() {
  const saved = localStorage.getItem('wandr-trip-'+state.dest.id);
  if (!saved) return;
  try {
    const data = JSON.parse(saved);
    if (data.schedule) state.schedule = data.schedule;
    if (data.hotelId) state.hotel = state.dest.hotels.find(h => h.id === data.hotelId) || state.hotel;
    if (data.budget) { state.budget = data.budget; document.getElementById('budget-input').value = data.budget; document.getElementById('budget-range').value = budgetToSlider(data.budget); syncRangeFill(); }
    renderDays(); renderHotelSection(); renderBrowse(); updateBudget(); updateSummary();
    showToast('✅ Previous trip loaded!');
  } catch(e) {}
}
function exportCSV() {
  const d = state.dest, rows = [['Day','Time','Attraction','Type','Cost','Duration']];
  Object.entries(state.schedule).forEach(([dk,day],di) => { Object.entries(day).forEach(([sk,items]) => { items.forEach(a => rows.push([`Day ${di+1}`, sk, a.name, a.type, a.cost, a.duration+'h'])); }); });
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(rows.map(r=>r.join(',')).join('\n'));
  a.download = `wandr-${d.id}-itinerary.csv`; a.click();
}

// ─── SHARING ──────────────────────────────────────────────────────────────
function copyLink() { navigator.clipboard?.writeText(location.href).then(() => showToast('📋 Link copied!')); closeModal(); }
function shareTrip() { navigator.share ? navigator.share({title:`My ${state.dest.name} trip`,url:location.href}) : copyLink(); }

// ─── TOAST ────────────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ─── CALCULATOR ───────────────────────────────────────────────────────────
let pc = {display:'0',expr:'',op:null,first:null,new:true};
function pCalcInput(n){if(pc.new){pc.display=n;pc.new=false;}else{pc.display=pc.display==='0'?n:pc.display+n;}}
function pCalcOp(op){pc.first=parseFloat(pc.display);pc.op=op;pc.expr=pc.display+' '+{'/':'÷','*':'×','-':'−','+':'+'}[op];pc.new=true;}
function pCalcAction(a){
  if(a==='clear'){Object.assign(pc,{display:'0',expr:'',op:null,first:null,new:true});}
  else if(a==='negate'){pc.display=(-parseFloat(pc.display)).toString();}
  else if(a==='percent'){pc.display=(parseFloat(pc.display)/100).toString();}
  else if(a==='decimal'){if(pc.new){pc.display='0.';pc.new=false;}else if(!pc.display.includes('.'))pc.display+='.'; }
  else if(a==='equals'&&pc.op&&pc.first!==null){const s=parseFloat(pc.display),r=pc.op==='/'?pc.first/s:pc.op==='*'?pc.first*s:pc.op==='+'?pc.first+s:pc.first-s;pc.display=(!isFinite(r)||isNaN(r))?'Error':parseFloat(r.toFixed(8)).toString();pc.expr='';pc.op=null;pc.first=null;pc.new=true;}
}
function renderPCalc(){
  document.getElementById('calc-result-p').textContent=isNaN(parseFloat(pc.display))||pc.display==='Error'?pc.display:parseFloat(pc.display).toLocaleString('en-US',{maximumFractionDigits:8});
  document.getElementById('calc-expr-p').textContent=pc.expr;
  const ac=document.querySelector('#calc-keypad-planner .calc-btn.fn');if(ac)ac.textContent=(pc.display!=='0'||!pc.new)?'C':'AC';
}
