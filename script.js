// Rotating subtitle messages
const subtitleMessages = [
    'Helping you achieve better rest and healthier eating habits',
    'Transforming sleep quality through personalized care',
    'Building healthier relationships with food and rest',
    'Expert guidance for better sleep and nutrition',
    'Your partner in wellness and restorative sleep',
    'Combining medical expertise with compassionate care',
    'Rest well, eat well, live well—your path starts here',
    'Sleep and nutrition tailored for your unique needs',
    'Caring for you with science, empathy, and a pinch of humor',
    'From naps to nourishment: Sleep and food harmony made easy'
];

// Testimonials array
const testimonials = [
    {
        text: "Dr. Sriii transformed my sleep quality! I called her once during her nap time (sorry!) and she still helped me. She's the nicest doctor ever, even when you accidentally wake her up. Her sleep advice actually works—I'm sleeping like a baby now!",
        author: "Priya S., Patient since 2023"
    },
    {
        text: "Best doctor I've ever met! Dr. Sriii helped me understand that pizza can be part of a healthy diet (she's an expert on this topic 😄). She's so relatable and actually gets it. Plus, she gave me the best pizza place recommendations in town!",
        author: "Arjun R., Patient since 2022"
    },
    {
        text: "Dr. Sriii is amazing! She prescribed me naps and I've never felt better. She's the only doctor who truly understands the importance of good sleep and good food. Even when she's sleepy, she gives the best medical advice. Highly recommend!",
        author: "Anjali L., Patient since 2023"
    },
    {
        text: "I called Dr. Sriii at 5:30 PM once (her snack time) and she answered while eating! She still gave me great advice between bites. That's dedication! She's funny, caring, and actually knows what she's talking about. Love her!",
        author: "Rahul K., Patient since 2024"
    },
    {
        text: "Dr. Sriii is the real deal! She helped me fix my sleep schedule and my relationship with food. She's so nice and understanding—even when I called during her 4-6 PM sleep time (my bad!). She still helped me because that's just how nice she is!",
        author: "Asha T., Patient since 2023"
    },
    {
        text: "Hands down the best doctor! Dr. Sriii combines medical expertise with being genuinely human. She gets that doctors need sleep too (and snacks!). Her approach is refreshing and her advice actually works. Plus, she's hilarious!",
        author: "Vikram P., Patient since 2022"
    },
    {
        text: "I was skeptical about a doctor who sleeps so much, but Dr. Sriii proved me wrong! She's incredibly knowledgeable and her sleep schedule actually makes her more empathetic. She understands what it's like to be tired. Best sleep doctor ever!",
        author: "Nisha W., Patient since 2023"
    },
    {
        text: "Dr. Sriii is the only doctor who's ever prescribed me pizza as part of my treatment plan. And you know what? It worked! She's brilliant, funny, and actually cares. I've never felt better!",
        author: "Rohan H., Patient since 2024"
    },
    {
        text: "Called her during dinner time (8 PM) and she answered! She was eating but still gave me amazing advice. That's commitment! Dr. Sriii is the most relatable doctor I've ever met. She's like talking to a friend who happens to be a medical genius!",
        author: "Pooja S., Patient since 2023"
    },
    {
        text: "Dr. Sriii changed my life! She taught me that rest is just as important as work. Her 'nap prescriptions' are the best thing that's ever happened to me. She's professional, funny, and genuinely cares. 10/10 would recommend!",
        author: "Siddharth M., Patient since 2022"
    }
];

// Status messages that rotate
const statusMessages = [
    '😴 Probably Sleeping',
    '🍕 Eating Pizza',
    '😴💤 Still Sleeping',
    '🍔 Having a Snack',
    '👩‍⚕️ Working (briefly)',
    '😴 Taking a Nap',
    '🍕 Thinking About Food',
    '😴 Sleeping Like a Pro'
];

// Status for contact form submission
let submissionCount = 0;

// Update status messages periodically
function updateStatuses() {
    const statuses = document.querySelectorAll('.availability span[id^="status"]');
    statuses.forEach((status, index) => {
        const randomMessage = statusMessages[Math.floor(Math.random() * statusMessages.length)];
        status.textContent = randomMessage;
    });
}

