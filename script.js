const menuToggle = document.getElementById("menu-toggle");
const navigationMenu = document.getElementById("navigation-menu");

function toggleMenu() {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    navigationMenu.hidden = isExpanded;
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
}

menuToggle.addEventListener("click", toggleMenu);
toggleMenu();
menuToggle.hidden = false;

const projectFilters = document.getElementById("project-filters");
const projects = document.querySelectorAll(".project");
const lightbox = document.getElementById("project-lightbox");
const lightboxImage = document.getElementById("lightbox-image");

function filterProjects(category) {
    projects.forEach((project) => {
        project.hidden = category !== "all" && project.dataset.category !== category;
    });
    projectFilters.querySelectorAll("button").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    });
}

projectFilters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (button && projectFilters.contains(button)) {
        filterProjects(button.dataset.filter);
    }
});
projectFilters.hidden = false;

projects.forEach((project) => {
    const link = project.querySelector("a");
    const image = link.querySelector("img");
    link.addEventListener("click", (event) => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }
        event.preventDefault();
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
    });
});

document.getElementById("close-lightbox").addEventListener("click", () => lightbox.close());

const contactForm = document.getElementById("contact-form");
const contactFields = contactForm.querySelectorAll("input, textarea");

function validateContactField(field) {
    let error = "";
    if (!field.value.trim()) {
        error = `Please enter your ${field.name}.`;
    } else if (field.validity.typeMismatch) {
        error = "Please enter a valid email address.";
    }

    field.setAttribute("aria-invalid", String(Boolean(error)));
    document.getElementById(`${field.id}-error`).textContent = error;
    return !error;
}

contactFields.forEach((field) => {
    field.addEventListener("input", () => validateContactField(field));
    field.addEventListener("blur", () => validateContactField(field));
});

contactForm.addEventListener("submit", (event) => {
    let firstInvalid = null;
    contactFields.forEach((field) => {
        if (!validateContactField(field) && !firstInvalid) {
            firstInvalid = field;
        }
    });
    if (firstInvalid) {
        event.preventDefault();
        firstInvalid.focus();
    }
});
contactForm.noValidate = true;