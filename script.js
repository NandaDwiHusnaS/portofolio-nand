// 1. Preloader Logic (3 Seconds)
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.visibility = 'hidden';
        }, 500);
    }, 3000); // 3000ms = 3 detik
});

// 2. Custom Cursor Logic
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

window.addEventListener('mousemove', (e) => {
    const { clientX: x, clientY: y } = e;

    cursorDot.style.left = `${x}px`;
    cursorDot.style.top = `${y}px`;

    // Ring sedikit terlambat (lag effect)
    cursorRing.animate({
        left: `${x}px`,
        top: `${y}px`
    }, { duration: 500, fill: "forwards" });
});

// 3. Toggle Sidebar & Overlay
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function toggleSidebar() {
    navMenu.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
    // Animasi hamburger
    navToggle.classList.toggle('open');
}

navToggle.addEventListener('click', toggleSidebar);
sidebarOverlay.addEventListener('click', toggleSidebar);

// Gabungan Logika: Tutup Sidebar + Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');

        // Jika hanya berisi #, jangan lakukan apa-apa
        if (targetId === '#') return;

        e.preventDefault();
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            // 1. CEK: Gunakan nama fungsi yang benar 'toggleSidebar'
            // Tutup sidebar jika sedang terbuka (khusus mobile)
            if (navMenu.classList.contains('active')) {
                toggleSidebar();
            }

            // 2. Eksekusi Scroll dengan perhitungan offset (agar tidak tertutup navbar)
            const navbarHeight = 80;
            const targetPosition = targetSection.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // 3. Set active class secara manual
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// Project Filtering Logic
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Active button UI
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => card.style.opacity = '1', 10);
            } else {
                card.style.opacity = '0';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
});

// --- Back to Top Logic ---
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Update Link Aktif saat Scroll (Opsional namun sangat disarankan)
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = 'home'; // Set default to home
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Use a dynamic threshold based on window height
        if (window.scrollY >= (sectionTop - window.innerHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    // Bisa ditambahkan efek shadow pada navbar saat scroll
});

// --- Language Translation Logic ---
const langToggleBtn = document.getElementById('langToggle');
const langIdSpan = document.querySelector('.lang-id');
const langEnSpan = document.querySelector('.lang-en');

let currentLang = localStorage.getItem('lang') || 'en';

