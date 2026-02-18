const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    let res = await mongoose.connect(process.env.MONGO_URI);
    if (res) {
      console.log("db connected successfully");
    }
  } catch (error) {
    console.error("Database connection error", error);
  }
};

module.exports = connectDB;
