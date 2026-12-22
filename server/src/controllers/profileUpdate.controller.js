import { editProfile } from "../service/updateUser.service.js";

export async function userUpdate(req, res) {
    try {
        const userId = req.user.id;
        const updatedUser = await editProfile(userId, req.body);

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user: updatedUser,
        });
    } catch (error) {
        console.error("Error updating user profile:", error);
        const status = error.statusCode || 500;
        return res.status(status).json({
            success: false,
            error: error.statusCode ? error.message : "Failed to update user profile.",
            message: error.statusCode ? error.message : "Failed to update user profile.",
        });
    }
}
