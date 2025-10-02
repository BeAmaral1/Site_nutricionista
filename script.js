// Aguardar carregamento do DOM
document.addEventListener('DOMContentLoaded', function() {
    // Remover loading screen após carregamento
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);

    // Inicializar funcionalidades
    initializeNavigation();
    initializeScrollAnimations();
    initializeCarousel();
    initializeFAQ();
    initializeContactForm();
    initializeBMICalculator();
    initializeAppointmentModal();
    initializeNotifications();
    initializeScrollToTop();
    initializeWhatsAppButton();
    initializePWA();
    initializeOfflineDetection();
});

// Loading Screen
window.addEventListener('load', function() {
    // setTimeout(() => {
    //     const loadingScreen = document.getElementById('loading-screen');
    //     loadingScreen.style.opacity = '0';
    //     setTimeout(() => {
    //         loadingScreen.style.display = 'none';
    //     }, 500);
    // }, 2000);
});

// Mobile Navigation - Corrigido
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (!hamburger || !navMenu) return;
    
    // Toggle menu
    hamburger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        // Update ARIA attributes
        const isOpen = navMenu.classList.contains('active');
        hamburger.setAttribute('aria-expanded', isOpen);
        hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });
    
    // Close menu when clicking on links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Abrir menu');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Abrir menu');
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Abrir menu');
            hamburger.focus();
        }
    });
}

// Função para fechar menu (compatibilidade)
function toggleMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (hamburger && navMenu) {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        const isOpen = navMenu.classList.contains('active');
        hamburger.setAttribute('aria-expanded', isOpen);
    }
}

function closeMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        body.classList.remove('menu-open');
        hamburger.setAttribute('aria-expanded', 'false');
    }
}

// Legacy support
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', toggleMenu);
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
};

// Smooth Scrolling for Navigation Links
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Testimonials Carousel
let currentSlide = 0;
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
        dots[i].classList.remove('active');
    });
    
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
}

function changeSlide(direction) {
    currentSlide += direction;
    
    if (currentSlide >= testimonials.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = testimonials.length - 1;
    }
    
    showSlide(currentSlide);
}

function currentSlideFunc(index) {
    currentSlide = index - 1;
    showSlide(currentSlide);
}

// Auto-advance carousel
setInterval(() => {
    changeSlide(1);
}, 5000);

// FAQ Accordion
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = element.querySelector('i');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.querySelector('.faq-answer').classList.remove('active');
            item.querySelector('.faq-question').classList.remove('active');
        }
    });
    
    // Toggle current FAQ item
    answer.classList.toggle('active');
    element.classList.toggle('active');
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId + '-modal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add animation
        setTimeout(() => {
            modal.querySelector('.modal-content').style.transform = 'translateY(0)';
            modal.querySelector('.modal-content').style.opacity = '1';
        }, 10);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId + '-modal');
    if (modal) {
        modal.querySelector('.modal-content').style.transform = 'translateY(-50px)';
        modal.querySelector('.modal-content').style.opacity = '0';
        
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        const modalId = e.target.id.replace('-modal', '');
        closeModal(modalId);
    }
});

// Contact Form Handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Simple validation
    if (!name || !email || !message) {
        showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Por favor, insira um email válido.', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    this.reset();
});

// Appointment Form Handling
document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simulate appointment booking
    showNotification('Solicitação de agendamento enviada! Entraremos em contato para confirmar.', 'success');
    closeModal('appointment');
    this.reset();
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// Add notification animations to CSS
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;
document.head.appendChild(notificationStyles);

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .credential, .contact-item, .faq-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
});

// Counter Animation for Stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const suffix = counter.textContent.replace(/\d/g, '');
        let current = 0;
        const increment = target / 100;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + suffix;
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        heroObserver.observe(heroStats);
    }
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Floating Animation for Service Cards
document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Typing Effect for Hero Title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-text h1');
        if (heroTitle) {
            const originalText = heroTitle.textContent;
            typeWriter(heroTitle, originalText, 50);
        }
    }, 2500); // Start after loading screen
});

// Smooth reveal animations for sections
const revealSections = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.15 });

document.addEventListener('DOMContentLoaded', () => {
    revealSections.forEach(section => {
        revealObserver.observe(section);
    });
});

// Add reveal styles
const revealStyles = document.createElement('style');
revealStyles.textContent = `
    section {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s ease;
    }
    
    section.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .hero {
        opacity: 1;
        transform: none;
    }
`;
document.head.appendChild(revealStyles);

// WhatsApp Integration
function openWhatsApp() {
    const phone = "5511999999999"; // Replace with actual phone number
    const message = "Olá! Gostaria de agendar uma consulta nutricional.";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Add WhatsApp floating button
document.addEventListener('DOMContentLoaded', () => {
    const whatsappButton = document.createElement('div');
    whatsappButton.innerHTML = '<i class="fab fa-whatsapp"></i>';
    whatsappButton.className = 'whatsapp-float';
    whatsappButton.onclick = openWhatsApp;
    
    whatsappButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 60px;
        height: 60px;
        background: #25D366;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 24px;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
        z-index: 1000;
        transition: all 0.3s ease;
        animation: pulse 2s infinite;
    `;
    
    whatsappButton.addEventListener('mouseenter', () => {
        whatsappButton.style.transform = 'scale(1.1)';
        whatsappButton.style.boxShadow = '0 6px 25px rgba(37, 211, 102, 0.6)';
    });
    
    whatsappButton.addEventListener('mouseleave', () => {
        whatsappButton.style.transform = 'scale(1)';
        whatsappButton.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.4)';
    });
    
    document.body.appendChild(whatsappButton);
});

// Back to Top Button
document.addEventListener('DOMContentLoaded', () => {
    const backToTopButton = document.createElement('div');
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.className = 'back-to-top';
    
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 18px;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
        z-index: 999;
        transition: all 0.3s ease;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
    `;
    
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.visibility = 'visible';
            backToTopButton.style.transform = 'translateY(0)';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.visibility = 'hidden';
            backToTopButton.style.transform = 'translateY(20px)';
        }
    });
    
    document.body.appendChild(backToTopButton);
});

// Form Validation Enhancement
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        const value = input.value.trim();
        
        // Remove previous error styling
        input.style.borderColor = '';
        
        if (!value) {
            input.style.borderColor = '#f44336';
            isValid = false;
        } else if (input.type === 'email' && !isValidEmail(value)) {
            input.style.borderColor = '#f44336';
            isValid = false;
        }
    });
    
    return isValid;
}

// Enhanced form submissions with validation
document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    input.style.borderColor = '#f44336';
                } else if (input.type === 'email' && input.value && !isValidEmail(input.value)) {
                    input.style.borderColor = '#f44336';
                } else {
                    input.style.borderColor = '#4CAF50';
                }
            });
            
            input.addEventListener('focus', () => {
                input.style.borderColor = '#4CAF50';
            });
        });
    });
});

