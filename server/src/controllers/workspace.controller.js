import { getWorkspaceTree } from "../service/workspace.service.js";

export async function getWorkspaceController(req, res) {

    try {

        const tree = await getWorkspaceTree(req.user.id);

        if (!tree) {
            return res.status(404).json({
                success: false,
                message: "Workspace not found",
            });
        }

        return res.status(200).json({
            success: true,
            tree,
        });

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });

    }

}