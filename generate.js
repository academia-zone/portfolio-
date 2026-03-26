const fs = require('fs');
const path = require('path');

const targetDir = 'c:\\Users\\TCA\\Desktop\\content creator';

const projects = [
    {
        id: 'growth',
        category: 'Content Strategy / Written Content',
        title: 'The Growth Journal',
        img: 'images/content-1.jpg',
        shortDesc: 'A 3-month content funnel that turned a B2B brand’s blog into a lead-generating machine. 40% increase in email signups, 25% boost in website traffic.',
        challenge: 'The brand had a blog but no strategy; posts were random with low readership.',
        solution: `<ul>
            <li><strong>Ideation:</strong> Keyword research, audience personas, editorial calendar.</li>
            <li><strong>Production:</strong> 12 long-form blog posts (1500+ words each), 3 ebooks, weekly newsletters.</li>
            <li><strong>Distribution:</strong> Scheduled via social media, LinkedIn articles, and email segmentation.</li>
            <li><strong>Repurposing:</strong> Each blog turned into 5 social snippets, 1 infographic, 1 LinkedIn carousel.</li>
            <li><strong>Optimization:</strong> SEO audit, A/B tested headlines, tracked open rates and conversions.</li>
        </ul>`,
        results: '40% increase in email subscribers, 25% organic traffic growth, 12 qualified leads/month.',
        testimonial: '“Amna didn’t just write; she built a system. Our content now works for us 24/7.”',
        buttonText: 'Book a Content Funnel Strategy',
        serviceName: 'Content Creation'
    },
    {
        id: 'viral',
        category: 'Visual Content / Social Media',
        title: 'Viral in 30 Days',
        img: 'images/content-2.jpg',
        shortDesc: 'A visual-first campaign for a lifestyle brand that generated 2M+ reach, 50K+ engagement, and 1,200+ new followers in one month.',
        challenge: 'Low visibility, inconsistent visual identity, no video content.',
        solution: `<ul>
            <li><strong>Strategy:</strong> Identified trending audio, competitor gaps, and audience preferences.</li>
            <li><strong>Production:</strong> 15 short-form videos (Reels/TikTok) with storytelling hooks, 20 static posts, 5 infographics.</li>
            <li><strong>Distribution:</strong> Scheduled at peak times, cross-posted to Pinterest and TikTok.</li>
            <li><strong>Repurposing:</strong> Reels turned into YouTube Shorts, static posts into Pinterest pins, infographics into LinkedIn carousels.</li>
            <li><strong>Optimization:</strong> A/B tested cover images, captions, and posting times; used analytics to double down on high-performing content.</li>
        </ul>`,
        results: '2M+ reach, 50K+ engagements, 1,200+ new followers, 15% increase in website clicks.',
        testimonial: '“Amna’s visuals told our story in a way words couldn’t. Our brand finally has a voice that stands out.”',
        buttonText: 'Book a Visual Content Campaign',
        serviceName: 'Video Creation'
    },
    {
        id: 'podcast',
        category: 'Audio Content / Podcast Production',
        title: 'Voices Unheard',
        img: 'images/content-3.jpg',
        shortDesc: 'End-to-end podcast production for a thought leader, from concept to launch, reaching 10K+ downloads in first 3 months.',
        challenge: 'Expert had valuable insights but no podcast strategy or production capacity.',
        solution: `<ul>
            <li><strong>Ideation:</strong> Defined niche, episode topics, guest list, episode format.</li>
            <li><strong>Production:</strong> Recorded, edited, mixed audio; created intro/outro music, episode titles, show notes.</li>
            <li><strong>Distribution:</strong> Launched on Apple Podcasts, Spotify, Google Podcasts; promoted via social snippets.</li>
            <li><strong>Repurposing:</strong> Each episode turned into blog post, 3 social clips, quote graphics, LinkedIn article.</li>
            <li><strong>Optimization:</strong> SEO-optimized show notes, tracked downloads by episode, refined guest outreach.</li>
        </ul>`,
        results: '10K+ downloads in first quarter, featured in “New & Noteworthy” on Apple Podcasts, 500+ newsletter signups.',
        testimonial: '“Amna took my idea and turned it into a professional podcast that sounds like it’s been running for years.”',
        buttonText: 'Book a Podcast Launch Package',
        serviceName: 'Content Creation'
    },
    {
        id: 'holistic',
        category: 'Integrated Content Marketing / Full Cycle',
        title: 'The Holistic Launch',
        img: 'images/content-4.jpg',
        shortDesc: 'A 360° content campaign for a product launch that combined blog, video, email, social, and influencer content, driving 300% sales above target.',
        challenge: 'New product launch needed awareness, education, and conversion within 6 weeks.',
        solution: `<ul>
            <li><strong>Strategy:</strong> Developed content pillars, audience journey map, and KPI dashboard.</li>
            <li><strong>Production:</strong><br>
                - Written: 5 blog posts, 10 email sequences, 20 social captions, press release.<br>
                - Visual: 3 explainer videos, 15 Reels, 20 static graphics, infographic.<br>
                - Audio: 2 podcast episodes (hosted by founder) with show notes.</li>
            <li><strong>Distribution:</strong> Multi-channel scheduling (LinkedIn, Instagram, YouTube, email) with retargeting ads.</li>
            <li><strong>Repurposing:</strong> Video snippets became Reels; blog content became LinkedIn carousels; podcast clips became quote graphics.</li>
            <li><strong>Optimization:</strong> Daily monitoring of engagement, click-through, and conversions; adjusted messaging and visuals based on real-time data.</li>
        </ul>`,
        results: '300% sales above target, 150% increase in website traffic, 2,000+ email subscribers gained.',
        testimonial: '“Amna orchestrated a content symphony. Every piece fit perfectly, and the results blew us away.”',
        buttonText: 'Book a Full-Service Content Campaign',
        serviceName: 'Content Creation'
    }
];

