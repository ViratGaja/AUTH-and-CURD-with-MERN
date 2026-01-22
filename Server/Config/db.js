const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const DB_Url = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${DB_Url.connection.host}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;
