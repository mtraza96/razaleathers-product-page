
// function changeImage(src) {
//   document.getElementById('mainImg').src = src;
// }

// // Size chart modal
// const sizeModal = document.getElementById("sizeModal");
// const sizeBtn = document.getElementById("sizeChartBtn");
// const closeBtns = document.querySelectorAll(".close");

// sizeBtn.onclick = () => sizeModal.style.display = "flex";
// closeBtns.forEach(btn => btn.onclick = () => btn.parentElement.parentElement.style.display = "none");
// window.onclick = e => { if (e.target.classList.contains("modal")) e.target.style.display = "none"; };
// window.onkeydown = e => { if (e.key === "Escape") document.querySelectorAll(".modal").forEach(m => m.style.display = "none"); };

// // Compare modal
// const compareModal = document.getElementById("compareModal");
// document.getElementById("compareBtn").onclick = () => compareModal.style.display = "flex";

// // Tabs
// function showTab(tabId) {
//   document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
//   document.querySelectorAll(".tab-buttons button").forEach(b => b.classList.remove("active"));
//   document.getElementById(tabId).classList.add("active");
//   event.target.classList.add("active");
// }


// main.js — enhancements: color selection, persistence, compare, pair add, modal fixes

// Helpers
const $ = (s, ctx=document) => ctx.querySelector(s);
const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));
const formatINR = n => '₹' + (''+n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

// STATE persistence
const STATE_KEY = 'razaleathers_state_v1';
let state = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
if (!state.color) state.color = null;
if (!state.size) state.size = null;

// DOM refs
const mainImg = $('#mainImg');
const colorSwatches = $$('.color-swatch');
const sizeSelect = $('#sizeSelect');
const sizeModal = $('#sizeModal');
const compareModal = $('#compareModal');
const compareBtn = $('#compareBtn');
const closeBtns = $$('.close');

// Initialize UI from state
function initState() {
  // color
  if (state.color) {
    const el = $(`.color-swatch[data-color="${state.color}"]`);
    if (el) selectColorElement(el, false);
  }
  // size
  if (state.size) {
    sizeSelect.value = state.size;
  }
}
initState();

// Color selection: click -> active, update main image, persist
colorSwatches.forEach(s => {
  s.addEventListener('click', () => {
    selectColorElement(s, true);
  });
});

function selectColorElement(el, persist=true) {
  // visual
  colorSwatches.forEach(x => x.classList.remove('selected'));
  el.classList.add('selected');

  // update main image from data-image attr if present
  const image = el.getAttribute('data-image');
  if (image) mainImg.src = image;

  // update state
  const colorName = el.dataset.color || null;
  state.color = colorName;
  if (persist) saveState();
}

// Size selection
if (sizeSelect) {
  sizeSelect.addEventListener('change', () => {
    state.size = sizeSelect.value;
    saveState();
  });
}

// Save
function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

// Compare colours: allow selecting up to 3 and show compare panel
// We'll convert the swatches inside compareModal to interactive toggles
function setupCompareModal() {
  // build the compare area (checkboxes) from the same color swatches
  const compareArea = compareModal.querySelector('.compare-swatches');
  if (!compareArea) return;
  compareArea.innerHTML = ''; // clear

  colorSwatches.forEach(s => {
    const color = s.dataset.color || 'Color';
    const bgImage = s.getAttribute('data-image') || '';
    const sw = document.createElement('label');
    sw.className = 'compare-choice';
    sw.style.display = 'inline-flex';
    sw.style.alignItems = 'center';
    sw.style.gap = '8px';
    sw.innerHTML = `
      <input type="checkbox" value="${color}">
      <span style="display:inline-block;width:28px;height:18px;border-radius:4px;background-image:url('${bgImage}');background-color:${getComputedStyle(s).backgroundColor};background-size:cover;border:1px solid #ccc;"></span>
      <span>${color}</span>
    `;
    compareArea.appendChild(sw);
  });

  // add confirm button dynamically if not present
  if (!compareModal.querySelector('.compare-confirm')) {
    const btn = document.createElement('button');
    btn.textContent = 'Compare';
    btn.className = 'btn compare-confirm';
    btn.style.marginTop = '12px';
    compareModal.querySelector('.modal-content').appendChild(btn);
    btn.addEventListener('click', () => {
      const checked = Array.from(compareArea.querySelectorAll('input:checked')).map(i => i.value);
      showColourComparison(checked);
      hideModal(compareModal);
    });
  }
}
setupCompareModal();

function showColourComparison(colors) {
  if (!colors.length) return alert('Select at least one colour to compare.');
  // simple visual compare: create a small panel under product
  let panel = $('#colour-compare-panel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'colour-compare-panel';
    panel.className = 'card';
    panel.style.margin = '16px 0';
    document.body.querySelector('main')?.appendChild(panel);
  }
  panel.innerHTML = '<h4>Colour comparison</h4><div style="display:flex;gap:12px;">' +
    colors.map(c => {
      // find swatch by name to get image or color
      const el = $(`.color-swatch[data-color="${c}"]`);
      const img = el ? el.getAttribute('data-image') : '';
      const bg = el ? getComputedStyle(el).backgroundColor : '#ddd';
      return `<div style="min-width:140px;padding:10px;background:#fff;border-radius:8px;text-align:center">
        ${img ? `<img src="${img}" style="width:100%;height:100px;object-fit:cover;border-radius:6px">` : `<div style="height:100px;background:${bg};border-radius:6px"></div>`}
        <div style="margin-top:8px">${c}</div>
      </div>`;
    }).join('') + '</div>';
}

// Pair-well Add buttons
$$('.add-pair').forEach(btn => btn.addEventListener('click', e => {
  const title = btn.dataset.title;
  const price = btn.dataset.price;
  alert(`${title} (${formatINR(price)}) added to cart (demo)`);
}));

// Modal open/close utilities
function showModal(modal) {
  modal.style.display = 'flex';
}
function hideModal(modal) {
  modal.style.display = 'none';
}
closeBtns.forEach(b => b.addEventListener('click', () => {
  const modal = b.closest('.modal');
  if (modal) hideModal(modal);
}));

// open handlers
if ($('#sizeChartBtn')) {
  $('#sizeChartBtn').addEventListener('click', () => showModal(sizeModal));
}
if (compareBtn) {
  compareBtn.addEventListener('click', () => {
    setupCompareModal(); // rebuild choices fresh
    showModal(compareModal);
  });
}

// click outside modal to close
window.addEventListener('click', e => {
  if (e.target.classList && e.target.classList.contains('modal')) {
    hideModal(e.target);
  }
});
// ESC key to close
window.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.modal').forEach(m => hideModal(m)); });

// Thumbnail quick helper (if you still use inline onclicks)
window.changeImage = (src) => { mainImg.src = src; };

// Tabs: fix (receive event param)
function showTab(tabId, ev) {
  $$('.tab-content').forEach(t => t.classList.remove('active'));
  $$('.tab-buttons button').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  if (ev && ev.currentTarget) ev.currentTarget.classList.add('active');
}
// If your buttons call showTab('desc') inline, update them to pass event: onclick="showTab('desc', event)"
