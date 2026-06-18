/*
  Interaction settings:
  - DRAG_TO_OPEN controls how far the ribbon must move before the present opens.
  - MODAL_DELAY controls how long after opening the message appears.
*/
const DRAG_TO_OPEN = 92;
const MODAL_DELAY = 520;

const gift = document.querySelector('#gift');
const ribbonHandle = document.querySelector('#ribbonHandle');
const dragProgress = document.querySelector('#dragProgress');
const modal = document.querySelector('#messageModal');
const closeModal = document.querySelector('#closeModal');

let isDragging = false;
let startX = 0;
let opened = false;

function setProgress(distance) {
  const progress = Math.min(Math.abs(distance) / DRAG_TO_OPEN, 1);
  dragProgress.style.width = `${progress * 100}%`;
  ribbonHandle.style.transform = `translateX(calc(-50% + ${distance}px)) rotate(${distance / 8}deg)`;
}

function openGift() {
  if (opened) return;
  opened = true;
  gift.classList.add('open');
  dragProgress.style.width = '100%';
  ribbonHandle.setAttribute('aria-label', 'Present opened');
  window.setTimeout(showModal, MODAL_DELAY);
}

function resetRibbon() {
  if (opened) return;
  ribbonHandle.style.transform = 'translateX(-50%)';
  dragProgress.style.width = '0%';
}

function showModal() {
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  closeModal.focus();
}

function hideModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  ribbonHandle.focus();
}

ribbonHandle.addEventListener('pointerdown', (event) => {
  if (opened) return;
  isDragging = true;
  startX = event.clientX;
  ribbonHandle.setPointerCapture(event.pointerId);
});

ribbonHandle.addEventListener('pointermove', (event) => {
  if (!isDragging || opened) return;
  const distance = Math.max(Math.min(event.clientX - startX, DRAG_TO_OPEN), -DRAG_TO_OPEN);
  setProgress(distance);

  if (Math.abs(distance) >= DRAG_TO_OPEN) {
    isDragging = false;
    openGift();
  }
});

ribbonHandle.addEventListener('pointerup', () => {
  isDragging = false;
  resetRibbon();
});

ribbonHandle.addEventListener('pointercancel', () => {
  isDragging = false;
  resetRibbon();
});

// Reliable fallback: clicking/tapping the bow also opens the present.
ribbonHandle.addEventListener('click', () => {
  if (!opened) openGift();
});

closeModal.addEventListener('click', hideModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) hideModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('show')) {
    hideModal();
  }
});
