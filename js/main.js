// GlobeMates JavaScript Functionality

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    initializeDarkMode();
    initializeSearch();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeMobileMenu();
    initializeAuth();
}

// Dark Mode Toggle
function initializeDarkMode() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const root = document.documentElement;
    
    // Check if dark mode toggle exists
    if (!darkModeToggle) {
        return;
    }
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        root.classList.add('dark');
        updateDarkModeIcon(true);
    }
    
    // Toggle dark mode
    darkModeToggle.addEventListener('click', function(e) {
        // Prevent click from affecting any overlay/backdrop listeners
        e.stopPropagation();
        root.classList.toggle('dark');
        const isDark = root.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateDarkModeIcon(isDark);
        
        // Re-initialize auth UI to ensure profile picture stays visible
        setTimeout(() => {
            updateAuthUI();
            
        }, 100);
    });
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                root.classList.add('dark');
                updateDarkModeIcon(true);
            } else {
                root.classList.remove('dark');
                updateDarkModeIcon(false);
            }
        }
    });
}

// Update dark mode icon
function updateDarkModeIcon(isDark) {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (!darkModeToggle) return; // Exit if dark mode toggle doesn't exist
    
    const icon = darkModeToggle.querySelector('.material-symbols-outlined');
    if (icon) {
        icon.textContent = isDark ? 'light_mode' : 'dark_mode';
    }
}

// Search Functionality
function initializeSearch() {
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('destination-search');
    
    // Check if search elements exist (only on home page)
    if (!searchForm || !searchInput) {
        // Check if this is the map page with its own search form
        const mapSearchForm = document.getElementById('map-search-form');
        const mapSearchInput = document.getElementById('map-destination');
        
        if (mapSearchForm && mapSearchInput) {
            return; // Map page handles its own search
        }
        
        return; // No search form found
    }
    
    // Handle form submission
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const query = searchInput.value.trim();
        
        if (query) {
            performSearch(query);
        }
    });
    
    // Handle search input with debouncing
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const query = this.value.trim();
            if (query.length > 2) {
                showSearchSuggestions(query);
            } else {
                hideSearchSuggestions();
            }
        }, 300);
    });
    
    // Clear search suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchForm.contains(e.target)) {
            hideSearchSuggestions();
        }
    });
}

// Perform search
function performSearch(query) {
    // Redirect to map with query
    window.location.href = `map.html?q=${encodeURIComponent(query)}`;
}

// Show search suggestions
function showSearchSuggestions(query) {
    const searchForm = document.querySelector('#search-form');
    if (!searchForm) return; // Exit if search form doesn't exist
    
    const suggestions = getSearchSuggestions(query);
    
    // Create suggestions dropdown if it doesn't exist
    let dropdown = document.querySelector('.search-suggestions');
    if (!dropdown) {
        dropdown = document.createElement('div');
        dropdown.className = 'search-suggestions absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 z-50';
        searchForm.appendChild(dropdown);
    }
    
    // Populate suggestions
    dropdown.innerHTML = suggestions.map(suggestion => `
        <div class="suggestion-item px-4 py-3 hover:bg-primary/10 cursor-pointer border-b border-gray-200 dark:border-gray-600 last:border-b-0 text-gray-800 dark:text-gray-200" data-query="${suggestion}">
            <span class="material-symbols-outlined text-sm mr-2 text-gray-600 dark:text-gray-400">location_on</span>
            ${suggestion}
        </div>
    `).join('');
    
    // Add click handlers to suggestions
    dropdown.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', function() {
            const query = this.dataset.query;
            document.getElementById('destination-search').value = query;
            performSearch(query);
            hideSearchSuggestions();
        });
    });
}

// Hide search suggestions
function hideSearchSuggestions() {
    const dropdown = document.querySelector('.search-suggestions');
    if (dropdown) {
        dropdown.remove();
    }
}

