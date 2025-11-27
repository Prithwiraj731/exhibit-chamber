// Mobile nav
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
}

// Scroll to tracks
const scrollTracksBtn = document.getElementById("scrollTracks");
const tracksSection = document.getElementById("tracks");

if (scrollTracksBtn && tracksSection) {
  scrollTracksBtn.addEventListener("click", () => {
    tracksSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// Video modal
const modal = document.getElementById("videoModal");
const modalClose = document.getElementById("modalClose");
const modalIframe = document.getElementById("modalIframe");
const videoButtons = document.querySelectorAll(".open-video");

function openModal(src) {
  if (!modal || !modalIframe) return;
  // Add autoplay query
  const withAuto = src.includes("?") ? src + "&autoplay=1" : src + "?autoplay=1";
  modalIframe.src = withAuto;
  modal.classList.add("open");
}

function closeModal() {
  if (!modal || !modalIframe) return;
  modal.classList.remove("open");
  modalIframe.src = "";
}

videoButtons.forEach((btn) => {
  const src = btn.getAttribute("data-video");
  if (!src) return;
  btn.addEventListener("click", () => openModal(src));
});

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// Contact form demo
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formNote.textContent =
      "Request recorded locally (demo). For real replies, please use the YouTube contact options.";
    formNote.style.color = "#7d1f2b";
    contactForm.reset();
    setTimeout(() => {
      formNote.textContent = "";
    }, 3500);
  });
}
