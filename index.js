require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const chatbotRoutes = require("./routes/chatbotRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/campusnav")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use("/api/chatbot", chatbotRoutes);

app.get("/", (req, res) => {
  res.send("CampusNav Backend Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
