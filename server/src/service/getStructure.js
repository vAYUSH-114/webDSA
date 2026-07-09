export function buildTree(workspace, folders, files) {

    // Root node
    const root = {
        id: workspace.id,
        name: workspace.name,
        type: "workspace",
        children: [],
    };

    // Store every folder by its id
    const folderMap = new Map();

    // Create folder nodes
    folders.forEach(folder => {

        folderMap.set(folder.id, {
            id: folder.id,
            name: folder.name,
            parentFolderId: folder.parentFolderId,
            type: "folder",
            children: [],
        });

    });

    // Connect folders to their parent folders
    folders.forEach(folder => {

        const currentFolder = folderMap.get(folder.id);

        // Root folder
        if (folder.parentFolderId === null) {

            root.children.push(currentFolder);

        } else {

            const parentFolder = folderMap.get(folder.parentFolderId);

            if (parentFolder) {
                parentFolder.children.push(currentFolder);
            }

        }

    });

    
    // pehle folder ko map me store kr lenge
    // jis folder ke andr hoga usi ka id file hoga toh same id ke andr chla jayega jo ki shi vi hai


    // Attach files
    files.forEach(file => {

        const fileNode = {
            id: file.id,
            name: file.name,
            extension: file.extension,
            type: "file",
        };

        // File directly inside workspace
        if (file.folderId === null) {

            root.children.push(fileNode);

        } else {

            const parentFolder = folderMap.get(file.folderId);

            if (parentFolder) {
                parentFolder.children.push(fileNode);
            }

        }

    });

    return root;
}