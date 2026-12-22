import { useState } from "react";
import "./AiReview.css";

const FIELD_CONFIG = {
    message: { label: "Message" },
    approach: { label: "Approach" },
    timeComplexity: { label: "Time Complexity" },
    spaceComplexity: { label: "Space Complexity" },
    optimization: { label: "Optimization" },
};

const COMPLEXITY_KEYS = ["timeComplexity", "spaceComplexity"];

function typeToStyle(type) {
    if (type === "compile_error") return "error";
    if (type === "runtime_error") return "warn";
    return "default";
}

function typeToLabel(type) {
    if (type === "compile_error") return "Compile Error";
    if (type === "runtime_error") return "Runtime Error";
    return "Analysis";
}

/**
 * AiReview — polished rounded card displaying Gemini's structured feedback.
 */
export default function AiReview({ review, loading, style, onResizeStart }) {
    const [collapsed, setCollapsed] = useState(false);

    if (!loading && !review) return null;

    const type = review?.type ?? "analysis";
    const badgeClass = `ai-review-badge ${type}`;
    const msgStyle = typeToStyle(type);
    const complexityFields = COMPLEXITY_KEYS.filter((k) => review?.[k]);

    return (
        <div
            className={`ai-review-panel ide-card ${collapsed ? "collapsed" : ""}`}
            style={collapsed ? undefined : style}
        >
            {!collapsed && (
                <div className="panel-resizer" onMouseDown={onResizeStart} />
            )}

            <div className="ai-review-header">
                <div className="ai-review-header-left">
                    <span className="ai-review-pill">
                        <span className="ai-sparkle" aria-hidden="true">✦</span>
                        AI REVIEW
                    </span>
                    {review && (
                        <span className={badgeClass}>{typeToLabel(type)}</span>
                    )}
                </div>

                <div className="ai-review-header-right">
                    <span className="ai-model-label">gemini-2.5-flash</span>
                    <button
                        type="button"
                        className="panel-icon-btn"
                        onClick={() => setCollapsed((c) => !c)}
                    >
                        {collapsed ? "Expand" : "Collapse"}
                    </button>
                </div>
            </div>

            {!collapsed && loading && (
                <div className="ai-review-loader">
                    <div className="ai-review-spinner" />
                    <span>Analysing your code with Gemini...</span>
                </div>
            )}

            {!collapsed && !loading && review && (
                <div className="ai-review-body">
                    {review.message && (
                        <div className="ai-review-message-box">
                            <span className="ai-msg-icon" aria-hidden="true">i</span>
                            <div className="ai-review-field">
                                <span className="ai-review-label">{FIELD_CONFIG.message.label}</span>
                                <span className={`ai-review-value ${msgStyle}`}>
                                    {review.message}
                                </span>
                            </div>
                        </div>
                    )}

                    {review.approach && (
                        <div className="ai-review-field">
                            <span className="ai-review-label">Approach</span>
                            <span className="ai-review-value">{review.approach}</span>
                        </div>
                    )}

                    {complexityFields.length > 0 && (
                        <div className="ai-review-complexity-row">
                            {complexityFields.map((key) => (
                                <div className="ai-complexity-chip" key={key}>
                                    <span className="ai-review-label">{FIELD_CONFIG[key].label}</span>
                                    <span className="ai-review-value mono">{review[key]}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {review.optimization && (
                        <div className="ai-review-field optimization">
                            <span className="ai-review-label">Optimization</span>
                            <span className="ai-review-value">{review.optimization}</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
