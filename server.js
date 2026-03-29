const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const mongoose = require("mongoose");

const Hanzi = require("./models/Hanzi");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/hanzi", require("./routes/hanziRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});