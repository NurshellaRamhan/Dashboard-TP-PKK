// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ==========================================================================
// DATA PROYEK DUMMY UNTUK MODAL
// ==========================================================================
const projectData = {
    1: {
        title: "Modern Dashboard UI",
        img: "https://placehold.co/800x500/8EC5FC/1E293B?text=Dashboard+Detail",
        tags: ["HTML", "CSS", "JS", "Chart.js"],
        desc: "Dashboard analitik komprehensif yang dirancang dengan pendekatan desain glassmorphism. Dilengkapi dengan grafik interaktif, mode responsif, dan layout yang sangat bersih untuk meningkatkan pengalaman pengguna saat membaca data kompleks.",
        demo: "#",
        github: "#"
    },
    2: {
        title: "E-Commerce Platform",
        img: "https://placehold.co/800x500/D8B4FE/1E293B?text=E-Commerce+Detail",
        tags: ["Node.js", "React", "MongoDB", "Stripe"],
        desc: "Platform e-commerce fullstack yang memiliki fitur keranjang belanja, manajemen stok, checkout dengan integrasi payment gateway Stripe, dan dashboard admin terpisah. Arsitektur REST API dengan autentikasi JWT.",
        demo: "#",
        github: "#"
    },
    3: {
        title: "SaaS Landing Page",
        img: "https://placehold.co/800x500/4FA8FF/fff?text=Landing+Detail",
        tags: ["GSAP", "CSS", "HTML", "Figma"],
        desc: "Halaman landing untuk produk SaaS dengan animasi scroll yang sangat memukau menggunakan GSAP. Fokus pada conversion rate optimization dengan tata letak typography yang rapi dan call-to-action yang menonjol.",
        demo: "#",
        github: "#"
    }
};

// ==========================================================================
// PRELOADER & INITIAL ANIMATIONS
// ==========================================================================
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    
    // Hide preloader
    gsap.to(preloader, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
            preloader.style.display = 'none';
            initHeroAnimation();
        }
    });
});

function initHeroAnimation() {
    const tl = gsap.timeline();
    
    tl.from('.profile-frame', {
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.5)'
    })
    .from('.hero-name', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    }, "-=0.4")
    .from('.hero-tagline', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    }, "-=0.4")
    .from('.hero-cta .btn', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'elastic.out(1, 0.7)'
    }, "-=0.2");
}

// ==========================================================================
// AMBIENT ORBS ANIMATION
// ==========================================================================
gsap.to(".orb-1", {
    x: 100,
    y: 50,
    scale: 1.1,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.to(".orb-2", {
    x: -80,
    y: -100,
    scale: 1.2,
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.to(".orb-3", {
    x: 50,
    y: -80,
    scale: 0.9,
    duration: 7,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

// ==========================================================================
// NAVBAR & SCROLL LOGIC
// ==========================================================================
const navbar = document.querySelector('.glass-navbar');
const scrollTopBtn = document.getElementById('scrollToTop');
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    // Navbar Shrink & Blur enhancement
    if (window.scrollY > 50) {
        gsap.to(navbar, {
            padding: '10px 24px',
            width: '100%',
            maxWidth: '1000px',
            backdropFilter: 'blur(24px)',
            duration: 0.3
        });
    } else {
        gsap.to(navbar, {
            padding: '16px 32px',
            width: '90%',
            maxWidth: '800px',
            backdropFilter: 'blur(16px)',
            duration: 0.3
        });
    }
    
    // Scroll to Top Button
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
    
    // Active Menu Highlight
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile Menu
const mobileBtn = document.querySelector('.mobile-menu-btn');
const closeBtn = document.querySelector('.close-menu-btn');
const mobileOverlay = document.querySelector('.mobile-menu-overlay');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

mobileBtn.addEventListener('click', () => {
    mobileOverlay.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    mobileOverlay.classList.remove('active');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileOverlay.classList.remove('active');
    });
});

// ==========================================================================
// SCROLLTRIGGER ANIMATIONS
// ==========================================================================
// Fade + TranslateY for generic sections
gsap.utils.toArray('.about-card, .contact-wrapper').forEach(element => {
    gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });
});

// Stagger for Stats & Skills
gsap.from('.stat-card', {
    scrollTrigger: {
        trigger: '.stats-grid',
        start: "top 85%",
    },
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.out"
});

gsap.from('.skill-card', {
    scrollTrigger: {
        trigger: '.skills-grid',
        start: "top 85%",
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "back.out(1.2)"
});

// Timeline line drawing
gsap.from('.timeline-line', {
    scrollTrigger: {
        trigger: '.timeline-container',
        start: "top 80%",
        end: "bottom 80%",
        scrub: 1
    },
    scaleY: 0,
    transformOrigin: "top center",
    ease: "none"
});

// Timeline nodes
gsap.utils.toArray('.timeline-item').forEach(item => {
    gsap.from(item.querySelector('.timeline-node'), {
        scrollTrigger: {
            trigger: item,
            start: "top 80%",
        },
        scale: 0,
        opacity: 0,
        duration: 0.4,
        ease: "back.out(1.5)"
    });
    
    gsap.from(item.querySelector('.timeline-content'), {
        scrollTrigger: {
            trigger: item,
            start: "top 80%",
        },
        x: -30,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
        ease: "power2.out"
    });
});

// Project Cards Stagger
gsap.from('.project-card', {
    scrollTrigger: {
        trigger: '.projects-grid',
        start: "top 85%",
    },
    y: 50,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: "power2.out"
});

// Card Hover Animation (GSAP)
document.querySelectorAll('.project-card, .skill-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { scale: 1.03, duration: 0.3, ease: "power1.out" });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { scale: 1, duration: 0.3, ease: "power1.out" });
    });
});

