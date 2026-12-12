/**
 * Kamitakada 2-chome Town Association Website
 * Logic & Interactive Features
 */

// ==========================================================================
// 1. Annual Events Data Registry
// ==========================================================================
const EVENTS_DATA = [
  {
    id: "event-meeting-may",
    dateText: "5月",
    month: 5,
    day: 11,
    title: "定期総会",
    location: "健幸プラザ",
    category: "meeting",
    categoryLabel: "総会",
    season: "spring-summer",
    image: "./soukai.webp",
    imageAlt: "上高田二丁目町会の定期総会",
    imageWidth: 1024,
    imageHeight: 768,
    desc: "新年度のスタートとなる定期総会を行います。"
  },
  {
    id: "event-radio-july",
    dateText: "7月",
    month: 7,
    day: 21,
    title: "なつやすみラジオ体操",
    location: "上高田二丁目公園",
    category: "sports",
    categoryLabel: "健康・子供",
    season: "spring-summer",
    image: "./radio_taiso.webp",
    imageAlt: "上高田二丁目公園でのなつやすみラジオ体操",
    imageWidth: 1024,
    imageHeight: 771,
    desc: "子どもたちの夏の定番。元気に朝をスタートするコミュニティ行事です。保護者の皆様やシニア世代も大歓迎です。"
  },
  {
    id: "event-festival-sept",
    dateText: "9月",
    month: 9,
    day: 12,
    title: "二丁目祭り",
    location: "二丁目町内（宮入は上高田氷川神社）",
    category: "festival",
    categoryLabel: "お祭り・伝統",
    season: "spring-summer",
    image: "./mikoshi.webp",
    imageAlt: "二丁目祭りの神輿渡御",
    desc: "30m以上の行列になる「子ども神輿・山車」が町内を巡行します。クライマックスは上高田五町会の神輿が合流する華やかな「宵宮巡行」です。伝統と活気が溢れる二丁目最大のイベントです。"
  },
  {
    id: "event-elderly-sept",
    dateText: "9月",
    month: 9,
    day: 14,
    title: "敬老事業",
    location: "町内対象者宅",
    category: "meeting",
    categoryLabel: "福祉・敬老",
    season: "spring-summer",
    desc: "健康長寿を祝い、9月の敬老の日までに町内の高齢者の皆様へ心を込めて“お祝い品”をお届けします。"
  },
  {
    id: "event-festival-oct",
    dateText: "10月",
    month: 10,
    day: 24,
    title: "上高田地区まつり",
    location: "上高田二丁目公園",
    category: "festival",
    categoryLabel: "お祭り・地域",
    season: "autumn-winter",
    image: "./chiku_matsuri.webp",
    imageAlt: "上高田二丁目公園での上高田地区まつり",
    imageWidth: 768,
    imageHeight: 1024,
    desc: "地域が一体となって盛り上がる、秋の大きなお祭りです。模擬店や催し物が目白押しです。"
  },
  {
    id: "event-mochi-nov",
    dateText: "11月",
    month: 11,
    day: 30,
    title: "もちつき大会",
    location: "健幸プラザ横",
    category: "festival",
    categoryLabel: "お祭り・伝統",
    season: "autumn-winter",
    image: "./mochitsuki.webp",
    imageAlt: "健幸プラザ横でのもちつき大会",
    imageWidth: 1024,
    imageHeight: 771,
    desc: "4つの臼で100kgのもち米をつき、餡子ときな粉のからみ餅（約700パック）を町会員の皆様に配布する大好評の伝統行事です。"
  },
  {
    id: "event-patrol-dec",
    dateText: "12月",
    month: 12,
    day: 25,
    title: "歳末特別警戒パトロール",
    location: "町内全域",
    category: "safety",
    categoryLabel: "防犯・夜警",
    season: "autumn-winter",
    image: "./patrol.webp",
    imageAlt: "上高田二丁目での歳末特別警戒パトロール",
    imageWidth: 768,
    imageHeight: 1024,
    desc: "年末の地域の安全を守るため、夜警（夜回り活動）を実施し、「火の用心」の声とともに新しい年を迎える準備をします。"
  },
  {
    id: "event-safety-march",
    dateText: "3月",
    month: 3,
    day: 1,
    title: "防災フェスタ",
    location: "上高田二丁目公園",
    category: "safety",
    categoryLabel: "防災・安全",
    season: "autumn-winter",
    image: "./bosai_festa.webp",
    imageAlt: "上高田二丁目公園での防災フェスタ初期消火訓練",
    imageWidth: 930,
    imageHeight: 771,
    desc: "身近な公園で、いざという時の備えや行動を体験しながら楽しく学べる防災イベントです。初期消火訓練や煙体験ハウスなどがあります。"
  },
  {
    id: "event-delivery-march",
    dateText: "3月",
    month: 3,
    day: 14,
    title: "年度末配付物配達事業",
    location: "町会員宅",
    category: "meeting",
    categoryLabel: "会員サービス",
    season: "autumn-winter",
    desc: "日頃の集団回収・資源リサイクル活動等へのご協力に感謝を込めて、町会員の皆様の玄関先へ感謝品をお届けします。"
  }
];

