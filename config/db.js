const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "8.8.4.4",
    "1.1.1.1"
]);

const connectDB = () => {

    const connectionString = process.env.DBCONNECTIONSTRING;

    mongoose.connect(connectionString)
        .then(() => {
            console.log("Database connection successful");
        })
        .catch((error) => {
            console.log("Database connection failed");
            console.log(error);
        });

};

module.exports = connectDB;