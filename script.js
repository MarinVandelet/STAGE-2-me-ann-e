document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        const icon = button.querySelector('.faq-icon');

        const isOpen = answer.classList.contains('open');

        if (isOpen) {
            answer.classList.remove('open');
            icon.classList.remove('rotate-180');
        } else {
            answer.classList.add('open');
            icon.classList.add('rotate-180');
        }
    });
});


document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navbar').classList.toggle('hidden');
});

const building = document.getElementById("building-bg");
const maxScroll = 800;

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const translate = Math.min(scrollY, maxScroll);
  building.style.transform = `translateY(${translate}px)`;
});



 document.addEventListener("DOMContentLoaded", function () {
   const avisChine = document.getElementById("avis-chine");
   const observer = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
       if (entry.isIntersecting) {
         setTimeout(() => {
           avisChine.classList.remove("opacity-0", "translate-y-4");
         }, 1000); 
         observer.unobserve(entry.target); 
       }
     });
   }, { threshold: 0.5 });

   observer.observe(document.getElementById("customer-reviews"));
 });