// Successive Presidents list is statically defined in HTML

// ==========================================================================
// 2. Initialization & Dom Load
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileMenu();
  initAccessibilityMode();
  initEventCalendar();
  initScrollAnimations();
});

// ==========================================================================
// 3. Header Scroll Effect & Intersection Observer for Active Nav Links
// ==========================================================================
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Smooth scroll links highlighting
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section, header");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 120)) {
        current = section.getAttribute("id") || "";
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

  // Scroll to top when clicking links that target the fixed header
  const headerLinks = document.querySelectorAll('a[href="#header"]');
  headerLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  });
}

// Mobile Menu Toggle
function initMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", !isExpanded);
    navMenu.classList.toggle("active");
    
    // Toggle hamburger icon between ☰ and ✕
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
// 4. Accessibility: Large Text Toggle
// ==========================================================================
function initAccessibilityMode() {
  const toggleBtn = document.querySelector(".btn-size-toggle");
  const sizeLabel = toggleBtn.querySelector(".size-label");
  
  // Check localStorage for preferred state
  const isLarge = localStorage.getItem("text-large") === "true";
  if (isLarge) {
    document.documentElement.classList.add("text-large");
    sizeLabel.textContent = "文字サイズ: 大";
  }

  toggleBtn.addEventListener("click", () => {
    const willBeLarge = !document.documentElement.classList.contains("text-large");
    document.documentElement.classList.toggle("text-large", willBeLarge);
    localStorage.setItem("text-large", willBeLarge);
    
    sizeLabel.textContent = willBeLarge ? "文字サイズ: 大" : "文字サイズ: 標準";
  });
}

// ==========================================================================
// 5. Signature Feature: Next Event Auto-Calculator
// ==========================================================================
// ==========================================================================
// 7. Event Calendar Filters & Cards Rendering
// ==========================================================================
function initEventCalendar() {
  const grid = document.getElementById("events-grid");
  if (!grid) return;

  renderEventCards();

  function renderEventCards() {
    grid.innerHTML = "";

    EVENTS_DATA.forEach(event => {
      const card = document.createElement("div");
      card.className = `event-card cat-${event.category}`;

      const imageHtml = event.image
        ? `<img class="event-card-img" src="${event.image}" alt="${event.imageAlt || event.title}" width="${event.imageWidth || 1000}" height="${event.imageHeight || 897}" loading="lazy">`
        : "";

      card.innerHTML = `
        ${imageHtml}
        <div class="event-card-body">
          <div class="event-date-badge">
            <span>${event.dateText}</span>
          </div>
          <h3 class="event-title">${event.title}</h3>
          <p class="event-excerpt">${event.desc}</p>
          <div class="event-footer">
            <div class="event-loc">
              <span>${event.location}</span>
            </div>
          </div>
        </div>
      `;

      grid.appendChild(card);
    });
  }
}

// ==========================================================================
// 10. Simple Scroll Reveal Animation
// ==========================================================================
function initScrollAnimations() {
  const elements = document.querySelectorAll("section > .container, .hero-card, .notice-board, .event-card, .safety-measure-card, .join-price-card");
  
  // Apply initial hidden styles
  elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  elements.forEach(el => observer.observe(el));
}
