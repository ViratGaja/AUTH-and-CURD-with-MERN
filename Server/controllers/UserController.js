const user = require('../models/NewUser');


// all user
const getUser = async (req, res) => {
    try {
        const users = await user.find().sort({
            createdAt: res.status(200).json(users)
        })
    }
    catch (err) {
        res.status(500).json({ messaeg: err.message })

    }
}



//get single user

const getUserById = async (req, res) => {
    try {
        const user = await user.findById(req.params.id)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        return user.status(200).json(user)

    }
    catch (err) {
        res.status(500).json({ messaeg: err.message })
    }

}

// createuser

const createUser = async (req, res) => {
    try {

        const { name, email, age } = req.body;
        const userExists = await user.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User already exists" })
        }
        const new_user = await user.create({
            name,
            email,
            age,
        })
        res.status(201).json({
            message: "User created succesfully",
            new_user
        })

    }
    catch (err) {
        res.status(400).json({ message: err.message })
    }
}


//update

const updateUser = async (req, res) => {
    try {

        const user = await user.findById(req.param.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        const updatedUser = await user.findByIdAndUpdate(
            req.param.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        )
        res.status(200).json({
            message: 'User updated successfully',
            user: updatedUser,
        });

    }


    catch (err) {
        res.status(400).json({ message: error.message });
    }
}



// delete


const userDelete = async (req, res) => {
    try {
        const user = await user.findById(req.param.id)
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        await user.findByIdAndDelete(req.param.id)
        res.status(200).json({
            message: "USer deleted successfully",
            id: req.param.id,
        })


    }
    catch (err) {
        res.status(500).json({ message: error.message });
    }
}

module.exports={getUser,getUserById,createUser,updateUser,userDelete}