// Update footer status
function updateFooterStatus() {
    const footerStatus = document.getElementById('currentStatus');
    if (footerStatus) {
        const hour = new Date().getHours();
        const day = new Date().getDay(); // 0 = Sunday, 6 = Saturday
        let status = '';
        
        // Weekends
        if (day === 0 || day === 6) {
            status = 'Weekend - Emergency line available';
        }
        // Weekdays - at hospital
        else if (hour >= 8 && hour < 16) {
            status = 'At the hospital - Available after 6:00 PM';
        }
        // Weekdays - sleeping (4PM-6PM)
        else if (hour >= 16 && hour < 18) {
            status = 'Sleeping (4PM-6PM) - Please don\'t disturb! 😴';
        }
        // Weekdays - available after 6PM
        else if (hour >= 18 && hour < 22) {
            status = 'Available for consultations - Best time to reach!';
        } else {
            status = 'Outside office hours - Available weekdays after 6:00 PM';
        }
        
        footerStatus.textContent = status;
    }
}

// Smooth scroll function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Handle form submission
function handleSubmit(event) {
    event.preventDefault();
    submissionCount++;
    
    const form = event.target;
    const messages = [
        "Thanks! I'll read this when I wake up... 😴",
        "Message received! (Reading it after my nap)",
        "Got it! Checked my inbox... between naps 😴",
        "Thank you! I'll respond... eventually 😉",
        "Message sent! (I'll get back to you after food and sleep)"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Add confetti effect
    addConfettiEffect();
    
    // Show a funny confirmation with better UX
    const button = form.querySelector('.submit-btn');
    const originalText = button.textContent;
    button.textContent = 'Sending...';
    button.disabled = true;
    
    setTimeout(() => {
        // Create a nice notification instead of alert
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px 30px;
            border-radius: 15px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
            font-weight: 500;
        `;
        notification.textContent = randomMessage;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
        
        button.textContent = 'Sent! 😴';
        button.style.background = 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.disabled = false;
        }, 2000);
    }, 500);
    
    // Reset form
    form.reset();
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent += `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Add scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.about-card, .service-card, .testimonial-card, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add hover effects to service cards
function addServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const emoji = this.querySelector('.service-emoji');
            if (emoji) {
                emoji.style.transform = 'scale(1.2) rotate(5deg)';
                emoji.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const emoji = this.querySelector('.service-emoji');
            if (emoji) {
                emoji.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Add smooth scroll to navigation links
function initNavigation() {
    document.querySelectorAll('.nav-links a, .cta-btn').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                scrollToSection(href.substring(1));
            }
        });
    });
}

// Make sleeping doctor interactive
function makeSleepingDocInteractive() {
    const sleepingDoc = document.getElementById('sleepingDoc');
    const speechBubble = document.getElementById('speechBubble');
    
    if (sleepingDoc) {
        sleepingDoc.addEventListener('click', function() {
            const messages = [
                'Zzzz... 💤',
                'Leave me alone... 😴',
                'I\'m sleeping here! 😴💤',
                'Come back later... zzz',
                'Too early... 😴',
                'Five more minutes... 😴',
                'Not now... sleeping... 😴💤',
                'Wake me up at snack time! 🍕'
            ];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            
            // Show speech bubble instead of alert
            if (speechBubble) {
                speechBubble.textContent = randomMessage;
                speechBubble.classList.add('show');
                
                setTimeout(() => {
                    speechBubble.classList.remove('show');
                }, 2000);
            } else {
                alert(randomMessage);
            }
            
            // Add a shake animation
            this.style.animation = 'shake 0.5s';
            setTimeout(() => {
                this.style.animation = 'snore 2s infinite';
            }, 500);
        });
        
        // Show random messages on hover
        sleepingDoc.addEventListener('mouseenter', function() {
            if (speechBubble && !speechBubble.classList.contains('show')) {
                const hoverMessages = ['😴', '💤', 'Zzz...', 'Sleeping...'];
                speechBubble.textContent = hoverMessages[Math.floor(Math.random() * hoverMessages.length)];
                speechBubble.classList.add('show');
            }
        });
        
        sleepingDoc.addEventListener('mouseleave', function() {
            if (speechBubble) {
                speechBubble.classList.remove('show');
            }
        });
    }
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Rotate subtitle messages with typing effect
function rotateSubtitle() {
    const subtitleElement = document.getElementById('rotatingSubtitle');
    if (!subtitleElement) return;
    
    let currentIndex = 0;
    let typingInterval = null;
    
    function typeText(text, callback) {
        // Clear any existing typing
        if (typingInterval) {
            clearInterval(typingInterval);
        }
        
        subtitleElement.textContent = '';
        let index = 0;
        
        typingInterval = setInterval(() => {
            if (index < text.length) {
                subtitleElement.textContent += text[index];
                index++;
            } else {
                clearInterval(typingInterval);
                typingInterval = null;
                if (callback) callback();
            }
        }, 50); // Typing speed - 50ms per character
    }
    
    function changeSubtitle() {
        // Fade out and clear
        subtitleElement.style.opacity = '0';
        
        setTimeout(() => {
            // Clear any ongoing typing
            if (typingInterval) {
                clearInterval(typingInterval);
                typingInterval = null;
            }
            
            // Move to next message
            currentIndex = (currentIndex + 1) % subtitleMessages.length;
            const nextMessage = subtitleMessages[currentIndex];
            
            // Fade in and start typing
            subtitleElement.style.opacity = '1';
            typeText(nextMessage);
        }, 300);
    }
    
    // Initial setup - type first message
    subtitleElement.style.transition = 'opacity 0.3s ease';
    typeText(subtitleMessages[0], () => {
        // After first message is typed, start rotating
        setTimeout(() => {
            changeSubtitle();
            // Continue rotating every 5 seconds (allowing time for typing)
            setInterval(changeSubtitle, 5000);
        }, 2000); // Wait 2 seconds after typing completes
    });
}

// Display random testimonials
function displayTestimonials() {
    const container = document.getElementById('testimonialsContainer');
    if (!container) return;
    
    // Shuffle testimonials array
    const shuffled = [...testimonials].sort(() => Math.random() - 0.5);
    
    // Display 3 random testimonials
    const selectedTestimonials = shuffled.slice(0, 3);
    
    container.innerHTML = selectedTestimonials.map(testimonial => `
        <div class="testimonial-card">
            <div class="stars">⭐⭐⭐⭐⭐</div>
            <p>"${testimonial.text}"</p>
            <span class="author">- ${testimonial.author}</span>
        </div>
    `).join('');
}

// Add confetti effect on form submission
function addConfettiEffect() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.transition = 'all 2s ease-out';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.style.top = '100vh';
            confetti.style.transform = `translateX(${(Math.random() - 0.5) * 200}px) rotate(${Math.random() * 360}deg)`;
            confetti.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            confetti.remove();
        }, 2100);
    }
}

