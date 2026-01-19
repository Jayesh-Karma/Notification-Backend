import mongoose from "mongoose";

 export async function connectMongo () { 
    try {
        const url = process.env.DB_URL;
        console.log(url);
        await mongoose.connect(url);
        console.log("Database connected");
    } catch (error) {
        console.log("Database connection failed");
        console.log(error);
    }
};

