const express = require("express");
require('dotenv').config();
const cors = require("cors");
const router = require("./route/router");

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api", router);


app.listen(process.env.PORT);