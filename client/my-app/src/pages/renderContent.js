import { useState, useEffect, useRef } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import navigation from "../content/navigation/navigation.json";
import "./renderContent.css";

export default function RenderContent() {
    const [subTopics, setSubTopics] = useState(() => {
        const initial = Array(navigation.sections.length).fill(false);
        if (initial.length > 0) initial[0] = true; // Open "Basics" section by default
        return initial;
    });

    const [content, setContent] = useState("");
    const [activeSection, setActiveSection] = useState("basics");
    const [activeTopic, setActiveTopic] = useState("arrays");

    const latestRequestIdRef = useRef(0);

    async function handleFetchingData(path) {
        const requestId = ++latestRequestIdRef.current;
        try {
            const exactPath = `/dsa/${path}`;
            const res = await fetch(exactPath);
            if (!res.ok) {
                throw new Error(`Failed to fetch markdown at ${exactPath}`);
            }
            const text = await res.text();
            if (requestId === latestRequestIdRef.current) {
                setContent(text);
            }
        } catch (error) {
            console.error(error);
            if (requestId === latestRequestIdRef.current) {
                setContent("# Error\nFailed to load content. Please make sure the path is correct.");
            }
        }
    }

    useEffect(() => {
        // Load default content on mount
        handleFetchingData("basics/arrays.md");
    }, []);

    function handleSubTopics(index) {
        setSubTopics((prev) =>
            prev.map((val, i) => (i === index ? !val : val))
        );
    }

    async function handleSetPath(section, topic) {
        setActiveSection(section);
        setActiveTopic(topic);
        const newPath = `${section}/${topic}.md`;
        await handleFetchingData(newPath);
    }

    // Convert markdown content to HTML string using marked.parse
    const renderedHtml = content 
        ? DOMPurify.sanitize(marked.parse(content)) 
        : "<p style='color: var(--text-secondary)'>Loading...</p>";

    return (
        <div className="learn-main-container">
            <div className="learn-left-container">
                <div className="sidebar-header">
                    <h2>C++ DSA Roadmap</h2>
                </div>
                <div className="sidebar-sections">
                    {navigation.sections.map((section, index) => {
                        // Map the section.icon to an emoji or icon representation
                        const iconMap = {
                            BookOpen: "📖",
                            List: "⋮",
                            GitBranch: "🌳",
                            Network: "🌐",
                            Cpu: "💻",
                            Brain: "🧠",
                            Rocket: "🚀"
                        };
                        const emoji = iconMap[section.icon] || "📄";

                        return (
                            <div key={section.id} className="sidebar-section">
                                <div 
                                    className={`learn-section-header ${subTopics[index] ? 'open' : ''}`}
                                    onClick={() => handleSubTopics(index)}
                                >
                                    <span className="learn-section-icon">{emoji}</span>
                                    <span className="learn-section-title-text">{section.title}</span>
                                    <span className="learn-chevron-arrow">{subTopics[index] ? "▼" : "▶"}</span>
                                </div>

                                {subTopics[index] && (
                                    <div className="learn-topic-list">
                                        {section.topics.map((item) => (
                                            <div
                                                key={item.id}
                                                className={`learn-topic-item ${
                                                    activeSection === section.id && activeTopic === item.id
                                                        ? "active-topic"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    handleSetPath(section.id, item.id)
                                                }
                                            >
                                                <span className="learn-topic-dot"></span>
                                                <span className="learn-topic-title">{item.title}</span>
                                                {item.difficulty && (
                                                    <span className={`learn-diff-badge ${item.difficulty.toLowerCase()}`}>
                                                        {item.difficulty}
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="learn-right-container">
                <div 
                    className="markdown-body"
                    dangerouslySetInnerHTML={{ __html: renderedHtml }} 
                />
            </div>
        </div>
    );
}