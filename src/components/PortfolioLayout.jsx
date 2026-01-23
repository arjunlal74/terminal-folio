import React, { useState, useEffect } from 'react';
import {
    Folder, FileCode, Mail, Github, Linkedin,
    Code2, Cpu, Database, Zap, Terminal, ExternalLink,
    Sun, Moon, Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const FileIcon = ({ name }) => {
    if (name.endsWith('.md')) return <FileCode size={16} className="text-blue-600 dark:text-blue-400" />;
    if (name.endsWith('.json')) return <FileCode size={16} className="text-yellow-600 dark:text-yellow-400" />;
    if (name.endsWith('.ts')) return <FileCode size={16} className="text-blue-700 dark:text-blue-500" />;
    if (name.endsWith('.js')) return <FileCode size={16} className="text-yellow-500 dark:text-yellow-300" />;
    return <FileCode size={16} className="text-gray-500 dark:text-gray-400" />;
};

import InteractiveTerminal from './InteractiveTerminal';

export default function PortfolioLayout() {
    const [activeTab, setActiveTab] = useState('about.md');
    const [isSidebarOpen, setSidebarOpen] = useState(() => {
        if (typeof window !== 'undefined') {
            return window.innerWidth >= 768;
        }
        return true;
    });
    const [isTerminalOpen, setTerminalOpen] = useState(false);

    // Initialize from LocalStorage or default to true (Dark)
    const [isDark, setIsDark] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('portfolio-theme');
            if (saved) return saved === 'dark';
        }
        return true;
    });

    // Handle Manual Theme Switch & Persistence
    useEffect(() => {
        localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    const files = [
        { name: 'about.md', type: 'markdown' },
        { name: 'projects.json', type: 'json' },
        { name: 'skills.ts', type: 'typescript' },
        { name: 'contact.js', type: 'javascript' },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'about.md':
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-8 max-w-4xl"
                    >
                        <div className="flex flex-col md:flex-row items-start gap-6">
                            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-lg shrink-0">
                                AL
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">{portfolioData.personal.name}</h2>
                                <p className="text-purple-600 dark:text-purple-400 font-mono text-lg mb-2">{portfolioData.personal.role}</p>
                                <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed max-w-2xl">
                                    {portfolioData.personal.bio}
                                </p>
                            </div>
                        </div>

                        <div className="border-l-4 border-purple-500 pl-6 py-4 bg-gray-100 dark:bg-gray-800/30 rounded-r-lg">
                            <p className="text-gray-700 dark:text-gray-300 italic text-lg opacity-90">
                                "{portfolioData.personal.tagline}"
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                            {portfolioData.highlights.map((item, idx) => {
                                const Icon = item.icon;
                                return (
                                    <div key={idx} className="bg-white dark:bg-gray-800/40 p-5 rounded-lg border border-gray-200 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors group shadow-sm dark:shadow-none">
                                        <div className="flex items-center gap-3 mb-2">
                                            <Icon className={`${item.color} group-hover:scale-110 transition-transform`} size={24} />
                                            <h3 className="text-gray-800 dark:text-gray-100 font-semibold">{item.title}</h3>
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm pl-9">{item.description}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                );

            case 'projects.json':
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <div className="text-purple-600 dark:text-purple-400 font-mono text-sm">
                            {"{ \"projects\": ["}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pl-4">
                            {portfolioData.projects.map((project, idx) => (
                                <div key={idx} className="bg-white dark:bg-gray-800/40 border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:border-purple-500/50 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-all group relative overflow-hidden shadow-sm dark:shadow-none">
                                    <div className={`absolute top-0 right-0 p-3 bg-gradient-to-l ${project.color} opacity-10 rounded-bl-xl`}></div>

                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${project.color} shadow-lg shadow-purple-500/20`}></div>
                                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                                {project.name}
                                            </h3>
                                        </div>
                                        <span className={`text-xs px-2 py-1 rounded-full border ${project.status === 'Production' ? 'border-green-500/30 text-green-600 dark:text-green-400 bg-green-500/10' :
                                            project.status === 'Beta' ? 'border-yellow-500/30 text-yellow-600 dark:text-yellow-400 bg-yellow-500/10' :
                                                'border-blue-500/30 text-blue-600 dark:text-blue-400 bg-blue-500/10'
                                            }`}>
                                            {project.status}
                                        </span>
                                    </div>

                                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech, i) => (
                                            <span key={i} className="text-xs bg-gray-100 dark:bg-gray-900/50 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-md font-mono border border-gray-200 dark:border-gray-700/50">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-purple-600 dark:text-purple-400 font-mono text-sm">
                            {"]}"}
                        </div>
                    </motion.div>
                );

            case 'skills.ts':
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        <div className="font-mono text-sm">
                            <span className="text-purple-600 dark:text-purple-400">interface</span>{" "}
                            <span className="text-yellow-600 dark:text-yellow-400">FullStackDeveloper</span>{" "}
                            <span className="text-gray-500 dark:text-gray-400">{"{"}</span>
                        </div>

                        <div className="space-y-6 pl-4 max-w-3xl">
                            {portfolioData.skills.map((category, idx) => (
                                <div key={idx} className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-cyan-600 dark:text-cyan-400 font-mono font-bold">{category.category}:</span>
                                        <span className="text-gray-500 text-xs font-mono">{category.level}% Proficiency</span>
                                    </div>

                                    <div className="relative w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${category.level}%` }}
                                            transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"
                                        />
                                    </div>

                                    <div className="flex flex-wrap gap-2 pt-1">
                                        {category.skills.map((skill, i) => (
                                            <span key={i} className="text-xs text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800/50 px-2 py-1 rounded font-mono hover:text-gray-900 dark:hover:text-white transition-colors cursor-default">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="font-mono text-sm text-gray-500 dark:text-gray-400">{"}"}</div>
                    </motion.div>
                );

            case 'contact.js':
                return (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8 max-w-2xl"
                    >
                        <div className="font-mono text-sm text-purple-600 dark:text-purple-400 mb-6">
                            const contactInfo = {"{"}
                        </div>

                        <div className="space-y-4 pl-6">
                            {[
                                { label: 'email', value: portfolioData.personal.social.email, icon: Mail, href: `mailto:${portfolioData.personal.social.email}` },
                                { label: 'github', value: portfolioData.personal.social.github, icon: Github, href: `https://${portfolioData.personal.social.github}` },
                                { label: 'linkedin', value: portfolioData.personal.social.linkedin, icon: Linkedin, href: `https://${portfolioData.personal.social.linkedin}` },
                            ].map((item, idx) => {
                                const Icon = item.icon;
                                return (
                                    <a
                                        key={idx}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800/30 rounded-lg border border-gray-200 dark:border-gray-700/50 hover:border-purple-500/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all group cursor-pointer shadow-sm dark:shadow-none"
                                    >
                                        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-md group-hover:scale-110 transition-transform">
                                            <Icon className="text-purple-600 dark:text-purple-400" size={20} />
                                        </div>
                                        <div>
                                            <div className="text-gray-500 text-xs font-mono">{item.label}:</div>
                                            <div className="text-gray-700 dark:text-gray-200 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors flex items-center gap-2">
                                                {item.value}
                                                <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                        </div>
                                    </a>
                                );
                            })}
                        </div>

                        <div className="bg-gradient-to-r from-purple-100 dark:from-purple-900/20 to-pink-100 dark:to-pink-900/20 border border-purple-200 dark:border-purple-500/20 rounded-xl p-6 mt-8 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 font-mono relative z-10">
                                <span className="text-purple-600 dark:text-purple-400">// </span>
                                Ready to collaborate?
                            </p>
                            <button className="relative z-10 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all font-medium flex items-center gap-2 group-hover:-translate-y-0.5 transform">
                                <Mail size={16} />
                                Send a Message
                            </button>
                        </div>

                        <div className="font-mono text-sm text-purple-600 dark:text-purple-400">{"}"}</div>
                    </motion.div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="h-[100dvh] overflow-hidden bg-gray-50 dark:bg-[#0d1117] text-gray-900 dark:text-gray-100 flex flex-col font-sans selection:bg-purple-500/30 transition-colors duration-300">

            {/* Top Navigation Bar - VS Code Style */}
            <div className="h-10 bg-gray-200 dark:bg-[#161b22] border-b border-gray-300 dark:border-gray-800 flex items-center justify-between px-4 sticky top-0 z-30 select-none transition-colors duration-300">
                <div className="flex items-center gap-4">
                    {/* macOS Traffic Lights & Sidebar Toggle */}
                    <div className="flex gap-4 items-center">
                        <button
                            onClick={() => setSidebarOpen(!isSidebarOpen)}
                            className="p-1 rounded-md hover:bg-gray-300 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
                        >
                            <Menu size={16} />
                        </button>
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors"></div>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-1 ml-4 text-xs text-gray-500 dark:text-gray-500">
                        <Terminal size={12} />
                        <span>arjunlal — Portfolio</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsDark(!isDark)}
                        className="p-1.5 rounded-md hover:bg-gray-300 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
                        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                        {isDark ? <Sun size={14} /> : <Moon size={14} />}
                    </button>
                    <div className="text-xs text-gray-500 font-mono hidden sm:block">
                        v2.0.0 • Read-Only
                    </div>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden relative">
                {/* Mobile Backdrop */}
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-20 md:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                {/* Sidebar */}
                <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
                    absolute md:relative z-30 h-full w-64 
                    bg-gray-100 dark:bg-[#0d1117] border-r border-gray-300 dark:border-gray-800 
                    transition-transform md:transition-all duration-300 ease-in-out flex flex-col
                    ${isSidebarOpen ? 'md:w-64' : 'md:w-0 md:translate-x-0'}
                    shadow-2xl md:shadow-none`}>
                    <div className="p-4 flex flex-col h-full overflow-hidden">
                        <div className="flex items-center justify-between mb-4 text-gray-500 dark:text-gray-400 px-2">
                            <span className="text-xs font-bold tracking-wider">EXPLORER</span>
                            <button className="hover:text-gray-900 dark:hover:text-white">•••</button>
                        </div>

                        <div className="space-y-0.5">
                            <button
                                className="w-full flex items-center gap-1.5 px-2 py-1 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-sm"
                            >
                                <span className="text-xs">▼</span>
                                <Folder size={14} className="text-purple-600 dark:text-purple-400" />
                                <span className="text-sm font-bold text-gray-800 dark:text-gray-200">PORTFOLIO</span>
                            </button>

                            <div className="pl-4 space-y-0.5">
                                {files.map((file) => (
                                    <button
                                        key={file.name}
                                        onClick={() => setActiveTab(file.name)}
                                        className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-sm transition-colors group ${activeTab === file.name
                                            ? 'bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                                            : 'text-gray-600 dark:text-gray-500 hover:bg-gray-200/50 dark:hover:bg-gray-800/50 hover:text-gray-800 dark:hover:text-gray-300'
                                            }`}
                                    >
                                        <FileIcon name={file.name} />
                                        <span className="text-sm">{file.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions at Bottom */}
                        <div className="mt-auto pt-4 border-t border-gray-300 dark:border-gray-800 space-y-2 px-2">
                            <div className="text-xs font-bold text-gray-500 mb-2">DEPENDENCIES</div>
                            <div className="space-y-1">
                                {['React', 'Tailwind', 'Framer'].map(dep => (
                                    <div key={dep} className="flex items-center gap-2 text-xs text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 cursor-pointer">
                                        <Zap size={10} />
                                        {dep}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col bg-white dark:bg-[#0d1117] overflow-hidden relative transition-colors duration-300">

                    {/* Tabs */}
                    <div className="flex bg-gray-100 dark:bg-[#010409] border-b border-gray-300 dark:border-gray-800 overflow-x-auto no-scrollbar transition-colors duration-300">
                        {files.map((file) => (
                            <button
                                key={file.name}
                                onClick={() => setActiveTab(file.name)}
                                className={`
                   flex items-center gap-2 px-4 py-2 text-sm border-r border-gray-300 dark:border-gray-800 min-w-fit transition-all
                   ${activeTab === file.name
                                        ? 'bg-white dark:bg-[#0d1117] text-gray-900 dark:text-gray-200 border-t-2 border-t-purple-500'
                                        : 'text-gray-500 hover:bg-gray-200 dark:hover:bg-[#161b22] hover:text-gray-700 dark:hover:text-gray-300 border-t-2 border-t-transparent'}
                 `}
                            >
                                <FileIcon name={file.name} />
                                <span>{file.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Editor Content with Breadcrumbs */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar bg-white dark:bg-[#0d1117] transition-colors duration-300">
                        {/* Breadcrumbs */}
                        <div className="sticky top-0 z-20 bg-white/95 dark:bg-[#0d1117]/95 backdrop-blur px-6 py-2 border-b border-gray-200 dark:border-gray-800/50 text-sm font-mono text-gray-500 flex items-center gap-2 transition-colors duration-300">
                            <span>portfolio</span>
                            <span>/</span>
                            <span className="text-gray-700 dark:text-gray-300">{activeTab}</span>
                        </div>


                        <div className="p-6 md:p-10 max-w-5xl mx-auto min-h-full">
                            <AnimatePresence mode="wait">
                                {renderContent()}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Terminal Component */}
                    <InteractiveTerminal isOpen={isTerminalOpen} onClose={() => setTerminalOpen(false)} />

                    {/* Status Bar */}
                    <div className="h-6 bg-gray-200 dark:bg-[#161b22] border-t border-gray-300 dark:border-gray-800 flex items-center justify-between px-3 text-[10px] md:text-xs text-gray-500 select-none transition-colors duration-300">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer">
                                <Github size={10} />
                                <span>main*</span>
                            </div>
                            <button
                                onClick={() => setTerminalOpen(!isTerminalOpen)}
                                className="flex items-center gap-1 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer px-1 hover:bg-gray-300 dark:hover:bg-gray-800 rounded"
                            >
                                <Terminal size={10} />
                                <span>{isTerminalOpen ? 'Close Terminal' : 'Terminal'}</span>
                            </button>
                            <div className="flex items-center gap-1 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer">
                                <div className="w-2 h-2 rounded-full border border-gray-500 flex items-center justify-center">
                                    <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
                                </div>
                                <span>0 errors</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span>Ln 12, Col 45</span>
                            <span>UTF-8</span>
                            <span>JavaScript React</span>
                            <div className="flex items-center gap-1 hover:text-gray-900 dark:hover:text-white cursor-pointer ml-2">
                                <Terminal size={10} />
                                <span>v2.0.0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
