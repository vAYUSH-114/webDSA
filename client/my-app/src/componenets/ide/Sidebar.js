import { useState } from "react";
import Explorer from "./Explorer";
import { createFile, createFolder } from "../../service/workspace";
import "./Sidebar.css";

function mapFileProps(input) {
    const dot = input.lastIndexOf(".");
    const name = dot === -1 ? input : input.substring(0, dot);
    const ext  = dot === -1 ? "txt" : input.substring(dot + 1).toLowerCase();
    const langMap = {
        cpp: "cpp", cc: "cpp", c: "c", py: "python",
        java: "java", js: "javascript", jsx: "javascript",
        ts: "typescript", tsx: "typescript",
        html: "html", css: "css", json: "json", md: "markdown",
    };
    return { name: name.trim(), extension: ext, language: langMap[ext] || "plaintext" };
}

/**
 * Sidebar — lean file‑explorer panel without the VS Code activity‑bar.
 *
 * Props:
 *  selectedFile   – open file id
 *  setSelectedFile
 *  refreshKey     – incremented to re-fetch tree
 *  triggerRefresh – increments refreshKey
 */
export default function Sidebar({ selectedFile, setSelectedFile, refreshKey, triggerRefresh }) {
    // contextId: the id of the last clicked node (folder or file).
    // Used to scope "New file" / "New folder" to the right parent.
    const [contextId, setContextId] = useState(null);
    const [explorerOpen, setExplorerOpen] = useState(true);

    // When the user creates from the toolbar we need to know the parentFolderId.
    // contextId could be a folder or a file; the TreeNode handles the smarter
    // create‑inside‑folder logic when the button is on the row itself.
    // The toolbar buttons are for root‑level creation or as a fallback.
    async function handleNewFolder() {
        const name = window.prompt("New folder name:");
        if (!name?.trim()) return;
        try {
            // if contextId is a folder use it, otherwise create at root
            await createFolder({ parentFolderId: null, name: name.trim() });
            triggerRefresh();
        } catch (err) { alert(err.message); }
    }

    async function handleNewFile() {
        const input = window.prompt("New file name (e.g. main.cpp):");
        if (!input?.trim()) return;
        const props = mapFileProps(input.trim());
        try {
            await createFile({ folderId: null, ...props });
            triggerRefresh();
        } catch (err) { alert(err.message); }
    }

    return (
        <aside className={`sidebar ${explorerOpen ? "open" : "collapsed"}`}>
            <div className="sidebar-titlebar">
                <button
                    type="button"
                    className="sidebar-title-toggle"
                    onClick={() => setExplorerOpen((prev) => !prev)}
                    aria-expanded={explorerOpen}
                >
                    <span className="sidebar-chevron">{explorerOpen ? "▾" : "▸"}</span>
                    <span className="sidebar-title">Explorer</span>
                </button>
                <div className="sidebar-toolbar">
                    <button className="toolbar-icon-btn" title="New File" onClick={handleNewFile}>
                        {/* new-file icon */}
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                            <polyline points="14 2 14 8 20 8"/>
                            <line x1="12" y1="18" x2="12" y2="12"/>
                            <line x1="9"  y1="15" x2="15" y2="15"/>
                        </svg>
                    </button>
                    <button className="toolbar-icon-btn" title="New Folder" onClick={handleNewFolder}>
                        {/* new-folder icon */}
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                            <line x1="12" y1="11" x2="12" y2="17"/>
                            <line x1="9"  y1="14" x2="15" y2="14"/>
                        </svg>
                    </button>
                    <button className="toolbar-icon-btn" title="Refresh" onClick={triggerRefresh}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="23 4 23 10 17 10"/>
                            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                        </svg>
                    </button>
                </div>
            </div>

            <div className="sidebar-explorer-body">
                <Explorer
                    selectedFile={selectedFile}
                    setSelectedFile={setSelectedFile}
                    refreshKey={refreshKey}
                    contextId={contextId}
                    setContextId={setContextId}
                    triggerRefresh={triggerRefresh}
                />
            </div>
        </aside>
    );
}