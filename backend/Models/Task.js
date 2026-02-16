import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
  date: {
    type: String,   // storing as string like "2026-02-07"
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  }
});

const taskSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  title: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  startDate: {
    type: String,   // simple string, no Date complexity
    required: true
  },

  duration: {
    type: Number,   // number of days
    required: true
  },

  progress: {
    type: [progressSchema],
    default: []
  }
});

export default mongoose.model("Task", taskSchema);
