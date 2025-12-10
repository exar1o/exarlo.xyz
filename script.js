document.addEventListener('DOMContentLoaded', () => {

    // 1. Typewriter Effect
    const textToType = "I analyze, break, and secure systems with a strong focus on Linux environments, reverse engineering, and practical security research.";
    const typingElement = document.getElementById('typing-text');
    let charIndex = 0;

    function typeWriter() {
        if (typingElement && charIndex < textToType.length) {
            typingElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 30);
        }
    }
    if (typingElement) setTimeout(typeWriter, 1000);

    // 2. Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 3. TECHNOLOGIES SECTION LOGIC
    // Search Filter
    const techSearch = document.getElementById('tech-search');
    const techCards = document.querySelectorAll('.tech-card');

    if (techSearch) {
        techSearch.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();

            techCards.forEach(card => {
                let hasVisibleItems = false;
                const items = card.querySelectorAll('.tech-item');

                items.forEach(item => {
                    const text = item.textContent.toLowerCase();
                    const desc = item.getAttribute('data-desc') ? item.getAttribute('data-desc').toLowerCase() : '';

                    if (text.includes(term) || desc.includes(term)) {
                        item.classList.remove('hidden');
                        hasVisibleItems = true;
                    } else {
                        item.classList.add('hidden');
                    }
                });

                // If card has visible items, show card. Otherwise hide.
                if (hasVisibleItems) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    }

    // Expand/Collapse Cards
    const techHeaders = document.querySelectorAll('.tech-header');

    techHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const card = header.parentElement;
            const content = card.querySelector('.tech-content');

            // Toggle active class for icon rotation
            card.classList.toggle('active');

            // Toggle visibility
            if (content.style.display === "none") {
                content.style.display = "flex";
            } else {
                content.style.display = "none";
            }
        });
    });

    // 4. Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category').includes(filterValue)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 5. Project Modals
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-modal');

    // Function to open modal (exposed to window for inline onclick in HTML)
    window.openModal = function (projectId) {
        const contentSource = document.getElementById(projectId);
        if (contentSource && modalBody) {
            modalBody.innerHTML = contentSource.innerHTML;
            modal.style.display = "block";
        }
    };

    // Close when clicking X
    if (closeBtn) {
        closeBtn.onclick = function () {
            modal.style.display = "none";
        };
    }

    // Close when clicking outside
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };

    // 6. Scroll Animation
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
});
