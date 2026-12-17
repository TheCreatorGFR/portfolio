// Matthias Ceus portfolio - main.js
// Features: 1) responsive nav menu  2) light/dark theme toggle  3) contact form validation

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  /* ---------- Feature 2: light/dark theme ---------- */
  function savedTheme() {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.textContent = isDark ? "Light mode" : "Dark mode";
    }
  }

  var initial = savedTheme();
  if (!initial) {
    initial = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  applyTheme(initial);

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(root.getAttribute("data-theme") || initial);

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem("theme", next);
        } catch (e) {
          /* storage not available - ignore */
        }
      });
    }

    /* ---------- Feature 1: responsive navigation menu ---------- */
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");

    if (toggle && nav) {
      function setMenu(open) {
        nav.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "Close" : "Menu";
      }

      toggle.addEventListener("click", function () {
        setMenu(!nav.classList.contains("open"));
      });

      // Escape closes the menu and returns focus to the button
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("open")) {
          setMenu(false);
          toggle.focus();
        }
      });

      // Reset when the window grows to laptop size
      window.addEventListener("resize", function () {
        if (window.innerWidth >= 820) {
          setMenu(false);
        }
      });
    }

    /* ---------- Feature 3: contact form validation ---------- */
    var form = document.getElementById("contact-form");
    if (form) {
      var fields = {
        name: {
          el: document.getElementById("name"),
          err: document.getElementById("name-error"),
          check: function (v) {
            if (v.trim().length < 2) return "Please enter your name (at least 2 characters).";
            return "";
          }
        },
        email: {
          el: document.getElementById("email"),
          err: document.getElementById("email-error"),
          check: function (v) {
            if (v.trim() === "") return "Please enter your email address.";
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return "Enter a valid email, like name@example.com.";
            return "";
          }
        },
        message: {
          el: document.getElementById("message"),
          err: document.getElementById("message-error"),
          check: function (v) {
            if (v.trim().length < 10) return "Your message should be at least 10 characters.";
            return "";
          }
        }
      };
      var status = document.getElementById("form-status");

      function validateField(key) {
        var f = fields[key];
        var msg = f.check(f.el.value);
        f.err.textContent = msg;
        f.el.classList.toggle("invalid", msg !== "");
        f.el.setAttribute("aria-invalid", msg !== "" ? "true" : "false");
        return msg === "";
      }

      Object.keys(fields).forEach(function (key) {
        fields[key].el.addEventListener("blur", function () {
          validateField(key);
        });
      });

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var allValid = true;
        var firstBad = null;
        Object.keys(fields).forEach(function (key) {
          if (!validateField(key)) {
            allValid = false;
            if (!firstBad) firstBad = fields[key].el;
          }
        });

        status.classList.remove("ok");
        if (!allValid) {
          status.textContent = "Please fix the highlighted fields and try again.";
          firstBad.focus();
          return;
        }

        // No backend: open the visitor's email app with the message filled in.
        var to = form.getAttribute("data-email");
        var subject = encodeURIComponent("Portfolio message from " + fields.name.el.value.trim());
        var body = encodeURIComponent(fields.message.el.value.trim() + "\n\nFrom: " + fields.name.el.value.trim() + " (" + fields.email.el.value.trim() + ")");
        status.classList.add("ok");
        status.textContent = "Thanks! Your email app should open with the message ready to send. If it does not, email me directly at " + to + ".";
        window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
        form.reset();
      });
    }
  });
})();
