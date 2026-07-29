import React, { useEffect, useState } from "react";
import {
    getComments,
    postComment,
    postReply,
    updateComment,
    deleteComment
} from "../../service/workspace.js";

export function CommentsSection({ sheetId, currentUser }) {
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Tracking active inputs for edits and replies
    const [activeReplyId, setActiveReplyId] = useState(null); // comment id being replied to
    const [replyText, setReplyText] = useState("");

    const [activeEditId, setActiveEditId] = useState(null); // comment id being edited
    const [editText, setEditText] = useState("");

    const fetchComments = async () => {
        setLoading(true);
        try {
            const data = await getComments(sheetId);
            setComments(data || []);
            setError("");
        } catch (e) {
            console.error(e);
            setError("Unable to retrieve course messages.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComments();
    }, [sheetId]);

    const handlePostComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        try {
            const newComment = await postComment(sheetId, commentText);
            // Append userName client-side so display refreshes instantly
            newComment.userName = currentUser ? currentUser.name : "Me";
            setComments(prev => [...prev, newComment]);
            setCommentText("");
        } catch (e) {
            console.error(e);
            alert("Could not post comment. Make sure you are authenticated.");
        }
    };

    const handlePostReply = async (parentCommentId) => {
        if (!replyText.trim()) return;

        try {
            const newReply = await postReply(sheetId, parentCommentId, replyText);
            newReply.userName = currentUser ? currentUser.name : "Me";
            setComments(prev => [...prev, newReply]);
            setReplyText("");
            setActiveReplyId(null);
        } catch (e) {
            console.error(e);
            alert("Could not post reply.");
        }
    };

    const handleUpdateComment = async (commentId) => {
        if (!editText.trim()) return;

        try {
            const updated = await updateComment(commentId, editText);
            setComments(prev => 
                prev.map(c => (c.id === commentId ? { ...c, comment: updated.comment } : c))
            );
            setActiveEditId(null);
            setEditText("");
        } catch (e) {
            console.error(e);
            alert("Could not update comment.");
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (!window.confirm("Are you sure you want to remove this message?")) return;

        try {
            await deleteComment(commentId);
            setComments(prev => prev.filter(c => c.id !== commentId));
        } catch (e) {
            console.error(e);
            alert("Could not delete comment.");
        }
    };

    // Arrange comments and replies into thread tree
    const rootComments = comments.filter(c => c.parentCommentId === null || !c.parentCommentId);
    const getRepliesFor = (id) => comments.filter(c => c.parentCommentId === id);

    return (
        <div className="comments-board">
            <h4>Discussion Group</h4>

            {error && <div className="comments-error">{error}</div>}

            {/* Posting top-level comment */}
            {currentUser ? (
                <form className="comments-form" onSubmit={handlePostComment}>
                    <input 
                        type="text"
                        placeholder="Ask a question or discuss logic details..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                    />
                    <button type="submit">Send</button>
                </form>
            ) : (
                <p className="login-to-comment">Please sign in to join student discussions.</p>
            )}

            {loading && comments.length === 0 ? (
                <div className="comments-loading">Syncing comments...</div>
            ) : (
                <div className="comments-list">
                    {rootComments.length === 0 ? (
                        <p className="no-comments-yet">No threads posted yet. Be the first to start the discussion!</p>
                    ) : (
                        rootComments.map((root) => {
                            const replies = getRepliesFor(root.id);
                            const isEditing = activeEditId === root.id;
                            const isReplying = activeReplyId === root.id;

                            return (
                                <div key={root.id} className="comment-thread-block">
                                    {/* Main Thread Comment */}
                                    <div className="comment-main-card">
                                        <div className="comment-card-header">
                                            <span className="comment-author">@{root.userName || "user"}</span>
                                            <span className="comment-time">
                                                {root.createdAt ? new Date(root.createdAt).toLocaleDateString() : ""}
                                            </span>
                                        </div>

                                        {isEditing ? (
                                            <div className="comment-edit-row">
                                                <input 
                                                    type="text" 
                                                    value={editText}
                                                    onChange={(e) => setEditText(e.target.value)}
                                                />
                                                <button onClick={() => handleUpdateComment(root.id)}>Save</button>
                                                <button onClick={() => setActiveEditId(null)}>Cancel</button>
                                            </div>
                                        ) : (
                                            <p className="comment-body">{root.comment}</p>
                                        )}

                                        <div className="comment-card-actions">
                                            {currentUser && (
                                                <button 
                                                    className="comment-action-btn"
                                                    onClick={() => {
                                                        setActiveReplyId(isReplying ? null : root.id);
                                                        setReplyText("");
                                                    }}
                                                >
                                                    Reply
                                                </button>
                                            )}

                                            {currentUser && currentUser.id === root.userId && (
                                                <>
                                                    <button 
                                                        className="comment-action-btn"
                                                        onClick={() => {
                                                            setActiveEditId(root.id);
                                                            setEditText(root.comment);
                                                        }}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button 
                                                        className="comment-action-btn delete"
                                                        onClick={() => handleDeleteComment(root.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    {/* Child Replies */}
                                    <div className="comment-replies-list">
                                        {replies.map((reply) => {
                                            const isReplyEditing = activeEditId === reply.id;
                                            return (
                                                <div key={reply.id} className="comment-reply-card">
                                                    <div className="comment-card-header">
                                                        <span className="comment-author">@{reply.userName || "user"}</span>
                                                        <span className="comment-time">
                                                            {reply.createdAt ? new Date(reply.createdAt).toLocaleDateString() : ""}
                                                        </span>
                                                    </div>

                                                    {isReplyEditing ? (
                                                        <div className="comment-edit-row">
                                                            <input 
                                                                type="text" 
                                                                value={editText}
                                                                onChange={(e) => setEditText(e.target.value)}
                                                            />
                                                            <button onClick={() => handleUpdateComment(reply.id)}>Save</button>
                                                            <button onClick={() => setActiveEditId(null)}>Cancel</button>
                                                        </div>
                                                    ) : (
                                                        <p className="comment-body">{reply.comment}</p>
                                                    )}

                                                    {currentUser && currentUser.id === reply.userId && (
                                                        <div className="comment-card-actions">
                                                            <button 
                                                                className="comment-action-btn"
                                                                onClick={() => {
                                                                    setActiveEditId(reply.id);
                                                                    setEditText(reply.comment);
                                                                }}
                                                            >
                                                                Edit
                                                            </button>
                                                            <button 
                                                                className="comment-action-btn delete"
                                                                onClick={() => handleDeleteComment(reply.id)}
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}

                                        {/* Inline Reply Form */}
                                        {isReplying && (
                                            <div className="comment-reply-input-box">
                                                <input 
                                                    type="text" 
                                                    placeholder="Write a reply..."
                                                    value={replyText}
                                                    onChange={(e) => setReplyText(e.target.value)}
                                                />
                                                <button onClick={() => handlePostReply(root.id)}>Reply</button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            )}
        </div>
    );
}
