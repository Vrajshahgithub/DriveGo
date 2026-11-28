import { User } from "../models/user.models.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import AsyncHandler from "../utils/AsyncHandler.js";
import jwt from "jsonwebtoken"

const VerifyJWT=AsyncHandler( async (req,res,next)=>{
try {
    const token=req.cookies?.accessToken || req.header("authorization")?.replace("bearer ","")

    if(!token)
    {
        throw new ApiError(401,"unauthorized User")
    }

    const decoded=jwt.verify(token,process.env.ACESSTOKEN_SECRET)

    const user=await User.findById(decoded._id).
    select(" -password -refreshToken")

    if(!user)
    {
        throw new ApiError(404,"invalid access token")
    }

    req.user=user
    next()
} catch (error) {
    console.log("ERROR IS OCCURE:",error)
}
})

export default VerifyJWT