import Task from "../Models/Task.js";

// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const { title, description, startDate, duration } = req.body;

    let progress = [];

    // generate progress days
    for (let i = 0; i < duration; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);

      progress.push({
        date: date.toISOString().split("T")[0],
        completed: false
      });
    }

    const task = await Task.create({
      userId: req.userId,
      title,
      description,
      startDate,
      duration,
      progress
    });

    res.status(201).json({ message: "Task created", task });
  } catch (error) {
    res.status(500).json({ message: "Task creation failed" });
  }
};

// GET ALL TASKS (for logged-in user)
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
};

// // UPDATE TASK (title / description only)
// export const updateTask = async (req, res) => {
//   try {
//     const { title, description } = req.body;

//     await Task.findByIdAndUpdate(req.params.id, {
//       title,
//       description
//     });

//     res.status(200).json({ message: "Task updated" });
//   } catch (error) {
//     res.status(500).json({ message: "Task update failed" });
//   }
// };

// // DELETE TASK
// export const deleteTask = async (req, res) => {
//   try {
//     await Task.findByIdAndDelete(req.params.id);
//     res.status(200).json({ message: "Task deleted" });
//   } catch (error) {
//     res.status(500).json({ message: "Task delete failed" });
//   }
// };

// UPDATE TASK
export const updateTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    const task = await Task.findOne({
      _id: req.params.id,
      userId: req.userId
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.title = title;
    task.description = description;

    await task.save();

    res.status(200).json({ message: "Task updated" });
  } catch (error) {
    res.status(500).json({ message: "Task update failed" });
  }
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: "Task delete failed" });
  }
};


// UPDATE DAILY PROGRESS
export const updateProgress = async (req, res) => {
  try {
    const { date, completed } = req.body;

    const task = await Task.findById(req.params.id);

    task.progress = task.progress.map((day) =>
      day.date === date ? { ...day, completed } : day
    );

    await task.save();

    res.status(200).json({ message: "Progress updated" });
  } catch (error) {
    res.status(500).json({ message: "Progress update failed" });
  }
};
