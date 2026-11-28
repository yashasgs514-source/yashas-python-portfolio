
// 1. CURRENT YEAR
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// 2. 3D PROFILE CARD EFFECT
const profileCard = document.querySelector(".profile-card");

if (profileCard) {

    profileCard.addEventListener("mousemove", (event) => {

        const rect = profileCard.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 20;
        const rotateX = ((y / rect.height) - 0.5) * -20;

        profileCard.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    profileCard.addEventListener("mouseleave", () => {

        profileCard.style.transform =
            "rotateX(5deg) rotateY(-10deg) scale(1)";

    });
}

// 3. SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".section, .info-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});

// 4. NAVIGATION ACTIVE EFFECT
const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

// CONTACT FORM EMAIL ACTION

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const receiver = "YOUR_EMAIL@gmail.com";

        const subject = encodeURIComponent(
            "Portfolio Contact from " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\nMessage: " + message
        );

        window.location.href =
            "mailto:" + receiver +
            "?subject=" + subject +
            "&body=" + body;

    });
}



/* FIXED PAGE PRELOADER */

document.addEventListener("DOMContentLoaded", function () {

    const pageLoader = document.getElementById("pageLoader");

    if (!pageLoader) return;

    setTimeout(function () {

        pageLoader.classList.add("loader-hidden");

        setTimeout(function () {
            pageLoader.style.display = "none";
        }, 800);

    }, 1200);

});





const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

/* MOUSE FOLLOW GLOW */

const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow && window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("mousemove", function(event) {
        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
    });
}
// Fix stuck portfolio preloader
window.addEventListener("load", function () {
    document.querySelectorAll("#preloader, .preloader").forEach(function (loader) {
        loader.remove();
    });
});
/* PREMIUM SCROLL REVEAL */

document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(
        "section, .skill-card, .project-card, .resume-card"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

});
/* PREMIUM SCROLL TO TOP */

(function () {

    const topButton = document.createElement("button");

    topButton.id = "scrollTopBtn";
    topButton.innerHTML = "↑";
    topButton.setAttribute("aria-label", "Scroll to top");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

})();
/* PREMIUM TYPING ANIMATION */

(() => {
    const typingElement = document.getElementById("typingText");

    if (!typingElement) return;

    const words = [
        "Aspiring Python Developer",
        "Frontend Learner",
        "Project Builder"
    ];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typingElement.textContent = words[0];
        return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        typingElement.textContent = deleting
            ? currentWord.substring(0, charIndex - 1)
            : currentWord.substring(0, charIndex + 1);

        charIndex += deleting ? -1 : 1;

        let delay = deleting ? 45 : 90;

        if (!deleting && charIndex === currentWord.length) {
            deleting = true;
            delay = 1400;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 400;
        }

        setTimeout(typeEffect, delay);
    }

    typeEffect();
})();
/* SKILLS PROGRESS ANIMATION */

(() => {
    const skillSection = document.querySelector(".skills-section");

    if (!skillSection) return;

    const bars = skillSection.querySelectorAll(".skill-progress");

    if (!("IntersectionObserver" in window)) {
        bars.forEach(bar => {
            bar.style.width = bar.dataset.width;
        });
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                bars.forEach(bar => {
                    bar.style.width = bar.dataset.width;
                });

                observer.disconnect();
            }
        });
    }, { threshold: 0.2 });

    observer.observe(skillSection);
})();
/* CONTACT FORM EMAIL */

(() => {
    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();
        const status = document.getElementById("formStatus");

        if (!name || !email || !message) {
            status.textContent = "Please fill in all fields.";
            return;
        }

        const subject = encodeURIComponent("Portfolio Contact - " + name);

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        status.textContent = "Opening your email application...";

        window.location.href =
            "mailto:yashasgs0527@gmail.com?subject=" +
            subject + "&body=" + body;
    });
})();
/* ACTIVE NAVBAR SECTION HIGHLIGHT */

(() => {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.id;

                navLinks.forEach(link => {
                    const isActive =
                        link.getAttribute("href") === "#" + currentId;

                    link.classList.toggle("active", isActive);
                });
            }
        });
    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => observer.observe(section));
})();
const words = [
    "Python Development",
    "Web Development",
    "Creative Projects"
];
/* HERO 3D MOUSE TILT */

