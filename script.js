document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('bx-menu', 'bx-x');
        } else {
            icon.classList.replace('bx-x', 'bx-menu');
        }
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.replace('bx-x', 'bx-menu');
        });
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Adjust for sticky navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for fade-in animations on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once animated to prevent repeating
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // Optional: Add active state to nav links based on scroll section
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Initialize Matter.js Physics Background for Hero Section
    const initPhysics = () => {
        const container = document.getElementById('home');
        if (!container || typeof Matter === 'undefined') return;

        const Engine = Matter.Engine,
              Render = Matter.Render,
              Runner = Matter.Runner,
              MouseConstraint = Matter.MouseConstraint,
              Mouse = Matter.Mouse,
              World = Matter.World,
              Bodies = Matter.Bodies;

        const engine = Engine.create();
        const world = engine.world;
        
        // Slower falling animation
        const isMobile = window.innerWidth < 768;
        engine.world.gravity.y = isMobile ? 0.3 : 0.5;

        // Render transparent canvas to capture mouse
        const render = Render.create({
            element: container,
            engine: engine,
            options: {
                width: container.clientWidth,
                height: container.clientHeight,
                background: 'transparent',
                wireframes: false,
                hasBounds: true
            }
        });
        
        render.canvas.style.position = 'absolute';
        render.canvas.style.top = '0';
        render.canvas.style.left = '0';
        render.canvas.style.zIndex = '0'; // Behind text
        
        Render.run(render);
        const runner = Runner.create();
        Runner.run(runner, engine);

        // Walls
        const wallOptions = { isStatic: true, render: { visible: false } };
        let w = container.clientWidth;
        let h = container.clientHeight;
        
        const ground = Bodies.rectangle(w / 2, h + 25, w * 2, 50, wallOptions);
        const leftWall = Bodies.rectangle(-25, h / 2, 50, h * 2, wallOptions);
        const rightWall = Bodies.rectangle(w + 25, h / 2, 50, h * 2, wallOptions);
        const ceiling = Bodies.rectangle(w / 2, -3000, w * 4, 50, wallOptions); // High ceiling
        
        World.add(world, [ground, leftWall, rightWall, ceiling]);

        // DOM Boxes setup
        const technologies = [
            { label: "HTML", icon: "bxl-html5" },
            { label: "CSS", icon: "bxl-css3" },
            { label: "JS", icon: "bxl-javascript" },
            { label: "Python", icon: "bxl-python" },
            { label: "SQL", icon: "bx-data" },
            { label: "Java", icon: "bxl-java" },
            { label: "Git", icon: "bxl-git" },
            { label: "AI", icon: "bx-brain" },
            { label: "GIS", icon: "bx-globe" },
            { label: "Linux", icon: "bxl-tux" },
            { label: "Blockchain", icon: "bx-cube-alt" },
            { label: "C", icon: "bx-code-alt" }
        ];
        const boxes = [];
        const domBoxes = [];
        
        // Responsive box size and columns
        let boxSize = 110;
        let columns = 4;
        
        if (window.innerWidth < 600) {
            boxSize = 70;
            columns = 2;
        } else if (window.innerWidth < 1024) {
            boxSize = 90;
            columns = 3;
        }

        const domWrapper = document.createElement('div');
        domWrapper.style.position = 'absolute';
        domWrapper.style.top = '0';
        domWrapper.style.left = '0';
        domWrapper.style.width = '100%';
        domWrapper.style.height = '100%';
        domWrapper.style.zIndex = '5'; // Above canvas, behind text
        domWrapper.style.pointerEvents = 'none'; // Clicks must pass to canvas
        container.appendChild(domWrapper);

        const startX = isMobile ? 
                      (w - (columns * (boxSize + 15))) / 2 : // Center on mobile
                      w - (columns * (boxSize + 4)) - (w * 0.05); // Right align on desktop

        // Create invisible obstacles for buttons on mobile so blocks don't hide them
        if (isMobile) {
            const buttons = document.querySelectorAll('.hero-buttons a');
            buttons.forEach(btn => {
                const rect = btn.getBoundingClientRect();
                const containerRect = container.getBoundingClientRect();
                
                // Add static barrier for button
                const obstacle = Bodies.rectangle(
                    rect.left - containerRect.left + rect.width / 2,
                    rect.top - containerRect.top + rect.height / 2,
                    rect.width + 10,
                    rect.height + 10,
                    { isStatic: true, render: { visible: false } }
                );
                World.add(world, obstacle);
            });
        }

        technologies.forEach((tech, i) => {
            const row = Math.floor(i / columns);
            const col = i % columns;
            
            let x, y, options;
            
            // First 10 blocks fall into perfect structured organization
            if (i < 10) {
                x = startX + (col * (boxSize + 6)); 
                y = -150 - (row * (boxSize + 150));
                options = {
                    restitution: 0.05, 
                    friction: 0.9,     
                    density: 0.05,
                    render: { visible: false } 
                };
            } else {
                // The last 2 blocks drop from higher up with chaotic, bouncy physics to "jump out" on impact
                x = startX + (col * (boxSize + 6)) + (Math.random() * 40 - 20); 
                y = -1200 - (row * 200); 
                options = {
                    restitution: 0.7, // Very bouncy!
                    friction: 0.2,     
                    density: 0.1,     // Slightly heavier for cooler impact
                    angle: Math.random() * Math.PI, // Initial rotation
                    render: { visible: false } 
                };
            }
            
            const body = Bodies.rectangle(x, y, boxSize, boxSize, options);
            boxes.push(body);

            const div = document.createElement('div');
            div.className = 'matter-box';
            div.style.width = `${boxSize}px`;
            div.style.height = `${boxSize}px`;
            div.innerHTML = `<i class='bx ${tech.icon}'></i><span>${tech.label}</span>`;
            
            domWrapper.appendChild(div);
            domBoxes.push({ body: body, elem: div });
        });

        World.add(world, boxes);

        // Mouse interaction
        const mouse = Mouse.create(render.canvas);
        const mouseConstraint = MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: { visible: false }
            }
        });
        World.add(world, mouseConstraint);
        render.mouse = mouse;

        // Allow user to scroll over the canvas natively without Matter blocking it
        mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
        mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);

        // Keep DOM elements perfectly synced to Physics engine bodies
        Matter.Events.on(engine, 'afterUpdate', () => {
            domBoxes.forEach(db => {
                const pos = db.body.position;
                const angle = db.body.angle;
                db.elem.style.transform = `translate(${pos.x}px, ${pos.y}px) rotate(${angle}rad)`;
            });
        });
        
        // Handle Browser Resize dynamically
        window.addEventListener('resize', () => {
            w = container.clientWidth;
            h = container.clientHeight;
            render.canvas.width = w;
            render.canvas.height = h;
            
            Matter.Body.setPosition(ground, Matter.Vector.create(w / 2, h + 25));
            Matter.Body.setPosition(rightWall, Matter.Vector.create(w + 25, h / 2));
        });
    };

    // Run physics
    initPhysics();
});