const dict = {
    'en': {
        // --- Navigation ---
        '.nav-link[data-section="home"] .nav-link-text': 'Home',
        '.nav-link[data-section="about"] .nav-link-text': 'About',
        '.nav-link[data-section="experience"] .nav-link-text': 'Experience',
        '.nav-link[data-section="skills"] .nav-link-text': 'Skills',
        '.nav-link[data-section="projects"] .nav-link-text': 'Portfolio',
        '.nav-link[data-section="education"] .nav-link-text': 'Education',
        '.nav-link[data-section="contact"] .nav-link-text': 'Contact',

        // --- Hero Section ---
        '.badge': '🚀 Available for Work',
        '.hero-text-content h1': 'Hi, I\'m <span class="text-gradient">Nanda Dwi Husna Sadikin</span>',
        '.job-title': 'Informatics Engineer | Data Science & Web Dev Enthusiast',
        '.hero-description': 'Bachelor of Informatics Engineering graduate from <strong>Adhirajasa Reswara Sanjaya University</strong> with a strong interest in data management and data-driven solutions. Experienced in handling data and supporting system operations.',
        '.hero-btns a.btn-primary': 'View Portfolio',
        '.hero-btns a.btn-outline': '<i class="fas fa-download"></i> Download CV',

        // --- About Section ---
        '#about .section-title': 'About Me',
        '.about-info p:nth-child(1)': 'I am an Informatics Engineering graduate from Adhirajasa Reswara Sanjaya University with a strong interest in data processing, Data Science, and software development.During my studies, I learned various data analysis processes including data preparation, data cleaning, Exploratory Data Analysis(EDA), and data visualization.',
        '.about-info p:nth-child(2)': 'In addition to my interest in data, I also have experience in system development and maintenance during my internship, including application troubleshooting and website management. I enjoy solving complex problems through clean code, accurate data analysis, and the development of effective digital solutions.',
        '.about-education .sub-title': '<i class="fas fa-graduation-cap"></i> Education',
        '.about-education .edu-item:nth-child(2) h4': 'Bachelor of Informatics Engineering',
        '.about-education .edu-item:nth-child(2) p': 'Adhirajasa Reswara Sanjaya University',
        '.about-education .edu-item:nth-child(3) h4': 'Software Engineering',
        '.about-education .edu-item:nth-child(3) p': 'SMK Negeri 7 Baleendah',
        
        // --- Experience Section ---
        '#experience .section-title': 'Work Experience',
            // PT. Arkamaya
            '.timeline-item:nth-child(1) .timeline-company': 'Web Developer Intern',
            '.timeline-item:nth-child(1) .timeline-location': '<i class="fas fa-building"></i> PT. Arkamaya - Bandung',
            '.timeline-item:nth-child(1) .badge-magang': 'Internship',
            '.timeline-item:nth-child(1) .timeline-date': '<i class="fas fa-calendar-alt"></i> May 2024 – January 2025',
            '.timeline-item:nth-child(1) .timeline-tasks li:nth-child(1) span': 'Assisted in the maintenance and troubleshooting of corporate management systems to ensure smooth user operations.',
            '.timeline-item:nth-child(1) .timeline-tasks li:nth-child(2) span': 'Identified Frontend and Backend bugs and provided systematic technical solutions.',
            '.timeline-item:nth-child(1) .timeline-tasks li:nth-child(3) span': 'Managed system documentation using GitLab as version control for efficient team coordination.',

            // CV. Cyberlabs
            '.timeline-item:nth-child(2) .timeline-company': 'Programmer Intern',
            '.timeline-item:nth-child(2) .timeline-location': '<i class="fas fa-building"></i> CV. Cyberlabs - Bandung',
            '.timeline-item:nth-child(2) .badge-magang': 'Internship',
            '.timeline-item:nth-child(2) .timeline-date': '<i class="fas fa-calendar-alt"></i> January 2020 – April 2020',
            '.timeline-item:nth-child(2) .timeline-tasks li:nth-child(1) span': 'Developed company profile websites by implementing CRUD (Create, Read, Update, Delete) functionalities.',
            '.timeline-item:nth-child(2) .timeline-tasks li:nth-child(2) span': 'Designed progressive concepts and workflows for innovative marketplace platform development.',
            '.timeline-item:nth-child(2) .timeline-tasks li:nth-child(3) span': 'Mastered Git for source code management along with deployment and hosting management using FileZilla.',

            // RevoU
            '.timeline-item:nth-child(3) .timeline-company': 'Data & Software Engineering',
            '.timeline-item:nth-child(3) .timeline-location': '<i class="fas fa-university"></i> RevoU (Independent Study)',
            '.timeline-item:nth-child(3) .badge-freelance': 'Education',
            '.timeline-item:nth-child(3) .timeline-date': '<i class="fas fa-calendar-alt"></i> Aug 2023 – Dec 2023',
            '.timeline-item:nth-child(3) .timeline-tasks li:nth-child(1) span': 'Studied Data Analytics and Software Engineering fundamentals, including data processing, databases, and software development lifecycles.',
            '.timeline-item:nth-child(3) .timeline-tasks li:nth-child(2) span': 'Collaborated on E-commerce website projects focusing on backend development and implementing features like authentication and product management.',
            '.timeline-item:nth-child(3) .timeline-tasks li:nth-child(3) span': 'Performed data analysis on video game datasets to generate business insights and market trend recommendations.',

        // --- Skill Section ---
        '#skills .section-title': 'Technical Skills',

        // --- Project Section ---
        '#projects .section-title': 'Featured Projects',

        // --- Education Section ---
        '#education .section-title': 'Education & Certification',
    },
    'id': {
         // --- Navigation ---
        '.nav-link[data-section="home"] .nav-link-text': 'Beranda',
        '.nav-link[data-section="about"] .nav-link-text': 'Tentang',
        '.nav-link[data-section="experience"] .nav-link-text': 'Pengalaman',
        '.nav-link[data-section="skills"] .nav-link-text': 'Keahlian',
        '.nav-link[data-section="projects"] .nav-link-text': 'Portofolio',
        '.nav-link[data-section="education"] .nav-link-text': 'Pendidikan',
        '.nav-link[data-section="contact"] .nav-link-text': 'Kontak',

        // --- Hero Section ---
        '.badge': '🚀 Tersedia untuk Bekerja',
        '.hero-text-content h1': 'Halo, Saya <span class="text-gradient">Nanda Dwi Husna Sadikin</span>',
        '.job-title': 'Teknik Informatika | Antusias Data Science & Web Dev',
        '.hero-description': 'Lulusan S1 Teknik Informatika dari <strong>Universitas Adhirajasa Reswara Sanjaya</strong> dengan minat kuat di bidang manajemen data dan solusi berbasis data. Berpengalaman dalam menangani data dan mendukung operasional sistem.',
        '.hero-btns a.btn-primary': 'Lihat Portofolio',
        '.hero-btns a.btn-outline': '<i class="fas fa-download"></i> Unduh CV',

        // --- About Section ---
        '#about .section-title': 'Tentang Saya',
        '.about-info p:nth-child(1)': 'Saya adalah lulusan Teknik Informatika dari Universitas Adhirajasa Reswara Sanjaya yang memiliki antusiasme tinggi dalam dunia pengolahan data, Data Science, dan pengembangan perangkat lunak.Selama masa studi, saya mempelajari proses analisis data mulai dari data preparation, data cleaning, Exploratory Data Analysis (EDA) hingga visualisasi data.',
        '.about-info p:nth-child(2)': 'Selain memiliki minat dalam bidang data, saya juga memiliki pengalaman dalam pengembangan dan pemeliharaan sistem selama masa magang, termasuk troubleshooting aplikasi dan pengelolaan website. Saya senang memecahkan masalah kompleks melalui kode yang bersih, analisis data yang akurat, serta pengembangan solusi digital yang efektif.',
        '.about-education .sub-title': '<i class="fas fa-graduation-cap"></i> Pendidikan',
        '.about-education .edu-item:nth-child(2) h4': 'S1 Teknik Informatika',
        '.about-education .edu-item:nth-child(2) p': 'Universitas Adhirajasa Reswara Sanjaya',
        '.about-education .edu-item:nth-child(3) h4': 'Rekayasa Perangkat Lunak',
        '.about-education .edu-item:nth-child(3) p': 'SMK Negeri 7 Baleendah',

        // Experience Section 
        '#experience .section-title': 'Pengalaman Kerja',
            // PT. Arkamaya
            '.timeline-item:nth-child(1) .timeline-company': 'Web Developer Intern',
            '.timeline-item:nth-child(1) .timeline-location': '<i class="fas fa-building"></i> PT. Arkamaya - Bandung',
            '.timeline-item:nth-child(1) .badge-magang': 'Magang',
            '.timeline-item:nth-child(1) .timeline-date': '<i class="fas fa-calendar-alt"></i> Mei 2024 – Januari 2025',
            '.timeline-item:nth-child(1) .timeline-tasks li:nth-child(1) span': 'Membantu pemeliharaan dan troubleshooting sistem manajemen perusahaan untuk memastikan kelancaran operasional user.',
            '.timeline-item:nth-child(1) .timeline-tasks li:nth-child(2) span': 'Melakukan identifikasi bug pada Frontend dan Backend serta memberikan solusi perbaikan secara sistematis.',
            '.timeline-item:nth-child(1) .timeline-tasks li:nth-child(3) span': 'Mengelola dokumentasi sistem menggunakan GitLab sebagai version control untuk koordinasi tim yang efisien.',

            // CV. Cyberlabs
            '.timeline-item:nth-child(2) .timeline-company': 'Programmer Intern',
            '.timeline-item:nth-child(2) .timeline-location': '<i class="fas fa-building"></i> CV. Cyberlabs - Bandung',
            '.timeline-item:nth-child(2) .badge-magang': 'Magang',
            '.timeline-item:nth-child(2) .timeline-date': '<i class="fas fa-calendar-alt"></i> Januari 2020 – April 2020',
            '.timeline-item:nth-child(2) .timeline-tasks li:nth-child(1) span': 'Mengembangkan website profil perusahaan dengan mengimplementasikan fitur CRUD (Create, Read, Update, Delete).',
            '.timeline-item:nth-child(2) .timeline-tasks li:nth-child(2) span': 'Merancang konsep dan langkah-langkah progresif dalam pengembangan platform marketplace yang inovatif.',
            '.timeline-item:nth-child(2) .timeline-tasks li:nth-child(3) span': 'Mempelajari penggunaan Git untuk manajemen source code serta melakukan deployment dan pengelolaan hosting menggunakan FileZilla.',

            // RevoU
            '.timeline-item:nth-child(3) .timeline-company': 'Data & Software Engineering',
            '.timeline-item:nth-child(3) .timeline-location': '<i class="fas fa-university"></i> RevoU (Studi Independen)',
            '.timeline-item:nth-child(3) .badge-freelance': 'Pendidikan',
            '.timeline-item:nth-child(3) .timeline-date': '<i class="fas fa-calendar-alt"></i> Agu 2023 – Des 2023',
            '.timeline-item:nth-child(3) .timeline-tasks li:nth-child(1) span': 'Mempelajari dasar Data Analyst dan Software Engineering, termasuk pengolahan data, database, serta alur pengembangan perangkat lunak.',
            '.timeline-item:nth-child(3) .timeline-tasks li:nth-child(2) span': 'Terlibat dalam proyek pengembangan website E-commerce dengan fokus pada pengembangan backend dan implementasi fitur utama.',
            '.timeline-item:nth-child(3) .timeline-tasks li:nth-child(3) span': 'Melakukan analisis data pada dataset video games untuk menghasilkan insight, rekomendasi, dan strategi bisnis.',

        // --- Skill Section ---
        '#skills .section-title': 'Keahlian Teknis',

        // --- Project Section ---
        '#projects .section-title': 'Proyek Pilihan',

        // --- education section ---
        '#education .section-title': 'Pendidikan & Sertifikasi',
    }
};

