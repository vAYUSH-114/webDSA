import { useState } from "react";
import {
    createFile,
    createFolder,
    renameFile,
    deleteFile,
    renameFolder,
    deleteFolder,
} from "../../service/workspace";
import "./TreeNode.css";

const EXT_ICONS = {
    js: "🟨", jsx: "🟨", ts: "🔷", tsx: "🔷",
    html: "🟧", css: "🎨", json: "📋", md: "📝",
    cpp: "⚙️", c: "⚙️", py: "🐍", java: "☕",
    txt: "📄",
};

function fileIcon(extension) {
    return EXT_ICONS[extension] || "📄";
}

/**
 * TreeNode — renders one node (workspace root, folder, or file) recursively.
 *
 * Props:
 *  node            – the data node (type: workspace | folder | file)
 *  selectedFile    – currently open file id
 *  setSelectedFile – setter for open file
 *  contextId       – id of the folder/file that is currently "highlighted" for CRUD
 *  setContextId    – setter for contextId
 *  triggerRefresh  – increments refreshKey in Ide.js so Explorer re-fetches
 *  depth           – nesting level (used for indentation)
 */
export default function TreeNode({
    node,
    selectedFile,
    setSelectedFile,
    contextId,
    setContextId,
    triggerRefresh,
    depth = 0,
}) {
    const [open, setOpen] = useState(true);
    const [hovered, setHovered] = useState(false);

    const isFolder = node.type === "folder" || node.type === "workspace";
    const isFile = node.type === "file";
    const isSelected = isFile && selectedFile === node.id;
    const isContext = contextId === node.id; // highlighted ring for CRUD

    // ── click: select file OR toggle folder ───────────────────────────────────
    function handleClick(e) {
        e.stopPropagation();
        if (isFolder) {
            setOpen(prev => !prev);
        }
        // Mark as CRUD context on any click
        setContextId(node.id);
        if (isFile) {
            setSelectedFile(node.id);
        }
    }

    // ── inline rename ─────────────────────────────────────────────────────────
    async function handleRename(e) {
        e.stopPropagation();
        const current = node.name + (node.extension ? `.${node.extension}` : "");
        const next = window.prompt("Rename to:", current);
        if (!next || next.trim() === "" || next.trim() === current) return;
        try {
            if (isFile) {
                // parse new name
                const dot = next.lastIndexOf(".");
                const newName = dot === -1 ? next.trim() : next.substring(0, dot).trim();
                await renameFile(node.id, newName);
            } else {
                await renameFolder(node.id, next.trim());
            }
            triggerRefresh();
        } catch (err) {
            alert(err.message);
        }
    }

    // ── delete ────────────────────────────────────────────────────────────────
    async function handleDelete(e) {
        e.stopPropagation();
        const label = node.name + (node.extension ? `.${node.extension}` : "");
        if (!window.confirm(`Delete "${label}"?`)) return;
        try {
            if (isFile) {
                await deleteFile(node.id);
                // clear editor if deleted file was open
                if (selectedFile === node.id) setSelectedFile(null);
            } else {
                await deleteFolder(node.id);
            }
            triggerRefresh();
        } catch (err) {
            alert(err.message);
        }
    }

    // ── create inside this folder ──────────────────────────────────────────────
    async function handleAddFile(e) {
        e.stopPropagation();
        const input = window.prompt("New file name (e.g. index.js):");
        if (!input || !input.trim()) return;
        const dot = input.lastIndexOf(".");
        const name = dot === -1 ? input.trim() : input.substring(0, dot).trim();
        const ext = dot === -1 ? "txt" : input.substring(dot + 1).toLowerCase();
        const langMap = {
            cpp: "cpp", cc: "cpp", c: "c", py: "python",
            java: "java", js: "javascript", jsx: "javascript",
            ts: "typescript", tsx: "typescript",
            html: "html", css: "css", json: "json", md: "markdown",
        };
        try {
            await createFile({
                folderId: isFolder ? node.id : null,
                name,
                extension: ext,
                language: langMap[ext] || "plaintext",
            });
            setOpen(true);
            triggerRefresh();
        } catch (err) {
            alert(err.message);
        }
    }

    async function handleAddFolder(e) {
        e.stopPropagation();
        const name = window.prompt("New folder name:");
        if (!name || !name.trim()) return;
        try {
            await createFolder({
                parentFolderId: isFolder ? node.id : null,
                name: name.trim(),
            });
            setOpen(true);
            triggerRefresh();
        } catch (err) {
            alert(err.message);
        }
    }

    const indentPx = depth * 14;

    return (
        <div className="treenode-wrapper">
            <div
                className={[
                    "tree-node",
                    isSelected ? "selected" : "",
                    isContext ? "context" : "",
                    isFolder ? "is-folder" : "is-file",
                ].join(" ")}
                style={{ paddingLeft: `${10 + indentPx}px` }}
                onClick={handleClick}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                {/* caret / icon */}
                <span className="node-caret">
                    {isFolder
                        ? (open ? "▾" : "▸")
                        : fileIcon(node.extension)}
                </span>

                {/* label */}
                <span className="node-label">
                    {node.name}
                    {node.extension ? `.${node.extension}` : ""}
                </span>

                {/* action buttons — appear on hover */}
                {hovered && node.type !== "workspace" && (
                    <span className="node-actions" onClick={e => e.stopPropagation()}>
                        {isFolder && (
                            <>
                                <button className="node-btn" title="New file here" onClick={handleAddFile}>+f</button>
                                <button className="node-btn" title="New folder here" onClick={handleAddFolder}>+d</button>
                            </>
                        )}
                        <button className="node-btn" title="Rename" onClick={handleRename}>✎</button>
                        <button className="node-btn danger" title="Delete" onClick={handleDelete}>✕</button>
                    </span>
                )}
            </div>

            {/* children */}
            {isFolder && open && node.children?.map(child => (
                <TreeNode
                    key={child.id}
                    node={child}
                    selectedFile={selectedFile}
                    setSelectedFile={setSelectedFile}
                    contextId={contextId}
                    setContextId={setContextId}
                    triggerRefresh={triggerRefresh}
                    depth={depth + 1}
                />
            ))}
        </div>
    );
}