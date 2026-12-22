import axios from "axios";

export const BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

const AUTH_TOKEN_KEY = "webdsa_auth_token";

export function setAuthToken(token) {
    try {
        if (token) localStorage.setItem(AUTH_TOKEN_KEY, token);
    } catch {
        // Ignore storage errors (private browsing restrictions)
    }
}

export function getAuthToken() {
    try {
        return localStorage.getItem(AUTH_TOKEN_KEY);
    } catch {
        return null;
    }
}

export function clearAuthToken() {
    try {
        localStorage.removeItem(AUTH_TOKEN_KEY);
    } catch {
        // Ignore storage errors
    }
}

export const api = axios.create({
    baseURL: BASE,
    withCredentials: true,
});

// Attach Bearer token automatically so auth works even when browsers block cross-site cookies
api.interceptors.request.use((config) => {
    const token = getAuthToken();
    if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ─── Workspace ────────────────────────────────────────────────────────────────

export async function getWorkspaceTree() {
    const { data } = await api.get("/workspace");
    if (data.success) return data.tree;
    throw new Error(data.message || "Could not load workspace.");
}

// ─── Files ────────────────────────────────────────────────────────────────────

export async function getFileDetails(id) {
    const { data } = await api.get(`/file/${id}`);
    if (data.success) return data.file;
    throw new Error(data.message || "Could not load file.");
}

export async function createFile(payload) {
    // payload: { folderId, name, extension, language }
    const { data } = await api.post("/file", payload);
    if (data.success) return data.file;
    throw new Error(data.message || "Could not create file.");
}

export async function renameFile(id, name) {
    const { data } = await api.patch(`/file/${id}/rename`, { name });
    if (data.success) return data.file;
    throw new Error(data.message || "Could not rename file.");
}

export async function saveFile(id, content) {
    const { data } = await api.patch(`/file/${id}`, { content });
    if (data.success) return true;
    throw new Error(data.message || "Could not save file.");
}

export async function deleteFile(id) {
    const { data } = await api.delete(`/file/${id}`);
    if (data.success) return true;
    throw new Error(data.message || "Could not delete file.");
}

// ─── Folders ──────────────────────────────────────────────────────────────────

export async function createFolder(payload) {
    // payload: { parentFolderId, name }
    const { data } = await api.post("/folder", payload);
    if (data.success) return data.folder;
    throw new Error(data.message || "Could not create folder.");
}

export async function renameFolder(id, name) {
    const { data } = await api.patch(`/folder/${id}`, { name });
    if (data.success) return data.folder;
    throw new Error(data.message || "Could not rename folder.");
}

export async function deleteFolder(id) {
    const { data } = await api.delete(`/folder/${id}`);
    if (data.success) return true;
    throw new Error(data.message || "Could not delete folder.");
}

// run service

export async function runService(lang, code, stdin) {
    const { data } = await api.post("/run", { lang, code, stdin });
    if (data.success) return data.result;
    throw new Error(data.message || "Could not run code.");
}

// code,
//   language,
//   status,
//   stdout,
//   stderr

export async function reviewCode(code, language, exitCode, stdout, stderr) {
    const { data } = await api.post("/ai/review", { code, language, exitCode, stdout, stderr });
    if (data.success) return data.review;
    throw new Error(data.message || "Could not review code.");
}


export async function getComments(sheetId) {
    const { data } = await api.get(`/comments/${sheetId}`);
    if (data.success) return data.comments;
    throw new Error(data.message || "Could not get comments.");
}

export async function postComment(sheetId, comment) {
    const { data } = await api.post(`/comments`, { sheetId, comment });
    if (data.success) return data.comment;
    throw new Error(data.message || "Could not post comment.");
}

export async function postReply(sheetId, parentCommentId, comment) {
    const { data } = await api.post(`/comments/reply`, { sheetId, parentCommentId, comment });
    if (data.success) return data.comment;
    throw new Error(data.message || "Could not post reply.");
}

export async function updateComment(id, comment) {
    const { data } = await api.put(`/comments/${id}`, { comment });
    if (data.success) return data.comment;
    throw new Error(data.message || "Could not update comment.");
}

export async function deleteComment(id) {
    const { data } = await api.delete(`/comments/${id}`);
    if (data.success) return true;
    throw new Error(data.message || "Could not delete comment.");
}

export async function fetchOtp(email) {
    const { data } = await api.post("/api/user/register/otp", { email });
    if (data.success || data.succes) return data.message;
    throw new Error(data.message || "Could not fetch OTP.");
}

export async function verifyOtp(otp, email) {
    const { data } = await api.post("/api/user/register/otp/verify", { otp, email });
    if (data.success || data.succes) return data.message;
    throw new Error(data.message || "Could not verify OTP.");
}

let tempRegistrationData = null;

export function setTempRegistrationData(data) {
    tempRegistrationData = data;
}

export function getTempRegistrationData() {
    return tempRegistrationData;
}

export function clearTempRegistrationData() {
    tempRegistrationData = null;
}

export async function editProfile(updatedData) {
    const { data } = await api.patch("/edit", updatedData);
    if (data.success) return data.user;
    throw new Error(data.message || data.error || "Could not update profile.");
}