import { useState, useEffect, useRef, useCallback } from "react";
import Sidebar from "../componenets/ide/Sidebar";
import CodeEditor from "../componenets/ide/CodeEditor";
import InputPanel from "../componenets/ide/InputPanel";
import OutputPanel from "../componenets/ide/OutputPanel";
import AiReview from "../componenets/ide/AiReview";
import { reviewCode, runService, saveFile } from "../service/workspace";
import "./ide.css";

const RUNNABLE_LANGS = ["cpp", "c", "py", "python", "java"];

export default function Ide() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [activeFile, setActiveFile] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const [code, setCode] = useState("");
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [outputStatus, setOutputStatus] = useState(null); // null | 'ok' | 'error'
    const [runtimeMs, setRuntimeMs] = useState(null);
    const [isRunning, setIsRunning] = useState(false);

    const [saveState, setSaveState] = useState(""); // '' | 'saving' | 'saved' | 'error'
    const [copiedCode, setCopiedCode] = useState(false);

    const [bottomPanelHeight, setBottomPanelHeight] = useState(180);
    const [aiReviewHeight, setAiReviewHeight] = useState(210);

    const [review, setReview] = useState(null);
    const [reviewLoading, setReviewLoading] = useState(false);

    const codeRef = useRef(code);
    useEffect(() => {
        codeRef.current = code;
    }, [code]);

    const prevActiveFileRef = useRef(null);

    // Save previous active file before switching files
    useEffect(() => {
        if (prevActiveFileRef.current && prevActiveFileRef.current.id !== activeFile?.id) {
            saveFile(prevActiveFileRef.current.id, codeRef.current).catch((err) => {
                console.error("Autosave of previous file failed:", err);
            });
        }
        prevActiveFileRef.current = activeFile;
    }, [activeFile]);

    // Save active file on unmount
    useEffect(() => {
        return () => {
            if (prevActiveFileRef.current) {
                saveFile(prevActiveFileRef.current.id, codeRef.current).catch((err) => {
                    console.error("Failed to save on unmount:", err);
                });
            }
        };
    }, []);

    // Debounced autosave with visible status pill
    useEffect(() => {
        if (!activeFile) return;

        setSaveState("saving");
        const timer = setTimeout(async () => {
            try {
                await saveFile(activeFile.id, code);
                setSaveState("saved");
            } catch (err) {
                console.error("Debounced autosave failed:", err);
                setSaveState("error");
            }
        }, 1200);

        return () => clearTimeout(timer);
    }, [code, activeFile]);

    const handleSave = useCallback(async () => {
        if (!activeFile) return;
        setSaveState("saving");
        try {
            await saveFile(activeFile.id, codeRef.current);
            setSaveState("saved");
        } catch (err) {
            console.error("Manual save failed:", err);
            setSaveState("error");
        }
    }, [activeFile]);

    const handleReview = useCallback(async (stdout, stderr, exitCode) => {
        if (!activeFile) return;
        setReviewLoading(true);
        setReview(null);
        try {
            const response = await reviewCode(codeRef.current, activeFile.language, exitCode, stdout, stderr);
            setReview(response);
        } catch (e) {
            console.error("Review failed:", e);
            setReview(null);
        } finally {
            setReviewLoading(false);
        }
    }, [activeFile]);

    const handleRun = useCallback(async () => {
        if (isRunning) return;
        if (!activeFile) {
            setOutput("Please open a file to run code.");
            setOutputStatus("error");
            return;
        }
        setIsRunning(true);
        setOutputStatus(null);
        setRuntimeMs(null);
        setOutput("Compiling and running...");
        const started = performance.now();
        try {
            const { stdout, stderr, exitCode } = await runService(activeFile.language, codeRef.current, input);
            setRuntimeMs(Math.round(performance.now() - started));
            if (exitCode === 0) {
                setOutput(stdout || "(Program exited with no output)");
                setOutputStatus("ok");
            } else {
                setOutput(stderr || "Execution failed.");
                setOutputStatus("error");
            }
            setIsRunning(false);
            await handleReview(stdout, stderr, exitCode);
        } catch (err) {
            setRuntimeMs(Math.round(performance.now() - started));
            setOutput(err.response?.data?.error || err.message || "Failed to run code.");
            setOutputStatus("error");
            setIsRunning(false);
        }
    }, [activeFile, input, isRunning, handleReview]);

    // Ctrl+Enter / Cmd+Enter shortcut to run code
    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && activeFile && RUNNABLE_LANGS.includes(activeFile.language)) {
                e.preventDefault();
                handleRun();
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [activeFile, handleRun]);

    const startResizeBottom = (e) => {
        e.preventDefault();
        const startY = e.clientY;
        const startHeight = bottomPanelHeight;
        const doResize = (moveEvent) => {
            const deltaY = startY - moveEvent.clientY;
            setBottomPanelHeight(Math.max(110, Math.min(startHeight + deltaY, window.innerHeight * 0.6)));
        };
        const stopResize = () => {
            document.removeEventListener("mousemove", doResize);
            document.removeEventListener("mouseup", stopResize);
            document.body.style.cursor = "default";
            document.body.style.userSelect = "auto";
        };
        document.addEventListener("mousemove", doResize);
        document.addEventListener("mouseup", stopResize);
        document.body.style.cursor = "ns-resize";
        document.body.style.userSelect = "none";
    };

    const startResizeAi = (e) => {
        e.preventDefault();
        const startY = e.clientY;
        const startHeight = aiReviewHeight;
        const doResize = (moveEvent) => {
            const deltaY = startY - moveEvent.clientY;
            setAiReviewHeight(Math.max(100, Math.min(startHeight + deltaY, window.innerHeight * 0.6)));
        };
        const stopResize = () => {
            document.removeEventListener("mousemove", doResize);
            document.removeEventListener("mouseup", stopResize);
            document.body.style.cursor = "default";
            document.body.style.userSelect = "auto";
        };
        document.addEventListener("mousemove", doResize);
        document.addEventListener("mouseup", stopResize);
        document.body.style.cursor = "ns-resize";
        document.body.style.userSelect = "none";
    };

    const handleCopyCode = async () => {
        if (!code) return;
        try {
            await navigator.clipboard.writeText(code);
            setCopiedCode(true);
            setTimeout(() => setCopiedCode(false), 1500);
        } catch {
            // Clipboard may be unavailable
        }
    };

    function triggerRefresh() {
        setRefreshKey((k) => k + 1);
    }

    const canRun = Boolean(activeFile && RUNNABLE_LANGS.includes(activeFile.language));

    return (
        <div className="ide-container">
            <div className="ide-top-row">
                <Sidebar
                    activeFile={activeFile}
                    selectedFile={selectedFile}
                    setSelectedFile={setSelectedFile}
                    refreshKey={refreshKey}
                    triggerRefresh={triggerRefresh}
                />

                {/* Right Editor Card with integrated tab bar & Run button */}
                <section className="ide-editor-card ide-card">
                    <div className="editor-tabbar">
                        <div className="editor-tabs">
                            {activeFile ? (
                                <div className="editor-tab active">
                                    <span className="editor-tab-icon" aria-hidden="true">&lt;/&gt;</span>
                                    <span className="editor-tab-name">
                                        {activeFile.name}.{activeFile.extension}
                                    </span>
                                    <button
                                        type="button"
                                        className="editor-tab-close"
                                        title="Close file"
                                        onClick={() => setSelectedFile(null)}
                                    >
                                        ×
                                    </button>
                                </div>
                            ) : (
                                <span className="editor-tab-empty">No file open</span>
                            )}

                            {activeFile && saveState && (
                                <span className={`save-pill ${saveState}`}>
                                    {saveState === "saving"
                                        ? "Saving..."
                                        : saveState === "saved"
                                        ? "Saved"
                                        : "Save failed"}
                                </span>
                            )}
                        </div>

                        <div className="editor-tabbar-actions">
                            {activeFile && (
                                <button
                                    type="button"
                                    className="panel-icon-btn"
                                    title="Copy code"
                                    onClick={handleCopyCode}
                                >
                                    {copiedCode ? "Copied" : "Copy"}
                                </button>
                            )}
                            {canRun && (
                                <>
                                    <span className="run-hint">Ctrl+Enter</span>
                                    <button
                                        type="button"
                                        className="ide-run-btn"
                                        onClick={handleRun}
                                        disabled={isRunning}
                                    >
                                        {isRunning ? (
                                            <span className="btn-spinner" />
                                        ) : (
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                                <polygon points="5 3 19 12 5 21 5 3" />
                                            </svg>
                                        )}
                                        {isRunning ? "Running..." : "Run"}
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="editor-surface">
                        <CodeEditor
                            selectedFile={selectedFile}
                            onFileLoaded={setActiveFile}
                            code={code}
                            onChange={setCode}
                            onSave={handleSave}
                        />
                    </div>
                </section>
            </div>

            <div className="bottom-panel" style={{ height: `${bottomPanelHeight}px` }}>
                <div className="panel-resizer" onMouseDown={startResizeBottom} />
                <InputPanel value={input} onChange={setInput} />
                <OutputPanel
                    value={output}
                    status={outputStatus}
                    runtimeMs={runtimeMs}
                    onClear={() => {
                        setOutput("");
                        setOutputStatus(null);
                        setRuntimeMs(null);
                    }}
                />
            </div>

            <AiReview
                review={review}
                loading={reviewLoading}
                style={{ height: `${aiReviewHeight}px` }}
                onResizeStart={startResizeAi}
            />
        </div>
    );
}