// Get search suggestions (mock data)
function getSearchSuggestions(query) {
    const destinations = [
        'Paris, France',
        'Tokyo, Japan',
        'New York, USA',
        'London, UK',
        'Barcelona, Spain',
        'Rome, Italy',
        'Amsterdam, Netherlands',
        'Berlin, Germany',
        'Sydney, Australia',
        'Bangkok, Thailand',
        'Dubai, UAE',
        'Singapore',
        'Delhi, India',
        'Bali, Indonesia',
        'Istanbul, Turkey'
    ];
    
    return destinations.filter(dest => 
        dest.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
}

// Show search results
function showSearchResults(query) {
    // Create a modal or redirect to results page
    console.log('Showing results for:', query);
    
    // For now, just show an alert (replace with actual results display)
    alert(`Search results for "${query}" would be displayed here.`);
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize Animations
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.story-card, .destination-card').forEach(el => {
        observer.observe(el);
    });
    
    // Add animation classes
    const style = document.createElement('style');
    style.textContent = `
        .story-card, .destination-card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .story-card.animate-in, .destination-card.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

// Mobile Menu (if needed)
function initializeMobileMenu() {
    // This would be implemented if a mobile menu is added
    console.log('Mobile menu initialized');
}

// Utility Functions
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
    };
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // You could send this to an error tracking service
});

// Performance Monitoring
window.addEventListener('load', function() {
    // Log performance metrics
    if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
    }
});

// Authentication functions
function initializeAuth() {
    updateAuthUI();
    
    // Add event delegation for logout buttons
    document.addEventListener('click', function(e) {
        if (e.target.textContent === 'Logout' || e.target.closest('[data-logout]')) {
            e.preventDefault();
            logout();
        }
    });
}

function updateAuthUI() {
    const user = getCurrentUser();
    const token = getToken();
    
    if (user && token) {
        // User is logged in
        updateLoggedInUI(user);
    } else {
        // User is not logged in
        updateLoggedOutUI();
    }
}

function getCurrentUser() {
    try {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    } catch (e) {
        return null;
    }
}

function getToken() {
    return localStorage.getItem('token');
}

function updateLoggedInUI(user) {
    // Hide auth buttons and show profile section
    const authButtons = document.getElementById('auth-buttons');
    const profileSection = document.getElementById('profile-section');
    
    if (authButtons) authButtons.classList.add('hidden');
    if (profileSection) profileSection.classList.remove('hidden');
    
    // Update profile picture and initials
    updateProfilePicture(user);
    
    // Setup profile picture click handler
    const profilePicBtn = document.getElementById('profile-pic-btn');
    if (profilePicBtn) {
        profilePicBtn.onclick = () => {
            window.location.href = 'profile.html';
        };
        
        // Add tooltip on hover
        profilePicBtn.title = `View ${user.name}'s profile`;
    }
    
    // Setup logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.onclick = (e) => {
            e.preventDefault();
            logout();
        };
    }
}

function updateLoggedOutUI() {
    // Show auth buttons and hide profile section
    const authButtons = document.getElementById('auth-buttons');
    const profileSection = document.getElementById('profile-section');
    
    if (authButtons) authButtons.classList.remove('hidden');
    if (profileSection) profileSection.classList.add('hidden');
}

function updateProfilePicture(user) {
    const profilePicDisplay = document.getElementById('profile-pic-display');
    const profileInitials = document.getElementById('profile-initials');
    
    if (!profilePicDisplay || !profileInitials) return;
    
    // Generate initials from name
    const initials = user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : 'U';
    profileInitials.textContent = initials;
    
    // Set profile picture if available
    if (user.profilePic && user.profilePic.trim() !== '') {
        profilePicDisplay.style.backgroundImage = `url(${user.profilePic})`;
        profilePicDisplay.style.display = 'block';
        profileInitials.style.display = 'none';
    } else {
        profilePicDisplay.style.backgroundImage = '';
        profilePicDisplay.style.display = 'none';
        profileInitials.style.display = 'flex';
    }
}

function showUserMenu() {
    const user = getCurrentUser();
    if (!user) return;
    
    // Remove existing menu
    const existing = document.getElementById('user-menu');
    if (existing) existing.remove();
    
    // Create menu element
    const menuDiv = document.createElement('div');
    menuDiv.id = 'user-menu';
    menuDiv.style.cssText = 'position: fixed; top: 60px; right: 20px; background: white; border: 1px solid #ccc; border-radius: 8px; padding: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); z-index: 1000;';
    
    // Create menu content
    const nameP = document.createElement('p');
    nameP.textContent = user.name;
    nameP.style.cssText = 'margin: 0 0 8px 0; font-weight: bold;';
    
    const emailP = document.createElement('p');
    emailP.textContent = user.email;
    emailP.style.cssText = 'margin: 0 0 12px 0; color: #666; font-size: 14px;';
    
    const logoutBtn = document.createElement('button');
    logoutBtn.textContent = 'Logout';
    logoutBtn.setAttribute('data-logout', 'true');
    logoutBtn.style.cssText = 'background: #ef4444; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;';
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        logout();
    });
    
    // Append elements
    menuDiv.appendChild(nameP);
    menuDiv.appendChild(emailP);
    menuDiv.appendChild(logoutBtn);
    document.body.appendChild(menuDiv);
    
    // Close menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeMenu(e) {
            if (!menuDiv.contains(e.target)) {
                menuDiv.remove();
                document.removeEventListener('click', closeMenu);
            }
        });
    }, 100);
}

function logout() {
    console.log('Logout function called');
    
    // Clear authentication data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Remove user menu if open
    const menu = document.getElementById('user-menu');
    if (menu) {
        menu.remove();
        console.log('User menu removed');
    }
    
    // Update UI to logged out state
    updateAuthUI();
    console.log('Auth UI updated');
    
    // Redirect to home if on protected page
    if (window.location.pathname.includes('map.html') || window.location.pathname.includes('profile.html')) {
        console.log('Redirecting from protected page to home');
        window.location.href = 'index.html';
    }
    
    // Show logout confirmation
    console.log('User logged out successfully');
}

// Make logout function globally accessible
window.logout = logout;

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeApp,
        performSearch,
        debounce,
        throttle,
        getCurrentUser,
        logout
    };
}
