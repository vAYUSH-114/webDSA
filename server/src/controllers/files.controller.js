import { createFileService, deleteFileService, getFileService, renameFileService, saveFileService } from "../service/file.service.js";
import { getWorkspace } from "../service/workspace.service.js";
import { getFolderByIdService } from "../service/folder.service.js";

export async function createFile(req, res) {
    try {
        const { folderId, name, extension, language } = req.body;
        if (!name || typeof name !== "string" || !name.trim()) {
            return res.status(400).json({ success: false, message: "File name is required" });
        }
        const workspace = await getWorkspace(req.user.id);
        if (!workspace) {
            return res.status(404).json({
                success: false,
                message: "Workspace not found"
            })
        }

        if (folderId) {
            const folder = await getFolderByIdService(folderId);
            if (!folder || folder.workspaceId !== workspace.id) {
                return res.status(400).json({ success: false, message: "Invalid folder" });
            }
        }

        const file = await createFileService({
            workspaceId: workspace.id,
            folderId,
            name,
            extension,
            language
        });

        return res.status(201).json({ success: true, file })
    } catch (e) {
        console.error(e);
        return res.status(500).json({ success: false, message: "Failed to create file" })
    }
}

export const renameFile = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        const workspace = await getWorkspace(req.user.id);
        if (!workspace) {
            return res.status(404).json({ success: false, message: "Workspace not found" });
        }

        const file = await renameFileService(id, name, workspace.id);
        if (!file) {
            return res.status(404).json({
                success: false,
                message: "File not found",
            });
        }
        return res.status(200).json({ success: true, file })
    } catch (e) {
        console.error(e);
        return res.status(500).json({ success: false, message: "Failed to rename file" })
    }
}

export const getFile = async (req, res) => {
    try {
        const { id } = req.params;

        const workspace = await getWorkspace(req.user.id);
        if (!workspace) {
            return res.status(404).json({ success: false, message: "Workspace not found" });
        }

        const file = await getFileService(id, workspace.id);
        if (!file) {
            return res.status(404).json({ success: false, message: "File not found" })
        }
        return res.status(200).json({ success: true, file })
    } catch (e) {
        console.error(e);
        return res.status(500).json({ success: false, message: "Failed to get file" })
    }
}

export const deleteFile = async (req, res) => {
    try {
        const { id } = req.params;

        const workspace = await getWorkspace(req.user.id);
        if (!workspace) {
            return res.status(404).json({ success: false, message: "Workspace not found" });
        }

        const file = await deleteFileService(id, workspace.id);
        if (!file) {
            return res.status(404).json({ success: false, message: "File not found" })
        }
        return res.status(200).json({ success: true, message: "deleted succesfully" })
    } catch (e) {
        console.error(e);
        return res.status(500).json({ success: false, message: "Failed to delete file" })
    }
}

export const saveFile = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;

        const workspace = await getWorkspace(req.user.id);
        if (!workspace) {
            return res.status(404).json({ success: false, message: "Workspace not found" });
        }

        const file = await saveFileService(id, content, workspace.id);
        if (!file) {
            return res.status(404).json({ success: false, message: "File not found" })
        }
        return res.status(200).json({ success: true, message: "saved succesfully" })
    } catch (e) {
        console.error(e);
        return res.status(500).json({ success: false, message: "Failed to save file" })
    }
}