/* -------------------------------------------------------------
   PREMIUM CLINIC WEBSITE DEMO JAVASCRIPT
   ------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    
    // ---------------------------------------------------------
    // A. SPLASH SCREEN LOADER
    // ---------------------------------------------------------
    const loader = document.getElementById("loader");
    window.addEventListener("load", () => {
        setTimeout(() => {
            if (loader) {
                loader.classList.add("fade-out");
            }
        }, 600); // Small timeout to ensure styling is loaded
    });

    // Fallback: in case window load event already fired
    if (document.readyState === "complete") {
        setTimeout(() => {
            if (loader) loader.classList.add("fade-out");
        }, 600);
    }


    // ---------------------------------------------------------
    // B. DARK / LIGHT MODE THEME TOGGLE
    // ---------------------------------------------------------
    const themeToggle = document.getElementById("theme-toggle");
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const newTheme = currentTheme === "dark" ? "light" : "dark";
            
            document.documentElement.setAttribute("data-theme", newTheme);
            localStorage.setItem("theme", newTheme);
        });
    }


    // ---------------------------------------------------------
    // C. STICKY HEADER & SCROLL PROGRESS
    // ---------------------------------------------------------
    const header = document.getElementById("header");
    const scrollProgress = document.getElementById("scroll-progress");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Header shadow
        if (header) {
            if (scrollTop > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }

        // Scroll Progress Bar
        if (scrollProgress && docHeight > 0) {
            const progressPercent = (scrollTop / docHeight) * 100;
            scrollProgress.style.width = `${progressPercent}%`;
        }
    });


    // ---------------------------------------------------------
    // D. MOBILE HAMBURGER MENU
    // ---------------------------------------------------------
    const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.contains("open");
            navMenu.classList.toggle("open", !isOpen);
            mobileMenuToggle.classList.toggle("active", !isOpen);
        });

        // Close menu when clicking navigation link
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                mobileMenuToggle.classList.remove("active");
            });
        });

        // Close menu when clicking outside of navbar
        document.addEventListener("click", (e) => {
            if (!header.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove("open");
                mobileMenuToggle.classList.remove("active");
            }
        });
    }


    // ---------------------------------------------------------
    // E. ACTIVE LINK ON SCROLL INDICATOR
    // ---------------------------------------------------------
    const sections = document.querySelectorAll("section[id]");

    function activateNavLink() {
        const scrollPosition = window.scrollY + 120; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                const targetLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (targetLink) {
                    navLinks.forEach(link => link.classList.remove("active"));
                    targetLink.classList.add("active");
                }
            }
        });
    }
    window.addEventListener("scroll", activateNavLink);


    // ---------------------------------------------------------
    // F. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
    // ---------------------------------------------------------
    const revealElements = document.querySelectorAll(".reveal");
    
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    // Unobserve once shown
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback: simply show them if observer is unsupported
        revealElements.forEach(el => el.classList.add("active"));
    }


    // ---------------------------------------------------------
    // G. COUNTER ANIMATION FOR STATISTICS
    // ---------------------------------------------------------
    const counters = document.querySelectorAll(".counter");
    
    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute("data-target"), 10);
            let count = 0;
            const duration = 2000; // Total duration in ms
            const stepTime = Math.max(Math.floor(duration / target), 15);
            
            const timer = setInterval(() => {
                count += Math.ceil(target / (duration / stepTime));
                if (count >= target) {
                    counter.innerText = target.toLocaleString() + "+";
                    clearInterval(timer);
                } else {
                    counter.innerText = count.toLocaleString() + "+";
                }
            }, stepTime);
        });
    }

    // Trigger counters when stats section is visible
    const statsWrapper = document.querySelector(".hero-image-wrapper");
    if (statsWrapper && "IntersectionObserver" in window) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        statsObserver.observe(statsWrapper);
    } else {
        animateCounters();
    }


    // ---------------------------------------------------------
    // H. ABOUT SECTION TABS
    // ---------------------------------------------------------
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabPanes = document.querySelectorAll(".tab-pane");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const tabId = btn.getAttribute("data-tab");

            // Remove active states
            tabBtns.forEach(b => b.classList.remove("active"));
            tabPanes.forEach(p => p.classList.remove("active"));

            // Add active states
            btn.classList.add("active");
            const targetPane = document.getElementById(tabId);
            if (targetPane) targetPane.classList.add("active");
        });
    });


    // ---------------------------------------------------------
    // I. TESTIMONIAL SLIDER CAROUSEL
    // ---------------------------------------------------------
    const sliderContainer = document.getElementById("testimonial-slider");
    const slides = document.querySelectorAll(".testimonial-slide");
    const dotsContainer = document.getElementById("slider-dots");
    
    if (sliderContainer && slides.length > 0 && dotsContainer) {
        let currentSlide = 0;
        const slideCount = slides.length;
        let slideInterval;

        // Create dots dynamically
        slides.forEach((_, index) => {
            const dot = document.createElement("button");
            dot.classList.add("dot");
            if (index === 0) dot.classList.add("active");
            dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
            dot.addEventListener("click", () => {
                goToSlide(index);
                resetInterval();
            });
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll(".dot");

        function goToSlide(index) {
            currentSlide = index;
            // Translate slide container
            sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Toggle active dots
            dots.forEach((dot, idx) => {
                dot.classList.toggle("active", idx === currentSlide);
            });
        }

        function nextSlide() {
            let nextIndex = currentSlide + 1;
            if (nextIndex >= slideCount) nextIndex = 0;
            goToSlide(nextIndex);
        }

        function startInterval() {
            slideInterval = setInterval(nextSlide, 5000); // Slide every 5 seconds
        }

        function resetInterval() {
            clearInterval(slideInterval);
            startInterval();
        }

        startInterval();

        // Pause sliding when user hovers testomonials
        sliderContainer.parentElement.addEventListener("mouseenter", () => clearInterval(slideInterval));
        sliderContainer.parentElement.addEventListener("mouseleave", startInterval);
    }


    // ---------------------------------------------------------
    // J. FAQ ACCORDION CODES
    // ---------------------------------------------------------
    const faqTriggers = document.querySelectorAll(".faq-trigger");

    faqTriggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const item = trigger.parentElement;
            const content = item.querySelector(".faq-content");
            const isOpen = item.classList.contains("active");

            // Close all FAQ items
            document.querySelectorAll(".faq-item").forEach(otherItem => {
                otherItem.classList.remove("active");
                const otherTrigger = otherItem.querySelector(".faq-trigger");
                if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
                const otherContent = otherItem.querySelector(".faq-content");
                if (otherContent) otherContent.style.maxHeight = null;
            });

            // If not open, slide open clicked item
            if (!isOpen) {
                item.classList.add("active");
                trigger.setAttribute("aria-expanded", "true");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });


    // ---------------------------------------------------------
    // K. GALLERY LIGHTBOX MODAL
    // ---------------------------------------------------------
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");

    if (lightbox && galleryItems.length > 0) {
        let activeGalleryIndex = -1;

        function openLightbox(index) {
            activeGalleryIndex = index;
            const item = galleryItems[activeGalleryIndex];
            const src = item.getAttribute("data-src");
            const caption = item.getAttribute("data-caption");

            lightboxImg.setAttribute("src", src);
            lightboxCaption.textContent = caption;
            
            lightbox.style.display = "flex";
            lightbox.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden"; // Disable page scrolling
        }

        function closeLightbox() {
            lightbox.style.display = "none";
            lightbox.setAttribute("aria-hidden", "true");
            document.body.style.overflow = ""; // Re-enable page scrolling
        }

        function showNextImage() {
            let nextIndex = activeGalleryIndex + 1;
            if (nextIndex >= galleryItems.length) nextIndex = 0;
            openLightbox(nextIndex);
        }

        function showPrevImage() {
            let prevIndex = activeGalleryIndex - 1;
            if (prevIndex < 0) prevIndex = galleryItems.length - 1;
            openLightbox(prevIndex);
        }

        // Attach click listeners to gallery elements
        galleryItems.forEach((item, index) => {
            item.addEventListener("click", () => openLightbox(index));
        });

        // Close and navigation button listeners
        if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
        if (lightboxNext) lightboxNext.addEventListener("click", showNextImage);
        if (lightboxPrev) lightboxPrev.addEventListener("click", showPrevImage);

        // Click outside image wrapper to exit
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox || e.target.classList.contains("lightbox-content-wrapper")) {
                closeLightbox();
            }
        });

        // Keyboard support
        document.addEventListener("keydown", (e) => {
            if (lightbox.style.display === "flex") {
                if (e.key === "Escape") closeLightbox();
                if (e.key === "ArrowRight") showNextImage();
                if (e.key === "ArrowLeft") showPrevImage();
            }
        });
    }


    // ---------------------------------------------------------
    // L. FORM VALIDATION & INTERACTIVE POPUPS
    // ---------------------------------------------------------
    const appointmentForm = document.getElementById("appointment-form");
    const contactForm = document.getElementById("contact-form");
    const successModal = document.getElementById("success-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalConfirmBtn = document.getElementById("modal-confirm-btn");
    const modalDataBox = document.getElementById("modal-data-box");

    // Email regex checker helper
    const isValidEmail = (email) => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    // Mobile validation helper (requires simple digit checklist)
    const isValidPhone = (phone) => {
        const cleanPhone = phone.replace(/\D/g, "");
        return cleanPhone.length >= 7 && cleanPhone.length <= 15;
    };

    function validateField(inputElement, isValidCondition) {
        const formGroup = inputElement.closest(".form-group");
        if (isValidCondition) {
            formGroup.classList.remove("invalid");
            return true;
        } else {
            formGroup.classList.add("invalid");
            return false;
        }
    }

    // 1. Appointment Booking form submit listener
    if (appointmentForm) {
        appointmentForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const nameEl = document.getElementById("booking-name");
            const phoneEl = document.getElementById("booking-phone");
            const emailEl = document.getElementById("booking-email");
            const deptEl = document.getElementById("booking-dept");
            const dateEl = document.getElementById("booking-date");

            // Evaluate elements
            const isNameValid = validateField(nameEl, nameEl.value.trim() !== "");
            const isPhoneValid = validateField(phoneEl, isValidPhone(phoneEl.value));
            const isEmailValid = validateField(emailEl, isValidEmail(emailEl.value));
            const isDeptValid = validateField(deptEl, deptEl.value !== "");
            const isDateValid = validateField(dateEl, dateEl.value !== "");

            const isFormValid = isNameValid && isPhoneValid && isEmailValid && isDeptValid && isDateValid;

            if (isFormValid) {
                // Compile data for demo visualization
                const deptText = deptEl.options[deptEl.selectedIndex].text;
                
                if (modalDataBox) {
                    modalDataBox.innerHTML = `
                        <p><strong>Patient Name:</strong> ${nameEl.value.trim()}</p>
                        <p><strong>Mobile:</strong> ${phoneEl.value.trim()}</p>
                        <p><strong>Email:</strong> ${emailEl.value.trim()}</p>
                        <p><strong>Department:</strong> ${deptText}</p>
                        <p><strong>Preferred Date:</strong> ${dateEl.value}</p>
                    `;
                }

                // Clear input values
                appointmentForm.reset();
                
                // Show Success Popup
                if (successModal) successModal.classList.add("open");
            }
        });

        // Instant validation on input blur/change
        const nameEl = document.getElementById("booking-name");
        const phoneEl = document.getElementById("booking-phone");
        const emailEl = document.getElementById("booking-email");
        const deptEl = document.getElementById("booking-dept");
        const dateEl = document.getElementById("booking-date");

        if (nameEl) nameEl.addEventListener("input", () => validateField(nameEl, nameEl.value.trim() !== ""));
        if (phoneEl) phoneEl.addEventListener("input", () => validateField(phoneEl, isValidPhone(phoneEl.value)));
        if (emailEl) emailEl.addEventListener("input", () => validateField(emailEl, isValidEmail(emailEl.value)));
        if (deptEl) deptEl.addEventListener("change", () => validateField(deptEl, deptEl.value !== ""));
        if (dateEl) dateEl.addEventListener("change", () => validateField(dateEl, dateEl.value !== ""));
    }

    // 2. Contact form submit listener
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const cNameEl = document.getElementById("contact-name");
            const cEmailEl = document.getElementById("contact-email");
            const cSubjectEl = document.getElementById("contact-subject");
            const cMessageEl = document.getElementById("contact-message");

            const isNameValid = validateField(cNameEl, cNameEl.value.trim() !== "");
            const isEmailValid = validateField(cEmailEl, isValidEmail(cEmailEl.value));
            const isSubValid = validateField(cSubjectEl, cSubjectEl.value !== "");
            const isMsgValid = validateField(cMessageEl, cMessageEl.value.trim() !== "");

            const isFormValid = isNameValid && isEmailValid && isSubValid && isMsgValid;

            if (isFormValid) {
                const subText = cSubjectEl.options[cSubjectEl.selectedIndex].text;
                
                if (modalDataBox) {
                    modalDataBox.innerHTML = `
                        <p><strong>Sender:</strong> ${cNameEl.value.trim()}</p>
                        <p><strong>Email:</strong> ${cEmailEl.value.trim()}</p>
                        <p><strong>Topic:</strong> ${subText}</p>
                        <p><strong>Message Snapshot:</strong> "${cMessageEl.value.substring(0, 50)}..."</p>
                    `;
                }

                // Clear input values
                contactForm.reset();

                // Show Success Popup
                if (successModal) successModal.classList.add("open");
            }
        });

        // Instant validation on input blur/change
        const cNameEl = document.getElementById("contact-name");
        const cEmailEl = document.getElementById("contact-email");
        const cSubjectEl = document.getElementById("contact-subject");
        const cMessageEl = document.getElementById("contact-message");

        if (cNameEl) cNameEl.addEventListener("input", () => validateField(cNameEl, cNameEl.value.trim() !== ""));
        if (cEmailEl) cEmailEl.addEventListener("input", () => validateField(cEmailEl, isValidEmail(cEmailEl.value)));
        if (cSubjectEl) cSubjectEl.addEventListener("change", () => validateField(cSubjectEl, cSubjectEl.value !== ""));
        if (cMessageEl) cMessageEl.addEventListener("input", () => validateField(cMessageEl, cMessageEl.value.trim() !== ""));
    }

    // Modal closing listeners
    function closeSuccessModal() {
        if (successModal) successModal.classList.remove("open");
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeSuccessModal);
    if (modalConfirmBtn) modalConfirmBtn.addEventListener("click", closeSuccessModal);
    if (successModal) {
        successModal.addEventListener("click", (e) => {
            if (e.target === successModal) closeSuccessModal();
        });
    }


    // ---------------------------------------------------------
    // M. BACK TO TOP BUTTON
    // ---------------------------------------------------------
    const backToTopBtn = document.getElementById("back-to-top");

    window.addEventListener("scroll", () => {
        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
