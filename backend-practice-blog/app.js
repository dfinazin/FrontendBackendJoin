require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const routes = require("./routes");

const port = 3001;
const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);

const mongoDBUrl = process.env.DB_CONNECTION_STRING;
const mongoDBUrlLocal = process.env.DB_LOCAL_CONNECTION_STRING;
mongoose.connect(mongoDBUrlLocal).then(() => {
  app.listen(port, () => {
    console.log(`Server started on port ${port}`);
  });
});
