import { useEffect, useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import { getFileDetails } from "../../service/workspace";

/**
 * CodeEditor Component housing the Monaco Editor on desktop
 * and a touch-friendly native code editor on mobile screens.
 */
export default function CodeEditor({ selectedFile, onFileLoaded, code, onChange, onSave }) {
    const [fileInfo, setFileInfo] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== "undefined" ? window.innerWidth <= 768 : false
    );
    const [wordWrap, setWordWrap] = useState(false);
    const [saveStatus, setSaveStatus] = useState("");
    const lineNumbersRef = useRef(null);
    const textareaRef = useRef(null);

    // Track viewport width to switch between native mobile editor and Monaco
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Ctrl+S / Cmd+S shortcut to save
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                if (onSave) onSave();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onSave]);

    // Fetch file content whenever selectedFile changes
    useEffect(() => {
        if (!selectedFile) {
            setFileInfo(null);
            onChange("");
            if (onFileLoaded) onFileLoaded(null);
            return;
        }

        let isMounted = true;

        async function fetchFileContent() {
            try {
                setLoading(true);
                setError(null);
                if (onFileLoaded) onFileLoaded(null);

                const fileData = await getFileDetails(selectedFile);
                if (isMounted) {
                    setFileInfo(fileData);
                    onChange(fileData.content || "");
                    if (onFileLoaded) onFileLoaded(fileData);
                }
            } catch (err) {
                console.error("Failed to load file:", err);
                if (isMounted) {
                    setError("Failed to fetch file content from backend.");
                    if (onFileLoaded) onFileLoaded(null);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        fetchFileContent();

        return () => {
            isMounted = false;
        };
    }, [selectedFile, onFileLoaded, onChange]);

    const handleMobileSave = async () => {
        if (!onSave) return;
        setSaveStatus("Saving...");
        await onSave();
        setSaveStatus("Saved");
        setTimeout(() => setSaveStatus(""), 1500);
    };

    const handleMobileScroll = (e) => {
        if (lineNumbersRef.current) {
            lineNumbersRef.current.scrollTop = e.target.scrollTop;
        }
    };

    const handleMobileTab = (e) => {
        if (e.key === "Tab") {
            e.preventDefault();
            const el = e.target;
            const start = el.selectionStart;
            const end = el.selectionEnd;
            const next = code.substring(0, start) + "    " + code.substring(end);
            onChange(next);
            requestAnimationFrame(() => {
                if (textareaRef.current) {
                    textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
                }
            });
        }
    };

    if (loading) {
        return (
            <div className="editor-placeholder">
                <div className="loader">Opening file content...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="editor-placeholder error">
                <div>{error}</div>
            </div>
        );
    }

    if (!selectedFile) {
        return (
            <div className="editor-placeholder">
                <div>Select a file from the explorer sidebar to start coding.</div>
            </div>
        );
    }

    if (isMobile) {
        const lineCount = Math.max(1, (code || "").split("\n").length);
        const lines = Array.from({ length: lineCount }, (_, idx) => idx + 1);

        return (
            <div className="editor mobile-editor">
                <div className="mobile-editor-toolbar">
                    <span className="mobile-editor-lang">
                        {fileInfo?.language || "code"} · {lineCount} lines
                    </span>
                    <div className="mobile-editor-actions">
                        <button
                            type="button"
                            className={`mobile-editor-btn ${wordWrap ? "active" : ""}`}
                            onClick={() => setWordWrap((w) => !w)}
                        >
                            {wordWrap ? "Wrap: On" : "Wrap: Off"}
                        </button>
                        <button
                            type="button"
                            className="mobile-editor-btn save"
                            onClick={handleMobileSave}
                        >
                            {saveStatus || "Save"}
                        </button>
                    </div>
                </div>
                <div className="mobile-editor-body">
                    {!wordWrap && (
                        <div
                            className="mobile-editor-gutter"
                            ref={lineNumbersRef}
                            aria-hidden="true"
                        >
                            {lines.map((n) => (
                                <div key={n}>{n}</div>
                            ))}
                        </div>
                    )}
                    <textarea
                        ref={textareaRef}
                        className={`mobile-editor-textarea ${wordWrap ? "wrap-on" : "wrap-off"}`}
                        value={code}
                        onChange={(e) => onChange(e.target.value)}
                        onScroll={handleMobileScroll}
                        onKeyDown={handleMobileTab}
                        autoCapitalize="off"
                        autoCorrect="off"
                        autoComplete="off"
                        spellCheck={false}
                        placeholder="Write your code here..."
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="editor">
            <Editor
                height="100%"
                theme="vs-dark"
                language={fileInfo?.language || "javascript"}
                value={code}
                onChange={(value) => onChange(value || "")}
                loading={<div className="editor-placeholder">Initiating Editor Engine...</div>}
                options={{
                    fontSize: 14,
                    minimap: { enabled: true },
                    automaticLayout: true,
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    tabSize: 4,
                }}
            />
        </div>
    );
}
