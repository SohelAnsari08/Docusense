const express = require("express");
const app = express();

// import all routes
const authRoutes = require("./routes/authRoutes");
const documentRoutes = require("./routes/documentRoutes");
const queryRoutes = require("./routes/queryRoutes");

const dbConnect = require("./config/database");
const connectCloudinary = require("./config/cloudinary");
const cookieParser = require("cookie-parser");
const cors = require("cors");
require("dotenv").config();

// PORT number
const PORT = process.env.PORT || 4000;

// External Connection(database, cloudinary)
dbConnect();
connectCloudinary();

// Core middlewares
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// moute api route
app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/document",documentRoutes);
app.use("/api/v1/query", queryRoutes);

app.get('/', (req,res) => {
    res.json({
        success: true,
        message: "Your server up and running"
    }) 
})

app.listen(PORT, () => {
    console.log("App is running in PORT:",process.env.PORT)
})