const template = (proj) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${proj.title} - Amna Rajab Ali | Case Study</title>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">
    <style>
        .cs-hero {
            padding: 160px 0 80px;
            background: var(--navy-blue);
            color: var(--white);
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        .cs-hero-bg {
            position: absolute; top:0; left:0; width:100%; height:100%; object-fit: cover; opacity: 0.15; z-index: 0;
        }
        .cs-content-wrapper {
            position: relative; z-index: 1;
            max-width: 800px; margin: 0 auto;
        }
        .cs-category {
            color: var(--accent-color); font-weight: 700; letter-spacing: 2px; text-transform: uppercase; font-size: 13px; margin-bottom: 20px; display: inline-block;
        }
        .cs-title {
            font-family: var(--font-heading); font-size: 56px; margin-bottom: 20px; line-height: 1.1;
        }
        .cs-desc {
            font-size: 18px; color: rgba(255,255,255,0.8); line-height: 1.6;
        }
        .cs-layout {
            display: grid; grid-template-columns: 1.5fr 1fr; gap: 60px; padding: 100px 0;
        }
        @media (max-width: 900px) { .cs-layout { grid-template-columns: 1fr; gap: 40px; } }
        .cs-card {
            background: var(--white); border-radius: 20px; padding: 40px; box-shadow: 0 10px 40px rgba(0,0,0,0.03); border: 1px solid var(--border-color);
        }
        .cs-heading {
            font-family: var(--font-heading); font-size: 28px; color: var(--navy-blue); margin-bottom: 20px;
        }
        .cs-text {
            color: var(--text-secondary); line-height: 1.8; font-size: 16px; margin-bottom: 30px;
        }
        .cs-list {
            margin-bottom: 30px; padding-left: 20px;
        }
        .cs-list li {
            margin-bottom: 12px; color: var(--text-secondary); line-height: 1.6; font-size: 15px;
        }
        .cs-list strong { color: var(--text-primary); }
        .cs-metrics-box {
            background: #FAFAFA; padding: 30px; border-radius: 16px; margin-bottom: 30px; border-left: 4px solid var(--accent-color);
        }
        .cs-metrics-title {
            font-weight: 700; font-size: 14px; text-transform: uppercase; color: var(--accent-color); margin-bottom: 15px;
        }
        .cs-testimonial {
            background: var(--navy-blue); color: var(--white); padding: 40px; border-radius: 16px; position: relative;
        }
        .cs-testimonial::before {
            content: "''"; position: absolute; top: 20px; left: 20px; font-size: 60px; font-family: serif; color: rgba(255,255,255,0.1); line-height: 1;
        }
        .cs-btn-container { text-align: center; margin-top: 60px; margin-bottom: 80px; }
    </style>
</head>
<body style="background-color: var(--primary-bg);">

    <!-- Navbar -->
    <nav class="navbar">
        <div class="container nav-content">
            <a href="index.html" class="logo">AmnaCreatives</a>
            <div class="nav-links">
                <a href="index.html#projects">Work</a>
                <a href="index.html#about">About</a>
                <a href="index.html#services">Services</a>
                <a href="index.html#blog">Blog</a>
                <a href="index.html#contact">Contact</a>
            </div>
            <a href="index.html#contact" class="btn btn-outline-navy">Let's Talk</a>
        </div>
    </nav>

    <header class="cs-hero">
        <img src="${proj.img}" alt="${proj.title} Cover" class="cs-hero-bg">
        <div class="container cs-content-wrapper">
            <span class="cs-category">${proj.category}</span>
            <h1 class="cs-title">${proj.title}</h1>
            <p class="cs-desc">${proj.shortDesc}</p>
        </div>
    </header>

    <div class="container cs-layout">
        <!-- Left Column -->
        <div class="cs-left">
            <div class="cs-card">
                <h2 class="cs-heading">The Challenge</h2>
                <p class="cs-text">${proj.challenge}</p>
                <hr style="border: none; border-top: 1px solid var(--border-color); margin: 40px 0;">
                <h2 class="cs-heading">The Solution</h2>
                <div class="cs-list">
                    ${proj.solution}
                </div>
            </div>
        </div>

        <!-- Right Column -->
        <div class="cs-right">
            <div class="cs-metrics-box">
                <div class="cs-metrics-title">Key Results</div>
                <p style="font-size: 18px; font-weight: 600; color: var(--navy-blue); line-height: 1.5;">${proj.results}</p>
            </div>

            <div class="cs-testimonial">
                <p style="font-size: 18px; font-style: italic; line-height: 1.6; position: relative; z-index: 1;">${proj.testimonial}</p>
                <p style="margin-top: 20px; font-size: 14px; font-weight: 600; color: var(--accent-color);">— Project Client</p>
            </div>
        </div>
    </div>

    <div class="container cs-btn-container">
        <h3 style="font-size: 32px; font-family: var(--font-heading); color: var(--navy-blue); margin-bottom: 20px;">Ready for similar results?</h3>
        <a href="index.html#contact" onclick="window.open('https://wa.me/923487667512?text=Hi%20Amna,%20I%E2%80%99m%20interested%20in%20a%20${encodeURIComponent(proj.serviceName)}%20project.')" class="btn btn-navy" style="padding: 18px 40px; font-size: 18px;">${proj.buttonText}</a>
    </div>

    <!-- Footer base (Simplified) -->
    <footer class="footer" style="background-color: var(--text-primary); color: var(--white); border: none;">
        <div class="container footer-content" style="padding: 40px 0; text-align: center;">
            <a href="index.html" class="logo footer-logo" style="color: var(--white);">AmnaCreatives</a>
            <p style="color: rgba(255,255,255,0.6); margin-top: 20px;">&copy; 2026 Amna Rajab Ali – All Rights Reserved</p>
        </div>
    </footer>

</body>
</html>`;

projects.forEach(p => {
    fs.writeFileSync(path.join(targetDir, \`case-study-\${p.id}.html\`), template(p));
});
console.log("Successfully generated all case study files!");
