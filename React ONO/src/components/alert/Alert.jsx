import "./Alert.css";

export default function Alert({ message, onConfirm, onCancel }) {
    return (
        <div className="alert-overlay">
            <div className="alert-content">
                <h3>Confirmation</h3>
                <p>{message}</p>
                <div className="alert-actions">
                    <button className="alert-btn confirm" onClick={onConfirm}>
                        Confirm
                    </button>
                    <button className="alert-btn cancel" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}