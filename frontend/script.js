const API_BASE_URL = "http://localhost:5000/api/portfolio";

// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
        });
    });
}


// =========================
// LOAD PROFILE
// =========================

async function loadProfile() {
    try {
        const response = await fetch(`${API_BASE_URL}/profile`);

        if (!response.ok) {
            throw new Error("Failed to fetch profile");
        }

        const profile = await response.json();

        // Hero
        const heroName = document.getElementById("heroName");
        const heroTitle = document.getElementById("heroTitle");
        const heroBio = document.getElementById("heroBio");

        if (heroName) {
            heroName.textContent = profile.name;
        }

        if (heroTitle) {
            heroTitle.textContent = profile.title;
        }

        if (heroBio) {
            heroBio.textContent = profile.bio;
        }

        // About
        const aboutBio = document.getElementById("aboutBio");

        if (aboutBio) {
            aboutBio.textContent = profile.bio;
        }

        // GitHub
        const githubLink = document.getElementById("githubLink");

        if (githubLink && profile.github) {
            githubLink.href = profile.github;
        }

        // LinkedIn
        const linkedinLink = document.getElementById("linkedinLink");

        if (linkedinLink && profile.linkedin) {
            linkedinLink.href = profile.linkedin;
        }

        // Skills
        loadSkills(profile.skills);

    } catch (error) {
        console.error("Profile loading error:", error);
    }
}


// =========================
// LOAD SKILLS
// =========================

function loadSkills(skills) {
    const skillsContainer = document.getElementById("skillsContainer");

    if (!skillsContainer || !skills) {
        return;
    }

    skillsContainer.innerHTML = "";

    skills.forEach((skill) => {
        const skillElement = document.createElement("div");

        skillElement.className = "skill-card";

        skillElement.textContent = skill;

        skillsContainer.appendChild(skillElement);
    });
}


// =========================
// LOAD PROJECTS
// =========================

async function loadProjects() {
    const projectsContainer =
        document.getElementById("projectsContainer");

    if (!projectsContainer) {
        return;
    }

    try {
        const response =
            await fetch(`${API_BASE_URL}/projects`);

        if (!response.ok) {
            throw new Error("Failed to fetch projects");
        }

        const projects = await response.json();

        projectsContainer.innerHTML = "";

        if (projects.length === 0) {
            projectsContainer.innerHTML = `
                <p class="loading">
                    No projects available.
                </p>
            `;

            return;
        }

        projects.forEach((project, index) => {
            const projectCard = document.createElement("article");

            projectCard.className = "project-card";

            const technologies = project.technologies
                .map(
                    (technology) =>
                        `<span>${technology}</span>`
                )
                .join("");

            let links = "";

            if (project.githubUrl) {
                links += `
                    <a
                        href="${project.githubUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub ↗
                    </a>
                `;
            }

            if (project.demoUrl) {
                links += `
                    <a
                        href="${project.demoUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Live Demo ↗
                    </a>
                `;
            }

            projectCard.innerHTML = `
                <span class="project-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <span class="project-category">
                    ${project.category}
                </span>

                <h3>
                    ${project.name}
                </h3>

                <p>
                    ${project.description}
                </p>

                <div class="project-tech">
                    ${technologies}
                </div>

                ${
                    links
                        ? `
                    <div class="project-links">
                        ${links}
                    </div>
                    `
                        : ""
                }
            `;

            projectsContainer.appendChild(projectCard);
        });

    } catch (error) {
        console.error("Projects loading error:", error);

        projectsContainer.innerHTML = `
            <p class="loading">
                Unable to load projects. Please make sure the backend
                server is running.
            </p>
        `;
    }
}


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            formMessage.textContent =
                "Please fill in all fields.";

            return;
        }

        formMessage.textContent =
            "Sending message...";

        try {
            const response = await fetch(
                `${API_BASE_URL}/contact`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        message,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to send message"
                );
            }

            formMessage.textContent =
                "Message sent successfully! ❤️";

            contactForm.reset();

        } catch (error) {
            console.error(
                "Contact form error:",
                error
            );

            formMessage.textContent =
                "Contact service is not connected yet.";
        }
    });
}


// =========================
// CURRENT YEAR
// =========================

const currentYear =
    document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent =
        new Date().getFullYear();
}


// =========================
// INITIALIZE
// =========================

document.addEventListener("DOMContentLoaded", () => {
    loadProfile();
    loadProjects();
});