// BMI Calculator
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    
    if (!weight || !height || weight <= 0 || height <= 0) {
        showNotification('Por favor, insira valores válidos para peso e altura.', 'error');
        return;
    }
    
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    // Update BMI display
    document.getElementById('bmi-number').textContent = bmi.toFixed(1);
    
    // Determine category and description
    let category, description, categoryClass;
    
    if (bmi < 18.5) {
        category = 'Abaixo do peso';
        description = 'Considere consultar um nutricionista para ganhar peso de forma saudável.';
        categoryClass = 'underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Peso normal';
        description = 'Parabéns! Seu peso está dentro da faixa considerada saudável.';
        categoryClass = 'normal';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Sobrepeso';
        description = 'Considere adotar hábitos mais saudáveis para reduzir o peso.';
        categoryClass = 'overweight';
    } else {
        category = 'Obesidade';
        description = 'É recomendado buscar orientação profissional para um plano de emagrecimento.';
        categoryClass = 'obese';
    }
    
    document.getElementById('bmi-category').textContent = category;
    document.getElementById('bmi-description').textContent = description;
    
    // Highlight active range
    document.querySelectorAll('.bmi-range').forEach(range => {
        range.classList.remove('active');
    });
    document.querySelector(`.bmi-range.${categoryClass}`).classList.add('active');
    
    // Add animation
    document.getElementById('bmi-result').style.animation = 'zoomIn 0.5s ease';
}

// Blog Modal Functions
function openBlogModal(blogId) {
    openModal(blogId);
}

// Recipe Modal Functions
function openRecipeModal(recipeId) {
    openModal(recipeId);
}

// Lightbox Functions
const galleryData = [
    {
        title: 'Maria Santos - Transformação Incrível',
        description: 'Maria perdeu 15kg em 6 meses com acompanhamento nutricional personalizado. Melhorou sua autoestima e qualidade de vida significativamente.'
    },
    {
        title: 'João Silva - Ganho de Massa Muscular',
        description: 'João ganhou 8kg de massa muscular em 4 meses com dieta rica em proteínas e acompanhamento especializado em nutrição esportiva.'
    },
    {
        title: 'Ana Costa - Melhora na Saúde',
        description: 'Ana conseguiu controlar sua diabetes tipo 2 através de mudanças alimentares orientadas, reduzindo significativamente a medicação.'
    },
    {
        title: 'Carlos Oliveira - Perda de Peso Sustentável',
        description: 'Carlos perdeu 20kg de forma gradual e sustentável, aprendendo a manter hábitos alimentares saudáveis no longo prazo.'
    }
];

let currentImageIndex = 0;

function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxContent();
    document.getElementById('lightbox').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateLightboxContent() {
    const data = galleryData[currentImageIndex];
    document.getElementById('lightbox-title').textContent = data.title;
    document.getElementById('lightbox-description').textContent = data.description;
}

function previousImage() {
    currentImageIndex = currentImageIndex > 0 ? currentImageIndex - 1 : galleryData.length - 1;
    updateLightboxContent();
}

function nextImage() {
    currentImageIndex = currentImageIndex < galleryData.length - 1 ? currentImageIndex + 1 : 0;
    updateLightboxContent();
}

// Chatbot Functions
let chatbotCollapsed = false;

function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    const toggleIcon = document.getElementById('chatbot-toggle');
    
    chatbotCollapsed = !chatbotCollapsed;
    
    if (chatbotCollapsed) {
        chatbot.classList.add('collapsed');
        toggleIcon.className = 'fas fa-chevron-down';
    } else {
        chatbot.classList.remove('collapsed');
        toggleIcon.className = 'fas fa-chevron-up';
    }
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    input.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const response = generateBotResponse(message);
        addChatMessage(response, 'bot');
    }, 1000);
}

function addChatMessage(message, sender) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    if (message.includes('agendar') || message.includes('consulta')) {
        return 'Ótimo! Você pode agendar uma consulta clicando no botão "Agendar Consulta" no topo da página ou me informando sua preferência de horário.';
    } else if (message.includes('preço') || message.includes('valor')) {
        return 'Os valores variam conforme o tipo de consulta. Entre em contato conosco para informações detalhadas sobre preços e pacotes.';
    } else if (message.includes('nutrição') || message.includes('dieta')) {
        return 'Oferecemos consultas personalizadas em nutrição clínica, esportiva e emagrecimento. Cada plano é desenvolvido especificamente para suas necessidades.';
    } else if (message.includes('horário') || message.includes('funcionamento')) {
        return 'Atendemos de segunda a sexta das 8h às 18h, e sábados das 8h às 12h. Também oferecemos consultas online.';
    } else if (message.includes('online') || message.includes('virtual')) {
        return 'Sim! Oferecemos consultas online via videochamada. É uma opção prática e com a mesma qualidade do atendimento presencial.';
    } else {
        return 'Obrigada pela sua mensagem! Para informações mais específicas, recomendo agendar uma consulta ou entrar em contato diretamente conosco.';
    }
}

function quickAction(action) {
    switch(action) {
        case 'agendar':
            openModal('appointment');
            break;
        case 'servicos':
            scrollToSection('services');
            break;
        case 'contato':
            scrollToSection('contact');
            break;
    }
}

// Allow Enter key to send messages
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// Theme Toggle
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.querySelector('.theme-toggle i');
    
    if (body.getAttribute('data-theme') === 'dark') {
        body.setAttribute('data-theme', 'light');
        themeToggle.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        themeToggle.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    }
}

// Mobile Menu Toggle
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    
    const isOpen = !navMenu.classList.contains('active');
    navMenu.classList.toggle('active', isOpen);
    hamburger.classList.toggle('active', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    if (hamburger) {
        hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    }
    if (navMenu) {
        navMenu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    }
}

function closeMenu() {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.classList.remove('menu-open');
    if (hamburger) {
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Abrir menu');
    }
    if (navMenu) {
        navMenu.setAttribute('aria-hidden', 'true');
    }
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    const navContainer = document.querySelector('.nav-container');
    
    if (!navContainer.contains(event.target) && navMenu.classList.contains('active')) {
        closeMenu();
    }
});

// Close menu on window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});

// Load saved theme
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const themeIcon = document.getElementById('theme-icon');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.className = 'fas fa-sun';
    }
    // Init ARIA attributes for hamburger/nav
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (hamburger) {
        hamburger.setAttribute('aria-controls', 'navMenu');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Abrir menu');
        hamburger.setAttribute('role', 'button');
        // Keyboard accessibility (Enter/Space)
        hamburger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
            }
        });
    }
    if (navMenu) {
        navMenu.setAttribute('aria-hidden', 'true');
    }

    // Sync chatbot icon with initial state (expanded by default)
    const chatbotToggleIcon = document.getElementById('chatbot-toggle');
    if (chatbotToggleIcon) {
        // initial state assumed expanded
        chatbotToggleIcon.className = 'fas fa-chevron-up';
    }

    // Clean runtime DOM modifications and reset to initial state
    
    // Reset about section classes
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        aboutSection.className = 'about'; // Remove revealed, section-visible
    }
    
    // Clean inline animation styles from credentials and contact items
    document.querySelectorAll('.credential, .contact-item').forEach(el => {
        el.removeAttribute('style'); // Remove all inline styles
    });
    
    // Reset hamburger to closed state (in case it was left open)
    const hamburgerEl = document.getElementById('hamburger');
    const navMenuEl = document.getElementById('navMenu');
    if (hamburgerEl && navMenuEl) {
        hamburgerEl.setAttribute('aria-expanded', 'false');
        hamburgerEl.setAttribute('aria-label', 'Abrir menu');
        hamburgerEl.classList.remove('active');
        navMenuEl.classList.remove('active');
        navMenuEl.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('menu-open');
    }
});

