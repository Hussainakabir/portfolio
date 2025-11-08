/* =========================================
   HKB PORTFOLIO — Enhanced JS
   =========================================
   ✨ Features:
   - Theme toggle with memory
   - Smooth scroll navigation
   - Mobile menu toggle
   - Modal sample viewer
   - Scroll reveal animations
   - Mailto contact form
========================================= */

/* ---------- THEME TOGGLE ---------- */
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("hkb-theme");
if (savedTheme === "dark") {
  body.setAttribute("data-theme", "dark");
  themeToggle.textContent = "☀";
} else {
  themeToggle.textContent = "🌙";
}

themeToggle.addEventListener("click", () => {
  const isDark = body.getAttribute("data-theme") === "dark";
  if (isDark) {
    body.removeAttribute("data-theme");
    localStorage.setItem("hkb-theme", "light");
    themeToggle.textContent = "🌙";
  } else {
    body.setAttribute("data-theme", "dark");
    localStorage.setItem("hkb-theme", "dark");
    themeToggle.textContent = "☀";
  }
});

/* ---------- SMOOTH SCROLL ---------- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const targetId = link.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      closeMobileMenu();
    }
  });
});

/* ---------- MOBILE MENU ---------- */
const mobileMenu = document.getElementById("mobileMenu");
const mobileToggle = document.getElementById("mobileToggle");

function openMobileMenu() {
  mobileMenu.setAttribute("aria-hidden", "false");
}
function closeMobileMenu() {
  mobileMenu.setAttribute("aria-hidden", "true");
}

mobileToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.getAttribute("aria-hidden") === "false";
  isOpen ? closeMobileMenu() : openMobileMenu();
});

document.querySelectorAll(".mobile-link").forEach(link => {
  link.addEventListener("click", closeMobileMenu);
});

/* ---------- SERVICES MODAL ---------- */
//const modal = document.getElementById("serviceModal");
//const modalTitle = document.getElementById("modalTitle");
//const modalClose = document.getElementById("modalClose");
//const carouselImg = document.getElementById("carouselImg");
//const prevBtn = document.getElementById("prevSample");
//const nextBtn = document.getElementById("nextSample");

//const sampleData = {
  //frontend: ["raven.jpg", "samples/frontend2.jpg", "samples/frontend3.jpg"],
  //graphic: ["samples/graphic1.jpg", "samples/graphic2.jpg", "samples/graphic3.jpg"],
  //uiux: ["samples/uiux1.jpg", "samples/uiux2.jpg", "samples/uiux3.jpg"]
//};

//let currentSamples = [];
//let currentIndex = 0;

//document.querySelectorAll(".service-card").forEach(card => {
  //card.addEventListener("click", () => {
    //const key = card.dataset.service;
    //openModal(key);
  //});
//});

//function openModal(key) {
  //currentSamples = sampleData[key] || [];
  //currentIndex = 0;
  //modalTitle.textContent = key.toUpperCase() + " — Samples";
  //carouselImg.src = currentSamples[0];
  //modal.setAttribute("aria-hidden", "false");
  //modal.style.display = "flex";
//}

//function closeModal() {
  //modal.setAttribute("aria-hidden", "true");
  //modal.style.display = "none";
//}

//modalClose.addEventListener("click", closeModal);
//modal.addEventListener("click", e => {
  //if (e.target === modal) closeModal();
//});

//prevBtn.addEventListener("click", () => {
  //if (!currentSamples.length) return;
  //currentIndex = (currentIndex - 1 + currentSamples.length) % currentSamples.length;
  //carouselImg.src = currentSamples[currentIndex];
//});
//nextBtn.addEventListener("click", () => {
  //if (!currentSamples.length) return;
  //currentIndex = (currentIndex + 1) % currentSamples.length;
  //carouselImg.src = currentSamples[currentIndex];
//});

/* ---------- QUICK MESSAGE FORM ---------- */
const quickForm = document.getElementById("quickForm");
quickForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const targetEmail = "hussaina.k.bello2214@gmail.com";
  const subject = encodeURIComponent(`Quick message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
});

/* ---------- ESC CLOSE ---------- */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModal();
    closeMobileMenu();
  }
});

/* ---------- SCROLL REVEAL ANIMATION ---------- */
const revealElements = document.querySelectorAll(".reveal-up");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

revealElements.forEach(el => observer.observe(el));

/* ---------- SMALL CONSOLE NOTE ---------- */
console.log("✨ Portfolio by Hussaina Kabir Bello — modern & elegant version loaded!");
