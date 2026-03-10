document.addEventListener('DOMContentLoaded', () => {

    // --- Data Structure ---
    // Stores all content for the portfolio website. This is the single source of truth.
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
                    techStack: ["HTML", "CSS", "JavaScript"],
                    githubLink: "https://github.com/ranveer-codex/portfolio-website" // Direct link for own project
                },
                {
                    title: "To-Do List Web App",
                    description: "A task management application that allows users to add, delete, and mark tasks as completed. Tasks are saved using browser localStorage.",
                    techStack: ["HTML", "CSS", "JavaScript"],
                    githubLink: null // Placeholder; will be dynamically fetched/filled if on GitHub
                },
                {
                    title: "Password Generator",
                    description: "A web tool that generates secure passwords based on selected criteria such as length, numbers, and special characters.",
                    techStack: ["HTML", "CSS", "JavaScript"],
                    githubLink: null // Placeholder
                },
                {
                    title: "Python System Information Tool",
                    description: "A Python script that displays system information such as operating system, CPU cores, and memory usage.",
                    techStack: ["Python"],
                    githubLink: null // Placeholder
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
    // Cache references to frequently used DOM elements for performance.
    const navbarContainer = document.getElementById('navbar');
    const heroSection = document.getElementById('hero');
    const aboutSection = document.getElementById('about');
    const skillsSection = document.getElementById('skills');
    const experienceSection = document.getElementById('experience');
    const projectsSection = document.getElementById('projects');
    const contactSection = document.getElementById('contact');
    const footerContainer = document.getElementById('footer');
    const themeToggleButton = document.getElementById('theme-toggle');
    const body = document.body; // Reference to the body element for theme switching

    // --- Theme Toggle Functionality ---
    const themeIcon = themeToggleButton.querySelector('i');
    // Retrieve theme preference from localStorage, default to 'dark' if not set.
    const currentTheme = localStorage.getItem('theme') || 'dark'; 

    // Apply the stored or default theme when the page loads.
    if (currentTheme === 'light') {
        body.classList.add('light-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        // Ensure dark mode class is applied if it's the default or stored theme.
        body.classList.add('dark-mode'); 
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }

    // Event listener for the theme toggle button to switch themes.
    themeToggleButton.addEventListener('click', () => {
        body.classList.toggle('light-mode'); // Toggle the class on the body
        
        const isLightMode = body.classList.contains('light-mode'); // Check if light mode is now active
        
        // Update the icon and store the new theme preference in localStorage.
        if (isLightMode) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    });

    // --- Rendering Functions ---

    /**
     * Renders the navigation bar dynamically.
     * Populates the #navbar element with the developer's name and navigation links.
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
     * Renders the hero section.
     * Displays the developer's name, role, a short introduction, and social/portfolio links.
     */
    function renderHero() {
        heroSection.innerHTML = `
            <div class="container">
                <div class="hero-content">
                    <h1>Hello, I'm ${portfolioData.developer.name}</h1>
                    <p class="title">${portfolioData.developer.role}</p>
                    <p>${portfolioData.about.description.split('.')[0]}.</p> <!-- Use the first sentence of the about description -->
                    <div class="hero-links">
                        <a href="${portfolioData.developer.links.github}" class="btn" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href="${portfolioData.developer.links.linkedin}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Renders the about section.
     * Displays the detailed 'about me' description.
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
     * Renders the skills section.
     * Organizes skills into categories and displays them as interactive cards.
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
     * Renders the experience section.
     * Displays each job/internship with title, company, and a list of responsibilities.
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
     * Fetches user's GitHub repositories using the GitHub API and renders the projects section.
     * It tries to match fetched repositories with projects defined in portfolioData.
     * If API fetch fails or projects aren't found, it falls back to displaying projects from portfolioData.
     */
    async function renderProjects() {
        const githubUsername = 'ranveer-codex'; // Hardcoded username for fetching repositories
        const githubApiUrl = `https://api.github.com/users/${githubUsername}/repos`;
        
        let projectsToDisplay = []; // Array to hold all projects to be displayed

        try {
            // Fetch repositories from GitHub API
            const response = await fetch(githubApiUrl);
            if (!response.ok) {
                console.error(`GitHub API fetch failed with status: ${response.status}`);
                // Throw an error to trigger the fallback mechanism
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const allRepos = await response.json(); // Parse the JSON response

            // Process repositories fetched from GitHub API
            const fetchedProjects = allRepos
                .map(repo => {
                    // Try to find a matching project in portfolioData
                    // Match based on title or if the repo's URL matches an explicit githubLink in data
                    const dataProject = portfolioData.projects.items.find(p => 
                        p.title.toLowerCase() === repo.name.replace(/-/g, ' ').toLowerCase() || // Match title (cleaned)
                        (p.githubLink && p.githubLink.endsWith(repo.full_name)) // Match if explicit githubLink is provided
                    );
                    
                    // Return project details, prioritizing dataProject's info if found, otherwise using repo's info
                    return {
                        title: dataProject ? dataProject.title : repo.name.replace(/-/g, ' '), // Clean up repo name if no data match
                        description: dataProject ? dataProject.description : repo.description || "No description available.",
                        // Use tech stack from data if available, else infer from repo language (basic)
                        techStack: dataProject ? dataProject.techStack : repo.language ? [repo.language] : [],
                        githubLink: repo.html_url // Use the repository's URL
                    };
                })
                // Filter to include only projects that are relevant:
                // 1. Projects explicitly defined in portfolioData (with a githubLink or matching title).
                // 2. The 'portfolio-website' repo itself is always included.
                .filter(project => {
                    // Check if the project exists in portfolioData's items (either by title or githubLink)
                    const isInPortfolioData = portfolioData.projects.items.some(p => 
                        p.title === project.title || 
                        (p.githubLink && p.githubLink.endsWith(repo.full_name))
                    );
                    // Include if it's in our data, OR if its title is 'Portfolio Website' (common case for one's own portfolio)
                    return isInPortfolioData || project.title.toLowerCase() === 'portfolio website';
                });

            // Identify projects from portfolioData that were NOT found via GitHub API.
            // These could be local scripts, private repos, or projects not yet pushed.
            const projectsFromDataOnly = portfolioData.projects.items.filter(dataProject => {
                // If a project has no githubLink and wasn't matched by fetchedProjects, include it.
                if (!dataProject.githubLink && !fetchedProjects.some(fp => fp.title === dataProject.title)) {
                    return true;
                }
                // If a project has a githubLink, ensure it's not already represented in fetchedProjects.
                if (dataProject.githubLink && !fetchedProjects.some(fp => fp.githubLink === dataProject.githubLink)) {
                     return true;
                }
                return false;
            });

            // Combine projects fetched from GitHub API with projects defined only in data.
            projectsToDisplay = [...fetchedProjects, ...projectsFromDataOnly];

        } catch (error) {
            console.error("Failed to fetch GitHub repositories. Displaying projects from data only.", error);
            // Fallback: If API fetch fails, use projects directly from portfolioData.
            projectsToDisplay = portfolioData.projects.items;
        }

        // Generate HTML for project cards using the combined list of projects.
        const projectCardsHtml = projectsToDisplay.map(project => `
            <div class="card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="tech-stack">
                    ${project.techStack.map(tech => `<span>${tech}</span>`).join('')}
                </div>
                ${project.githubLink ? `<a href="${project.githubLink}" class="btn-link" target="_blank" rel="noopener noreferrer">GitHub</a>` : ''}
            </div>
        `).join('');

        // Update the projects section with the generated HTML.
        projectsSection.innerHTML = `
            <div class="container">
                <h2>${portfolioData.projects.title}</h2>
                <div class="project-cards">
                    ${projectCardsHtml}
                </div>
            </div>
        `;
    }

    /**
     * Renders the contact section.
     * Displays contact description and links to email and LinkedIn.
     */
    function renderContact() {
        contactSection.innerHTML = `
            <div class="container">
                <h2>${portfolioData.contact.title}</h2>
                <p>${portfolioData.contact.description}</p>
                <div class="contact-links">
                    <a href="mailto:${portfolioData.contact.links.email}" class="btn-link">Email</a>
                    <a href="${portfolioData.contact.links.linkedin}" class="btn-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
            </div>
        `;
    }

    /**
     * Renders the footer.
     * Displays copyright information.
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
     * Initializes smooth scrolling for navigation links.
     * When a navigation link is clicked, it smoothly scrolls the page to the target section.
     */
    function initSmoothScrolling() {
        // Select all anchor links within the navigation list.
        const navLinks = document.querySelectorAll('nav ul li a');

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault(); // Prevent the default anchor jump behavior.
                const targetId = this.getAttribute('href').substring(1); // Get the ID of the target section by removing '#'.
                const targetElement = document.getElementById(targetId); // Find the target element in the DOM.

                // If the target element exists, scroll to it smoothly.
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth', // Enable smooth scrolling animation.
                        block: 'start' // Align the top of the element to the top of the viewport.
                    });
                }
            });
        });
    }

    // --- Animations ---
    /**
     * Initializes Intersection Observer for fade-in animations on elements.
     * Elements with the 'fade-in' class are animated when they become visible in the viewport.
     */
    function initAnimations() {
        // Select all elements that should animate: sections, cards, skill categories, experience items.
        const elementsToAnimate = document.querySelectorAll('section[id], .card, .skill-category, .experience-item'); 

        // Observer options: trigger the animation when at least 10% of the element is visible.
        const observerOptions = {
            root: null, // Use the viewport as the reference area.
            rootMargin: '0px', // No margin around the root.
            threshold: 0.1 // The observer fires when 10% of the target element is visible.
        };

        // Create an Intersection Observer instance to watch for elements entering the viewport.
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // Check if the entry is intersecting the viewport and does not already have the 'fade-in' class.
                if (entry.isIntersecting && !entry.target.classList.contains('fade-in')) {
                    entry.target.classList.add('fade-in'); // Add the 'fade-in' class to trigger the CSS animation.
                    // Optional: If animations should only occur once, uncomment the line below.
                    // observer.unobserve(entry.target); 
                }
            });
        }, observerOptions);

        // Observe each selected element.
        elementsToAnimate.forEach(element => {
            observer.observe(element);
        });
    }

    // --- Initialization ---
    // Execute all rendering and setup functions once the DOM is fully loaded.
    renderNavbar();
    renderHero();
    renderAbout();
    renderSkills();
    renderExperience();
    renderProjects(); // This is an async function and needs to complete before animations might rely on its content.
    renderContact();
    renderFooter();

    initSmoothScrolling(); // Set up smooth scrolling for navigation.
    initAnimations();     // Set up animations for elements.

    // A small delay is used here to ensure all elements are rendered and styled
    // before applying final body classes. This can help prevent CSS flashes and ensures
    // theme transitions are smooth.
    setTimeout(() => {
        // Apply the 'light-mode' class if it's the selected theme, otherwise ensure 'dark-mode' is applied.
        if (localStorage.getItem('theme') === 'light') {
            body.classList.add('light-mode');
        } else {
            body.classList.add('dark-mode'); // Explicitly add 'dark-mode' class for initial CSS styling.
        }
        body.classList.add('loaded'); // Signal that the page is ready and fully loaded.
    }, 100); 
});
