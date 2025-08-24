// Global variables
let currentCourses = [];
let filteredCourses = [];
let currentPage = 1;
const coursesPerPage = 12;

// Course data with enhanced information
const courses = [
    {
        id: 1,
        title: "Complete Web Development Bootcamp",
        instructor: "Angela Yu",
        platform: "Udemy",
        rating: 4.8,
        students: 125000,
        currentPrice: 89.99,
        originalPrice: 199.99,
        category: "technology",
        duration: "44 hours",
        level: "Beginner",
        icon: "💻",
        badge: "Bestseller",
        description: "Learn web development from scratch with this comprehensive bootcamp covering HTML, CSS, JavaScript, and more."
    },
    {
        id: 2,
        title: "Machine Learning A-Z",
        instructor: "Kirill Eremenko",
        platform: "Coursera",
        rating: 4.7,
        students: 89000,
        currentPrice: 79.99,
        originalPrice: 149.99,
        category: "science",
        duration: "52 hours",
        level: "Intermediate",
        icon: "🤖",
        badge: "Trending",
        description: "Master machine learning algorithms and techniques with hands-on projects and real-world applications."
    },
    {
        id: 3,
        title: "Google Cloud Professional",
        instructor: "Google Cloud",
        platform: "Google",
        rating: 4.9,
        students: 67000,
        currentPrice: 199.99,
        originalPrice: 299.99,
        category: "technology",
        duration: "38 hours",
        level: "Advanced",
        icon: "☁️",
        badge: "Premium",
        description: "Become a Google Cloud Professional with comprehensive training on cloud infrastructure and services."
    },
    {
        id: 4,
        title: "Microsoft Azure Fundamentals",
        instructor: "Microsoft Learn",
        platform: "Microsoft",
        rating: 4.6,
        students: 78000,
        currentPrice: 99.99,
        originalPrice: 179.99,
        category: "technology",
        duration: "42 hours",
        level: "Beginner",
        icon: "🔷",
        badge: "New",
        description: "Learn the fundamentals of Microsoft Azure cloud platform and services."
    },
    {
        id: 5,
        title: "Python for Data Science",
        instructor: "Jose Portilla",
        platform: "LinkedIn",
        rating: 4.5,
        students: 95000,
        currentPrice: 69.99,
        originalPrice: 129.99,
        category: "science",
        duration: "35 hours",
        level: "Intermediate",
        icon: "🐍",
        badge: null,
        description: "Master Python programming for data science and analytics applications."
    },
    {
        id: 6,
        title: "Digital Marketing Masterclass",
        instructor: "Phil Ebiner",
        platform: "Udemy",
        rating: 4.4,
        students: 110000,
        currentPrice: 74.99,
        originalPrice: 149.99,
        category: "business",
        duration: "28 hours",
        level: "Beginner",
        icon: "📱",
        badge: null,
        description: "Learn digital marketing strategies to grow your business and reach more customers."
    },
    {
        id: 7,
        title: "UI/UX Design Principles",
        instructor: "CalArts",
        platform: "Coursera",
        rating: 4.7,
        students: 82000,
        currentPrice: 84.99,
        originalPrice: 159.99,
        category: "design",
        duration: "31 hours",
        level: "Intermediate",
        icon: "🎨",
        badge: "Popular",
        description: "Master the principles of user interface and user experience design."
    },
    {
        id: 8,
        title: "Project Management Professional",
        instructor: "PMI Institute",
        platform: "Microsoft",
        rating: 4.8,
        students: 73000,
        currentPrice: 149.99,
        originalPrice: 299.99,
        category: "business",
        duration: "48 hours",
        level: "Advanced",
        icon: "📊",
        badge: "Certified",
        description: "Prepare for PMP certification with comprehensive project management training."
    },
    {
        id: 9,
        title: "React.js Complete Guide",
        instructor: "Maximilian Schwarzmüller",
        platform: "Udemy",
        rating: 4.9,
        students: 156000,
        currentPrice: 94.99,
        originalPrice: 189.99,
        category: "technology",
        duration: "47 hours",
        level: "Intermediate",
        icon: "🚀",
        badge: "Hot",
        description: "Learn React.js from basics to advanced concepts with real-world projects."
    },
    {
        id: 10,
        title: "Cybersecurity Fundamentals",
        instructor: "Google Security",
        platform: "Google",
        rating: 4.7,
        students: 92000,
        currentPrice: 129.99,
        originalPrice: 249.99,
        category: "technology",
        duration: "36 hours",
        level: "Intermediate",
        icon: "🔐",
        badge: null,
        description: "Learn the fundamentals of cybersecurity and protect against digital threats."
    },
    {
        id: 11,
        title: "Data Analytics Bootcamp",
        instructor: "Johns Hopkins",
        platform: "Coursera",
        rating: 4.6,
        students: 68000,
        currentPrice: 79.99,
        originalPrice: 149.99,
        category: "science",
        duration: "39 hours",
        level: "Beginner",
        icon: "📈",
        badge: null,
        description: "Master data analytics techniques and tools for business intelligence."
    },
    {
        id: 12,
        title: "Business Strategy & Leadership",
        instructor: "Harvard Business",
        platform: "LinkedIn",
        rating: 4.8,
        students: 45000,
        currentPrice: 179.99,
        originalPrice: 349.99,
        category: "business",
        duration: "41 hours",
        level: "Advanced",
        icon: "🎯",
        badge: "Featured",
        description: "Develop strategic thinking and leadership skills for business success."
    }
];

