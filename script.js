      (function () {
        "use strict";
        var root = document.documentElement;
        root.classList.add("js");
        var reduced = !!(
          window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        );
        var themeToggle = document.getElementById("themeToggle");
        var themeMeta = document.querySelector('meta[name="theme-color"]');
        var stored = localStorage.getItem("theme");
        if (stored === "light" || stored === "dark") {
          root.setAttribute("data-theme", stored);
        }
        if (themeMeta) {
          themeMeta.setAttribute(
            "content",
            root.getAttribute("data-theme") === "light" ? "#ffffff" : "#09090b",
          );
        }
        function updateLabel() {
          var cur = root.getAttribute("data-theme");
          var next = cur === "dark" ? "light" : "dark";
          themeToggle.setAttribute("aria-label", "Switch to " + next + " mode");
        }
        updateLabel();
        var iconSpin = 0;
        themeToggle.addEventListener("click", function () {
          var cur = root.getAttribute("data-theme");
          var next = cur === "dark" ? "light" : "dark";
          root.setAttribute("data-theme", next);
          localStorage.setItem("theme", next);
          if (themeMeta) {
            themeMeta.setAttribute(
              "content",
              next === "light" ? "#ffffff" : "#09090b",
            );
          }
          iconSpin += 180;
          themeToggle.querySelectorAll(".icon").forEach(function (i) {
            i.style.transform = "rotate(" + iconSpin + "deg)";
          });
          updateLabel();
        });

        var navToggle = document.getElementById("navToggle");
        var navRight = document.getElementById("navLinks");
        navToggle.addEventListener("click", function () {
          var open = navRight.classList.toggle("open");
          navToggle.setAttribute("aria-expanded", open ? "true" : "false");
          navToggle.setAttribute(
            "aria-label",
            open ? "Close menu" : "Open menu",
          );
        });
        navRight.querySelectorAll(".nav-links a").forEach(function (l) {
          l.addEventListener("click", function () {
            navRight.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.setAttribute("aria-label", "Open menu");
          });
        });

        var copyBtn = document.getElementById("copyEmail");
        var copyLabel = document.getElementById("copyEmailLabel");
        if (copyBtn) {
          var original = copyLabel.textContent;
          var email = copyBtn.getAttribute("data-email");
          copyBtn.addEventListener("click", function () {
            function done() {
              copyLabel.textContent = "Copied: " + email;
              setTimeout(function () {
                copyLabel.textContent = original;
              }, 1800);
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard
                .writeText(email)
                .then(done)
                .catch(function () {
                  window.location.href = "mailto:" + email;
                });
            } else {
              window.location.href = "mailto:" + email;
            }
          });
        }

        /* ---- master CV viewer ---- */
        var cvDialog = document.getElementById("cvDialog");
        var cvClose = cvDialog.querySelector(".cv-close");
        var cvReturnFocus = null;
        function openCv(dialogTrigger) {
          cvReturnFocus = dialogTrigger;
          cvDialog.classList.add("open");
          document.body.classList.add("modal-open");
          cvDialog.setAttribute("aria-hidden", "false");
          cvDialog.querySelector(".cv-sheet").scrollTop = 0;
          cvClose.focus();
        }
        function closeCv() {
          cvDialog.classList.remove("open");
          document.body.classList.remove("modal-open");
          cvDialog.setAttribute("aria-hidden", "true");
          if (cvReturnFocus) {
            cvReturnFocus.focus();
            cvReturnFocus = null;
          }
        }
        document.querySelectorAll("[data-open-cv]").forEach(function (trigger) {
          trigger.addEventListener("click", function () {
            openCv(trigger);
          });
        });
        cvClose.addEventListener("click", closeCv);
        cvDialog.addEventListener("click", function (e) {
          if (e.target === cvDialog) closeCv();
        });
        document.addEventListener("keydown", function (e) {
          if (!cvDialog.classList.contains("open")) return;
          if (e.key === "Escape") {
            closeCv();
          } else if (e.key === "Tab") {
            var f = cvDialog.querySelectorAll("button, a[href]");
            var first = f[0];
            var last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        });

        /* ---- scroll reveal ---- */
        var revealEls = document.querySelectorAll(
          ".skill-card, .project-tile, .cred-card, .case-study, .timeline-item, .edu-item, .evidence-card",
        );
        if ("IntersectionObserver" in window && !reduced) {
          revealEls.forEach(function (el) {
            el.classList.add("reveal");
            var pos = el.parentNode
              ? Array.prototype.indexOf.call(el.parentNode.children, el)
              : 0;
            el.style.transitionDelay =
              (el.classList.contains("case-study")
                ? 0
                : Math.min(pos % 6, 5) * 35) + "ms";
          });
          var revealObs = new IntersectionObserver(
            function (entries) {
              entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                en.target.classList.add("in-view");
                setTimeout(function () {
                  en.target.style.transitionDelay = "";
                }, 900);
                revealObs.unobserve(en.target);
              });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
          );
          revealEls.forEach(function (el) {
            revealObs.observe(el);
          });
        }

        /* ---- nav scrollspy ---- */
        var navBySection = {};
        document.querySelectorAll(".nav-links a").forEach(function (a) {
          navBySection[a.getAttribute("href").slice(1)] = a;
        });
        if ("IntersectionObserver" in window) {
          var spyObs = new IntersectionObserver(
            function (entries) {
              entries.forEach(function (en) {
                var link = navBySection[en.target.id];
                if (!link || !en.isIntersecting) return;
                document
                  .querySelectorAll(".nav-links a.active")
                  .forEach(function (a) {
                    a.classList.remove("active");
                    a.removeAttribute("aria-current");
                  });
                link.classList.add("active");
                link.setAttribute("aria-current", "true");
              });
            },
            { rootMargin: "-35% 0px -55% 0px" },
          );
          [
            "about",
            "skills",
            "projects",
            "credentials",
            "experience",
            "contact",
          ].forEach(function (id) {
            var s = document.getElementById(id);
            if (s) spyObs.observe(s);
          });
        }

        /* ---- scroll effects: progress bar, header depth, back-to-top ---- */
        var progressBar = document.createElement("div");
        progressBar.className = "scroll-progress";
        progressBar.setAttribute("aria-hidden", "true");
        document.body.appendChild(progressBar);

        var toTop = document.createElement("button");
        toTop.type = "button";
        toTop.className = "to-top";
        toTop.setAttribute("aria-label", "Back to top");
        toTop.innerHTML =
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"></path></svg>';
        document.body.appendChild(toTop);
        toTop.addEventListener("click", function () {
          window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        });

        var siteHeader = document.querySelector(".site-header");
        var ticking = false;
        function onScroll() {
          var st = window.scrollY || document.documentElement.scrollTop;
          var max = document.documentElement.scrollHeight - window.innerHeight;
          progressBar.style.transform =
            "scaleX(" + (max > 0 ? st / max : 0) + ")";
          siteHeader.classList.toggle("scrolled", st > 8);
          toTop.classList.toggle("show", st > 600);
          ticking = false;
        }
        window.addEventListener(
          "scroll",
          function () {
            if (!ticking) {
              ticking = true;
              requestAnimationFrame(onScroll);
            }
          },
          { passive: true },
        );
        onScroll();

        /* ---- case study filters ---- */
        var chips = document.querySelectorAll(".filter-chip");
        var studies = document.querySelectorAll(".case-study");
        chips.forEach(function (chip) {
          chip.addEventListener("click", function () {
            chips.forEach(function (c) {
              c.classList.remove("active");
              c.setAttribute("aria-pressed", "false");
            });
            chip.classList.add("active");
            chip.setAttribute("aria-pressed", "true");
            var f = chip.getAttribute("data-filter");
            studies.forEach(function (cs) {
              var isDev = !!cs.querySelector(".case-head .status-dev");
              var match = f === "all" || (f === "dev") === isDev;
              if (match) {
                if (cs.style.display === "none") {
                  cs.style.display = "";
                  cs.classList.remove("filtered-in");
                  void cs.offsetWidth;
                  cs.classList.add("filtered-in");
                  if (
                    cs.classList.contains("reveal") &&
                    !cs.classList.contains("in-view")
                  ) {
                    cs.classList.add("in-view");
                  }
                }
              } else {
                cs.style.display = "none";
              }
            });
          });
        });

        document.querySelectorAll(".project-tile").forEach(function (tile) {
          tile.addEventListener("click", function () {
            var allChip = document.querySelector(
              '.filter-chip[data-filter="all"]',
            );
            if (allChip && !allChip.classList.contains("active"))
              allChip.click();
          });
        });

        /* ---- lightbox for evidence images ---- */
        var lb = document.createElement("div");
        lb.className = "lightbox";
        lb.setAttribute("role", "dialog");
        lb.setAttribute("aria-modal", "true");
        lb.setAttribute("aria-label", "Evidence image viewer");
        lb.setAttribute("aria-hidden", "true");
        lb.innerHTML =
          '<figure class="lightbox-figure"><img alt=""><figcaption class="lightbox-caption"></figcaption></figure><button class="lightbox-close" type="button" aria-label="Close image viewer">✕</button>';
        document.body.appendChild(lb);
        var lbImg = lb.querySelector("img");
        var lbCap = lb.querySelector("figcaption");
        var lbClose = lb.querySelector(".lightbox-close");
        var lbReturnFocus = null;
        function closeLightbox() {
          lb.classList.remove("open");
          document.body.classList.remove("modal-open");
          lb.setAttribute("aria-hidden", "true");
          if (lbReturnFocus) {
            lbReturnFocus.focus();
            lbReturnFocus = null;
          }
        }
        lbClose.addEventListener("click", closeLightbox);
        lb.addEventListener("click", function (e) {
          if (e.target === lb) closeLightbox();
        });
        document.addEventListener("keydown", function (e) {
          if (!lb.classList.contains("open")) return;
          if (e.key === "Escape") {
            closeLightbox();
          } else if (e.key === "Tab") {
            e.preventDefault();
            lbClose.focus();
          }
        });
        document.querySelectorAll(".evidence-card img").forEach(function (img) {
          img.setAttribute("tabindex", "0");
          img.setAttribute("role", "button");
          img.setAttribute(
            "aria-label",
            "Open image" + (img.alt ? ": " + img.alt : ""),
          );
          function openLightbox() {
            lbReturnFocus = img;
            lbImg.src = img.src;
            lbImg.alt = img.alt || "";
            var card = img.closest(".evidence-card");
            var cap = card ? card.querySelector(".evidence-caption") : null;
            lbCap.textContent = cap ? cap.textContent : img.alt || "";
            lb.classList.add("open");
            document.body.classList.add("modal-open");
            lb.removeAttribute("aria-hidden");
            lbClose.focus();
          }
          img.addEventListener("click", openLightbox);
          img.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openLightbox();
            }
          });
        });

        /* ---- mobile nav: Escape + click outside ---- */
        function closeNav() {
          navRight.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.setAttribute("aria-label", "Open menu");
        }
        document.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && navRight.classList.contains("open")) {
            closeNav();
            navToggle.focus();
          }
        });
        document.addEventListener("click", function (e) {
          if (
            navRight.classList.contains("open") &&
            !navRight.contains(e.target) &&
            !navToggle.contains(e.target)
          ) {
            closeNav();
          }
        });

        /* ---- footer year ---- */
        var yr = document.getElementById("footerYear");
        if (yr) {
          yr.textContent = String(new Date().getFullYear());
        }
      })();
