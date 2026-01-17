import express from 'express'
import dotenv from 'dotenv';

import authRoutes from "./routers/auth.route.js";
import messageRoutes from "./routers/message.route.js";


dotenv.config();

const app = express();


const PORT = process.env.PORT || 3000;

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

app.listen(PORT, () => console.log("Server running on port: " + PORT) );