/* =========================================
   JXONE DIGITAL CREATIVE STUDIO
   MAIN JAVASCRIPT
   SECTION 01/7
   CONFIGURATION & INITIALIZATION
========================================= */

"use strict";


/* =========================================
   GLOBAL CONFIGURATION
========================================= */

const JXONE_CONFIG = {

    // GANTI DENGAN NOMOR WHATSAPP BISNIS
    whatsappNumber: "6281234567890",

    // SCROLL OFFSET
    scrollOffset: 100,

    // ANIMATION
    animationDuration: 800

};


/* =========================================
   DOM READY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log(
        "%c JXOne Digital Creative Studio ",
        "background:#5865f2;color:#fff;padding:10px;font-weight:bold;border-radius:5px;"
    );

    initializeNavbar();

    initializeAOS();

    initializeLightbox();

    initializePortfolioFilter();

    initializeContactForm();

    initializeBackToTop();

    initializeSmoothScroll();

    initializeCopyright();

    validateWhatsAppNumber();

});


/* =========================================
   SECTION 02/7
   NAVBAR & ACTIVE NAVIGATION
========================================= */

function initializeNavbar() {

    const navbar = document.querySelector(".navbar");

    if (!navbar) return;


    /* NAVBAR SCROLL EFFECT */

    function updateNavbar() {

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    window.addEventListener(
        "scroll",
        updateNavbar,
        { passive: true }
    );

    updateNavbar();


    /* ACTIVE NAVIGATION */

    const navLinks = document.querySelectorAll(
        ".navbar .nav-link[href^='#']"
    );

    const sections = document.querySelectorAll(
        "section[id]"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) return;

                    const currentId = entry.target.id;

                    navLinks.forEach((link) => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            `#${currentId}`
                        ) {

                            link.classList.add("active");

                        }

                    });

                });

            },

            {

                root: null,

                threshold: 0,

                rootMargin: "-30% 0px -60% 0px"

            }

        );

        sections.forEach((section) => {

            observer.observe(section);

        });

    }


    /* CLOSE MOBILE NAVBAR */

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            const navbarMenu = document.querySelector(
                "#navbarMenu"
            );

            if (!navbarMenu) return;

            if (
                navbarMenu.classList.contains("show") &&
                typeof bootstrap !== "undefined"
            ) {

                const collapse =
                    bootstrap.Collapse.getOrCreateInstance(
                        navbarMenu
                    );

                collapse.hide();

            }

        });

    });

}


/* =========================================
   SECTION 03/7
   AOS & GLIGHTBOX
========================================= */


/* AOS INITIALIZATION */

function initializeAOS() {

    if (typeof AOS === "undefined") return;

    AOS.init({

        duration: 800,

        easing: "ease-in-out",

        once: true,

        offset: 80,

        mirror: false,

        disable: function() {

            return window.innerWidth < 768;

        }

    });

}


/* GLIGHTBOX INITIALIZATION */

function initializeLightbox() {

    if (typeof GLightbox === "undefined") return;

    GLightbox({

        selector: ".glightbox",

        touchNavigation: true,

        loop: true,

        autoplayVideos: false,

        zoomable: true

    });

}

/* =========================================
   SECTION 04/7
   PORTFOLIO FILTER
========================================= */

function initializePortfolioFilter() {

    const filterButtons = document.querySelectorAll(
        ".filter-btn"
    );

    const portfolioItems = document.querySelectorAll(
        ".portfolio-item-wrap"
    );

    if (!filterButtons.length || !portfolioItems.length) {
        return;
    }


    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;


            /* ACTIVE BUTTON */

            filterButtons.forEach((btn) => {

                btn.classList.remove("active");

            });

            button.classList.add("active");


            /* FILTER PROJECT */

            portfolioItems.forEach((item) => {

                const category = item.dataset.category;

                const shouldShow =
                    selectedFilter === "all" ||
                    selectedFilter === category;

                if (shouldShow) {

                    item.classList.remove("hide");

                    item.setAttribute(
                        "aria-hidden",
                        "false"
                    );

                } else {

                    item.classList.add("hide");

                    item.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                }

            });

        });

    });

}


/* =========================================
   SECTION 05/7
   CONTACT FORM & WHATSAPP
========================================= */

