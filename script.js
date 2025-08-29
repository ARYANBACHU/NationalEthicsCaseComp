// Mobile Navigation Toggle with Enhanced Animations
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
        
        // Reset nav link animations when closing
        navLinks.forEach(link => {
            link.style.transform = 'translateX(-50px)';
            link.style.opacity = '0';
        });
    }
});

// Close mobile menu when clicking on a link with smooth transition
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        // Only animate if mobile menu is active
        if (navMenu.classList.contains('active')) {
            // Add closing animation
            navLinks.forEach((navLink, index) => {
                setTimeout(() => {
                    navLink.style.transform = 'translateX(50px)';
                    navLink.style.opacity = '0';
                }, index * 50);
            });
            
            // Close menu after animation
            setTimeout(() => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                // Reset nav link styles after closing
                navLinks.forEach(navLink => {
                    navLink.style.transform = '';
                    navLink.style.opacity = '';
                });
            }, 300);
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target) && navMenu.classList.contains('active')) {
        // Add closing animation
        navLinks.forEach((navLink, index) => {
            setTimeout(() => {
                navLink.style.transform = 'translateX(50px)';
                navLink.style.opacity = '0';
            }, index * 50);
        });
        
        setTimeout(() => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }, 300);
    }
});

// Smooth Scrolling for Navigation Links with offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Offset to account for fixed navbar
            const targetPosition = target.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Fix navigation visibility when resizing between desktop and mobile
window.addEventListener('resize', () => {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // If screen becomes larger than 1024px (desktop)
    if (window.innerWidth > 1024) {
        // Reset mobile menu states
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Reset nav link styles that may have been set by mobile animations
        navLinks.forEach(link => {
            link.style.transform = '';
            link.style.opacity = '';
        });
        
        // Ensure nav menu is visible for desktop
        navMenu.style.left = '';
        navMenu.style.opacity = '';
        navMenu.style.visibility = '';
    }
});

// Enhanced Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Add staggered animation for child elements
            const animatedChildren = entry.target.querySelectorAll('.animate-on-scroll');
            animatedChildren.forEach((child, index) => {
                setTimeout(() => {
                    child.style.opacity = '1';
                    child.style.transform = 'translateY(0)';
                }, index * 200);
            });
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});

// Add animation classes to elements
document.querySelectorAll('.mission, .vision, .founding-partners, .round, .why-compete').forEach(el => {
    el.classList.add('animate-on-scroll');
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'var(--white)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Prize table row hover effects
document.querySelectorAll('.table-row').forEach(row => {
    row.addEventListener('mouseenter', () => {
        row.style.backgroundColor = 'var(--light-gray)';
        row.style.transform = 'scale(1.01)';
    });
    
    row.addEventListener('mouseleave', () => {
        row.style.backgroundColor = '';
        row.style.transform = 'scale(1)';
    });
});

// Round cards hover effects (removed date pop-out effects)
document.querySelectorAll('.round').forEach(round => {
    round.addEventListener('mouseenter', () => {
        round.style.transform = 'translateY(-5px)';
        round.style.background = 'rgba(255, 255, 255, 0.15)';
    });
    
    round.addEventListener('mouseleave', () => {
        round.style.transform = 'translateY(0)';
        round.style.background = 'rgba(255, 255, 255, 0.1)';
    });
});

// Mission/Vision cards hover effects
document.querySelectorAll('.mission, .vision').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
        card.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.12)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    });
});

// Founding partners hover effects
document.querySelectorAll('.founding-partners').forEach(partners => {
    partners.addEventListener('mouseenter', () => {
        partners.style.transform = 'translateY(-8px)';
        partners.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.12)';
    });
    
    partners.addEventListener('mouseleave', () => {
        partners.style.transform = 'translateY(0)';
        partners.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    });
});

// Eligibility list hover effects
document.querySelectorAll('.eligibility-list li').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(8px)';
        item.style.background = 'rgba(59, 130, 246, 0.05)';
        item.style.paddingLeft = '2.8rem';
        item.style.borderRadius = '6px';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0)';
        item.style.background = 'transparent';
        item.style.paddingLeft = '2.5rem';
        item.style.borderRadius = '0';
    });
});

// Contact items hover effects
document.querySelectorAll('.contact-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(8px)';
        item.style.background = 'rgba(255, 255, 255, 0.15)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0)';
        item.style.background = 'rgba(255, 255, 255, 0.1)';
    });
});

// Smooth reveal animation for hero section
window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroContent && heroVisual) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateX(-30px)';
        heroVisual.style.opacity = '0';
        heroVisual.style.transform = 'translateX(30px)';
        
        heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
        heroVisual.style.transition = 'opacity 1s ease, transform 1s ease';
        
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateX(0)';
        }, 300);
        
        setTimeout(() => {
            heroVisual.style.opacity = '1';
            heroVisual.style.transform = 'translateX(0)';
        }, 600);
    }
});

