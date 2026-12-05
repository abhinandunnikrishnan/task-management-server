
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/user");

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.DBCONNECTIONSTRING);

        const existingAdmin = await User.findOne({
            role: "admin"
        });

        if (existingAdmin) {
            console.log("Admin account already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash("admin123", 10);

        const admin = new User({
            name: "Administrator",
            email: "admin@gmail.com",
            password: hashedPassword,
            role: "admin"
        });

        await admin.save();

        console.log("Admin created successfully");
        console.log("Email: admin@gmail.com");
        console.log("Password: admin123");

    } catch (error) {
        console.log("Admin creation failed:", error.message);

    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();
