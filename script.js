/* 
========================================================================
   RAJ DARBAR A BANQUET PALACE - GLOBAL JAVASCRIPT
   Interactions, Animations, and Loader controls
   Developed by BeatLabs
========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Loading Screen Controller
    // ----------------------------------------------------
    const loader = document.getElementById('page-loader');
    const minimumLoadingTime = 700; // Snappy visual load
    const startTime = Date.now();

    const hideLoader = () => {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(0, minimumLoadingTime - elapsedTime);

        setTimeout(() => {
            if (loader) {
                loader.classList.add('loaded');
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 600);
            }
        }, remainingTime);
    };

    hideLoader();

    // ----------------------------------------------------
    // 2. Sticky Header Scroll Effect
    // ----------------------------------------------------
    const header = document.querySelector('header');
    
    const handleScroll = () => {
        if (header) {
            if (window.scrollY > 30) {
                header.style.background = 'rgba(15, 21, 38, 0.85)';
                header.style.backdropFilter = 'blur(20px)';
                header.style.webkitBackdropFilter = 'blur(20px)';
                header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
                header.style.top = '10px';
                header.style.width = 'calc(100% - 20px)';
            } else {
                header.style.background = 'var(--glass-bg)';
                header.style.backdropFilter = 'blur(16px)';
                header.style.webkitBackdropFilter = 'blur(16px)';
                header.style.boxShadow = 'var(--glass-shadow)';
                header.style.top = '20px';
                header.style.width = 'calc(100% - 40px)';
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // ----------------------------------------------------
    // 3. Responsive Mobile Menu Toggler
    // ----------------------------------------------------
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    if (hamburger && navLinksContainer && header) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (!header.contains(e.target) && navLinksContainer.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('active');
            }
        });
    }

    // ----------------------------------------------------
    // 4. Scroll Reveal Animations (Intersection Observer)
    // ----------------------------------------------------
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    };

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(revealCallback, observerOptions);
        const animatedElements = document.querySelectorAll('.reveal-on-scroll');
        animatedElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        const animatedElements = document.querySelectorAll('.reveal-on-scroll');
        animatedElements.forEach(el => {
            el.classList.add('revealed');
        });
    }

    // ----------------------------------------------------
    // 5. Gallery Filter Controls (for gallery.html)
    // ----------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length > 0 && galleryItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    
                    item.style.transform = 'scale(0.85)';
                    item.style.opacity = '0';
                    
                    setTimeout(() => {
                        if (filterValue === 'all' || itemCategory === filterValue) {
                            item.style.display = 'block';
                            setTimeout(() => {
                                item.style.transform = 'scale(1)';
                                item.style.opacity = '1';
                            }, 50);
                        } else {
                            item.style.display = 'none';
                        }
                    }, 200);
                });
            });
        });
    }

    // ----------------------------------------------------
    // 6. Custom Lightbox Modal
    // ----------------------------------------------------
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxCaption = document.querySelector('.lightbox-caption p');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (lightbox && lightboxImg && galleryItems.length > 0) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                const title = item.querySelector('.gallery-title');
                
                if (img) {
                    lightboxImg.src = img.src;
                    lightboxCaption.textContent = title ? title.textContent : 'Raj Darbar A Banquet Palace';
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        };

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // ----------------------------------------------------
    // 7. Interactive Accordion FAQ Toggles (for index.html)
    // ----------------------------------------------------
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const questionBtn = item.querySelector('.faq-question');
            if (questionBtn) {
                questionBtn.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');
                    faqItems.forEach(el => el.classList.remove('active'));
                    if (!isActive) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }

    // ----------------------------------------------------
    // 8. Typewriter Terminal Simulation (for devs.html)
    // ----------------------------------------------------
    const terminalText = document.getElementById('terminal-output');
    if (terminalText) {
        const rawText = `guest@beatlabs:~$ cat beatlabs_profile.json\n\n{\n  "developer": "BeatLabs",\n  "services": {\n    "frontend": "UI/UX Architecture & Modern Styling",\n    "backend": "Scalable Systems & Secure Operations"\n  },\n  "contact": {\n    "website": "https://beatlabs.oneapp.dev",\n    "instagram": "https://instagram.com/_Beat_labs",\n    "email": "mailto:beatwave790@gmail.com"\n  },\n  "status": "Available for custom projects"\n}\n\nguest@beatlabs:~$ `;
        
        let index = 0;
        terminalText.innerHTML = '';
        
        const type = () => {
            if (index < rawText.length) {
                const char = rawText[index];
                if (char === '\n') {
                    terminalText.innerHTML += '<br>';
                } else {
                    terminalText.innerHTML += char;
                }
                index++;
                
                // Typing speed settings: slower for commands, faster for json output
                let delay = 15;
                if (rawText.substring(index - 4, index).includes('cat ')) {
                    delay = 180;
                } else if (rawText.substring(index - 1, index) === '$') {
                    delay = 500;
                }
                
                setTimeout(type, delay);
            } else {
                // Add blinking terminal cursor element
                terminalText.innerHTML += '<span class="terminal-cursor"></span>';
                
                // Replace URLs in terminal output with active anchor tags
                let content = terminalText.innerHTML;
                content = content.replace(/(https?:\/\/beatlabs\.oneapp\.dev)/g, '<a href="$1" target="_blank">$1</a>');
                content = content.replace(/(https?:\/\/instagram\.com\/_Beat_labs)/g, '<a href="$1" target="_blank">@_Beat_labs</a>');
                content = content.replace(/(mailto:beatwave790@gmail.com)/g, '<a href="$1">beatwave790@gmail.com</a>');
                terminalText.innerHTML = content;
            }
        };
        
        setTimeout(type, 900); // Start typing after loader finishes
    }

    // ----------------------------------------------------
    // 9. Call-to-Book Enquiry Form Submit Handler
    // ----------------------------------------------------
    const handleFormSubmit = (formElement) => {
        formElement.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = formElement.querySelector('[id^="form-name"]');
            const phoneInput = formElement.querySelector('[id^="form-phone"]');
            const dateInput = formElement.querySelector('[id^="form-date"]');
            
            const name = nameInput ? nameInput.value.trim() : '';
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const date = dateInput ? dateInput.value : '';

            if (!name || !phone || !date) {
                alert('Please fill in all required fields (Name, Phone Number, and Event Date).');
                return;
            }

            // Create glassmorphic success modal redirecting to CALL
            const successOverlay = document.createElement('div');
            successOverlay.style.position = 'fixed';
            successOverlay.style.inset = '0';
            successOverlay.style.background = 'rgba(8, 12, 22, 0.95)';
            successOverlay.style.backdropFilter = 'blur(12px)';
            successOverlay.style.webkitBackdropFilter = 'blur(12px)';
            successOverlay.style.zIndex = '11000';
            successOverlay.style.display = 'flex';
            successOverlay.style.alignItems = 'center';
            successOverlay.style.justifyContent = 'center';
            successOverlay.style.opacity = '0';
            successOverlay.style.transition = 'opacity 0.4s ease';

            const successCard = document.createElement('div');
            successCard.className = 'glass-panel';
            successCard.style.padding = '40px';
            successCard.style.maxWidth = '480px';
            successCard.style.width = '90%';
            successCard.style.textAlign = 'center';
            successCard.style.transform = 'scale(0.9)';
            successCard.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';

            successCard.innerHTML = `
                <div style="width:64px; height:64px; border-radius:50%; background:var(--accent-gold); color:var(--bg-primary); margin:0 auto 24px auto; display:flex; align-items:center; justify-content:center; font-size:1.8rem;">
                    <i class="fa-solid fa-phone"></i>
                </div>
                <h3 style="font-family:var(--font-heading); font-size:1.8rem; color:var(--text-primary); margin-bottom:12px;">Call Required to Confirm</h3>
                <p style="color:var(--text-secondary); font-size:0.95rem; margin-bottom:24px;">Thanks ${name}. Your request is pre-registered, but bookings are <strong>exclusively finalized via phone call</strong>. Please call us now to secure your date!</p>
                <div style="display:flex; flex-direction:column; gap:12px;">
                    <a href="tel:8210939781" class="btn btn-primary btn-call-pulse" style="width:100%;">
                        <i class="fa-solid fa-phone"></i> Call +91 82109 39781
                    </a>
                    <button class="btn btn-secondary" id="success-close-btn" style="width:100%;">Close Notice</button>
                </div>
            `;

            successOverlay.appendChild(successCard);
            document.body.appendChild(successOverlay);
            document.body.style.overflow = 'hidden';

            setTimeout(() => {
                successOverlay.style.opacity = '1';
                successCard.style.transform = 'scale(1)';
            }, 50);

            const dismissBtn = successOverlay.querySelector('#success-close-btn');
            dismissBtn.addEventListener('click', () => {
                successOverlay.style.opacity = '0';
                successCard.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    successOverlay.remove();
                    document.body.style.overflow = '';
                    formElement.reset();
                }, 400);
            });
        });
    };

    const enquiryForms = document.querySelectorAll('#booking-enquiry-form, #booking-enquiry-form-home');
    enquiryForms.forEach(form => {
        handleFormSubmit(form);
    });
});
