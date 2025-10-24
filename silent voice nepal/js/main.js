// Theme Toggle Functionality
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

// Sample news data (in a real app, this would come from a database)
const newsData = [
    {
        id: 1,
        title: "Government Announces New Education Policy for 2025",
        excerpt: "The government has unveiled a comprehensive education policy aimed at improving literacy rates and technical skills among youth.",
        category: "Education",
        author: "Ram Thapa",
        date: "2025-10-20",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
        id: 2,
        title: "Nepal Wins International Cricket Tournament",
        excerpt: "In a historic victory, the Nepal national cricket team defeated India in the finals of the South Asian Cricket Championship.",
        category: "Sports",
        author: "Sita Rai",
        date: "2025-10-18",
        image: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
        id: 3,
        title: "Tech Startup Ecosystem Flourishes in Kathmandu",
        excerpt: "With government support and foreign investment, Kathmandu is emerging as a major tech hub in South Asia.",
        category: "Technology",
        author: "Krishna Gurung",
        date: "2025-10-15",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
        id: 4,
        title: "Traditional Music Festival Celebrates Cultural Heritage",
        excerpt: "Musicians from across Nepal gathered in Pokhara for the annual celebration of traditional Nepali music and dance.",
        category: "Entertainment",
        author: "Priya Shah",
        date: "2025-10-12",
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
        id: 5,
        title: "New Infrastructure Projects to Connect Remote Areas",
        excerpt: "The government has approved major infrastructure projects to improve connectivity in remote mountainous regions.",
        category: "National",
        author: "Bikash KC",
        date: "2025-10-10",
        image: "https://images.unsplash.com/photo-1589652717521-10c0d092dea9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
        id: 6,
        title: "Scholarship Program Launched for Underprivileged Students",
        excerpt: "A new scholarship initiative aims to provide quality education opportunities to students from economically disadvantaged backgrounds.",
        category: "Education",
        author: "Anjali Magar",
        date: "2025-10-05",
        image: "https://images.unsplash.com/photo-1560780552-ba54683cb263?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    },
    {
        id: 7,
        title: "Silent Voice Nepal Launches New Platform",
        excerpt: "A fresh digital platform dedicated to amplifying youth voices and sharing impactful stories from across Nepal.",
        category: "Technology",
        author: "Dhanraj Sah",
        date: "2025-10-24",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80"
    }
];

// Trending posts (based on likes/shares in a real app)
const trendingData = newsData.slice(0, 3);

// Function to render news cards
function renderNewsCards(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = data.map(news => `
        <article class="news-card">
            <img src="${news.image}" alt="${news.title}" class="news-image">
            <div class="news-content">
                <div class="news-meta">
                    <span>${news.category}</span>
                    <span>${news.date}</span>
                </div>
                <h3>${news.title}</h3>
                <p class="news-excerpt">${news.excerpt}</p>
                <a href="post.html?id=${news.id}" class="read-more">Read More</a>
            </div>
        </article>
    `).join('');
}

// Function to render trending cards
function renderTrendingCards(data, containerClass) {
    const containers = document.querySelectorAll(`.${containerClass}`);
    if (containers.length === 0) return;
    
    const html = data.map(news => `
        <div class="trending-card">
            <img src="${news.image}" alt="${news.title}">
            <div class="trending-content">
                <div class="trending-meta">
                    <span>${news.category}</span>
                    <span>${news.date}</span>
                </div>
                <h3>${news.title}</h3>
            </div>
        </div>
    `).join('');
    
    containers.forEach(container => {
        container.innerHTML = html;
    });
}

// Render news when page loads
document.addEventListener('DOMContentLoaded', () => {
    renderNewsCards(newsData, 'news-grid');
    renderTrendingCards(trendingData, 'trending-posts');
    
    // Handle newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email) {
                alert(`Thank you for subscribing with ${email}! You'll receive updates from Silent Voice Nepal.`);
                emailInput.value = '';
            }
        });
    }
});

// Category page functionality
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Filter news by category
function filterNewsByCategory(category) {
    if (!category) return newsData;
    return newsData.filter(news => news.category.toLowerCase() === category.toLowerCase());
}

// Render category page
function renderCategoryPage() {
    const category = getQueryParam('cat');
    if (!category) return;
    
    const filteredNews = filterNewsByCategory(category);
    document.querySelector('.section-title').textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} News`;
    renderNewsCards(filteredNews, 'news-grid');
}