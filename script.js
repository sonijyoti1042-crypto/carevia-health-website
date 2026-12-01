const aiForm = document.querySelector("#aiForm");

aiForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const question = document.querySelector("#healthQuestion").value.trim();

  if (question !== "") {
    alert("Your question: " + question);
  }
});
const destinationSlider = document.querySelector("#destinationSlider");
const nextCity = document.querySelector("#nextCity");
const prevCity = document.querySelector("#prevCity");

if (destinationSlider && nextCity && prevCity) {
  nextCity.addEventListener("click", function () {
    destinationSlider.scrollBy({
      left: destinationSlider.clientWidth * 0.8,
      behavior: "smooth"
    });
  });

  prevCity.addEventListener("click", function () {
    destinationSlider.scrollBy({
      left: -destinationSlider.clientWidth * 0.8,
      behavior: "smooth"
    });
  });
}

// Medical journey callback form
const callbackForm = document.querySelector("#callbackForm");
const callbackPhone = document.querySelector("#callbackPhone");
const callbackMessage = document.querySelector("#callbackMessage");

if (callbackForm && callbackPhone && callbackMessage) {
  callbackForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const phone = callbackPhone.value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {
      callbackMessage.textContent =
        "Please enter a valid 10-digit mobile number.";
      return;
    }

    callbackMessage.textContent =
      "Your number is valid. Connect this form to a backend to request a real callback.";
  });
}

// FAQ category filtering and accordion
const faqSection = document.querySelector("#faqs");

if (faqSection) {
  const filterButtons = faqSection.querySelectorAll(".faq-filter");
  const faqItems = faqSection.querySelectorAll(".faq-item");
  const emptyMessage = faqSection.querySelector(".faq-empty");

  // Filter questions by category
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.category;

      filterButtons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      let visibleCount = 0;

      faqItems.forEach((item) => {
        const matches =
          selectedCategory === "all" ||
          item.dataset.category === selectedCategory;

        item.hidden = !matches;

        if (matches) {
          visibleCount++;
        }
      });

      emptyMessage.hidden = visibleCount > 0;
    });
  });

  // Open and close FAQ answers
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {
      const isOpen = question.getAttribute("aria-expanded") === "true";

      // Close all answers first
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("is-open");
        otherItem.querySelector(".faq-question")
          .setAttribute("aria-expanded", "false");
        otherItem.querySelector(".faq-answer").hidden = true;
      });

      // Open the selected answer if it was closed
      if (!isOpen) {
        item.classList.add("is-open");
        question.setAttribute("aria-expanded", "true");
        answer.hidden = false;
      }
    });
  });

  // Set initial open state
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    const isOpen = question.getAttribute("aria-expanded") === "true";
    item.classList.toggle("is-open", isOpen);
    answer.hidden = !isOpen;
  });
}


// Footer directory tabs
const directoryTabs = document.querySelectorAll(".directory-tab");
const directoryPanels = document.querySelectorAll(".directory-panel");

directoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedPanel = tab.dataset.panel;

    directoryTabs.forEach((item) => {
      const isActive = item === tab;

      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
      item.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    directoryPanels.forEach((panel) => {
      const isActive = panel.id === `panel-${selectedPanel}`;

      panel.hidden = !isActive;
      panel.classList.toggle("active", isActive);
    });
  });
});