// Mobile viewport height fix (sets --vh)
function setViewportHeightVar() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

// Initialize viewport height variable
setViewportHeightVar();
window.addEventListener('resize', setViewportHeightVar);
window.addEventListener('orientationchange', setViewportHeightVar);

// Advanced Animations
function initAdvancedAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add different animations based on position
                if (element.classList.contains('animate-left')) {
                    element.style.animation = 'slideInFromLeft 0.8s ease forwards';
                } else if (element.classList.contains('animate-right')) {
                    element.style.animation = 'slideInFromRight 0.8s ease forwards';
                } else if (element.classList.contains('animate-zoom')) {
                    element.style.animation = 'zoomIn 0.8s ease forwards';
                } else {
                    element.style.animation = 'fadeInUp 0.8s ease forwards';
                }
                
                animationObserver.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe elements for advanced animations
    document.querySelectorAll('.blog-card, .recipe-card, .gallery-item, .bmi-calculator, .calculator-form, .calculator-result').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        // Add animation classes based on position
        if (index % 3 === 0) {
            el.classList.add('animate-left');
        } else if (index % 3 === 1) {
            el.classList.add('animate-zoom');
        } else {
            el.classList.add('animate-right');
        }
        
        animationObserver.observe(el);
    });
}

// Enhanced Scroll Effects
function initEnhancedScrollEffects() {
    let ticking = false;
    
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax effect for hero
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
        }
        
        // Floating animation for service cards
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach((card, index) => {
            const offset = Math.sin(scrolled * 0.01 + index) * 10;
            card.style.transform = `translateY(${offset}px)`;
        });
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Intersection Observer for Section Animations
function initSectionAnimations() {
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-visible');
                
                // Trigger specific animations for each section
                const sectionId = entry.target.id;
                triggerSectionAnimation(sectionId);
            }
        });
    }, { threshold: 0.2 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

function triggerSectionAnimation(sectionId) {
    switch(sectionId) {
        case 'services':
            animateServiceCards();
            break;
        case 'bmi-calculator':
            animateCalculator();
            break;
        case 'gallery':
            animateGallery();
            break;
        case 'recipes':
            animateRecipes();
            break;
    }
}

function animateServiceCards() {
    const cards = document.querySelectorAll('.service-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.animation = 'zoomIn 0.6s ease forwards';
        }, index * 200);
    });
}

function animateCalculator() {
    const form = document.querySelector('.calculator-form');
    const result = document.querySelector('.calculator-result');
    
    if (form) form.style.animation = 'slideInFromLeft 0.8s ease forwards';
    if (result) result.style.animation = 'slideInFromRight 0.8s ease forwards';
}

function animateGallery() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item, index) => {
        setTimeout(() => {
            item.style.animation = 'fadeInUp 0.6s ease forwards';
        }, index * 150);
    });
}

function animateRecipes() {
    const cards = document.querySelectorAll('.recipe-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.animation = 'slideInFromRight 0.6s ease forwards';
        }, index * 200);
    });
}

// Mouse Movement Effects
function initMouseEffects() {
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        // Floating elements follow mouse subtly
        const floatingElements = document.querySelectorAll('.floating-card, .hero-image');
        floatingElements.forEach(element => {
            const moveX = (mouseX - 0.5) * 20;
            const moveY = (mouseY - 0.5) * 20;
            element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

// Enhanced Form Validation with Real-time Feedback
function initEnhancedValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('input', () => {
                validateField(input);
            });
            
            // Enhanced focus effects
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                input.parentElement.classList.remove('focused');
                validateField(input);
            });
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    const isRequired = field.hasAttribute('required');
    
    // Remove previous validation classes
    field.classList.remove('valid', 'invalid');
    
    if (isRequired && !value) {
        field.classList.add('invalid');
        return false;
    }
    
    if (fieldType === 'email' && value) {
        const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        field.classList.add(isValidEmail ? 'valid' : 'invalid');
        return isValidEmail;
    }
    
    if (fieldType === 'tel' && value) {
        const isValidPhone = /^[\d\s\-\(\)\+]{10,}$/.test(value);
        field.classList.add(isValidPhone ? 'valid' : 'invalid');
        return isValidPhone;
    }
    
    if (value) {
        field.classList.add('valid');
    }
    
    return true;
}

// Initialize all enhanced features
document.addEventListener('DOMContentLoaded', () => {
    initAdvancedAnimations();
    initEnhancedScrollEffects();
    initSectionAnimations();
    initMouseEffects();
    initEnhancedValidation();
    
    // Auto-collapse chatbot initially
    setTimeout(() => {
        toggleChatbot();
    }, 3000);
});

// Performance Optimization
function initPerformanceOptimizations() {
    // Lazy loading for images
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
    
    // Preload critical resources
    const preloadLinks = [
        'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
    ];
    
    preloadLinks.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = href;
        document.head.appendChild(link);
    });
}

// Map Functions
function openMapModal() {
    openModal('map');
}

function openDirections() {
    const address = encodeURIComponent('Rua das Flores, 123, São Paulo - SP');
    const url = `https://www.google.com/maps/dir/?api=1&destination=${address}`;
    window.open(url, '_blank');
}

function openGoogleMaps() {
    const address = encodeURIComponent('Rua das Flores, 123, São Paulo - SP');
    const url = `https://www.google.com/maps/search/?api=1&query=${address}`;
    window.open(url, '_blank');
}

// PWA Installation
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallPrompt();
});

function showInstallPrompt() {
    const installPrompt = document.createElement('div');
    installPrompt.className = 'pwa-install';
    installPrompt.innerHTML = `
        <i class="fas fa-download"></i>
        <span>Instalar aplicativo para acesso rápido</span>
        <button onclick="installPWA()">Instalar</button>
        <button class="close-pwa" onclick="hideInstallPrompt()">&times;</button>
    `;
    
    document.body.appendChild(installPrompt);
    
    setTimeout(() => {
        installPrompt.classList.add('show');
    }, 100);
}

function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('PWA installed');
            }
            deferredPrompt = null;
            hideInstallPrompt();
        });
    }
}

function hideInstallPrompt() {
    const prompt = document.querySelector('.pwa-install');
    if (prompt) {
        prompt.classList.remove('show');
        setTimeout(() => {
            prompt.remove();
        }, 300);
    }
}

// Enhanced Performance Monitoring
function initPerformanceMonitoring() {
    // Monitor Core Web Vitals
    if ('web-vital' in window) {
        import('https://unpkg.com/web-vitals@3/dist/web-vitals.js').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
            getCLS(console.log);
            getFID(console.log);
            getFCP(console.log);
            getLCP(console.log);
            getTTFB(console.log);
        });
    }
    
    // Monitor page load performance
    window.addEventListener('load', () => {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('Page Load Performance:', {
            domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
            loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
            totalTime: perfData.loadEventEnd - perfData.fetchStart
        });
    });
}

// Advanced Error Handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', {
        message: e.message,
        filename: e.filename,
        line: e.lineno,
        column: e.colno,
        stack: e.error?.stack
    });
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
});

