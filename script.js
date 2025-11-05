// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

// Animated counters
const counters = document.querySelectorAll(".counter");
const speed = 200;
const animateCounters = () => {
  counters.forEach((counter) => {
    const update = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const inc = target / speed;
      if (count < target) {
        counter.innerText = Math.ceil(count + inc);
        setTimeout(update, 20);
      } else {
        counter.innerText = target;
      }
    };
    update();
  });
};
window.addEventListener("scroll", () => {
  const stats = document.querySelector(".stats");
  const pos = stats.getBoundingClientRect().top;
  if (pos < window.innerHeight - 100) animateCounters();
});

// Testimonials carousel
let index = 0;
const testimonials = document.querySelectorAll(".testimonial");
setInterval(() => {
  testimonials[index].classList.remove("active");
  index = (index + 1) % testimonials.length;
  testimonials[index].classList.add("active");
}, 4000);

// Subscribe form
document.getElementById("subscribeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formMessage").textContent =
    "Thank you for subscribing!";
  e.target.reset();
});
