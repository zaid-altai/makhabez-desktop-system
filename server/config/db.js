/** @format */

const mongoose = require("mongoose");

const connectToDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connected to database sucessfully");
  } catch (error) {
    console.log("database connection failed");
    console.log(error.message);
    process.exit(1);
  }
};

module.exports = connectToDb;
