export const NAV_LINKS = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
]

export const SOCIAL_LINKS = {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    email: 'your.email@example.com',
}

export const RESUME_URL = '/resume.pdf'

export const PERSONAL_INFO = {
    name: 'Your Name',
    role: 'Engineering Student & Developer',
    tagline: 'Building intelligent systems at the intersection of',
    highlights: ['React', 'IoT', 'AI', 'Embedded Systems'],
    summary: `3rd-year Computer Engineering student passionate about creating smart, scalable solutions. 
  I specialize in full-stack React development, IoT systems with ESP32, and AI-powered applications. 
  Currently seeking internship opportunities where I can contribute to impactful, real-world projects.`,
    location: 'India',
}

export const SKILLS = {
    'Frontend': [
        { name: 'React', level: 90 },
        { name: 'JavaScript (ES2022+)', level: 88 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'TypeScript', level: 72 },
        { name: 'Vite / Webpack', level: 78 },
    ],
    'IoT & Embedded': [
        { name: 'ESP32 / Arduino', level: 88 },
        { name: 'MQTT Protocol', level: 80 },
        { name: 'Embedded C/C++', level: 75 },
        { name: 'Raspberry Pi', level: 70 },
        { name: 'Sensor Integration', level: 82 },
    ],
    'AI & ML': [
        { name: 'Python', level: 85 },
        { name: 'TensorFlow / Keras', level: 72 },
        { name: 'OpenCV', level: 70 },
        { name: 'Scikit-learn', level: 68 },
        { name: 'Jupyter / Colab', level: 80 },
    ],
    'Backend & Tools': [
        { name: 'Node.js', level: 75 },
        { name: 'Git & GitHub', level: 88 },
        { name: 'Docker', level: 60 },
        { name: 'Firebase', level: 72 },
        { name: 'REST APIs', level: 85 },
    ],
}

export const PROJECTS = [
    {
        id: 1,
        title: 'Smart Leaf Disease Detector',
        description:
            'End-to-end IoT + AI system using ESP32-CAM to capture plant images and classify diseases using a TensorFlow CNN model, with real-time results via MQTT dashboard.',
        tags: ['ESP32', 'TensorFlow', 'Python', 'MQTT', 'React'],
        github: 'https://github.com/yourusername/leaf-disease-detector',
        live: null,
        featured: true,
        gradient: 'from-cyan-500/20 to-emerald-500/10',
        icon: '🌿',
        status: 'Completed',
    },
    {
        id: 2,
        title: 'Futuristic Portfolio V2',
        description:
            'This very portfolio — built with React Three Fiber, Framer Motion, and Lenis smooth scroll. Features a 3D cinematic hero, scroll-driven animations, and a dark futuristic design system.',
        tags: ['React', 'Three.js', 'Framer Motion', 'Vite', 'Tailwind'],
        github: 'https://github.com/yourusername/portfolio',
        live: 'https://yourportfolio.vercel.app',
        featured: true,
        gradient: 'from-purple-500/20 to-cyan-500/10',
        icon: '🚀',
        status: 'Live',
    },
    {
        id: 3,
        title: 'ParkEase — Parking Marketplace',
        description:
            'Full-stack parking space marketplace with real-time availability, Google Maps integration, Razorpay payments, host & driver dashboards, and JWT authentication.',
        tags: ['React', 'Node.js', 'MongoDB', 'Razorpay', 'Maps API'],
        github: 'https://github.com/yourusername/parkease',
        live: null,
        featured: true,
        gradient: 'from-amber-500/20 to-orange-500/10',
        icon: '🅿️',
        status: 'In Progress',
    },
    {
        id: 4,
        title: 'IoT Home Automation Hub',
        description:
            'Centralized home automation controller using Raspberry Pi, ESP32 nodes, and a React dashboard. Voice control integration via OpenAI Whisper API.',
        tags: ['ESP32', 'Raspberry Pi', 'React', 'OpenAI', 'Node.js'],
        github: 'https://github.com/yourusername/home-hub',
        live: null,
        featured: false,
        gradient: 'from-blue-500/20 to-indigo-500/10',
        icon: '🏠',
        status: 'Prototype',
    },
]