// DOM elements
const loadingScreen = document.getElementById('loading-screen');
const header = document.getElementById('header');
const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const closeSearch = document.getElementById('close-search');
const searchInput = document.getElementById('search-input');
const searchSubmit = document.getElementById('search-submit');
const courseGrid = document.getElementById('course-grid');
const platformFilter = document.getElementById('platform-filter');
const categoryFilter = document.getElementById('category-filter');
const ratingFilter = document.getElementById('rating-filter');
const sortFilter = document.getElementById('sort-filter');
const loadMoreBtn = document.getElementById('load-more-btn');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.getElementById('back-to-top');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    // Show loading screen
    showLoadingScreen();
    
    // Initialize after a short delay to show loading animation
    setTimeout(() => {
        hideLoadingScreen();
        setupEventListeners();
        initializeCourses();
        animateLeaderboard();
        setupScrollEffects();
        setupIntersectionObserver();
    }, 2000);
}

// Loading screen functions
function showLoadingScreen() {
    loadingScreen.classList.remove('hidden');
}

function hideLoadingScreen() {
    loadingScreen.classList.add('hidden');
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 500);
}

// Setup all event listeners
function setupEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', openSearchModal);
    closeSearch.addEventListener('click', closeSearchModal);
    searchSubmit.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    
    // Filter functionality
    platformFilter.addEventListener('change', filterCourses);
    categoryFilter.addEventListener('change', filterCourses);
    ratingFilter.addEventListener('change', filterCourses);
    sortFilter.addEventListener('change', filterCourses);
    
    // Load more functionality
    loadMoreBtn.addEventListener('click', loadMoreCourses);
    
    // Mobile navigation
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Back to top functionality
    backToTop.addEventListener('click', scrollToTop);
    
    // Close search modal when clicking outside
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            closeSearchModal();
        }
    });
    
    // Search suggestion tags
    document.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('click', () => {
            searchInput.value = tag.textContent;
            performSearch();
        });
    });
}

// Initialize courses
function initializeCourses() {
    currentCourses = [...courses];
    filteredCourses = [...courses];
    displayCourses(filteredCourses.slice(0, coursesPerPage));
    updateLoadMoreButton();
}

// Display courses in the grid
function displayCourses(coursesToShow) {
    courseGrid.innerHTML = '';
    
    coursesToShow.forEach(course => {
        const courseCard = createCourseCard(course);
        courseGrid.appendChild(courseCard);
    });
    
    // Add animation to new cards
    animateCourseCards();
}