function translatePage(lang) {
    const texts = dict[lang];
    for (const selector in texts) {
        const el = document.querySelector(selector);
        if (el) {
            el.innerHTML = texts[selector];
        }
    }

    if (langIdSpan && langEnSpan) {
        langIdSpan.classList.toggle('active', lang === 'id');
        langEnSpan.classList.toggle('active', lang === 'en');
    }
}

if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'id' ? 'en' : 'id';
        localStorage.setItem('lang', currentLang);
        translatePage(currentLang);
    });
}

// Translate initially to the preferred language
translatePage(currentLang);

// --- Theme Toggle Logic ---
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const iconSpan = themeToggle.querySelector('.theme-icon');

// Check Local Storage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-theme');
    body.classList.remove('dark-theme');
    if (iconSpan) iconSpan.textContent = '☀️';
    themeToggle.classList.add('active');
} else {
    body.classList.add('dark-theme');
    body.classList.remove('light-theme');
    if (iconSpan) iconSpan.textContent = '🌙';
    themeToggle.classList.remove('active');
}

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        if (iconSpan) iconSpan.textContent = '🌙';
        themeToggle.classList.remove('active');
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
        if (iconSpan) iconSpan.textContent = '☀️';
        themeToggle.classList.add('active');
        localStorage.setItem('theme', 'light');
    }
});

