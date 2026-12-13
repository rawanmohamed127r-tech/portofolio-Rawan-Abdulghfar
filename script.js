        // Set Year
        document.getElementById('year').textContent = new Date().getFullYear();

        // 1. Mobile Menu Toggle
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('nav-links');
        const navItems = document.querySelectorAll('.nav-item');

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.remove('fa-xmark');
                hamburger.querySelector('i').classList.add('fa-bars');
            });
        });

        // 2. Navbar Scroll Effect
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // 3. Typing Animation
        const textArray = ["Frontend Developer.", "AI Engineer.", "Graphic Designer.", "Video Editor."];
        const typingElement = document.getElementById('typing-text');
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentText = textArray[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000; // Pause at end of word
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % textArray.length;
                typeSpeed = 500; // Pause before new word
            }

            setTimeout(typeEffect, typeSpeed);
        }
        
        // Start typing effect on load
        document.addEventListener("DOMContentLoaded", () => {
            setTimeout(typeEffect, 1000);
        });

        // 4. Scroll Reveal Animations (Intersection Observer)
        const revealElements = document.querySelectorAll('.reveal');
        
        const revealOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const revealOnScroll = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                } else {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Run once
                }
            });
        }, revealOptions);

        revealElements.forEach(el => {
            revealOnScroll.observe(el);
        });

        // 5. Designs Gallery Filtering Logic
        const filterButtons = document.querySelectorAll('.filter-btn');
        const designCards = document.querySelectorAll('.design-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to current button
                button.classList.add('active');

                const filterCategory = button.getAttribute('data-filter');

                designCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    if (filterCategory === 'all' || cardCategory === filterCategory) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.85)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });

        // 6. Lightbox Event Handlers (افتحي وأغلقي معرض الصور بشكل فوري ومكثف)
        const lightboxModal = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightbox-img');
        const lightboxTitle = document.getElementById('lightbox-title');

        function openLightbox(cardElement) {
            const imgSrc = cardElement.querySelector('img').src;
            const imgAlt = cardElement.querySelector('img').alt;
            const imgTitle = cardElement.querySelector('h4').innerText;

            lightboxImage.src = imgSrc;
            lightboxImage.alt = imgAlt;
            lightboxTitle.innerText = imgTitle;

            lightboxModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // إيقاف التمرير عند فتح الصورة
        }

        function closeLightbox() {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = ''; // إعادة التمرير بعد الإغلاق
        }

        // إغلاق المعرض عند الضغط خارج الصورة
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        });