// Accessibility Enhancements
function initAccessibilityFeatures() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Pular para o conteúdo principal';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-color);
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content landmark
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.id = 'main-content';
        heroSection.setAttribute('role', 'main');
    }
    
    // Enhance keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close any open modals
            const openModals = document.querySelectorAll('.modal[style*="display: block"]');
            openModals.forEach(modal => {
                const modalId = modal.id.replace('-modal', '');
                closeModal(modalId);
            });
            
            // Close lightbox
            if (document.getElementById('lightbox').style.display === 'block') {
                closeLightbox();
            }
        }
    });
    
    // Announce dynamic content changes to screen readers
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    announcer.style.cssText = `
        position: absolute;
        left: -10000px;
        width: 1px;
        height: 1px;
        overflow: hidden;
    `;
    document.body.appendChild(announcer);
    
    window.announceToScreenReader = (message) => {
        announcer.textContent = message;
        setTimeout(() => {
            announcer.textContent = '';
        }, 1000);
    };
}

// Enhanced Analytics (Privacy-focused)
function initAnalytics() {
    // Simple privacy-focused analytics
    const analytics = {
        pageViews: 0,
        interactions: 0,
        timeOnPage: Date.now()
    };
    
    // Track page engagement
    document.addEventListener('click', () => {
        analytics.interactions++;
    });
    
    document.addEventListener('scroll', () => {
        analytics.interactions++;
    }, { once: true });
    
    // Send analytics on page unload (if user consents)
    window.addEventListener('beforeunload', () => {
        const timeSpent = Date.now() - analytics.timeOnPage;
        console.log('Session Analytics:', {
            timeOnPage: Math.round(timeSpent / 1000),
            interactions: analytics.interactions,
            pageViews: analytics.pageViews + 1
        });
    });
}

// Service Worker for PWA features
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Initialize all enhanced features
document.addEventListener('DOMContentLoaded', () => {
    initPerformanceMonitoring();
    initAccessibilityFeatures();
    initAnalytics();
    
    // Add meta tag for PWA
    const themeColorMeta = document.createElement('meta');
    themeColorMeta.name = 'theme-color';
    themeColorMeta.content = '#4CAF50';
    document.head.appendChild(themeColorMeta);
    
    // Add viewport meta for better mobile experience
    const viewportMeta = document.querySelector('meta[name="viewport"]');
    if (viewportMeta) {
        viewportMeta.content = 'width=device-width, initial-scale=1.0, viewport-fit=cover';
    }
});

// Advanced Appointment System
let appointmentData = {
    service: null,
    date: null,
    time: null,
    price: 0,
    duration: 0
};

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDate = null;
let selectedTime = null;

// Service selection
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove previous selection
            serviceCards.forEach(c => c.classList.remove('selected'));
            
            // Add selection to clicked card
            this.classList.add('selected');
            
            // Store service data
            appointmentData.service = this.dataset.service;
            appointmentData.price = parseInt(this.dataset.price);
            appointmentData.duration = parseInt(this.dataset.duration);
            
            // Enable next button
            const nextBtn = document.querySelector('#step-service .btn-next');
            nextBtn.disabled = false;
        });
    });
    
    // Initialize calendar
    initializeCalendar();
});

function nextStep(stepName) {
    // Hide current step
    const currentStep = document.querySelector('.appointment-step.active');
    currentStep.classList.remove('active');
    
    // Show next step
    const nextStep = document.getElementById(`step-${stepName}`);
    nextStep.classList.add('active');
    
    // Special handling for confirmation step
    if (stepName === 'confirmation') {
        updateSummary();
    }
}

function prevStep(stepName) {
    // Hide current step
    const currentStep = document.querySelector('.appointment-step.active');
    currentStep.classList.remove('active');
    
    // Show previous step
    const prevStep = document.getElementById(`step-${stepName}`);
    prevStep.classList.add('active');
}

// Calendar Functions
function initializeCalendar() {
    updateCalendarDisplay();
    generateCalendarDays();
}

function updateCalendarDisplay() {
    const monthNames = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    
    const monthYearElement = document.getElementById('calendar-month-year');
    if (monthYearElement) {
        monthYearElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    }
}

function changeMonth(direction) {
    currentMonth += direction;
    
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    
    updateCalendarDisplay();
    generateCalendarDays();
    clearTimeSlots();
}

function generateCalendarDays() {
    const calendarDays = document.getElementById('calendar-days');
    if (!calendarDays) return;
    
    calendarDays.innerHTML = '';
    
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < 42; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = date.getDate();
        
        // Check if date is in current month
        if (date.getMonth() !== currentMonth) {
            dayElement.classList.add('other-month');
        }
        // Check if date is in the past
        else if (date < today) {
            dayElement.classList.add('unavailable');
        }
        // Check if date is weekend (optional - can be available)
        else if (date.getDay() === 0) { // Sunday
            dayElement.classList.add('unavailable');
        }
        else {
            dayElement.classList.add('available');
            dayElement.addEventListener('click', () => selectDate(date, dayElement));
        }
        
        calendarDays.appendChild(dayElement);
    }
}

function selectDate(date, element) {
    // Remove previous selection
    document.querySelectorAll('.calendar-day.selected').forEach(day => {
        day.classList.remove('selected');
    });
    
    // Add selection to clicked date
    element.classList.add('selected');
    
    selectedDate = date;
    appointmentData.date = date;
    
    // Generate time slots for selected date
    generateTimeSlots(date);
}

function generateTimeSlots(date) {
    const timeSlotsContainer = document.getElementById('available-times');
    if (!timeSlotsContainer) return;
    
    timeSlotsContainer.innerHTML = '';
    
    // Define available time slots based on day of week
    let timeSlots = [];
    const dayOfWeek = date.getDay();
    
    if (dayOfWeek >= 1 && dayOfWeek <= 5) { // Monday to Friday
        timeSlots = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
    } else if (dayOfWeek === 6) { // Saturday
        timeSlots = ['08:00', '09:00', '10:00', '11:00'];
    }
    
    // Simulate some booked slots
    const bookedSlots = ['09:00', '15:00']; // Example booked times
    
    timeSlots.forEach(time => {
        const timeElement = document.createElement('div');
        timeElement.className = 'time-slot';
        timeElement.textContent = time;
        
        if (bookedSlots.includes(time)) {
            timeElement.classList.add('unavailable');
        } else {
            timeElement.addEventListener('click', () => selectTime(time, timeElement));
        }
        
        timeSlotsContainer.appendChild(timeElement);
    });
}

function selectTime(time, element) {
    // Remove previous selection
    document.querySelectorAll('.time-slot.selected').forEach(slot => {
        slot.classList.remove('selected');
    });
    
    // Add selection to clicked time
    element.classList.add('selected');
    
    selectedTime = time;
    appointmentData.time = time;
    
    // Enable next button
    const nextBtn = document.querySelector('#step-calendar .btn-next');
    nextBtn.disabled = false;
}

function clearTimeSlots() {
    const timeSlotsContainer = document.getElementById('available-times');
    if (timeSlotsContainer) {
        timeSlotsContainer.innerHTML = '';
    }
    
    selectedTime = null;
    appointmentData.time = null;
    
    // Disable next button
    const nextBtn = document.querySelector('#step-calendar .btn-next');
    if (nextBtn) {
        nextBtn.disabled = true;
    }
}