// ==========================================================================
// PROJECT FILTERING
// ==========================================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                gsap.to(card, { scale: 1, opacity: 1, duration: 0.4, display: 'block' });
            } else {
                gsap.to(card, { scale: 0.8, opacity: 0, duration: 0.4, display: 'none' });
            }
        });
    });
});

// ==========================================================================
// PROJECT MODAL LOGIC
// ==========================================================================
const modal = document.getElementById('project-modal');
const modalCloseBtn = document.querySelector('.modal-close');

projectCards.forEach(card => {
    card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        const data = projectData[id];
        
        if(data) {
            // Populate Modal
            document.getElementById('modal-img').src = data.img;
            document.getElementById('modal-title').textContent = data.title;
            document.getElementById('modal-desc').textContent = data.desc;
            document.getElementById('modal-demo-link').href = data.demo;
            document.getElementById('modal-github-link').href = data.github;
            
            // Populate Tags
            const tagsContainer = document.getElementById('modal-tags');
            tagsContainer.innerHTML = '';
            data.tags.forEach(tag => {
                const span = document.createElement('span');
                span.classList.add('tag');
                span.textContent = tag;
                tagsContainer.appendChild(span);
            });
            
            // Show Modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // prevent scrolling
            
            // Modal entrance animation
            gsap.fromTo('.modal-content', 
                { scale: 0.9, opacity: 0 }, 
                { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.2)" }
            );
        }
    });
});

modalCloseBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

function closeModal() {
    gsap.to('.modal-content', { 
        scale: 0.9, 
        opacity: 0, 
        duration: 0.3, 
        onComplete: () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// ==========================================================================
// CONTACT FORM LOGIC (Validasi & Toast)
// ==========================================================================
const contactForm = document.getElementById('contact-form');
const toast = document.getElementById('toast');

// Input focus animation
const glassInputs = document.querySelectorAll('.glass-input');
glassInputs.forEach(input => {
    input.addEventListener('focus', () => {
        gsap.to(input, { scale: 1.02, duration: 0.2 });
    });
    input.addEventListener('blur', () => {
        gsap.to(input, { scale: 1, duration: 0.2 });
    });
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validasi basic
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (name && email && message) {
        // Animasi micro-bounce button
        const submitBtn = document.querySelector('.submit-btn');
        gsap.fromTo(submitBtn, 
            { scale: 0.95 }, 
            { scale: 1, duration: 0.3, ease: "back.out(2)" }
        );
        
        /* 
        ========================================================
        PLACEHOLDER UNTUK REQUEST API (FORMSPREE / EMAILJS)
        Contoh pakai Fetch API:
        fetch('URL_ENDPOINT_ANDA', {
            method: 'POST',
            body: new FormData(contactForm),
            headers: { 'Accept': 'application/json' }
        }).then(...)
        ========================================================
        */
        
        // Simulasi sukses
        showToast("Pesan berhasil terkirim!", true);
        contactForm.reset();
    } else {
        showToast("Mohon lengkapi semua field.", false);
    }
});

function showToast(message, isSuccess) {
    const toastMsg = document.getElementById('toast-message');
    const toastIcon = document.getElementById('toast-icon');
    
    toastMsg.textContent = message;
    
    if(isSuccess) {
        toastIcon.className = 'ph ph-check-circle';
        toastIcon.style.color = 'var(--accent-primary)';
    } else {
        toastIcon.className = 'ph ph-warning-circle';
        toastIcon.style.color = '#EF4444'; // Red for error
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
