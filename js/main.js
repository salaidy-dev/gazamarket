const nav = document.querySelector(".nav-bar");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 10);
});

const navbarCollapse = document.querySelector(".navbar-collapse");
navbarCollapse.style.transformOrigin = "top center";

navbarCollapse.addEventListener("show.bs.collapse", () => {
  navbarCollapse.style.animation = "navSlideDown 0.3s cubic-bezier(0.25, 0.8, 0.25, 1) forwards";
});
navbarCollapse.addEventListener("hide.bs.collapse", () => {
  navbarCollapse.style.animation = "navSlideUp 0.25s cubic-bezier(0.4, 0, 1, 1) forwards";
});

document.querySelectorAll(".region-toggle").forEach((toggle) => {
  toggle.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    const subMenu = this.nextElementSibling;
    const arrow   = this.querySelector(".arrow");
    const isOpen  = subMenu.classList.contains("sub-open");

    closeAllSubMenus();

    if (!isOpen) {
      subMenu.classList.add("sub-open");
      subMenu.style.maxHeight = subMenu.scrollHeight + "px";
      subMenu.style.opacity   = "1";
      arrow.style.transform   = "rotate(90deg)";
    }
  });
});

document.addEventListener("click", closeAllSubMenus);

function closeAllSubMenus() {
  document.querySelectorAll(".sub-menu").forEach((menu) => {
    menu.classList.remove("sub-open");
    menu.style.maxHeight = "0";
    menu.style.opacity   = "0";
  });
  document.querySelectorAll(".arrow").forEach((a) => {
    a.style.transform = "rotate(0deg)";
  });
}

const themeBtn = document.querySelector(".theme-btn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const icon = themeBtn.querySelector(
    document.body.classList.contains("dark-mode") ? ".icon-night" : ".icon-day"
  );
  icon.style.transition = "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)";
  icon.style.transform  = "rotate(20deg) scale(1.3)";
  setTimeout(() => { icon.style.transform = ""; }, 300);
});

// ── Lang Switcher ──────────────────────────────────────────────
const langSwitcher = document.querySelector(".lang-switcher");
const selectedLang = document.querySelector(".selected-lang");
const langDropdown = document.querySelector(".lang-dropdown");

// Guard: bail out if the lang switcher isn't on this page
if (langSwitcher && selectedLang && langDropdown) {
  langDropdown.style.transition      = "opacity 0.2s ease, transform 0.2s cubic-bezier(0.25, 0.8, 0.25, 1)";
  langDropdown.style.transformOrigin = "top right";

  selectedLang.addEventListener("click", (e) => {
    e.stopPropagation();
    const isActive = langSwitcher.classList.toggle("active");
    langDropdown.style.opacity   = isActive ? "1" : "0";
    langDropdown.style.transform = isActive ? "scaleY(1)" : "scaleY(0.85)";
  });

  document.addEventListener("click", () => {
    langSwitcher.classList.remove("active");
    langDropdown.style.opacity   = "0";
    langDropdown.style.transform = "scaleY(0.85)";
  });

  document.querySelectorAll(".lang-dropdown li").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      const img = item.querySelector("img").src;
      selectedLang.innerHTML = `<img src="${img}" alt="">`;
      langSwitcher.classList.remove("active");
      langDropdown.style.opacity   = "0";
      langDropdown.style.transform = "scaleY(0.85)";
    });
  });
}
// ──────────────────────────────────────────────────────────────

document.querySelectorAll(".region-card-header").forEach((header) => {
  header.addEventListener("click", function () {
    const card   = this.closest(".region-card");
    const isOpen = card.classList.contains("open");
    document.querySelectorAll(".region-card").forEach((c) => c.classList.remove("open"));
    if (!isOpen) card.classList.add("open");
  });
});

let selectedArea       = null;
let selectedRegionName = null;

document.querySelectorAll(".region-tag").forEach((tag) => {
  tag.addEventListener("click", function (e) {
    e.stopPropagation();
    document.querySelectorAll(".region-tag").forEach((t) => t.classList.remove("selected"));
    this.classList.add("selected");

    selectedArea       = this.dataset.area;
    selectedRegionName = this.dataset.regionName;

    document.getElementById("selectedRegionValue").textContent = `${selectedArea} — ${selectedRegionName}`;
    document.getElementById("selectedRegionDisplay").classList.add("visible");
  });
});

document.getElementById("startBtn").addEventListener("click", function () {
  if (!selectedArea) {
    this.classList.remove("shake");
    void this.offsetWidth;
    this.classList.add("shake");
    this.addEventListener("animationend", () => this.classList.remove("shake"), { once: true });
    return;
  }
  console.log("Selected:", selectedArea, selectedRegionName);
  alert(`تم اختيار: ${selectedArea} — ${selectedRegionName}`);
});

document.addEventListener('DOMContentLoaded', function () {

  // ===== 1. Language Direction =====
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', function () {
      const lang = this.dataset.lang;
      const modalContent = document.querySelector('.addition-modal-content');
      const arrows = document.querySelectorAll('.addition-option-arrow');

      if (lang === 'ar') {
        modalContent.classList.add('rtl');
        arrows.forEach(a => a.classList.replace('fa-chevron-right', 'fa-chevron-left'));
      } else {
        modalContent.classList.remove('rtl');
        arrows.forEach(a => a.classList.replace('fa-chevron-left', 'fa-chevron-right'));
      }
    });
  });

  // ===== 2. Option Click Actions =====
  document.querySelectorAll('.addition-option').forEach(option => {
    option.addEventListener('click', function () {
      const action = this.dataset.action;
      const modal = bootstrap.Modal.getInstance(document.getElementById('additionModal'));
      modal.hide();

      if (action === 'add-price') {
        console.log('Open add price form');
        // افتح الفورم تبع إضافة سعر
      } else if (action === 'suggest-product') {
        console.log('Open suggest product form');
        // افتح فورم اقتراح منتج
      } else if (action === 'add-listing') {
        console.log('Open marketplace listing form');
        // افتح فورم إعلان
      }
    });
  });

  // ===== 3. Modal Open Animation =====
  document.getElementById('additionModal').addEventListener('shown.bs.modal', function () {
    const elements = document.querySelectorAll('.addition-option, .addition-note');

    elements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(12px)';
      el.style.transition = `opacity 0.25s ease ${i * 0.07}s, transform 0.25s ease ${i * 0.07}s`;

      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 10);
    });
  });

});