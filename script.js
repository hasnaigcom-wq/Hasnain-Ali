let sfxEnabled = true;
let synthEnabled = true;

const gate = document.getElementById("welcomeGate");
const enterHubBtn = document.getElementById("enterHubBtn");
const sfxToggle = document.getElementById("sfxToggle");
const synthToggle = document.getElementById("synthToggle");
const mp3Input = document.getElementById("mp3Input");
const bgAudio = document.getElementById("bgAudio");

function playTone(freq = 540, duration = 0.08) {
  if (!sfxEnabled) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.value = 0.05;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

if (enterHubBtn && gate) {
  enterHubBtn.addEventListener("click", () => {
    playTone(660, 0.12);
    gate.hidden = true;
    if (synthEnabled && bgAudio && bgAudio.src) {
      bgAudio.play().catch(() => {});
    }
  });
}

if (sfxToggle) {
  sfxToggle.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    sfxToggle.textContent = sfxEnabled ? "\uD83D\uDD0A UI SFX: ON" : "\uD83D\uDD0A UI SFX: OFF";
  });
}

if (synthToggle) {
  synthToggle.addEventListener("click", () => {
    synthEnabled = !synthEnabled;
    synthToggle.textContent = synthEnabled ? "\uD83C\uDFB9 Synthwave Goose: ON" : "\uD83C\uDFB9 Synthwave Goose: OFF";
    if (bgAudio && bgAudio.src) {
      if (synthEnabled) {
        bgAudio.play().catch(() => {});
      } else {
        bgAudio.pause();
      }
    }
  });
}

if (mp3Input && bgAudio) {
  mp3Input.addEventListener("change", (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    bgAudio.src = URL.createObjectURL(file);
    if (synthEnabled) {
      bgAudio.play().catch(() => {});
    }
  });
}

const modal = document.getElementById("detailModal");
const modalIcon = document.getElementById("modalIcon");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModal = document.getElementById("closeModal");
const modalGotIt = document.getElementById("modalGotIt");

document.querySelectorAll(".clickable").forEach((card) => {
  card.addEventListener("click", () => {
    playTone(520, 0.08);
    if (!modal) return;
    modalIcon.textContent = card.dataset.icon || "";
    modalCategory.textContent = card.dataset.category || "";
    modalTitle.textContent = card.dataset.title || "";
    modalDesc.textContent = card.dataset.desc || "";
    modal.hidden = false;
  });
});

function hideModal() {
  if (modal) modal.hidden = true;
}

if (closeModal) closeModal.addEventListener("click", hideModal);
if (modalGotIt) modalGotIt.addEventListener("click", hideModal);
if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) hideModal();
  });
}
