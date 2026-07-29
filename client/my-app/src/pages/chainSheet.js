import React, { useEffect, useState } from "react";
import chainSheet from "./chainSheet.json";
import { useAuth } from "../context/AuthContext.js";
import { QuestionItem } from "../componenets/chainSheet/QuestionItem.js";
import { CommentsSection } from "../componenets/chainSheet/CommentsSection.js";
import "./chainSheet.css";

// Helper function to extract questions from markdown table rows
function parseQuestions(markdown) {
    if (!markdown) return [];
    const lines = markdown.split("\n");
    const questions = [];

    for (const line of lines) {
        if (!line.includes("[") || !line.includes("](")) continue;

        // Match standard row format: | num | [name](url) | difficulty | ...
        const match = line.match(/^\|\s*(\d+)\s*\|\s*\[([^\]]+)\]\(([^)]+)\)\s*\|\s*([a-zA-Z]+)\s*\|/);
        if (match) {
            questions.push({
                num: match[1],
                name: match[2],
                url: match[3],
                difficulty: match[4]
            });
        }
    }
    return questions;
}

export function RenderSheet() {
    const { user } = useAuth();
    
    
    
    const [pages, setPages] = useState({});
    const [loading, setLoading] = useState(true);

    // Track solved and notes in React states, synced from localStorage
    const [solvedState, setSolvedState] = useState({});
    const [notesState, setNotesState] = useState({});
    const [openNotes, setOpenNotes] = useState({}); // { 'topicId_num': boolean }

    // Track discussion sections toggle: { topicId: boolean }
    const [activeDiscussions, setActiveDiscussions] = useState({});

    // Load sheets
    useEffect(() => {
        async function loadAllPages() {
            setLoading(true);
            const result = {};
            try {
                await Promise.all(
                    chainSheet.section.map(async (item) => {
                        if (!item.id) return;
                        try {
                            const res = await fetch(`/questionSheet/${item.id}.md`);
                            if (res.ok) {
                                const text = await res.text();
                                result[item.id] = text;
                            }
                        } catch (e) {
                            console.error(e);
                        }
                    })
                );
                setPages(result);

                // Load initial states for solved status and notes
                const initialSolved = {};
                const initialNotes = {};
                chainSheet.section.forEach((sect) => {
                    if (!sect.id || !result[sect.id]) return;
                    const questions = parseQuestions(result[sect.id]);
                    questions.forEach((q) => {
                        const solvedKey = `solved_${sect.id}_${q.num}`;
                        const notesKey = `notes_${sect.id}_${q.num}`;
                        initialSolved[solvedKey] = localStorage.getItem(solvedKey) === "true";
                        initialNotes[notesKey] = localStorage.getItem(notesKey) || "";
                    });
                });
                setSolvedState(initialSolved);
                setNotesState(initialNotes);
            } catch (err) {
                console.error("Failed to load sheets:", err);
            } finally {
                setLoading(false);
            }
        }
        loadAllPages();
    }, []);

    // Handlers for status & notes
    const handleToggleSolved = (topicId, num) => {
        const key = `solved_${topicId}_${num}`;
        const prev = !!solvedState[key];
        localStorage.setItem(key, String(!prev));
        setSolvedState(prevVal => ({ ...prevVal, [key]: !prev }));
    };

    const handleNotesChange = (topicId, num, value) => {
        const key = `notes_${topicId}_${num}`;
        localStorage.setItem(key, value);
        setNotesState(prevVal => ({ ...prevVal, [key]: value }));
    };

    const handleToggleNotesInput = (topicId, num) => {
        const key = `${topicId}_${num}`;
        setOpenNotes(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleToggleDiscussion = (topicId) => {
        setActiveDiscussions(prev => ({ ...prev, [topicId]: !prev[topicId] }));
    };

    return (
        <div className="sheet-full-view">
            <div className="sheet-container">
                <div className="sheet-header">
                    <h1>DSA Roadmaps & Practice Sheets</h1>
                    <p>All-in-one curated interview preparation tracker.</p>
                </div>
                {loading ? (
                    <div className="sheet-loader">
                        <div className="sheet-spinner" />
                        <span>Loading all problem sheets...</span>
                    </div>
                ) : (
                    <div className="sheet-sections-wrapper">
                        {chainSheet.section && chainSheet.section.map((item) => {
                            if (!item.id || !pages[item.id]) return null;
                            const questions = parseQuestions(pages[item.id]);

                            // Calculate progress statistics
                            const totalQuestions = questions.length;
                            const solvedCount = questions.filter(q => !!solvedState[`solved_${item.id}_${q.num}`]).length;
                            const percent = totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0;

                            return (
                                <div key={item.id} className="sheet-topic-section">
                                    <div className="sheet-topic-header-row">
                                        <h2 className="sheet-topic-title">{item.topic}</h2>
                                        <div className="sheet-progress-block">
                                            <span className="sheet-progress-text">{solvedCount}/{totalQuestions} Solved ({percent}%)</span>
                                            <div className="sheet-progressbar-bg">
                                                <div 
                                                    className="sheet-progressbar-fill" 
                                                    style={{ width: `${percent}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Questions Rows */}
                                    <div className="sheet-questions-list">
                                        {questions.length > 0 ? (
                                            questions.map((q) => {
                                                const solvedKey = `solved_${item.id}_${q.num}`;
                                                const notesKey = `notes_${item.id}_${q.num}`;
                                                const isSolved = !!solvedState[solvedKey];
                                                const isNoteOpen = !!openNotes[`${item.id}_${q.num}`];

                                                return (
                                                    <QuestionItem
                                                        key={q.num}
                                                        q={q}
                                                        topicId={item.id}
                                                        isSolved={isSolved}
                                                        isNoteOpen={isNoteOpen}
                                                        noteValue={notesState[notesKey]}
                                                        onToggleSolved={handleToggleSolved}
                                                        onNotesChange={handleNotesChange}
                                                        onToggleNotesInput={handleToggleNotesInput}
                                                    />
                                                );
                                            })
                                        ) : (
                                            <p className="no-questions">No problems found for this topic.</p>
                                        )}
                                    </div>

                                    {/* Segment Discussion Portal */}
                                    <div className="sheet-discussion-wrapper">
                                        <button 
                                            className="sheet-discussion-toggle-btn"
                                            onClick={() => handleToggleDiscussion(item.id)}
                                        >
                                            💬 {activeDiscussions[item.id] ? "Hide Board & Discussions" : "Open Student Discussions"}
                                        </button>
                                        
                                        {activeDiscussions[item.id] && (
                                            <CommentsSection 
                                                sheetId={item.id} 
                                                currentUser={user} 
                                            />
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
