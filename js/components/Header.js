/* ===========================================
   NatureMark Systems - Header Component
   =========================================== */

/**
 * Render Header component
 * @returns {string} HTML string for header
 */
function Header() {
    const page = getCurrentPage();
    
    return `
        <header class="header">
            <div class="logo">
                <div class="logo-icon">${logoSVG}</div>
            </div>
            <nav>
                <ul class="nav-menu">
                    <li>
                        <a href="#" onclick="navigateTo('home'); return false;" 
                           class="${page === 'home' ? 'active' : ''}">Home</a>
                    </li>
                    <li>
                        <a href="#" onclick="navigateTo('about'); return false;" 
                           class="${page === 'about' ? 'active' : ''}">About Us</a>
                    </li>
                    <li>
                        <a href="#" onclick="navigateTo('products'); return false;" 
                           class="${page === 'products' || page === 'sustain360' || page === 'arbortag' ? 'active' : ''}">Products</a>
                    </li>
                    <li>
                        <a href="#" onclick="navigateTo('contact'); return false;" 
                           class="${page === 'contact' ? 'active' : ''}">Contact</a>
                    </li>
                </ul>
            </nav>
        </header>
    `;
}
