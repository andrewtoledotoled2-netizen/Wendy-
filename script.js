let currentPage = 1;
const totalPages = 6;

function showPage(pageNumber) {
    // Ocultar todas las páginas
    for (let i = 1; i <= totalPages; i++) {
        const page = document.getElementById(`page${i}`);
        if (page) {
            page.classList.add('hidden');
            page.classList.remove('slide-out');
        }
    }
    
    // Mostrar la página actual
    const targetPage = document.getElementById(`page${pageNumber}`);
    if (targetPage) {
        setTimeout(() => {
            targetPage.classList.remove('hidden');
        }, 300);
    }
    
    currentPage = pageNumber;
}

function nextPage() {
    if (currentPage < totalPages) {
        const currentPageElement = document.getElementById(`page${currentPage}`);
        currentPageElement.classList.add('slide-out');
        
        setTimeout(() => {
            showPage(currentPage + 1);
        }, 400);
    }
}

function prevPage() {
    if (currentPage > 1) {
        const currentPageElement = document.getElementById(`page${currentPage}`);
        currentPageElement.classList.add('slide-out');
        
        setTimeout(() => {
            showPage(currentPage - 1);
        }, 400);
    }
}

function restartJourney() {
    const currentPageElement = document.getElementById(`page${currentPage}`);
    currentPageElement.classList.add('slide-out');
    
    setTimeout(() => {
        showPage(1);
    }, 400);
}

// Inicializar la primera página
document.addEventListener('DOMContentLoaded', function() {
    showPage(1);
    
    // Agregar efectos de hover a los botones
    const buttons = document.querySelectorAll('.next-btn, .prev-btn, .restart-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Agregar efectos de click a las imágenes
    const images = document.querySelectorAll('.romantic-image');
    images.forEach(image => {
        image.addEventListener('click', function() {
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);
        });
    });
    
    // Navegación con teclado
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextPage();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevPage();
        } else if (e.key === 'Home') {
            e.preventDefault();
            restartJourney();
        }
    });
    
    // Crear más corazones flotantes dinámicamente
    function createFloatingHeart() {
        const heartsContainer = document.querySelector('.hearts-animation');
        if (heartsContainer) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 8000);
        }
    }
    
    // Crear corazones flotantes cada 3 segundos
    setInterval(createFloatingHeart, 3000);
});

// Función para agregar efectos de partículas al hacer click
function createClickEffect(e) {
    const colors = ['#e74c3c', '#f39c12', '#e91e63', '#9b59b6'];
    
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 6;
        const velocity = 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let x = e.clientX;
        let y = e.clientY;
        let opacity = 1;
        
        const animate = () => {
            x += vx * 0.02;
            y += vy * 0.02;
            opacity -= 0.02;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                document.body.removeChild(particle);
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// Agregar efectos de click a toda la página
document.addEventListener('click', createClickEffect);

