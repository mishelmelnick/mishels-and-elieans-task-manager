import { useState } from "react";
import Modal from "../modal/Modal";
import "./Item.css";

export default function Item({ mission, changeStatus, deleteMission, editMission }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleEdit(newText) {
    editMission(mission.id, newText);
    setIsModalOpen(false);
  }

  return (
    <li className={`mission-item glass ${mission.finish ? 'finished' : ''}`}>
      <button
        className="mission-content"
        onClick={() => changeStatus(mission.id)}
        aria-label={mission.finish ? "Undo" : "Finish"}
        style={{ all: 'unset', display: 'flex', flex: 1, alignItems: 'center', gap: '1rem', cursor: 'pointer' }}
      >
        <div className={`checkbox ${mission.finish ? 'checked' : ''}`} aria-hidden="true">
          {mission.finish && <span className="check-mark">✓</span>}
        </div>
        <span className="mission-text">{mission.text}</span>
        <span className="sr-only">{mission.finish ? "Finished" : "Not Finished"}</span>
      </button>

      <div className="mission-actions">
        <button className="icon-btn edit-btn" onClick={() => setIsModalOpen(true)} aria-label="Edit">
          ✎
        </button>
        <button className="icon-btn delete-btn" onClick={() => deleteMission(mission.id)} aria-label="Delete">
          ✕
        </button>
      </div>

      {isModalOpen && (
        <Modal
          initialText={mission.text}
          onSave={handleEdit}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </li>
  );
}
