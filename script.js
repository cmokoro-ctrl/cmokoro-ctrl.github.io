/* =========================================================
   Portfolio site script — vanilla JS, no dependencies.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Dark mode toggle ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const THEME_KEY = "portfolio-theme";

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
  }

  // 1. Respect a saved choice, 2. fall back to system preference.
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    applyTheme(saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const isDark = root.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      navToggle.classList.toggle("open");
      mobileMenu.classList.toggle("open");
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navToggle.classList.remove("open");
        mobileMenu.classList.remove("open");
      });
    });
  }

  /* ---------- Active nav link on scroll ---------- */
  const sections = Array.from(document.querySelectorAll("main section[id], main#top"));
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  function updateActiveLink() {
    let current = sections.length ? sections[0].id : "";
    sections.forEach(function (sec) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom > 120) current = sec.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  /* ---------- Scroll-reveal animation ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Role rotator ----------
     Edit this list to match your own focus areas / target roles. */
  const ROLES = ["Data Scientist", "Data Analyst", "M.S. Data Science Candidate", "SQL & Python Developer"];
  const roleEl = document.getElementById("role-text");
  if (roleEl) {
    let roleIndex = 0;
    let charIndex = ROLES[0].length;
    let deleting = false;

    function tick() {
      const word = ROLES[roleIndex];
      if (!deleting) {
        charIndex++;
        if (charIndex > word.length) {
          deleting = true;
          setTimeout(tick, 1400); // pause before deleting
          return;
        }
      } else {
        charIndex--;
        if (charIndex < 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % ROLES.length;
          charIndex = 0;
        }
      }
      roleEl.textContent = word.slice(0, charIndex);
      setTimeout(tick, deleting ? 40 : 70);
    }

    // start the loop after the initial pause
    charIndex = ROLES[0].length;
    setTimeout(function () {
      deleting = true;
      tick();
    }, 1800);
  }

  /* ---------- Copy email to clipboard ---------- */
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      const email = "cmokoro4@gmail.com"; // keep this in sync with the email shown in index.html
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          flashCopied(copyBtn);
        }).catch(function () {
          window.location.href = "mailto:" + email;
        });
      } else {
        window.location.href = "mailto:" + email;
      }
    });
  }

  function flashCopied(btn) {
    const original = btn.title;
    btn.title = "Copied!";
    btn.style.borderColor = "var(--accent)";
    btn.style.color = "var(--accent)";
    setTimeout(function () {
      btn.title = original;
      btn.style.borderColor = "";
      btn.style.color = "";
    }, 1500);
  }

  /* ---------- Back-to-top button ---------- */
  const backTop = document.getElementById("back-top");
  if (backTop) {
    window.addEventListener("scroll", function () {
      backTop.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
