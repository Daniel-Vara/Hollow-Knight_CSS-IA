
document.addEventListener('DOMContentLoaded', function() {

    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    
    const hero = document.querySelector('.hero');
    const heroGlows = document.querySelectorAll('.hero-glow');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            heroGlows.forEach(glow => {
                glow.style.transform = `translate(${scrolled * 0.5}px, ${scrolled * 0.3}px)`;
            });
        }
    });

  
    const cards = document.querySelectorAll('.card');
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

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const glow = this.querySelector('.card-glow');
            if (glow) {
                glow.style.left = x + 'px';
                glow.style.top = y + 'px';
            }
        });

        card.addEventListener('mouseleave', function() {
            const glow = this.querySelector('.card-glow');
            if (glow) {
                glow.style.left = 'auto';
                glow.style.top = 'auto';
            }
        });
    });

    
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const mensagem = document.getElementById('mensagem').value;

            if (nome && email && mensagem) {
                // Simular envio
                const button = this.querySelector('.btn-submit');
                const originalText = button.querySelector('.btn-text').textContent;
                
                button.disabled = true;
                button.querySelector('.btn-text').textContent = 'Enviando...';

                setTimeout(() => {
                    button.querySelector('.btn-text').textContent = 'Enviado! ✓';
                    setTimeout(() => {
                        button.querySelector('.btn-text').textContent = originalText;
                        button.disabled = false;
                        this.reset();
                    }, 2000);
                }, 1000);
            }
        });
    }

   
    const title = document.querySelector('.hero h1');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        let index = 0;

        function typeText() {
            if (index < text.length) {
                title.textContent += text.charAt(index);
                index++;
                setTimeout(typeText, 100);
            }
        }

       
        setTimeout(typeText, 500);
    }

   
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.8)';
        } else {
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.5)';
        }
    });

   
    const footerLink = document.querySelector('.footer-link');
    if (footerLink) {
        footerLink.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });

        footerLink.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }

    
    const elementsToAnimate = document.querySelectorAll('.container p, .inventory-intro p, .about-text p');
    elementsToAnimate.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s forwards`;
    });
});


const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);