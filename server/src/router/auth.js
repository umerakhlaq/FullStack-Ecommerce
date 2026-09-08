const express = require("express");
const { User } = require("../model/auth");
const bcrypt = require('bcrypt');
const { validateLogin, validateSignup } = require("../lib/utils");
const { AuthMiddleware } = require("../middleware/auth");

const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
    try {
        validateSignup(req);
        const { name, email, password, age, gender, role, photoUrl } = req.body;
        if (role && role === 'superadmin') {
            throw new Error("Cannot create superadmin account");
        }
        const user = await User.findOne({ email });
        if (user) {
            throw new Error("User already exists with this email");
        }
        const hashpassword = await bcrypt.hash(password, 10);
        const newUser = await User({
            name,
            email,
            password: hashpassword,
            age,
            gender,
            role: role || "user",
            photoUrl
        })
        await newUser.save();
        res.status(201).send({ message: "User created successfully", user: newUser });
    } catch (error) {
        res.status(400).send({ message: "BAD REQUEST", error: error.message });
    }
})

// authRouter.post('/login', async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         console.log("Login attempt for:", email);
//         validateLogin(req)
//         const user = await User.findOne({ email })
//         if (!user) {
//             throw new Error("Invalid email or password")
//         }
//         const isPasswordMatch = await user.validatePassword(password);
//         if (!isPasswordMatch) {
//             throw new Error("Invalid email or password")
//         }
//         const token = await user.getJwt()
//         res.cookie('token', token, {
//             expires: new Date(Date.now() + 24 * 3600000), // 24 hours
//         })
//         res.status(200).json({ message: "User logged in successfully", data: user })
//     } catch (error) {
//         console.error("Login Error:", error.message);
//         res.status(400).json({ message: error.message })
//     }
// })

authRouter.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        validateLogin(req);
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error("Invalid email or password");
        }
        const isPasswordMatch = await user.validatePassword(password);
        if (!isPasswordMatch) {
            throw new Error("Invalid email or password");
        }
        
        const token = await user.getJwt();

        // 🔴 Cross-Origin ke liye 'sameSite: none' aur 'secure: true' zaroori hai
        res.cookie('token', token, {
            expires: new Date(Date.now() + 24 * 3600000), // 24 hours
            httpOnly: true,
            secure: true,      // Vercel (HTTPS) ke liye zaroori
            sameSite: 'none'   // Localhost to Vercel communication ke liye
        });

        // 🔴 Token response body mein bhi bhejein
        res.status(200).json({ 
            message: "User logged in successfully", 
            data: user,
            token: token // <--- Yeh Naya Add Kiya Hai
        });
    } catch (error) {
        console.error("Login Error:", error.message);
        res.status(400).json({ message: error.message });
    }
});


authRouter.post('/logout', (req, res) => {
    try {
        res.cookie('token', null, {
            expires: new Date(Date.now() + 24 * 3600000), // 24 hours
        })
        res.json("Logout Successfully !")
    } catch (error) {
        res.status(400).json({ message: "Bad Request", error: error.message })
    }
})

authRouter.patch("/profile/update", AuthMiddleware, async (req, res) => {
    try {
        const allowedUpdates = ['name', 'gender', 'age', 'about', 'photoUrl', 'skills'];
        const updates = Object.keys(req.body);
        const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

        if (!isValidOperation) {
            return res.status(400).json({ message: "Invalid updates!" });
        }

        const user = req.user;
        updates.forEach((update) => user[update] = req.body[update]);
        await user.save();

        res.json({ message: "Profile updated successfully", user });
    } catch (error) {
        console.error("PROFILE UPDATE ERROR:", error);
        res.status(400).json({ message: "Failed to update profile", error: error.message });
    }
});

module.exports = {
    authRouter
}