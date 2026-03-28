import express from "express";
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import connection from './database/db.js'



dotenv.config();
const app = express();

app.use(cors());
app.use(bodyParser.json({extended: true}));
app.use(bodyParser.urlencoded({extended: true}));

const PORT = 8000;
const username = process.env.DB_USERNAME;
const pwd = process.env.DB_PASSWORD;

async function startServer() {
    try {
        await connection(username, pwd);
        const Router = (await import("./routes/route.js")).default;
        app.use('/', Router);
        app.listen(PORT, () => {
            console.log(`Server is running on PORT ${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server due to database error', err);
        process.exit(1);
    }
}

startServer();

