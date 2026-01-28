// ========================================
// ROYAL CHAI - COMING SOON PAGE SCRIPTS
// ========================================

// === Initialize on DOM Load ===
document.addEventListener('DOMContentLoaded', () => {
    initLogo();
    initCountdown();
    initEmailForm();
    initParticles();
    initAnimations();
});

// === Logo Handling ===
function initLogo() {
    const logo = document.getElementById('logo');
    const logoPlaceholder = document.getElementById('logoPlaceholder');
    
    // Check if logo image exists, if not show placeholder
    logo.addEventListener('error', () => {
        logo.style.display = 'none';
        logoPlaceholder.style.display = 'flex';
    });
    
    // If logo loads successfully, hide placeholder
    logo.addEventListener('load', () => {
        logo.style.display = 'block';
        logoPlaceholder.style.display = 'none';
    });
    
    // Check if image is already loaded (cached)
    if (logo.complete && logo.naturalHeight !== 0) {
        logo.style.display = 'block';
        logoPlaceholder.style.display = 'none';
    } else {
        // If image fails to load, show placeholder
        logo.style.display = 'none';
        logoPlaceholder.style.display = 'flex';
    }
}

// === Countdown Timer ===
function initCountdown() {
    // Set launch date (30 days from now)
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 30);
    launchDate.setHours(0, 0, 0, 0);
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = launchDate - now;
        
        if (distance < 0) {
            // Countdown finished
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            return;
        }
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update display with animation
        animateNumber(daysEl, days);
        animateNumber(hoursEl, hours);
        animateNumber(minutesEl, minutes);
        animateNumber(secondsEl, seconds);
    }
    
    function animateNumber(element, value) {
        const formattedValue = value.toString().padStart(2, '0');
        if (element.textContent !== formattedValue) {
            element.style.transform = 'scale(1.2)';
            element.textContent = formattedValue;
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 200);
        }
    }
    
    // Update countdown immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// === Email Signup Form ===
function initEmailForm() {
    const form = document.getElementById('signupForm');
    const emailInput = document.getElementById('email');
    const formMessage = document.getElementById('formMessage');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        // Validate email
        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Disable submit button during submission
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('.btn-text').textContent;
        submitBtn.disabled = true;
        submitBtn.querySelector('.btn-text').textContent = 'Submitting...';
        
        // Simulate API call (replace with actual API endpoint)
        try {
            await simulateAPICall(email);
            
            // Success
            showMessage('🎉 Thank you! You\'re on the list for exclusive updates.', 'success');
            emailInput.value = '';
            
            // Store email in localStorage (for demo purposes)
            saveEmailLocally(email);
            
        } catch (error) {
            // Error
            showMessage('Oops! Something went wrong. Please try again.', 'error');
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.querySelector('.btn-text').textContent = originalText;
        }
    });
    
    // Real-time validation
    emailInput.addEventListener('input', () => {
        if (formMessage.textContent) {
            formMessage.style.opacity = '0';
        }
    });
}

// === Email Validation ===
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// === Simulate API Call ===
function simulateAPICall(email) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate 95% success rate
            if (Math.random() > 0.05) {
                resolve({ success: true });
            } else {
                reject({ error: 'Network error' });
            }
        }, 1500);
    });
}

// === Save Email Locally ===
function saveEmailLocally(email) {
    try {
        let emails = JSON.parse(localStorage.getItem('royalChaiEmails') || '[]');
        if (!emails.includes(email)) {
            emails.push(email);
            localStorage.setItem('royalChaiEmails', JSON.stringify(emails));
        }
    } catch (error) {
        console.error('Error saving email:', error);
    }
}

// === Show Form Message ===
function showMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.opacity = '1';
    
    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            formMessage.style.opacity = '0';
        }, 5000);
    }
}

// === Particles Animation ===
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random positioning
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 15}s`;
    particle.style.animationDuration = `${10 + Math.random() * 10}s`;
    
    // Random size variation
    const size = 2 + Math.random() * 4;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    container.appendChild(particle);
}

// === Scroll Animations ===
function initAnimations() {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Intersection Observer for scroll animations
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
    
    // Observe elements (if needed for future additions)
    document.querySelectorAll('.content > *').forEach(el => {
        observer.observe(el);
    });
}

// === Easter Egg: Konami Code ===
(function() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateEasterEgg();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
    
    function activateEasterEgg() {
        // Add special animation
        document.body.style.animation = 'rainbow 2s linear';
        showMessage('🎊 You found the secret! Extra 10% off at launch!', 'success');
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
    }
})();

// === Utility: Debounce Function ===
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// === Social Media Click Tracking (for analytics) ===
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const platform = e.currentTarget.getAttribute('aria-label');
        console.log(`Social click: ${platform}`);
        // Here you can add analytics tracking
        // e.g., gtag('event', 'social_click', { platform: platform });
    });
});

// === Performance Optimization: Lazy Load Images ===
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// === Console Easter Egg ===
console.log('%c🍵 Royal Chai - Coming Soon! ', 'background: #D4AF37; color: #3E2723; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%cLooking for a developer role? Email us at careers@royalchai.com', 'color: #D4AF37; font-size: 14px;');
