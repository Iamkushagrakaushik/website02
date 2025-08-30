// Carousel data from provided application data
const carouselItems = [
    {
        name: "Gallery Piece 1",
        description: "Contemporary art installation featuring modern sculptural elements and interactive digital components.",
        color: "#1FB8CD"
    },
    {
        name: "Gallery Piece 2", 
        description: "Mixed media artwork combining traditional painting techniques with contemporary digital art elements.",
        color: "#FFC185"
    },
    {
        name: "Gallery Piece 3",
        description: "Digital art composition exploring themes of technology and human connection in the modern age.", 
        color: "#B4413C"
    },
    {
        name: "Gallery Piece 4",
        description: "Sculptural installation that plays with light, shadow, and space to create immersive experiences.",
        color: "#5D878F"
    }
];

let currentCarouselIndex = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Application initializing...');
    initializeClickableAreas();
    initializeCarousel();
    setupPopupCloseHandlers();
    setupKeyboardNavigation();
    console.log('Application initialized successfully');
});

// Initialize all clickable areas
function initializeClickableAreas() {
    const clickableAreas = document.querySelectorAll('.clickable-area');
    console.log(`Found ${clickableAreas.length} clickable areas`);
    
    clickableAreas.forEach((area, index) => {
        area.addEventListener('click', function(e) {
            e.stopPropagation();
            const name = this.getAttribute('data-name');
            const description = this.getAttribute('data-description');
            console.log(`Clicked area ${index}: ${name}`);
            showPopup(name, description);
        });
        
        // Add keyboard accessibility
        area.setAttribute('tabindex', '0');
        area.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Initialize projector highlight
    const projector = document.querySelector('.projector-highlight');
    if (projector) {
        console.log('Projector element found');
        projector.addEventListener('click', function(e) {
            e.stopPropagation();
            const name = this.getAttribute('data-name');
            const description = this.getAttribute('data-description');
            console.log(`Clicked projector: ${name}`);
            showPopup(name, description);
        });
        
        projector.setAttribute('tabindex', '0');
        projector.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    } else {
        console.log('Projector element not found');
    }
}

// Initialize carousel functionality
function initializeCarousel() {
    console.log('Initializing carousel...');
    updateCarouselDisplay();
    
    // Add keyboard navigation to carousel buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn && nextBtn) {
        console.log('Carousel buttons found');
        prevBtn.setAttribute('tabindex', '0');
        nextBtn.setAttribute('tabindex', '0');
        
        // Add click handlers to the carousel image itself
        const carouselImage = document.getElementById('carousel-image');
        if (carouselImage) {
            carouselImage.addEventListener('click', function(e) {
                e.stopPropagation();
                const currentItem = carouselItems[currentCarouselIndex];
                if (currentItem) {
                    console.log(`Clicked carousel item: ${currentItem.name}`);
                    showPopup(currentItem.name, currentItem.description);
                }
            });
            
            carouselImage.style.cursor = 'pointer';
            carouselImage.setAttribute('tabindex', '0');
            carouselImage.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        }
    } else {
        console.log('Carousel buttons not found');
    }
}

// Update carousel display
function updateCarouselDisplay() {
    const carouselImage = document.getElementById('carousel-image');
    const currentItem = carouselItems[currentCarouselIndex];
    
    if (carouselImage && currentItem) {
        carouselImage.textContent = currentItem.name;
        carouselImage.style.background = currentItem.color;
        carouselImage.style.color = getContrastColor(currentItem.color);
        
        // Add a subtle animation
        carouselImage.style.transform = 'scale(0.95)';
        setTimeout(() => {
            carouselImage.style.transform = 'scale(1)';
        }, 100);
        
        console.log(`Updated carousel to show: ${currentItem.name}`);
    }
}

// Get contrasting text color for background
function getContrastColor(hexColor) {
    // Convert hex to RGB
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);
    
    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    return luminance > 0.5 ? '#000000' : '#ffffff';
}

// Previous image function
function previousImage() {
    currentCarouselIndex = (currentCarouselIndex - 1 + carouselItems.length) % carouselItems.length;
    updateCarouselDisplay();
    
    // Add click feedback
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        prevBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            prevBtn.style.transform = '';
        }, 150);
    }
    
    console.log(`Navigated to previous image: ${currentCarouselIndex}`);
}

