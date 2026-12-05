'use strict';

// Small helper used by the interactive controls.
const elementToggleFunc = (element) => {
  if (element) element.classList.toggle('active');
};

// Sidebar toggle (available on small screens).
const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

sidebarBtn?.addEventListener('click', () => elementToggleFunc(sidebar));

// Testimonials modal.
const testimonialItems = document.querySelectorAll('[data-testimonials-item]');
const modalContainer = document.querySelector('[data-modal-container]');
const modalCloseBtn = document.querySelector('[data-modal-close-btn]');
const overlay = document.querySelector('[data-overlay]');
const modalImg = document.querySelector('[data-modal-img]');
const modalTitle = document.querySelector('[data-modal-title]');
const modalText = document.querySelector('[data-modal-text]');

const closeTestimonialsModal = () => {
  modalContainer?.classList.remove('active');
  overlay?.classList.remove('active');
};

const openTestimonialsModal = (item) => {
  const avatar = item.querySelector('[data-testimonials-avatar]');
  const title = item.querySelector('[data-testimonials-title]');
  const content = item.querySelector('[data-testimonials-text]');

  if (!avatar || !title || !content || !modalImg || !modalTitle || !modalText) return;

  modalImg.src = avatar.src;
  modalImg.alt = avatar.alt;
  modalTitle.textContent = title.textContent;
  modalText.innerHTML = content.innerHTML;
  modalContainer?.classList.add('active');
  overlay?.classList.add('active');
};

testimonialItems.forEach((item) => {
  item.addEventListener('click', () => openTestimonialsModal(item));
});

modalCloseBtn?.addEventListener('click', closeTestimonialsModal);
overlay?.addEventListener('click', closeTestimonialsModal);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeTestimonialsModal();
});

// Portfolio filtering (desktop buttons and mobile select share one function).
const filterItems = document.querySelectorAll('[data-filter-item]');
const filterButtons = document.querySelectorAll('[data-filter-btn]');
const select = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-selecct-value]');

const filterFunc = (value) => {
  const selectedValue = value.trim().toLowerCase();

  filterItems.forEach((item) => {
    const category = (item.dataset.category || '').toLowerCase();
    item.classList.toggle('active', selectedValue === 'all' || category === selectedValue);
  });

  filterButtons.forEach((button) => {
    button.classList.toggle('active', button.textContent.trim().toLowerCase() === selectedValue);
  });
};

select?.addEventListener('click', () => elementToggleFunc(select));

selectItems.forEach((item) => {
  item.addEventListener('click', () => {
    const value = item.textContent.trim();
    if (selectValue) selectValue.textContent = value;
    filterFunc(value);
    select?.classList.remove('active');
  });
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.textContent.trim();
    if (selectValue) selectValue.textContent = value;
    filterFunc(value);
  });
});

// Contact form: keep the button state in sync with native browser validation.
// A backend or email service is still required to actually deliver submissions.
const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');

const updateFormButton = () => {
  if (formBtn && form) formBtn.disabled = !form.checkValidity();
};

formInputs.forEach((input) => input.addEventListener('input', updateFormButton));
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    updateFormButton();
    return;
  }
  // No form endpoint is configured in the supplied HTML.
  window.alert('Your message is ready, but this form is not connected to a submission service yet.');
});

// Page navigation.
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

navigationLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const targetPage = link.textContent.trim().toLowerCase();

    pages.forEach((page) => {
      page.classList.toggle('active', page.dataset.page === targetPage);
    });

    navigationLinks.forEach((navLink) => {
      navLink.classList.toggle('active', navLink === link);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
