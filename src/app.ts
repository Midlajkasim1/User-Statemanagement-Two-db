import express from "express";
import cors from "cors";
import userRoutes from "./routes/user.routes";
import adminRoutes from "./routes/admin.routes"
import { connectMongo } from "./config/db.mongo";
import { connectPostgres, sequelize } from "./config/db.pg";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);


export const startApp = async () => {
  console.log("Connecting Mongo...");
  await connectMongo();
  console.log("Mongo connected. Now connecting Postgres...");
  await connectPostgres();
  console.log("Both DBs connected");

  await sequelize.sync({ alter: true });
  console.log("Sequelize models synced with Postgres.");

  console.log("Both databases are ready.");
};

export default app;