// Create individual course card
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.setAttribute('data-category', course.category);
    card.setAttribute('data-platform', course.platform.toLowerCase());
    card.setAttribute('data-rating', course.rating);
    
    const stars = '★'.repeat(Math.floor(course.rating)) + '☆'.repeat(5 - Math.floor(course.rating));
    const discount = Math.round(((course.originalPrice - course.currentPrice) / course.originalPrice) * 100);
    
    card.innerHTML = `
        ${course.badge ? `<div class="course-badge">${course.badge}</div>` : ''}
        <div class="course-image">${course.icon}</div>
        <div class="course-content">
            <h3 class="course-title">${course.title}</h3>
            <p class="course-instructor">by ${course.instructor}</p>
            <p class="course-platform">${course.platform}</p>
            <div class="course-rating">
                <span class="stars">${stars}</span>
                <span class="rating-text">${course.rating} (${course.students.toLocaleString()} students)</span>
            </div>
            <div class="course-meta">
                <span class="duration"><i class="fas fa-clock"></i> ${course.duration}</span>
                <span class="level"><i class="fas fa-signal"></i> ${course.level}</span>
            </div>
            <div class="course-price">
                <span class="current-price">$${course.currentPrice}</span>
                <span class="original-price">$${course.originalPrice}</span>
                ${discount > 0 ? `<span class="discount">${discount}% OFF</span>` : ''}
            </div>
            <button class="view-course-btn">View Course</button>
        </div>
    `;
    
    // Add click event to view course button
    const viewBtn = card.querySelector('.view-course-btn');
    viewBtn.addEventListener('click', () => {
        showCourseDetails(course);
    });
    
    return card;
}

