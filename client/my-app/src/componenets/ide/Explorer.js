import { useEffect, useState } from "react";
import TreeNode from "./TreeNode";
import { getWorkspaceTree } from "../../service/workspace";
import "./Explorer.css";

/**
 * Explorer — fetches the workspace tree from the backend and renders it.
 * Refetches whenever `refreshKey` changes.
 *
 * contextId / setContextId are lifted from Sidebar so the toolbar buttons
 * know which folder was last clicked (for scoped file/folder creation).
 */
export default function Explorer({
    selectedFile,
    setSelectedFile,
    refreshKey,
    contextId,
    setContextId,
    triggerRefresh,
}) {
    const [tree, setTree] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let alive = true;
        setLoading(true);

        getWorkspaceTree()
            .then(data => { if (alive) { setTree(data); setError(null); } })
            .catch(err => { if (alive) setError(err.message); })
            .finally(() => { if (alive) setLoading(false); });

        return () => { alive = false; };
    }, [refreshKey]);

    if (loading) return <div className="explorer-state loading">Loading…</div>;
    if (error)   return <div className="explorer-state error">{error}</div>;
    if (!tree)   return <div className="explorer-state empty">Empty workspace.</div>;

    return (
        <div className="explorer">
            <TreeNode
                node={tree}
                selectedFile={selectedFile}
                setSelectedFile={setSelectedFile}
                contextId={contextId}
                setContextId={setContextId}
                triggerRefresh={triggerRefresh}
                depth={0}
            />
        </div>
    );
}