function updateSummary() {
    const serviceNames = {
        'consulta-inicial': 'Consulta Inicial',
        'retorno': 'Consulta de Retorno',
        'online': 'Consulta Online'
    };
    
    // Update summary fields
    document.getElementById('summary-service').textContent = serviceNames[appointmentData.service];
    document.getElementById('summary-date').textContent = appointmentData.date.toLocaleDateString('pt-BR');
    document.getElementById('summary-time').textContent = appointmentData.time;
    document.getElementById('summary-duration').textContent = `${appointmentData.duration} minutos`;
    document.getElementById('summary-price').textContent = `R$ ${appointmentData.price}`;
}

function confirmAppointment() {
    // Get form data
    const name = document.getElementById('appointment-name').value;
    const phone = document.getElementById('appointment-phone').value;
    const email = document.getElementById('appointment-email').value;
    const age = document.getElementById('appointment-age').value;
    const notes = document.getElementById('appointment-notes').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;
    
    // Validate required fields
    if (!name || !phone || !email || !age) {
        showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }
    
    // Store complete appointment data
    const completeAppointment = {
        ...appointmentData,
        name,
        phone,
        email,
        age,
        notes,
        payment,
        id: Date.now(), // Simple ID generation
        status: 'confirmed'
    };
    
    // Save to localStorage (in real app, send to server)
    let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments.push(completeAppointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    // Show success step
    nextStep('success');
    
    // Show success notification
    showNotification('Agendamento confirmado com sucesso!', 'success');
    
    // Announce to screen reader
    if (window.announceToScreenReader) {
        window.announceToScreenReader('Agendamento confirmado com sucesso');
    }
}

function sendWhatsAppConfirmation() {
    const serviceNames = {
        'consulta-inicial': 'Consulta Inicial',
        'retorno': 'Consulta de Retorno',
        'online': 'Consulta Online'
    };
    
    const message = `Olá! Gostaria de confirmar meu agendamento:
    
📅 Serviço: ${serviceNames[appointmentData.service]}
📅 Data: ${appointmentData.date.toLocaleDateString('pt-BR')}
⏰ Horário: ${appointmentData.time}
💰 Valor: R$ ${appointmentData.price}
    
Obrigado!`;
    
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

function addToCalendar() {
    const serviceNames = {
        'consulta-inicial': 'Consulta Inicial',
        'retorno': 'Consulta de Retorno',
        'online': 'Consulta Online'
    };
    
    const startDate = new Date(appointmentData.date);
    const [hours, minutes] = appointmentData.time.split(':');
    startDate.setHours(parseInt(hours), parseInt(minutes));
    
    const endDate = new Date(startDate);
    endDate.setMinutes(endDate.getMinutes() + appointmentData.duration);
    
    const formatDate = (date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    
    const title = `${serviceNames[appointmentData.service]} - Dra. Ana Silva`;
    const details = `Consulta de nutrição com Dra. Ana Silva`;
    const location = 'Rua das Flores, 123, São Paulo - SP';
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${formatDate(startDate)}/${formatDate(endDate)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    
    window.open(googleCalendarUrl, '_blank');
}

// Reset appointment modal when closed
function closeModal(modalId) {
    const modal = document.getElementById(modalId + '-modal');
    modal.style.display = 'none';
    
    if (modalId === 'appointment') {
        // Reset appointment data
        appointmentData = {
            service: null,
            date: null,
            time: null,
            price: 0,
            duration: 0
        };
        
        // Reset to first step
        document.querySelectorAll('.appointment-step').forEach(step => {
            step.classList.remove('active');
        });
        document.getElementById('step-service').classList.add('active');
        
        // Reset selections
        document.querySelectorAll('.service-card.selected').forEach(card => {
            card.classList.remove('selected');
        });
        
        document.querySelectorAll('.calendar-day.selected').forEach(day => {
            day.classList.remove('selected');
        });
        
        document.querySelectorAll('.time-slot.selected').forEach(slot => {
            slot.classList.remove('selected');
        });
        
        // Reset form
        document.getElementById('appointmentForm').reset();
        
        // Disable next buttons
        document.querySelectorAll('.btn-next').forEach(btn => {
            btn.disabled = true;
        });
        
        // Reset calendar to current month
        currentMonth = new Date().getMonth();
        currentYear = new Date().getFullYear();
        if (document.getElementById('calendar-days')) {
            initializeCalendar();
        }
    }
}

// PWA Functions
function initializePWA() {
    // Registrar Service Worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/Site_nutricionista/sw.js')
                .then((registration) => {
                    console.log('Service Worker registrado com sucesso:', registration.scope);
                    
                    // Verificar por atualizações
                    registration.addEventListener('updatefound', () => {
                        const newWorker = registration.installing;
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                showUpdateNotification();
                            }
                        });
                    });
                })
                .catch((error) => {
                    console.log('Falha ao registrar Service Worker:', error);
                });
        });
    }

    // Solicitar permissão para notificações
    requestNotificationPermission();
    
    // Mostrar prompt de instalação
    setupInstallPrompt();
    
    // Configurar notificações push
    setupPushNotifications();
}

// Solicitar permissão para notificações
function requestNotificationPermission() {
    if ('Notification' in window && 'serviceWorker' in navigator) {
        if (Notification.permission === 'default') {
            setTimeout(() => {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        console.log('Permissão para notificações concedida');
                        showNotification('Notificações ativadas!', 'Você receberá lembretes importantes sobre suas consultas.');
                    }
                });
            }, 5000); // Aguarda 5 segundos após o carregamento
        }
    }
}

// Configurar prompt de instalação do PWA
function setupInstallPrompt() {
    let deferredPrompt;
    
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        // Mostrar botão de instalação personalizado
        showInstallButton(deferredPrompt);
    });
    
    window.addEventListener('appinstalled', () => {
        console.log('PWA foi instalado');
        showNotification('App Instalado!', 'O NutriApp foi instalado com sucesso no seu dispositivo.');
        deferredPrompt = null;
    });
}

