/* ==========================================
   IGLESIA ESPERANZA VIVA - JAVASCRIPT
   ========================================== */

// Variables globales
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// ==========================================
// MENÚ MÓVIL
// ==========================================
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Cerrar menú al hacer click fuera
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ==========================================
// SCROLL SUAVE CON OFFSET PARA NAVBAR
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#inicio') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80; // Altura de la navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ==========================================
// FORMULARIO DE PETICIONES DE ORACIÓN
// ==========================================
const prayerForm = document.getElementById('prayer-form');
const prayerSuccess = document.getElementById('prayer-success');

if (prayerForm) {
    prayerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obtener datos del formulario
        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            reason: formData.get('reason'),
            phone: formData.get('phone'),
            date: new Date().toLocaleDateString('es-ES'),
            time: new Date().toLocaleTimeString('es-ES')
        };

        // Guardar en localStorage
        let prayers = JSON.parse(localStorage.getItem('prayers')) || [];
        prayers.push(data);
        localStorage.setItem('prayers', JSON.stringify(prayers));

        // Mostrar mensaje de éxito
        prayerForm.style.display = 'none';
        prayerSuccess.style.display = 'flex';

        // Resetear y mostrar formulario nuevamente después de 3 segundos
        setTimeout(() => {
            prayerForm.reset();
            prayerForm.style.display = 'flex';
            prayerSuccess.style.display = 'none';
        }, 3000);

        // Enviar por WhatsApp (opcional)
        const message = `Nueva petición de oración:\n\nNombre: ${data.name}\nMotivo: ${data.reason}\n${data.phone ? `Teléfono: ${data.phone}` : ''}`;
        console.log('Petición de oración registrada:', data);
    });
}

// ==========================================
// FORMULARIO DE CONTACTO
// ==========================================
const contactForm = document.getElementById('contact-form');
const contactSuccess = document.getElementById('contact-success');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obtener datos del formulario
        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            date: new Date().toLocaleDateString('es-ES'),
            time: new Date().toLocaleTimeString('es-ES')
        };

        // Guardar en localStorage
        let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
        contacts.push(data);
        localStorage.setItem('contacts', JSON.stringify(contacts));

        // Mostrar mensaje de éxito
        contactForm.style.display = 'none';
        contactSuccess.style.display = 'flex';

        // Resetear y mostrar formulario nuevamente después de 3 segundos
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'flex';
            contactSuccess.style.display = 'none';
        }, 3000);

        // Simulación de envío de correo
        console.log('Formulario de contacto enviado:', data);
        
        // En un proyecto real, aquí se enviaría a un servidor backend
        // fetch('/api/send-email', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // });
    });
}

// ==========================================
// ANIMACIÓN DE ELEMENTOS AL SCROLL
// ========================================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Animar tarjetas y elementos cuando se hacen visibles
document.querySelectorAll('.schedule-card, .ministry-card, .event-card, .sermon-card, .testimony-card, .gallery-item').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// ==========================================
// ANIMACIÓN DE CONTADOR (si es necesario)
// =========================================
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// ==========================================
// SMOOTH NAVBAR ANIMATION ON SCROLL
// ==========================================
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Agregar sombra al scroll
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ==========================================
// VALIDACIÓN DE FORMULARIOS
// ==========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]{7,}$/;
    return re.test(phone);
}

// ==========================================
// FILTRADO DE EVENTOS (opcional)
// ==========================================
function filterEvents(month) {
    const events = document.querySelectorAll('.event-card');
    events.forEach(event => {
        const eventMonth = event.querySelector('.event-month').textContent;
        if (eventMonth === month || month === 'ALL') {
            event.style.display = 'flex';
            setTimeout(() => {
                event.style.animation = 'fadeInUp 0.5s ease forwards';
            }, 0);
        } else {
            event.style.display = 'none';
        }
    });
}

// ==========================================
// BÚSQUEDA DE MINISTERIOS (opcional)
// ==========================================
function searchMinistries(keyword) {
    const cards = document.querySelectorAll('.ministry-card');
    keyword = keyword.toLowerCase();
    
    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(keyword) || description.includes(keyword)) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
}

