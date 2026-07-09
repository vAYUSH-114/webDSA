import { useState } from "react";
import Header from "../componenets/ide/Header";
import Sidebar from "../componenets/ide/Sidebar";
import CodeEditor from "../componenets/ide/CodeEditor";
import InputPanel from "../componenets/ide/InputPanel";
import OutputPanel from "../componenets/ide/OutputPanel";
import "./ide.css";

export default function Ide() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [activeFile, setActiveFile] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    function triggerRefresh() {
        setRefreshKey(k => k + 1);
    }

    return (
        <div className="ide-container">
            <Header activeFile={activeFile} />

            <div className="ide-main">
                <Sidebar
                    selectedFile={selectedFile}
                    setSelectedFile={setSelectedFile}
                    refreshKey={refreshKey}
                    triggerRefresh={triggerRefresh}
                />

                <CodeEditor
                    selectedFile={selectedFile}
                    onFileLoaded={setActiveFile}
                />
            </div>

            <div className="bottom-panel">
                <InputPanel />
                <OutputPanel />
            </div>
        </div>
    );
}