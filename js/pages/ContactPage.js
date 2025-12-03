/* ===========================================
   NatureMark Systems - Contact Page
   =========================================== */

/**
 * Render Contact page
 * @returns {string} HTML string for contact page
 */
function ContactPage() {
    return `
        ${Header()}
        
        <!-- Contact Hero -->
        <section class="contact-hero">
            <div class="contact-info">
                <p class="contact-info-label">Contact Us</p>
                <h1>Connect With Us</h1>
                <p class="subtitle">Initiate Your ESG Excellence Journey</p>
                
                <ul class="contact-features">
                    ${contactFeatures.map(feature => `
                        <li>
                            <span class="check">✓</span>
                            ${feature}
                        </li>
                    `).join('')}
                </ul>

                ${renderFAQSection(faqData)}
            </div>

            <div class="contact-form-container">
                <p>Fill out the form and a sales or support expert will be in touch right away.</p>
                
                <form>
                    <div class="form-row">
                        <div class="form-group">
                            <label>First Name<span class="required">*</span></label>
                            <input type="text" placeholder="Enter your first name here">
                        </div>
                        <div class="form-group">
                            <label>Last Name<span class="required">*</span></label>
                            <input type="text" placeholder="Enter your last name here">
                        </div>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label>Company Name<span class="required">*</span></label>
                        <input type="text" placeholder="Enter your company name here">
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label>Company Email<span class="required">*</span></label>
                        <input type="email" placeholder="Enter your company email here">
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label>Phone Number<span class="required">*</span></label>
                        <input type="tel" placeholder="Enter your phone number here">
                    </div>

                    <div class="checkbox-group">
                        <label>How can we help you be more sustainable?</label>
                        ${contactCheckboxes.map(checkbox => `
                            <div class="checkbox-item">
                                <input type="checkbox" id="${checkbox.id}">
                                <span>${checkbox.label}</span>
                            </div>
                        `).join('')}
                    </div>

                    <button type="submit" class="submit-btn">Submit</button>
                </form>
            </div>
        </section>

        <!-- More Ways to Connect -->
        <section class="more-ways-section">
            <h2>More ways to <span>connect</span></h2>
            <div class="more-ways-grid">
                <div class="way-card">
                    <div class="way-card-image">
                        <img src="images/connect-partner.jpg" alt="Partner" class="img-cover" onerror="this.style.display='none'">
                    </div>
                    <div class="way-card-content">
                        <p class="way-card-label">Partner</p>
                        <h3>Become a partner?</h3>
                        <p>Join our industry leading partners program to give your clients access to our #1 Global Growth Platform™.</p>
                        <a href="#" class="way-card-link">Join now →</a>
                    </div>
                </div>
                <div class="way-card">
                    <div class="way-card-image">
                        <img src="images/connect-press.jpg" alt="Press & Media" class="img-cover" onerror="this.style.display='none'">
                    </div>
                    <div class="way-card-content">
                        <p class="way-card-label">Press & Media</p>
                        <h3>Connect with our Team</h3>
                        <p>Join industry leading partners program to give clients access to Global Growth Platform.</p>
                        <a href="#" class="way-card-link">Join now →</a>
                    </div>
                </div>
                <div class="way-card">
                    <div class="way-card-image">
                        <img src="images/connect-social.jpg" alt="Social" class="img-cover" onerror="this.style.display='none'">
                    </div>
                    <div class="way-card-content">
                        <p class="way-card-label">Social</p>
                        <h3>Follow our feeds</h3>
                        <p>Join our industry leading partners program to give your clients access to our #1 Global Growth Platform™.</p>
                        <a href="#" class="way-card-link">Follow →</a>
                    </div>
                </div>
            </div>
        </section>

        ${Footer()}
    `;
}
