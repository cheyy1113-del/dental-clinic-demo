document.addEventListener('DOMContentLoaded', () => {
    // --- STICKY HEADER & ACTIVE NAV LINKS ---
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Set active link based on current path
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        // Handle index.html or exact match
        if (currentPath.endsWith(linkPath) || 
            (currentPath.endsWith('/') && linkPath === 'index.html') ||
            (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // --- MOBILE MENU TOGGLE ---
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle hamburger icon between menu and cross
            if (navMenu.classList.contains('active')) {
                menuBtn.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                `;
            } else {
                menuBtn.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                `;
            }
        });
    }

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) {
                navMenu.classList.remove('active');
                if (menuBtn) {
                    menuBtn.innerHTML = `
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    `;
                }
            }
        });
    });

    // --- SCROLL REVEAL ANIMATION ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- APPOINTMENT BOOKING FORM LOGIC ---
    const bookForm = document.getElementById('appointment-form');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');

    if (bookForm) {
        // Prevent booking past dates
        const dateInput = document.getElementById('booking-date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        bookForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract values
            const name = document.getElementById('booking-name').value.trim();
            const phone = document.getElementById('booking-phone').value.trim();
            const email = document.getElementById('booking-email').value.trim();
            const service = document.getElementById('booking-service').value;
            const doctor = document.getElementById('booking-doctor').value;
            const date = document.getElementById('booking-date').value;
            const time = document.getElementById('booking-time').value;

            // Verification checks
            if (!name || !phone || !service || !doctor || !date || !time) {
                alert('Please fill out all required fields.');
                return;
            }

            // Phone length check
            if (!/^\+?\d{10,14}$/.test(phone.replace(/\s/g, ''))) {
                alert('Please enter a valid phone number (minimum 10 digits).');
                return;
            }

            // Generate Booking ID
            const randomId = Math.floor(1000 + Math.random() * 9000);
            const bookingId = `SDC-2026-${randomId}`;

            // Save to LocalStorage
            const appointment = { bookingId, name, phone, email, service, doctor, date, time, timestamp: new Date().toISOString() };
            let appointments = JSON.parse(localStorage.getItem('dental_appointments')) || [];
            appointments.push(appointment);
            localStorage.setItem('dental_appointments', JSON.stringify(appointments));

            // Populate Success Modal Details
            document.getElementById('modal-id').textContent = bookingId;
            document.getElementById('modal-name').textContent = name;
            document.getElementById('modal-doctor').textContent = doctor;
            document.getElementById('modal-date-time').textContent = `${date} at ${time}`;

            // Display Success Modal
            if (successModal) {
                successModal.classList.add('active');
            }

            // Reset Form
            bookForm.reset();
        });
    }

    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });
    }

    // Close modal if clicking outside content
    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

    // --- CONTACT FORM LOGIC ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (!name || !email || !subject || !message) {
                alert('Please fill out all fields.');
                return;
            }

            // Store inquiry in localStorage
            const inquiry = { name, email, subject, message, timestamp: new Date().toISOString() };
            let inquiries = JSON.parse(localStorage.getItem('dental_inquiries')) || [];
            inquiries.push(inquiry);
            localStorage.setItem('dental_inquiries', JSON.stringify(inquiries));

            alert(`Thank you, ${name}! Your inquiry has been logged successfully. Our team will reach out to you shortly.`);
            contactForm.reset();
        });
    }

    // --- TESTIMONIAL DYNAMIC REVIEWS ---
    const testimonialContainer = document.getElementById('testimonials-list-grid');
    const submitReviewForm = document.getElementById('review-form');

    // List of static Magicpin reviews
    const defaultReviews = [
        {
            name: "Ramanathan Iyer",
            rating: 5,
            text: "Excellent treatment by Dr. Sridhar. He explained the root canal procedure patiently. Highly professional and clean clinic with affordable charges.",
            date: "Magicpin Review"
        },
        {
            name: "Kavya Reddy",
            rating: 5,
            text: "Dr. Bhargavi is amazing with cosmetic dental procedures. Got my teeth whitening and scaling done here, very gentle and no pain at all. Recommended!",
            date: "Magicpin Review"
        },
        {
            name: "Sandeep Goud",
            rating: 5,
            text: "Very reliable periodontist. Got periodontal gum surgery done by Dr. Arun Kumar, recovery was fast and clean. Pragatinagar has the best dental care now.",
            date: "Magicpin Review"
        },
        {
            name: "Manjula Rao",
            rating: 5,
            text: "Took my daughter for orthodontic braces treatment. The team was extremely patient and gentle. The clinic environment is clean and safe.",
            date: "Magicpin Review"
        },
        {
            name: "Prakash K.",
            rating: 5,
            text: "Painless extraction of wisdom tooth by Dr. Shiva Krishna. The surgery took very little time and instructions were given clearly. 5 stars!",
            date: "Magicpin Review"
        }
    ];

    function loadTestimonials() {
        if (!testimonialContainer) return;

        // Fetch user reviews from local storage
        const userReviews = JSON.parse(localStorage.getItem('dental_user_reviews')) || [];
        const allReviews = [...defaultReviews, ...userReviews];

        testimonialContainer.innerHTML = '';

        allReviews.forEach(rev => {
            const stars = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
            const initials = rev.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'P';

            const card = document.createElement('div');
            card.className = 'testimonial-card reveal';
            card.innerHTML = `
                <div class="testimonial-rating">${stars}</div>
                <p>"${rev.text}"</p>
                <div class="testimonial-author">
                    <div class="author-avatar">${initials}</div>
                    <div class="author-details">
                        <h4>${rev.name}</h4>
                        <span>${rev.date || 'Verified Patient'}</span>
                    </div>
                </div>
            `;
            testimonialContainer.appendChild(card);
        });

        // Trigger reveal check since elements are newly added
        const newReveals = testimonialContainer.querySelectorAll('.reveal');
        newReveals.forEach(el => revealObserver.observe(el));
    }

    if (submitReviewForm) {
        submitReviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('review-name').value.trim();
            const rating = parseInt(document.getElementById('review-rating').value);
            const text = document.getElementById('review-text').value.trim();

            if (!name || !rating || !text) {
                alert('Please fill out all review fields.');
                return;
            }

            const newReview = { name, rating, text, date: 'Verified Patient Review' };
            let userReviews = JSON.parse(localStorage.getItem('dental_user_reviews')) || [];
            userReviews.unshift(newReview); // Put newest reviews at the top of user list
            localStorage.setItem('dental_user_reviews', JSON.stringify(userReviews));

            alert('Thank you for sharing your experience! Your review is now published.');
            submitReviewForm.reset();
            loadTestimonials();
        });
    }

    // Call load on startup
    loadTestimonials();
});
