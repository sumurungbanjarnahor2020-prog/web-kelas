// Dashboard JavaScript

console.log('Dashboard.js loaded');

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    try {
        // Initialize dashboard
        initDashboard();
        setupEventListeners();
        updateCurrentDate();
        console.log('Dashboard initialized successfully');
    } catch(error) {
        console.error('Error initializing dashboard:', error);
    }
});

// Initialize dashboard
function initDashboard() {
    try {
        // Get username from localStorage or session
        const userName = localStorage.getItem('userName') || 'John Doe';
        const userNameElement = document.getElementById('userName');
        
        if (userNameElement) {
            userNameElement.textContent = userName;
            console.log('Username set to:', userName);
        } else {
            console.warn('userName element not found');
        }

        // Set current date
        updateCurrentDate();
    } catch(error) {
        console.error('Error in initDashboard:', error);
    }
}

// Update current date
function updateCurrentDate() {
    try {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const today = new Date().toLocaleDateString('id-ID', options);
        const dateElement = document.getElementById('currentDate');
        
        if (dateElement) {
            dateElement.textContent = today;
        }
    } catch(error) {
        console.error('Error in updateCurrentDate:', error);
    }
}

// Setup event listeners
function setupEventListeners() {
    try {
        // Sidebar menu items
        const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            menuItems.forEach(m => m.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get page name
            const pageName = this.getAttribute('data-page');
            
            // Update page title
            const pageTitle = this.querySelector('span').textContent;
            document.getElementById('pageTitle').textContent = pageTitle;
            
            // Show corresponding page
            showPage(pageName);
        });
    });

    // Sidebar toggle for mobile
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            const sidebar = document.querySelector('.sidebar');
            sidebar.classList.toggle('active');
        });
    }

    // Close sidebar on menu item click (mobile)
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });

    // Logout buttons
    const logoutBtn = document.getElementById('logoutBtn');
    const logoutBtnTop = document.getElementById('logoutBtnTop');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    if (logoutBtnTop) {
        logoutBtnTop.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout();
        });
    }

    // Notification button
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            alert('Anda memiliki 5 notifikasi baru');
        });
    }

    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value;
                console.log('Searching for:', query);
                // Add search functionality here
            }
        });
    }

    // Task checkboxes
    const taskCheckboxes = document.querySelectorAll('.task-checkbox input');
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const taskItem = this.closest('.task-item');
            if (this.checked) {
                taskItem.style.opacity = '0.6';
                console.log('Task completed');
            } else {
                taskItem.style.opacity = '1';
            }
        });
    });

    // Class buttons
    const classButtons = document.querySelectorAll('.class-btn');
    classButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const className = this.closest('.class-item').querySelector('.class-info h3').textContent;
            console.log('Opening class:', className);
            alert('Membuka kelas: ' + className);
        });
    });
    } catch(error) {
        console.error('Error in setupEventListeners:', error);
    }
}

// Show page function
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page-section');
    pages.forEach(page => {
        page.style.display = 'none';
    });

    // Show selected page
    const selectedPage = document.getElementById(pageName + '-page');
    if (selectedPage) {
        selectedPage.style.display = 'block';
    } else {
        // If page doesn't exist, show dashboard
        document.getElementById('dashboard-page').style.display = 'block';
    }
}

// Logout function
function handleLogout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        try {
            // Clear localStorage
            localStorage.removeItem('userName');
            localStorage.removeItem('userToken');
            localStorage.removeItem('loginTime');
            
            console.log('User data cleared');
            
            // Redirect to login page
            window.location.replace('web%20kelas.html');
        } catch(error) {
            console.error('Error during logout:', error);
            alert('Terjadi error saat logout');
        }
    }
}

// Add animation to stat cards
function animateStats() {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.style.animation = `fadeIn 0.5s ease-out ${index * 0.1}s both`;
    });
}

// Add animation to class items
function animateClasses() {
    const classItems = document.querySelectorAll('.class-item');
    classItems.forEach((item, index) => {
        item.style.animation = `fadeIn 0.5s ease-out ${index * 0.1}s both`;
    });
}

// Call animation functions
animateStats();
animateClasses();

// Simulate real-time updates
setInterval(function() {
    // Update time every minute
    updateCurrentDate();
}, 60000);

// Handle window resize for responsive design
window.addEventListener('resize', function() {
    const sidebar = document.querySelector('.sidebar');
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
    }
});

// Add hover effect to profile dropdown
const userProfile = document.querySelector('.user-profile');
if (userProfile) {
    userProfile.addEventListener('click', function(e) {
        e.stopPropagation();
    });

    document.addEventListener('click', function() {
        const profileDropdown = document.querySelector('.profile-dropdown');
        if (profileDropdown) {
            profileDropdown.style.display = 'none';
        }
    });
}

// Navigation helper for future expansion
const navigationHelper = {
    goToClass: function(classId) {
        console.log('Navigate to class:', classId);
        // To be implemented
    },
    goToTask: function(taskId) {
        console.log('Navigate to task:', taskId);
        // To be implemented
    },
    goToGrades: function() {
        const gradesMenuItem = document.querySelector('[data-page="grades"]');
        if (gradesMenuItem) {
            gradesMenuItem.click();
        }
    },
    goToSchedule: function() {
        const scheduleMenuItem = document.querySelector('[data-page="schedule"]');
        if (scheduleMenuItem) {
            scheduleMenuItem.click();
        }
    }
};

// Export for external use
window.dashboardHelper = navigationHelper;

console.log('Dashboard initialized successfully');
