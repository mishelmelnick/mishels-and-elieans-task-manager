import { useEffect, useState } from "react";
import Filter from "./components/filter/Filter";
import List from "./components/list/List";
import Add from "./components/add/Add";
import Counter from "./components/counter/Counter";
import Bonus from "./components/Bonus/Bonus";
import Alert from "./components/alert/Alert";
import "./App.css";

export default function App() {
  const [missions, setMissions] = useState([])
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false)
  const [filterStatus, setFilterStatus] = useState(null) // null, true, or false

  // when the page load
  useEffect(() => {
    // get data from localStorage
    const savedMissions = localStorage.getItem("missions");
    // parse the data if it exists, otherwise use an empty array
    if (savedMissions) {
      setMissions(JSON.parse(savedMissions));
    }
  }, [])
  // function that add mission
  function addMission(missionText) {
    // if the mission is empty, return
    if (!missionText.trim()) return;
    // new mission object
    const newMission = {
      id: Date.now(),
      text: missionText,
      finish: false,
      isShow: true
    };
    // add to the array 1 mission
    const updatedMissions = [...missions, newMission];
    setMissions(updatedMissions);
    // save to localStorage
    localStorage.setItem("missions", JSON.stringify(updatedMissions));
  }
  // function that change mission finish status
  function changeStatus(id) {
    // for loop
    for (let i = 0; i < missions.length; i++) {
      if (missions[i].id === id) {
        missions[i].finish = !missions[i].finish;
        break;
      }
    }
    // update the array
    setMissions([...missions]);
    // save to localStorage
    localStorage.setItem("missions", JSON.stringify(missions));
  }
  // delete mission
  function deleteMission(id) {
    setConfirmDeleteId(id);
  }

  // actual delete after confirmation
  function handleConfirmDelete() {
    if (confirmDeleteId === null) return;

    // forr loop to find the mission by id
    for (let i = 0; i < missions.length; i++) {
      if (missions[i].id === confirmDeleteId) {
        // delete the mission
        missions.splice(i, 1);
        break;
      }
    }
    // update the array
    setMissions([...missions]);
    // save to localStorage
    localStorage.setItem("missions", JSON.stringify(missions));
    setConfirmDeleteId(null);
  }
  // edit mission text
  function editMission(id, newText) {
    // for loop
    for (let i = 0; i < missions.length; i++) {
      if (missions[i].id === id) {
        missions[i].text = newText;
        break;
      }
    }
    // update the array
    setMissions([...missions]);
    // save to localStorage
    localStorage.setItem("missions", JSON.stringify(missions));
  }
  // filter mission by finish status
  function filterMissions(status) {
    setFilterStatus(status);
    const updatedMissions = missions.map((mission) => {
      if (status === null) {
        return { ...mission, isShow: true };
      }
      return { ...mission, isShow: mission.finish === status };
    });
    setMissions(updatedMissions);
  }
  // delete only the finish (true) mission 
  function deleteFinishMission() {
    setConfirmBulkDelete(true);
  }

  // actual bulk delete after confirmation
  function handleConfirmBulkDelete() {
    // for loop
    for (let i = 0; i < missions.length; i++) {
      if (missions[i].finish) {
        missions.splice(i, 1);
        i--;
      }
    }
    // update the array
    setMissions([...missions]);
    // save to localStorage
    localStorage.setItem("missions", JSON.stringify(missions));
    setConfirmBulkDelete(false);
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="subtitle">Mishel Elian Project</p>
      </header>
      <Add addMission={addMission} />
      <Filter filterMissions={filterMissions} currentStatus={filterStatus} />
      <List missions={missions} changeStatus={changeStatus} deleteMission={deleteMission} editMission={editMission} />
      <div className="app-footer">
        <Counter missions={missions} />
        <Bonus deleteFinishMission={deleteFinishMission} />
      </div>
      {/* Alert Modal */}
      {confirmDeleteId !== null && (
        <Alert
          message="Are you sure you want to delete this mission?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmDeleteId(null)}
        />
      )}
      {confirmBulkDelete && (
        <Alert
          message="Are you sure you want to delete all finished missions?"
          onConfirm={handleConfirmBulkDelete}
          onCancel={() => setConfirmBulkDelete(false)}
        />
      )}
    </div>
  );
}
