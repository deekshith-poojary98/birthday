// Rotating subtitle messages
const subtitleMessages = [
    'Helping you achieve better rest and healthier eating habits',
    'Transforming sleep quality through personalized care',
    'Building healthier relationships with food and rest',
    'Expert guidance for better sleep and nutrition',
    'Your partner in wellness and restorative sleep',
    'Combining medical expertise with compassionate care',
    'Rest well, eat well, live well - your path starts here',
    'Sleep and nutrition tailored for your unique needs',
    'Caring for you with science, empathy, and a pinch of humor',
    'From naps to nourishment: Sleep and food harmony made easy'
];

// Testimonials array
const testimonials = [
    {
        text: "Dr. Sriii transformed my sleep quality! I called her once during her nap time (sorry!) and she still helped me. She's the nicest doctor ever, even when you accidentally wake her up. Her sleep advice actually works - I'm sleeping like a baby now!",
        author: "Priya S., Patient since 2023"
    },
    {
        text: "Best doctor I've ever met! Dr. Sriii helped me understand that pizza can be part of a healthy diet (she's an expert on this topic!). She's so relatable and actually gets it. Plus, she gave me the best pizza place recommendations in town!",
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
        text: "Dr. Sriii is the real deal! She helped me fix my sleep schedule and my relationship with food. She's so nice and understanding - even when I called during her 4-6 PM sleep time (my bad!). She still helped me because that's just how nice she is!",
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
    'Probably Sleeping (Zzz)',
    'Eating Pizza',
    'Still Sleeping (Zzz)',
    'Having a Snack',
    'Working (briefly)',
    'Taking a Nap',
    'Thinking About Food',
    'Sleeping Like a Pro'
];

// Status for contact form submission
let submissionCount = 0;

// Update status messages periodically
function updateStatuses() {
    const statuses = document.querySelectorAll('.availability span[id^="status"]');
    statuses.forEach((status) => {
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

        if (day === 0 || day === 6) {
            status = 'Weekend - Emergency line available';
        } else if (hour >= 8 && hour < 16) {
            status = 'At the hospital - Available after 6:00 PM';
        } else if (hour >= 16 && hour < 18) {
            status = 'Sleeping (4PM-6PM) - Please do not disturb! Zzz';
        } else if (hour >= 18 && hour < 22) {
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
        "Thanks! I'll read this when I wake up... Zzz",
        "Message received! (Reading it after my nap)",
        "Got it! Checked my inbox... between naps",
        "Thank you! I'll respond... eventually!",
        "Message sent! (I'll get back to you after food and sleep)"
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    const button = form.querySelector('.submit-btn');

    // Confetti pops out of the Send button
    addConfettiEffect(button);

    // Show a funny confirmation with better UX
    const originalText = button.textContent;
    button.textContent = 'Sending...';
    button.disabled = true;

    setTimeout(() => {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ffd93d;
            color: #2b2118;
            padding: 18px 26px;
            border: 3px solid #2b2118;
            border-radius: 255px 18px 225px 18px / 18px 225px 18px 255px;
            box-shadow: 6px 6px 0 #2b2118;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 320px;
            font-family: 'Patrick Hand', cursive;
            font-size: 1.15rem;
            transform: rotate(-1.5deg);
        `;
        notification.textContent = randomMessage;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);

        button.textContent = 'Sent! (Zzz)';
        button.style.background = '#86efac';

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.disabled = false;
        }, 2000);
    }, 500);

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
                entry.target.classList.add('in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.about-card, .service-card, .testimonial-card, .timeline-item').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// Add hover effects to service cards
function addServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.service-emoji');
            if (icon) {
                icon.style.transform = 'scale(1.15) rotate(10deg)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.service-emoji');
            if (icon) {
                icon.style.transform = '';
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
                'Zzzz...',
                'Leave me alone... Zzz',
                'I am sleeping here!',
                'Come back later... zzz',
                'Too early...',
                'Five more minutes...',
                'Not now... sleeping...',
                'Wake me up at snack time!'
            ];
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];

            if (speechBubble) {
                speechBubble.textContent = randomMessage;
                speechBubble.classList.add('show');

                setTimeout(() => {
                    speechBubble.classList.remove('show');
                }, 2000);
            } else {
                alert(randomMessage);
            }

            this.style.animation = 'shake 0.5s';
            setTimeout(() => {
                this.style.animation = 'snore 2s infinite';
            }, 500);
        });

        sleepingDoc.addEventListener('mouseenter', function() {
            if (speechBubble && !speechBubble.classList.contains('show')) {
                const hoverMessages = ['Zzz...', 'Sleeping...', 'Shhh...', 'Nap time...'];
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
        }, 50);
    }

    function changeSubtitle() {
        subtitleElement.style.opacity = '0';

        setTimeout(() => {
            if (typingInterval) {
                clearInterval(typingInterval);
                typingInterval = null;
            }

            currentIndex = (currentIndex + 1) % subtitleMessages.length;
            const nextMessage = subtitleMessages[currentIndex];

            subtitleElement.style.opacity = '1';
            typeText(nextMessage);
        }, 300);
    }

    subtitleElement.style.transition = 'opacity 0.3s ease';
    typeText(subtitleMessages[0], () => {
        setTimeout(() => {
            changeSubtitle();
            setInterval(changeSubtitle, 5000);
        }, 2000);
    });
}

// Build hand-drawn shining 5-star markup (pure SVG doodles)
function buildStarsMarkup() {
    const singleStar = `
        <span class="star-item">
            <svg class="star-main" viewBox="0 0 100 100" aria-hidden="true"><use href="#doodle-star"/></svg>
            <svg class="star-spark s1" viewBox="0 0 100 100" aria-hidden="true"><use href="#doodle-sparkle"/></svg>
            <svg class="star-spark s2" viewBox="0 0 100 100" aria-hidden="true"><use href="#doodle-sparkle"/></svg>
        </span>
    `;
    return singleStar.repeat(5);
}

// Display random testimonials
function displayTestimonials() {
    const container = document.getElementById('testimonialsContainer');
    if (!container) return;

    const shuffled = [...testimonials].sort(() => Math.random() - 0.5);
    const selectedTestimonials = shuffled.slice(0, 3);
    const starsHtml = buildStarsMarkup();

    container.innerHTML = selectedTestimonials.map(testimonial => `
        <div class="testimonial-card">
            <div class="stars" aria-label="5 out of 5 stars">${starsHtml}</div>
            <p>"${testimonial.text}"</p>
            <span class="author">- ${testimonial.author}</span>
        </div>
    `).join('');
}

// Add confetti effect on form submission
// Two parts: a cannon-style pop from the button, then a gentle flutter from above.
function addConfettiEffect(originEl) {
    const colors = ['#ffd93d', '#ff8fab', '#7dd3fc', '#86efac', '#c4b5fd', '#ffb366'];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const rand = (a, b) => a + Math.random() * (b - a);

    // One hand-drawn confetti piece: circle, square, paper strip or star
    function makePiece() {
        const el = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        const kind = Math.floor(Math.random() * 4);
        el.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:10002;will-change:transform,opacity;';
        if (kind === 3) {
            const s = rand(14, 20);
            el.style.width = el.style.height = s + 'px';
            el.innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 4 L62 38 L96 50 L62 62 L50 96 L38 62 L4 50 L38 38 Z" fill="' +
                color + '" stroke="#2b2118" stroke-width="9" stroke-linejoin="round"/></svg>';
        } else {
            const w = kind === 2 ? rand(5, 7) : rand(9, 13);
            const h = kind === 2 ? rand(14, 20) : w;
            el.style.width = w + 'px';
            el.style.height = h + 'px';
            el.style.background = color;
            el.style.border = '2px solid #2b2118';
            el.style.borderRadius = kind === 0 ? '50%' : '2px';
            el.style.boxSizing = 'content-box';
        }
        document.body.appendChild(el);
        return el;
    }

    // 1. Cannon pop from the button: shoots up and out, then falls with gravity
    const rect = originEl && originEl.getBoundingClientRect ? originEl.getBoundingClientRect() : null;
    const ox = rect ? rect.left + rect.width / 2 : W / 2;
    const oy = rect ? rect.top + rect.height / 2 : H * 0.6;
    const burstCount = reduced ? 16 : 70;
    const steps = 22;

    for (let i = 0; i < burstCount; i++) {
        const el = makePiece();
        const angle = (-90 + rand(-65, 65)) * Math.PI / 180;
        const speed = rand(260, 640);               // px per second
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        const gravity = 900;                        // px per second squared
        const duration = rand(1500, 2400);
        const spin = rand(-900, 900);
        const frames = [];
        for (let s = 0; s <= steps; s++) {
            const p = s / steps;
            const t = (p * duration) / 1000;
            const x = ox + vx * t * 0.9;            // a little air drag sideways
            const y = oy + vy * t + 0.5 * gravity * t * t;
            frames.push({
                transform: `translate(${x}px, ${y}px) rotate(${spin * p}deg)`,
                opacity: p > 0.8 ? (1 - p) / 0.2 : 1,
                offset: p
            });
        }
        const anim = el.animate(frames, { duration, easing: 'linear', fill: 'forwards' });
        anim.onfinish = () => el.remove();
    }

    // 2. Gentle flutter from above, swaying side to side across the whole screen
    if (reduced) return;
    const rainCount = 45;
    for (let i = 0; i < rainCount; i++) {
        const el = makePiece();
        const startX = rand(0, W);
        const sway = rand(25, 70);
        const cycles = rand(1.5, 3);
        const duration = rand(2600, 4200);
        const delay = rand(250, 1400);
        const spin = rand(-540, 540);
        const frames = [];
        for (let s = 0; s <= 24; s++) {
            const p = s / 24;
            frames.push({
                transform: `translate(${startX + Math.sin(p * cycles * Math.PI * 2) * sway}px, ${-30 + p * (H + 60)}px) rotate(${spin * p}deg)`,
                opacity: p > 0.85 ? (1 - p) / 0.15 : 1,
                offset: p
            });
        }
        // staggered start (parked just above the screen) so it reads as a wave
        const anim = el.animate(frames, { duration, delay, easing: 'linear', fill: 'both' });
        anim.onfinish = () => el.remove();
    }
}

// Set hand-drawn SVG favicon based on date
function setFavicon() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();
    const favicon = document.getElementById('favicon');

    if (!favicon) return;

    if (month === 12 && (day === 23 || day === 24)) {
        favicon.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='44' fill='%23ff8fab' stroke='%232b2118' stroke-width='6'/%3E%3Crect x='24' y='52' width='52' height='26' rx='5' fill='%23ffd93d' stroke='%232b2118' stroke-width='5'/%3E%3Cpath d='M50 52 V32' stroke='%232b2118' stroke-width='5' stroke-linecap='round'/%3E%3Ccircle cx='50' cy='24' r='6' fill='%23ff5d5d' stroke='%232b2118' stroke-width='4'/%3E%3C/svg%3E";
    } else {
        favicon.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='44' fill='%23ffd93d' stroke='%232b2118' stroke-width='6'/%3E%3Cpath d='M30 28 V48 C30 62 54 62 54 48 V28 M42 60 V72 C42 82 68 82 68 66 V56' fill='none' stroke='%232b2118' stroke-width='6' stroke-linecap='round'/%3E%3Ccircle cx='68' cy='50' r='8' fill='%23ff8fab' stroke='%232b2118' stroke-width='5'/%3E%3C/svg%3E";
    }
}

// Check if it's birthday (December 23rd)
function checkBirthday() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    if (month === 12 && day === 23) {
        const age = calculateAge();
        showBirthdayOverlay(age);
    }
}

// Calculate age dynamically
function calculateAge() {
    const today = new Date();
    const birthYear = 2000;
    const currentYear = today.getFullYear();
    let age = currentYear - birthYear;

    const month = today.getMonth() + 1;
    const day = today.getDate();
    if (month < 12 || (month === 12 && day < 23)) {
        age = age - 1;
    }

    return age;
}

// Get ordinal suffix for age
function getOrdinalSuffix(num) {
    const j = num % 10;
    const k = num % 100;

    if (j === 1 && k !== 11) return num + "st";
    if (j === 2 && k !== 12) return num + "nd";
    if (j === 3 && k !== 13) return num + "rd";
    return num + "th";
}

// Show birthday overlay
function showBirthdayOverlay(age) {
    const overlay = document.getElementById('birthdayOverlay');
    const title = document.getElementById('birthdayTitle');
    const submessage = document.getElementById('birthdaySubmessage');

    if (overlay) {
        if (title) {
            const ordinalAge = getOrdinalSuffix(age);
            title.textContent = `Happy ${ordinalAge} Birthday Dr. Sriii!`;
        }

        if (submessage) {
            if (age === 25) {
                submessage.textContent = "A quarter century of amazingness! May your special day be as wonderful as you are!";
            } else if (age === 30) {
                submessage.textContent = "Three decades of excellence! Here's to many more amazing years ahead!";
            } else if (age < 25) {
                submessage.textContent = `You're ${age} and absolutely amazing! May your special day be filled with joy!`;
            } else {
                submessage.textContent = `${age} years of being incredible! May your special day be as wonderful as you are!`;
            }
        }

        resetBirthdayGame();
        overlay.classList.add('show');
        startBirthdayGame();
    }
}

// Close birthday overlay
function closeBirthdayOverlay() {
    const overlay = document.getElementById('birthdayOverlay');
    if (overlay) {
        overlay.classList.remove('show');
        stopConfetti();
        stopBirthdayGame();
        stopBirthdayTune();
    }
}

/* ─── Interactive birthday game ─────────────────────────────────
   Stage 1: tap the candles (or "Blow them all out") to make a wish.
   Stage 2: confetti, open the gift for a silly prize.
   Always: pop floating balloons, tap anywhere for confetti,
   and sparkles follow the mouse.
──────────────────────────────────────────────────────────────── */
const BDAY_COLORS = ['#ffd93d', '#7dd3fc', '#86efac', '#c4b5fd', '#ffb366', '#ff8fab', '#ffffff'];
const BDAY_BALLOON_WORDS = ['Pop!', 'Zzz...', 'Pizza!', 'Nap time!', 'Yay!', 'Snack!', 'Cake!', 'Boop!', 'Donut!', 'Hooray!'];
const BDAY_PRIZES = [
    'One uninterrupted nap. No calls, no questions.',
    'Unlimited pizza slices. Valid forever.',
    'Prescription: 2 donuts, take with coffee.',
    'Official certificate: Sleeper of the Year.',
    'Snooze button works 10 extra times today.',
    'One patient-free weekend. Doctor\'s orders.',
    'Free refill on dessert, any time, any place.',
    'A pillow upgrade. Extra fluffy, extra legal.'
];

let bdayBalloonTimer = null;
let bdayWishDone = false;
let bdayScore = 0;
let bdayLastTrail = 0;
let bdayLastPrize = -1;
let bdayHandlersBound = false;

const bdayReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── Sound (Web Audio, no files needed) ─────────────────────── */
let bdayAudio = null;
let bdaySoundOn = true;
let bdayTuneGain = null;

// [frequency Hz, length in beats] - "Happy Birthday to You"
const BDAY_TUNE = [
    [392, 0.75], [392, 0.25], [440, 1], [392, 1], [523.25, 1], [493.88, 2],
    [392, 0.75], [392, 0.25], [440, 1], [392, 1], [587.33, 1], [523.25, 2],
    [392, 0.75], [392, 0.25], [783.99, 1], [659.25, 1], [523.25, 1], [493.88, 1], [440, 2],
    [698.46, 0.75], [698.46, 0.25], [659.25, 1], [523.25, 1], [587.33, 1], [523.25, 2.5]
];

function bdayCtx() {
    if (!bdayAudio) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        bdayAudio = new AC();
    }
    if (bdayAudio.state === 'suspended') bdayAudio.resume();
    return bdayAudio;
}

// One soft music-box style note
function bdayNote(ctx, dest, freq, start, dur, vol) {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    gain.connect(dest);

    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.value = freq;
    o1.connect(gain);
    o1.start(start);
    o1.stop(start + dur + 0.05);

    const o2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    g2.gain.value = 0.35;
    o2.type = 'sine';
    o2.frequency.value = freq * 2;
    o2.connect(g2);
    g2.connect(gain);
    o2.start(start);
    o2.stop(start + dur + 0.05);
}

function playBirthdayTune() {
    if (!bdaySoundOn) return;
    const ctx = bdayCtx();
    if (!ctx) return;
    stopBirthdayTune();

    bdayTuneGain = ctx.createGain();
    bdayTuneGain.gain.value = 1;
    bdayTuneGain.connect(ctx.destination);

    const beat = 0.4;
    let t = ctx.currentTime + 0.15;
    BDAY_TUNE.forEach(([freq, beats]) => {
        bdayNote(ctx, bdayTuneGain, freq, t, Math.max(beats * beat * 0.95, 0.2), 0.2);
        t += beats * beat;
    });
}

function stopBirthdayTune() {
    if (bdayTuneGain && bdayAudio) {
        const g = bdayTuneGain;
        g.gain.setTargetAtTime(0, bdayAudio.currentTime, 0.05);
        setTimeout(() => { try { g.disconnect(); } catch (e) { /* already gone */ } }, 400);
    }
    bdayTuneGain = null;
}

// Tiny effects: 'pop' for balloons, 'chime' for the gift, 'puff' for candles
function bdaySfx(kind) {
    if (!bdaySoundOn) return;
    const ctx = bdayCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === 'chime') {
        [1046.5, 1318.5, 1568].forEach((f, i) => bdayNote(ctx, ctx.destination, f, now + i * 0.09, 0.5, 0.14));
        return;
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = kind === 'pop' ? 'square' : 'sine';
    const from = kind === 'pop' ? 700 + Math.random() * 300 : 500;
    const to = kind === 'pop' ? 120 : 220;
    osc.frequency.setValueAtTime(from, now);
    osc.frequency.exponentialRampToValueAtTime(to, now + 0.12);
    gain.gain.setValueAtTime(kind === 'pop' ? 0.12 : 0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
}

function syncSoundButton() {
    const btn = document.getElementById('bdaySound');
    if (!btn) return;
    btn.textContent = bdaySoundOn ? 'Sound: on' : 'Sound: off';
    btn.setAttribute('aria-pressed', String(bdaySoundOn));
}

function bdayBurst(x, y, count, colors) {
    const palette = colors || BDAY_COLORS;
    const total = bdayReducedMotion() ? Math.ceil(count / 3) : count;
    for (let i = 0; i < total; i++) {
        const p = document.createElement('div');
        p.className = 'bday-particle';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        p.style.background = palette[Math.floor(Math.random() * palette.length)];
        p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        document.body.appendChild(p);

        const angle = Math.random() * Math.PI * 2;
        const dist = 50 + Math.random() * 110;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 30;
        const anim = p.animate([
            { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1) rotate(${Math.random() * 540}deg)`, opacity: 1, offset: 0.55 },
            { transform: `translate(calc(-50% + ${dx * 1.1}px), calc(-50% + ${dy + 120}px)) scale(0.6) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], { duration: 900 + Math.random() * 600, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
        anim.onfinish = () => p.remove();
    }
}

function bdayWord(x, y, text) {
    const w = document.createElement('div');
    w.className = 'bday-pop-word';
    w.textContent = text;
    w.style.left = x + 'px';
    w.style.top = y + 'px';
    document.body.appendChild(w);
    setTimeout(() => w.remove(), 1200);
}

function bdayTrail(x, y) {
    const t = document.createElement('div');
    t.className = 'bday-trail';
    t.style.left = x + 'px';
    t.style.top = y + 'px';
    t.innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 4 L62 38 L96 50 L62 62 L50 96 L38 62 L4 50 L38 38 Z" fill="' +
        BDAY_COLORS[Math.floor(Math.random() * 6)] + '" stroke="#2b2118" stroke-width="8" stroke-linejoin="round"/></svg>';
    document.body.appendChild(t);
    const anim = t.animate([
        { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(-50%, calc(-50% + 26px)) scale(0.2) rotate(${Math.random() > 0.5 ? 140 : -140}deg)`, opacity: 0 }
    ], { duration: 650, easing: 'ease-out', fill: 'forwards' });
    anim.onfinish = () => t.remove();
}

function bdayClearParticles() {
    document.querySelectorAll('.bday-particle, .bday-trail, .bday-pop-word').forEach(el => el.remove());
}

function spawnBalloon(initial) {
    const layer = document.getElementById('bdayBalloons');
    if (!layer || layer.children.length >= 9) return;

    const colors = ['#ff8fab', '#7dd3fc', '#ffd93d', '#86efac', '#c4b5fd', '#ffb366'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const width = 56 + Math.random() * 34;
    const duration = 8 + Math.random() * 6;
    // On the first batch, start balloons mid-flight so the screen isn't empty
    const delay = initial ? -(Math.random() * duration * 0.8) : 0;

    const b = document.createElement('div');
    b.className = 'bday-balloon';
    b.style.setProperty('--x', Math.random() * 92 + '%');
    b.style.setProperty('--w', width + 'px');
    b.style.setProperty('--dur', duration + 's');
    b.style.setProperty('--delay', delay + 's');
    b.dataset.color = color;
    b.innerHTML = '<svg viewBox="0 0 60 110" aria-hidden="true">' +
        '<path d="M30 58 q-5 8 0 12 q5 4 0 12 q-5 6 0 14 q3 4 0 8" fill="none" stroke="#2b2118" stroke-width="2.5" stroke-linecap="round"/>' +
        '<ellipse cx="30" cy="30" rx="25" ry="29" fill="' + color + '" stroke="#2b2118" stroke-width="4"/>' +
        '<path d="M24 58 L30 66 L36 58 Z" fill="' + color + '" stroke="#2b2118" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M15 24 Q16 14 26 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>' +
        '</svg>';

    b.addEventListener('animationend', (e) => { if (e.animationName === 'balloonRise') b.remove(); });
    layer.appendChild(b);
}

function popBalloon(b, x, y) {
    const color = b.dataset.color || '#ff8fab';
    b.remove();
    bdaySfx('pop');
    bdayBurst(x, y, 16, [color, '#ffffff', '#ffd93d']);
    bdayWord(x, y, BDAY_BALLOON_WORDS[Math.floor(Math.random() * BDAY_BALLOON_WORDS.length)]);

    bdayScore++;
    const score = document.getElementById('bdayScore');
    if (score) {
        score.textContent = 'Balloons popped: ' + bdayScore;
        score.classList.add('bump');
        setTimeout(() => score.classList.remove('bump'), 160);
    }
    if (bdayScore > 0 && bdayScore % 10 === 0) {
        bdayWord(window.innerWidth / 2, window.innerHeight / 3, bdayScore + ' popped! Balloon master!');
        for (let i = 0; i < 4; i++) {
            setTimeout(() => bdayBurst(Math.random() * window.innerWidth, Math.random() * window.innerHeight * 0.6, 22), i * 140);
        }
    }
}

function blowOutCandle(candle) {
    if (!candle || candle.classList.contains('out')) return;
    candle.classList.add('out');
    candle.setAttribute('aria-label', 'Candle blown out');
    bdaySfx('puff');

    const rect = candle.querySelector('.flame').getBoundingClientRect();
    bdayBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 6, ['#cfc6b8', '#ffffff', '#ffd93d']);

    const left = document.querySelectorAll('#bdayCake .candle:not(.out)').length;
    const hint = document.getElementById('bdayHint');
    if (left > 0) {
        if (hint) hint.textContent = left === 1 ? 'One more to go!' : `${left} candles left...`;
    } else {
        if (hint) hint.textContent = 'Wish made!';
        setTimeout(celebrateBirthday, 650);
    }
}

function celebrateBirthday() {
    if (bdayWishDone) return;
    const overlay = document.getElementById('birthdayOverlay');
    if (!overlay || !overlay.classList.contains('show')) return;
    bdayWishDone = true;

    const cake = document.getElementById('bdayCake');
    if (cake) cake.classList.add('cheer');

    // Big confetti burst from several spots, then gentle falling confetti
    const w = window.innerWidth, h = window.innerHeight;
    [[0.2, 0.35], [0.8, 0.35], [0.5, 0.2], [0.3, 0.6], [0.7, 0.6]].forEach(([fx, fy], i) => {
        setTimeout(() => bdayBurst(w * fx, h * fy, 30), i * 130);
    });
    startConfetti();
    playBirthdayTune();

    setTimeout(() => {
        const wish = document.getElementById('bdayWish');
        const party = document.getElementById('bdayParty');
        if (wish) wish.hidden = true;
        if (party) party.hidden = false;
    }, 900);
}

function openGift() {
    const gift = document.getElementById('bdayGift');
    if (!gift) return;

    const rect = gift.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 3;

    // Pick a prize that's different from the last one
    let idx;
    do { idx = Math.floor(Math.random() * BDAY_PRIZES.length); } while (idx === bdayLastPrize && BDAY_PRIZES.length > 1);
    bdayLastPrize = idx;

    const prize = document.getElementById('bdayPrize');
    const text = document.getElementById('bdayPrizeText');
    const hint = document.getElementById('bdayGiftHint');
    if (text) text.textContent = BDAY_PRIZES[idx];
    if (prize) {
        prize.hidden = false;
        // restart the pop-in animation when opening again
        prize.style.animation = 'none';
        void prize.offsetWidth;
        prize.style.animation = '';
    }
    if (hint) hint.textContent = 'Tap the gift again for another surprise';

    gift.classList.add('open');

    bdaySfx('chime');
    bdayBurst(cx, cy, 34);
    bdayWord(cx, cy - 30, 'Surprise!');
}

function bindBirthdayHandlers() {
    if (bdayHandlersBound) return;
    const overlay = document.getElementById('birthdayOverlay');
    if (!overlay) return;
    bdayHandlersBound = true;

    // Browsers only allow audio after a user gesture, so unlock on the first touch/click
    overlay.addEventListener('pointerdown', () => bdayCtx(), { passive: true });
    overlay.addEventListener('keydown', () => bdayCtx(), { passive: true });

    const soundBtn = document.getElementById('bdaySound');
    if (soundBtn) soundBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        bdaySoundOn = !bdaySoundOn;
        if (!bdaySoundOn) stopBirthdayTune();
        syncSoundButton();
    });

    // Candles: click, tap or press Enter / Space
    document.querySelectorAll('#bdayCake .candle').forEach(candle => {
        candle.addEventListener('click', (e) => { e.stopPropagation(); blowOutCandle(candle); });
        candle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); blowOutCandle(candle); }
        });
    });

    // Blow them all out, one after the other
    const blow = document.getElementById('bdayBlowBtn');
    if (blow) blow.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('#bdayCake .candle:not(.out)').forEach((c, i) => {
            setTimeout(() => blowOutCandle(c), i * 220);
        });
    });

    const gift = document.getElementById('bdayGift');
    if (gift) gift.addEventListener('click', (e) => { e.stopPropagation(); openGift(); });

    // Balloons: pop on click / tap
    const layer = document.getElementById('bdayBalloons');
    if (layer) layer.addEventListener('click', (e) => {
        const b = e.target.closest('.bday-balloon');
        if (b) { e.stopPropagation(); popBalloon(b, e.clientX, e.clientY); }
    });

    // Tap anywhere else: little confetti burst
    overlay.addEventListener('click', (e) => {
        if (e.target.closest('button, .candle, .bday-balloon')) return;
        bdayBurst(e.clientX, e.clientY, 14);
    });

    // Sparkle trail that follows the mouse
    overlay.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || bdayReducedMotion()) return;
        const now = performance.now();
        if (now - bdayLastTrail < 45) return;
        bdayLastTrail = now;
        bdayTrail(e.clientX, e.clientY);
    });
}

function resetBirthdayGame() {
    bdayWishDone = false;
    bdayScore = 0;
    bindBirthdayHandlers();
    bdayClearParticles();
    stopBirthdayTune();
    bdaySoundOn = true; // sound is always on by default each time the overlay opens
    syncSoundButton();

    document.querySelectorAll('#bdayCake .candle').forEach((c, i) => {
        c.classList.remove('out');
        c.setAttribute('aria-label', 'Blow out candle ' + (i + 1));
    });
    const cake = document.getElementById('bdayCake');
    if (cake) cake.classList.remove('cheer');
    const hint = document.getElementById('bdayHint');
    if (hint) hint.textContent = 'Make a wish, then tap the candles to blow them out!';
    const wish = document.getElementById('bdayWish');
    const party = document.getElementById('bdayParty');
    if (wish) wish.hidden = false;
    if (party) party.hidden = true;

    const gift = document.getElementById('bdayGift');
    if (gift) gift.classList.remove('open');
    const prize = document.getElementById('bdayPrize');
    if (prize) prize.hidden = true;
    const giftHint = document.getElementById('bdayGiftHint');
    if (giftHint) giftHint.textContent = 'Tap the gift to open it';

    const score = document.getElementById('bdayScore');
    if (score) score.textContent = 'Balloons popped: 0';
    const layer = document.getElementById('bdayBalloons');
    if (layer) layer.innerHTML = '';
}

function startBirthdayGame() {
    if (bdayReducedMotion()) return;
    for (let i = 0; i < 6; i++) spawnBalloon(true);
    bdayBalloonTimer = setInterval(() => spawnBalloon(false), 1100);
}

function stopBirthdayGame() {
    if (bdayBalloonTimer) { clearInterval(bdayBalloonTimer); bdayBalloonTimer = null; }
    bdayClearParticles();
}

// Create confetti effect for birthday
let confettiInterval = null;

function createBirthdayConfetti() {
    const confettiContainer = document.querySelector('.birthday-confetti');
    if (!confettiContainer) return;

    const colors = ['#ffd93d', '#7dd3fc', '#86efac', '#c4b5fd', '#ffb366', '#ffffff'];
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
        confetti.style.border = '2px solid #2b2118';
        confetti.style.opacity = '0.95';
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

function stopConfetti() {
    if (confettiInterval) {
        clearInterval(confettiInterval);
        confettiInterval = null;
    }
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    updateStatuses();
    updateFooterStatus();
    setInterval(updateStatuses, 5000);
    setInterval(updateFooterStatus, 60000);

    // Display testimonials before scroll animation observer runs so cards animate in
    displayTestimonials();

    initScrollAnimations();
    initNavigation();
    initMobileMenu();
    initBackToTop();
    initScrollIndicator();
    initActiveNavLink();
    initNavbarScroll();
    addServiceCardEffects();
    makeSleepingDocInteractive();

    // Logo hover: the badge cycles through hand-drawn food doodles
    const logo = document.querySelector('.logo');
    if (logo) {
        const useEl = logo.querySelector('#logoBadge use');
        const defaultDoodle = '#doodle-woman-doctor';
        const foodDoodles = ['#doodle-pizza', '#doodle-burger', '#doodle-donut', '#doodle-croissant', '#doodle-apple', '#doodle-mug'];
        let foodInterval = null;

        const stopFood = () => {
            if (foodInterval) {
                clearInterval(foodInterval);
                foodInterval = null;
            }
            if (useEl) useEl.setAttribute('href', defaultDoodle);
        };

        logo.addEventListener('mouseenter', () => {
            if (!useEl || foodInterval) return;
            let index = 0;
            useEl.setAttribute('href', foodDoodles[index]);
            foodInterval = setInterval(() => {
                index = (index + 1) % foodDoodles.length;
                useEl.setAttribute('href', foodDoodles[index]);
            }, 350);
        });
        logo.addEventListener('mouseleave', stopFood);
    }

    rotateSubtitle();
    setFavicon();
    checkBirthday();
    setFooterYear();

    // Stamp a hand-drawn doodle on section title click
    document.querySelectorAll('.section-title').forEach(title => {
        title.addEventListener('click', function() {
            if (this.querySelector('.title-stamp')) return;
            const doodleIds = ['#doodle-pillow', '#doodle-pizza', '#doodle-doctor', '#doodle-heart'];
            const randomId = doodleIds[Math.floor(Math.random() * doodleIds.length)];
            const stamp = document.createElement('span');
            stamp.className = 'title-stamp';
            stamp.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><use href="${randomId}"/></svg>`;
            this.appendChild(stamp);
            setTimeout(() => {
                stamp.remove();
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

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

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
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.visibility = 'hidden';
            } else {
                scrollIndicator.style.opacity = '0.9';
                scrollIndicator.style.visibility = 'visible';
            }
        });
    }
}

// Add navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (navbar) {
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
}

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
