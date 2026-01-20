import { Terminal, Cpu, Zap, Globe, Server, Database, Code, Layout } from 'lucide-react';

export const portfolioData = {
    personal: {
        name: "Arjun Lal",
        role: "Full Stack Engineer",
        tagline: "Building digital experiences that matter",
        bio: "Passionate developer with 3+ years of experience in crafting scalable web applications using Laravel, Node.js, and React. I specialize in building robust backends and dynamic frontends, transforming complex requirements into elegant solutions.",
        social: {
            github: "github.com/arjunlal",
            linkedin: "linkedin.com/in/arjunlal",
            email: "arjun.lal@example.com"
        }
    },
    skills: [
        { category: 'Frontend', skills: ['React', 'Next.js', 'Tailwind CSS', 'Redux', 'TypeScript'], level: 90 },
        { category: 'Backend', skills: ['Laravel', 'Node.js', 'Express', 'PHP', 'Python'], level: 85 },
        { category: 'Database', skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'], level: 80 },
        { category: 'DevOps & Tools', skills: ['Docker', 'Git', 'AWS', 'Linux', 'CI/CD'], level: 75 }
    ],
    projects: [
        {
            name: 'E-Commerce Platform',
            description: 'A full-featured e-commerce solution with real-time inventory and payment processing.',
            tech: ['Laravel', 'React', 'MySQL', 'Stripe'],
            status: 'Production',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            name: 'Task Management System',
            description: 'Real-time collaborative task manager for remote teams.',
            tech: ['Node.js', 'Socket.io', 'MongoDB', 'React'],
            status: 'Production',
            color: 'from-purple-500 to-pink-500'
        },
        {
            name: 'CMS API Service',
            description: 'Headless CMS API tailored for high-performance content delivery.',
            tech: ['Node.js', 'Express', 'Redis', 'PostgreSQL'],
            status: 'Beta',
            color: 'from-green-500 to-emerald-500'
        },
        {
            name: 'Portfolio V2',
            description: 'Interactive developer portfolio with terminal-style interface.',
            tech: ['React', 'Tailwind', 'Framer Motion'],
            status: 'Development',
            color: 'from-orange-500 to-red-500'
        }
    ],
    highlights: [
        {
            icon: Code,
            color: "text-blue-400",
            title: "Clean Code",
            description: "Maintainable & Scalable"
        },
        {
            icon: Zap,
            color: "text-yellow-400",
            title: "Performance",
            description: "Optimized & Fast"
        },
        {
            icon: Server,
            color: "text-purple-400",
            title: "Robust Backend",
            description: "Secure & Reliable"
        },
        {
            icon: Layout,
            color: "text-pink-400",
            title: "Modern UI/UX",
            description: "Intuitive Design"
        }
    ]
};
