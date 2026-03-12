// PrimeRealty Website JavaScript

// Sample property data
const properties = [
    {
        id: 1,
        title: "Luxury Villa Downtown",
        price: "$1,250,000",
        location: "Downtown, NY",
        type: "house",
        bedrooms: 4,
        bathrooms: 3,
        sqft: 2500,
        image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600",
        featured: true,
        description: "Stunning luxury villa with modern amenities and breathtaking city views."
    },
    {
        id: 2,
        title: "Modern Apartment",
        price: "$750,000",
        location: "Midtown, NY",
        type: "apartment",
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1200,
        image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600",
        featured: true,
        description: "Contemporary apartment with premium finishes and city amenities."
    },
    {
        id: 3,
        title: "Family Townhouse",
        price: "$895,000",
        location: "Brooklyn, NY",
        type: "townhouse",
        bedrooms: 3,
        bathrooms: 2,
        sqft: 1800,
        image: "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=600",
        featured: true,
        description: "Spacious family home with private garden and modern updates."
    },
    {
        id: 4,
        title: "Urban Condo",
        price: "$525,000",
        location: "Queens, NY",
        type: "condo",
        bedrooms: 2,
        bathrooms: 1,
        sqft: 900,
        image: "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=600",
        featured: false,
        description: "Modern condo in prime location with excellent transportation links."
    },
    {
        id: 5,
        title: "Suburban House",
        price: "$620,000",
        location: "Staten Island, NY",
        type: "house",
        bedrooms: 4,
        bathrooms: 2,
        sqft: 2000,
        image: "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=600",
        featured: false,
        description: "Beautiful suburban home with large backyard and garage."
    },
    {
        id: 6,
        title: "Penthouse Suite",
        price: "$2,100,000",
        location: "Manhattan, NY",
        type: "apartment",
        bedrooms: 3,
        bathrooms: 3,
        sqft: 1800,
        image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600",
        featured: true,
        description: "Exclusive penthouse with panoramic city views and luxury amenities."
    },
    {
        id: 7,
        title: "Cozy Studio",
        price: "$385,000",
        location: "Brooklyn, NY",
        type: "apartment",
        bedrooms: 1,
        bathrooms: 1,
        sqft: 650,
        image: "https://images.pexels.com/photos/2343468/pexels-photo-2343468.jpeg?auto=compress&cs=tinysrgb&w=600",
        featured: false,
        description: "Charming studio apartment perfect for young professionals."
    },
    {
        id: 8,
        title: "Victorian Townhouse",
        price: "$1,450,000",
        location: "Park Slope, NY",
        type: "townhouse",
        bedrooms: 4,
        bathrooms: 3,
        sqft: 2800,
        image: "https://images.pexels.com/photos/1974596/pexels-photo-1974596.jpeg?auto=compress&cs=tinysrgb&w=600",
        featured: false,
        description: "Historic Victorian townhouse with original details and modern updates."
    }
];

// DOM Elements
const featuredPropertiesContainer = document.getElementById('featured-properties');
const propertiesGrid = document.getElementById('propertiesGrid');
const relatedPropertiesContainer = document.getElementById('related-properties');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    loadFeaturedProperties();
    loadPropertiesGrid();
    loadRelatedProperties();
    initializeForms();
    initializeRatingStars();
    addAnimations();
});

// Navigation functionality
function initializeNavigation() {
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // Mobile menu close on click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                new bootstrap.Collapse(navbarCollapse).hide();
            }
        });
    });
}

