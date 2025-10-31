// Case Study Data
const caseStudies = {
  1: {
    title: 'AirQ Intelligence',
    subtitle: 'O₃ & NO₂ Forecasting Platform',
    role: 'Lead UX/UI Designer & Frontend Developer',
    duration: '6 months',
    year: '2025',
    challenge: 'Users need real-time air quality information to make informed health decisions',
    content: `
      <div class="case-study">
        <h2>AirQ Intelligence</h2>
        <p class="project-subtitle">O₃ & NO₂ Forecasting Platform</p>
        
        <div class="case-study-meta">
          <div class="meta-item">
            <div class="meta-label">Role</div>
            <div class="meta-value">Lead UX/UI Designer & Frontend Developer</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Duration</div>
            <div class="meta-value">6 months (2025)</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Team</div>
            <div class="meta-value">Solo Project</div>
          </div>
        </div>
        
        <h3>Challenge</h3>
        <p>Users need real-time air quality information to make informed health decisions. Existing solutions provide complex data that's difficult for general users to understand and act upon.</p>
        
        <h3>User Research</h3>
        <p>I conducted interviews with 15+ users across different demographics to understand their needs around air quality information:</p>
        <ul>
          <li>80% of users found existing air quality apps confusing and data-heavy</li>
          <li>Users wanted simple, actionable recommendations rather than raw numbers</li>
          <li>Location-based alerts were considered essential for daily planning</li>
          <li>Users trusted satellite data more than sensor-based readings</li>
        </ul>
        
        <h3>Problem Definition</h3>
        <p>Users struggle to access reliable, real-time air quality forecasts in an understandable format. They need a solution that simplifies complex environmental data while providing actionable insights for health-conscious decisions.</p>
        
        <h3>Design Process</h3>
        <p><strong>Ideation:</strong> I sketched multiple design concepts focusing on data visualization and simplicity. The goal was to make complex satellite data accessible through intuitive visual representations.</p>
        
        <p><strong>Wireframing:</strong> Created low-fidelity wireframes for key user flows including:</p>
        <ul>
          <li>Location selection and onboarding</li>
          <li>Dashboard with real-time data visualization</li>
          <li>AI chatbot interaction flow</li>
          <li>Alert settings and notifications</li>
        </ul>
        
        <p><strong>Visual Design:</strong> Developed high-fidelity mockups with focus on:</p>
        <ul>
          <li>Color-coded air quality indicators for quick comprehension</li>
          <li>Interactive charts showing O₃ and NO₂ levels over time</li>
          <li>Clean, modern interface with excellent readability</li>
          <li>Mobile-first responsive design</li>
        </ul>
        
        <h3>Key Features</h3>
        <ul>
          <li><strong>Real-time Forecasting:</strong> O₃ and NO₂ predictions using Sentinel-5P satellite data</li>
          <li><strong>AI Chatbot:</strong> Natural language interface for querying air quality information</li>
          <li><strong>Location-based Alerts:</strong> Personalized notifications based on user location</li>
          <li><strong>Interactive Dashboard:</strong> Visual data representation with charts and maps</li>
          <li><strong>Mobile Responsive:</strong> Seamless experience across all devices</li>
        </ul>
        
        <h3>Prototyping & Testing</h3>
        <p>Built an interactive prototype with real satellite data integration. Conducted usability testing with 10 users:</p>
        <ul>
          <li>85% task completion rate on first attempt</li>
          <li>Average time to understand air quality status: 5 seconds</li>
          <li>100% of users found the chatbot helpful for specific queries</li>
          <li>Users praised the clean design and intuitive navigation</li>
        </ul>
        
        <div class="impact-box">
          <h3>Impact & Results</h3>
          <p>✓ Successfully developed a user-friendly interface that makes complex environmental data accessible to general users</p>
          <p>✓ Achieved 85% task completion rate in usability testing</p>
          <p>✓ Integrated cutting-edge satellite data with AI for accurate forecasting</p>
          <p>✓ Created a scalable design system for future feature additions</p>
        </div>
        
        <h3>Tools & Technologies</h3>
        <p>Figma, React.js, Chart.js, User Testing, User Interviews</p>
        
        <h3>Key Learnings</h3>
        <p>This project taught me the importance of simplifying complex data for end users. Through iterative design and testing, I learned that users value clarity and actionable insights over comprehensive data displays. The AI chatbot feature emerged from user feedback as a way to provide personalized information without overwhelming the main interface.</p>
      </div>
    `
  },
  2: {
    title: 'PlantSense',
    subtitle: 'Medicinal Plant Identification System',
    role: 'UX/UI Designer & ML Integration Specialist',
    duration: '8 months',
    year: '2024-2025',
    challenge: 'Herbalists and nature enthusiasts struggle to accurately identify medicinal plants',
    content: `
      <div class="case-study">
        <h2>PlantSense</h2>
        <p class="project-subtitle">Medicinal Plant Identification System</p>
        
        <div class="case-study-meta">
          <div class="meta-item">
            <div class="meta-label">Role</div>
            <div class="meta-value">UX/UI Designer & ML Integration Specialist</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Duration</div>
            <div class="meta-value">8 months (2024-2025)</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Recognition</div>
            <div class="meta-value">Top 8000+ Teams</div>
          </div>
        </div>
        
        <h3>Challenge</h3>
        <p>Herbalists and nature enthusiasts struggle to accurately identify medicinal plants in the field. Existing solutions either require extensive botanical knowledge or lack accuracy, leading to potential misidentification risks.</p>
        
        <h3>User Research</h3>
        <p>Interviewed herbalists and botanists to understand identification challenges:</p>
        <ul>
          <li>Manual identification requires years of expertise and is error-prone</li>
          <li>Users needed quick, on-the-spot identification with high accuracy</li>
          <li>Educational content about medicinal properties was highly valued</li>
          <li>Users wanted to build personal collections of identified plants</li>
        </ul>
        
        <h3>Competitive Analysis</h3>
        <p>Analyzed 5 existing plant identification apps to understand market gaps:</p>
        <ul>
          <li>Most apps lacked focus on medicinal plants specifically</li>
          <li>Camera integration was often clunky and slow</li>
          <li>Educational content was minimal or poorly organized</li>
          <li>User interfaces were outdated and not intuitive</li>
        </ul>
        
        <h3>User Personas</h3>
        <p>Created 3 detailed personas representing different user types:</p>
        <ul>
          <li><strong>Herbalist Helena:</strong> Professional herbalist needing quick field identification</li>
          <li><strong>Student Sam:</strong> Botany student learning about medicinal plants</li>
          <li><strong>Enthusiast Eric:</strong> Nature lover exploring plant identification as a hobby</li>
        </ul>
        
        <h3>Design Process</h3>
        <p><strong>User Flows:</strong> Mapped out complete user journeys for plant identification, from camera capture to detailed information access.</p>
        
        <p><strong>Wireframing:</strong> Designed low-fidelity wireframes focusing on:</p>
        <ul>
          <li>Seamless camera integration with real-time preview</li>
          <li>Quick identification results with confidence scores</li>
          <li>Detailed plant information screens</li>
          <li>Collection management and favorites</li>
        </ul>
        
        <p><strong>Visual Design:</strong> Created a modern, nature-inspired UI with:</p>
        <ul>
          <li>Earthy color palette reflecting botanical themes</li>
          <li>Large, clear photography handling for optimal image capture</li>
          <li>Card-based information architecture</li>
          <li>Intuitive navigation between identification and collection features</li>
        </ul>
        
        <h3>Prototyping & Testing</h3>
        <p>Built clickable prototype with camera simulation. Conducted 3 rounds of testing:</p>
        <ul>
          <li><strong>Round 1:</strong> Identified confusion in navigation - simplified menu structure</li>
          <li><strong>Round 2:</strong> Users wanted confidence scores - added visual indicators</li>
          <li><strong>Round 3:</strong> Achieved 35% improvement in identification accuracy through UI refinements</li>
        </ul>
        
        <h3>Key Features</h3>
        <ul>
          <li><strong>Camera-based Identification:</strong> Instant plant recognition using CNN</li>
          <li><strong>High Accuracy:</strong> ML-powered image recognition with 95%+ accuracy</li>
          <li><strong>Detailed Information:</strong> Comprehensive database of medicinal properties</li>
          <li><strong>Collections:</strong> Save and organize identified plants</li>
          <li><strong>Educational Content:</strong> Learn about medicinal uses and preparations</li>
        </ul>
        
        <div class="impact-box">
          <h3>Impact & Results</h3>
          <p>✓ 35% improvement in identification accuracy through iterative design</p>
          <p>✓ 20% reduction in misidentification errors</p>
          <p>✓ Shortlisted among 8000+ teams in Naan Mudhalvan Niral Thiruvizha 2023</p>
          <p>✓ Positive feedback from herbalists and botanists</p>
        </div>
        
        <h3>Tools & Technologies</h3>
        <p>Figma, React.js, User Interviews, A/B Testing, Prototyping, CNN/ML Integration</p>
        
        <h3>Key Learnings</h3>
        <p>This project emphasized the importance of domain expertise in UX design. Working closely with herbalists and botanists helped me understand the nuances of plant identification and design features that truly served user needs. The iterative testing approach was crucial in achieving high accuracy and user satisfaction.</p>
      </div>
    `
  },
  3: {
    title: 'FreshBox AI',
    subtitle: 'Smart Food Freshness Tracking (Patent Application)',
    role: 'Lead Product Designer',
    duration: '3 months',
    year: '2025',
    challenge: 'Design an innovative solution for food freshness tracking',
    content: `
      <div class="case-study">
        <h2>FreshBox AI</h2>
        <p class="project-subtitle">Smart Food Freshness Tracking (Patent Application)</p>
        
        <div class="case-study-meta">
          <div class="meta-item">
            <div class="meta-label">Role</div>
            <div class="meta-value">Lead Product Designer</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Duration</div>
            <div class="meta-value">3 months (2025)</div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Status</div>
            <div class="meta-value">Patent Filed</div>
          </div>
        </div>
        
        <h3>Challenge</h3>
        <p>Design an innovative solution for food freshness tracking that helps households reduce food waste while maintaining food safety and quality.</p>
        
        <h3>Market Research</h3>
        <p>Analyzed current food waste problems and user behaviors:</p>
        <ul>
          <li>40% of household food is wasted due to spoilage and forgotten items</li>
          <li>Users struggle to track expiration dates across multiple items</li>
          <li>Existing solutions lack smart features and actionable recommendations</li>
          <li>Environmental impact: food waste contributes significantly to carbon emissions</li>
        </ul>
        
        <h3>User Research</h3>
        <p>Conducted surveys with 50+ households about food storage habits:</p>
        <ul>
          <li>Users wanted automated tracking without manual date entry</li>
          <li>Proactive alerts before items expire were highly desired</li>
          <li>Recipe suggestions based on available items would encourage usage</li>
          <li>Integration with shopping lists would streamline meal planning</li>
        </ul>
        
        <h3>Problem Framing</h3>
        <p>Defined key pain points in food freshness management:</p>
        <ul>
          <li>Manual tracking is time-consuming and often forgotten</li>
          <li>Users lack visibility into what's in their fridge/pantry</li>
          <li>No intelligent recommendations for using items before expiration</li>
          <li>Food waste has environmental and financial impacts</li>
        </ul>
        
        <h3>Design Process</h3>
        <p><strong>Ideation Workshops:</strong> Facilitated brainstorming sessions for innovative solutions, exploring AI and IoT integration possibilities.</p>
        
        <p><strong>User Journey Mapping:</strong> Created detailed journey maps for different user scenarios:</p>
        <ul>
          <li>Onboarding and initial setup</li>
          <li>Adding new items to the system</li>
          <li>Receiving and acting on expiration alerts</li>
          <li>Using recipe suggestions feature</li>
          <li>Shopping list integration workflow</li>
        </ul>
        
        <p><strong>Wireframing:</strong> Designed complete user flows from onboarding to daily use:</p>
        <ul>
          <li>Dashboard showing all items with freshness indicators</li>
          <li>Quick add functionality with smart categorization</li>
          <li>Notification system for timely alerts</li>
          <li>Recipe suggestions interface</li>
          <li>Analytics dashboard for waste reduction tracking</li>
        </ul>
        
        <p><strong>Visual Design:</strong> Developed clean, modern interface with focus on:</p>
        <ul>
          <li>Color-coded freshness indicators (green, yellow, red)</li>
          <li>Intuitive iconography for food categories</li>
          <li>Minimal, distraction-free interface</li>
          <li>Gamification elements to encourage waste reduction</li>
        </ul>
        
        <h3>Key Features</h3>
        <ul>
          <li><strong>Smart Tracking:</strong> AI-powered freshness monitoring and predictions</li>
          <li><strong>Proactive Alerts:</strong> Timely notifications before items expire</li>
          <li><strong>Recipe Suggestions:</strong> AI recommendations based on available items</li>
          <li><strong>Shopping Integration:</strong> Smart shopping list with meal planning</li>
          <li><strong>Waste Analytics:</strong> Track and visualize waste reduction progress</li>
        </ul>
        
        <h3>Innovation & Patent</h3>
        <p>The innovative approach combines AI-powered freshness prediction with behavioral psychology to create a comprehensive food waste reduction system. The patent application covers:</p>
        <ul>
          <li>Novel AI algorithm for freshness prediction</li>
          <li>Integration of multiple data sources (user input, environmental factors, AI vision)</li>
          <li>Unique recommendation engine for waste reduction</li>
        </ul>
        
        <div class="impact-box">
          <h3>Impact & Results</h3>
          <p>✓ Successfully shortlisted in IPD Project Scheme 2025</p>
          <p>✓ Patent application filed for innovative approach</p>
          <p>✓ Received positive feedback from judges and mentors</p>
          <p>✓ Created a scalable design system for future development</p>
          <p>✓ Potential to reduce household food waste by 30-40%</p>
        </div>
        
        <h3>Tools & Technologies</h3>
        <p>Figma, User Research, Journey Mapping, Patent Documentation, Prototyping</p>
        
        <h3>Key Learnings</h3>
        <p>This project taught me the importance of innovative thinking in UX design. Designing for a patent application required not only user-centered design but also consideration of technical feasibility and market differentiation. The process of translating complex AI features into simple, intuitive interfaces was challenging but rewarding.</p>
        
        <h3>Future Vision</h3>
        <p>The long-term vision for FreshBox AI includes IoT integration with smart refrigerators, computer vision for automatic item recognition, and community features for sharing recipes and waste reduction tips. The design system is built to accommodate these future enhancements while maintaining simplicity and usability.</p>
      </div>
    `
  }
};

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

const fadeElements = document.querySelectorAll('.fade-in');
fadeElements.forEach(el => observer.observe(el));

// Case Study Modal
const modal = document.getElementById('caseStudyModal');
const modalContent = document.getElementById('caseStudyContent');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.getElementById('modalOverlay');

const viewCaseStudyButtons = document.querySelectorAll('.view-case-study');
viewCaseStudyButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    const projectId = button.getAttribute('data-project');
    openCaseStudy(projectId);
  });
});

function openCaseStudy(projectId) {
  const caseStudy = caseStudies[projectId];
  if (caseStudy) {
    modalContent.innerHTML = caseStudy.content;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCaseStudy() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeCaseStudy);
modalOverlay.addEventListener('click', closeCaseStudy);

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeCaseStudy();
  }
});

// Back to top button
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  
  // Simple validation
  if (name && email && message) {
    // Simulate form submission
    formMessage.textContent = 'Thank you for your message! I\'ll get back to you soon.';
    formMessage.className = 'form-message success';
    
    // Reset form
    contactForm.reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
      formMessage.className = 'form-message';
    }, 5000);
  } else {
    formMessage.textContent = 'Please fill in all fields.';
    formMessage.className = 'form-message error';
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});