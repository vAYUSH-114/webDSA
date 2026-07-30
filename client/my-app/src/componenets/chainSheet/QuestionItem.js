import React from "react";

export function QuestionItem({ 
    q, 
    topicId, 
    isSolved, 
    isNoteOpen, 
    noteValue, 
    onToggleSolved, 
    onNotesChange, 
    onToggleNotesInput 
}) {
    return (
        <div className={`sheet-question-item ${isSolved ? "solved" : ""}`}>
            <div className="sheet-question-row">
                <div className="sheet-question-left">
                    {/* Status Checkbox */}
                    <input
                        type="checkbox"
                        aria-label={`Mark ${q.name} as solved`}
                        className="q-status-checkbox"
                        checked={isSolved}
                        onChange={() => onToggleSolved(topicId, q.num)}
                    />
                    <span className="q-number">{q.num}.</span>
                    <a 
                        href={q.url} 
                        className="q-link" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        {q.name}
                    </a>
                </div>
                <div className="sheet-question-right">
                    {/* Notes Trigger */}
                    <button
                        className={`q-note-btn ${noteValue ? "has-note" : ""} ${isNoteOpen ? "active" : ""}`}
                        onClick={() => onToggleNotesInput(topicId, q.num)}
                        title="Jot down notes"
                    >
                        📝 {noteValue ? "View Note" : "Add Note"}
                    </button>
                    <span className={`q-badge ${q.difficulty.toLowerCase()}`}>
                        {q.difficulty}
                    </span>
                </div>
            </div>

            {/* Expandable Notes Input Field */}
            {isNoteOpen && (
                <div className="sheet-note-expansion">
                    <textarea
                        placeholder="Jot down key takeaways or code snippets for this problem..."
                        value={noteValue || ""}
                        onChange={(e) => onNotesChange(topicId, q.num, e.target.value)}
                    />
                </div>
            )}
        </div>
    );
}
