/**
 * InputPanel Component representing the program input terminal console.
 */
export default function InputPanel() {

    return (

        <div className="input-panel">
            <div className="panel-header">
                <span>INPUT</span>
            </div>
            
            <textarea 
                className="panel-textarea" 
                placeholder="Configure input parameters for your program execution here..."
            />
        </div>

    );

}