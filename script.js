// Pixel Magic Hover Effect
const magicText = document.querySelector('.pixel-magic-text');
if (magicText) {
    magicText.addEventListener('mousemove', (e) => {
        if (Math.random() < 0.2) { // 20% chance per move tick to spawn a sparkle
            createSparkle(e.pageX, e.pageY);
        }
    });
}
function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'pixel-magic-sparkle';
    sparkle.style.left = (x - 4 + (Math.random() * 20 - 10)) + 'px';
    sparkle.style.top = (y - 4 + (Math.random() * 20 - 10)) + 'px';
    document.body.appendChild(sparkle);

    const animationLength = 800 + Math.random() * 500;
    const destX = (Math.random() - 0.5) * 100;
    const destY = (Math.random() - 0.5) * 100;

    sparkle.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${destX}px, ${destY}px) scale(0)`, opacity: 0 }
    ], {
        duration: animationLength,
        easing: 'cubic-bezier(0, .9, .57, 1)'
    });

    setTimeout(() => {
        sparkle.remove();
    }, animationLength);
}

// Navbar Scroll Effect & Scroll Progress
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Progress Bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if(scrollProgress) scrollProgress.style.width = scrolled + "%";
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if(hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Intersection Observer for Scroll Animations
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
    });
}, revealOptions);

revealElements.forEach(el => revealOnScroll.observe(el));

// Modal Logic
const modal = document.getElementById('booking-modal');
const openModalBtns = document.querySelectorAll('.open-modal');
const closeModalBtn = document.querySelector('.close-modal');
const modalServiceSelect = document.getElementById('modal-service-select');

// Open modal and pre-fill service based on data-service attribute
openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent jump to top for anchor tags
        const serviceData = btn.getAttribute('data-service');
        if(serviceData && modalServiceSelect) {
            modalServiceSelect.value = serviceData;
        } else if (modalServiceSelect) {
            modalServiceSelect.value = ''; // Reset if "Book Free Consultation"
        }
        modal.classList.add('show');
    });
});

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });
}

// Close when clicking outside modal content
window.addEventListener('click', (e) => {
    if(e.target === modal) {
        modal.classList.remove('show');
    }
    const authModal = document.getElementById('auth-modal');
    if(e.target === authModal) {
        authModal.classList.remove('show');
    }
});

// Authentication Logic
document.addEventListener('DOMContentLoaded', () => {
    checkAuthState();
    
    const authForm = document.querySelector('.auth-form');
    if (authForm) {
        authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = authForm.querySelector('input[type="email"]').value;
            const name = email.split('@')[0];
            
            // Mock login
            localStorage.setItem('user_name', name);
            localStorage.setItem('is_logged_in', 'true');
            
            document.getElementById('auth-modal').classList.remove('show');
            checkAuthState();
            
            // Optional: show welcome message in AI chat
            setTimeout(() => {
                if(!document.getElementById('ai-chat-window').classList.contains('active')) {
                    toggleChat();
                }
                const aiBody = document.getElementById('ai-chat-body');
                const welcomeMsg = document.createElement('div');
                welcomeMsg.className = 'chat-message ai-message';
                welcomeMsg.textContent = `Welcome back, ${name}! Your client dashboard is now active. How can I assist you today?`;
                aiBody.appendChild(welcomeMsg);
                aiBody.scrollTop = aiBody.scrollHeight;
            }, 800);
        });
    }
});

function checkAuthState() {
    const isLoggedIn = localStorage.getItem('is_logged_in') === 'true';
    const userName = localStorage.getItem('user_name') || 'User';
    
    if (isLoggedIn) {
        document.body.classList.add('user-logged-in');
        const profileName = document.getElementById('user-profile-name');
        const avatar = document.getElementById('user-avatar-initial');
        if(profileName) profileName.textContent = userName;
        if(avatar) avatar.textContent = userName.charAt(0).toUpperCase();
    } else {
        document.body.classList.remove('user-logged-in');
    }
}

function handleLogout() {
    localStorage.removeItem('is_logged_in');
    localStorage.removeItem('user_name');
    checkAuthState();
    location.reload(); // Refresh to reset state
}


// AI Agent Logic
// AI Agent Logic
function toggleChat() {
    const chatWindow = document.getElementById('ai-chat-window');
    const verticalBar = document.getElementById('ai-vertical-bar');
    if (chatWindow) {
        chatWindow.classList.toggle('active');
        if(chatWindow.classList.contains('active')) {
            if(verticalBar) verticalBar.style.transform = "translateY(-50%) translateX(100%)";
        } else {
            if(verticalBar) verticalBar.style.transform = "translateY(-50%) translateX(0)";
        }
    }
}

function handleAIPress(e) {
    if(e.key === 'Enter') {
        sendAIMessage();
    }
}

const aiKnowledge = {
    'pricing': "Our individual services like posters start at PKR 500, while full web development projects start at PKR 2500. We also have bundle offers starting at $299!",
    'services': "Amna offers Web Development, Social Media Strategy, Content Creation, Story Writing, Video Creation, and Poster Designing.",
    'contact': "You can reach Amna via WhatsApp at +92 348 7667512 or email at amnarajabali512@gmail.com. Would you like me to open the contact form for you?",
    'about': "Amna Rajab Ali is a creative designer and developer focused on building meaningful digital experiences. She has worked on numerous viral campaigns and technical web projects.",
    'work': "Check out the 'Work' section on the homepage! We have detailed case studies for Podcast production, Viral campaigns, and Web platforms.",
    'story': "Amna is an accomplished Urdu writer. Her stories 'Gul-e-Zara' and 'The Lost Letter' are featured in the portfolio. You can even commission a custom story!",
    'login': "If you're a client, you can log in through the button in the navigation bar to access your dedicated dashboard and project files.",
    'hello': "Hi there! I'm Amna's AI assistant. I'm here to help you navigate the services and answer any questions about our creative work.",
    'hi': "Hello! How can I help you today?",
    'thanks': "You're very welcome! Is there anything else you'd like to know?",
    'thank you': "You're welcome! Happy to help.",
    'bye': "Goodbye! Feel free to reach out if you have more questions later.",
};

function sendAIMessage() {
    const input = document.getElementById('ai-input');
    const message = input.value.trim();
    if(message === '') return;

    const chatBody = document.getElementById('ai-chat-body');

    // Append User Message
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user-message';
    userMsg.textContent = message;
    chatBody.appendChild(userMsg);
    input.value = '';
    chatBody.scrollTop = chatBody.scrollHeight;

    // Show Typing Indicator
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'typing-indicator';
    typingIndicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
    chatBody.appendChild(typingIndicator);
    chatBody.scrollTop = chatBody.scrollHeight;

    // Simulate AI Response Delay
    setTimeout(() => {
        typingIndicator.remove();
        const aiMsg = document.createElement('div');
        aiMsg.className = 'chat-message ai-message';
        
        const lowerMsg = message.toLowerCase();
        let response = "I'm not exactly sure about that, but I can definitely help you book a consultation with Amna to discuss it! You can also check our Services section for more details.";

        // Keyword matching
        for (const key in aiKnowledge) {
            if (lowerMsg.includes(key)) {
                response = aiKnowledge[key];
                break;
            }
        }

        // Special context: If user asks about the "best" service
        if(lowerMsg.includes('best') || lowerMsg.includes('popular')) {
            response = "Our most popular service is the 'Growth Bundle' which includes a professional website and a month of social media content. It's truly our 'at best' offering for new brands!";
        }

        aiMsg.textContent = response;
        chatBody.appendChild(aiMsg);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 1500);
}

// Dynamic Content Loading for Service / Work pages (re-retained from previous steps)
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    
    // For service.html
    const serviceId = urlParams.get('id');
    const serviceTitleEl = document.getElementById('dynamic-service-title');
    if (serviceTitleEl && serviceId) {
        const servicesData = {
            'web': { title: 'Web Development', desc: 'Professional and modern website creation with clean, responsive, and user-friendly design.', price: 'PKR 2500' },
            'social': { title: 'Social Media Content', desc: 'Creative and engaging content for platforms such as Instagram and WhatsApp, including posts, captions, and strategies.', price: 'PKR 1200' },
            'content': { title: 'Content Creation', desc: 'Creative articles, scripts, and audience-friendly written content for different purposes.', price: 'PKR 800' },
            'story': { title: 'Story Writing', desc: 'Emotional, moral, and thriller-based stories written in an engaging and meaningful style. This service also includes idea development and story guidance.', price: 'PKR 1000' },
            'video': { title: 'Video Creation', desc: 'Concept development, storyboard planning, and script writing for short videos and reels.', price: 'PKR 1500' },
            'poster': { title: 'Poster Designing', desc: 'Simple and attractive poster designs with effective use of colors and layout.', price: 'PKR 500' }
        };

        const data = servicesData[serviceId];
        if (data) {
            serviceTitleEl.textContent = data.title;
            const descEl = document.getElementById('dynamic-service-desc');
            if(descEl) descEl.textContent = data.desc;
            const priceEl = document.getElementById('dynamic-service-price');
            if(priceEl) priceEl.textContent = `Starting at ${data.price}`;
        }
    }

    // For work.html
    const workId = urlParams.get('id');
    const workTitleEl = document.getElementById('dynamic-work-title');
    if (workTitleEl && workId) {
        const worksData = {
            'web': { title: 'E-Commerce Platform Redesign', category: 'Web Development', img: 'images/work-1.jpg', desc: 'A complete redesign and development of an e-commerce platform focusing on user experience, modern layout, and high conversion optimization. The project involved restructuring the user journey from product discovery to checkout.', concept: 'The core idea was to create a seamless, frictionless shopping experience with a clean, minimalist interface that highlights high-quality product imagery and builds brand trust.' },
            'social': { title: 'Viral Brand Engagement Campaign', category: 'Social Media Content', img: 'images/work-2.jpg', desc: 'A 30-day comprehensive social media campaign that increased brand engagement by 300%. The project involved crafting tailored posts, captivating captions, and a cohesive visual grid for Instagram and WhatsApp.', concept: 'We leveraged user-generated content and interactive story polls to build a community-driven narrative, turning passive followers into active brand advocates.' },
            'content': { title: 'Tech Startup Content Strategy', category: 'Content Creation', img: 'images/work-3.jpg', desc: 'A series of 12 in-depth articles, scripts, and newsletters explaining complex tech solutions to a mainstream audience. The content was distributed across blogs, email campaigns, and LinkedIn.', concept: 'The strategy focused on breaking down technical jargon into relatable everyday analogies, establishing the brand as an accessible, thought-provoking industry leader.' },
            'story': { title: 'The Lost Letter - Short Story', category: 'Story Writing', img: 'images/work-4.jpg', desc: 'An emotional and gripping short story published in a prominent literary platform. The narrative weaves complex character arcs and suspenseful plot twists.', concept: 'Exploring profound themes of nostalgia, missed connections, and the enduring power of written words across generations to evoke a deep emotional response from readers.' },
            'video': { title: 'Product Launch Promotional Reel', category: 'Video Creation', img: 'images/work-5.jpg', desc: 'A high-energy, fast-paced promotional reel designed specifically for TikTok and Instagram Reels. Included comprehensive storyboard planning and script writing.', concept: 'The concept centered around quick transitions, bold typography, and a trending audio track to maximize algorithm push and create an immediate, captivating viewer hook.' },
            'poster': { title: 'Annual Fine Arts Festival Poster', category: 'Poster Designing', img: 'images/work-6.jpg', desc: 'The official promotional poster branding pack for the city’s largest annual modern art festival, used for both digital promotions and large-scale physical print.', concept: 'Utilizing abstract geometry and a vibrant, high-contrast color palette to perfectly capture the chaotic yet beautiful energy of contemporary fine art.' }
        };

        const data = worksData[workId];
        if (data) {
            workTitleEl.textContent = data.title;
            const catEl = document.getElementById('dynamic-work-category');
            if(catEl) catEl.textContent = data.category;
            const imgEl = document.getElementById('dynamic-work-img');
            if(imgEl) imgEl.src = data.img;
            
            const descEl = document.getElementById('dynamic-work-desc');
            if(descEl) descEl.textContent = data.desc;
            
            const conceptEl = document.getElementById('dynamic-work-concept');
            if(conceptEl) conceptEl.textContent = data.concept;
        }
    }
    // For projects.html (Hybrid Portfolio / Store)
    const catId = urlParams.get('id');
    const catTitleEl = document.getElementById('cat-title');
    const projectsContainer = document.getElementById('projects-container');
    
    if (catTitleEl && catId && projectsContainer) {
        const categoriesData = {
            'web': { title: 'Web Development', desc: 'Browse my custom website projects and ready-to-use templates.' },
            'social': { title: 'Social Media Content', desc: 'Explore viral campaigns and purchase social media branding kits.' },
            'content': { title: 'Content Creation', desc: 'Read my published articles or order custom scripts.' },
            'story': { title: 'Story Writing', desc: 'Dive into my narrative worlds or commission a custom story.' },
            'video': { title: 'Video Creation', desc: 'Watch promotional reels and short films.' },
            'poster': { title: 'Poster Designing', desc: 'View my poster gallery or buy customizable poster templates.' }
        };

        if (categoriesData[catId]) {
            catTitleEl.textContent = categoriesData[catId].title;
            const catDescEl = document.getElementById('cat-desc');
            if(catDescEl) catDescEl.textContent = categoriesData[catId].desc;
            
            // Generate items for the selected category
            projectsContainer.innerHTML = '';
            
            if (catId === 'web') {
                projectsContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(400px, 1fr))';
                const webProjects = [
                    { 
                        title: 'AI Course Platform', 
                        url: 'https://ai-course-pied-three.vercel.app/', 
                        img: 'images/web-1.jpg',
                        desc: 'A futuristic e-learning platform showcasing dynamic dashboards, intelligent course tracking, and seamless integration.',
                        features: ['Responsive UI', 'Dark Mode', 'Animated Transitions', 'Student Portal']
                    },
                    { 
                        title: 'Toothpaste Branding', 
                        url: 'https://toothpaste-six.vercel.app/', 
                        img: 'images/web-2.jpg',
                        desc: 'A premium product landing page highlighting clean aesthetics, parallax scrolling, and high-conversion layouts.',
                        features: ['Product Showcase', 'Parallax Scroll', 'Minimalist', 'Conversion Focused']
                    },
                    { 
                        title: 'Universal Cart', 
                        url: 'https://universal-cart-uoue.vercel.app/', 
                        img: 'images/web-3.jpg',
                        desc: 'A powerful multi-vendor e-commerce template ready for heavy traffic. Features quick-add-to-cart and advanced product filtering.',
                        features: ['E-Commerce Ready', 'Advanced Filters', 'Fast Loading', 'Modern Cart']
                    },
                    { 
                        title: 'EduSnap', 
                        url: 'https://edusnap-nine.vercel.app/', 
                        img: 'images/web-4.jpg',
                        desc: 'A vibrant educational landing page designed to attract institutions and students with modern illustrations and clear calls to action.',
                        features: ['Vibrant Graphics', 'Clear CTAs', 'Brand Identity', 'Mobile First']
                    }
                ];
                webProjects.forEach((proj, index) => {
                    const featureTags = proj.features.map(f => `<span style="background: var(--secondary-bg); color: var(--text-primary); padding: 5px 12px; border-radius: 12px; font-size: 13px; font-weight: 600; border: 1px solid var(--border-color);">${f}</span>`).join('');
                    const itemHTML = `
                    <div class="portfolio-item reveal active" style="transition-delay: 0.${index}s; display: block; border: 1px solid var(--border-color); border-radius: 24px; overflow: hidden; background: var(--white); display: flex; flex-direction: column;">
                        <div class="item-img-wrapper" style="height: 250px; position: relative; flex-shrink: 0;">
                            <img src="${proj.img}" alt="${proj.title}" style="width: 100%; height: 100%; object-fit: cover; object-position: top;">
                        </div>
                        <div class="item-info" style="padding: 25px; text-align: left; display: flex; flex-direction: column; flex-grow: 1;">
                            <span class="category-label" style="display: inline-block; color: var(--accent-color); font-size: 13px; font-weight: 700; text-transform: uppercase;">Website ${index + 1}</span>
                            <h4 style="font-size: 22px; color: var(--text-primary); margin-top: 5px; font-family: var(--font-heading);">${proj.title}</h4>
                            <p style="margin-top: 10px; font-size: 14px; color: var(--text-secondary); line-height: 1.6;">${proj.desc}</p>
                            <div style="margin-top: 15px; display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 25px;">
                                ${featureTags}
                            </div>
                            <div style="margin-top: auto; display: flex; gap: 10px; justify-content: space-between;">
                                <a href="${proj.url}" target="_blank" style="flex: 1; text-align: center; color: var(--accent-color); border: 1px solid var(--accent-color); padding: 12px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 14px; background: rgba(0, 83, 198, 0.05); transition: all 0.3s;">View Live Demo</a>
                                <a href="index.html#contact" style="flex: 1; text-align: center; background: var(--accent-color); color: white; border: 1px solid var(--accent-color); padding: 12px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 14px; transition: all 0.3s;" onclick="window.open('https://wa.me/923487667512?text=Hi%20Amna,%20I%E2%80%99m%20interested%20in%20the%20' + encodeURIComponent('${proj.title}') + '%20template%20from%20your%20portfolio.')">Buy Template</a>
                            </div>
                        </div>
                    </div>
                    `;
                    projectsContainer.innerHTML += itemHTML;
                });
            } else if (catId === 'social') {
                projectsContainer.style.display = 'flex';
                projectsContainer.style.overflowX = 'auto';
                projectsContainer.style.gap = '25px';
                projectsContainer.style.paddingBottom = '40px';
                projectsContainer.style.scrollSnapType = 'x mandatory';
                projectsContainer.style.WebkitOverflowScrolling = 'touch';
                
                const socialProjects = [
                    { title: 'Brand Story Instagram Reel', img: 'images/social-cover.jpg', desc: 'A high-impact social media campaign featuring realistic cinematic characters and storytelling. Designed to boost engagement on Instagram and Facebook.', platforms: 'Instagram, Facebook' },
                    { title: 'Premium WhatsApp Branding', img: 'images/social-1.jpg', desc: 'A set of cohesive posters and status designs featuring professional, realistic character portraits and modern aesthetics.', platforms: 'WhatsApp, Telegram' },
                    { title: 'YouTube Content Strategy', img: 'images/poster-1.jpg', desc: 'Custom posters and thumbnails designed to drive traffic to your YouTube channel. Includes visual storytelling elements.', platforms: 'YouTube' },
                    { title: 'Professional Character Poster 1', img: 'images/poster-cover.jpg', desc: 'High-end realistic character poster for personal branding. Optimized for high visibility and engagement.', platforms: 'Cross-platform' },
                    { title: 'Professional Character Poster 2', img: 'images/social-cover.jpg', desc: 'A specialized poster series focused on creative services with realistic human elements.', platforms: 'Instagram' },
                    { title: 'Product Launch Social Pack', img: 'images/social-1.jpg', desc: 'A complete transformation of your social media feed with professional graphics and emotional storytelling.', platforms: 'Facebook, IG' },
                    { title: 'Storytelling Narrative Pack', img: 'images/poster-1.jpg', desc: 'High-detail realistic character renders combined with punchy, effective marketing text.', platforms: 'WhatsApp' },
                    { title: 'Influencer Style Brand Kit', img: 'images/poster-cover.jpg', desc: 'A modern, high-fashion inspired social media kit for creators looking to establish a premium presence.', platforms: 'YouTube, IG' }
                ];
                
                socialProjects.forEach((proj, index) => {
                    const itemHTML = `
                    <div class="portfolio-item reveal active" style="min-width: 340px; flex-shrink: 0; scroll-snap-align: start; transition-delay: 0.${index}s; display: block; border: 1px solid var(--border-color); border-radius: 24px; overflow: hidden; background: var(--white); display: flex; flex-direction: column;">
                        <div class="item-img-wrapper" style="height: 250px; position: relative; flex-shrink: 0;">
                            <div style="position: absolute; top: 15px; left: 15px; background: rgba(0,0,0,0.6); color: white; padding: 5px 12px; border-radius: 20px; font-size: 11px; z-index: 5;">${proj.platforms}</div>
                            <img src="${proj.img}" alt="${proj.title}" style="width: 100%; height: 100%; object-fit: cover;">
                        </div>
                        <div class="item-info" style="padding: 25px; text-align: left; display: flex; flex-direction: column; flex-grow: 1;">
                            <span class="category-label" style="display: inline-block; color: var(--accent-color); font-size: 13px; font-weight: 700; text-transform: uppercase;">Poster ${index + 1}</span>
                            <h4 style="font-size: 22px; color: var(--text-primary); margin-top: 5px; font-family: var(--font-heading);">${proj.title}</h4>
                            <p style="margin-top: 10px; font-size: 14px; color: var(--text-secondary); line-height: 1.6;">${proj.desc}</p>
                            
                            <div style="margin-top: 20px; font-size: 13px; color: var(--text-secondary);">
                                <strong>Contact:</strong> +92 348 7667512
                            </div>

                            <div style="margin-top: auto; padding-top: 25px; display: flex; gap: 10px; justify-content: space-between;">
                                <a href="javascript:void(0)" onclick="window.open('https://wa.me/923487667512?text=Hi%20Amna,%20I%E2%80%99d%20like%20to%20know%20more%20about%20your%20' + encodeURIComponent('${proj.title}') + '%20service.')" style="flex: 1; text-align: center; color: var(--accent-color); border: 2px solid var(--accent-color); padding: 12px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 14px; transition: all 0.3s; background: rgba(0, 83, 198, 0.05);">Message on WhatsApp</a>
                                <a href="index.html#contact" style="flex: 1; text-align: center; background: var(--accent-color); color: white; border: 2px solid var(--accent-color); padding: 12px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 14px; transition: all 0.3s;" onclick="window.open('https://wa.me/923487667512?text=Hi%20Amna,%20I%E2%80%99d%20like%20to%20discuss%20a%20custom%20' + encodeURIComponent('${proj.title}') + '%20project%20based%20on%20your%20portfolio.')">Order Similar</a>
                            </div>
                        </div>
                    </div>
                    `;
                    projectsContainer.innerHTML += itemHTML;
                });
            } else if (catId === 'story') {

                const storyProjects = [
                    { 
                        title: 'وہ لڑکی جو تاریخ کی کتابوں میں کھو جاتی تھی', 
                        url: 'story-2.html', 
                        img: 'images/story-2.jpg',
                        desc: 'A deeply inspiring Urdu story about Ayesha, a young secluded scholar who uncovers a hidden piece of Islamic history and revives the lost legacy of her great-grandfather in historical Bukhara.',
                        features: ['Islamic History', 'Historical Fiction', 'Faith & Knowledge', 'Urdu Classic']
                    },
                    { 
                        title: '🌙 گُلِ زارا — ایک جنّی بیٹی کا سفر', 
                        url: 'story-1.html', 
                        img: 'images/story-1.jpg',
                        desc: 'A captivating and emotional Urdu fantasy short story about Gul-e-Zara, a half-jinn girl whose journey spans revenge, forgiveness, and the eternal power of love.',
                        features: ['Fantasy Drama', 'Urdu Fiction', 'Original Concept', 'Emotional Magic']
                    }
                ];
                
                storyProjects.forEach((proj, index) => {
                    const featureTags = proj.features.map(f => `<span style="background: var(--secondary-bg); color: var(--text-primary); padding: 5px 12px; border-radius: 12px; font-size: 13px; font-weight: 600; border: 1px solid var(--border-color);">${f}</span>`).join('');
                    const itemHTML = `
                    <div class="portfolio-item reveal active" style="transition-delay: 0.${index}s; display: block; border: 1px solid var(--border-color); border-radius: 24px; overflow: hidden; background: var(--white); display: flex; flex-direction: column;">
                        <div class="item-img-wrapper" style="height: 250px; position: relative; flex-shrink: 0;">
                            <img src="${proj.img}" alt="${proj.title}" style="width: 100%; height: 100%; object-fit: cover; object-position: top;">
                        </div>
                        <div class="item-info" style="padding: 25px; text-align: left; display: flex; flex-direction: column; flex-grow: 1;">
                            <span class="category-label" style="display: inline-block; color: var(--accent-color); font-size: 13px; font-weight: 700; text-transform: uppercase;">Published Story</span>
                            <h4 style="font-size: 22px; color: var(--text-primary); margin-top: 5px; font-family: 'Noto Nastaliq Urdu', var(--font-heading); line-height: 1.6;">${proj.title}</h4>
                            <p style="margin-top: 10px; font-size: 14px; color: var(--text-secondary); line-height: 1.6;">${proj.desc}</p>
                            <div style="margin-top: 15px; display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 25px;">
                                ${featureTags}
                            </div>
                            <div style="margin-top: auto; display: flex; gap: 10px; justify-content: space-between;">
                                <a href="${proj.url}" style="flex: 1; text-align: center; color: var(--accent-color); border: 2px solid var(--accent-color); padding: 12px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 14px; transition: all 0.3s;">Read the Story</a>
                                <a href="index.html#contact" style="flex: 1; text-align: center; background: var(--accent-color); color: white; border: 2px solid var(--accent-color); padding: 12px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 14px; transition: all 0.3s;" onclick="window.open('https://wa.me/923487667512?text=Hi%20Amna,%20I%E2%80%99d%20like%20to%20discuss%20a%20story%20writing%20project%20inspired%20by%20' + encodeURIComponent('${proj.title}') + '.')">Order Similar Story</a>
                            </div>
                        </div>
                    </div>
                    `;
                    projectsContainer.innerHTML += itemHTML;
                });
            } else if (catId === 'content') {
                const contentProjects = [
                    {
                        title: 'The Growth Journal',
                        url: 'case-study-growth.html',
                        img: 'images/content-1.jpg',
                        category: 'Written Content Funnel',
                        desc: 'A 3-month content funnel that turned a B2B brand’s blog into a lead-generating machine. 40% increase in email signups, 25% boost in website traffic.'
                    },
                    {
                        title: 'Viral in 30 Days',
                        url: 'case-study-viral.html',
                        img: 'images/content-2.jpg',
                        category: 'Visual Storytelling Campaign',
                        desc: 'A visual-first campaign for a lifestyle brand that generated 2M+ reach, 50K+ engagement, and 1,200+ new followers in one month.'
                    },
                    {
                        title: 'Voices Unheard',
                        url: 'case-study-podcast.html',
                        img: 'images/content-3.jpg',
                        category: 'Podcast Production',
                        desc: 'End-to-end podcast production for a thought leader, from concept to launch, reaching 10K+ downloads in first 3 months.'
                    },
                    {
                        title: 'The Holistic Launch',
                        url: 'case-study-holistic.html',
                        img: 'images/content-4.jpg',
                        category: 'Integrated Marketing',
                        desc: 'A 360° content campaign for a product launch that combined blog, video, email, social, and influencer content, driving 300% sales above target.'
                    }
                ];

                contentProjects.forEach((proj, index) => {
                    const itemHTML = `
                    <div class="portfolio-item reveal active" style="transition-delay: 0.${index}s; display: block; border: 1px solid var(--border-color); border-radius: 20px; overflow: hidden; background: var(--white); display: flex; flex-direction: column; box-shadow: 0 4px 15px rgba(0,0,0,0.05);">
                        <div class="item-img-wrapper" style="height: 250px; position: relative; flex-shrink: 0;">
                            <img src="${proj.img}" alt="${proj.title}" style="width: 100%; height: 100%; object-fit: cover; object-position: center;">
                        </div>
                        <div class="item-info" style="padding: 25px; text-align: left; display: flex; flex-direction: column; flex-grow: 1;">
                            <span class="category-label" style="display: inline-block; color: var(--accent-color); font-size: 13px; font-weight: 700; text-transform: uppercase;">${proj.category}</span>
                            <h4 style="font-size: 22px; color: var(--text-primary); margin-top: 5px; font-family: var(--font-heading); line-height: 1.4;">${proj.title}</h4>
                            <p style="margin-top: 10px; font-size: 14px; color: var(--text-secondary); line-height: 1.6;">${proj.desc}</p>
                            
                            <div style="margin-top: auto; padding-top: 25px; display: flex; justify-content: flex-start;">
                                <a href="${proj.url}" style="display: inline-block; background: var(--navy-blue); color: white; border: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; text-decoration: none; font-size: 14px; transition: all 0.3s; box-shadow: 0 4px 10px rgba(10, 28, 58, 0.2);">View Case Study</a>
                            </div>
                        </div>
                    </div>
                    `;
                    projectsContainer.innerHTML += itemHTML;
                });
            } else {
                for(let i=1; i<=3; i++) {
                    const itemHTML = `
                    <div class="portfolio-item reveal active" style="transition-delay: 0.${i-1}s; display: block; border: 1px solid var(--border-color); border-radius: 24px; overflow: hidden; background: var(--white); display: flex; flex-direction: column;">
                        <div class="item-img-wrapper" style="height: 250px; position: relative; flex-shrink: 0;">
                            <img src="images/${catId}-${i}.jpg" alt="${categoriesData[catId].title} Project ${i}" style="width: 100%; height: 100%; object-fit: cover;">
                        </div>
                        <div class="item-info" style="padding: 25px; text-align: left; display: flex; flex-direction: column; flex-grow: 1;">
                            <span class="category-label" style="display: inline-block; color: var(--accent-color); font-size: 13px; font-weight: 700; text-transform: uppercase;">Project ${i}</span>
                            <h4 style="font-size: 22px; color: var(--text-primary); margin-top: 5px; font-family: var(--font-heading);">${categoriesData[catId].title} Showcase</h4>
                            <p style="margin-top: 10px; font-size: 14px; color: var(--text-secondary); line-height: 1.6;">Details and links for this specific item will be added here once you provide them.</p>
                            
                            <div style="margin-top: auto; padding-top: 25px; display: flex; gap: 10px; justify-content: space-between;">
                                <a href="#" style="flex: 1; text-align: center; color: var(--accent-color); border: 2px solid var(--accent-color); padding: 12px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 14px; transition: all 0.3s;">View Details</a>
                                <a href="index.html#contact" style="flex: 1; text-align: center; background: var(--accent-color); color: white; border: 2px solid var(--accent-color); padding: 12px; border-radius: 30px; font-weight: 600; text-decoration: none; font-size: 14px; transition: all 0.3s;">Order Custom</a>
                            </div>
                        </div>
                    </div>
                    `;
                    projectsContainer.innerHTML += itemHTML;
                }
            }
        }
    }
});

// Generic Form Handler
function handleFormSubmission(e) {
    e.preventDefault();
    const form = e.target;
    const successMsg = form.parentElement.querySelector('.success-msg');
    const userName = form.querySelector('input[name="name"]')?.value || "there";
    const service = form.querySelector('select[name="service"]')?.value || "a project";
    
    if (successMsg) successMsg.style.display = 'block';
    
    setTimeout(() => {
        form.reset();
        if (successMsg) successMsg.style.display = 'none';
        
        // Hide modal if form is in modal
        if(form.closest('.modal')) {
            form.closest('.modal').classList.remove('show');
        }

        // CUSTOM INTEGRATION: Open AI Chat after contact form submission
        setTimeout(() => {
            if(!document.getElementById('ai-chat-window').classList.contains('active')) {
                toggleChat();
            }
            const aiBody = document.getElementById('ai-chat-body');
            const welcomeMsg = document.createElement('div');
            welcomeMsg.className = 'chat-message ai-message';
            welcomeMsg.innerHTML = `Hi ${userName}! I see you just requested a quote for <strong>${service}</strong>. I've sent your details to Amna. <br><br>While you wait, do you have any specific questions about our process?`;
            aiBody.appendChild(welcomeMsg);
            aiBody.scrollTop = aiBody.scrollHeight;
        }, 500);

    }, 2000);
    return false;
}
// Pixel Magic Effect Logic
const pixelMagicText = document.querySelector('.pixel-magic-text');
if (pixelMagicText) {
    let particleCount = 0;
    const maxParticles = 30;

    pixelMagicText.addEventListener('mousemove', (e) => {
        particleCount++;
        if (particleCount % 3 !== 0) return; // Throttle particle creation

        const rect = pixelMagicText.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        createPixel(x, y);
    });

    function createPixel(x, y) {
        const pixel = document.createElement('div');
        pixel.className = 'pixel-magic-sparkle';
        
        // Random size and color variation
        const size = Math.random() * 5 + 3;
        pixel.style.width = `${size}px`;
        pixel.style.height = `${size}px`;
        
        // Random magical colors (White, Gold, Royal Blue)
        const colors = ['#FFFFFF', '#D4AF37', '#0053C6', '#93C5FD'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        pixel.style.background = randomColor;
        pixel.style.boxShadow = `0 0 10px ${randomColor}`;
        
        // Position
        pixel.style.left = `${x}px`;
        pixel.style.top = `${y}px`;
        pixel.style.opacity = '1';
        
        // Random movement
        const moveX = (Math.random() - 0.5) * 120;
        const moveY = (Math.random() - 0.5) * 120;
        
        pixelMagicText.appendChild(pixel);

        // Animate
        const animation = pixel.animate([
            { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
            { transform: `translate(${moveX}px, ${moveY}px) scale(0.2) rotate(45deg)`, opacity: 0 }
        ], {
            duration: 1200 + Math.random() * 800,
            easing: 'cubic-bezier(0.1, 0.9, 0.2, 1)'
        });

        animation.onfinish = () => pixel.remove();
    }
}
