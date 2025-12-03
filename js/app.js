/* ===========================================
   NatureMark Systems - Main Application
   =========================================== */

/**
 * Main render function - routes to appropriate page
 */
function render() {
    const app = document.getElementById('app');
    const page = getCurrentPage();
    
    switch(page) {
        case 'home':
            app.innerHTML = HomePage();
            break;
        case 'about':
            app.innerHTML = AboutPage();
            // Initialize team carousel after DOM update
            setTimeout(updateTeamCarousel, 0);
            break;
        case 'products':
            app.innerHTML = ProductsPage();
            break;
        case 'sustain360':
            app.innerHTML = Sustain360Page();
            break;
        case 'arbortag':
            app.innerHTML = ArborTagPage();
            break;
        case 'contact':
            app.innerHTML = ContactPage();
            break;
        default:
            app.innerHTML = HomePage();
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    render();
});

// If DOM is already loaded, render immediately
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    render();
}
