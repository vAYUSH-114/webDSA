/**
 * OutputPanel Component representing the terminal execution console display.
 */
export default function OutputPanel() {

    return (

        <div className="output-panel">
            <div className="panel-header">
                <span>OUTPUT CONSOLE</span>
            </div>
            
            <textarea 
                className="panel-textarea output" 
                readOnly
                placeholder="Compilation and run output transcripts will render here..."
            />
        </div>

    );

}