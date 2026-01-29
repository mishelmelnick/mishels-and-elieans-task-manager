import { useState } from "react";
import "./Modal.css";

export default function Modal({ initialText, onSave, onClose }) {
    const [text, setText] = useState(initialText);

    function handleSave() {
        if (text.trim()) {
            onSave(text);
        }
    }

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>Edit Mission</h3>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    autoFocus
                />
                <div className="modal-actions">
                    <button onClick={handleSave} disabled={!text.trim()}>
                        Save
                    </button>
                    <button onClick={onClose}>Cancel</button>
                </div>
            </div>
        </div>
    );
}
