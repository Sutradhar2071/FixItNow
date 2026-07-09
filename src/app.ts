import express from "express";
import { prisma } from "./app/config/prisma";

const app = express();

app.use(express.json());

app.get("/", async (req, res) => {
  const count = await prisma.user.count();

  res.json({
    success: true,
    totalUsers: count,
    message: "FixItNow API Running",
  });
});

export default app;