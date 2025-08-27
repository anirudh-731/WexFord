import mongoose from "mongoose";
let isconnected = false; 
const connectDB = async () => {
    if (isconnected) return;
    try {
        const conn = await mongoose.connect(`mongodb://localhost:27017/coffee`, {
            useNewUrlParser: true,
        });
        isconnected = true
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}

export default connectDB;