// Load featured properties on home page
function loadFeaturedProperties() {
    if (!featuredPropertiesContainer) return;
    
    const featuredProps = properties.filter(prop => prop.featured).slice(0, 3);
    
    featuredPropertiesContainer.innerHTML = featuredProps.map(property => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="property-card fade-in">
                <img src="${property.image}" class="property-image" alt="${property.title}">
                <div class="property-info">
                    <div class="property-price">${property.price}</div>
                    <h5 class="property-title">${property.title}</h5>
                    <p class="property-location">
                        <i class="fas fa-map-marker-alt me-1"></i> ${property.location}
                    </p>
                    <div class="property-features">
                        <span class="feature-item">
                            <i class="fas fa-bed"></i> ${property.bedrooms} Beds
                        </span>
                        <span class="feature-item">
                            <i class="fas fa-bath"></i> ${property.bathrooms} Baths
                        </span>
                        <span class="feature-item">
                            <i class="fas fa-ruler-combined"></i> ${property.sqft} sqft
                        </span>
                    </div>
                    <a href="property-detail.html?id=${property.id}" class="btn btn-outline-primary">View Details</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Load all properties for listings page
function loadPropertiesGrid() {
    if (!propertiesGrid) return;
    
    renderProperties(properties);
    updateResultsCount(properties.length);
}

// Render properties
function renderProperties(propertiesToRender) {
    if (!propertiesGrid) return;
    
    propertiesGrid.innerHTML = propertiesToRender.map(property => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="property-card fade-in">
                <img src="${property.image}" class="property-image" alt="${property.title}">
                <div class="property-info">
                    <div class="property-price">${property.price}</div>
                    <h5 class="property-title">${property.title}</h5>
                    <p class="property-location">
                        <i class="fas fa-map-marker-alt me-1"></i> ${property.location}
                    </p>
                    <div class="property-features">
                        <span class="feature-item">
                            <i class="fas fa-bed"></i> ${property.bedrooms} Beds
                        </span>
                        <span class="feature-item">
                            <i class="fas fa-bath"></i> ${property.bathrooms} Baths
                        </span>
                        <span class="feature-item">
                            <i class="fas fa-ruler-combined"></i> ${property.sqft} sqft
                        </span>
                    </div>
                    <p class="text-muted">${property.description}</p>
                    <a href="property-detail.html?id=${property.id}" class="btn btn-primary">View Property</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Load related properties
function loadRelatedProperties() {
    if (!relatedPropertiesContainer) return;
    
    const relatedProps = properties.slice(0, 3);
    
    relatedPropertiesContainer.innerHTML = relatedProps.map(property => `
        <div class="col-lg-4 mb-4">
            <div class="property-card">
                <img src="${property.image}" class="property-image" alt="${property.title}">
                <div class="property-info">
                    <div class="property-price">${property.price}</div>
                    <h6 class="property-title">${property.title}</h6>
                    <p class="property-location">
                        <i class="fas fa-map-marker-alt me-1"></i> ${property.location}
                    </p>
                    <div class="property-features">
                        <span class="feature-item">
                            <i class="fas fa-bed"></i> ${property.bedrooms}
                        </span>
                        <span class="feature-item">
                            <i class="fas fa-bath"></i> ${property.bathrooms}
                        </span>
                        <span class="feature-item">
                            <i class="fas fa-ruler-combined"></i> ${property.sqft} sqft
                        </span>
                    </div>
                    <a href="property-detail.html?id=${property.id}" class="btn btn-outline-primary btn-sm">View Details</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter properties functionality
function filterProperties() {
    const propertyType = document.getElementById('propertyType')?.value || '';
    const priceRange = document.getElementById('priceRange')?.value || '';
    const bedrooms = document.getElementById('bedrooms')?.value || '';
    const bathrooms = document.getElementById('bathrooms')?.value || '';
    
    let filteredProperties = properties.filter(property => {
        let matches = true;
        
        if (propertyType && property.type !== propertyType) {
            matches = false;
        }
        
        if (priceRange) {
            const price = parseInt(property.price.replace(/[$,]/g, ''));
            const [min, max] = priceRange.split('-').map(p => parseInt(p) || Infinity);
            if (price < min || (max !== Infinity && price > max)) {
                matches = false;
            }
        }
        
        if (bedrooms && property.bedrooms < parseInt(bedrooms)) {
            matches = false;
        }
        
        if (bathrooms && property.bathrooms < parseInt(bathrooms)) {
            matches = false;
        }
        
        return matches;
    });
    
    renderProperties(filteredProperties);
    updateResultsCount(filteredProperties.length);
}

// Clear all filters
function clearFilters() {
    document.getElementById('propertyType').value = '';
    document.getElementById('priceRange').value = '';
    document.getElementById('bedrooms').value = '';
    document.getElementById('bathrooms').value = '';
    
    renderProperties(properties);
    updateResultsCount(properties.length);
}

// Update results count
function updateResultsCount(count) {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = `Showing ${count} properties`;
    }
}

// Initialize forms
function initializeForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showSuccessMessage('Thank you for your message! We will get back to you soon.');
        });
    }
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showSuccessMessage('Login successful! Redirecting...');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        });
    }
    
    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                showErrorMessage('Passwords do not match!');
                return;
            }
            
            if (password.length < 8) {
                showErrorMessage('Password must be at least 8 characters long!');
                return;
            }
            
            showSuccessMessage('Account created successfully! Please check your email for verification.');
        });
    }
    
    // Feedback form
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showSuccessMessage('Thank you for your feedback! We appreciate your input.');
        });
    }
    
    // Newsletter subscription
    const newsletterForms = document.querySelectorAll('.newsletter-form form, .newsletter-form .input-group');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
             const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput.value.trim();

        if (email === '') {
            alert('Please enter your email address.');
            emailInput.focus();
            return;
        }
            showSuccessMessage('Successfully subscribed to our newsletter!');
        });
    });
}

// Initialize rating stars
function initializeRatingStars() {
    const ratingContainers = document.querySelectorAll('.rating-stars');
    
    ratingContainers.forEach(container => {
        const stars = container.querySelectorAll('i');
        
        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                setRating(container, index + 1);
            });
            
            star.addEventListener('mouseenter', () => {
                highlightStars(container, index + 1);
            });
        });
        
        container.addEventListener('mouseleave', () => {
            const currentRating = container.dataset.rating || 0;
            highlightStars(container, currentRating);
        });
    });
}

// Set rating
function setRating(container, rating) {
    container.dataset.rating = rating;
    highlightStars(container, rating);
}

// Highlight stars
function highlightStars(container, rating) {
    const stars = container.querySelectorAll('i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Password toggle functionality
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggle = input.nextElementSibling.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        toggle.classList.remove('fa-eye');
        toggle.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        toggle.classList.remove('fa-eye-slash');
        toggle.classList.add('fa-eye');
    }
}

// Success message
function showSuccessMessage(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success alert-dismissible fade show position-fixed';
    alert.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        if (alert.parentNode) {
            alert.parentNode.removeChild(alert);
        }
    }, 5000);
}

// Error message
function showErrorMessage(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger alert-dismissible fade show position-fixed';
    alert.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        if (alert.parentNode) {
            alert.parentNode.removeChild(alert);
        }
    }, 5000);
}

// Add animations to elements as they come into view
function addAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.property-card, .feature-icon, .testimonial-card, .team-card, .value-card, .process-step'
    );
    
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Search functionality
function performSearch() {
    const searchInputs = document.querySelectorAll('.hero .search-container input, .hero .search-container select');
    const searchParams = {};
    
    searchInputs.forEach(input => {
        if (input.value) {
            searchParams[input.name || input.className] = input.value;
        }
    });
    
    // Redirect to listings page with search parameters
    const params = new URLSearchParams(searchParams);
    window.location.href = `listings.html?${params.toString()}`;
}

// Handle search button clicks
document.addEventListener('click', function(e) {
    if (e.target.closest('.search-container .btn')) {
        e.preventDefault();
        performSearch();
    }
});

// Property sorting
document.getElementById('sortBy')?.addEventListener('change', function() {
    const sortValue = this.value;
    let sortedProperties = [...properties];
    
    switch (sortValue) {
        case 'price-low':
            sortedProperties.sort((a, b) => {
                const priceA = parseInt(a.price.replace(/[$,]/g, ''));
                const priceB = parseInt(b.price.replace(/[$,]/g, ''));
                return priceA - priceB;
            });
            break;
        case 'price-high':
            sortedProperties.sort((a, b) => {
                const priceA = parseInt(a.price.replace(/[$,]/g, ''));
                const priceB = parseInt(b.price.replace(/[$,]/g, ''));
                return priceB - priceA;
            });
            break;
        case 'popular':
            sortedProperties.sort((a, b) => b.featured - a.featured);
            break;
        default:
            // Latest - keep original order
            break;
    }
    
    renderProperties(sortedProperties);
});

// Load property details based on URL parameter
function loadPropertyDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = urlParams.get('id');
    
    if (propertyId && window.location.pathname.includes('property-detail.html')) {
        const property = properties.find(p => p.id == propertyId);
        if (property) {
            // Update page title
            document.title = `${property.title} - PrimeRealty`;
            
            // Update breadcrumb
            const breadcrumbActive = document.querySelector('.breadcrumb-item.active');
            if (breadcrumbActive) {
                breadcrumbActive.textContent = property.title;
            }
        }
    }
}

// Initialize property details if on property detail page
if (window.location.pathname.includes('property-detail.html')) {
    loadPropertyDetails();
}

// Form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Enhanced form submission with validation
document.addEventListener('submit', function(e) {
    const form = e.target;
    const emailInputs = form.querySelectorAll('input[type="email"]');
    const phoneInputs = form.querySelectorAll('input[type="tel"]');
    
    let isValid = true;
    
    // Validate email fields
    emailInputs.forEach(input => {
        if (input.value && !validateEmail(input.value)) {
            isValid = false;
            input.classList.add('is-invalid');
            showErrorMessage('Please enter a valid email address.');
        } else {
            input.classList.remove('is-invalid');
        }
    });
    
    // Validate phone fields
    phoneInputs.forEach(input => {
        if (input.value && !validatePhone(input.value)) {
            isValid = false;
            input.classList.add('is-invalid');
            showErrorMessage('Please enter a valid phone number.');
        } else {
            input.classList.remove('is-invalid');
        }
    });
    
    if (!isValid) {
        e.preventDefault();
    }
});

// Cookie consent (optional)
function showCookieConsent() {
    if (!localStorage.getItem('cookieConsent')) {
        const consent = document.createElement('div');
        consent.className = 'position-fixed bottom-0 start-0 end-0 bg-dark text-white p-3 d-flex justify-content-between align-items-center';
        consent.style.zIndex = '9999';
        consent.innerHTML = `
            <span>We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.</span>
            <button class="btn btn-outline-light btn-sm ms-3" onclick="acceptCookies()">Accept</button>
        `;
        document.body.appendChild(consent);
    }
}

function acceptCookies() {
    localStorage.setItem('cookieConsent', 'true');
    const consent = document.querySelector('.position-fixed.bottom-0');
    if (consent) {
        consent.remove();
    }
}

// Show cookie consent after page load
setTimeout(showCookieConsent, 2000);

// Property card interactions
document.addEventListener('click', function(e) {
    if (e.target.closest('.property-card img')) {
        const card = e.target.closest('.property-card');
        const link = card.querySelector('a[href*="property-detail"]');
        if (link) {
            window.location.href = link.href;
        }
    }
});

// Lazy loading for images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoadImages();

// Back to top button
function addBackToTopButton() {
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.className = 'btn btn-primary position-fixed bottom-0 end-0 m-4 rounded-circle';
    backToTop.style.cssText = 'width: 50px; height: 50px; z-index: 999; display: none;';
    backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });
}

// Add back to top button
addBackToTopButton();

// Performance optimization: Debounce scroll events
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

// Debounced scroll handler
const handleScroll = debounce(() => {
    // Add any scroll-based functionality here
}, 100);

window.addEventListener('scroll', handleScroll);

// Initialize tooltips and popovers if Bootstrap is available
if (typeof bootstrap !== 'undefined') {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
    
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));
}

console.log('PrimeRealty website initialized successfully!');