// Mostrar botão de instalação
function showInstallButton(deferredPrompt) {
    const installButton = document.createElement('button');
    installButton.className = 'install-button';
    installButton.innerHTML = '<i class="fas fa-download"></i> Instalar App';
    installButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
        z-index: 1000;
        transition: all 0.3s ease;
        animation: pulse 2s infinite;
    `;
    
    installButton.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`Usuário ${outcome} a instalação`);
            installButton.remove();
            deferredPrompt = null;
        }
    });
    
    document.body.appendChild(installButton);
    
    // Remover botão após 30 segundos se não usado
    setTimeout(() => {
        if (installButton.parentNode) {
            installButton.remove();
        }
    }, 30000);
}

// Configurar notificações push
function setupPushNotifications() {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
        navigator.serviceWorker.ready.then(registration => {
            // Verificar se já tem subscription
            return registration.pushManager.getSubscription();
        }).then(subscription => {
            if (!subscription) {
                // Criar nova subscription se necessário
                return subscribeToPush();
            }
            console.log('Já inscrito para push notifications');
        }).catch(error => {
            console.error('Erro ao configurar push notifications:', error);
        });
    }
}

// Inscrever para push notifications
function subscribeToPush() {
    return navigator.serviceWorker.ready.then(registration => {
        const vapidPublicKey = 'BEl62iUYgUivxIkv69yViEuiBIa40HI8YlOU2OJThrdEhbLRdAVrZ1NuFNzSsHiRdqfw2L0vFHDiOcXwdOvqNHI'; // Chave VAPID pública (exemplo)
        
        return registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(vapidPublicKey)
        });
    }).then(subscription => {
        console.log('Inscrito para push notifications:', subscription);
        // Aqui você enviaria a subscription para seu servidor
        return subscription;
    }).catch(error => {
        console.error('Erro ao se inscrever para push notifications:', error);
    });
}

// Converter chave VAPID
function urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
        .replace(/-/g, '+')
        .replace(/_/g, '/');
    
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

// Mostrar notificação de atualização
function showUpdateNotification() {
    const updateBanner = document.createElement('div');
    updateBanner.className = 'update-banner';
    updateBanner.innerHTML = `
        <div class="update-content">
            <i class="fas fa-sync-alt"></i>
            <span>Nova versão disponível!</span>
            <button onclick="updateApp()" class="update-btn">Atualizar</button>
            <button onclick="this.parentElement.parentElement.remove()" class="close-btn">&times;</button>
        </div>
    `;
    updateBanner.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: linear-gradient(135deg, #FF6B35, #F7931E);
        color: white;
        padding: 15px;
        z-index: 10000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(updateBanner);
}

// Atualizar app
function updateApp() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.ready.then(registration => {
            if (registration.waiting) {
                registration.waiting.postMessage({ type: 'SKIP_WAITING' });
                window.location.reload();
            }
        });
    }
}

// Enviar notificação de teste
function sendTestNotification() {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
        navigator.serviceWorker.ready.then(registration => {
            // Simular uma notificação push
            registration.showNotification('Lembrete de Consulta', {
                body: 'Você tem uma consulta agendada para amanhã às 14:00',
                icon: '/Site_nutricionista/icons/icon-192x192.png',
                badge: '/Site_nutricionista/icons/icon-72x72.png',
                vibrate: [200, 100, 200],
                data: {
                    dateOfArrival: Date.now(),
                    primaryKey: 1
                },
                actions: [
                    {
                        action: 'confirm',
                        title: 'Confirmar',
                        icon: '/Site_nutricionista/icons/icon-72x72.png'
                    },
                    {
                        action: 'reschedule',
                        title: 'Reagendar',
                        icon: '/Site_nutricionista/icons/icon-72x72.png'
                    }
                ],
                requireInteraction: true,
                tag: 'appointment-reminder'
            });
        });
    }
}

// Offline Detection
function initializeOfflineDetection() {
    // Criar indicador offline
    const offlineIndicator = document.createElement('div');
    offlineIndicator.className = 'offline-indicator';
    offlineIndicator.innerHTML = '<i class="fas fa-wifi"></i> Você está offline. Algumas funcionalidades podem estar limitadas.';
    document.body.appendChild(offlineIndicator);
    
    // Verificar status inicial
    updateOnlineStatus();
    
    // Listeners para mudanças de conectividade
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    
    function updateOnlineStatus() {
        if (navigator.onLine) {
            offlineIndicator.classList.remove('show');
            console.log('Conectado à internet');
            
            // Sincronizar dados offline quando voltar online
            if ('serviceWorker' in navigator) {
                navigator.serviceWorker.ready.then(registration => {
                    return registration.sync.register('background-sync');
                }).catch(error => {
                    console.log('Background sync não suportado:', error);
                });
            }
        } else {
            offlineIndicator.classList.add('show');
            console.log('Desconectado da internet');
            
            // Salvar dados localmente quando offline
            saveOfflineData();
        }
    }
}

// Salvar dados offline
function saveOfflineData() {
    const offlineData = {
        timestamp: Date.now(),
        appointments: JSON.parse(localStorage.getItem('appointments') || '[]'),
        contacts: JSON.parse(localStorage.getItem('contacts') || '[]'),
        bmiCalculations: JSON.parse(localStorage.getItem('bmiCalculations') || '[]')
    };
    
    localStorage.setItem('offlineData', JSON.stringify(offlineData));
    console.log('Dados salvos offline');
}

// Adicionar funcionalidade de teste de notificação ao dashboard
function addNotificationTestButton() {
    // Adicionar botão de teste no dashboard se existir
    const dashboard = document.querySelector('.dashboard-container');
    if (dashboard) {
        const testButton = document.createElement('button');
        testButton.innerHTML = '<i class="fas fa-bell"></i> Testar Notificação';
        testButton.className = 'btn btn-secondary';
        testButton.style.margin = '10px';
        testButton.onclick = sendTestNotification;
        
        const header = dashboard.querySelector('h1');
        if (header) {
            header.parentNode.insertBefore(testButton, header.nextSibling);
        }
    }
}

// Adicionar botão de instalação personalizado na página
function addInstallPrompt() {
    // Verificar se já não existe
    if (document.querySelector('.pwa-install-prompt')) return;
    
    const installPrompt = document.createElement('div');
    installPrompt.className = 'pwa-install-prompt';
    installPrompt.innerHTML = `
        <div class="install-prompt-content">
            <div class="install-prompt-icon">
                <i class="fas fa-mobile-alt"></i>
            </div>
            <div class="install-prompt-text">
                <h4>Instale o NutriApp</h4>
                <p>Acesse rapidamente suas consultas e acompanhe seu progresso</p>
            </div>
            <div class="install-prompt-actions">
                <button class="btn-install-now" onclick="triggerInstall()">Instalar</button>
                <button class="btn-install-later" onclick="dismissInstallPrompt()">Mais tarde</button>
            </div>
        </div>
    `;
    
    installPrompt.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        right: 20px;
        background: white;
        border-radius: 15px;
        padding: 20px;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        max-width: 400px;
        margin: 0 auto;
        animation: slideUp 0.3s ease;
        border: 2px solid var(--primary-color);
    `;
    
    document.body.appendChild(installPrompt);
    
    // Remover automaticamente após 10 segundos
    setTimeout(() => {
        if (installPrompt.parentNode) {
            installPrompt.remove();
        }
    }, 10000);
}

// Trigger instalação
function triggerInstall() {
    if (window.deferredPrompt) {
        window.deferredPrompt.prompt();
        window.deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('Usuário aceitou a instalação');
            }
            window.deferredPrompt = null;
        });
    }
    dismissInstallPrompt();
}

// Dispensar prompt de instalação
function dismissInstallPrompt() {
    const prompt = document.querySelector('.pwa-install-prompt');
    if (prompt) {
        prompt.remove();
    }
}

// Adicionar estilos para o prompt de instalação
const installPromptStyles = `
    .install-prompt-content {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    
    .install-prompt-icon {
        font-size: 24px;
        color: var(--primary-color);
    }
    
    .install-prompt-text h4 {
        margin: 0 0 5px 0;
        color: var(--text-dark);
        font-size: 16px;
        font-weight: 600;
    }
    
    .install-prompt-text p {
        margin: 0;
        color: var(--text-light);
        font-size: 14px;
    }
    
    .install-prompt-actions {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 100px;
    }
    
    .btn-install-now {
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 20px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .btn-install-now:hover {
        background: var(--primary-color-dark);
        transform: translateY(-1px);
    }
    
    .btn-install-later {
        background: transparent;
        color: var(--text-light);
        border: 1px solid var(--border-color);
        padding: 6px 16px;
        border-radius: 20px;
        font-size: 12px;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .btn-install-later:hover {
        background: var(--light-bg);
    }
    
    @keyframes slideUp {
        from {
            transform: translateY(100%);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @media (max-width: 768px) {
        .install-prompt-content {
            flex-direction: column;
            text-align: center;
        }
        
        .install-prompt-actions {
            flex-direction: row;
            justify-content: center;
        }
    }
`;

