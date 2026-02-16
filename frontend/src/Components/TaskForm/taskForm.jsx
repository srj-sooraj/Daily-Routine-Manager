import { useState } from "react";

const API = "http://localhost:3000/api";

function TaskForm({ token, refresh }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    startDate: "",
    duration: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(`${API}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        ...form,
        duration: Number(form.duration)
      })
    });

    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input placeholder="Title" required
        onChange={(e)=>setForm({...form,title:e.target.value})}/>
      <input placeholder="Description"
        onChange={(e)=>setForm({...form,description:e.target.value})}/>
      <input type="date" required
        onChange={(e)=>setForm({...form,startDate:e.target.value})}/>
      <input type="number" placeholder="Duration" required
        onChange={(e)=>setForm({...form,duration:e.target.value})}/>
      <button>Add Task</button>
    </form>
  );
}

export default TaskForm;
