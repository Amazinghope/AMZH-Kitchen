import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import { dbConnect } from "./config/dbConnection.js";
import userRoute from "./routes/users.js";
import recipeRoute from "./routes/recipe.js"
import analyticRoutes from './routes/analytics.js'
import otpRoute from './routes/otp.js'
import path from 'path';
import { fileURLToPath } from "url";
import cors from 'cors';
 import fs from "fs";
import logger from "./utils/logger.js";
// import { error } from "console";

// creating an instance for express server
const app = express();
dotenv.config();

// Defining Port
const PORT = process.env.PORT || 3000;
if (process.env.ENV === 'development'){
    app.use(morgan('dev'))
}

//integrate morgan into winston 
app.use(morgan("combined", {
    stream: {
        write: (message) => logger.info(message.trim()),
    },
}))

app.use((err, req, res, next) => {
    logger.error(`${err.status || 500} - ${err.message}`)
    res.status(err.status || 500).json({error: err.message})
})


// define the route endpoint
app.get('/', (req, res)=> {
res.send('Hello World')

});

app.use(express.json());
// CORS setup
app.use(cors());

// configure server to start static file
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Configure uploads via env variable (for the use of render disk mount path feature when in production)
const UPLOADS_DIR = process.env.UPLOADS_DIR || path.join(__dirname, "uploads");
if(!fs.existsSync(UPLOADS_DIR)){
    fs.mkdirSync(UPLOADS_DIR, {recursive: true})
}

app.use("uploads", express.static(UPLOADS_DIR))

//Define routes
app.use('/api/user', userRoute)
app.use('/api/recipe', recipeRoute)
app.use('/api/analytics', analyticRoutes)
app.use('/api', otpRoute)

// Directory for client build files
const clientBuildPath = path.join(__dirname, "..", "..", "frontend", "build"); //CRA
const clientDistPath = path.join(__dirname, "..", "..", "frontend", "dist"); // Vite

// conditionally serve client build files if in production
if(process.env.ENV === "production"){
    if(fs.existsSync(clientBuildPath)){
        app.use(express.static(clientBuildPath));
        app.get("*", (req, res)=>{
            res.sendFile(path.join(clientBuildPath, "index.html"))
        })
    } else if(fs.existsSync(clientDistPath)){
        app.use(express.static(clientDistPath));
        app.get("*", (req, res)=>{
            res.sendFile(path.join(clientDistPath, "index.html"))
        })
    }else{
        console.log("Client build files not found")
    }
}

// Call Your app to listen to a port

 dbConnect().then(() => {
    console.log(`Database connected successfully`)
   app.listen(PORT, () =>{
    console.log(`server running at port: ${PORT}`)
   })   
}).catch((err) =>{
    console.log(`An Error occurred while connecting to database: ${err}`)
})

export default app
