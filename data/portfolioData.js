// Single source of truth. Every value below was extracted from your original index.html.
export const profile = {
  name: 'Sunil Kumar',
  title: 'Full-Stack Developer & Creator',
  roles: ['Full-Stack Developer', 'Discord Bot Engineer', 'Video Creator', 'Founder of Aurora Club'],
  lead: 'MCA student at JSS University Noida, Full-Stack Developer, Discord Bot Developer, and Founder of Aurora Club. Built 20+ Discord bots, a 2,000+ member community, and multiple production web applications.',
  email: 'sunily7712@gmail.com',
  resume: 'https://drive.google.com/file/d/1s3-j3s8rRNCULtCTFoEoy-cEMtWVk12k/view?usp=drivesdk',
  site: 'https://sunilkumar.pages.dev/',
  photo: '/sunil.jpg',
  status: 'Open to work',
  school: 'MCA at JSS University, Noida',
  badges: ['Open to opportunities', '3+ years coding', 'India'],
  bio: [
    'I’m **Sunil Kumar** — a full-stack developer and digital creator currently pursuing my MCA at JSS University, Noida. My work sits at the intersection of clean engineering and bold creative vision.',
    'I specialize in building **full-stack web applications**, **Discord bots**, and **video content** that connect with real audiences. Whether it’s a 3D-powered portfolio or a bot serving 1,000+ members, I bring the same obsessive attention to detail.',
    'When I’m not coding, you’ll find me exploring new technologies, editing videos for my community, or dreaming up the next ambitious project.',
  ],
  info: [
    ['Location', 'India'], ['Education', 'MCA, JSS University'], ['Speciality', 'Full-Stack Development'],
    ['Stack', 'JS, Node, React'], ['Email', 'sunily7712@gmail.com'], ['Status', 'Open to work'],
  ],
  contactLine: 'Open to full-time roles, freelance projects, and ambitious collaborations. If you’re building something exciting, I want to be part of it.',
};

export const stats = [
  { n: 20, label: 'Bots built' }, { n: 2000, label: 'Community members' }, { n: 15, label: 'Projects' },
];

export const techs = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Three.js', 'Node.js', 'Python', 'MongoDB', 'Git', 'Discord.js', 'YouTube API', 'UI / UX', 'Motion Design', 'Figma', 'TypeScript'];

export const skills = {
  Frontend: [['HTML & CSS', 100], ['JavaScript', 95], ['React', 75], ['Three.js', 70]],
  Backend: [['Node.js', 90], ['Python', 85], ['MongoDB', 80], ['Git & GitHub', 88]],
  Creative: [['Video Editing', 92], ['UI / UX Design', 85], ['Motion Graphics', 78], ['Content Creation', 95]],
};
export const skillColors = { Frontend: '#4C8DFF', Backend: '#7CF2D4', Creative: '#FDE68A' };

export const experience = [
  {
    role: 'Full-Stack Web Developer Intern', date: 'Jan 2026 — Mar 2026', org: 'EDXcellence LLP, Remote',
    points: [
      'Engineered responsive web apps with JavaScript (ES6+), HTML5, and CSS3, improving cross-browser UI performance by 25%.',
      'Architected RESTful APIs using Node.js/Express.js, achieving a 30% latency reduction and handling 500+ daily requests with fault-tolerant patterns.',
      'Optimized MongoDB schemas and contributed to CI/CD pipelines and Agile sprints with strong cross-functional collaboration.',
    ],
  },
  {
    role: 'Founder & Discord Bot Developer', date: '2022 — Present', org: 'Aurora Club & Independent Projects, Remote',
    points: [
      'Founded and scaled Aurora Club, a Discord community, to 2,000+ members as founder and lead developer.',
      'Architected 20+ automation bots serving 1,000+ active users across servers via real-time event-driven Node.js/Discord.js systems, sustaining 99.9% uptime through VPS hardening and PM2 process management.',
      'Eliminated 80%+ manual operations through webhook and API-based automation for moderation and user engagement.',
    ],
  },
];
export const certs = [['AWS Technical Essentials', 'Amazon Web Services'], ['Google Gemini Certified Student', 'Google']];

// preview: URL of an .mp4/.webm to play on the 3D panel. caseStudy: optional long write-up. image: optional screenshot for the modal.
export const projects = [
  { title: 'Anvil Studio', category: 'Web', subtitle: 'Web & cloud studio', description: 'Websites, game servers, VPS setup, bots and SEO for clients across India, at fixed prices.', tags: ['Web Dev', 'Game Servers', 'VPS & DevOps', 'Bots'], links: [{ label: 'Live', href: 'https://anvilstudio.vercel.app' }] },
  { title: 'StackPilot', category: 'Web', subtitle: 'Deployment platform', description: 'Upload a ZIP or paste a GitHub URL; it detects the framework and deploys to Vercel, Netlify or Render from the user’s own account.', tags: ['Express', 'MongoDB', 'Vite', 'OAuth'], links: [{ label: 'Live', href: 'https://stackpilotdev.vercel.app/' }, { label: 'Source', href: 'https://github.com/realsunil/StackPilot' }] },
  { title: 'AuroraKart', category: 'Web', subtitle: 'E-commerce store', description: 'A full storefront built with React.', tags: ['React', 'JavaScript', 'E-Commerce'], links: [{ label: 'Live', href: 'https://aurorakart.vercel.app/' }] },
  { title: 'AuroraStoreX', category: 'Web', subtitle: 'E-commerce store', description: 'A second storefront, hosted on Netlify.', tags: ['JavaScript', 'E-Commerce', 'Netlify'], links: [{ label: 'Live', href: 'https://aurorastorex.netlify.app/' }] },
  { title: 'Aurora Discord Server', category: 'Community', subtitle: 'Community', description: 'The home of Aurora Club.', tags: ['Community', 'Discord', '2,000+ Members'], links: [{ label: 'Join', href: 'https://discord.gg/NStzW7sVRw' }] },
  { title: 'MultiTube Player', category: 'Web', subtitle: 'Web app', description: 'Play multiple YouTube videos in one place.', tags: ['HTML', 'CSS', 'JavaScript', 'YouTube API'], links: [{ label: 'Live', href: 'https://realsunil.github.io/MultiTube/' }, { label: 'Source', href: 'https://github.com/realsunil/MultiTube' }] },
  { title: 'OwO Farming Bot', category: 'Bots', subtitle: 'Discord bot', description: 'Automation for Discord.', tags: ['JavaScript', 'Discord Bot', 'Automation'], links: [{ label: 'Live', href: 'https://realsunil.github.io/owo-farming-bot/' }] },
  { title: 'Steam Account Checker', category: 'Tools', subtitle: 'Tool', description: 'A Python automation tool.', tags: ['Python', 'Automation', 'Tool'], links: [{ label: 'Source', href: 'https://github.com/realsunil/steam_checker' }] },
  { title: 'DevForge Studio', category: 'Bots', subtitle: 'Organization', description: 'An organization of Discord bots with full moderation.', tags: ['Node.js', 'Discord.js', 'Full Moderation', 'Organization'], links: [{ label: 'Explore', href: 'https://github.com/DevForge-studio' }] },
];

export const socials = [
  ['GitHub', 'https://github.com/realsunil'], ['LinkedIn', 'https://linkedin.com/in/sunilkofficial'],
  ['Instagram', 'https://instagram.com/realsunil__'], ['Discord', 'https://discord.gg/NStzW7sVRw'],
  ['DevForge Studio', 'https://github.com/DevForge-studio'], ['YouTube', 'https://www.youtube.com/@sunilgaming_op'],
];
