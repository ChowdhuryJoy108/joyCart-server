import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db/db.js";

dotenv.config({
  path: "./.env",
});

const app = express();

//middleware

//cors configurations

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

//routes import

import authRoutes from "./routes/auth.routes.js";
import usersRoutes from './routes/users.routes.js'
import applicationsRoutes from './routes/applications.routes.js'
import storeRoutes from './routes/stores.routes.js'
import categoriesRouter from './routes/categories.routes.js'
// routes

app.use("/api/auth", authRoutes);
app.use("/api/user", usersRoutes);
app.use("/api/applications", applicationsRoutes);
app.use("/api/store", storeRoutes);
app.use("/api/categories", categoriesRouter)


connectDB()
  .then(() => {
    app.listen(`${process.env.PORT || 8000}`, () => {
      console.log(`Server is listenning on post ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error(`Server running failed!`, error);
  });
