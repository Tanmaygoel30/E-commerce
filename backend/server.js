const express = require("express");
const app = express();
const connectDB = require("./src/lib/db");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRoutes = require("./src/routes/auth.routes");

dotenv.config();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  // console.log("Route hit....");
  res.send("Hello from Backend Baby!!");
});

const PORT = 5001;
app.listen(PORT, async () => {
  await connectDB();
  console.log("Server running...", `http://localhost:${PORT}`);
});
