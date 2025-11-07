// Global variables
let currentPage = 'home';
let sidebarOpen = false;
let currentAdminTab = 'dashboard';
let currentForm = 'register';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Show the home page by default
    showPage('home');
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize responsive behavior
    handleResize();
    window.addEventListener('resize', handleResize);
}

function setupEventListeners() {
    // Close sidebar when clicking outside
    document.addEventListener('click', function(event) {
        const sidebar = document.getElementById('sidebar');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        
        if (sidebarOpen && !sidebar.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
            closeSidebar();
        }
    });
    
    // Handle form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
    
    // Handle keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
}

function handleResize() {
    const width = window.innerWidth;
    
    if (width >= 1024) {
        // Desktop view - close mobile sidebar
        closeSidebar();
    }
}

function handleKeyboardNavigation(event) {
    // Close sidebar with Escape key
    if (event.key === 'Escape' && sidebarOpen) {
        closeSidebar();
    }
    
    // Navigate pages with keyboard shortcuts
    if (event.ctrlKey || event.metaKey) {
        switch(event.key) {
            case '1':
                event.preventDefault();
                showPage('home');
                break;
            case '2':
                event.preventDefault();
                showPage('about');
                break;
            case '3':
                event.preventDefault();
                showPage('services');
                break;
            case '4':
                event.preventDefault();
                showPage('admin');
                break;
            case '5':
                event.preventDefault();
                showPage('registration');
                break;
        }
    }
}

// Navigation functions
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
    }
    
    // Update navigation buttons
    updateNavigation(pageId);
    
    // Close sidebar on mobile
    if (window.innerWidth < 1024) {
        closeSidebar();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Update page title
    updatePageTitle(pageId);
}

function updateNavigation(activePageId) {
    // Update desktop navigation
    const desktopNavBtns = document.querySelectorAll('.nav-btn');
    desktopNavBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Update sidebar navigation
    const sidebarBtns = document.querySelectorAll('.sidebar-btn');
    sidebarBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to current page buttons
    const activeDesktopBtn = document.querySelector(`.nav-btn[onclick="showPage('${activePageId}')"]`);
    const activeSidebarBtn = document.querySelector(`.sidebar-btn[onclick="showPage('${activePageId}')"]`);
    
    if (activeDesktopBtn) activeDesktopBtn.classList.add('active');
    if (activeSidebarBtn) activeSidebarBtn.classList.add('active');
}

function updatePageTitle(pageId) {
    const titles = {
        'home': 'FeedbackHub - Student Feedback System',
        'about': 'About Us - FeedbackHub',
        'services': 'Our Services - FeedbackHub',
        'admin': 'Admin Dashboard - FeedbackHub',
        'registration': 'Join FeedbackHub - Registration'
    };
    
    document.title = titles[pageId] || 'FeedbackHub - Student Feedback System';
}

// Sidebar functions
function toggleSidebar() {
    sidebarOpen = !sidebarOpen;
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarOpen) {
        sidebar.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Create overlay
        createSidebarOverlay();
    } else {
        closeSidebar();
    }
}

function closeSidebar() {
    sidebarOpen = false;
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.remove('open');
    document.body.style.overflow = ''; // Restore scrolling
    
    // Remove overlay
    removeSidebarOverlay();
}

function createSidebarOverlay() {
    // Remove existing overlay
    removeSidebarOverlay();
    
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay active';
    overlay.addEventListener('click', closeSidebar);
    document.body.appendChild(overlay);
}

function removeSidebarOverlay() {
    const overlay = document.querySelector('.sidebar-overlay');
    if (overlay) {
        overlay.remove();
    }
}

// Admin tab functions
function showAdminTab(tabId) {
    // Hide all tab panes
    const tabPanes = document.querySelectorAll('.tab-pane');
    tabPanes.forEach(pane => {
        pane.classList.remove('active');
    });
    
    // Show selected tab pane
    const targetPane = document.getElementById(`admin-${tabId}`);
    if (targetPane) {
        targetPane.classList.add('active');
        currentAdminTab = tabId;
    }
    
    // Update tab buttons
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeTabBtn = document.querySelector(`.tab-btn[onclick="showAdminTab('${tabId}')"]`);
    if (activeTabBtn) {
        activeTabBtn.classList.add('active');
    }
}

