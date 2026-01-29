# Testing Documentation

This directory contains unit and integration tests for the React ONO application, using **Vitest** and **React Testing Library**.

## Test Suites

### 1. App Integration Tests (`App.test.jsx`)
Comprehensive tests covering the main application flow and state management:
- **Adding Missions**: Verifies that new missions are correctly added to the list and persisted to `localStorage`.
- **Status Toggling**: Ensures that clicking "Finish" or "Undo" correctly updates the mission's completion state and UI styling (line-through).
- **Deletion**: Validates the removal of missions from the list and data store.
- **Filtering**: Confirms that "Finish", "Not Finish", and "All" filters correctly show/hide items based on their status.

### 2. Add Component Tests (`AddMission.test.jsx`)
Focuses on the input form functionality:
- **Rendering**: Checks if the input and add button are present.
- **Input Handling**: Verifies that typing in the input field updates its value.
- **Submission**: Ensures the `addMission` function is called with the correct value and the input is cleared after adding.

### 3. Mission Item Tests (`MissionItem.test.jsx`)
Details the behavior of individual mission rows:
- **Display**: Verifies mission text and the correct status label ("Finished" vs "Not Finished").
- **Styling**: Ensures completed missions have the correct CSS styles.
- **Interactions**: Tests that the "Finish/Undo", "Delete", and "Edit" buttons trigger their respective callback functions correctly.
- **Modal Trigger**: Checks if clicking "Edit" opens the editing interface.

## How to Run Tests

Run the following command in the project root:
```bash
npm test
```
