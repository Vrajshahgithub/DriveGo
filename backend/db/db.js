import DB_NAME from "../utils/constant.js";
import mongoose from "mongoose"

const ConnectionDb=async()=>{
try {
    const connectioninstance=await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
    console.log(`mongoDb connected on port ${connectioninstance.connection.host}`)
} catch (error) {
    console.log("MONGODB_ERROR",error)
    process.exit(1)
}
}

export default ConnectionDb