export const createTask = async (data) => {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  return res.json();
};


export const updateProgress = async (taskId, data) => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `http://localhost:3000/api/tasks/progress/${taskId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data)
    }
  );

  return res.json();
};

export const getDashboardData = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:3000/api/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return res.json();
};

export const deleteTask = async (id) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`http://localhost:3000/api/tasks/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return res.json();
};