// Set favicon based on date
function setFavicon() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();
    const favicon = document.getElementById('favicon');
    
    if (!favicon) return;
    
    if (month === 12 && day === 24) {
        // Birthday favicon
        favicon.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎂</text></svg>";
    } else {
        // Normal favicon
        favicon.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>👩‍⚕️</text></svg>";
    }
}

// Check if it's birthday (December 23th)
function checkBirthday() {
    const today = new Date();
    const month = today.getMonth() + 1; // 0-11, so +1 for 1-12
    const day = today.getDate();
    
    if (month === 12 && day === 23) {
        const age = calculateAge();
        showBirthdayOverlay(age);
    }
}

// Calculate age dynamically (assuming birth year 1999 for December 24, 2000)
function calculateAge() {
    const today = new Date();
    const birthYear = 2000; // Birth year
    const currentYear = today.getFullYear();
    let age = currentYear - birthYear;
    
    // If birthday hasn't occurred yet this year, subtract 1
    const month = today.getMonth() + 1;
    const day = today.getDate();
    if (month < 12 || (month === 12 && day < 23)) {
        age = age - 1;
    }
    
    return age;
}

// Get ordinal suffix for age (1st, 2nd, 3rd, 4th, etc.)
function getOrdinalSuffix(num) {
    const j = num % 10;
    const k = num % 100;
    
    if (j === 1 && k !== 11) {
        return num + "st";
    }
    if (j === 2 && k !== 12) {
        return num + "nd";
    }
    if (j === 3 && k !== 13) {
        return num + "rd";
    }
    return num + "th";
}

// Show birthday overlay
function showBirthdayOverlay(age) {
    const overlay = document.getElementById('birthdayOverlay');
    const title = document.getElementById('birthdayTitle');
    const submessage = document.getElementById('birthdaySubmessage');
    
    if (overlay) {
        // Update title with dynamic age
        if (title) {
            const ordinalAge = getOrdinalSuffix(age);
            title.textContent = `Happy ${ordinalAge} Birthday Dr. Sriii! 🎊`;
        }
        
        // Update submessage based on age
        if (submessage) {
            if (age === 25) {
                submessage.textContent = "A quarter century of amazingness! May your special day be as wonderful as you are! ✨";
            } else if (age === 30) {
                submessage.textContent = "Three decades of excellence! Here's to many more amazing years ahead! 🌟";
            } else if (age < 25) {
                submessage.textContent = `You're ${age} and absolutely amazing! May your special day be filled with joy! ✨`;
            } else {
                submessage.textContent = `${age} years of being incredible! May your special day be as wonderful as you are! ✨`;
            }
        }
        
        overlay.classList.add('show');
        startConfetti();
    }
}

