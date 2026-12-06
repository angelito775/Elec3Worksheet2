require('dotenv').config();
const express = require("express");
const app = express();
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Student = require('./models/Student');
const studentRoutes = require('./routes/studentRoutes');
const authMiddleware = require('./middleware/authMiddleware');
const authRoutes = require('./routes/authRoutes');
app.set("view engine", "ejs");
const logRequests = require("./middleware/logger");
const authenticateUser = require("./middleware/auth");
const checkRole = require("./middleware/role");
const errorHandler = require("./middleware/errorHandler");
app.use(helmet());
app.use(logRequests);
const PORT = process.env.PORT || 3443;
app.use(express.json());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    message: 'Too many requests. Please try again later.'
  }
});

app.use('/auth', authRoutes);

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

app.use('/students', apiLimiter, authMiddleware, studentRoutes);

app.use(errorHandler);

const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is missing. Add it to .env before starting the server.');
    }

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
