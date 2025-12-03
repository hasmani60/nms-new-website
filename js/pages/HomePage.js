/* ===========================================
   NatureMark Systems - Home Page
   =========================================== */

/**
 * Render Home page
 * @returns {string} HTML string for home page
 */
function HomePage() {
    const activeClient = clientsData[getActiveClient()];
    
    return `
        ${Header()}
        
        <!-- Hero Section -->
        <section class="hero-section" style="background-image: url('images/hero-bg.png');">
            <div class="hero-content">
                <h1>Innovation for a Sustainable Future</h1>
                <p>We provide eco-friendly engineering solutions for sustainable solutions</p>
                <div class="hero-buttons">
                    <a href="#" class="btn btn-outline">Work With Us</a>
                    <a href="#" class="btn btn-white">Go Net Zero</a>
                </div>
            </div>
        </section>

        <!-- About Section -->
        <section class="about-section">
            <h2 class="section-title">About Us</h2>
            <div class="about-content">
                <div class="about-text">
                    <h3>NatureMark Systems</h3>
                    <p>At NMS, we combine AI, IoT, and smart data analytics to help companies achieve ESG compliance, reduce carbon footprints, and transform environmental impact into a competitive advantage.</p>
                    <a href="https://www.youtube.com/@NatureMarkSystems" target="_blank" rel="noopener noreferrer" class="watch-video" style="text-decoration: none; color: inherit;">
                        <div class="play-btn">
                            ${playIconSVG}
                        </div>
                        <span>Find out how our company was founded and grow. <strong>Watch video.</strong></span>
                    </a>
                </div>
                <div class="about-image" style="width: 450px; height: 450px; border-radius: 8px; overflow: hidden;">
                    <img src="images/about-illustration.svg" alt="About NatureMark" class="img-contain" 
                         onerror="this.parentElement.innerHTML='<div class=\\'illustration\\' style=\\'width:100%;height:100%\\'><span>about-illustration.svg</span></div>'">
                </div>
            </div>
        </section>

        <!-- Accreditations Section -->
        <section class="accreditations-section">
            <h2>Our Accreditations</h2>
            <p>Our accreditations reinforce our commitment to standards-aligned sustainability, trusted environmental data, and rigorous methodologies assuring clients reliable, transparent, and compliance-ready solutions backed by proven expertise.</p>
            <div class="accreditation-logos">
                <div class="accreditation-logo">
                    <img src="images/logo-iiswbm.svg" alt="IISWBM" onerror="this.parentElement.innerHTML='<span>IISWBM</span>'">
                </div>
                <div class="accreditation-logo">
                    <img src="images/logo-cii.svg" alt="CII" onerror="this.parentElement.innerHTML='<span>CII</span>'">
                </div>
            </div>
        </section>

        <!-- Products Section -->
        <section class="products-section">
            <h2 class="section-title">Our Products</h2>
            <div class="products-grid">
                <!-- Sustain360 Card -->
                <div class="product-card">
                    <div class="product-image" style="position: relative;">
                        <img src="images/product-sustain360.jpg" alt="Sustain360" class="img-cover" onerror="this.style.display='none'">
                        <a href="https://www.youtube.com/@NatureMarkSystems" target="_blank" rel="noopener noreferrer" 
                           class="video-play-btn" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-decoration: none;">
                            ${playIconWhiteSVG}
                        </a>
                    </div>
                    <div class="product-info">
                        <h3>Sustain360</h3>
                        <p>Enterprise Carbon Intelligence Platform</p>
                        <a href="#" onclick="navigateTo('sustain360'); return false;" class="explore-btn">Explore More →</a>
                    </div>
                </div>
                
                <!-- ArborTag Card -->
                <div class="product-card">
                    <div class="product-image" style="background: #2D6A4F; position: relative;">
                        <img src="images/product-arbortag.jpg" alt="ArborTag" class="img-cover" onerror="this.style.display='none'">
                        <a href="https://youtu.be/p0iGDVh6q2o?si=XZzmMNdQMCYyyffT" target="_blank" rel="noopener noreferrer" 
                           class="video-play-btn" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-decoration: none;">
                            ${playIconWhiteSVG}
                        </a>
                    </div>
                    <div class="product-info">
                        <h3>ArborTag</h3>
                        <p>Measure. Monitor. Sustain</p>
                        <a href="#" onclick="navigateTo('arbortag'); return false;" class="explore-btn">Explore More →</a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section class="testimonials-section">
            <div class="testimonial-container">
                <div class="testimonial-image" id="testimonial-image">
                    <img src="${activeClient.image}" alt="${activeClient.name}" class="img-cover" 
                         onerror="this.parentElement.classList.add('illustration')">
                </div>
                <div class="testimonial-content">
                    <div class="quote-icon">"</div>
                    <div class="testimonial-text" id="testimonial-text">
                        <p>"${activeClient.testimonial}"</p>
                    </div>
                    <div class="testimonial-person" id="testimonial-person">
                        <strong>${activeClient.person}</strong>
                        <span>${activeClient.role}, ${activeClient.name}</span>
                    </div>
                </div>
            </div>
            <div class="testimonial-nav">
                <div class="nav-arrow prev" onclick="prevTestimonial()">←</div>
                <div class="nav-arrow next" onclick="nextTestimonial()">→</div>
            </div>
        </section>

        <!-- Clients Section -->
        <section class="clients-section">
            <h2>Our Clients</h2>
            <p class="clients-subtitle">Click on a client to see their testimonial</p>
            <div class="clients-grid">
                ${clientsData.map((client, index) => `
                    <div class="client-logo ${index === getActiveClient() ? 'active' : ''}" 
                         onclick="selectClient(${index})" 
                         title="${client.name}">
                        <img src="${client.logo}" alt="${client.name}" onerror="this.parentElement.innerHTML='<span>${client.name}</span>'">
                    </div>
                `).join('')}
            </div>
        </section>

        ${Footer()}
    `;
}