// --- Modal & Gallery Logic ---
const modalOverlay = document.getElementById('projectModal');
const closeModalBtn = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTags = document.getElementById('modalTags');
const modalLink = document.getElementById('modalLink');
const galleryContainer = document.getElementById('galleryImages');
const prevBtn = document.getElementById('prevImage');
const nextBtn = document.getElementById('nextImage');

let currentGalleryImages = [];
let currentImageIndex = 0;

function updateGallery() {
    const imgs = galleryContainer.querySelectorAll('img');
    imgs.forEach((img, index) => {
        if (index === currentImageIndex) {
            img.classList.add('active');
        } else {
            img.classList.remove('active');
        }
    });
}

// Reuse projectCards declared earlier
projectCards.forEach(card => {
    card.addEventListener('click', () => {
        // Get Data
        const title = card.getAttribute('data-title');
        const desc = card.getAttribute('data-desc');
        const tags = card.getAttribute('data-tags').split(',');
        const link = card.getAttribute('data-link');
        const images = JSON.parse(card.getAttribute('data-images') || '[]');

        // Set Data
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modalLink.href = link;

        modalTags.innerHTML = '';
        tags.forEach(tag => {
            const span = document.createElement('span');
            span.textContent = tag.trim();
            modalTags.appendChild(span);
        });

        // Set Gallery
        galleryContainer.innerHTML = '';
        currentGalleryImages = images;
        currentImageIndex = 0;

        if (images.length > 0) {
            images.forEach((src, idx) => {
                const img = document.createElement('img');
                img.src = src;
                img.alt = title + ' ' + idx;
                if (idx === 0) img.classList.add('active');
                galleryContainer.appendChild(img);
            });

            // Show/Hide buttons based on image count
            if (images.length > 1) {
                prevBtn.style.display = 'flex';
                nextBtn.style.display = 'flex';
            } else {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'none';
            }
        }

        // Open Modal
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    });
});

closeModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

prevBtn.addEventListener('click', () => {
    if (currentGalleryImages.length > 1) {
        currentImageIndex = (currentImageIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
        updateGallery();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentGalleryImages.length > 1) {
        currentImageIndex = (currentImageIndex + 1) % currentGalleryImages.length;
        updateGallery();
    }
});

// --- Scroll Animations (Intersection Observer) ---
const fadeElements = document.querySelectorAll('.fade-up-element, .glass-card, .timeline-item, .skill-category');

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // If it's an element that doesn't have fade-up-element yet
            if (!entry.target.classList.contains('fade-up-element')) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
            observer.unobserve(entry.target); // Animasi sekali saja
        }
    });
}, observerOptions);

fadeElements.forEach(el => {
    // Set initial state
    if (!el.classList.contains('fade-up-element')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    }
    fadeObserver.observe(el);
});

// --- Skill Bar Animation ---
const progressLines = document.querySelectorAll('.progress-line span');

progressLines.forEach(line => {
    line.setAttribute('data-width', line.style.width);
    line.style.transition = 'none'; 
    line.style.width = '0%';
});

// Force reflow
void document.body.offsetHeight;

progressLines.forEach(line => {
    line.style.transition = ''; 
});

const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const targetWidth = entry.target.getAttribute('data-width');
            setTimeout(() => {
                entry.target.style.width = targetWidth;
            }, 300); // Slight delay for better effect
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

progressLines.forEach(line => {
    skillObserver.observe(line);
});