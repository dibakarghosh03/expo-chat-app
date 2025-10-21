import express from "express";
import { createServer } from "http";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import authRouter from "./routes/auth.route";
import { initializeSocket } from "./socket/socket";
import userRouter from "./routes/user.route";
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/auth", authRouter);
app.use("/user", userRouter);

app.get("/", (req, res) => {
  res.send("Goodbye World!");
});

app.get("/ping", (req, res) => res.send("pong"));

const port = parseInt(process.env.PORT || "3000", 10);
const server = createServer(app);

initializeSocket(server);

connectDB()
  .then(() => {
    server.listen(port, "0.0.0.0", () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
