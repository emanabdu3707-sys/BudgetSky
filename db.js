const mysql2 = require("mysql2/promise")

const connection = mysql2.createPool({
    user: "root",
    host: "localhost",
    password: "",
    database: process.env.DATA_BASE
})


module.exports = connection