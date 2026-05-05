const mysql = require('mysql2/promise');
const dotenv = require('dotenv')

dotenv.config();

const db = mysql.createPool({
    host: process.env.db_host,
    user: process.env.db_user,
    password: process.env.db_password,
    database: process.env.db_name,
    waitforconnections: true,
    connectionlimit: 10,
    queuelimit: 0
});

db.getConnection()
    .then(connection => {
        console.log('berhasil terhubung ke database');
        connection.release();
    })
    .catch(err => {
        console.log(err);
    })

module.exports = db;