function initializeContactForm() {

    const contactForm = document.querySelector(
        "#contactForm"
    );

    if (!contactForm) return;


    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();


        /* FORM ELEMENTS */

        const nameInput = contactForm.querySelector("#name");

        const emailInput = contactForm.querySelector("#email");

        const serviceInput = contactForm.querySelector("#service");

        const messageInput = contactForm.querySelector("#message");


        if (
            !nameInput ||
            !emailInput ||
            !serviceInput ||
            !messageInput
        ) {

            console.error(
                "JXOne: Contact form element tidak lengkap."
            );

            return;

        }


        /* FORM VALUES */

        const name = nameInput.value.trim();

        const email = emailInput.value.trim();

        const service = serviceInput.value;

        const message = messageInput.value.trim();


        /* VALIDATION */

        if (!name || !email || !service || !message) {

            showNotification(
                "Oops!",
                "Mohon lengkapi seluruh informasi terlebih dahulu.",
                "warning"
            );

            return;

        }


        /* EMAIL VALIDATION */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showNotification(
                "Email tidak valid",
                "Silakan masukkan alamat email yang benar.",
                "warning"
            );

            return;

        }


        /* WHATSAPP MESSAGE */

        const whatsappMessage = `
Halo JXOne! Saya ingin konsultasi mengenai layanan Anda.

*PROJECT INQUIRY*

Nama: ${name}
Email: ${email}
Layanan: ${service}

Deskripsi Proyek:
${message}

Saya menunggu informasi lebih lanjut.
Terima kasih!
        `.trim();


        /* WHATSAPP URL */

        const whatsappURL =
            `https://wa.me/${JXONE_CONFIG.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


        /* CONFIRMATION */

        if (typeof Swal !== "undefined") {

            Swal.fire({

                title: "Inquiry Ready!",

                text: "Anda akan diarahkan ke WhatsApp untuk mengirim konsultasi.",

                icon: "success",

                showCancelButton: true,

                confirmButtonText: "Lanjut ke WhatsApp",

                cancelButtonText: "Batal",

                confirmButtonColor: "#5865f2",

                background: "#111b30",

                color: "#ffffff"

            }).then((result) => {

                if (result.isConfirmed) {

                    window.open(
                        whatsappURL,
                        "_blank",
                        "noopener,noreferrer"
                    );

                }

            });

        } else {

            if (confirm("Lanjutkan konsultasi melalui WhatsApp?")) {

                window.open(
                    whatsappURL,
                    "_blank",
                    "noopener,noreferrer"
                );

            }

        }

    });

}


/* =========================================
   SECTION 06/7
   NOTIFICATION SYSTEM
========================================= */

function showNotification(
    title,
    message,
    icon = "info"
) {

    if (typeof Swal !== "undefined") {

        Swal.fire({

            title: title,

            text: message,

            icon: icon,

            confirmButtonText: "Mengerti",

            confirmButtonColor: "#5865f2",

            background: "#111b30",

            color: "#ffffff",

            customClass: {

                popup: "jxone-swal-popup",

                confirmButton: "jxone-swal-button"

            }

        });

    } else {

        alert(`${title}\n\n${message}`);

    }

}


/* =========================================
   SECTION 07/7
   BACK TO TOP & UTILITIES
========================================= */


/* BACK TO TOP */

function initializeBackToTop() {

    const backTop = document.querySelector("#backTop");

    if (!backTop) return;


    function updateBackTop() {

        backTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    }

    window.addEventListener(
        "scroll",
        updateBackTop,
        { passive: true }
    );

    updateBackTop();


    backTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* SMOOTH SCROLL */

function initializeSmoothScroll() {

    const anchorLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    anchorLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });

}


/* COPYRIGHT */

function initializeCopyright() {

    const yearElement = document.querySelector("#year");

    if (!yearElement) return;

    yearElement.textContent = new Date().getFullYear();

}


/* WHATSAPP VALIDATION */

function validateWhatsAppNumber() {

    const number = JXONE_CONFIG.whatsappNumber;

    const valid = /^\d{10,15}$/.test(number);

    if (!valid) {

        console.warn(
            "JXOne: Periksa konfigurasi nomor WhatsApp."
        );

    }

    return valid;

}


/* ERROR HANDLING */

window.addEventListener("error", (event) => {

    console.error(
        "JXOne JavaScript Error:",
        event.message
    );

});


/* INITIALIZATION COMPLETE */

console.log(
    "%c JXOne Website Successfully Initialized ",
    "background:#22c55e;color:#fff;padding:8px;font-weight:bold;"
);
