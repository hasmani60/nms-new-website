/* ===========================================
   NatureMark Systems - App State Management
   =========================================== */

// Current page state
let currentPage = 'home';

// Team carousel state
let currentTeamMember = 0;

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
