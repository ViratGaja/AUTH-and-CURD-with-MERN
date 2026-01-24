const User = require('../models/NewUser'); // Changed to capital U

// Get all users
const getUser = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 }); // Fixed syntax
        res.status(200).json(users); // Moved outside sort()
    } catch (err) {
        res.status(500).json({ message: err.message }); // Fixed typo
    }
};

// Get single user by ID
const getUserById = async (req, res) => {
    try {
        const foundUser = await User.findById(req.params.id); // Renamed variable

        if (!foundUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.status(200).json(foundUser); // Fixed: was user.status(200)
    } catch (err) {
        res.status(500).json({ message: err.message }); // Fixed typo
    }
};

// Create user
const createUser = async (req, res) => {
    try {
        const { name, email, age } = req.body;
        
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }
        
        const newUser = await User.create({ // Renamed variable
            name,
            email,
            age,
        });
        
        res.status(201).json({
            message: "User created successfully",
            user: newUser // Changed property name
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Update user
const updateUser = async (req, res) => {
    try {
        const foundUser = await User.findById(req.params.id); // Fixed: params not param

        if (!foundUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id, // Fixed: params not param
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );
        
        res.status(200).json({
            message: 'User updated successfully',
            user: updatedUser,
        });
    } catch (err) {
        res.status(400).json({ message: err.message }); // Fixed: err not error
    }
};

// Delete user
const userDelete = async (req, res) => {
    try {
        const foundUser = await User.findById(req.params.id); // Fixed: params not param
        
        if (!foundUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        await User.findByIdAndDelete(req.params.id); // Fixed: params not param
        
        res.status(200).json({
            message: "User deleted successfully",
            id: req.params.id, // Fixed: params not param
        });
    } catch (err) {
        res.status(500).json({ message: err.message }); // Fixed: err not error
    }
};

module.exports = {
    getUser,
    getUserById,
    createUser,
    updateUser,
    userDelete
};