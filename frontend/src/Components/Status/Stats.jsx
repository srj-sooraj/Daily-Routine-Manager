function Stats({ stats }) {
  return (
    <div className="stats">
      <div>{stats.completionPercentage}% Complete</div>
      <div>{stats.completedDays} Completed</div>
      <div>{stats.missedDays} Missed</div>
      <div>{stats.activeTasks} Tasks</div>
    </div>
  );
}

export default Stats;
