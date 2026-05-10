const contactButton = document.querySelector('.button-secondary');

if (contactButton) {
  contactButton.addEventListener('click', event => {
    event.preventDefault();
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  });
}

const navLinks = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('section[id]');

const highlightNav = () => {
  const scrollPos = window.scrollY + 140;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`nav a[href="#${id}"]`);
    if (link) {
      if (scrollPos >= top && scrollPos < top + height) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
};

const revealElements = document.querySelectorAll('.hero, .hero-card, .section, .card, .skill-pill, .section-title');

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.88;
  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < triggerBottom) {
      element.classList.add('reveal', 'active');
    }
  });
};

window.addEventListener('scroll', () => {
  highlightNav();
  revealOnScroll();
});

window.addEventListener('load', () => {
  highlightNav();
  revealOnScroll();
});
