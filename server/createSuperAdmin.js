const mongoose = require('mongoose');
const { User } = require('./src/model/auth'); // Adjust path as needed
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');

dotenv.config();

const createSuperAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || "mongodb+srv://umerakhlaq:umer123.@cluster0.sxq7fz8.mongodb.net/ecommerce");
        // Note: Using hardcoded DB string from previous context if env not set, just to be safe for this script.

        const superAdminEmail = "superadmin@example.com";
        const password = "Admin@123"; // Strong password matching validation

        const existingAdmin = await User.findOne({ email: superAdminEmail });
        if (existingAdmin) {
            console.log("Super Admin already exists!");
            console.log("Email:", superAdminEmail);
            console.log("If you forgot the password, please delete the user from DB and run this script again.");
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const superAdmin = new User({
            name: "Super Admin",
            email: superAdminEmail,
            password: hashedPassword,
            age: 30, // Default
            gender: "male", // Default
            role: "superadmin"
        });

        await superAdmin.save();

        console.log("Super Admin created successfully!");
        console.log("Email:", superAdminEmail);
        console.log("Password:", password);

    } catch (error) {
        console.error("Error creating super admin:", error.message);
    } finally {
        mongoose.connection.close();
    }
};

createSuperAdmin();
