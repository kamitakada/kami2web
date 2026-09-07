/**
 * Kamitakada 2-chome Town Association Website
 * Mikoshi Route Map Page Logic & Interactive Features
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initAccessibilityMode();
  initMikoshiTabs();
  initLightbox();
});

// ==========================================================================
// 1. Mobile Menu Toggle
// ==========================================================================
function initMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  if (!toggleBtn || !navMenu) return;

  const navLinks = navMenu.querySelectorAll(".nav-link");

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", !isExpanded);
    navMenu.classList.toggle("active");
    toggleBtn.innerHTML = isExpanded ? "&#9776;" : "&times;";
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.innerHTML = "&#9776;";
    });
  });
}

// ==========================================================================
// 2. Accessibility: Large Text Toggle (Synced via localStorage)
// ==========================================================================
function initAccessibilityMode() {
  const toggleBtn = document.querySelector(".btn-size-toggle");
  if (!toggleBtn) return;

  const sizeLabel = toggleBtn.querySelector(".size-label");
  
  const isLarge = localStorage.getItem("text-large") === "true";
  if (isLarge) {
    document.documentElement.classList.add("text-large");
    if (sizeLabel) sizeLabel.textContent = "文字サイズ: 大";
  }

  toggleBtn.addEventListener("click", () => {
    const willBeLarge = !document.documentElement.classList.contains("text-large");
    document.documentElement.classList.toggle("text-large", willBeLarge);
    localStorage.setItem("text-large", willBeLarge);
    
    if (sizeLabel) {
      sizeLabel.textContent = willBeLarge ? "文字サイズ: 大" : "文字サイズ: 標準";
    }
  });
}

// ==========================================================================
// 3. Tab Switcher (Child Mikoshi / Adult Mikoshi)
// ==========================================================================
function initMikoshiTabs() {
  const tabButtons = document.querySelectorAll(".mikoshi-tab-btn");
  const tabPanels = document.querySelectorAll(".mikoshi-panel");
  if (!tabButtons.length || !tabPanels.length) return;

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetPanelId = btn.getAttribute("aria-controls");
      
      // Update Tab States
      tabButtons.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", isActive ? "true" : "false");
        b.setAttribute("tabindex", isActive ? "0" : "-1");
      });

      // Update Panel States
      tabPanels.forEach(panel => {
        const isTarget = panel.id === targetPanelId;
        panel.classList.toggle("active", isTarget);
        panel.hidden = !isTarget;
      });
    });

    // Keyboard navigation between tabs (Left/Right arrows)
    btn.addEventListener("keydown", (e) => {
      let targetBtn = null;
      const btnArr = Array.from(tabButtons);
      const currentIndex = btnArr.indexOf(btn);

      if (e.key === "ArrowRight") {
        targetBtn = btnArr[(currentIndex + 1) % btnArr.length];
      } else if (e.key === "ArrowLeft") {
        targetBtn = btnArr[(currentIndex - 1 + btnArr.length) % btnArr.length];
      }

      if (targetBtn) {
        e.preventDefault();
        targetBtn.focus();
        targetBtn.click();
      }
    });
  });
}

// ==========================================================================
// 4. Interactive Lightbox (Image Zoom Preview)
// ==========================================================================
function initLightbox() {
  const lightboxOverlay = document.getElementById("lightbox-overlay");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close-btn");
  const zoomTriggers = document.querySelectorAll(".js-zoom-trigger");

  if (!lightboxOverlay || !lightboxImg) return;

  let lastActiveElement = null;

  const openLightbox = (src, alt, captionText) => {
    lastActiveElement = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "巡行地図の拡大図";
    if (lightboxCaption) {
      lightboxCaption.textContent = captionText || alt || "";
    }

    lightboxOverlay.classList.add("active");
    lightboxOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (closeBtn) {
      closeBtn.focus();
    }
  };

  const closeLightbox = () => {
    lightboxOverlay.classList.remove("active");
    lightboxOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lightboxImg.src = "";

    if (lastActiveElement && typeof lastActiveElement.focus === "function") {
      lastActiveElement.focus();
    }
  };

  zoomTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const img = trigger.querySelector("img") || trigger;
      const src = trigger.getAttribute("data-zoom-src") || img.src;
      const alt = img.alt || "巡行地図拡大";
      const caption = trigger.getAttribute("data-caption") || alt;
      openLightbox(src, alt, caption);
    });

    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger.click();
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }

  // Close on clicking outside the dialog content
  lightboxOverlay.addEventListener("click", (e) => {
    if (e.target === lightboxOverlay) {
      closeLightbox();
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightboxOverlay.classList.contains("active")) {
      closeLightbox();
    }
  });
}
