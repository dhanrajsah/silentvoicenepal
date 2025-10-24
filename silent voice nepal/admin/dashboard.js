// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference or respect OS preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }

    // Toggle theme and save preference
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
    
    // Logout functionality
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                alert('You have been logged out successfully.');
                window.location.href = 'login.html';
            }
        });
    }
    
    // Navigation between dashboard sections
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const sections = document.querySelectorAll('.dashboard-main > section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => section.classList.add('hidden'));
            
            // Show the selected section
            const sectionId = this.getAttribute('data-section') + '-section';
            document.getElementById(sectionId).classList.remove('hidden');
        });
    });
    
    // Manage Posts functionality
    const addPostBtn = document.getElementById('add-post-btn');
    const postFormContainer = document.getElementById('post-form-container');
    const cancelPostBtn = document.getElementById('cancel-post-btn');
    const postForm = document.getElementById('post-form');
    
    if (addPostBtn) {
        addPostBtn.addEventListener('click', function() {
            document.getElementById('form-title').textContent = 'Add New Post';
            postFormContainer.classList.remove('hidden');
        });
    }
    
    if (cancelPostBtn) {
        cancelPostBtn.addEventListener('click', function() {
            postFormContainer.classList.add('hidden');
            postForm.reset();
        });
    }
    
    if (postForm) {
        postForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Post saved successfully! In a real application, this would be saved to the database.');
            postFormContainer.classList.add('hidden');
            postForm.reset();
        });
    }
    
    // Manage Categories functionality
    const addCategoryBtn = document.getElementById('add-category-btn');
    const categoryFormContainer = document.getElementById('category-form-container');
    const cancelCategoryBtn = document.getElementById('cancel-category-btn');
    const categoryForm = document.getElementById('category-form');
    
    if (addCategoryBtn) {
        addCategoryBtn.addEventListener('click', function() {
            document.getElementById('category-form-title').textContent = 'Add New Category';
            categoryFormContainer.classList.remove('hidden');
        });
    }
    
    if (cancelCategoryBtn) {
        cancelCategoryBtn.addEventListener('click', function() {
            categoryFormContainer.classList.add('hidden');
            categoryForm.reset();
        });
    }
    
    if (categoryForm) {
        categoryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Category saved successfully! In a real application, this would be saved to the database.');
            categoryFormContainer.classList.add('hidden');
            categoryForm.reset();
        });
    }
    
    // Site Settings functionality
    const settingsForm = document.getElementById('settings-form');
    
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Settings saved successfully! In a real application, this would be saved to the database.');
        });
    }
});