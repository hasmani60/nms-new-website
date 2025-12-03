/* ===========================================
   NatureMark Systems - About Page
   =========================================== */

/**
 * Render About page
 * @returns {string} HTML string for about page
 */
function AboutPage() {
    return `
        ${Header()}
        
        <!-- About Hero -->
        <section class="about-hero" style="position: relative;">
            <div class="diagonal-pattern"></div>
            <h1>At NatureMark Systems</h1>
            <p class="about-hero-subtitle">Our goal is clear to make sustainability not just a promise, but a practical and profitable pathway for every organization.</p>
        </section>

        <!-- Story Section -->
        <section class="about-story" style="position: relative;">
            <div class="story-illustration" style="width: 200px; height: 200px; border-radius: 8px; overflow: hidden;">
                <img src="images/illustration-team-1.png" alt="Team Illustration" class="img-contain" 
                     onerror="this.parentElement.innerHTML='<div class=\\'illustration\\' style=\\'width:100%;height:100%\\'><span>illustration-team-1.png</span></div>'">
            </div>
            <div class="story-content">
                <p>Our journey began with the development of <strong>ArborTag</strong>. From there, we recognized that sustainability extends beyond ecosystems it's central to every business operation.</p>
            </div>
            <div class="story-illustration" style="width: 200px; height: 200px; margin-left: auto; border-radius: 8px; overflow: hidden;">
                <img src="images/illustration-team-2.png" alt="Team Illustration" class="img-contain" 
                     onerror="this.parentElement.innerHTML='<div class=\\'illustration\\' style=\\'width:100%;height:100%\\'><span>illustration-team-2.png</span></div>'">
            </div>
        </section>

        <!-- Sustain360 Story -->
        <section style="padding: 40px 60px; position: relative;">
            <p style="max-width: 600px; font-size: 25px; color: #666; line-height: 1.8;">
                That realization gave birth to <strong style="color: #1B4332;">Sustain360</strong>. 
                It converts raw environmental data into actionable insights empowering companies to make informed decisions, 
                meet ESG goals, and communicate their sustainability performance to stakeholders transparently.
            </p>
        </section>

        <!-- Video Section -->
        <section class="video-section">
            <a href="https://www.youtube.com/@NatureMarkSystems" target="_blank" rel="noopener noreferrer" 
               class="video-container" style="background: url('images/video-thumbnail.jpg') center/cover no-repeat, #333; text-decoration: none;">
                <div class="video-play">
                    ${playIconLargeSVG}
                </div>
            </a>
        </section>

        <!-- Team Section -->
        <section class="team-section">
            <h2>Our Team</h2>
            <div class="team-carousel" id="team-carousel">
                <!-- Team members will be dynamically shown -->
            </div>
        </section>

        ${Footer()}
    `;
}