require("dotenv").config();
const express = require("express");
const { connectDB } = require("./db");

const eventRoutes = require("./routes/event.routes");

const app = express();
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/v3/app", eventRoutes);

connectDB().then(() => {
  app.listen(3000, () => console.log("Server running on port 3000"));
});
