import "./Header.css";

/**
 * Header Component for the Online IDE.
 * Displays language configuration, current active file name, and execution controls.
 * 
 * @param {Object} props
 * @param {Object|null} props.activeFile Metadata details of the active loaded file.
 */
export default function Header({ activeFile, onRun, onSubmit }) {
    const programingLanguages = ["cpp", "c", "py", "python", "java"];

    const isProgrammingLanguage =
        programingLanguages.includes(activeFile?.language);


    return (

        <header className="ide-header">

            <div className="header-left">

                <span className="language-indicator">Language: </span>
                <select
                    className="language-select"
                    value={activeFile?.language || "cpp"}
                    disabled
                >
                    <option value="cpp">C++</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="javascript">JavaScript</option>
                </select>
                
            </div>

            <div className="header-center">

                <span className="current-file">
                    {activeFile ? `${activeFile.name}.${activeFile.extension}` : "No file open"}
                </span>

            </div>

            <div className="header-right">

                {isProgrammingLanguage && (<button className="run-btn" onClick={onRun}>
                    Run
                </button>)}

                {/* <button className="submit-btn" onClick={onSubmit}>
                    Submit
                </button> */}

            </div>

        </header>

    );

}