/* ===========================================
   NatureMark Systems - App State Management
   =========================================== */

// Current page state
let currentPage = 'home';

// Team carousel state - Start with first team member (Ali Abbas Khan)
let currentTeamMember = 0;

// Active client testimonial state
let activeClientIndex = 0;

/**
 * Navigate to a page
 * @param {string} page - Page name to navigate to
 */
function navigateTo(page) {
    currentPage = page;
    render();
    window.scrollTo(0, 0);
}

/**
 * Get current page
 * @returns {string} Current page name
 */
function getCurrentPage() {
    return currentPage;
}

/**
 * Set current team member index
 * @param {number} index - Team member index
 */
function setCurrentTeamMember(index) {
    currentTeamMember = index;
}

/**
 * Get current team member index
 * @returns {number} Current team member index
 */
function getCurrentTeamMember() {
    return currentTeamMember;
}

/**
 * Set active client index for testimonial
 * @param {number} index - Client index
 */
function setActiveClient(index) {
    activeClientIndex = index;
}

/**
 * Get active client index
 * @returns {number} Active client index
 */
function getActiveClient() {
    return activeClientIndex;
}

/**
 * Navigate to previous client testimonial
 */
function prevTestimonial() {
    activeClientIndex = (activeClientIndex - 1 + clientsData.length) % clientsData.length;
    updateTestimonialDisplay();
}

/**
 * Navigate to next client testimonial
 */
function nextTestimonial() {
    activeClientIndex = (activeClientIndex + 1) % clientsData.length;
    updateTestimonialDisplay();
}

/**
 * Select a specific client and show their testimonial
 * @param {number} index - Client index
 */
function selectClient(index) {
    activeClientIndex = index;
    updateTestimonialDisplay();
}

/**
 * Update the testimonial display without full page re-render
 */
function updateTestimonialDisplay() {
    const client = clientsData[activeClientIndex];
    
    // Update testimonial content
    const testimonialImage = document.getElementById('testimonial-image');
    const testimonialText = document.getElementById('testimonial-text');
    const testimonialPerson = document.getElementById('testimonial-person');
    
    if (testimonialImage) {
        testimonialImage.innerHTML = `
            <img src="${client.image}" alt="${client.name}" class="img-cover" 
                 onerror="this.parentElement.classList.add('illustration')">
        `;
        testimonialImage.classList.remove('illustration');
    }
    
    if (testimonialText) {
        testimonialText.innerHTML = `<p>"${client.testimonial}"</p>`;
    }
    
    if (testimonialPerson) {
        testimonialPerson.innerHTML = `
            <strong>${client.person}</strong>
            <span>${client.role}, ${client.name}</span>
        `;
    }
    
    // Update active client highlight
    document.querySelectorAll('.client-logo').forEach((logo, index) => {
        if (index === activeClientIndex) {
            logo.classList.add('active');
        } else {
            logo.classList.remove('active');
        }
    });
}