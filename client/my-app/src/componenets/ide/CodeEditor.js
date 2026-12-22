import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import { getFileDetails } from "../../service/workspace";

/**
 * CodeEditor Component housing the Monaco Editor.
 * Watches the selectedFile prop to fetch and render content dynamically.
 * Fully controls Monaco Editor content using local state.
 */
export default function CodeEditor({ selectedFile, onFileLoaded, code, onChange, onSave }) {
    const [fileInfo, setFileInfo] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== "undefined" ? window.innerWidth <= 768 : false
    );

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

    return (
        <div className="editor">
            <Editor
                height={isMobile ? "420px" : "100%"}
                width="100%"
                theme="vs-dark"
                language={fileInfo?.language || "javascript"}
                value={code}
                onChange={(value) => onChange(value || "")}
                loading={<div className="editor-placeholder">Initiating Editor Engine...</div>}
                options={{
                    fontSize: isMobile ? 13 : 14,
                    minimap: { enabled: !isMobile },
                    wordWrap: isMobile ? "on" : "off",
                    folding: !isMobile,
                    glyphMargin: false,
                    lineNumbersMinChars: isMobile ? 3 : 5,
                    automaticLayout: true,
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    smoothScrolling: true,
                    cursorBlinking: "smooth",
                    tabSize: 4,
                    scrollbar: {
                        alwaysConsumeMouseWheel: false,
                        vertical: "auto",
                        horizontal: "auto",
                    },
                }}
            />
        </div>
    );
}
