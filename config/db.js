// const mongoose = require("mongoose");

// const connectDB = async () => {
//   await mongoose.connect("mongodb://127.0.0.1:27017/hanziDB");
//   console.log("MongoDB connected");
// };

// module.exports = connectDB;

const uri = "mongodb://lengocviet31983:lengocviet31983@ac-rofntne-shard-00-00.6wz0612.mongodb.net:27017,ac-rofntne-shard-00-01.6wz0612.mongodb.net:27017,ac-rofntne-shard-00-02.6wz0612.mongodb.net:27017/hanziDB?ssl=true&replicaSet=atlas-zzuelp-shard-0&authSource=admin&appName=Cluster0"; // dán chuỗi đã sửa
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(uri);
    console.log("🔥 MongoDB Atlas connected");
  } catch (error) {
    console.error("❌ DB Error:", error.message);
  }
};

module.exports = connectDB;