// ==========================================
// INTEGRACIÓN CON WHATSAPP
// ==========================================
function sendWhatsAppMessage(message) {
    const phoneNumber = '573001234567'; // Cambiar por el número real
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

// ==========================================
// COMPARTIR EN REDES SOCIALES
// ==========================================
function shareOnSocialMedia(platform, url = window.location.href, title = document.title) {
    const shareUrl = `${url} - ${title}`;
    
    switch(platform) {
        case 'facebook':
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
            break;
        case 'twitter':
            window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
            break;
        case 'whatsapp':
            window.open(`https://wa.me/?text=${encodeURIComponent(shareUrl)}`, '_blank');
            break;
        case 'instagram':
            alert('Para compartir en Instagram, abre la aplicación manualmente');
            break;
    }
}

// ==========================================
// GALERÍA INTERACTIVA (LIGHTBOX SIMPLE)
// ==========================================
function openLightbox(imageSrc) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        cursor: pointer;
    `;
    
    const img = document.createElement('img');
    img.src = imageSrc;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 10px;
    `;
    
    lightbox.appendChild(img);
    lightbox.addEventListener('click', () => lightbox.remove());
    document.body.appendChild(lightbox);
}

// ==========================================
// SCROLL A TOP BUTTON
// ==========================================
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, rgb(184, 130, 75), rgb(212, 165, 116));
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 99;
    transition: all 0.3s ease;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'scale(1.1)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'scale(1)';
});

// ==========================================
// LOADING ANIMATION
// ==========================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Iglesia Esperanza Viva - Sitio Web Cargado Correctamente');
    
    // Verificar datos guardados en localStorage
    const prayers = JSON.parse(localStorage.getItem('prayers')) || [];
    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    
    console.log(`Peticiones de oración registradas: ${prayers.length}`);
    console.log(`Contactos recibidos: ${contacts.length}`);
});

// ==========================================
// NOTIFICACIONES PUSH (para navegadores que lo soportan)
// ==========================================
function requestNotificationPermission() {
    if ('Notification' in window) {
        if (Notification.permission === 'granted') {
            showNotification('¡Bienvenido a Iglesia Esperanza Viva!', 'Un lugar para crecer en la fe y encontrar esperanza.');
        } else if (Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    showNotification('¡Bienvenido a Iglesia Esperanza Viva!', 'Un lugar para crecer en la fe y encontrar esperanza.');
                }
            });
        }
    }
}

function showNotification(title, message) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
            body: message,
            icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2245%22 fill=%22%23B8824B%22/><path d=%22M 50 30 L 60 50 L 80 50 L 65 62 L 72 85 L 50 72 L 28 85 L 35 62 L 20 50 L 40 50 Z%22 fill=%22%23FFD700%22/></svg>'
        });
    }
}

// Solicitar permiso de notificaciones cuando se carga la página
// requestNotificationPermission(); // Comentado para no ser intrusivo

// ==========================================
// MONITOREO DE RENDIMIENTO
// ==========================================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perf = window.performance.timing;
            const pageLoadTime = perf.loadEventEnd - perf.navigationStart;
            console.log('Tiempo de carga total: ' + pageLoadTime + 'ms');
        }, 0);
    });
}

// ==========================================
// MODO OSCURO (opcional)
// ==========================================
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Restaurar preferencia de modo oscuro
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ==========================================
// ACCESO A INFORMACIÓN EN CONSOLA PARA DESARROLLADORES
// ==========================================
window.iglesia = {
    getPrayers: () => JSON.parse(localStorage.getItem('prayers')) || [],
    getContacts: () => JSON.parse(localStorage.getItem('contacts')) || [],
    clearData: () => {
        localStorage.removeItem('prayers');
        localStorage.removeItem('contacts');
        console.log('Datos borrados correctamente');
    },
    exportData: () => {
        const data = {
            prayers: JSON.parse(localStorage.getItem('prayers')) || [],
            contacts: JSON.parse(localStorage.getItem('contacts')) || []
        };
        console.log(JSON.stringify(data, null, 2));
        return data;
    }
};

console.log('Para acceder a datos guardados, usa: iglesia.getPrayers() o iglesia.getContacts()');
console.log('Para exportar todos los datos, usa: iglesia.exportData()');
console.log('Para borrar datos, usa: iglesia.clearData()');
