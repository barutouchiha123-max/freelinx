// SkillSpace - Main JavaScript File
// Handles all interactive functionality across the platform

// Global variables
let currentUser = null;
let isLoggedIn = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupScrollAnimations();
    setupParticleBackground();
    setupCarousels();
    setupMobileMenu();
});

// Application initialization
function initializeApp() {
    // Check if user is logged in
    currentUser = getCurrentUser();
    isLoggedIn = !!currentUser;
    
    // Setup user interface
    updateUserInterface();
    
    // Initialize page-specific functionality
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'index':
            initializeHomePage();
            break;
        case 'login':
            initializeLoginPage();
            break;
        case 'signup':
            initializeSignupPage();
            break;
        case 'dashboard':
            initializeDashboardPage();
            break;
    }
}

// Get current page from URL
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('login')) return 'login';
    if (path.includes('signup')) return 'signup';
    if (path.includes('dashboard')) return 'dashboard';
    return 'index';
}

// Update user interface based on login status
function updateUserInterface() {
    const userElements = document.querySelectorAll('.user-info');
    userElements.forEach(element => {
        if (isLoggedIn && currentUser) {
            const userInitials = currentUser.name.split(' ').map(n => n[0]).join('');
            element.innerHTML = `
                <div class="flex items-center space-x-2">
                    <div class="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-500 rounded-full flex items-center justify-center">
                        <span class="text-white font-bold text-sm">${userInitials}</span>
                    </div>
                    <span class="text-gray-700 font-medium">${currentUser.name}</span>
                </div>
            `;
        }
    });
}

// Scroll animations
function setupScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Particle background for hero section
function setupParticleBackground() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    
    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    // Particle class
    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 3 + 1;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.symbol = getRandomSkillSymbol();
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.font = `${this.size * 8}px Arial`;
            ctx.fillText(this.symbol, this.x, this.y);
            ctx.restore();
        }
    }
    
    // Get random skill symbol
    function getRandomSkillSymbol() {
        const symbols = ['💻', '🎨', '📱', '⚡', '🚀', '🔧', '💡', '🎯', '📊', '🔍'];
        return symbols[Math.floor(Math.random() * symbols.length)];
    }
    
    // Initialize particles
    function initParticles() {
        particles = [];
        const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle(
                Math.random() * canvas.width,
                Math.random() * canvas.height
            ));
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    // Initialize
    resizeCanvas();
    initParticles();
    animate();
    
    // Handle resize
    window.addEventListener('resize', () => {
        resizeCanvas();
        initParticles();
    });
}

// Setup carousels
function setupCarousels() {
    // Success stories carousel
    const successCarousel = document.getElementById('success-carousel');
    if (successCarousel) {
        new Splide(successCarousel, {
            type: 'loop',
            perPage: 1,
            autoplay: true,
            interval: 5000,
            arrows: false,
            pagination: true,
            gap: '2rem'
        }).mount();
    }
}

// Mobile menu functionality
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
    }
}

// Page-specific initialization functions
function initializeHomePage() {
    // Animate skill icons
    const skillIcons = document.querySelectorAll('.skill-icon');
    skillIcons.forEach((icon, index) => {
        anime({
            targets: icon,
            translateY: [-10, 0, -10],
            duration: 3000,
            delay: index * 500,
            loop: true,
            easing: 'easeInOutSine'
        });
    });
    
    // Animate feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        anime({
            targets: card,
            translateY: [20, 0],
            opacity: [0, 1],
            duration: 800,
            delay: index * 100,
            easing: 'easeOutCubic'
        });
    });
}

function initializeLoginPage() {
    // Login-specific functionality is handled in login.html
    console.log('Login page initialized');
}

function initializeSignupPage() {
    // Signup-specific functionality is handled in signup.html
    console.log('Signup page initialized');
}

function initializeDashboardPage() {
    // Dashboard-specific functionality is handled in dashboard.html
    console.log('Dashboard page initialized');
}

// Utility functions
function showNotification(message, type = 'info', duration = 3000) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification fixed top-4 right-4 z-50 px-6 py-3 rounded-lg text-white font-semibold transform translate-x-full transition-transform duration-300 ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        type === 'warning' ? 'bg-yellow-500' :
        'bg-blue-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, duration);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Local storage helpers
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

function getFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
}

function removeFromLocalStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
    }
}

// API simulation functions
function simulateApiCall(endpoint, data = null, delay = 1000) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random success/failure
            if (Math.random() > 0.1) { // 90% success rate
                resolve({
                    success: true,
                    data: data || { message: 'Operation completed successfully' },
                    timestamp: new Date().toISOString()
                });
            } else {
                reject(new Error('Simulated API error'));
            }
        }, delay);
    });
}

// Authentication functions
function getCurrentUser() {
    const fromStorage = localStorage.getItem('skillspace_current_user');
    const fromSession = sessionStorage.getItem('skillspace_current_user');
    return fromStorage ? JSON.parse(fromStorage) : (fromSession ? JSON.parse(fromSession) : null);
}

function setCurrentUser(user, rememberMe = false) {
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem('skillspace_current_user', JSON.stringify(user));
}

function logout() {
    localStorage.removeItem('skillspace_current_user');
    sessionStorage.removeItem('skillspace_current_user');
    window.location.href = 'login.html';
}

// Database simulation
function getUsersFromStorage() {
    const defaultUsers = [
        {
            id: '1',
            name: 'Demo User',
            email: 'demo@skillspace.com',
            password: 'demo123',
            role: 'freelancer',
            skills: ['JavaScript', 'React', 'Node.js'],
            createdAt: '2024-01-01T00:00:00Z',
            isVerified: true,
            rating: 4.9,
            totalEarnings: 8450,
            projectsCompleted: 12
        }
    ];
    
    const stored = localStorage.getItem('skillspace_users');
    return stored ? JSON.parse(stored) : defaultUsers;
}

function saveUsersToStorage(users) {
    localStorage.setItem('skillspace_users', JSON.stringify(users));
}

// Coming soon functionality
function showComingSoon() {
    showNotification('This feature is coming soon! Stay tuned for updates.', 'info');
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification,
        formatCurrency,
        formatDate,
        generateId,
        debounce,
        throttle,
        saveToLocalStorage,
        getFromLocalStorage,
        removeFromLocalStorage,
        simulateApiCall,
        getCurrentUser,
        setCurrentUser,
        logout,
        showComingSoon
    };
}

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showNotification('An error occurred. Please try again.', 'error');
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    showNotification('An error occurred. Please try again.', 'error');
    e.preventDefault();
});

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Add loading states to buttons
document.addEventListener('click', function(e) {
    if (e.target.matches('button[type="submit"]')) {
        const button = e.target;
        const originalText = button.textContent;
        
        button.disabled = true;
        button.textContent = 'Loading...';
        
        // Reset button after 3 seconds (adjust based on actual operation)
        setTimeout(() => {
            button.disabled = false;
            button.textContent = originalText;
        }, 3000);
    }
});

// Performance monitoring
const performanceObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
            console.log('Page load time:', entry.loadEventEnd - entry.loadEventStart, 'ms');
        }
    }
});

if (typeof PerformanceObserver !== 'undefined') {
    performanceObserver.observe({ entryTypes: ['navigation'] });
}

// Initialize tooltips and popovers
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip absolute bg-gray-800 text-white px-2 py-1 rounded text-sm z-50';
    tooltip.textContent = e.target.getAttribute('data-tooltip');
    
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Initialize everything when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeTooltips);
} else {
    initializeTooltips();
}