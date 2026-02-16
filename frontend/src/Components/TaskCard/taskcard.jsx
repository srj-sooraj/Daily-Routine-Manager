const API = "http://localhost:3000/api";

function TaskCard({ task, token, refresh }) {
  const today = new Date().toISOString().split("T")[0];

  const updateProgress = async (day) => {
    await fetch(`${API}/tasks/progress/${task._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        date: day.date,
        completed: !day.completed
      })
    });

    refresh();
  };

  const deleteTask = async () => {
    await fetch(`${API}/tasks/${task._id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });

    refresh();
  };

  return (
    <div className="task-card">
      <div className="task-top">
        <h3>{task.title}</h3>
        <button onClick={deleteTask}>Delete</button>
      </div>

      <div className="calendar">
        {task.progress.map((day, index) => {
          let cls = "";
          if (day.completed) cls = "completed";
          else if (day.date === today) cls = "pending";
          else if (day.date < today) cls = "missed";
          else cls = "upcoming";

          return (
            <div
              key={index}
              className={`day ${cls}`}
              onClick={() => updateProgress(day)}
            >
              {index + 1}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TaskCard;