// Registration form functions
function showForm(formType) {
    currentForm = formType;
    
    // Hide all forms
    const forms = document.querySelectorAll('.auth-form');
    forms.forEach(form => {
        form.classList.remove('active');
    });
    
    // Show selected form
    const targetForm = document.getElementById(`${formType}-form`);
    if (targetForm) {
        targetForm.classList.add('active');
    }
    
    // Update toggle buttons
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    toggleBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeToggleBtn = document.querySelector(`.toggle-btn[onclick="showForm('${formType}')"]`);
    if (activeToggleBtn) {
        activeToggleBtn.classList.add('active');
    }
    
    // Update form switch text
    updateFormSwitchText();
}

function switchForm() {
    const newForm = currentForm === 'register' ? 'login' : 'register';
    showForm(newForm);
}

function updateFormSwitchText() {
    const switchText = document.getElementById('form-switch-text');
    if (switchText) {
        if (currentForm === 'register') {
            switchText.innerHTML = 'Already have an account? <button onclick="switchForm()" class="link-btn">Sign in</button>';
        } else {
            switchText.innerHTML = 'Don\'t have an account? <button onclick="switchForm()" class="link-btn">Create one</button>';
        }
    }
}

// Password toggle functions
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// Form handling
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Basic form validation
    if (!validateForm(form, data)) {
        return;
    }
    
    // Simulate form submission
    showNotification('Form submitted successfully!', 'success');
    
    // Reset form
    form.reset();
}

function validateForm(form, data) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'This field is required');
            isValid = false;
        } else {
            clearFieldError(field);
        }
    });
    
    // Email validation
    const emailFields = form.querySelectorAll('input[type="email"]');
    emailFields.forEach(field => {
        if (field.value && !isValidEmail(field.value)) {
            showFieldError(field, 'Please enter a valid email address');
            isValid = false;
        }
    });
    
    // Password confirmation validation
    const password = form.querySelector('input[name="password"]');
    const confirmPassword = form.querySelector('input[name="confirm-password"]');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
        showFieldError(confirmPassword, 'Passwords do not match');
        isValid = false;
    }
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.style.color = '#ef4444';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    errorElement.textContent = message;
    
    field.parentNode.appendChild(errorElement);
    field.style.borderColor = '#ef4444';
}

function clearFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    field.style.borderColor = '';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        color: white;
        font-weight: 500;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    `;
    
    // Set background color based on type
    const colors = {
        'success': '#10b981',
        'error': '#ef4444',
        'warning': '#f59e0b',
        'info': '#3b82f6'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for anchor links
document.addEventListener('click', function(event) {
    const target = event.target;
    
    if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        event.preventDefault();
        
        const targetId = target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupLazyLoading);
} else {
    setupLazyLoading();
}

// Accessibility improvements
function improveAccessibility() {
    // Add skip link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'sr-only';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #000;
        color: #fff;
        padding: 8px;
        text-decoration: none;
        z-index: 10000;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content ID
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.id = 'main-content';
    }
    
    // Improve button accessibility
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label') && !button.textContent.trim()) {
            const icon = button.querySelector('i');
            if (icon) {
                const iconClass = icon.className;
                let label = 'Button';
                
                if (iconClass.includes('fa-bars')) label = 'Open menu';
                else if (iconClass.includes('fa-times')) label = 'Close menu';
                else if (iconClass.includes('fa-bell')) label = 'Notifications';
                else if (iconClass.includes('fa-user')) label = 'User profile';
                else if (iconClass.includes('fa-search')) label = 'Search';
                else if (iconClass.includes('fa-filter')) label = 'Filter';
                else if (iconClass.includes('fa-eye')) label = 'View details';
                else if (iconClass.includes('fa-download')) label = 'Download';
                
                button.setAttribute('aria-label', label);
            }
        }
    });
}

// Initialize accessibility improvements
improveAccessibility();

// Performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = performance.getEntriesByType('navigation')[0];
                const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
                
                if (loadTime > 3000) {
                    console.warn('Page load time is slow:', loadTime + 'ms');
                }
            }, 0);
        });
    }
}

monitorPerformance();

// Error handling
window.addEventListener('error', function(event) {
    console.error('JavaScript error:', event.error);
    showNotification('An error occurred. Please refresh the page.', 'error');
});

// Service worker registration for offline support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(error) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Export functions for global access
window.showPage = showPage;
window.toggleSidebar = toggleSidebar;
window.showAdminTab = showAdminTab;
window.showForm = showForm;
window.switchForm = switchForm;
window.togglePassword = togglePassword;