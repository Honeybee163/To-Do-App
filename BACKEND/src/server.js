import connectDB from "./config/mongoose.js";
import express from "express";
import cors from "cors";
import UserRoute from "./routes/UserRoute.js";
import TodoRoute from "./routes/TodoRoute.js";
import dotenv from "dotenv";

dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

// Mount routes at root level since they already have /api prefix
app.use('/', UserRoute);
app.use('/', TodoRoute);

// Add a test route to verify the server is working
app.get('/test', (req, res) => {
  res.json({ message: 'Server is working!' });
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
  console.log(`Test endpoint: http://localhost:${process.env.PORT}/test`);
  console.log(`API endpoints:`);
  console.log(`  - POST http://localhost:${process.env.PORT}/api/auth/register`);
  console.log(`  - POST http://localhost:${process.env.PORT}/api/auth/login`);
  console.log(`  - GET http://localhost:${process.env.PORT}/api/todos`);
  console.log(`  - POST http://localhost:${process.env.PORT}/api/todos`);
  console.log(`  - PUT http://localhost:${process.env.PORT}/api/todos/:id`);
  console.log(`  - DELETE http://localhost:${process.env.PORT}/api/todos/:id`);
});