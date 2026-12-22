/**
 * InputPanel — floating card for program stdin input.
 */
export default function InputPanel({ value, onChange }) {
    return (
        <div className="input-panel ide-card">
            <div className="panel-header">
                <div className="panel-header-left">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="4 17 10 11 4 5" />
                        <line x1="12" y1="19" x2="20" y2="19" />
                    </svg>
                    <span>INPUT</span>
                </div>
                {value && (
                    <button
                        type="button"
                        className="panel-icon-btn"
                        title="Clear input"
                        onClick={() => onChange("")}
                    >
                        Clear
                    </button>
                )}
            </div>

            <textarea
                className="panel-textarea"
                placeholder="Configure input parameters for your program execution here..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}