// Add loading state to buttons
document.querySelectorAll('button, .cta-button, .signup-button').forEach(button => {
    button.addEventListener('click', function() {
        if (this.type !== 'submit') {
            const originalText = this.textContent;
            this.textContent = 'Loading...';
            this.style.pointerEvents = 'none';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.pointerEvents = 'auto';
            }, 2000);
        }
    });
});

// Active navigation highlighting with smooth transitions
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    const offset = 300; // Increased offset for earlier activation
    const scrollPosition = window.pageYOffset;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        // Special handling for contact section (last section)
        if (sectionId === 'contact') {
            // Activate contact when we're in the bottom 20% of the page
            if (scrollPosition + windowHeight >= documentHeight - (windowHeight * 0.2)) {
                current = sectionId;
            }
        } 
        // For other sections, use the increased offset
        else if (scrollPosition >= sectionTop - offset && scrollPosition < sectionTop + sectionHeight - offset) {
            current = sectionId;
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add enhanced CSS animations
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--white) !important;
        position: relative;
        transform: scale(1.02);
    }
    
    .nav-link.active::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 50%;
        transform: translateX(-50%);
        width: 20px;
        height: 2px;
        background-color: var(--white);
        border-radius: 1px;
        animation: activeLink 0.3s ease;
    }
    
    @keyframes activeLink {
        from { width: 0; opacity: 0; }
        to { width: 20px; opacity: 1; }
    }
    
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .table-row {
        transition: all 0.3s ease;
    }
    
    .round {
        transition: all 0.3s ease;
    }
    
    .mission, .vision, .founding-partners {
        transition: all 0.3s ease;
    }
    
    .hero-content, .hero-visual {
        transition: all 0.3s ease;
    }
    
    .contact-item {
        transition: all 0.3s ease;
    }
    
    .eligibility-list li {
        transition: all 0.3s ease;
    }
    
    .cta-button {
        transition: all 0.3s ease;
    }
    
    .signup-button {
        transition: all 0.3s ease;
    }
    
    .logo-img {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);

// Add scroll-triggered animations for section titles
const sectionTitles = document.querySelectorAll('.section-title');
sectionTitles.forEach(title => {
    title.style.opacity = '0';
    title.style.transform = 'translateY(30px)';
    title.style.transition = 'all 0.8s ease';
});

// Enhanced scroll observer for titles
const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.5 });

sectionTitles.forEach(title => titleObserver.observe(title));


// Enhanced benefit boxes with intersection observer and responsive behavior
const benefitObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, { threshold: 0.2 });

// Observe all benefit boxes
document.querySelectorAll('.benefit-box').forEach((box, index) => {
    benefitObserver.observe(box);
    
    // Stagger the animation delay
    box.style.animationDelay = `${index * 0.15}s`;
    
    // Enhanced click effect
    box.addEventListener('click', () => {
        const isDesktop = window.innerWidth >= 1025;
        
        if (isDesktop) {    
            box.style.transform = 'translateY(-8px) translateZ(20px) rotateX(-1deg) rotateY(2deg) scale(0.98)';
        } else {
            box.style.transform = 'scale(0.95)';
        }
        
        setTimeout(() => {
            box.style.transform = '';
        }, 150);
    });
    
// Responsive hover effects with position-based movement
    box.addEventListener('mouseenter', () => {
        const isDesktop = window.innerWidth >= 1025;
        const isMedium = window.innerWidth >= 769 && window.innerWidth <= 1024;
        
        if (isDesktop) {
            // Calculate position-based rotation (index 0-5 for 6 boxes)
            let rotateX, rotateY;
            
            switch(index % 6) {
                case 0: // Top left
                    rotateX = -2;
                    rotateY = 3;
                    break;
                case 1: // Top center
                    rotateX = -3;
                    rotateY = 0;
                    break;
                case 2: // Top right
                    rotateX = -2;
                    rotateY = -3;
                    break;
                case 3: // Bottom left
                    rotateX = 2;
                    rotateY = 3;
                    break;
                case 4: // Bottom center
                    rotateX = 3;
                    rotateY = 0;
                    break;
                case 5: // Bottom right
                    rotateX = 2;
                    rotateY = -3;
                    break;
            }
            
            const randomZ = 25 + (Math.random() * 10);
            
            box.style.transform = `translateY(-10px) translateZ(${randomZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            
        } else if (isMedium) {
            // Medium: Simple pop out
            box.style.transform = 'translateY(-12px) scale(1.03)';
        } else {
            // Small: Minimal pop out
            box.style.transform = 'translateY(-8px)';
        }
    });

    box.addEventListener('mouseleave', () => {
        const isDesktop = window.innerWidth >= 1025;
        
        if (isDesktop) {
            box.style.transform = 'translateY(0) translateZ(0) rotateX(0deg) rotateY(0deg) scale(1)';
        } else {
            box.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// Handle window resize to update hover behaviors
window.addEventListener('resize', () => {
    document.querySelectorAll('.benefit-box').forEach(box => {
        // Reset any transforms when resizing
        box.style.transform = '';
    });
});

