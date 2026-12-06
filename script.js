(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Live London Clock (Europe/London, 1s tick)
  const clockEl = document.getElementById("londonClock");
  if (clockEl) {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZoneName: "short",
    });
    const tick = () => {
      clockEl.textContent = formatter.format(new Date());
    };
    tick();
    window.setInterval(tick, 1000);
  }

  // 2. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 3. Top Scroll Progress Bar
  const progressBar = document.getElementById("scrollProgress");
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // 4. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = !mobileDrawer.hidden;
      mobileDrawer.hidden = open;
      menuToggle.setAttribute("aria-expanded", String(!open));
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 5. Magnetic Pill Buttons
  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic-wrap").forEach((wrap) => {
      const btn = wrap.querySelector(".magnetic");
      if (!btn) return;

      wrap.addEventListener("pointermove", (e) => {
        const rect = wrap.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        btn.style.transform = `translate(${(relX * 0.26).toFixed(1)}px, ${(relY * 0.34).toFixed(1)}px)`;
      });

      wrap.addEventListener("pointerleave", () => {
        btn.style.transform = "translate(0px, 0px)";
      });
    });
  }

  // 6. Scroll-Linked Reveals
  const revealEls = document.querySelectorAll(".reveal");
  if (!reducedMotion && "IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  // 7. Active Nav Highlight on Scroll
  const navLinks = Array.from(document.querySelectorAll(".nav a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => navObs.observe(s));
  }

  // 8. One-Click Email Copy
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "krish.28.naidu@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
      } catch {
        copyBtn.textContent = email;
      }
      window.setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    });
  }

  // 9. Quick Contact Mailto Composer
  const form = document.getElementById("quickContactForm");
  const formHint = document.getElementById("formHint");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName")?.value.trim() || "";
      const topic = document.getElementById("senderTopic")?.value.trim() || "Portfolio inquiry";
      const notes = document.getElementById("senderNotes")?.value.trim() || "";
      const subject = encodeURIComponent(`${topic} — from ${name}`);
      const body = encodeURIComponent(
        `Hi Krish,\n\nMy name is ${name}.\n\n${notes || topic}\n\nBest,\n${name}`
      );
      window.location.href = `mailto:krish.28.naidu@gmail.com?subject=${subject}&body=${body}`;
      if (formHint) {
        formHint.textContent = "Opening your email app...";
      }
    });
  }
})();
