// Forge Fitness — demo interactivity. No data is sent or stored.
(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile navigation toggle
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Weekly schedule filter
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var scheduleRows = Array.prototype.slice.call(document.querySelectorAll("#scheduleBody tr"));
  var filterStatus = document.getElementById("filterStatus");

  function applyFilter(filter, label) {
    var visible = 0;
    scheduleRows.forEach(function (row) {
      var show = filter === "all" || row.getAttribute("data-category") === filter;
      row.hidden = !show;
      if (show) visible += 1;
    });
    filterButtons.forEach(function (button) {
      var active = button.getAttribute("data-filter") === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (filterStatus) {
      filterStatus.textContent =
        "Showing " + visible + " " + (visible === 1 ? "class" : "classes") +
        (filter === "all" ? " this week." : " in " + label + ".");
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter"), button.textContent.trim());
    });
  });
  if (scheduleRows.length) applyFilter("all", "All");

  // BMI calculator
  var bmiForm = document.getElementById("bmiForm");
  if (bmiForm) {
    var heightInput = document.getElementById("heightCm");
    var weightInput = document.getElementById("weightKg");
    var heightError = document.getElementById("heightError");
    var weightError = document.getElementById("weightError");
    var bmiResult = document.getElementById("bmiResult");
    var bmiValue = document.getElementById("bmiValue");
    var bmiCategory = document.getElementById("bmiCategory");

    function validateBmiField(input, errorEl, label, min, max) {
      var raw = input.value.trim();
      var value = Number(raw);
      var message = "";
      if (!raw) {
        message = "Please enter your " + label + ".";
      } else if (!isFinite(value) || value <= 0) {
        message = "Please enter a valid number for " + label + ".";
      } else if (value < min || value > max) {
        message = "Please enter a " + label + " between " + min + " and " + max + ".";
      }
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", String(Boolean(message)));
      return message ? null : value;
    }

    function bmiCategoryFor(bmi) {
      if (bmi < 18.5) return "Underweight — consider a coach chat about fuelling and strength work.";
      if (bmi < 25) return "Healthy range — keep doing what is working.";
      if (bmi < 30) return "Overweight range — small, consistent habits make a real difference.";
      return "Obese range — a coach or clinician can help you plan a safe first step.";
    }

    bmiForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var heightCm = validateBmiField(heightInput, heightError, "height in centimetres", 50, 300);
      var weightKg = validateBmiField(weightInput, weightError, "weight in kilograms", 10, 500);
      if (heightCm === null || weightKg === null) {
        bmiResult.hidden = true;
        (heightCm === null ? heightInput : weightInput).focus();
        return;
      }
      var heightM = heightCm / 100;
      var bmi = weightKg / (heightM * heightM);
      bmiValue.textContent = bmi.toFixed(1);
      bmiCategory.textContent = bmiCategoryFor(bmi);
      bmiResult.hidden = false;
    });
  }

  // Membership monthly / yearly toggle
  var billingButtons = Array.prototype.slice.call(document.querySelectorAll(".billing-btn"));
  var amounts = Array.prototype.slice.call(document.querySelectorAll(".price .amount"));
  var periods = Array.prototype.slice.call(document.querySelectorAll(".price .period"));
  var billingNote = document.getElementById("billingNote");

  billingButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var billing = button.getAttribute("data-billing");
      billingButtons.forEach(function (other) {
        var active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      amounts.forEach(function (amount) {
        amount.textContent = amount.getAttribute("data-" + billing);
      });
      periods.forEach(function (period) {
        period.textContent = period.getAttribute("data-" + billing);
      });
      if (billingNote) {
        billingNote.textContent = billing === "yearly"
          ? "Showing yearly prices, billed once a year — about two months free versus monthly."
          : "Showing monthly prices. Yearly plans are billed once a year.";
      }
    });
  });

  // Free-trial form validation + confirmation (demo only)
  var trialForm = document.getElementById("trialForm");
  if (trialForm) {
    var nameInput = document.getElementById("trialName");
    var emailInput = document.getElementById("trialEmail");
    var goalSelect = document.getElementById("trialGoal");
    var nameError = document.getElementById("nameError");
    var emailError = document.getElementById("emailError");
    var goalError = document.getElementById("goalError");
    var confirmation = document.getElementById("trialConfirmation");

    trialForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var goal = goalSelect.value;
      var firstInvalid = null;

      nameError.textContent = name.length >= 2 ? "" : "Please enter your full name.";
      emailError.textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? ""
        : "Please enter a valid email address.";
      goalError.textContent = goal ? "" : "Please choose your main goal.";

      [[nameInput, nameError], [emailInput, emailError], [goalSelect, goalError]].forEach(function (pair) {
        var invalid = Boolean(pair[1].textContent);
        pair[0].setAttribute("aria-invalid", String(invalid));
        if (invalid && !firstInvalid) firstInvalid = pair[0];
      });

      if (firstInvalid) {
        confirmation.hidden = true;
        firstInvalid.focus();
        return;
      }

      var goalLabel = goalSelect.options[goalSelect.selectedIndex].textContent.trim();
      confirmation.textContent = "";
      var message = document.createElement("p");
      var strong = document.createElement("strong");
      strong.textContent = "You are in, " + name.split(" ")[0] + "! ";
      message.appendChild(strong);
      message.appendChild(document.createTextNode(
        "Your fictional free trial for “" + goalLabel.toLowerCase() +
        "” is reserved. A real gym would email " + email +
        " — this demo sends and stores nothing."
      ));
      confirmation.appendChild(message);
      confirmation.hidden = false;
      trialForm.reset();
    });
  }
})();
