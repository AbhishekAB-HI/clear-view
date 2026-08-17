import mongoose from "mongoose";
// const databaseURL: string = "mongodb://127.0.0.1:27017/newsapp";
const databaseURL: string = "mongodb+srv://4270abhishek:KL11ae4270@cluster0.oylin.mongodb.net/newsapp";
const connectDB = async () => {
  try {
    await mongoose.connect(databaseURL);
  } catch (error) {
    console.log("Connect error:", error);
  }
};

export default connectDB;
