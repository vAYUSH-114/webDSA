import "./AiReview.css";

/**
 * Field label → maps JSON key → human-readable label + style hint.
 * Order here controls the render order.
 */
const FIELD_CONFIG = {
    message: { label: "Message", style: "default" },
    approach: { label: "Approach", style: "default" },
    timeComplexity: { label: "Time Complexity", style: "mono" },
    spaceComplexity: { label: "Space Complexity", style: "mono" },
    optimization: { label: "Optimization", style: "default" },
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
 * AiReview — renders the structured Gemini JSON response in a
 * polished panel that matches the rest of the IDE's dark theme.
 *
 * Props:
 *  review  {object | null}  — parsed JSON from AI service, or null
 *  loading {boolean}        — true while awaiting AI response
 */
export default function AiReview({ review, loading, style, onResizeStart }) {

    if (!loading && !review) return null;

    const type = review?.type ?? "analysis";
    const badgeClass = `ai-review-badge ${type}`;
    const msgStyle = typeToStyle(type);

    // Split fields into complexity group vs the rest
    const regularFields = Object.keys(FIELD_CONFIG).filter(k => !COMPLEXITY_KEYS.includes(k));
    const complexityFields = COMPLEXITY_KEYS.filter(k => review?.[k]);

    return (
        <div className="ai-review-panel" style={style}>
            <div className="panel-resizer" onMouseDown={onResizeStart} />

            {/* ── Header ── */}
            <div className="ai-review-header">
                <div className="ai-review-header-left">
                    <span>AI REVIEW</span>
                    {review && (
                        <span className={badgeClass}>{typeToLabel(type)}</span>
                    )}
                </div>
                <span style={{ fontSize: "10px", color: "#3d3d3d" }}>gemini-2.5-flash</span>
            </div>

            {/* ── Loader ── */}
            {loading && (
                <div className="ai-review-loader">
                    <div className="ai-review-spinner" />
                    <span>Analysing your code with Gemini...</span>
                </div>
            )}

            {/* ── Content ── */}
            {!loading && review && (
                <div className="ai-review-body">

                    {/* message / reason — always shown first if present */}
                    {review.message && (
                        <>
                            <div className="ai-review-field">
                                <span className="ai-review-label">
                                    {FIELD_CONFIG.message.label}
                                </span>
                                <span className={`ai-review-value ${msgStyle}`}>
                                    {review.message}
                                </span>
                            </div>
                            <div className="ai-review-divider" />
                        </>
                    )}

                    {/* approach */}
                    {review.approach && (
                        <div className="ai-review-field">
                            <span className="ai-review-label">Approach</span>
                            <span className="ai-review-value">{review.approach}</span>
                        </div>
                    )}

                    {/* time + space complexity side-by-side */}
                    {complexityFields.length > 0 && (
                        <div className="ai-review-complexity-row">
                            {complexityFields.map(key => (
                                <div className="ai-review-field" key={key}>
                                    <span className="ai-review-label">{FIELD_CONFIG[key].label}</span>
                                    <span className="ai-review-value mono">{review[key]}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* optimization */}
                    {review.optimization && (
                        <>
                            <div className="ai-review-divider" />
                            <div className="ai-review-field">
                                <span className="ai-review-label">Optimization</span>
                                <span className="ai-review-value">{review.optimization}</span>
                            </div>
                        </>
                    )}

                </div>
            )}

        </div>
    );
}
