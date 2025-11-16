require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const routes = require("./routes");

const port = 3001;
const app = express();

app.use(express.static(path.resolve("..", "react-practice-blog", "build")));

app.use(cookieParser());
app.use(express.json());

app.use("/api", routes);

app.get(/.*/, (req, res) => {
  res.sendFile(
    path.resolve("..", "react-practice-blog", "build", "index.html")
  );
});

const mongoDBUrl = process.env.DB_CONNECTION_STRING;
const mongoDBUrlLocal = process.env.DB_LOCAL_CONNECTION_STRING;
mongoose.connect(mongoDBUrl).then(() => {
  app.listen(port, () => {
    console.log(`Server started on port ${port}`);
  });
});
