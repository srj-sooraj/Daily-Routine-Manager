// 

import { useEffect, useState } from "react";
import TaskForm from "../TaskForm/taskForm.jsx";
import TaskCard from "../TaskCard/taskcard.jsx";
import Stats from "../Status/Stats.jsx";

const API = "http://localhost:3000/api";

function Dashboard({ token, logout }) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);

  const loadData = async () => {
    const taskRes = await fetch(`${API}/tasks`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const taskData = await taskRes.json();
    setTasks(taskData);

    const dashRes = await fetch(`${API}/dashboard`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const dashData = await dashRes.json();
    setStats(dashData);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h2>Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {stats && <Stats stats={stats} />}

      <TaskForm token={token} refresh={loadData} />

      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          token={token}
          refresh={loadData}
        />
      ))}
    </div>
  );
}

export default Dashboard;
