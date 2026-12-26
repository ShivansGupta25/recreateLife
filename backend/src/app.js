import cors from "cors";
import express from "express";
import prisma from "./config/prisma.js";

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// database test
app.get("/test-db", async (req, res) => {
  try {
    const users = await prisma.user.findMany();

    res.status(200).json({
      success: true,
      message: "Database connected successfully!",
      users,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// home route
app.get('/',(req,res)=>{
    res.json({
        message:"RestartLife API is running",
    })
})

export default app;