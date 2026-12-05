require('dotenv').config();
const express = require("express");
const app = express();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Student = require('./models/Student');
const studentRoutes = require('./routes/studentRoutes');
app.set("view engine", "ejs");
const logRequests = require("./middleware/logger");
const authenticateUser = require("./middleware/auth");
const checkRole = require("./middleware/role");
const errorHandler = require("./middleware/errorHandler");
app.use(logRequests);
const PORT = process.env.PORT || 3443;
app.use(express.json());

app.get("/test-error", (req, res, next) => {
  next(new Error("Test Error"));
});

app.get("/", async (req, res, next) => {
  try {
    const totalStudents = await Student.countDocuments();
    res.render("index", { totalStudents });
  } catch (error) {
    next(error);
  }
});

app.get("/dashboard", authenticateUser, checkRole, async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 }).lean();
    res.render("dashboard", {
      student: students[0] || null,
      totalStudents: students.length
    });
  } catch (error) {
    next(error);
  }
});

app.get("/about", (req, res) => {
  res.send("About page");
});

app.get("/contact", (req, res) => {
  res.send("abiandilla2015@gmail.com");
});

app.get('/students/view', async (req, res, next) => {
  try {
    const students = await Student.find().lean();
    res.render('student', { students });
  } catch (error) {
    next(error);
  }
});

app.get('/test-db', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    database: mongoose.connection.name || null, connected
  });
});

app.use('/students', studentRoutes);

app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB();
    await Student.init();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Startup failed:', error.message);
    process.exit(1);
  }
};

startServer();
