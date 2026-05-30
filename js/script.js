/**
 * ==========================================================================
 * Project Phase 4: JavaScript Interactive Portfolio Core Engine
 * Student ID: BSE-23F-045 | Abdul Basit
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================================================
       FEATURE 9 — Website Preloader (Loading Animation Handling Loop)
       ========================================================================== */
    window.addEventListener("load", () => {
        const preloader = document.getElementById("preloader");
        if (preloader) {
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.display = "none";
            }, 500); // Allow fade opacity transition interpolation to finalize
        }
    });


    /* ==========================================================================
       FEATURE 1 — Navbar Toggle (Mobile Responsive Dropdown Control)
       ========================================================================== */
    const menuBtn = document.querySelector(".menu-btn");
    const navbarLinksContainer = document.querySelector(".nav-links");

    if (menuBtn && navbarLinksContainer) {
        menuBtn.addEventListener("click", () => {
            navbarLinksContainer.classList.toggle("active");
            
            // Toggle modern responsive menu button icons between bars and close X
            const icon = menuBtn.querySelector("i");
            if (navbarLinksContainer.classList.contains("active")) {
                icon.className = "fas fa-times";
            } else {
                icon.className = "fas fa-bars";
            }
        });

        // Close dropdown menu automatically upon picking a distinct section link
        const targetNavLinks = document.querySelectorAll(".nav-links a");
        targetNavLinks.forEach(link => {
            link.addEventListener("click", () => {
                navbarLinksContainer.classList.remove("active");
                const burgerIcon = menuBtn.querySelector("i");
                if (burgerIcon) burgerIcon.className = "fas fa-bars";
            });
        });
    }


    /* ==========================================================================
       FEATURE 2 — Dark Mode / Light Mode Theme Toggle System
       ========================================================================== */
    const themeToggleBtn = document.getElementById("theme-toggle");
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            
            // Modify label state texts and icons contextually based on the active layout mode
            const themeIcon = themeToggleBtn.querySelector("i");
            const themeLabel = themeToggleBtn.querySelector(".theme-text");
            
            if (document.body.classList.contains("dark-mode")) {
                themeIcon.className = "fas fa-sun";
                themeLabel.textContent = "Light Mode";
            } else {
                themeIcon.className = "fas fa-moon";
                themeLabel.textContent = "Dark Mode";
            }
        });
    }


    /* ==========================================================================
       FEATURE 3 — Automated Character Typing Animation Sequence
       ========================================================================== */
    const typeString = "Software Engineer & AI Instructor.";
    let charIndex = 0;
    const typingContainer = document.querySelector(".typing-text");

    function executeTypeEffect() {
        if (typingContainer && charIndex < typeString.length) {
            typingContainer.textContent += typeString.charAt(charIndex);
            charIndex++;
            setTimeout(executeTypeEffect, 90); // Operational pace spacing interval constant
        }
    }
    
    // Kickstart the typing thread instantly upon layout completion tracking
    if (typingContainer) {
        executeTypeEffect();
    }


    /* ==========================================================================
       FEATURE 4 — Scroll Reveal Animation Handler
       ========================================================================== */
    function checkScrollReveal() {
        const revealSections = document.querySelectorAll(".reveal");
        const windowDisplayHeight = window.innerHeight;
        const structuralRevealOffsetThreshold = 140; // Validation distance boundary metric

        revealSections.forEach(section => {
            const sectionTopDistance = section.getBoundingClientRect().top;
            
            if (sectionTopDistance < (windowDisplayHeight - structuralRevealOffsetThreshold)) {
                section.classList.add("active");
            }
        });
    }
    
    // Bind to client scroll execution pipelines
    window.addEventListener("scroll", checkScrollReveal);
    // Execute immediately on load to reveal elements within the initial screen fold
    checkScrollReveal();


    /* ==========================================================================
       FEATURE 5 — Active Navigation Menu Auto Highlighting (Scrollspy)
       ========================================================================== */
    const pageSections = document.querySelectorAll("section");
    const structuralNavAnchors = document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll", () => {
        let matchingSectionId = "";
        const verticalScrollOffset = window.scrollY;

        pageSections.forEach(section => {
            const topBoundaryOffset = section.offsetTop;
            // Validate scroll position window with appropriate offset buffers
            if (verticalScrollOffset >= (topBoundaryOffset - 220)) {
                matchingSectionId = section.getAttribute("id");
            }
        });

        structuralNavAnchors.forEach(anchor => {
            anchor.classList.remove("active");
            const structuralTargetId = anchor.getAttribute("href").substring(1);
            if (structuralTargetId === matchingSectionId) {
                anchor.classList.add("active");
            }
        });
    });


    /* ==========================================================================
       FEATURE 6 — Advanced Project Filtering Layout Grid System
       ========================================================================== */
    const filterSelectionButtons = document.querySelectorAll(".filter-btn");
    const portfolioProjectCards = document.querySelectorAll(".project-card");

    filterSelectionButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Drop current active class properties from alternative filtering buttons
            filterSelectionButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const targetedCategoryFilter = btn.getAttribute("data-filter");

            portfolioProjectCards.forEach(card => {
                if (targetedCategoryFilter === "all" || card.classList.contains(targetedCategoryFilter)) {
                    card.style.display = "block";
                    // Brief timeout addition to reinforce smooth opacity fade reactions cleanly
                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    }, 10);
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.95)";
                    setTimeout(() => {
                        card.style.display = "none";
                    }, 300); // Sync timing directly with system transition limits
                }
            });
        });
    });


    /* ==========================================================================
       FEATURE 7 — Contact Form Data Submission Security Validation Engine
       ========================================================================== */
    const communicationForm = document.querySelector(".contact-form");

    if (communicationForm) {
        communicationForm.addEventListener("submit", (event) => {
            const senderName = document.querySelector("#name").value.trim();
            const senderEmail = document.querySelector("#email").value.trim();
            const contactSubject = document.querySelector("#subject").value.trim();
            const communicationMessage = document.querySelector("#message").value.trim();

            // Structural parameter empty checking validations
            if (senderName === "" || senderEmail === "" || contactSubject === "" || communicationMessage === "") {
                alert("Validation Exception: Please complete all field items prior to transmitting form requests.");
                event.preventDefault(); // Suspend standard processing transmission pathway
                return;
            }

            // Core Regular Expression to validate structural email syntax patterns
            const validEmailRegexPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!validEmailRegexPattern.test(senderEmail)) {
                alert("Validation Exception: Please format inputs with a valid email routing address profile.");
                event.preventDefault();
                return;
            }

            // Success feedback log message prior to server delivery handover
            alert(`Message verified and transmitted successfully! Thank you, ${senderName}.`);
        });
    }


    /* ==========================================================================
       FEATURE 8 — Floating Scroll to Top Interactive Action Control Engine
       ========================================================================== */
    const returnToTopButton = document.getElementById("topBtn");

    if (returnToTopButton) {
        window.addEventListener("scroll", () => {
            // Display button trigger condition: scrolled down past 300px mark
            if (window.scrollY > 300) {
                returnToTopButton.style.display = "block";
            } else {
                returnToTopButton.style.display = "none";
            }
        });

        returnToTopButton.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth" // Native engine animation parameter setting rule
            });
        });
    }
});