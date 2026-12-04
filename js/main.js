// Mobile navigation
const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('#nav-links');
const navItems = document.querySelectorAll('.nav-link');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons();
  });

  navItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      menuToggle.innerHTML = '<i data-lucide="menu"></i>';
      if (window.lucide) window.lucide.createIcons();
    });
  });
}

// Rotating role text
const roleElement = document.querySelector('#typed-role');
const roles = ['Aspiring Developer', 'Frontend Enthusiast', 'Problem Solver'];
let roleIndex = 0;

if (roleElement) {
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.textContent = roles[roleIndex];
  }, 2400);
}

// Highlight the navigation item for the section in view
const sections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach((section) => sectionObserver.observe(section));
}

// Subtle reveal animation for content blocks
const revealTargets = document.querySelectorAll(
  '.section-heading, .about-lead, .fact-card, .skill-card, .project-card, .timeline-item, .contact-panel'
);
revealTargets.forEach((element) => element.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('visible'));
}

if (window.lucide) window.lucide.createIcons();

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));
    projectCards.forEach((card) => {
      const shouldShow = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !shouldShow);
    });
  });
});

// Add a detail button to each project card and show its information in a dialog.
const projectModal = document.querySelector('#project-modal');
const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const modalTags = document.querySelector('#modal-tags');

document.querySelectorAll('.project-card').forEach((card) => {
  const title = card.querySelector('h3')?.textContent.trim() || 'Project';
  const description = card.querySelector('.project-info > p')?.textContent.trim() || '';
  const tags = [...card.querySelectorAll('.tag-list span')].map((tag) => tag.textContent.trim());
  const links = card.querySelector('.project-links');
  if (!links) return;

  const detailsButton = document.createElement('button');
  detailsButton.type = 'button';
  detailsButton.className = 'project-details-button';
  detailsButton.innerHTML = 'Details <i data-lucide="arrow-up-right"></i>';
  detailsButton.addEventListener('click', () => {
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    modalTags.innerHTML = '';
    tags.forEach((tag) => {
      const chip = document.createElement('span');
      chip.textContent = tag;
      modalTags.appendChild(chip);
    });
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    projectModal.querySelector('.modal-close').focus();
  });
  links.appendChild(detailsButton);
});

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

projectModal?.querySelectorAll('[data-close-modal]').forEach((element) => {
  element.addEventListener('click', closeProjectModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeProjectModal();

  
// =================================
// STAGE 6 - WORKING CONTACT FORM
// =================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const status = document.getElementById("formStatus");
        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        status.textContent = "Please wait, sending your message...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                status.textContent =
                    "Thank you! Your message has been sent successfully.";

                status.style.color = "#38bdf8";
                contactForm.reset();
            } else {
                status.textContent =
                    "Sorry, your message could not be sent. Please try again.";

                status.style.color = "#f87171";
            }
        } catch (error) {
            status.textContent =
                "Connection error. Please check your internet and try again.";

            status.style.color = "#f87171";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}

});

if (window.lucide) window.lucide.createIcons();
