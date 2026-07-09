/**
 * InputPanel Component representing the program input terminal console.
 */
export default function InputPanel({ value, onChange }) {

    return (

        <div className="input-panel">
            <div className="panel-header">
                <span>INPUT</span>
            </div>
            
            <textarea 
                className="panel-textarea" 
                placeholder="Configure input parameters for your program execution here..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>

    );

}