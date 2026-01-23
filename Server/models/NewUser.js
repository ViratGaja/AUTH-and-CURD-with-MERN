const mongoose =require("mongoose")

const userSchemaNew=new mongoose.Schema({
     name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    age: {
      type: Number,
      required: [true, 'Please add an age'],
      min: [1, 'Age must be at least 1'],
      max: [150, 'Age must be less than 150'],
    },
},
 {
    timestamps: true,
  }
)

module.exports=mongoose.model("NewUser",userSchemaNew)