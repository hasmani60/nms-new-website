/* ===========================================
   NatureMark Systems - Products Page
   =========================================== */

/**
 * Render Products listing page
 * @returns {string} HTML string for products page
 */
function ProductsPage() {
    return `
        ${Header()}
        
        <!-- Products Hero -->
        <section class="products-hero">
            <h1>Our Products</h1>
            <p class="hero-subtitle">Smart solutions for a sustainable future</p>
        </section>

        <!-- Products Listing -->
        <section class="products-listing">
            <!-- Sustain360 -->
            <div class="product-listing-card">
                <div class="product-listing-image">
                    <img src="images/sustain360-preview.svg" alt="Sustain360" class="img-cover" 
                         onerror="this.parentElement.classList.add('illustration')">
                </div>
                <div class="product-listing-info">
                    <span class="product-badge">Carbon Intelligence</span>
                    <h2>Sustain360</h2>
                    <p class="tagline">Enterprise Carbon Intelligence Platform</p>
                    <p class="description">
                        A comprehensive platform that helps organizations measure, monitor, and manage 
                        their greenhouse gas emissions across all operations and supply chains.
                    </p>
                    <ul class="product-features">
                        <li>Complete Scope 1, 2 & 3 emissions tracking</li>
                        <li>AI-powered analytics and insights</li>
                        <li>Automated ESG reporting</li>
                        <li>Net Zero pathway planning</li>
                    </ul>
                    <a href="#" onclick="navigateTo('sustain360'); return false;" class="btn btn-primary">Learn More →</a>
                </div>
            </div>

            <!-- ArborTag -->
            <div class="product-listing-card reverse">
                <div class="product-listing-image">
                    <img src="images/arbortag-preview.png" alt="ArborTag" class="img-cover" 
                         onerror="this.parentElement.classList.add('illustration')">
                </div>
                <div class="product-listing-info">
                    <span class="product-badge">Tree Monitoring</span>
                    <h2>ArborTag</h2>
                    <p class="tagline">Measure. Monitor. Sustain</p>
                    <p class="description">
                        An innovative tree measurement and monitoring solution using computer vision 
                        and AI to accurately track plantation health and carbon sequestration.
                    </p>
                    <ul class="product-features">
                        <li>Smartphone-based tree measurement</li>
                        <li>ArUco marker technology</li>
                        <li>Geo-tagging & tracking</li>
                        <li>Carbon sequestration calculation</li>
                    </ul>
                    <a href="#" onclick="navigateTo('arbortag'); return false;" class="btn btn-primary">Learn More →</a>
                </div>
            </div>
        </section>

        <!-- Products CTA -->
        <section class="products-cta">
            <h2>Ready to Start Your Sustainability Journey?</h2>
            <p>Contact us today to learn how our products can help your organization achieve its environmental goals.</p>
            <a href="#" onclick="navigateTo('contact'); return false;" class="btn btn-primary">Get in Touch</a>
        </section>

        ${Footer()}
    `;
}
