// 1. WhatsApp Order System Logic
function orderOnWhatsApp(itemName, itemPrice) {
    // Restaurant's WhatsApp Number (Country code + number without plus or zeroes)
    const phoneNumber = "923195411216"; // Replace with real restaurant number
    
    // Construct the message
    const message = `Hello Yaseen Malak Restaurant! 🍽️\n\nI would like to order:\n*Item:* ${itemName}\n*Price:* Rs. ${itemPrice}\n\nPlease confirm my order.`;
    
    // URL Encode the message
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp API link
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open in new tab/app
    window.open(whatsappURL, '_blank');
}

// 2. Sticky Navbar
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 3. Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Change icon between Bars and Times (X)
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.remove('fa-times');
        hamburger.querySelector('i').classList.add('fa-bars');
    });
});

// 4. Scroll Animations using Intersection Observer
const scrollElements = document.querySelectorAll('.scroll-element');

const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
};

const displayScrollElement = (element) => {
    element.classList.add('scrolled');
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 1.15)) {
            displayScrollElement(el);
        }
    });
};

// Listen to scroll event for animations
window.addEventListener('scroll', () => {
    handleScrollAnimation();
});

// Trigger once on load to show elements already in view
handleScrollAnimation();