// Next image function
function nextImage() {
    currentCarouselIndex = (currentCarouselIndex + 1) % carouselItems.length;
    updateCarouselDisplay();
    
    // Add click feedback
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            nextBtn.style.transform = '';
        }, 150);
    }
    
    console.log(`Navigated to next image: ${currentCarouselIndex}`);
}

// Show popup
function showPopup(title, description) {
    const popup = document.getElementById('popup');
    const popupTitle = document.getElementById('popup-title');
    const popupDescription = document.getElementById('popup-description');
    
    console.log(`Showing popup: ${title}`);
    
    if (popup && popupTitle && popupDescription) {
        popupTitle.textContent = title;
        popupDescription.textContent = description;
        
        // Remove hidden class and add show class
        popup.classList.remove('hidden');
        
        // Small delay to ensure the element is rendered before animation
        setTimeout(() => {
            popup.classList.add('show');
        }, 10);
        
        // Focus on the close button for accessibility
        const closeButton = popup.querySelector('.popup-close');
        if (closeButton) {
            setTimeout(() => {
                closeButton.focus();
            }, 300);
        }
        
        console.log('Popup displayed successfully');
    } else {
        console.error('Popup elements not found:', {
            popup: !!popup,
            popupTitle: !!popupTitle,
            popupDescription: !!popupDescription
        });
    }
}

// Close popup
function closePopup() {
    const popup = document.getElementById('popup');
    
    if (popup) {
        console.log('Closing popup...');
        popup.classList.remove('show');
        
        // Wait for animation to complete before hiding
        setTimeout(() => {
            popup.classList.add('hidden');
        }, 250);
        
        console.log('Popup closed');
    }
}

// Setup popup close handlers
function setupPopupCloseHandlers() {
    const popup = document.getElementById('popup');
    const closeButton = document.querySelector('.popup-close');
    
    // Close button click handler
    if (closeButton) {
        closeButton.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Close button clicked');
            closePopup();
        });
    }
    
    // Close on outside click
    document.addEventListener('click', function(e) {
        const popup = document.getElementById('popup');
        if (popup && popup.classList.contains('show')) {
            // Check if click is outside popup
            const popupRect = popup.getBoundingClientRect();
            const clickX = e.clientX;
            const clickY = e.clientY;
            
            if (clickX < popupRect.left || 
                clickX > popupRect.right || 
                clickY < popupRect.top || 
                clickY > popupRect.bottom) {
                console.log('Clicked outside popup, closing...');
                closePopup();
            }
        }
    });
    
    // Prevent popup content clicks from closing popup
    const popupContent = document.querySelector('.popup-content');
    if (popupContent) {
        popupContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        const popup = document.getElementById('popup');
        if (e.key === 'Escape' && popup && popup.classList.contains('show')) {
            console.log('Escape key pressed, closing popup...');
            closePopup();
        }
    });
    
    console.log('Popup close handlers set up');
}

// Setup keyboard navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        const popup = document.getElementById('popup');
        
        // Don't handle navigation if popup is open
        if (popup && popup.classList.contains('show')) {
            return;
        }
        
        // Arrow key navigation for carousel (when in image 2 area)
        const galleryContainer = document.querySelector('.gallery-container');
        const scrollLeft = galleryContainer.scrollLeft;
        const viewportWidth = window.innerWidth;
        
        // Check if we're in the middle section (image 2)
        if (scrollLeft >= viewportWidth * 0.5 && scrollLeft <= viewportWidth * 1.5) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                previousImage();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                nextImage();
            }
        }
        
        // Horizontal scrolling with arrow keys (when not in carousel area)
        if (e.key === 'ArrowLeft' && !e.ctrlKey && !(scrollLeft >= viewportWidth * 0.5 && scrollLeft <= viewportWidth * 1.5)) {
            galleryContainer.scrollBy({
                left: -100,
                behavior: 'smooth'
            });
        } else if (e.key === 'ArrowRight' && !e.ctrlKey && !(scrollLeft >= viewportWidth * 0.5 && scrollLeft <= viewportWidth * 1.5)) {
            galleryContainer.scrollBy({
                left: 100,
                behavior: 'smooth'
            });
        }
        
        // Home/End keys for quick navigation
        if (e.key === 'Home') {
            e.preventDefault();
            galleryContainer.scrollTo({
                left: 0,
                behavior: 'smooth'
            });
        } else if (e.key === 'End') {
            e.preventDefault();
            galleryContainer.scrollTo({
                left: galleryContainer.scrollWidth,
                behavior: 'smooth'
            });
        }
    });
}

