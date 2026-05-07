// Scroll reveal animation
document.addEventListener('DOMContentLoaded', () => {
    // Reveal sections on scroll
    const sections = document.querySelectorAll('.section-reveal');
    
    const revealSection = () => {
        const triggerBottom = window.innerHeight * 0.85;
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            
            if(sectionTop < triggerBottom) {
                section.classList.add('visible');
            }
        });
    };
    
    // Initial check
    revealSection();
    
    // Check on scroll
    window.addEventListener('scroll', revealSection);

    // Navbar scroll effect
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // 3D Card tilt effect in hero section
    const heroImage = document.querySelector('.hero-image');
    const cards = document.querySelectorAll('.3d-tilt');

    if(heroImage && cards.length > 0) {
        heroImage.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            cards.forEach(card => {
                // Remove the float animation during hover tilt
                card.style.animation = 'none'; 
                card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            });
        });

        heroImage.addEventListener('mouseleave', () => {
            cards.forEach((card, index) => {
                card.style.transform = `rotateY(0deg) rotateX(0deg)`;
                // Restore animation with correct delay
                setTimeout(() => {
                    card.style.animation = `float 6s ease-in-out infinite`;
                    if(index === 1) card.style.animationDelay = '1s';
                    if(index === 2) card.style.animationDelay = '2s';
                }, 300);
            });
        });
    }

// Check Authentication State on Page Load
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
        const user = JSON.parse(userJson);
        // Find all login buttons and update them
        document.querySelectorAll('.user-actions .btn-primary, .hero-buttons-grid .btn-primary').forEach(btn => {
            btn.innerHTML = `<i class="fa-regular fa-user"></i> Кабинет (${user.name.split(' ')[0]})`;
            btn.onclick = (e) => {
                e.preventDefault();
                if(user.role === 'admin') {
                    window.location.href = 'admin.html';
                } else if(user.role === 'student') {
                    window.location.href = 'student.html';
                } else {
                    window.location.href = 'parent.html';
                }
            };
        });
    }
});

// Authentication Redirection
function openLoginModal(role) {
    let url = 'auth.html';
    if(role) {
        url += '?role=' + encodeURIComponent(role);
    }
    window.location.href = url;
}

function closeLoginModal() {
    // Unused now, keeping for compatibility if referenced
}


// Global Activity Tracker
function trackActivity(type, title, details, score = null) {
    const userJson = localStorage.getItem('currentUser');
    if(!userJson) return;
    const user = JSON.parse(userJson);
    if(user.role !== 'student') return; // Only track students

    let activities = JSON.parse(localStorage.getItem('activities')) || [];
    
    activities.unshift({
        id: Date.now(),
        userEmail: user.email,
        userName: user.name,
        type: type, // 'video', 'test', 'assignment'
        title: title,
        details: details,
        score: score,
        dateString: new Date().toLocaleString('kk-KZ', { hour12: false })
    });
    
    // Keep max 100 activities
    if(activities.length > 100) activities.pop();
    
    localStorage.setItem('activities', JSON.stringify(activities));
}