(() => {
    const card = document.querySelector(".hero-v5-profile");

    if (!card) return;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    if (window.matchMedia("(hover: none)").matches) return;

    card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 8;
        const rotateX = ((centerY - y) / centerY) * 8;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
})();
/* ANIMATED COUNTER */

(() => {
    const section = document.querySelector(".stats-section");

    if (!section) return;

    const counters = section.querySelectorAll(".counter");

    function startCounters() {
        counters.forEach(counter => {
            const target = Number(counter.dataset.target);

            if (!Number.isFinite(target) || target < 0) return;

            if (window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches) {
                counter.textContent = target;
                return;
            }

            const duration = 1500;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 3);

                counter.textContent = Math.floor(target * eased);

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    if (!("IntersectionObserver" in window)) {
        startCounters();
        return;
    }

    const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
            startCounters();
            observer.disconnect();
        }
    }, { threshold: 0.3 });

    observer.observe(section);
})();

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) {
        console.log("Contact form not found.");
        return;
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contactName")?.value.trim();
        const email = document.getElementById("contactEmail")?.value.trim();
        const message = document.getElementById("contactMessage")?.value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all fields.");
            return;
        }

        const subject = encodeURIComponent("Portfolio Contact Message");

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:yashasgs0527@gmail.com?subject=" +
            subject + "&body=" + body;
    });

});


/* MOBILE NAVBAR MENU */


document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    console.log("Menu Button:", menuToggle);
    console.log("Navigation:", navLinks);

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });

    });

});



/* SAVE DARK / LIGHT THEME */

document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");

    if (!themeToggle) {
        console.log("Theme button not found!");
        return;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("portfolioTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    // Update button icon
    function updateThemeIcon() {
        const isLight =
            document.body.classList.contains("light-mode");

        themeToggle.textContent = isLight ? "🌙" : "☀️";
    }

    updateThemeIcon();

    // Toggle and save theme
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        const isLight =
            document.body.classList.contains("light-mode");

        localStorage.setItem(
            "portfolioTheme",
            isLight ? "light" : "dark"
        );

        updateThemeIcon();

    });

});

/* SAFE PAGE LOADER V2 */

document.addEventListener("DOMContentLoaded", function () {

    const pageLoader = document.getElementById("pageLoader");

    if (!pageLoader) return;

    setTimeout(function () {
        pageLoader.classList.add("loader-hidden");
    }, 1300);

});


/* SMOOTH NAVIGATION */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});

/* NEON CURSOR MOVEMENT */

document.addEventListener("DOMContentLoaded", function () {

    const cursorGlow = document.getElementById("cursorGlow");

    if (!cursorGlow) return;

    if (window.matchMedia("(pointer: fine)").matches) {

        document.addEventListener("mousemove", function (event) {

            cursorGlow.style.left = event.clientX + "px";
            cursorGlow.style.top = event.clientY + "px";

        });

    }

});
/* SCROLL PROGRESS BAR */

document.addEventListener("DOMContentLoaded", function () {

    const progressBar = document.getElementById("scrollProgress");

    if (!progressBar) return;

    function updateScrollProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollHeight > 0
            ? (scrollTop / scrollHeight) * 100
            : 0;

        progressBar.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateScrollProgress);

    updateScrollProgress();

});

/* PREMIUM 3D PROJECT CARD TILT */

document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".project-card");

    cards.forEach(function (card) {

        card.addEventListener("mousemove", function (event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = ((x - centerX) / centerX) * 7;
            const rotateX = ((centerY - y) / centerY) * 7;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "";
        });

    });

});

/* FINAL MOBILE MENU FIX */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", function () {

        const opened = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", opened);

        menuToggle.setAttribute(
            "aria-expanded",
            opened ? "true" : "false"
        );

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

});

/* MOBILE NAVBAR MENU */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? "✕"
            : "<span></span><span></span><span></span>";

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                "<span></span><span></span><span></span>";

        });

    });

});


/* ACTIVE NAVIGATION ON SCROLL V2 */

document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                navLinks.forEach(function (link) {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    '.nav-link[href="#' + entry.target.id + '"]'
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }
            }

        });

    }, {
        rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(function (section) {
        observer.observe(section);
    });

});

/* PREMIUM SECTION REVEAL V2 */

document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll("section");

    const revealObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal-active");

                    revealObserver.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.08
        }
    );

    sections.forEach(function (section) {
        revealObserver.observe(section);
    });

});

