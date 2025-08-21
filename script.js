
  const sections = document.querySelectorAll("#home, #projects, #contact");
  const navLinks = document.querySelectorAll("nav ul li a");

  function smoothScrollTo(targetY, duration = 800) {
    const startY = window.scrollY;
    const distance = targetY - startY;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutQuad(progress));

      if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    // Easing function for smoother animation
    function easeInOutQuad(t) {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    requestAnimationFrame(animation);
  }

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);

      // Calculate center position
      const targetY = targetSection.offsetTop + targetSection.offsetHeight / 2 - window.innerHeight / 2;

      // Smooth scroll to that position
      smoothScrollTo(targetY, 1000); // 1000ms = slower speed
    });
  });

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault(); // Stop default jump

      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);

      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "center"  // <-- Center the section in the viewport
      });
    });
  });

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });


