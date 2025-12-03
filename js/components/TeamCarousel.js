/* ===========================================
   NatureMark Systems - Team Carousel Component
   =========================================== */

/**
 * Update the team carousel display
 */
function updateTeamCarousel() {
    const carousel = document.getElementById('team-carousel');
    if (!carousel) return;

    const currentIndex = getCurrentTeamMember();
    let html = '';
    
    // Render all team members in order
    teamMembers.forEach((member, index) => {
        const isActive = index === currentIndex;
        
        if (isActive) {
            // Active member - large image with info on right
            html += `
                <div class="team-member-wrapper active">
                    <div class="team-member large" onclick="selectTeamMember(${index})">
                        <div class="team-member-image">
                            <img src="${member.image}" alt="${member.name}" 
                                 onerror="this.parentElement.classList.add('illustration')">
                        </div>
                    </div>
                    <div class="team-member-info">
                        <h3>${member.name}</h3>
                        <p class="role">${member.role}</p>
                        <div class="quote-wrapper">
                            <span class="quote-mark open">"</span>
                            <p class="quote">${member.quote}</p>
                            <span class="quote-mark close">"</span>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Inactive member - small image only
            html += `
                <div class="team-member-wrapper">
                    <div class="team-member small" onclick="selectTeamMember(${index})">
                        <div class="team-member-image">
                            <img src="${member.image}" alt="${member.name}" 
                                 onerror="this.parentElement.classList.add('illustration')">
                        </div>
                    </div>
                </div>
            `;
        }
    });

    carousel.innerHTML = html;
}

/**
 * Select a team member to display
 * @param {number} index - Team member index
 */
function selectTeamMember(index) {
    setCurrentTeamMember(index);
    updateTeamCarousel();
}