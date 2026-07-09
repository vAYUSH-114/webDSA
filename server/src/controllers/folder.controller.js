import { createFolderService, getFolderService, renameFolderService } from "../service/folder.service.js";
import { getWorkspace } from "../service/workspace.service.js";

export async function createFolder(req, res) {
    try {

        const { parentFolderId, name } = req.body;

        const workspace = await getWorkspace(req.user.id);

        if (!workspace) {
            return res.status(404).json({
                success: false,
                message: "Workspace not found",
            });
        }

        const folder = await createFolderService({
            workspaceId: workspace.id,
            parentFolderId,
            name,
        });

        return res.status(201).json({
            success: true,
            message: "Folder created successfully",
            folder,
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to create folder",
        });

    }
}

export async function renameFolder(req, res) {
    try {
        const { name } = req.body;
        const { id } = req.params;

        const folder = await renameFolderService(id, name);

        return res.status(200).json({
            success: true,
            message: "Folder renamed successfully",
            folder,
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to rename folder",
        });
    }
}


export const deleteFolder = async (req, res) => {

    try {

        const { id } = req.params;

        await deleteFolderService(id);

        return res.status(200).json({
            success: true,
            message: "Folder deleted successfully",
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete folder",
        });

    }

}

export const getFolder = async (req, res) => {
    try {
        const { workspaceId } = req.params;
        const folders = await getFolderService(workspaceId);
        return res.status(200).json({ succes: "true", folders })
    } catch (e) {
        console.error(e);

        return res.status(500).json({ succes: false, message: "Fialed to fetch fodlers" })
    }
}
