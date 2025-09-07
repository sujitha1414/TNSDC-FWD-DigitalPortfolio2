// Smooth scrolling

document.querySelectorAll('nav a').forEach(link => {

  link.addEventListener('click', function(e) {

    e.preventDefault();

    const targetId = this.getAttribute('href').substring(1);

    const target = document.getElementById(targetId);

    if (target) {

      target.scrollIntoView({ behavior: 'smooth' });

    }

  });

});

// Reveal elements on scroll

const revealElements = document.querySelectorAll('section');

function revealOnScroll() {

  const windowHeight = window.innerHeight;

  revealElements.forEach(section => {

    const top = section.getBoundingClientRect().top;

    if (top < windowHeight - 100) {

      section.classList.add('visible');

    }

  });

}

window.addEventListener('scroll', revealOnScroll);

window.addEventListener('load', revealOnScroll); // Run on load too

// Contact form validation

document.querySelector('form').addEventListener('submit', function(e) {

  const name = this.name.value.trim();

  const email = this.email.value.trim();

  const message = this.message.value.trim();

  if (!name || !email || !message) {

    e.preventDefault();

    alert('Please fill in all fields before submitting.');

  }

});