// Close birthday overlay
function closeBirthdayOverlay() {
    const overlay = document.getElementById('birthdayOverlay');
    if (overlay) {
        overlay.classList.remove('show');
        stopConfetti();
    }
}

// Create confetti effect for birthday
let confettiInterval = null;

function createBirthdayConfetti() {
    const confettiContainer = document.querySelector('.birthday-confetti');
    if (!confettiContainer) return;
    
    const colors = ['#ffffff', '#0ea5e9', '#06b6d4', '#f59e0b', '#fbbf24', '#ec4899'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.pointerEvents = 'none';
        confetti.style.opacity = '0.9';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        confettiContainer.appendChild(confetti);
        
        const animationDuration = Math.random() * 3 + 2;
        const animationDelay = Math.random() * 2;
        const horizontalMovement = (Math.random() - 0.5) * 200;
        
        confetti.style.transition = `all ${animationDuration}s ease-out ${animationDelay}s`;
        
        setTimeout(() => {
            confetti.style.top = '100vh';
            confetti.style.transform = `translateX(${horizontalMovement}px) rotate(${Math.random() * 720}deg)`;
            confetti.style.opacity = '0';
        }, 100);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.remove();
            }
        }, (animationDuration + animationDelay) * 1000 + 100);
    }
}

// Start continuous confetti
function startConfetti() {
    createBirthdayConfetti();
    confettiInterval = setInterval(() => {
        const overlay = document.getElementById('birthdayOverlay');
        if (!overlay || !overlay.classList.contains('show')) {
            stopConfetti();
            return;
        }
        createBirthdayConfetti();
    }, 2000);
}

// Stop confetti
function stopConfetti() {
    if (confettiInterval) {
        clearInterval(confettiInterval);
        confettiInterval = null;
    }
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Update statuses initially and periodically
    updateStatuses();
    updateFooterStatus();
    setInterval(updateStatuses, 5000);
    setInterval(updateFooterStatus, 60000); // Update every minute
    
    // Initialize all features
    initScrollAnimations();
    initNavigation();
    initMobileMenu();
    initBackToTop();
    initScrollIndicator();
    initActiveNavLink();
    initNavbarScroll();
    addServiceCardEffects();
    makeSleepingDocInteractive();
    
    // Start rotating subtitle
    rotateSubtitle();
    
    // Display testimonials
    displayTestimonials();
    
    // Set favicon
    setFavicon();
    
    // Check for birthday
    checkBirthday();
    
    // Set footer year dynamically
    setFooterYear();
    
    // Add funny hover effect to logo
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            const emoji = this.querySelector('.emoji');
            if (emoji) {
                const emojis = ['👩‍⚕️', '😴', '🍕', '👩‍⚕️'];
                let index = 0;
                const interval = setInterval(() => {
                    emoji.textContent = emojis[index];
                    index = (index + 1) % emojis.length;
                }, 200);
                
                this.addEventListener('mouseleave', function() {
                    clearInterval(interval);
                    emoji.textContent = '👩‍⚕️';
                }, { once: true });
            }
        });
    }
    
    // Add click effect to section titles
    document.querySelectorAll('.section-title').forEach(title => {
        title.addEventListener('click', function() {
            const emojis = ['😴', '🍕', '👩‍⚕️', '💚'];
            const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
            const originalText = this.textContent.replace(/\s*[😴🍕👩‍⚕️💚]\s*$/, '');
            this.textContent = originalText + ' ' + randomEmoji;
            setTimeout(() => {
                this.textContent = originalText;
            }, 1000);
        });
    });
});

// Mobile menu toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }
}

// Back to top button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Hide scroll indicator when scrolling
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        let lastScroll = 0;
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.visibility = 'hidden';
            } else {
                scrollIndicator.style.opacity = '0.9';
                scrollIndicator.style.visibility = 'visible';
            }
            
            lastScroll = currentScroll;
        });
    }
}

// Add navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (navbar) {
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        
        lastScroll = currentScroll;
    });
}

// Add parallax effect to hero on scroll
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    if (hero && scrolled < hero.offsetHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Set footer year dynamically
function setFooterYear() {
    const el = document.getElementById('footerYear');
    if (!el) return;
    el.textContent = new Date().getFullYear();
}

// Add active navigation link highlighting
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.pageYOffset + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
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
}
