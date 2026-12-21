(function () {
  var endpoint = "https://formspree.io/f/mpqbobry";

  document.querySelectorAll("form.call-form").forEach(function (form) {
    var alertEl = form.querySelector("[role='alert']");
    var button = form.querySelector("button[type='submit']");
    var statusEl = form.parentElement.querySelector("[role='status']");

    function showError(message) {
      alertEl.hidden = false;
      alertEl.textContent = message;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var email = form.elements.email.value.trim();
      var emailInput = form.elements.email;
      var missingName = !name;
      var missingContact = !phone && !email;

      if (missingName || missingContact) {
        if (missingName && missingContact) {
          showError("Add your name, and a phone or email.");
        } else if (missingName) {
          showError("Add your name.");
        } else {
          showError("Add a phone or email.");
        }
        return;
      }

      if (
        email &&
        emailInput &&
        typeof emailInput.checkValidity === "function" &&
        !emailInput.checkValidity()
      ) {
        showError("Enter a valid email.");
        return;
      }

      alertEl.hidden = true;
      button.disabled = true;

      var body = {
        name: name,
        _subject: "New Lidonick call request",
        _gotcha: form.elements._gotcha ? form.elements._gotcha.value : "",
      };
      if (phone) {
        body.phone = phone;
      }
      if (email) {
        body.email = email;
      }
      if (form.elements.notes) {
        body.notes = form.elements.notes.value.trim();
      }

      fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Request failed");
          }
          form.hidden = true;
          statusEl.hidden = false;
        })
        .catch(function () {
          button.disabled = false;
          showError("Something went wrong. Please try again.");
        });
    });
  });
})();

(function () {
  var nav = document.querySelector("nav.nav");
  var menus = document.querySelectorAll("details.nav-menu");
  if (!nav || !menus.length) {
    return;
  }

  function keepPanelInView(menu) {
    var panel = menu.querySelector(".nav-panel");
    if (!panel) {
      return;
    }
    panel.style.marginLeft = "";
    var compact =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(max-width: 1040px)").matches;
    if (!menu.open || compact) {
      return;
    }
    var pad = 16;
    var rect = panel.getBoundingClientRect();
    var shift = 0;
    if (rect.right > window.innerWidth - pad) {
      shift -= rect.right - (window.innerWidth - pad);
    }
    if (rect.left + shift < pad) {
      shift += pad - (rect.left + shift);
    }
    if (shift) {
      panel.style.marginLeft = shift + "px";
    }
  }

  function closeMenus(except) {
    menus.forEach(function (menu) {
      if (menu !== except) {
        menu.open = false;
      }
    });
  }

  menus.forEach(function (menu) {
    var summary = menu.querySelector("summary");
    if (!summary) {
      return;
    }
    summary.addEventListener("click", function (event) {
      event.preventDefault();
      var willOpen = !menu.open;
      if (willOpen) {
        closeMenus(menu);
      }
      menu.open = willOpen;
      keepPanelInView(menu);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") {
      return;
    }
    closeMenus();
  });

  document.addEventListener("pointerdown", function (event) {
    if (!nav.contains(event.target)) {
      closeMenus();
    }
  });

  window.addEventListener("resize", function () {
    menus.forEach(function (menu) {
      keepPanelInView(menu);
    });
  });
})();

(function () {
  var toggle = document.getElementById("nav-toggle");
  var headerCta = document.querySelector(".header-cta");
  if (!toggle || !headerCta) {
    return;
  }

  headerCta.addEventListener("click", function () {
    toggle.checked = false;
  });
})();
