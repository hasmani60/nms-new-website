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
    
    teamMembers.forEach((member, index) => {
        const isActive = index === currentIndex;
        const position = index - currentIndex;
        
        // Only show members within range
        if (Math.abs(position) <= 2) {
            const sizeClass = isActive ? 'large' : 'small';
            
            html += `
                <div class="team-member ${sizeClass}" onclick="selectTeamMember(${index})">
                    <div class="team-member-image">
                        <img src="${member.image}" alt="${member.name}" 
                             onerror="this.parentElement.classList.add('illustration')">
                    </div>
                    ${isActive ? `
                        <div class="team-member-info">
                            <h3>${member.name}</h3>
                            <p class="role">${member.role}</p>
                            <p class="quote">"${member.quote}"</p>
                        </div>
                    ` : ''}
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
