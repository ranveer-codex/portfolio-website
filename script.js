document.addEventListener('DOMContentLoaded', () => {

    // --- Data Structure ---
    // Stores all content for the portfolio website.
    const portfolioData = {
        developer: {
            name: "Ranveer Thakur",
            location: "Indore, Madhya Pradesh, India",
            role: "BCA Student | Entry-Level IT Enthusiast | Learning Programming & Systems",
            links: {
                linkedin: "https://www.linkedin.com/in/ranveerhere",
                github: "https://github.com/ranveer-codex",
                email: "ranveerthakur1889@gmail.com"
            }
        },
        about: {
            title: "About Me",
            description: "I am a Bachelor of Computer Applications (BCA) student with a strong interest in technology, programming, and IT systems. I enjoy building small software projects and learning how systems and networks work. I have internship experience working with enterprise CRM systems in a logistics environment and I am currently improving my programming and system skills through hands-on projects and continuous learning. My goal is to gain real-world experience in the IT industry while developing strong technical and problem-solving abilities."
        },
        skills: {
            title: "Skills",
            categories: [
                {
                    name: "Programming",
                    items: ["C / C++", "Python (basic)", "JavaScript (basic)", "HTML", "CSS"]
                },
                {
                    name: "IT & Systems",
                    items: ["Networking fundamentals (TCP/IP basics)", "DNS and DHCP concepts", "Windows system troubleshooting", "System configuration basics"]
                },
                {
                    name: "Tools",
                    items: ["Git and GitHub", "Microsoft Office (Word, Excel, PowerPoint)", "CRM systems", "Internet and email tools"]
                }
            ]
        },
        experience: {
            title: "Experience",
            items: [
                {
                    title: "CRM Tool Intern",
                    company: "DTDC (Money Shots Courier Ltd.)",
                    responsibilities: [
                        "Worked with enterprise CRM software to manage shipment and operational data",
                        "Maintained accurate digital records and supported issue tracking",
                        "Assisted in resolving delivery-related operational queries",
                        "Followed structured workflows requiring accuracy and attention to detail"
                    ]
                },
                {
                    title: "Freelance Short-Form Video Editor",
                    company: "Self-Employed",
                    responsibilities: [
                        "Edited social media videos for Instagram Reels and YouTube Shorts",
                        "Collaborated with content creators to deliver projects on time",
                        "Used modern editing workflows and digital tools"
                    ]
                }
            ]
        },
        projects: {
            title: "Projects",
            items: [
                {
                    title: "Portfolio Website",
                    description: "A personal developer portfolio website showcasing skills, experience, and projects.",
                    techStack: ["HTML", "CSS", "JavaScript"]
                },
                {
                    title: "To-Do List Web App",
                    description: "A task management application that allows users to add, delete, and mark tasks as completed. Tasks are saved using browser localStorage.",
                    techStack: ["HTML", "CSS", "JavaScript"]
                },
                {
                    title: "Password Generator",
                    description: "A web tool that generates secure passwords based on selected criteria such as length, numbers, and special characters.",
                    techStack: ["HTML", "CSS", "JavaScript"]
                },
                {
                    title: "Python System Information Tool",
                    description: "A Python script that displays system information such as operating system, CPU cores, and memory usage.",
                    techStack: ["Python"]
                }
            ]
        },
        contact: {
            title: "Contact",
            description: "Let's connect! Reach out for opportunities or collaborations.",
            links: {
                email: "ranveerthakur1889@gmail.com",
                linkedin: "https://www.linkedin.com/in/ranveerhere"
            }
        }
    };

    // --- DOM Element References ---
    // Get references to the main sections in index.html that will be populated by JS.
    const navbarContainer = document.getElementById('navbar');
    const heroSection = document.getElementById('hero');
    const aboutSection = document.getElementById('about');
    const skillsSection = document.getElementById('skills');
    const experienceSection = document.getElementById('experience');
    const projectsSection = document.getElementById('projects');
    const contactSection = document.getElementById('contact');
    const footerContainer = document.getElementById('footer');

    // --- Rendering Functions ---

    /**
     * Renders the navigation bar.
     */
    function renderNavbar() {
        navbarContainer.innerHTML = `
            <div class="container">
                <div class="nav-brand">${portfolioData.developer.name}</div>
                <ul>
                    <li><a href="#hero">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#experience">Experience</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>
        `;
    }

    /**
     * Renders the hero section with developer's name, role, and a brief intro.
     */
    function renderHero() {
        heroSection.innerHTML = `
            <div class="container">
                <div class="hero-content">
                    <h1>Hello, I'm ${portfolioData.developer.name}</h1>
                    <p class="title">${portfolioData.developer.role}</p>
                    <p>${portfolioData.about.description.split('. ')[0]}.</p> <!-- Use first sentence of about for intro -->
                    <div class="hero-links">
                        <a href="${portfolioData.developer.links.github}" class="btn" target="_blank">GitHub</a>
                        <a href="${portfolioData.developer.links.linkedin}" class="btn btn-secondary" target="_blank">LinkedIn</a>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Renders the about section.
     */
    function renderAbout() {
        aboutSection.innerHTML = `
            <div class="container">
                <h2>${portfolioData.about.title}</h2>
                <p>${portfolioData.about.description}</p>
            </div>
        `;
    }

    /**
     * Renders the skills section, organizing skills by category.
     */
    function renderSkills() {
        const categoriesHtml = portfolioData.skills.categories.map(category => `
            <div class="skill-category">
                <h3>${category.name}</h3>
                <div class="skill-items">
                    ${category.items.map(item => `<span>${item}</span>`).join('')}
                </div>
            </div>
        `).join('');

        skillsSection.innerHTML = `
            <div class="container">
                <h2>${portfolioData.skills.title}</h2>
                <div class="skills-categories">
                    ${categoriesHtml}
                </div>
            </div>
        `;
    }

    /**
     * Renders the experience section with job details and responsibilities.
     */
    function renderExperience() {
        const experienceItemsHtml = portfolioData.experience.items.map(item => `
            <div class="experience-item">
                <h3>${item.title}</h3>
                <p class="company-title">${item.company}</p>
                <ul>
                    ${item.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                </ul>
            </div>
        `).join('');

        experienceSection.innerHTML = `
            <div class="container">
                <h2>${portfolioData.experience.title}</h2>
                <div class="experience-list">
                    ${experienceItemsHtml}
                </div>
            </div>
        `;
    }

    /**
     * Renders the projects section with project details and tech stack.
     */
    function renderProjects() {
        const projectCardsHtml = portfolioData.projects.items.map(project => `
            <div class="card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="tech-stack">
                    ${project.techStack.map(tech => `<span>${tech}</span>`).join('')}
                </div>
                <!-- Link to GitHub if available, otherwise hide or show placeholder -->
                <a href="#" class="btn-link" target="_blank">GitHub</a> 
            </div>
        `).join('');

        projectsSection.innerHTML = `
            <div class="container">
                <h2>${portfolioData.projects.title}</h2>
                <div class="project-cards">
                    ${projectCardsHtml}
                </div>
            </div>
        `;
        // Note: GitHub links are placeholders (href="#"). You'll need to add actual URLs to portfolioData.projects.items if they exist.
    }

    /**
     * Renders the contact section with links to email and LinkedIn.
     */
    function renderContact() {
        contactSection.innerHTML = `
            <div class="container">
                <h2>${portfolioData.contact.title}</h2>
                <p>${portfolioData.contact.description}</p>
                <div class="contact-links">
                    <a href="mailto:${portfolioData.contact.links.email}" class="btn-link">Email</a>
                    <a href="${portfolioData.contact.links.linkedin}" class="btn-link" target="_blank">LinkedIn</a>
                </div>
            </div>
        `;
    }

    /**
     * Renders the footer.
     */
    function renderFooter() {
        footerContainer.innerHTML = `
            <div class="container">
                <p>&copy; ${new Date().getFullYear()} ${portfolioData.developer.name}. All rights reserved.</p>
            </div>
        `;
    }

    // --- Smooth Scrolling ---
    /**
     * Adds smooth scrolling functionality to navigation links.
     */
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('nav ul li a'); // Target links within the dynamically rendered nav

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1); // Remove '#'
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // --- Animations ---
    /**
     * Initializes Intersection Observer for fade-in animations on sections.
     */
    function initAnimations() {
        const sectionsToAnimate = document.querySelectorAll('section[id]'); // Select all main sections

        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1 // Trigger when 10% of the section is visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // Add the 'fade-in' class when the section intersects the viewport.
                // Check if it's intersecting and doesn't already have the class to prevent re-animation.
                if (entry.isIntersecting && !entry.target.classList.contains('fade-in')) {
                    entry.target.classList.add('fade-in');
                    // Optional: Stop observing after animation if you want it to happen only once.
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        sectionsToAnimate.forEach(section => {
            // Observe each section. Initial styling (opacity: 0) and transition
            // are handled by CSS, and JavaScript adds the 'fade-in' class.
            observer.observe(section);
        });
    }

    // --- Initialization ---
    // Call all rendering functions and setup functions when the DOM is ready.
    renderNavbar();
    renderHero();
    renderAbout();
    renderSkills();
    renderExperience();
    renderProjects();
    renderContact();
    renderFooter();

    initSmoothScrolling();
    initAnimations();

    // Small delay to ensure elements are fully rendered before potential body class adjustments
    // This is good practice if you have body-level animations or transitions.
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});
