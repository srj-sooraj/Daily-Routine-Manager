import Task from "../Models/Task.js";

export const getDashboardData = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId });

    let totalDays = 0;
    let completedDays = 0;
    let missedDays = 0;
    let activeTasks = tasks.length;

    const today = new Date().toISOString().split("T")[0];

    tasks.forEach((task) => {
      task.progress.forEach((day) => {
        totalDays++;

        if (day.completed) {
          completedDays++;
        } else if (day.date < today) {
          missedDays++;
        }
      });
    });

    const completionPercentage =
      totalDays === 0 ? 0 : Math.round((completedDays / totalDays) * 100);

    res.status(200).json({
      completionPercentage,
      completedDays,
      missedDays,
      activeTasks
    });
  } catch (error) {
    res.status(500).json({ message: "Dashboard data failed" });
  }
};
