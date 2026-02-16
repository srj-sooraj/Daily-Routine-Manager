import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connection from "./Connection.js";
import userRoutes from "./router/userRoutes.js";
import taskRoutes from "./router/taskRoutes.js";
import dashboardRoutes from "./router/dashboardRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// API routes
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard", dashboardRoutes);

// optional (only if serving frontend build)
// app.use(express.static('../frontend'))

connection()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
