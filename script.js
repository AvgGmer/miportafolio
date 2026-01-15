// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Navegación responsive
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Cambiar estilo de navegación al hacer scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Sistema de pestañas para la sección Lunata
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remover clase active de todos los botones y contenidos
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Agregar clase active al botón clickeado y su contenido correspondiente
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Cargar imágenes reales para Lunata (15 diseños + 4 rotulaciones)
    loadLunataImages();
    
    // Cargar miniaturas reales para SHECHO TV
    loadShechoThumbnails();
    
    // Modal para imágenes
    const imageModal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const imageCaption = document.querySelector('.image-caption');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    function openModal(imageSrc, caption) {
        modalImage.src = imageSrc;
        modalImage.alt = caption;
        imageCaption.textContent = caption;
        imageModal.classList.add('active');
    }
    
    // Cerrar modal
    closeModalButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            imageModal.classList.remove('active');
        });
    });
    
    // Cerrar modal al hacer clic fuera del contenido
    window.addEventListener('click', function(e) {
        if (e.target === imageModal) {
            imageModal.classList.remove('active');
        }
    });
    
    // Animaciones al hacer scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animar al hacer scroll
    document.querySelectorAll('.section-title, .about-content, .gallery-item, .thumbnail, .video-wrapper, .app-content').forEach(el => {
        observer.observe(el);
    });
    
    // Efecto de escritura para el título principal
    const heroTitle = document.querySelector('.hero-title');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    // Iniciar efecto de escritura después de un breve retraso
    setTimeout(typeWriter, 500);
    
    // Funciones para cargar imágenes
    function loadLunataImages() {
        const disenosGallery = document.getElementById('disenos-gallery');
        const rotulacionGallery = document.getElementById('rotulacion-gallery');
        
        // Cargar 15 imágenes de diseños
        for (let i = 1; i <= 15; i++) {
            const imgNumber = i.toString().padStart(2, '0');
            const galleryItem = createGalleryItem(
                `images/lunata/disenos/${imgNumber}.jpeg`,
                `Diseño para redes sociales ${i}`,
                'Diseños Lunata'
            );
            disenosGallery.appendChild(galleryItem);
        }
        
        // Cargar 4 imágenes de rotulación
        for (let i = 1; i <= 4; i++) {
            const imgNumber = i.toString().padStart(2, '0');
            const galleryItem = createGalleryItem(
                `images/lunata/rotulacion/${imgNumber}.jpg`,
                `Rotulación comercial ${i}`,
                'Rotulación Lunata'
            );
            rotulacionGallery.appendChild(galleryItem);
        }
    }
    
    function loadShechoThumbnails() {
        const thumbnailsContainer = document.getElementById('thumbnails-container');
        
        // Cargar 2 miniaturas de SHECHO TV
        for (let i = 1; i <= 2; i++) {
            const thumbnail = document.createElement('div');
            thumbnail.className = 'thumbnail';
            
            const img = document.createElement('img');
            img.src = `images/shecho-tv/thumbnail-0${i}.png`;
            img.alt = `Thumbnail para video ${i} - SHECHO TV`;
            img.loading = 'lazy';
            
            img.addEventListener('click', function() {
                openModal(this.src, this.alt);
            });
            
            thumbnail.appendChild(img);
            thumbnailsContainer.appendChild(thumbnail);
        }
    }
    
    function createGalleryItem(src, title, category) {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = src;
        img.alt = `${title} - ${category}`;
        img.loading = 'lazy';
        
        img.addEventListener('click', function() {
            openModal(this.src, this.alt);
        });
        
        galleryItem.appendChild(img);
        return galleryItem;
    }
});