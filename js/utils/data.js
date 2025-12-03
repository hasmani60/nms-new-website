/* ===========================================
   NatureMark Systems - Data
   =========================================== */

// Team Members Data
const teamMembers = [
    {
        name: 'Ali Abbas Khan',
        role: 'Co-Founder & CTO',
        quote: 'Engineering is about finding elegant solutions to complex problems — and that\'s exactly what we do at NMS.',
        image: 'images/team-ali-abbas.png'
    },
    {
        name: 'Shivakiran Alva',
        role: 'Co-Founder & COO',
        quote: 'Technology is only meaningful when it simplifies the path to doing good.',
        image: 'images/team-shivakiran.png'
    },
    {
        name: 'Mohamed Saif Hasmani',
        role: 'Co-Founder & CEO',
        quote: 'Sustainability should not be a burden for businesses — it should be their biggest strength.',
        image: 'images/team-saif.png'
    },
    {
        name: 'Deepak Pinto',
        role: 'Co-Founder & Chief Analytics Officer',
        quote: 'Data tells the story of our planet — our job is to make sure it\'s understood.',
        image: 'images/team-deepak.png'
    }
];

// Clients Data with Testimonials
const clientsData = [
    {
        id: 1,
        name: 'Tata Motors',
        logo: 'images/client-1.png',
        person: 'Rajesh Kumar',
        role: 'Sustainability Head',
        image: 'images/client-1.png',
        testimonial: 'NatureMark Systems has been instrumental in helping us track and verify our tree plantation initiatives across multiple sites. Their ArborTag solution provides the accuracy we need for credible carbon offset claims.'
    },
    {
        id: 2,
        name: 'Infosys',
        logo: 'images/client-2.png',
        person: 'Priya Sharma',
        role: 'ESG Director',
        image: 'images/client-2.png',
        testimonial: 'Sustain360 transformed how we approach carbon accounting. The platform made our BRSR reporting seamless and gave us clear visibility into our Scope 3 emissions.'
    },
    {
        id: 3,
        name: 'Mahindra Group',
        logo: 'images/client-3.png',
        person: 'Vikram Mehta',
        role: 'Chief Sustainability Officer',
        image: 'images/client-3.png',
        testimonial: 'The team at NatureMark truly understands the challenges of enterprise sustainability. Their solutions are practical, data-driven, and aligned with global standards.'
    },
    {
        id: 4,
        name: 'Wipro',
        logo: 'images/client-4.png',
        person: 'Anita Desai',
        role: 'Environmental Compliance Manager',
        image: 'images/client-4.png',
        testimonial: 'Working with NatureMark has accelerated our Net Zero journey. Their AI-powered analytics helped us identify reduction opportunities we had overlooked.'
    },
    {
        id: 5,
        name: 'L&T',
        logo: 'images/client-5.png',
        person: 'Suresh Nair',
        role: 'VP Operations',
        image: 'images/client-5.png',
        testimonial: 'ArborTag gave us complete visibility into our afforestation projects. The geo-tagging and growth tracking features are exactly what we needed for transparent reporting.'
    },
    {
        id: 6,
        name: 'Reliance Industries',
        logo: 'images/client-6.png',
        person: 'Meera Patel',
        role: 'Sustainability Lead',
        image: 'images/testimonial-reliance.jpg',
        testimonial: 'NatureMark\'s comprehensive approach to carbon intelligence has been invaluable. Their platform integrates seamlessly with our existing systems.'
    },
    {
        id: 7,
        name: 'Adani Group',
        logo: 'images/client-7.png',
        person: 'Karthik Rao',
        role: 'Climate Strategy Director',
        image: 'images/testimonial-adani.jpg',
        testimonial: 'The depth of analytics in Sustain360 is impressive. It has become central to our climate strategy and stakeholder communications.'
    },
    {
        id: 8,
        name: 'JSW Steel',
        logo: 'images/client-8.png',
        person: 'Deepa Iyer',
        role: 'Head of ESG Reporting',
        image: 'images/testimonial-jsw.jpg',
        testimonial: 'From measurement to reporting, NatureMark has simplified our entire sustainability workflow. Their support team is exceptional.'
    }
];

// Contact Page FAQ Data
const faqData = [
    {
        question: 'What is carbon offsetting?',
        answer: 'Carbon offsetting involves compensating for your carbon emissions by funding projects that reduce or remove greenhouse gases elsewhere.'
    },
    {
        question: 'What is a carbon credit market?',
        answer: 'A carbon credit market is a trading system where carbon credits can be bought and sold, allowing companies to offset their emissions.'
    },
    {
        question: 'Why should you de carbonize?',
        answer: 'Decarbonization is essential to combat climate change and meet regulatory requirements while improving operational efficiency.'
    },
    {
        question: 'How does being carbon neutral benefit me?',
        answer: 'Being Carbon neutral will enhance your brand value and solidify customer trust giving you a competitive advantage in an environmentally conscious market. Mitigating risks against future regulations and the potential of new business opportunities in sustainability markets are other major benefits of going carbon neutral.',
        isOpen: true
    }
];

// Sustain360 Problem Cards Data
const sustain360Problems = [
    'Fragmented and inconsistent emission data across departments and sites',
    'Difficulty aligning with global reporting standards',
    'Complex Scope 1, 2, and 3 calculations requiring technical expertise',
    'Challenges in communicating verified progress to stakeholders and regulators',
    'Lack of visibility into high impact emission sources'
];

// Sustain360 Results Data
const sustain360Results = [
    'Full carbon footprint visibility in weeks, not months',
    'A data backed roadmap to prioritize high impact emission cuts',
    'Streamlined BRSR and ESG reporting aligned with international standards',
    'Real time progress tracking against your Net Zero targets',
    'Confident, transparent communication with investors and the public'
];

// ArborTag Problem Cards Data
const arbortagProblems = [
    'Manual tree measurements are slow, inconsistent, and labor-intensive',
    'Difficulty proving carbon sequestration claims to investors and auditors',
    'No standardized way to track tree growth and survival rates over time',
    'Challenges in geo-tagging and maintaining accurate plantation records',
    'Lack of real-time visibility into tree health and plantation status'
];

// ArborTag Results Data
const arbortagResults = [
    'Complete plantation inventory digitized in days, not months',
    'Accurate carbon sequestration data for credible offset claims',
    'Automated reporting for CSR and sustainability disclosures',
    'Real-time tracking of tree growth and survival rates',
    'Verifiable proof of environmental impact for stakeholders'
];

// Contact Page Features
const contactFeatures = [
    'Our team of ESG experts is here to guide your organization through every step of the sustainability transformation.',
    'Explore our range of services from carbon footprint measurement to full ESG strategy development.',
    'Innovative tools and methodologies for accurate measurement and reporting.',
    'Let\'s create a roadmap that turns your environmental commitments into measurable achievements.'
];

// Contact Form Checkboxes
const contactCheckboxes = [
    { id: 'scope', label: 'Need clarity on Scope 1, Scope 2, and Scope 3 emissions.' },
    { id: 'standards', label: 'Looking to make my company operations adhere to global sustainability standards.' },
    { id: 'gri', label: 'Need assistance mapping material topics to the GRI.' },
    { id: 'credits', label: 'Considering purchasing/retiring carbon credits to offset my companys emissions.' },
    { id: 'optimize', label: 'Want to understand how to optimize my operational efficiency by leveraging my carbon data.' }
];