// Add click to navigate functionality for scene titles
document.addEventListener('DOMContentLoaded', function() {
    const sceneTitles = document.querySelectorAll('.scene-title');
    sceneTitles.forEach((title, index) => {
        title.addEventListener('click', function(e) {
            e.stopPropagation();
            const galleryContainer = document.querySelector('.gallery-container');
            const targetScroll = index * window.innerWidth;
            galleryContainer.scrollTo({
                left: targetScroll,
                behavior: 'smooth'
            });
            console.log(`Navigated to section ${index + 1}`);
        });
        
        // Add keyboard accessibility
        title.setAttribute('tabindex', '0');
        title.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
});

// Add intersection observer for better performance and effects
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                console.log(`Section ${entry.target.id} is now in view`);
                
                // Add special effects when sections come into view
                const projector = entry.target.querySelector('.projector-highlight');
                if (projector) {
                    setTimeout(() => {
                        projector.style.animation = 'projectorGlow 2s ease-in-out infinite alternate';
                    }, 500);
                }
            }
        });
    }, {
        threshold: 0.3
    });
    
    // Observe all image sections
    document.addEventListener('DOMContentLoaded', function() {
        const imageSections = document.querySelectorAll('.image-section');
        imageSections.forEach(section => {
            observer.observe(section);
        });
        console.log(`Observing ${imageSections.length} image sections`);
    });
}

// Add touch/swipe support for mobile devices
let touchStartX = null;
let touchStartY = null;
let isCarouselTouch = false;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    
    // Check if touch started on carousel
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        const rect = carouselContainer.getBoundingClientRect();
        isCarouselTouch = (
            touchStartX >= rect.left &&
            touchStartX <= rect.right &&
            touchStartY >= rect.top &&
            touchStartY <= rect.bottom
        );
    }
}, { passive: true });

document.addEventListener('touchend', function(e) {
    if (touchStartX === null || touchStartY === null) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const deltaX = touchStartX - touchEndX;
    const deltaY = touchStartY - touchEndY;
    
    // Only handle horizontal swipes
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (isCarouselTouch) {
            // Handle carousel navigation
            if (deltaX > 0) {
                nextImage();
            } else {
                previousImage();
            }
        } else {
            // Handle gallery navigation
            const galleryContainer = document.querySelector('.gallery-container');
            const scrollAmount = deltaX > 0 ? 200 : -200;
            
            galleryContainer.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }
    }
    
    touchStartX = null;
    touchStartY = null;
    isCarouselTouch = false;
}, { passive: true });

// Prevent context menu on images to avoid download prompts
document.addEventListener('contextmenu', function(e) {
    if (e.target.closest('.image-section')) {
        e.preventDefault();
    }
});

// Add smooth scrolling behavior with easing
function smoothScrollTo(element, targetScrollLeft) {
    const start = element.scrollLeft;
    const distance = targetScrollLeft - start;
    const duration = 500;
    let startTime = null;
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, start, distance, duration);
        element.scrollLeft = run;
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }
    
    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }
    
    requestAnimationFrame(animation);
}

// Debug function to check if all elements are present
function debugElements() {
    console.log('=== DEBUG: Element Check ===');
    console.log('Popup:', !!document.getElementById('popup'));
    console.log('Popup title:', !!document.getElementById('popup-title'));
    console.log('Popup description:', !!document.getElementById('popup-description'));
    console.log('Carousel image:', !!document.getElementById('carousel-image'));
    console.log('Previous button:', !!document.getElementById('prev-btn'));
    console.log('Next button:', !!document.getElementById('next-btn'));
    console.log('Clickable areas:', document.querySelectorAll('.clickable-area').length);
    console.log('Projector highlight:', !!document.querySelector('.projector-highlight'));
    console.log('============================');
}

// Run debug check on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(debugElements, 100);
});

// Global functions for button onclick handlers
window.previousImage = previousImage;
window.nextImage = nextImage;
window.closePopup = closePopup;