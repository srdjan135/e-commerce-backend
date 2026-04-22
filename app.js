const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;

// import routes
const categoryRoutes = require("./routes/category");

require("dotenv").config({
  path: process.env.NODE_ENV === "production" ? ".env" : "dev.env",
});
// app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use("", categoryRoutes);

mongoose
  .connect(
    `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@e-commerce.70e6vlm.mongodb.net/e-comm-db`,
  )
  .then(() => {
    app.listen(port, () => {
      console.log("Radii!");
    });
  });
