 // Main JavaScript for 3D effects and interactions
        document.addEventListener('DOMContentLoaded', function () {
            // Initialize loading screen
            setTimeout(() => {
                document.querySelector('.loading-screen').classList.add('hidden');
            }, 1500);

            // Theme toggle functionality
            const themeBtn = document.getElementById('theme-btn');
            themeBtn.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                document.body.classList.toggle('light-mode');

                const icon = themeBtn.querySelector('i');
                if (document.body.classList.contains('light-mode')) {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                }
            });

            // Mobile menu toggle
            const menuToggle = document.getElementById('menu-toggle');
            const navMenu = document.querySelector('.nav-menu');

            menuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                menuToggle.classList.toggle('active');
            });

            // Close mobile menu when clicking a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    menuToggle.classList.remove('active');
                });
            });

            // Tilt effect for cards
            const tiltElements = document.querySelectorAll('[data-tilt]');

            tiltElements.forEach(element => {
                element.addEventListener('mousemove', (e) => {
                    const rect = element.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;

                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    const rotateY = ((x - centerX) / centerX) * 5;
                    const rotateX = ((centerY - y) / centerY) * 5;

                    element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
                });

                element.addEventListener('mouseleave', () => {
                    element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
                });
            });

            // Form validation
            const contactForm = document.getElementById('contact-form');
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            const nameValidation = document.getElementById('name-validation');
            const emailValidation = document.getElementById('email-validation');
            const messageValidation = document.getElementById('message-validation');

            // Real-time validation functions
            function validateName(value) {
                if (value.length >= 2) {
                    nameValidation.textContent = 'Name is valid';
                    nameValidation.className = 'validation-message success';
                } else if (value.length > 0) {
                    nameValidation.textContent = 'Name must be at least 2 characters';
                    nameValidation.className = 'validation-message error';
                } else {
                    nameValidation.textContent = '';
                    nameValidation.className = 'validation-message';
                }
            }

            function validateEmail(value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (emailRegex.test(value)) {
                    emailValidation.textContent = 'Email is valid';
                    emailValidation.className = 'validation-message success';
                } else if (value.length > 0) {
                    emailValidation.textContent = 'Please enter a valid email address';
                    emailValidation.className = 'validation-message error';
                } else {
                    emailValidation.textContent = '';
                    emailValidation.className = 'validation-message';
                }
            }

            function validateMessage(value) {
                if (value.length >= 10) {
                    messageValidation.textContent = 'Message is valid';
                    messageValidation.className = 'validation-message success';
                } else if (value.length > 0) {
                    messageValidation.textContent = 'Message must be at least 10 characters';
                    messageValidation.className = 'validation-message error';
                } else {
                    messageValidation.textContent = '';
                    messageValidation.className = 'validation-message';
                }
            }

            // Add event listeners for real-time validation
            nameInput.addEventListener('input', (e) => validateName(e.target.value));
            emailInput.addEventListener('input', (e) => validateEmail(e.target.value));
            messageInput.addEventListener('input', (e) => validateMessage(e.target.value));

            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();

                // Simple validation
                const name = nameInput.value;
                const email = emailInput.value;
                const message = messageInput.value;

                if (name && email && message) {
                    // Show success message
                    const submitBtn = contactForm.querySelector('button[type="submit"]');
                    const originalText = submitBtn.querySelector('span').textContent;
                    const originalIcon = submitBtn.querySelector('i').className;

                    submitBtn.querySelector('span').textContent = 'Message Sent!';
                    submitBtn.querySelector('i').className = 'fas fa-check';
                    submitBtn.disabled = true;

                    // Reset form
                    contactForm.reset();

                    // Clear validation messages
                    nameValidation.textContent = '';
                    nameValidation.className = 'validation-message';
                    emailValidation.textContent = '';
                    emailValidation.className = 'validation-message';
                    messageValidation.textContent = '';
                    messageValidation.className = 'validation-message';

                    // Reset button after 3 seconds
                    setTimeout(() => {
                        submitBtn.querySelector('span').textContent = originalText;
                        submitBtn.querySelector('i').className = originalIcon;
                        submitBtn.disabled = false;
                    }, 3000);
                }
            });

            // Scroll animations
            gsap.registerPlugin(ScrollTrigger);

            // Animate elements on scroll
            document.querySelectorAll('[data-scroll]').forEach(element => {
                gsap.from(element, {
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    },
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out'
                });
            });

            // Animate service cards on scroll
            gsap.from('.service-card', {
                scrollTrigger: {
                    trigger: '.services-grid',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                },
                y: 60,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out'
            });

            // Floating animation for hero cards
            const floatingCards = document.querySelectorAll('.floating-card');
            floatingCards.forEach((card, index) => {
                gsap.to(card, {
                    y: 20,
                    duration: 2,
                    repeat: -1,
                    yoyo: true,
                    ease: 'power1.inOut',
                    delay: index * 0.2
                });
            });

            // Cube rotation
            const cube = document.querySelector('.cube');
            if (cube) {
                gsap.to(cube, {
                    rotationY: 360,
                    rotationX: 20,
                    duration: 20,
                    repeat: -1,
                    ease: 'none'
                });
            }

            // Parallax effect for hero background
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const heroCanvas = document.getElementById('hero-canvas');
                if (heroCanvas) {
                    heroCanvas.style.transform = `translateY(${scrolled * 0.5}px)`;
                }
            });

            // Simple Three.js background for hero section
            const initThreeJSBackground = () => {
                const canvas = document.getElementById('hero-canvas');
                if (!canvas) return;

                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
                const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

                renderer.setSize(canvas.clientWidth, canvas.clientHeight);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

                // Create floating geometric shapes
                const geometry = new THREE.IcosahedronGeometry(1, 0);
                const material = new THREE.MeshStandardMaterial({
                    color: document.body.classList.contains('dark-mode') ? 0x4a6cf7 : 0x3a86ff,
                    metalness: 0.7,
                    roughness: 0.2,
                    emissive: document.body.classList.contains('dark-mode') ? 0x1a237e : 0xbbdefb,
                    emissiveIntensity: 0.2
                });

                const shapes = [];
                const shapeCount = 8;

                for (let i = 0; i < shapeCount; i++) {
                    const shape = new THREE.Mesh(geometry, material);
                    shape.position.x = (Math.random() - 0.5) * 20;
                    shape.position.y = (Math.random() - 0.5) * 15;
                    shape.position.z = (Math.random() - 0.5) * 10;
                    shape.scale.setScalar(Math.random() * 0.5 + 0.3);
                    shapes.push(shape);
                    scene.add(shape);
                }

                // Add lights
                const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
                scene.add(ambientLight);

                const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
                directionalLight.position.set(5, 5, 5);
                scene.add(directionalLight);

                camera.position.z = 15;

                // Animation loop
                const animate = () => {
                    requestAnimationFrame(animate);

                    shapes.forEach((shape, index) => {
                        shape.rotation.x += 0.005;
                        shape.rotation.y += 0.007;

                        // Float up and down
                        shape.position.y += Math.sin(Date.now() * 0.001 + index) * 0.005;
                    });

                    renderer.render(scene, camera);
                };

                animate();

                // Handle resize
                window.addEventListener('resize', () => {
                    camera.aspect = canvas.clientWidth / canvas.clientHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
                });
            };

            // Initialize Three.js after a short delay
            setTimeout(initThreeJSBackground, 500);

            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();

                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;

                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Update active nav link on scroll
            window.addEventListener('scroll', () => {
                const sections = document.querySelectorAll('section');
                const navLinks = document.querySelectorAll('.nav-link');

                let current = '';

                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;

                    if (scrollY >= sectionTop - 100) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            });
        });