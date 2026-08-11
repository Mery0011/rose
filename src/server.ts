//import moment from 'moment'; (ModuleJS) const moment = require('moment');(CommonJS)

import dotenv from "dotenv";
dotenv.config();

//console.log("PORT:", process.env.PORT);
//console.log("MONGO_URL:", process.env.MONGO_URL);

// CLUSTER=> DATABASE=> COLLECTION=> DOCUMENT

import mongoose from "mongoose";
import app from "./app"

mongoose
    .connect(process.env.MONGO_URL as string, {})
    .then((data) => {
        console.log("MongoDB connection succeed");
        const PORT = process.env.PORT ?? 3003;
        app.listen(PORT, function () {
            console.info(`The server is running successfully on port: ${PORT}`);
            console.info(`Admin project on http:localhost:${PORT}\n`);
        });
    })
    .catch((err) => console.log("ERROR on connection MongoDB", err));