// Scroll progress

const progress = document.querySelector(".scroll-progress");

function updateProgress() {
  const total =
    document.documentElement.scrollHeight - window.innerHeight;

  const percent = total > 0
    ? window.scrollY / total * 100
    : 0;

  progress.style.width = percent + "%";
}

window.addEventListener("scroll", updateProgress);
window.addEventListener("resize", updateProgress);

updateProgress();

// Magnetic hover

if (
  window.gsap &&
  window.matchMedia("(hover: hover)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

  document.querySelectorAll(
    ".main-button, .project-button"
  ).forEach(function (button) {

    button.addEventListener("mousemove", function (e) {

      const rect = button.getBoundingClientRect();

      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(button, {
        x: x * 0.15,
        y: y * 0.25,
        duration: 0.3,
        overwrite: "auto"
      });

    });

    button.addEventListener("mouseleave", function () {

      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto"
      });

    });

  });

}