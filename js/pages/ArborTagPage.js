/* ===========================================
   NatureMark Systems - ArborTag Page
   =========================================== */

/**
 * Scroll to a specific section on the ArborTag page
 * @param {string} sectionId - The ID of the section to scroll to
 * @param {number} navIndex - The index of the nav item to activate
 */
function scrollToArborTagSection(sectionId, navIndex) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerOffset = 80;
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
        
        // Update active nav item
        updateArborTagNavActive(navIndex);
    }
}

/**
 * Update active state of navigation items
 * @param {number} activeIndex - Index of the active nav item
 */
function updateArborTagNavActive(activeIndex) {
    const navItems = document.querySelectorAll('.section-nav li');
    navItems.forEach((item, index) => {
        if (index === activeIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

/**
 * Initialize scroll spy for section navigation on ArborTag page
 */
function initArborTagScrollSpy() {
    const sections = [
        'arbortag-what-we-do', 
        'arbortag-problem', 
        'arbortag-solution', 
        'arbortag-why', 
        'arbortag-results'
    ];
    
    const nav = document.querySelector('.section-nav');
    const pageWithNav = document.querySelector('.page-with-nav');
    
    const handleScroll = function() {
        let currentSection = 0;
        const headerOffset = 150;
        
        sections.forEach((sectionId, index) => {
            const section = document.getElementById(sectionId);
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= headerOffset) {
                    currentSection = index;
                }
            }
        });
        
        updateArborTagNavActive(currentSection);
        
        // Handle sticky behavior
        if (nav && pageWithNav) {
            const pageRect = pageWithNav.getBoundingClientRect();
            if (pageRect.top <= 100 && pageRect.bottom > 400) {
                nav.classList.add('sticky');
            } else {
                nav.classList.remove('sticky');
            }
        }
    };
    
    // Add scroll listener
    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    handleScroll();
}

/**
 * Render ArborTag product page
 * @returns {string} HTML string for ArborTag page
 */
function ArborTagPage() {
    // Initialize scroll spy after render
    setTimeout(initArborTagScrollSpy, 100);
    
    return `
        ${Header()}
        
        <!-- Product Hero -->
        <section class="product-hero" style="background: linear-gradient(180deg, #E8F5E9 0%, #A5D6A7 100%);">
            <div class="product-hero-icon">
                <img src="images/arbortag-icon.png" alt="ArborTag" 
                     style="width:100%;height:100%;object-fit:contain;" onerror="this.style.display='none'">
            </div>
            <h1>ArborTag</h1>
            <p class="tagline">Measure. Monitor. Sustain</p>
            <div class="product-hero-buttons">
                <a href="#" onclick="navigateTo('contact'); return false;" class="btn btn-outline" style="border-color: #1B4332; color: #1B4332;">Get in Touch</a>
                <a href="https://youtu.be/p0iGDVh6q2o?si=XZzmMNdQMCYyyffT" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View Demo</a>
            </div>
            <a href="https://youtu.be/p0iGDVh6q2o?si=XZzmMNdQMCYyyffT" target="_blank" rel="noopener noreferrer" 
               class="product-video" style="background: url('images/arbortag-video-thumb.jpg') center/cover no-repeat, #333; text-decoration: none;">
                <div class="video-play">
                    ${playIconLargeSVG}
                </div>
            </a>
        </section>

        <!-- Page Content with Side Navigation -->
        <div class="page-with-nav">
            <!-- Section Navigation -->
            <nav class="section-nav">
                <ul>
                    <li class="active" onclick="scrollToArborTagSection('arbortag-what-we-do', 0)"><span>01</span>What we do</li>
                    <li onclick="scrollToArborTagSection('arbortag-problem', 1)"><span>02</span>The Problem We Solve</li>
                    <li onclick="scrollToArborTagSection('arbortag-solution', 2)"><span>03</span>Our Solution</li>
                    <li onclick="scrollToArborTagSection('arbortag-why', 3)"><span>04</span>Why ArborTag</li>
                    <li onclick="scrollToArborTagSection('arbortag-results', 4)"><span>05</span>Results You Can Expect</li>
                </ul>
            </nav>

            <!-- What We Do Section -->
            <section class="content-section" id="arbortag-what-we-do">
                <div class="content-grid">
                    <div class="content-text">
                        <p class="section-label">What we do</p>
                        <h2>Measure, monitor and manage your tree assets with precision</h2>
                        <p>ArborTag enables organizations to accurately measure, monitor, and manage their tree plantations and green assets using computer vision and AI. We transform complex forestry data into actionable insights that help businesses track carbon sequestration, ensure compliance, and demonstrate genuine environmental stewardship.</p>
                        <a href="#" class="explore-capabilities">Explore all capabilities</a>
                    </div>
                    <div class="content-image">
                        <img src="images/arbortag-what-we-do.png" alt="What we do" class="img-cover" 
                             onerror="this.parentElement.classList.add('illustration')">
                    </div>
                </div>
            </section>

            <!-- Problem Section -->
            <section class="content-section alt" id="arbortag-problem">
                <div class="content-grid">
                    <div class="content-text">
                        <p class="section-label">The Problem We Solve</p>
                        <h2>Organizations struggle to accurately track and verify their tree plantation initiatives</h2>
                        <p>Traditional tree monitoring methods are manual, time-consuming, and prone to errors. Companies investing in afforestation and carbon offset programs lack reliable data to prove impact, making it difficult to satisfy stakeholders and meet regulatory requirements.</p>
                        <a href="#" class="explore-capabilities">Explore all capabilities</a>
                    </div>
                    <div class="content-image">
                        <img src="images/arbortag-problem.png" alt="The Problem" class="img-cover" 
                             onerror="this.parentElement.classList.add('illustration')">
                    </div>
                </div>
                <div class="problem-grid">
                    ${arbortagProblems.map(problem => `
                        <div class="problem-card">${problem}</div>
                    `).join('')}
                </div>
            </section>

            <!-- Solution Section -->
            <section class="solution-section" id="arbortag-solution">
                <p class="section-label">Our Solution</p>
                <div class="solution-content">
                    <div class="solution-text">
                        <h3>AI-Powered Tree Measurement & Monitoring</h3>
                        <p>Use smartphone cameras with ArUco markers to instantly capture accurate tree measurements including height, girth, and canopy spread — no specialized equipment required.</p>
                        <div class="solution-features">
                            <h4>Smart Analytics For Tree Management</h4>
                            <ul>
                                <li>How many trees have survived in each plantation zone?</li>
                                <li>What is the estimated carbon sequestration per tree?</li>
                                <li>Which areas need attention or replanting?</li>
                                <li>How is overall plantation health trending?</li>
                            </ul>
                        </div>
                    </div>
                    <div class="solution-image">
                        <img src="images/arbortag-solution.png" alt="Our Solution" class="img-cover" 
                             onerror="this.parentElement.classList.add('illustration')">
                    </div>
                </div>
            </section>

            <!-- Why Section -->
            <section class="why-section" id="arbortag-why">
                <p class="section-label">Why ArborTag</p>
                <div class="why-grid">
                    <div class="why-card">
                        <h3>Computer Vision Technology</h3>
                        <p>Advanced AI algorithms deliver measurement accuracy within 5% using just a smartphone camera and ArUco markers</p>
                    </div>
                    <div class="why-card why-image">
                        <img src="images/arbortag-why.png" alt="Why ArborTag" class="img-cover" 
                             style="border-radius:8px;" onerror="this.parentElement.classList.add('illustration')">
                    </div>
                    <div class="why-card">
                        <h4>Cost-Effective</h4>
                        <p>Reduce tree monitoring costs by up to 70% compared to traditional manual methods</p>
                    </div>
                    <div class="why-card">
                        <h4>Instant Data Capture</h4>
                        <p>Measure and geo-tag hundreds of trees per day with automatic cloud sync</p>
                    </div>
                </div>
            </section>

            <!-- Results Section -->
            <section class="results-section" id="arbortag-results">
                <p class="section-label">Results You Can Expect</p>
                <h2>Transform your tree monitoring operations</h2>
                <div class="results-grid">
                    ${arbortagResults.map(result => `
                        <div class="result-card">
                            <p>${result}</p>
                        </div>
                    `).join('')}
                </div>
            </section>
        </div>

        ${Footer()}
    `;
}