import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectMongo } from "./db/connectMongo.js";
import { allNotifications, bulkDelete, bulkReadController, generateNotificationController, getNotificationsStats, markNotificationsAsRead } from "./features/notifications.controllers.js";
import cors from "cors"

dotenv.config();


const app = express();

//connnection to mongo
connectMongo()

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// trial route
app.get("/", (req, res) => {
    res.send("Hello World");
});
// enabling cors
app.get("/api/notifications", allNotifications)
app.post("/api/notifications/generate", generateNotificationController)
app.get("/api/notifications/stats", getNotificationsStats) 
app.patch("/api/notifications/:id/read", markNotificationsAsRead)
app.patch("/api/notifications/bulk-read", bulkReadController)
app.delete("/api/notifications/bulk-delete", bulkDelete)


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});