// Show course details modal
function showCourseDetails(course) {
    const modal = document.createElement('div');
    modal.className = 'course-modal';
    modal.innerHTML = `
        <div class="course-modal-content">
            <div class="course-modal-header">
                <h2>${course.title}</h2>
                <button class="close-modal">&times;</button>
            </div>
            <div class="course-modal-body">
                <div class="course-modal-image">${course.icon}</div>
                <div class="course-modal-info">
                    <p><strong>Instructor:</strong> ${course.instructor}</p>
                    <p><strong>Platform:</strong> ${course.platform}</p>
                    <p><strong>Rating:</strong> ${course.rating}/5 (${course.students.toLocaleString()} students)</p>
                    <p><strong>Duration:</strong> ${course.duration}</p>
                    <p><strong>Level:</strong> ${course.level}</p>
                    <p><strong>Category:</strong> ${course.category}</p>
                    <p class="course-description">${course.description}</p>
                </div>
                <div class="course-modal-price">
                    <span class="current-price">$${course.currentPrice}</span>
                    <span class="original-price">$${course.originalPrice}</span>
                </div>
                <button class="enroll-btn">Enroll Now</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add close functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Enroll button functionality
    const enrollBtn = modal.querySelector('.enroll-btn');
    enrollBtn.addEventListener('click', () => {
        alert(`Redirecting to ${course.title} on ${course.platform}`);
        modal.remove();
    });
}

// Filter and sort courses
function filterCourses() {
    const selectedPlatform = platformFilter.value;
    const selectedCategory = categoryFilter.value;
    const selectedRating = ratingFilter.value;
    const sortBy = sortFilter.value;
    
    // Apply filters
    filteredCourses = courses.filter(course => {
        const platformMatch = selectedPlatform === 'all' || course.platform.toLowerCase() === selectedPlatform.toLowerCase();
        const categoryMatch = selectedCategory === 'all' || course.category === selectedCategory;
        const ratingMatch = selectedRating === 'all' || course.rating >= parseFloat(selectedRating);
        
        return platformMatch && categoryMatch && ratingMatch;
    });
    
    // Apply sorting
    switch (sortBy) {
        case 'rating':
            filteredCourses.sort((a, b) => b.rating - a.rating);
            break;
        case 'popularity':
            filteredCourses.sort((a, b) => b.students - a.students);
            break;
        case 'newest':
            filteredCourses.sort((a, b) => b.id - a.id);
            break;
        case 'price-low':
            filteredCourses.sort((a, b) => a.currentPrice - b.currentPrice);
            break;
        case 'price-high':
            filteredCourses.sort((a, b) => b.currentPrice - a.currentPrice);
            break;
    }
    
    // Reset pagination
    currentPage = 1;
    
    // Display filtered results
    displayCourses(filteredCourses.slice(0, coursesPerPage));
    updateLoadMoreButton();
}

// Load more courses
function loadMoreCourses() {
    currentPage++;
    const startIndex = (currentPage - 1) * coursesPerPage;
    const endIndex = startIndex + coursesPerPage;
    const newCourses = filteredCourses.slice(startIndex, endIndex);
    
    newCourses.forEach(course => {
        const courseCard = createCourseCard(course);
        courseGrid.appendChild(courseCard);
    });
    
    updateLoadMoreButton();
    animateCourseCards();
}

// Update load more button
function updateLoadMoreButton() {
    const hasMoreCourses = filteredCourses.length > currentPage * coursesPerPage;
    loadMoreBtn.style.display = hasMoreCourses ? 'inline-flex' : 'none';
}

// Search functionality
function openSearchModal() {
    searchModal.classList.add('active');
    searchInput.focus();
    document.body.style.overflow = 'hidden';
}

function closeSearchModal() {
    searchModal.classList.remove('active');
    searchInput.value = '';
    document.body.style.overflow = 'auto';
}

function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredCourses = [...courses];
    } else {
        filteredCourses = courses.filter(course => 
            course.title.toLowerCase().includes(searchTerm) ||
            course.instructor.toLowerCase().includes(searchTerm) ||
            course.category.toLowerCase().includes(searchTerm) ||
            course.description.toLowerCase().includes(searchTerm)
        );
    }
    
    currentPage = 1;
    displayCourses(filteredCourses.slice(0, coursesPerPage));
    updateLoadMoreButton();
    closeSearchModal();
}

// Mobile navigation
function toggleMobileMenu() {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Animate leaderboard items
function animateLeaderboard() {
    const leaderboardItems = document.querySelectorAll('.leaderboard-item');
    
    leaderboardItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            item.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, 100);
        }, index * 200);
    });
}

// Animate course cards
function animateCourseCards() {
    const cards = document.querySelectorAll('.course-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.8s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }, index * 100);
    });
}

// Scroll effects
function setupScrollEffects() {
    window.addEventListener('scroll', function() {
        // Header transparency
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Back to top button
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Intersection Observer for animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.category-card, .testimonial-card, .course-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });
}

// Add hover effects to platform logos
document.addEventListener('DOMContentLoaded', function() {
    const platformLogos = document.querySelectorAll('.platform-logo');
    
    platformLogos.forEach(logo => {
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.1)';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add loading animation for course cards
function addLoadingAnimation() {
    const cards = document.querySelectorAll('.course-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.6s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        }, index * 100);
    });
}

// Enhanced course filtering with real-time search
function setupAdvancedFiltering() {
    // Debounced search function
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = e.target.value.toLowerCase().trim();
            if (searchTerm.length >= 2) {
                performSearch();
            } else if (searchTerm.length === 0) {
                filteredCourses = [...courses];
                currentPage = 1;
                displayCourses(filteredCourses.slice(0, coursesPerPage));
                updateLoadMoreButton();
            }
        }, 300);
    });
}

// Initialize advanced filtering
document.addEventListener('DOMContentLoaded', function() {
    setupAdvancedFiltering();
});

// Add smooth scrolling for all internal links
document.addEventListener('DOMContentLoaded', function() {
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key to close modals
    if (e.key === 'Escape') {
        if (searchModal.classList.contains('active')) {
            closeSearchModal();
        }
        
        const courseModal = document.querySelector('.course-modal');
        if (courseModal) {
            courseModal.remove();
        }
    }
    
    // Ctrl/Cmd + K to open search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openSearchModal();
    }
});

// Performance optimization: Lazy loading for images
function setupLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', function() {
    setupLazyLoading();
});

// Add smooth reveal animations for sections
function setupSectionAnimations() {
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Initialize section animations
document.addEventListener('DOMContentLoaded', function() {
    setupSectionAnimations();
});

// Add course card hover effects
function setupCourseCardHoverEffects() {
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.course-card')) {
            const card = e.target.closest('.course-card');
            const image = card.querySelector('.course-image');
            const button = card.querySelector('.view-course-btn');
            
            if (image) {
                image.style.transform = 'scale(1.05)';
            }
            
            if (button) {
                button.style.transform = 'translateY(-2px)';
            }
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.closest('.course-card')) {
            const card = e.target.closest('.course-card');
            const image = card.querySelector('.course-image');
            const button = card.querySelector('.view-course-btn');
            
            if (image) {
                image.style.transform = 'scale(1)';
            }
            
            if (button) {
                button.style.transform = 'translateY(0)';
            }
        }
    });
}

// Initialize hover effects
document.addEventListener('DOMContentLoaded', function() {
    setupCourseCardHoverEffects();
});

// Add smooth transitions for all interactive elements
function setupSmoothTransitions() {
    const interactiveElements = document.querySelectorAll('button, a, .course-card, .category-card, .testimonial-card');
    
    interactiveElements.forEach(element => {
        element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
}

// Initialize smooth transitions
document.addEventListener('DOMContentLoaded', function() {
    setupSmoothTransitions();
}); 