import "./Filter.css";

export default function Filter({ filterMissions, currentStatus }) {
    return (
        <div className="filter-container">
            <div className="filter-buttons glass">
                <button
                    className={`filter-btn ${currentStatus === null ? 'active' : ''}`}
                    onClick={() => filterMissions(null)}
                    aria-label="Filter All"
                >
                    All
                </button>
                <button
                    className={`filter-btn ${currentStatus === false ? 'active' : ''}`}
                    onClick={() => filterMissions(false)}
                    aria-label="Filter In Progress"
                >
                    In Progress
                </button>
                <button
                    className={`filter-btn ${currentStatus === true ? 'active' : ''}`}
                    onClick={() => filterMissions(true)}
                    aria-label="Filter Completed"
                >
                    Completed
                </button>
            </div>
        </div>
    )
}