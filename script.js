/* ============================================
   SagaGo Auth — Script (GSAP Animations)
   ============================================ */

(function () {
    'use strict';

    // ─────────────────────────────────────────────
    //  1. PARTICLE CANVAS — floating story embers
    // ─────────────────────────────────────────────
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 45;

    function resizeCanvas() {
        const panel = canvas.parentElement;
        canvas.width = panel.offsetWidth;
        canvas.height = panel.offsetHeight;
    }

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.8;
            this.speedX = (Math.random() - 0.5) * 0.35;
            this.speedY = (Math.random() - 0.5) * 0.35;
            this.opacity = Math.random() * 0.5 + 0.15;
            this.hue = [240, 200, 280, 45][Math.floor(Math.random() * 4)];
            this.life = Math.random() * 400 + 200;
            this.age = 0;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.age++;
            if (this.age > this.life || this.x < -10 || this.x > canvas.width + 10 || this.y < -10 || this.y > canvas.height + 10) {
                this.reset();
            }
        }
        draw() {
            const lifeRatio = 1 - Math.abs((this.age / this.life) * 2 - 1);
            const alpha = this.opacity * lifeRatio;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 70%, 65%, ${alpha})`;
            ctx.fill();

            // subtle glow
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 60%, 50%, ${alpha * 0.12})`;
            ctx.fill();
        }
    }

    function initParticles() {
        resizeCanvas();
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Draw faint connecting lines between close particles
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const alpha = (1 - dist / 120) * 0.06;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(130, 140, 248, ${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', resizeCanvas);
    initParticles();
    animateParticles();


    // ─────────────────────────────────────────────
    //  2. MOUSE PARALLAX on Brand Panel
    // ─────────────────────────────────────────────
    const brandPanel = document.getElementById('brandPanel');
    const brandContent = document.getElementById('brandContent');
    const orb1 = document.getElementById('orb1');
    const orb2 = document.getElementById('orb2');
    const orb3 = document.getElementById('orb3');

    const quickX = gsap.quickTo(brandContent, 'x', { duration: 0.8, ease: 'power3.out' });
    const quickY = gsap.quickTo(brandContent, 'y', { duration: 0.8, ease: 'power3.out' });
    const orbQuickX1 = gsap.quickTo(orb1, 'x', { duration: 1.2, ease: 'power2.out' });
    const orbQuickY1 = gsap.quickTo(orb1, 'y', { duration: 1.2, ease: 'power2.out' });
    const orbQuickX2 = gsap.quickTo(orb2, 'x', { duration: 1.4, ease: 'power2.out' });
    const orbQuickY2 = gsap.quickTo(orb2, 'y', { duration: 1.4, ease: 'power2.out' });

    brandPanel.addEventListener('mousemove', (e) => {
        const rect = brandPanel.getBoundingClientRect();
        const mx = (e.clientX - rect.left) / rect.width - 0.5;
        const my = (e.clientY - rect.top) / rect.height - 0.5;

        quickX(mx * 18);
        quickY(my * 14);
        orbQuickX1(mx * -30);
        orbQuickY1(my * -25);
        orbQuickX2(mx * 22);
        orbQuickY2(my * 18);
    });

    brandPanel.addEventListener('mouseleave', () => {
        quickX(0);
        quickY(0);
        orbQuickX1(0);
        orbQuickY1(0);
        orbQuickX2(0);
        orbQuickY2(0);
    });


    // ─────────────────────────────────────────────
    //  3. PAGE LOAD ENTRANCE ANIMATION
    // ─────────────────────────────────────────────
    const masterTL = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Brand side
    masterTL
        .from('.brand-panel', {
            x: -60,
            opacity: 0,
            duration: 1,
        })
        .from('#logoIcon', {
            scale: 0,
            rotation: -180,
            opacity: 0,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, '-=0.5')
        .from('#brandName', {
            y: 30,
            opacity: 0,
            duration: 0.7,
        }, '-=0.4')
        .from('#brandTagline', {
            y: 20,
            opacity: 0,
            duration: 0.6,
        }, '-=0.35')
        .from('.feature-pill', {
            y: 15,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
        }, '-=0.3')
        .from('#brandQuote', {
            x: -20,
            opacity: 0,
            duration: 0.6,
        }, '-=0.2')
        .from(['.orb--1', '.orb--2', '.orb--3'], {
            scale: 0,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power2.out'
        }, '-=0.8');

    // Form side
    masterTL
        .from('.form-panel', {
            x: 60,
            opacity: 0,
            duration: 0.8,
        }, 0.3)
        .from('#loginCard .card-header', {
            y: 25,
            opacity: 0,
            duration: 0.6,
        }, '-=0.3')
        .from('#loginCard .input-group', {
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
        }, '-=0.25')
        .from('#loginCard .form-options', {
            y: 15,
            opacity: 0,
            duration: 0.4,
        }, '-=0.2')
        .from('#loginBtn', {
            y: 15,
            opacity: 0,
            scale: 0.95,
            duration: 0.5,
            ease: 'back.out(1.4)'
        }, '-=0.15')
        .from('#loginCard .divider', {
            scaleX: 0,
            opacity: 0,
            duration: 0.4,
        }, '-=0.2')
        .from('#loginCard .btn-social', {
            y: 12,
            opacity: 0,
            duration: 0.4,
            stagger: 0.08,
        }, '-=0.15')
        .from('#loginCard .switch-text', {
            y: 10,
            opacity: 0,
            duration: 0.4,
        }, '-=0.1');


    // ─────────────────────────────────────────────
    //  4. FORM SWITCHING — Login ↔ Signup ↔ Register
    // ─────────────────────────────────────────────
    const cards = {
        login: document.getElementById('loginCard'),
        signup: document.getElementById('signupCard'),
        register: document.getElementById('registerCard'),
    };

    let currentCard = 'login';
    let isAnimating = false;

    document.querySelectorAll('.switch-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.dataset.target;
            if (target === currentCard || isAnimating) return;
            switchForm(currentCard, target);
        });
    });

    function switchForm(from, to) {
        isAnimating = true;
        const fromCard = cards[from];
        const toCard = cards[to];

        const tl = gsap.timeline({
            onComplete: () => {
                isAnimating = false;
                currentCard = to;
            }
        });

        // Exit current
        tl.to(fromCard, {
            x: from === 'login' && to === 'signup' ? -40 :
               from === 'signup' && to === 'register' ? -40 : 40,
            opacity: 0,
            duration: 0.35,
            ease: 'power2.in',
            onComplete: () => {
                fromCard.dataset.active = 'false';
            }
        });

        // Enter next
        tl.call(() => {
            toCard.dataset.active = 'true';
        });

        tl.fromTo(toCard, {
            x: from === 'login' && to === 'signup' ? 40 :
               from === 'signup' && to === 'register' ? 40 : -40,
            opacity: 0,
        }, {
            x: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.out',
        });

        // Stagger in the children of the new card
        const headerEl = toCard.querySelector('.card-header');
        const inputEls = toCard.querySelectorAll('.input-group');
        const btnEl = toCard.querySelector('.btn-primary');
        const extras = toCard.querySelectorAll('.genre-select, .divider, .social-login, .form-options');
        const switchEl = toCard.querySelector('.switch-text');

        tl.from(headerEl, {
            y: 18, opacity: 0, duration: 0.35, ease: 'power2.out'
        }, '-=0.2')
        .from(inputEls, {
            y: 14, opacity: 0, duration: 0.3, stagger: 0.06, ease: 'power2.out'
        }, '-=0.15')
        .from(extras, {
            y: 10, opacity: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out'
        }, '-=0.1')
        .from(btnEl, {
            y: 12, opacity: 0, scale: 0.96, duration: 0.35, ease: 'back.out(1.3)'
        }, '-=0.1')
        .from(switchEl, {
            y: 8, opacity: 0, duration: 0.3
        }, '-=0.1');

        // Update brand quote text based on form
        const quotes = {
            login: 'Democratize creative writing — let everyone tell their story.',
            signup: 'Every great saga begins with a single word. Start yours now.',
            register: 'Your unique voice matters. Shape your creative identity.',
        };

        gsap.to('#brandQuote p', {
            opacity: 0,
            y: -8,
            duration: 0.25,
            onComplete: () => {
                document.querySelector('#brandQuote p').textContent = quotes[to];
                gsap.to('#brandQuote p', { opacity: 1, y: 0, duration: 0.35 });
            }
        });
    }

    // Wire up signup → register flow 
    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!isAnimating) switchForm('signup', 'register');
    });

    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate login button animation
        const btn = document.getElementById('loginBtn');
        gsap.to(btn, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power1.inOut'
        });
    });

    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('registerBtn');
        gsap.to(btn, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power1.inOut'
        });
    });


    // ─────────────────────────────────────────────
    //  5. MAGNETIC BUTTON EFFECT
    // ─────────────────────────────────────────────
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const mx = e.clientX - rect.left - rect.width / 2;
            const my = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: mx * 0.2,
                y: my * 0.25,
                duration: 0.4,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });


    // ─────────────────────────────────────────────
    //  6. INPUT FOCUS ANIMATIONS (GSAP-enhanced)
    // ─────────────────────────────────────────────
    document.querySelectorAll('.input-group input, .input-group textarea').forEach(input => {
        input.addEventListener('focus', () => {
            const line = input.parentElement.querySelector('.input-line');
            gsap.to(line, { width: '100%', duration: 0.5, ease: 'power3.out' });
        });

        input.addEventListener('blur', () => {
            const line = input.parentElement.querySelector('.input-line');
            if (!input.value) {
                gsap.to(line, { width: '0%', duration: 0.4, ease: 'power2.in' });
            }
        });
    });


    // ─────────────────────────────────────────────
    //  7. PASSWORD STRENGTH INDICATOR
    // ─────────────────────────────────────────────
    const pwInput = document.getElementById('signupPassword');
    const strengthFill = document.getElementById('strengthFill');
    const strengthLabel = document.getElementById('strengthLabel');

    if (pwInput) {
        pwInput.addEventListener('input', () => {
            const val = pwInput.value;
            let score = 0;
            if (val.length >= 6) score++;
            if (val.length >= 10) score++;
            if (/[A-Z]/.test(val)) score++;
            if (/[0-9]/.test(val)) score++;
            if (/[^A-Za-z0-9]/.test(val)) score++;

            const levels = [
                { width: '0%', color: 'transparent', label: '' },
                { width: '20%', color: '#FB7185', label: 'Weak' },
                { width: '40%', color: '#F59E0B', label: 'Fair' },
                { width: '60%', color: '#FBBF24', label: 'Good' },
                { width: '80%', color: '#34D399', label: 'Strong' },
                { width: '100%', color: '#06B6D4', label: 'Excellent' },
            ];

            const level = levels[score];

            gsap.to(strengthFill, {
                width: level.width,
                background: level.color,
                duration: 0.5,
                ease: 'power2.out'
            });

            strengthLabel.textContent = level.label;
            gsap.to(strengthLabel, {
                color: level.color,
                duration: 0.3
            });
        });
    }


    // ─────────────────────────────────────────────
    //  8. GENRE CHIPS — toggle with micro animation
    // ─────────────────────────────────────────────
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('active');

            gsap.fromTo(chip, {
                scale: 0.9,
            }, {
                scale: 1,
                duration: 0.35,
                ease: 'back.out(2)'
            });
        });
    });


    // ─────────────────────────────────────────────
    //  9. ORB CONTINUOUS FLOATING
    // ─────────────────────────────────────────────
    function floatOrb(el, range, duration) {
        gsap.to(el, {
            y: `+=${range}`,
            duration: duration,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });
        gsap.to(el, {
            x: `+=${range * 0.6}`,
            duration: duration * 1.3,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
        });
    }

    floatOrb(orb1, 25, 4);
    floatOrb(orb2, 18, 5.5);
    floatOrb(orb3, 22, 3.8);


    // ─────────────────────────────────────────────
    //  10. SOCIAL BUTTON HOVER RIPPLE
    // ─────────────────────────────────────────────
    document.querySelectorAll('.btn-social').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.fromTo(btn, {
                boxShadow: '0 0 0 0 rgba(99,102,241,0.25)'
            }, {
                boxShadow: '0 0 0 8px rgba(99,102,241,0)',
                duration: 0.6,
                ease: 'power2.out'
            });
        });
    });

})();
