import { createFileService, deleteFileService, getFileService, renameFileService, saveFileService } from "../service/file.service.js";
import { getWorkspace } from "../service/workspace.service.js";

export async function createFile(req, res) {
    try {
        const { folderId, name, extension, language } = req.body;
        const workspace = await getWorkspace(req.user.id);
        if (!workspace) {
            return res.status(404).json({
                success: false,
                message: "Workspace not found"
            })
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
        const file = await renameFileService(id, name);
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
        const file = await getFileService(id);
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
        const file = await deleteFileService(id);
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

        const file = await saveFileService(id, content);
        if (!file) {
            return res.status(404).json({ success: false, message: "File not found" })
        }
        return res.status(200).json({ success: true, message: "saved succesfully" })
    } catch (e) {
        console.error(e);
        return res.status(500).json({ success: false, message: "Failed to save file" })
    }
}