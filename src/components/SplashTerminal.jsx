import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

const terminalLines = [
    { text: '> npm install', delay: 500 },
    { text: 'added 142 packages in 2s', delay: 1500, color: 'text-green-400' },
    { text: '> npm start', delay: 2000 },
    { text: '> portfolio-v2@1.0.0 start', delay: 2800, color: 'text-gray-400' },
    { text: '> vite', delay: 3000, color: 'text-gray-400' },
    { text: '  VITE v7.3.1  ready in 345 ms', delay: 3800, color: 'text-green-400' },
    { text: '', delay: 4000 },
    { text: '  ➜  Local:   http://localhost:5173/', delay: 4100, color: 'text-cyan-400' },
    { text: '  ➜  Network: use --host to expose', delay: 4200, color: 'text-gray-400' },
    { text: '  ➜  press h + enter to show help', delay: 4300, color: 'text-gray-400' },
    { text: '', delay: 4500 },
    { text: '> Opening browser...', delay: 5000, color: 'text-yellow-400' }
];

export default function SplashTerminal({ onComplete }) {
    const [lines, setLines] = useState([]);
    const containerRef = useRef(null);

    useEffect(() => {
        let timeouts = [];

        terminalLines.forEach((line, index) => {
            const timeout = setTimeout(() => {
                setLines(prev => [...prev, line]);
                // Auto scroll to bottom
                if (containerRef.current) {
                    containerRef.current.scrollTop = containerRef.current.scrollHeight;
                }
            }, line.delay);
            timeouts.push(timeout);
        });

        const completionTimeout = setTimeout(() => {
            onComplete();
        }, 5500);
        timeouts.push(completionTimeout);

        return () => timeouts.forEach(clearTimeout);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 bg-[#0d1117] z-50 flex items-center justify-center font-mono p-4"
        >
            <div className="w-full max-w-3xl bg-gray-900 rounded-lg shadow-2xl overflow-hidden border border-gray-800">
                {/* Terminal Header */}
                <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="flex-1 text-center text-sm text-gray-400 flex items-center justify-center gap-2">
                        <Terminal size={14} />
                        <span>arjunlal@macbook-pro: ~/projects/portfolio</span>
                    </div>
                </div>

                {/* Terminal Content */}
                <div
                    ref={containerRef}
                    className="p-6 h-[400px] overflow-y-auto font-mono text-sm leading-relaxed"
                >
                    {lines.map((line, idx) => (
                        <div key={idx} className={`${line.color || 'text-gray-300'}`}>
                            {line.text}
                        </div>
                    ))}
                    <div className="mt-2 flex items-center gap-2">
                        <span className="text-green-400">➜</span>
                        <span className="text-cyan-400">~</span>
                        <span className="animate-pulse">▊</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
