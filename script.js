document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Menú Móvil
    const burger = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav-links');

    if(burger){
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    // 2. Animación Scroll Reveal (Aparecer al hacer scroll)
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);

    // 3. Animación de Contadores (Sólo se activa cuando son visibles)
    const statsSection = document.querySelector('.stats');
    const counters = document.querySelectorAll('.stat-number');
    let started = false; // Flag para asegurar que solo corra una vez

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // duración en ms
            const increment = target / (duration / 16); // 60fps

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    };

    // Observador para disparar contadores
    if(statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !started) {
                startCounters();
                started = true;
            }
        });
        observer.observe(statsSection);
    }
});