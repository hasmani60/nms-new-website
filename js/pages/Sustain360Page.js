/* ===========================================
   NatureMark Systems - Sustain360 Page
   =========================================== */

/**
 * Scroll to a specific section on the Sustain360 page
 * @param {string} sectionId - The ID of the section to scroll to
 * @param {number} navIndex - The index of the nav item to activate
 */
function scrollToSustain360Section(sectionId, navIndex) {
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
        updateSustain360NavActive(navIndex);
    }
}

/**
 * Update active state of navigation items
 * @param {number} activeIndex - Index of the active nav item
 */
function updateSustain360NavActive(activeIndex) {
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
 * Initialize scroll spy for section navigation on Sustain360 page
 */
function initSustain360ScrollSpy() {
    const sections = [
        'sustain360-what-we-do', 
        'sustain360-problem', 
        'sustain360-solution', 
        'sustain360-why', 
        'sustain360-results'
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
        
        updateSustain360NavActive(currentSection);
        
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
 * Render Sustain360 product page
 * @returns {string} HTML string for Sustain360 page
 */
function Sustain360Page() {
    // Initialize scroll spy after render
    setTimeout(initSustain360ScrollSpy, 100);
    
    return `
        ${Header()}
        
        <!-- Product Hero -->
        <section class="product-hero">
            <div class="product-hero-icon">
                <img src="images/sustain360-icon.svg" alt="Sustain360" 
                     style="width:100%;height:100%;object-fit:contain;" onerror="this.style.display='none'">
            </div>
            <h1>Sustain360</h1>
            <p class="tagline">Enterprise Carbon Intelligence Platform</p>
            <div class="product-hero-buttons">
                <a href="#" onclick="navigateTo('contact'); return false;" class="btn btn-outline" style="border-color: #1B4332; color: #1B4332;">Get in Touch</a>
                <a href="https://sustain360.naturemarksystems.com" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View Demo</a>
            </div>
            <a href="https://www.youtube.com/@NatureMarkSystems" target="_blank" rel="noopener noreferrer" 
               class="product-video" style="background: url('images/sustain360-video-thumb.jpg') center/cover no-repeat, #333; text-decoration: none;">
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
                    <li class="active" onclick="scrollToSustain360Section('sustain360-what-we-do', 0)"><span>01</span>What we do</li>
                    <li onclick="scrollToSustain360Section('sustain360-problem', 1)"><span>02</span>The Problem We Solve</li>
                    <li onclick="scrollToSustain360Section('sustain360-solution', 2)"><span>03</span>Our Solution</li>
                    <li onclick="scrollToSustain360Section('sustain360-why', 3)"><span>04</span>Why Sustain360</li>
                    <li onclick="scrollToSustain360Section('sustain360-results', 4)"><span>05</span>Results You Can Expect</li>
                </ul>
            </nav>

            <!-- What We Do Section -->
            <section class="content-section" id="sustain360-what-we-do">
                <div class="content-grid">
                    <div class="content-text">
                        <p class="section-label">What we do</p>
                        <h2>Measure, monitor and manage greenhouse gas emissions</h2>
                        <p>Sustain360 helps organizations measure, monitor, and manage their greenhouse gas emissions across operations and supply chains — all in one unified system. We turn complex carbon data into actionable insights that help businesses reduce emissions, achieve compliance, and demonstrate real climate leadership.</p>
                        <a href="#" class="explore-capabilities">Explore all capabilities</a>
                    </div>
                    <div class="content-image">
                        <img src="images/sustain360-what-we-do.png" alt="What we do" class="img-cover" 
                             onerror="this.parentElement.classList.add('illustration')">
                    </div>
                </div>
            </section>

            <!-- Problem Section -->
            <section class="content-section alt" id="sustain360-problem">
                <div class="content-grid">
                    <div class="content-text">
                        <p class="section-label">The Problem We Solve</p>
                        <h2>Organizations today face increasing pressure to prove their climate commitments</h2>
                        <p>Sustain360 helps organizations measure, monitor, and manage their greenhouse gas emissions across operations and supply chains — all in one unified system. We turn complex carbon data into actionable insights that help businesses reduce emissions, achieve compliance, and demonstrate real climate leadership.</p>
                        <a href="#" class="explore-capabilities">Explore all capabilities</a>
                    </div>
                    <div class="content-image">
                        <img src="images/sustain360-problem.png" alt="The Problem" class="img-cover" 
                             onerror="this.parentElement.classList.add('illustration')">
                    </div>
                </div>
                <div class="problem-grid">
                    ${sustain360Problems.map(problem => `
                        <div class="problem-card">${problem}</div>
                    `).join('')}
                </div>
            </section>

            <!-- Solution Section -->
            <section class="solution-section" id="sustain360-solution">
                <p class="section-label">Our Solution</p>
                <div class="solution-content">
                    <div class="solution-text">
                        <h3>Complete Emissions Visibility</h3>
                        <p>Centralize and visualize every source of carbon, from energy use and logistics to supply chain and business travel, across Scope 1, Scope 2, and Scope 3.</p>
                        <div class="solution-features">
                            <h4>Smart Analytics That Drive Action</h4>
                            <ul>
                                <li>Where are our biggest emission hotspots?</li>
                                <li>Which reduction projects deliver maximum ROI?</li>
                                <li>How are we performing month to month?</li>
                                <li>Are our initiatives accelerating our path to Net Zero?</li>
                            </ul>
                        </div>
                    </div>
                    <div class="solution-image">
                        <img src="images/sustain360-solution.png" alt="Our Solution" class="img-cover" 
                             onerror="this.parentElement.classList.add('illustration')">
                    </div>
                </div>
            </section>

            <!-- Why Section -->
            <section class="why-section" id="sustain360-why">
                <p class="section-label">Why Sustain360</p>
                <div class="why-grid">
                    <div class="why-card">
                        <h3>Advanced and Modern Systems</h3>
                    </div>
                    <div class="why-card why-image">
                        <img src="images/sustain360-why.png" alt="Why Sustain360" class="img-cover" 
                             style="border-radius:8px;" onerror="this.parentElement.classList.add('illustration')">
                    </div>
                    <div class="why-card">
                        <h4>ROI-Focused</h4>
                        <p>Identify the most cost effective reduction opportunities first</p>
                    </div>
                </div>
            </section>

            <!-- Results Section -->
            <section class="results-section" id="sustain360-results">
                <p class="section-label">Results You Can Expect</p>
                <h2>Transform your sustainability strategy</h2>
                <div class="results-grid">
                    ${sustain360Results.map(result => `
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