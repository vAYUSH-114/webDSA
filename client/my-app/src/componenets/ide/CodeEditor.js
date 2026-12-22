import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import { getFileDetails } from "../../service/workspace";

/**
 * CodeEditor Component housing the Monaco Editor.
 * Watches the selectedFile prop to fetch and render content dynamically.
 * Fully controls Monaco Editor content using local state.
 * 
 * @param {Object} props
 * @param {string|number|null} props.selectedFile The ID of the currently selected file.
 * @param {Function} props.onFileLoaded Callback triggered when the active file details resolve.
 */
export default function CodeEditor({ selectedFile, onFileLoaded, code, onChange, onSave }) {
    // useState Hook: Stores metadata about the file (like name, language, extension).
    // This allows Monaco to configure dynamic syntax highlighting based on files' standard languages.
    const [fileInfo, setFileInfo] = useState(null);
    
    // useState Hook: Manages API request loader visibility.
    const [loading, setLoading] = useState(false);
    
    // useState Hook: Captures API failure states to display clean error UI.
    const [error, setError] = useState(null);

    // Ctrl+S Key listener to trigger save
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

    // useEffect Hook: Watches updates to selectedFile. 
    // Triggers and resolves a call to GET /file/:id every time another file is clicked in the explorer.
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
                // Clear active status on load start to avoid layout mismatches
                if (onFileLoaded) onFileLoaded(null);
                
                const fileData = await getFileDetails(selectedFile);
                if (isMounted) {
                    setFileInfo(fileData);
                    onChange(fileData.content || "");
                    // Notify upper container of successful retrieval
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

        // Cleanup: avoids race conditions or updates to unmounted components during fast folder navigation
        return () => {
            isMounted = false;
        };
    }, [selectedFile, onFileLoaded, onChange]);

    // Handle initial loading states
    if (loading) {
        return (
            <div className="editor-placeholder">
                <div className="loader">Opening file content...</div>
            </div>
        );
    }

    // Handle backend retrieval errors gracefully
    if (error) {
        return (
            <div className="editor-placeholder error">
                <div>{error}</div>
            </div>
        );
    }

    // Handle first load state when no files are selected yet
    if (!selectedFile) {
        return (
            <div className="editor-placeholder">
                <div>Select a file from the explorer sidebar to start coding.</div>
            </div>
        );
    }

    // Handle Editor value synchronization callback
    const handleEditorChange = (value) => {
        onChange(value || "");
    };

    return (
        <div className="editor">
            <Editor
                height="100%"
                theme="vs-dark"
                language={fileInfo?.language || "javascript"}
                value={code}
                onChange={handleEditorChange}
                loading={<div className="editor-placeholder">Initiating Editor Engine...</div>}
                options={{
                    fontSize: 14,
                    minimap: { enabled: typeof window !== "undefined" ? window.innerWidth > 768 : true },
                    automaticLayout: true,
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    tabSize: 4,
                }}
            />
        </div>
    );
}