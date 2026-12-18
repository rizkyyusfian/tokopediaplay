const {registerUserService, loginUserService} = require('../services/userService');

// Register user
async function registerUser(req, res) {
    try {
        const { userName, email, password, profilePicture } = req.body;
        await registerUserService(userName, email, password, profilePicture);
        res.status(201).json("User Successfully Registered");
    } catch (error) {
        res.status(400).json("Failed to register user.");
    }
}


// Login user
async function loginUser(req, res) {
    try {
        const { email, password } = req.body;
        const user = await loginUserService(email, password);
        if (user) {
            const { _id, userName, email, profilePicture, createdAt, updatedAt } = user;
            res.status(200).json({ _id, userName, email, profilePicture, createdAt, updatedAt });
        }
        else {
            res.status(401).json("Invalid Credentials");
        }
    } catch (error) {
        res.status(400).json("Failed to login user.");
    }
}

module.exports = { registerUser, loginUser };