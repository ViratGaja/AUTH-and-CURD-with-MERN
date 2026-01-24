const express=require("express")
const router=express.Router();

const{getUser,getUserById,createUser,updateUser,userDelete}=require("../controllers/UserController")

router.route('/').get(getUser).post(createUser);
router.route('/:id').get(getUserById).put(updateUser).delete(userDelete);

module.exports=router;