/* ===========================================
   NatureMark Systems - Footer Component
   =========================================== */

/**
 * Render Footer component
 * @returns {string} HTML string for footer
 */
function Footer() {
    return `
        <footer class="footer">
            <div class="footer-content">
                <div class="footer-column">
                    <h4>Navigation</h4>
                    <ul>
                        <li><a href="#" onclick="navigateTo('home'); return false;">Home</a></li>
                        <li><a href="#" onclick="navigateTo('products'); return false;">Services</a></li>
                        <li><a href="#" onclick="navigateTo('contact'); return false;">Connect With Us</a></li>
                        <li><a href="#" onclick="navigateTo('about'); return false;">About Us</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h4>Services</h4>
                    <ul>
                        <li><a href="#">ESG Reporting</a></li>
                        <li><a href="#">GHG Reporting</a></li>
                        <li><a href="#">Carbon Credit</a></li>
                        <li>
                            <a href="#" onclick="navigateTo('sustain360'); return false;">
                                Sustain360 <span class="beta-badge">Beta</span>
                            </a>
                        </li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h4>Legal</h4>
                    <ul>
                        <li><a href="#">Term of Services</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h4>Contact</h4>
                    <ul>
                        <li><a href="mailto:naturemarksystems@gmail.com">naturemarksystems@gmail.com</a></li>
                        <li><a href="tel:+919833363372">+91 9833363372</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-links-external" style="padding: 20px 0; border-top: 1px solid rgba(255, 255, 255, 0.2); margin-top: 20px; text-align: center;">
                <a href="https://carbondesk-live.vercel.app/" target="_blank" rel="noopener noreferrer" 
                   style="color: #40916C; font-weight: 500; text-decoration: none; display: inline-flex; align-items: center; gap: 8px;">
                    Try Sustain360 Beta Platform →
                </a>
            </div>
            <div class="footer-bottom">
                <span class="footer-copyright">© 2025 All Rights Reserved.</span>
                <div class="footer-brand">
                    ${footerLogoSVG}
                </div>
            </div>
        </footer>
    `;
}