/* ==========================================================================

   Origbo David — Image-Matched Editorial Portfolio Script (script.js)

   Handles Live Clock, Theme Persistence, Sticky Nav/Scroll-Spy, Mobile Drawer,

   Custom Cursor, 3D Tilt, Category Filter, 3-Slide Showcases, FAQ & Mailto

   ========================================================================== */



(function () {

  "use strict";



  // 1. Live Local Clock (HH:MM:SS AM/PM)

  const clockEl = document.getElementById("liveClock");

  function refreshClock() {

    if (!clockEl) return;

    const now = new Date();

    clockEl.textContent = now.toLocaleTimeString("en-US", {

      hour: "2-digit",

      minute: "2-digit",

      second: "2-digit",

      hour12: true,

    });

  }

  refreshClock();

  setInterval(refreshClock, 1000);



  // 2. Persistent Light / Dark Theme

  const rootEl = document.documentElement;

  const themeToggle = document.getElementById("themeToggle");

  const themeIcon = document.getElementById("themeIcon");

  const STORAGE_THEME_KEY = "origbo_david_theme";



  function setTheme(mode) {

    rootEl.setAttribute("data-theme", mode);

    localStorage.setItem(STORAGE_THEME_KEY, mode);

    if (themeIcon) {

      themeIcon.innerHTML = mode === "dark" ? "&#9728;" : "&#9790;";

    }

  }



  const savedMode = localStorage.getItem(STORAGE_THEME_KEY);

  setTheme(savedMode === "dark" ? "dark" : "light");



  if (themeToggle) {

    themeToggle.addEventListener("click", () => {

      const current = rootEl.getAttribute("data-theme");

      setTheme(current === "dark" ? "light" : "dark");

    });

  }



  // 3. Sticky Navbar, Mobile Drawer & Scroll-Spy Active Link

  const headerEl = document.getElementById("siteHeader");

  const hamburgerBtn = document.getElementById("hamburgerBtn");

  const drawerClose = document.getElementById("drawerClose");

  const mobileDrawer = document.getElementById("mobileDrawer");

  const drawerBackdrop = document.getElementById("drawerBackdrop");

  const drawerLinks = document.querySelectorAll(".mobile-nav-link, .mobile-cta");

  const navLinks = document.querySelectorAll(".nav-link");

  const pageSections = document.querySelectorAll("main section[id]");



  function toggleDrawer(isOpen) {

    if (!mobileDrawer || !drawerBackdrop || !hamburgerBtn) return;

    mobileDrawer.classList.toggle("open", isOpen);

    drawerBackdrop.classList.toggle("open", isOpen);

    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));

    drawerBackdrop.setAttribute("aria-hidden", String(!isOpen));

    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));

  }



  if (hamburgerBtn) hamburgerBtn.addEventListener("click", () => toggleDrawer(true));

  if (drawerClose) drawerClose.addEventListener("click", () => toggleDrawer(false));

  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

  drawerLinks.forEach((link) => {

    link.addEventListener("click", () => toggleDrawer(false));

  });



  function handleScroll() {

    if (headerEl) {

      headerEl.classList.toggle("is-scrolled", window.scrollY > 10);

    }



    const scrollPosition = window.scrollY + 140;

    let activeSection = "home";



    pageSections.forEach((sec) => {

      const top = sec.offsetTop;

      const height = sec.offsetHeight;

      if (scrollPosition >= top && scrollPosition < top + height) {

        activeSection = sec.getAttribute("id");

      }

    });



    navLinks.forEach((link) => {

      link.classList.toggle("active", link.dataset.section === activeSection);

    });

  }



  window.addEventListener("scroll", handleScroll, { passive: true });

  handleScroll();



  // 4. Custom Circle Cursor + Magnetic Pull on Desktop

  const cursorDot = document.getElementById("cursorDot");

  const cursorRing = document.getElementById("cursorRing");

  const cursorLabel = document.getElementById("cursorLabel");

  const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;



  if (isDesktopPointer && cursorDot && cursorRing) {

    document.body.classList.add("cursor-enabled");

    let targetX = window.innerWidth / 2;

    let targetY = window.innerHeight / 2;

    let currentX = targetX;

    let currentY = targetY;



    window.addEventListener(

      "mousemove",

      (e) => {

        targetX = e.clientX;

        targetY = e.clientY;

        cursorDot.style.left = `${targetX}px`;

        cursorDot.style.top = `${targetY}px`;

      },

      { passive: true }

    );



    function stepCursor() {

      currentX += (targetX - currentX) * 0.16;

      currentY += (targetY - currentY) * 0.16;

      cursorRing.style.left = `${currentX}px`;

      cursorRing.style.top = `${currentY}px`;

      requestAnimationFrame(stepCursor);

    }

    stepCursor();



    document.querySelectorAll("[data-cursor]").forEach((el) => {

      el.addEventListener("mouseenter", () => {

        const text = el.getAttribute("data-cursor") || "";

        if (cursorLabel) cursorLabel.textContent = text;

        cursorRing.classList.add("expanded");

      });

      el.addEventListener("mouseleave", () => {

        cursorRing.classList.remove("expanded");

        if (cursorLabel) cursorLabel.textContent = "";

      });

    });



    document.querySelectorAll(".magnetic").forEach((el) => {

      el.addEventListener("mousemove", (e) => {

        const rect = el.getBoundingClientRect();

        const dx = e.clientX - (rect.left + rect.width / 2);

        const dy = e.clientY - (rect.top + rect.height / 2);

        el.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;

      });

      el.addEventListener("mouseleave", () => {

        el.style.transform = "";

      });

    });

  }



  // 5. Subtle 3D Card Tilt

  document.querySelectorAll(".tilt-card").forEach((card) => {

    card.addEventListener("mousemove", (e) => {

      if (!isDesktopPointer) return;

      const rect = card.getBoundingClientRect();

      const px = (e.clientX - rect.left) / rect.width - 0.5;

      const py = (e.clientY - rect.top) / rect.height - 0.5;

      const rotY = (px * 7).toFixed(2);

      const rotX = (-py * 7).toFixed(2);

      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    });

    card.addEventListener("mouseleave", () => {

      card.style.transform = "";

    });

  });



  // 6. Project Category Filter Buttons

  const filterBtns = document.querySelectorAll(".filter-btn");

  const projectRows = document.querySelectorAll(".project-row");



  filterBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

      const selected = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove("active"));

      btn.classList.add("active");



      projectRows.forEach((row) => {

        const cat = row.dataset.category;

        const show = selected === "all" || cat === selected;

        row.classList.toggle("filtered-out", !show);

      });

    });

  });



  // 7. 3-Slide Image Showcase Per Project Card + Card Navigation & "Request Similar Build"

  document.querySelectorAll(".slide-showcase").forEach((box) => {

    const slides = box.querySelectorAll(".slide-img");

    const dots = box.querySelectorAll(".s-dot");

    const counter = box.querySelector(".slide-counter");

    const prevBtn = box.querySelector(".prev-slide");

    const nextBtn = box.querySelector(".next-slide");

    let activeIdx = 0;



    function showSlide(nextIdx) {

      activeIdx = (nextIdx + slides.length) % slides.length;

      slides.forEach((img, idx) => img.classList.toggle("active", idx === activeIdx));

      dots.forEach((dot, idx) => dot.classList.toggle("active", idx === activeIdx));

      if (counter) {

        counter.textContent = `${activeIdx + 1} / ${slides.length}`;

      }

    }



    if (prevBtn) {

      prevBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        showSlide(activeIdx - 1);

      });

    }



    if (nextBtn) {

      nextBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        showSlide(activeIdx + 1);

      });

    }

  });



  const subjectField = document.getElementById("projectSubject");

  const messageField = document.getElementById("projectMessage");



  projectRows.forEach((row) => {

    const url = row.dataset.url;

    const title = row.dataset.title;



    row.addEventListener("click", (e) => {

      if (e.target.closest("a, button")) return;

      if (url) {

        window.open(url, "_blank", "noopener,noreferrer");

      }

    });



    const similarBtn = row.querySelector(".request-similar-btn");

    if (similarBtn) {

      similarBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        if (subjectField) {

          subjectField.value = `Similar Build: ${title}`;

        }

        if (messageField && !messageField.value.trim()) {

          messageField.value = `Hi Origbo David, I would like to request a build similar to "${title}".`;

        }

        const contactEl = document.getElementById("contact");

        if (contactEl) {

          contactEl.scrollIntoView({ behavior: "smooth" });

        }

        if (subjectField) {

          subjectField.focus();

        }

      });

    }

  });



  // 8. FAQ Accordion (+ / -)

  document.querySelectorAll(".faq-item").forEach((item) => {

    const trigger = item.querySelector(".faq-question");

    const icon = item.querySelector(".faq-icon");

    if (!trigger) return;



    trigger.addEventListener("click", () => {

      const openNow = item.classList.contains("open");

      item.classList.toggle("open", !openNow);

      trigger.setAttribute("aria-expanded", String(!openNow));

      if (icon) {

        icon.innerHTML = !openNow ? "&minus;" : "+";

      }

    });

  });



  // 9. IntersectionObserver Scroll Reveal

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const io = new IntersectionObserver(

      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            io.unobserve(entry.target);

          }

        });

      },

      { threshold: 0.12 }

    );

    revealItems.forEach((el) => io.observe(el));

  } else {

    revealItems.forEach((el) => el.classList.add("is-visible"));

  }



  // 10. Contact Form -> Mailto Composer to origbodavid1234@gmail.com

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

      e.preventDefault();

      const name = document.getElementById("senderName")?.value.trim() || "";

      const email = document.getElementById("senderEmail")?.value.trim() || "";

      const subject =

        document.getElementById("projectSubject")?.value.trim() ||

        "Portfolio Inquiry for Origbo David";

      const message = document.getElementById("projectMessage")?.value.trim() || "";



      const body = [

        `Name: ${name}`,

        `Email: ${email}`,

        "",

        "Message:",

        message,

      ].join("\n");



      const mailto = `mailto:origbodavid1234@gmail.com?subject=${encodeURIComponent(

        subject

      )}&body=${encodeURIComponent(body)}`;



      window.location.href = mailto;

    });

  }



  // 11. Dynamic Copyright Year

  const yearSpan = document.getElementById("yearSpan");

  if (yearSpan) {

    yearSpan.textContent = String(new Date().getFullYear());

  }

})();