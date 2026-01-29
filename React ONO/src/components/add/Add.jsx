import { useState } from "react";
import "./Add.css";

export default function Add({ addMission }) {
    const [mission, setMission] = useState("")

    function handleAdd() {
        if (!mission.trim()) return;
        addMission(mission)
        setMission("")
    }

    return (
        <div className="add-container glass">
            <input
                type="text"
                placeholder="What needs to be done?"
                value={mission}
                onChange={(e) => setMission(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
            <button className="add-btn" onClick={handleAdd} aria-label="Add Mission">
                <span className="plus-icon">+</span>
            </button>
        </div>
    )
}