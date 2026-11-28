import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"

const app=express()

dotenv.config()

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(express.json({
    limit:"16gb"
}))

app.use(express.urlencoded({
    limit:"16gb"
}))

app.use(express.static("public"))

app.use(cookieParser())

//routes setup

import UserRoutes from "./routes/user.routes.js"
import CarRoutes from "./routes/car.routes.js"
import BookRoutes from "./routes/book.routes.js"

app.use("/api/v1/users",UserRoutes)
app.use("/api/v1/Cars",CarRoutes)
app.use("/api/v1/booking",BookRoutes)


export default app