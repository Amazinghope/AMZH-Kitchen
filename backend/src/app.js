// // app.js
// import express from "express";
// import dotenv from "dotenv";
// import morgan from "morgan";
// import path from "path";
// import { fileURLToPath } from "url";
// import cors from "cors";
// import userRoute from "./routes/users.js";
// import recipeRoute from "./routes/recipe.js";

// // Initialize express app
// const app = express();
// dotenv.config();

// // Middlewares
// if (process.env.ENV === "development") {
//   app.use(morgan("dev"));
// }
// app.use(express.json());
// app.use(cors());

// // Static files
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // Default route
// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

// // API routes
// // app.use("/api/user", userRoute);
// app.use("/api/recipe", recipeRoute);

// // Export app for testing
// export default app;
