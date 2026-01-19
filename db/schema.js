import mongoose from "mongoose";

const schema = new mongoose.Schema({
  title: String,
  message: String,
  isRead: { type: Boolean, default: false },
  timestamp: Date,
  userId: String
});

const notification = mongoose.model("Notification", schema);
export default notification;
