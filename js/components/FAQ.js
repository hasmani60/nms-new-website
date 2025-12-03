/* ===========================================
   NatureMark Systems - FAQ Component
   =========================================== */

/**
 * Toggle FAQ item open/close
 * @param {HTMLElement} element - The FAQ question element clicked
 */
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const isOpen = faqItem.classList.contains('open');
    
    // Close all FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('open');
        item.querySelector('.icon').textContent = '∨';
    });
    
    // Open clicked one if it was closed
    if (!isOpen) {
        faqItem.classList.add('open');
        element.querySelector('.icon').textContent = '∧';
    }
}

/**
 * Render FAQ section
 * @param {Array} faqs - Array of FAQ objects
 * @returns {string} HTML string for FAQ section
 */
function renderFAQSection(faqs) {
    const faqItems = faqs.map((faq, index) => `
        <div class="faq-item ${faq.isOpen ? 'open' : ''}">
            <div class="faq-question" onclick="toggleFaq(this)">
                <span>${faq.question}</span>
                <span class="icon">${faq.isOpen ? '∧' : '∨'}</span>
            </div>
            <div class="faq-answer">
                ${faq.answer}
            </div>
        </div>
    `).join('');

    return `
        <div class="faq-section">
            <h3>Frequently Asked Questions</h3>
            ${faqItems}
        </div>
    `;
}
