import { useState } from "react";

/**
 * OutputPanel — floating card showing execution output, exit status, runtime, and copy button.
 */
export default function OutputPanel({ value, status, runtimeMs, onClear }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        if (!value) return;
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // Clipboard API may be blocked in insecure contexts
        }
    };

    const isError = status === "error";

    return (
        <div className="output-panel ide-card">
            <div className="panel-header">
                <div className="panel-header-left">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M8 15v-3" />
                        <path d="M12 15V9" />
                        <path d="M16 15v-5" />
                    </svg>
                    <span>OUTPUT CONSOLE</span>
                    {status === "ok" && (
                        <span className="console-badge ok">EXIT 0</span>
                    )}
                    {status === "error" && (
                        <span className="console-badge error">ERROR</span>
                    )}
                    {typeof runtimeMs === "number" && (
                        <span className="console-runtime">{runtimeMs} ms</span>
                    )}
                </div>

                <div className="panel-header-actions">
                    {value && (
                        <>
                            <button
                                type="button"
                                className="panel-icon-btn"
                                title="Copy output"
                                onClick={handleCopy}
                            >
                                {copied ? "Copied" : "Copy"}
                            </button>
                            {onClear && (
                                <button
                                    type="button"
                                    className="panel-icon-btn"
                                    title="Clear output"
                                    onClick={onClear}
                                >
                                    Clear
                                </button>
                            )}
                        </>
                    )}
                </div>
            </div>

            <textarea
                className={`panel-textarea output ${isError ? "error" : ""}`}
                readOnly
                placeholder="Compilation and run output transcripts will render here..."
                value={value}
            />
        </div>
    );
}
