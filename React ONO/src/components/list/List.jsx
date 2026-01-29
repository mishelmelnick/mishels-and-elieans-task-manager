import Item from "../item/Item.jsx";
import "./List.css";

export default function List({ missions, changeStatus, deleteMission, editMission }) {

  const visibleMissions = missions.filter((mission) => mission.isShow);

  if (visibleMissions.length === 0) {
    return <p className="empty-message">No missions found</p>;
  }


  return (
    <ul className="mission-list">
      {visibleMissions.map((mission) => (
        <Item
          key={mission.id}
          mission={mission}
          changeStatus={changeStatus}
          deleteMission={deleteMission}
          editMission={editMission}
        />
      ))}
    </ul>
  );
}