// Adicionar estilos ao head
const styleSheet = document.createElement('style');
styleSheet.textContent = installPromptStyles;
document.head.appendChild(styleSheet);

console.log('🌱 Site da Nutricionista PREMIUM carregado com sucesso!');

// Video Testimonials System
const videoTestimonials = {
    video1: {
        title: 'Depoimento - Maria Santos',
        author: 'Maria Santos',
        description: 'Perdi 15kg em 6 meses com acompanhamento nutricional personalizado',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4', // Demo video
        likes: 98,
        views: 1200
    },
    video2: {
        title: 'Depoimento - João Silva',
        author: 'João Silva',
        description: 'Melhorei meu desempenho esportivo através da alimentação adequada',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4', // Demo video
        likes: 76,
        views: 856
    },
    video3: {
        title: 'Depoimento - Ana Costa',
        author: 'Ana Costa',
        description: 'Mudança completa de vida e hábitos alimentares saudáveis',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4', // Demo video
        likes: 145,
        views: 2100
    },
    video4: {
        title: 'Depoimento - Carlos Oliveira',
        author: 'Carlos Oliveira',
        description: 'Controle da diabetes através da alimentação balanceada',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4', // Demo video
        likes: 112,
        views: 1800
    },
    video5: {
        title: 'Depoimento - Lucia Fernandes',
        author: 'Lucia Fernandes',
        description: 'Recuperação pós-cirurgia com dieta especializada',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4', // Demo video
        likes: 89,
        views: 967
    },
    video6: {
        title: 'Depoimento - Pedro Santos',
        author: 'Pedro Santos',
        description: 'Ganho de massa muscular saudável com orientação nutricional',
        videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4', // Demo video
        likes: 98,
        views: 1500
    }
};

function playVideo(videoId) {
    const video = videoTestimonials[videoId];
    if (!video) return;
    
    // Update modal content
    document.getElementById('videoModalTitle').textContent = video.title;
    document.getElementById('videoAuthor').textContent = video.author;
    document.getElementById('videoDescription').textContent = video.description;
    document.getElementById('likeCount').textContent = video.likes;
    
    // Set video source
    const videoElement = document.getElementById('testimonialVideo');
    videoElement.src = video.videoUrl;
    
    // Show modal
    document.getElementById('videoModal').style.display = 'block';
    
    // Track view (demo)
    trackVideoView(videoId);
    
    // Auto play video
    setTimeout(() => {
        videoElement.play().catch(e => {
            console.log('Autoplay prevented by browser policy');
        });
    }, 500);
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('testimonialVideo');
    
    // Pause video
    video.pause();
    video.currentTime = 0;
    
    // Hide modal
    modal.style.display = 'none';
}

function likeVideo() {
    const likeBtn = event.target.closest('.video-action-btn');
    const likeCount = document.getElementById('likeCount');
    const currentLikes = parseInt(likeCount.textContent);
    
    // Toggle like state
    if (likeBtn.classList.contains('liked')) {
        likeBtn.classList.remove('liked');
        likeCount.textContent = currentLikes - 1;
        showNotification('Like removido', 'info');
    } else {
        likeBtn.classList.add('liked');
        likeCount.textContent = currentLikes + 1;
        showNotification('Obrigado pelo like! ❤️', 'success');
        
        // Add heart animation
        createHeartAnimation(likeBtn);
    }
}

function shareVideo() {
    const videoTitle = document.getElementById('videoModalTitle').textContent;
    const shareText = `Confira este depoimento incrível: ${videoTitle}`;
    const shareUrl = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: videoTitle,
            text: shareText,
            url: shareUrl
        }).then(() => {
            showNotification('Depoimento compartilhado!', 'success');
        }).catch(err => {
            console.log('Erro ao compartilhar:', err);
            fallbackShare(shareText, shareUrl);
        });
    } else {
        fallbackShare(shareText, shareUrl);
    }
}

function fallbackShare(text, url) {
    // Copy to clipboard
    const textToCopy = `${text}\n${url}`;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            showNotification('Link copiado para a área de transferência!', 'success');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Link copiado para a área de transferência!', 'success');
    }
}

function trackVideoView(videoId) {
    // Track video views (demo implementation)
    const views = JSON.parse(localStorage.getItem('videoViews') || '{}');
    views[videoId] = (views[videoId] || 0) + 1;
    localStorage.setItem('videoViews', JSON.stringify(views));
    
    console.log(`Video ${videoId} viewed. Total views:`, views[videoId]);
}

