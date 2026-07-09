import { db } from "../db.js";

import { workspaces } from "../schema/workspace.js";
import { folders } from "../schema/folder.js";
import { files } from "../schema/file.js";

export async function initializeWorkspace(tx, userId) {

    const [workspace] = await tx
        .insert(workspaces)
        .values({
            userId,
            name: "My Workspace",
        })
        .returning();

    const [folder] = await tx
        .insert(folders)
        .values({
            workspaceId: workspace.id,
            parentFolderId: null,
            name: "Playground",
        })
        .returning();

    await tx
        .insert(files)
        .values({
            folderId: folder.id,
            workspaceId: workspace.id,
            name: "main",
            extension: "cpp",
            language: "cpp",
            content: `#include <iostream>
using namespace std;

int main() {

    return 0;
}`,
        });

    return workspace;
}