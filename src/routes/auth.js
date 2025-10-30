const express = require('express');
const { validateSignupData } = require("../utils/validator");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const jwt = require("jsonwebtoken");

const authRouter = express.Router();


authRouter.post("/signup", async (req, res) => {
  try {
    validateSignupData(req);

    const { firstName, lastName, email, password } = req.body;

    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({ firstName, lastName, email, password: passwordHash });
    
    const savedUser = await user.save();
    const token = await savedUser.getJWT();

    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000),
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      sameSite: 'lax',
      path: '/'
    });

    res.json({ message: "User Added successfully!", data: savedUser });
    
  } catch (error) {
    res.status(400).send("Error creating user: " + error.message);
  }
});


authRouter.post("/login", async (req, res) => {
    
    try {
        console.log("Login request received:", { email: req.body.email, password: "***" });

        const { email, password } = req.body;
        const user = await User.findOne({ email: email });
        if (!user) {
            console.log("User not found for email:", email);
            return res.status(404).send("User not found");
        } 
        console.log("User found:", user.email);
        
        const isPasswordValid = await user.validatePassword(password);
        if (isPasswordValid) {
          console.log("Password validated successfully");

          // Generate JWT token
            const token = await user.getJWT();
            console.log("JWT token generated");

            // add token to cookies and send the response back to the  user
            res.cookie("token", token, {
                expires: new Date(Date.now() + 8 * 3600000),
                httpOnly: true,
                secure: false, // Set to true in production with HTTPS
                sameSite: 'lax',
                path: '/'
            });
            console.log("Cookie set successfully");
            console.log("Sending user data:", user);
            res.send(user);
        } else {
            console.log("Invalid password for user:", email);
            throw new Error("Invalid password");
        }


    } catch (error) {
        console.error("Login error:", error);
        res.status(400).send("Error logging in: " + error.message);
    }
})

authRouter.post("/logout", async (req, res) => {
    res.cookie("token", null, {
        expires: new Date(Date.now()),
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        path: '/'
    });
    res.send("logout successful");
})

module.exports = authRouter;