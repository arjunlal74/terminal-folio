import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronUp, ChevronDown } from 'lucide-react';

const commands = {
    help: "Available commands: help, resume, whoami, clear, contact, projects",
    whoami: "User: visitor@portfolio\nRole: Curious Developer\nMission: Explore this awesome portfolio",
    resume: "Initiating download sequence...\n> Fetching resume.pdf...\n> Success! Check your downloads.",
    contact: "Email: arjun.lal@example.com\nGitHub: github.com/arjunlal",
    projects: "Try navigation to 'projects.json' to see full list.",
    clear: "CLEAR_TERMINAL"
};

export default function InteractiveTerminal({ isOpen, onClose }) {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState([
        { type: 'system', content: 'Welcome to the interactive terminal! Type "help" to see available commands.' }
    ]);
    const inputRef = useRef(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history, isOpen]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const handleCommand = (cmd) => {
        const trimmedCmd = cmd.trim().toLowerCase();

        if (!trimmedCmd) return;

        // Add command to history
        const newHistory = [...history, { type: 'input', content: cmd }];

        if (trimmedCmd === 'clear') {
            setHistory([]);
            return;
        }

        if (trimmedCmd === 'resume') {
            // Trigger download
            const link = document.createElement('a');
            link.href = '/resume.pdf';
            link.download = 'Arjun_Lal_Resume.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }

        const response = commands[trimmedCmd] || `Command not found: ${trimmedCmd}. Type "help" for assistance.`;

        setHistory([...newHistory, { type: 'output', content: response }]);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleCommand(input);
            setInput('');
        }
    };

    if (!isOpen) return null;

    return (
        <div className="h-48 bg-[#1e1e1e] dark:bg-[#0d1117] border-t border-gray-300 dark:border-gray-800 flex flex-col font-mono text-sm transition-colors duration-300">
            {/* Terminal Bar */}
            <div className="flex items-center justify-between px-4 py-1 bg-gray-200 dark:bg-[#161b22] border-b border-gray-300 dark:border-gray-800 select-none">
                <div className="flex gap-4">
                    <span className="text-purple-600 dark:text-purple-400 font-bold border-b-2 border-purple-500 cursor-pointer">TERMINAL</span>
                    <span className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer">OUTPUT</span>
                    <span className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer">DEBUG CONSOLE</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                    <button onClick={onClose} className="hover:text-gray-800 dark:hover:text-gray-200">
                        <X size={14} />
                    </button>
                </div>
            </div>

            {/* Terminal Content */}
            <div
                ref={scrollRef}
                className="flex-1 p-4 overflow-y-auto bg-gray-100 dark:bg-[#0d1117] text-gray-800 dark:text-gray-300 custom-scrollbar"
                onClick={() => inputRef.current?.focus()}
            >
                {history.map((line, i) => (
                    <div key={i} className="mb-1 whitespace-pre-wrap">
                        {line.type === 'input' && (
                            <span className="text-purple-600 dark:text-purple-400 mr-2">➜</span>
                        )}
                        <span className={line.type === 'input' ? 'font-bold' : 'opacity-90'}>
                            {line.content}
                        </span>
                    </div>
                ))}

                <div className="flex items-center mt-2 group">
                    <span className="text-green-600 dark:text-green-400 mr-2">➜</span>
                    <span className="text-cyan-600 dark:text-cyan-400 mr-2">~/portfolio</span>
                    <span className="text-purple-600 dark:text-purple-400 mr-2">$</span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 bg-transparent border-none outline-none text-gray-800 dark:text-gray-200 font-mono"
                        autoComplete="off"
                        spellCheck="false"
                    />
                </div>
            </div>
        </div>
    );
}
