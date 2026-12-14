
const weddingDate = new Date("2027-06-26T15:00:00+02:00").getTime();

function tick() {
  const diff = Math.max(0, weddingDate - Date.now());

  const vals = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60
  };

  for (const [id, val] of Object.entries(vals)) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val).padStart(2, "0");
  }
}

tick();
setInterval(tick, 1000);

// Mobile navigation
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );
  });

  nav.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    })
  );

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      toggle.focus();
    }
  });
}

// Formspree RSVP
const rsvpForm = document.getElementById("rsvp-form");

if (rsvpForm) {
  rsvpForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = rsvpForm.querySelector('button[type="submit"]');

    if (!submitButton) return;

    submitButton.disabled = true;
    submitButton.textContent = "Sending your RSVP...";

    try {
      const response = await fetch(
        "https://formspree.io/f/xyejkyvp",
        {
          method: "POST",
          body: new FormData(rsvpForm),
          headers: {
            Accept: "application/json"
          }
        }
      );

      if (response.ok) {
        rsvpForm.reset();
        submitButton.textContent = "RSVP received ♡";

        let successMessage = document.getElementById("rsvp-success");

        if (!successMessage) {
          successMessage = document.createElement("p");
          successMessage.id = "rsvp-success";
          successMessage.setAttribute("role", "status");
          rsvpForm.appendChild(successMessage);
        }

        successMessage.textContent =
          "Thank you! Your RSVP has been sent to Lyden & Mishke ♡";
      } else {
        submitButton.textContent = "Something went wrong — try again";
        submitButton.disabled = false;
      }
    } catch (error) {
      submitButton.textContent = "Connection error — try again";
      submitButton.disabled = false;
    }
  });
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealElements = document.querySelectorAll("main > section:not(.hero), footer");

if (!reducedMotion && "IntersectionObserver" in window) {
  revealElements.forEach(element => element.classList.add("reveal"));
  document.documentElement.classList.add("js-reveal");

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(element => revealObserver.observe(element));
}
