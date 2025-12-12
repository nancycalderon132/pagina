// banamex-responsive.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Banamex Responsive - Cargado');
    
    // ========== CONTROL DEL MENÚ MÓVIL ==========
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-navigation');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('active');
            
            // Bloquear scroll cuando el menú está abierto
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });
        
        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', function(event) {
            if (menuToggle && mainNav) {
                if (!menuToggle.contains(event.target) && !mainNav.contains(event.target)) {
                    menuToggle.setAttribute('aria-expanded', 'false');
                    mainNav.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
        
        // Cerrar menú con Escape
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && mainNav.classList.contains('active')) {
                menuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
                menuToggle.focus();
            }
        });
        
        // Cerrar menú al hacer clic en enlaces
        const navLinks = document.querySelectorAll('.main-navigation a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.setAttribute('aria-expanded', 'false');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // ========== CALCULADORA DE CRÉDITO ==========
    const loanAmountSlider = document.getElementById('loan-amount');
    const amountValue = document.getElementById('amount-value');
    const loanTermSelect = document.getElementById('loan-term');
    const monthlyPayment = document.getElementById('monthly-payment');
    const calculateBtn = document.getElementById('calculate-btn');
    
    if (loanAmountSlider && amountValue && loanTermSelect && monthlyPayment) {
        console.log('Calculadora cargada');
        
        // Formatear número como moneda mexicana
        const formatCurrency = (amount) => {
            return new Intl.NumberFormat('es-MX', {
                style: 'decimal',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            }).format(amount);
        };
        
        // Calcular pago mensual
        const calculateMonthlyPayment = () => {
            const amount = parseInt(loanAmountSlider.value);
            const term = parseInt(loanTermSelect.value);
            const interestRate = 0.12; // 12% anual
            const monthlyRate = interestRate / 12;
            
            if (amount <= 0 || term <= 0) return 0;
            
            const payment = amount * monthlyRate * Math.pow(1 + monthlyRate, term) / 
                           (Math.pow(1 + monthlyRate, term) - 1);
            
            return Math.round(payment);
        };
        
        // Actualizar display del slider
        const updateAmountDisplay = () => {
            const amount = parseInt(loanAmountSlider.value);
            amountValue.textContent = formatCurrency(amount);
            monthlyPayment.textContent = `$${formatCurrency(calculateMonthlyPayment())} MXN`;
            
            // Actualizar el fondo del slider para mostrar progreso
            const percent = ((amount - loanAmountSlider.min) / (loanAmountSlider.max - loanAmountSlider.min)) * 100;
            loanAmountSlider.style.background = `linear-gradient(to right, var(--banamex-red) 0%, var(--banamex-red) ${percent}%, #e0e0e0 ${percent}%, #e0e0e0 100%)`;
        };
        
        // Event listeners
        loanAmountSlider.addEventListener('input', updateAmountDisplay);
        loanTermSelect.addEventListener('change', updateAmountDisplay);
        
        // Botón de cálculo
        if (calculateBtn) {
            calculateBtn.addEventListener('click', function() {
                const amount = parseInt(loanAmountSlider.value);
                const term = parseInt(loanTermSelect.value);
                const payment = calculateMonthlyPayment();
                
                alert(`Solicitud de crédito:\n\nMonto: $${formatCurrency(amount)} MXN\nPlazo: ${term} meses\nPago mensual estimado: $${formatCurrency(payment)} MXN\n\nSerás redirigido al formulario de solicitud.`);
                
                // En un caso real, redirigiría al formulario
                // window.location.href = '#solicitud-credito';
            });
        }
        
        // Inicializar
        updateAmountDisplay();
    }
    
    // ========== BANNER DE SEGURIDAD ==========
    const closeSecurityBtn = document.querySelector('.close-security');
    const securityBanner = document.querySelector('.security-banner');
    
    if (closeSecurityBtn && securityBanner) {
        closeSecurityBtn.addEventListener('click', function() {
            securityBanner.style.opacity = '0';
            securityBanner.style.height = '0';
            securityBanner.style.padding = '0';
            securityBanner.style.overflow = 'hidden';
            securityBanner.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                securityBanner.style.display = 'none';
            }, 300);
            
            // Guardar en localStorage para no mostrar nuevamente en esta sesión
            sessionStorage.setItem('securityBannerClosed', 'true');
        });
        
        // Verificar si ya fue cerrado en esta sesión
        if (sessionStorage.getItem('securityBannerClosed') === 'true') {
            securityBanner.style.display = 'none';
        }
    }
    
    // ========== BOTÓN DE CHAT ==========
    const chatBtn = document.getElementById('chat-btn');
    if (chatBtn) {
        chatBtn.addEventListener('click', function() {
            alert('El servicio de chat en línea se abrirá en una nueva ventana. Nuestros agentes están disponibles 24/7 para ayudarte.');
            
            // En un caso real, abriría el sistema de chat
            // window.open('#chat-sistema', '_blank');
        });
    }
    
    // ========== LAZY LOADING PARA IMÁGENES ==========
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                    }
                    
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.1
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ========== MEJORAR ACCESIBILIDAD DE FORMULARIOS ==========
    const formInputs = document.querySelectorAll('input, select, textarea');
    
    formInputs.forEach(input => {
        // Agregar IDs únicos si no los tienen
        if (!input.id && input.name) {
            input.id = `input-${input.name}-${Math.random().toString(36).substr(2, 9)}`;
        }
        
        // Crear label si no existe
        if (!document.querySelector(`label[for="${input.id}"]`) && input.id) {
            const label = document.createElement('label');
            label.htmlFor = input.id;
            label.textContent = input.placeholder || input.name;
            label.style.cssText = 'position: absolute; left: -9999px;';
            input.parentNode.insertBefore(label, input);
        }
        
        // Mejorar focus visible
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // ========== DETECTAR CAMBIOS EN ORIENTACIÓN ==========
    window.addEventListener('orientationchange', function() {
        // Recargar cálculos de layout si es necesario
        if (window.innerWidth >= 768 && mainNav) {
            mainNav.classList.remove('active');
            if (menuToggle) {
                menuToggle.setAttribute('aria-expanded', 'false');
            }
            document.body.style.overflow = '';
        }
        
        // Forzar redibujado para algunos navegadores
        setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 100);
    });
    
    // ========== VALIDACIÓN DE FORMULARIOS ==========
    const calculatorForm = document.getElementById('loan-calculator');
    if (calculatorForm) {
        calculatorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const amount = parseInt(loanAmountSlider.value);
            const term = parseInt(loanTermSelect.value);
            
            if (amount < 10000) {
                alert('El monto mínimo del crédito es de $10,000 MXN');
                loanAmountSlider.focus();
                return false;
            }
            
            if (amount > 500000) {
                alert('El monto máximo del crédito es de $500,000 MXN');
                loanAmountSlider.focus();
                return false;
            }
            
            // Validación exitosa - proceder con solicitud
            console.log('Formulario válido:', { amount, term });
            return true;
        });
    }
    
    // ========== ANIMACIONES SUAVES ==========
    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    console.log('Script Banamex completamente cargado');
});