function createHeartAnimation(button) {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.cssText = `
        position: absolute;
        font-size: 1.5rem;
        pointer-events: none;
        animation: heartFloat 1s ease-out forwards;
        z-index: 1000;
    `;
    
    button.style.position = 'relative';
    button.appendChild(heart);
    
    // Add CSS animation
    if (!document.getElementById('heartAnimation')) {
        const style = document.createElement('style');
        style.id = 'heartAnimation';
        style.textContent = `
            @keyframes heartFloat {
                0% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-50px) scale(1.5);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 1000);
}

// Initialize video testimonials
function initVideoTestimonials() {
    // Add click handlers for video cards
    document.querySelectorAll('.video-testimonial-card').forEach(card => {
        card.addEventListener('click', function() {
            const videoId = this.getAttribute('onclick').match(/playVideo\('(.+?)'\)/)[1];
            playVideo(videoId);
        });
    });
    
    // Close modal when clicking outside
    document.getElementById('videoModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeVideoModal();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('videoModal');
            if (modal && modal.style.display === 'block') {
                closeVideoModal();
            }
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initVideoTestimonials();
});

// Payment System
let paymentTimer = null;
let pixTimeRemaining = 900; // 15 minutes in seconds

function proceedToPayment() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    
    // Update payment summary
    updatePaymentSummary();
    
    // Show payment step
    showStep('payment');
    
    // Show appropriate payment method
    showPaymentMethod(selectedPayment);
    
    // Start PIX timer if PIX is selected
    if (selectedPayment === 'pix') {
        startPixTimer();
    }
}

function updatePaymentSummary() {
    const service = document.getElementById('summary-service').textContent;
    const date = document.getElementById('summary-date').textContent;
    const time = document.getElementById('summary-time').textContent;
    const price = document.getElementById('summary-price').textContent;
    
    document.getElementById('payment-service').textContent = service;
    document.getElementById('payment-datetime').textContent = `${date} às ${time}`;
    
    const priceValue = parseFloat(price.replace('R$ ', '').replace(',', '.'));
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    
    document.getElementById('payment-subtotal').textContent = price;
    
    if (selectedPayment === 'pix') {
        const discount = priceValue * 0.05;
        const total = priceValue - discount;
        
        document.getElementById('payment-discount-row').style.display = 'flex';
        document.getElementById('payment-discount').textContent = `- R$ ${discount.toFixed(2).replace('.', ',')}`;
        document.getElementById('payment-total').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    } else {
        document.getElementById('payment-discount-row').style.display = 'none';
        document.getElementById('payment-total').textContent = price;
    }
}

function showPaymentMethod(method) {
    // Hide all payment sections
    document.querySelectorAll('.payment-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected payment method
    document.getElementById(`${method}-payment`).classList.add('active');
}

// PIX Payment Functions
function startPixTimer() {
    pixTimeRemaining = 900; // Reset to 15 minutes
    updatePixTimer();
    
    paymentTimer = setInterval(() => {
        pixTimeRemaining--;
        updatePixTimer();
        
        if (pixTimeRemaining <= 0) {
            clearInterval(paymentTimer);
            showNotification('Tempo para pagamento PIX expirado', 'warning');
        }
    }, 1000);
}

function updatePixTimer() {
    const minutes = Math.floor(pixTimeRemaining / 60);
    const seconds = pixTimeRemaining % 60;
    const timerElement = document.getElementById('pixTimer');
    
    if (timerElement) {
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (pixTimeRemaining <= 60) {
            timerElement.style.color = 'var(--danger-color)';
        }
    }
}

function copyPixKey() {
    const pixKey = document.getElementById('pixKey').value;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(pixKey).then(() => {
            showNotification('Chave PIX copiada!', 'success');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = pixKey;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Chave PIX copiada!', 'success');
    }
}

function simulatePixPayment() {
    // Simulate payment processing
    const statusIndicator = document.querySelector('.status-indicator');
    const simulateBtn = document.querySelector('.btn-simulate');
    
    statusIndicator.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Processando pagamento...</span>';
    statusIndicator.className = 'status-indicator processing';
    simulateBtn.disabled = true;
    simulateBtn.style.opacity = '0.5';
    
    setTimeout(() => {
        statusIndicator.innerHTML = '<i class="fas fa-check-circle"></i> <span>Pagamento confirmado!</span>';
        statusIndicator.className = 'status-indicator success';
        
        clearInterval(paymentTimer);
        
        setTimeout(() => {
            completePayment('PIX');
        }, 1500);
    }, 3000);
}

// Credit Card Functions
function initCardForm() {
    const cardNumber = document.getElementById('cardNumber');
    const cardHolder = document.getElementById('cardHolder');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCvv = document.getElementById('cardCvv');
    
    // Card number formatting and validation
    cardNumber.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
        e.target.value = value;
        
        // Update card display
        const display = document.getElementById('cardDisplay');
        if (value.length > 0) {
            display.textContent = value.padEnd(19, '•');
        } else {
            display.textContent = '•••• •••• •••• ••••';
        }
        
        // Detect card brand
        detectCardBrand(value.replace(/\s/g, ''));
    });
    
    // Card holder formatting
    cardHolder.addEventListener('input', function(e) {
        const value = e.target.value.toUpperCase();
        e.target.value = value;
        
        const display = document.getElementById('holderDisplay');
        display.textContent = value || 'NOME DO TITULAR';
    });
    
    // Expiry formatting
    cardExpiry.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
        
        const display = document.getElementById('expiryDisplay');
        display.textContent = value || 'MM/AA';
    });
    
    // CVV formatting
    cardCvv.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '');
    });
}

function detectCardBrand(number) {
    const brandIcon = document.getElementById('cardBrandIcon');
    const creditCard = document.querySelector('.credit-card');
    
    if (number.startsWith('4')) {
        brandIcon.className = 'fab fa-cc-visa';
        creditCard.style.background = 'linear-gradient(135deg, #1a1f71 0%, #0f4c75 100%)';
    } else if (number.startsWith('5') || number.startsWith('2')) {
        brandIcon.className = 'fab fa-cc-mastercard';
        creditCard.style.background = 'linear-gradient(135deg, #eb001b 0%, #f79e1b 100%)';
    } else if (number.startsWith('3')) {
        brandIcon.className = 'fab fa-cc-amex';
        creditCard.style.background = 'linear-gradient(135deg, #006fcf 0%, #0048a3 100%)';
    } else {
        brandIcon.className = 'fas fa-credit-card';
        creditCard.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
}

function processCardPayment() {
    const cardNumber = document.getElementById('cardNumber').value;
    const cardHolder = document.getElementById('cardHolder').value;
    const cardExpiry = document.getElementById('cardExpiry').value;
    const cardCvv = document.getElementById('cardCvv').value;
    
    // Basic validation
    if (!cardNumber || cardNumber.replace(/\s/g, '').length < 16) {
        showNotification('Número do cartão inválido', 'error');
        return;
    }
    
    if (!cardHolder) {
        showNotification('Nome do titular é obrigatório', 'error');
        return;
    }
    
    if (!cardExpiry || cardExpiry.length < 5) {
        showNotification('Data de validade inválida', 'error');
        return;
    }
    
    if (!cardCvv || cardCvv.length < 3) {
        showNotification('CVV inválido', 'error');
        return;
    }
    
    // Simulate payment processing
    const payBtn = document.querySelector('.btn-pay');
    payBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...';
    payBtn.disabled = true;
    
    setTimeout(() => {
        const installments = document.getElementById('installments').value;
        completePayment(`Cartão de Crédito (${installments}x)`);
    }, 3000);
}

function confirmLocalPayment() {
    completePayment('Pagamento no Local');
}

function completePayment(method) {
    // Save payment information
    const appointmentData = {
        service: document.getElementById('payment-service').textContent,
        date: document.getElementById('summary-date').textContent,
        time: document.getElementById('summary-time').textContent,
        name: document.getElementById('client-name').value,
        email: document.getElementById('client-email').value,
        phone: document.getElementById('client-phone').value,
        paymentMethod: method,
        amount: document.getElementById('payment-total').textContent,
        status: 'Confirmado',
        paymentStatus: method === 'Pagamento no Local' ? 'Pendente' : 'Pago',
        createdAt: new Date().toISOString()
    };
    
    // Save to localStorage
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments.push(appointmentData);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    // Create transaction record
    const transaction = {
        id: Date.now(),
        type: 'Consulta',
        description: appointmentData.service,
        amount: parseFloat(appointmentData.amount.replace('R$ ', '').replace(',', '.')),
        date: appointmentData.date,
        paymentMethod: method,
        status: appointmentData.paymentStatus,
        clientName: appointmentData.name,
        clientEmail: appointmentData.email
    };
    
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    transactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    // Show success message
    showStep('success');
    
    // Update success message based on payment method
    const successMessage = document.querySelector('#step-success p');
    if (method === 'Pagamento no Local') {
        successMessage.textContent = 'Sua consulta foi agendada! Lembre-se de efetuar o pagamento no dia da consulta.';
    } else {
        successMessage.textContent = 'Pagamento confirmado! Sua consulta foi agendada com sucesso.';
    }
    
    showNotification(`Agendamento confirmado com ${method}!`, 'success');
}

// Initialize payment system when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize card form
    initCardForm();
    
    // Payment method change handler
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', function() {
            updatePaymentSummary();
            showPaymentMethod(this.value);
            
            if (this.value === 'pix') {
                startPixTimer();
            } else if (paymentTimer) {
                clearInterval(paymentTimer);
            }
        });
    });
});

console.log('🚀 Site carregado com sucesso!');
