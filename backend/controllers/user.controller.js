import mongoose from "mongoose";
import AsyncHandler from "../utils/AsyncHandler.js"
import { User } from "../models/user.models.js";
import ApiError from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js"
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken"

const RegisterUser=AsyncHandler(async (req,res)=>{

    //get data from user

   const {username,email,password}=req.body
   
   console.log("username:",username)
    console.log("email:",email)
    console.log("password:",password)

    if(username==="")
    {
        throw new ApiError(400,"username is required")
    }

     if(password==="")
    {
        throw new ApiError(400,"password is required")
    }

     if(email==="")
    {
        throw new ApiError(400,"email is required")
    }

    const existedUser=await User.findOne({
        $or:[{username},{email}]
    })

    if(existedUser)
    {
        throw new ApiError(404,"username or email is already exist")
    }

    const user=await User.create({
        username,
        email,
        password
    })

    const CreateUser=await User.findById(user._id).
    select("-password")

    if(!CreateUser)
    {
        throw new ApiError(500,"something went wrong")
    }

    res.status(200).json({
        message:"successfully Register"
    })


})

const LoginUser=AsyncHandler(async (req,res)=>{

    const {username,email,password}=req.body


    const user=await User.findOne({
        $or:[{email}]
    })

    if(!user)
    {
        throw new ApiError(400,"user doesnot exist")
    }

    const ispasswordvalidate=await user.isPasswordCorrect(password)

    if(!ispasswordvalidate)
    {
        throw new ApiError(404,"password doesnot match please try again")
    }

    //JWT SETUP

    const {at,rf}=await generateAcessRefreshTokens(user._id)

    
    const loggedInUser = await User.findById(user._id)
.select("-password -refreshToken")

    const options={
        httpOnly:true,
        secure:true
    }

    res.status(200)
    .cookie("accessToken",at,options)
    .cookie("refreshToken",rf,options)
    .json(
        new ApiResponse(200,
            {
                at,rf,user:loggedInUser
            },
            "user login Sucessfully"
        )
    )

})

const generateAcessRefreshTokens=async (userId)=>{
try {
    const user=await User.findById(userId)
    const at=await user.generateAcessToken()
    const rf=await user.generateRefreshToken()

    user.refreshToken=rf
    await user.save({validateBeforeSave:false})

    return {at,rf}
} catch (error) {
    throw new ApiError(500,"something went wrong while generate the tokens",error)
}
}

const LogoutUser=AsyncHandler(async (req,res)=>{
    await User.findByIdAndUpdate(
        req.user._id,{
            $unset:{
                refreshToken:1
            }
        }
    )

    const option={
        httpOnly:true,
        secure:true
    }

    res.status(200)
    .clearCookie("accessToken",option)
    .clearCookie("refreshToken",option)
    .json(
        new ApiResponse(200,"user loggedOut successfully")
    )


})

const RefreshAccessTokenGenerate=AsyncHandler(async (req,res)=>{
   
        const incomingrequest=req.cookies?.refreshToken || req.body.refreshToken

        
        if(!incomingrequest)
        {
            throw new ApiError(401,"unauthorized request")
        }

        const decoded=jwt.verify(incomingrequest,process.env.REFRESHTOKEN_SECRET)

        const user=await User.findById(decoded._id)

        
        if(!user)
        {
            throw new ApiError("invalid token")
        }

        if(incomingrequest !==user?.refreshToken)
        {
            throw new ApiError(404,"not matched refreshToken")
        }

        const {at,rf}=await generateAcessRefreshTokens(user._id)

        const option={
            httpOnly:true,
            secure:true
        }

        res.status(200)
        .cookie("accessToken",at,option)
        .cookie("refreshToken",rf,option)
        .json(
            new ApiResponse("200",{at,rf},"access token generate successfully")
        )
})

const getCurrentUser=AsyncHandler(async (req,res)=>{
   const getusers=await User.find({})

   return res.status(200).json(
    new ApiResponse(200,getusers,"current user fetched")
   )
})

const updateAccountDetails=AsyncHandler(async (req,res)=>{
    const {username,email}=req.body

    if(!username && !email)
    {
        throw new ApiError(400,"required fileds first")
    }

    const user=await User.findOneAndUpdate(req.user?._id,
        {
            $set:{
                username,
                email:email
            }
        },
        {
            new:true
        }
    ).select("-password")

   res.status(200).json(
    new ApiResponse(200,user,"account updated successfully"))
   
})

const chnageCurrentPassword=AsyncHandler(async (req,res)=>{
    const {oldpassword,newpassword}=req.body

    const user=await User.findById(req.user?._id)

    if(!user)
    {
        throw new ApiError(400,"please username is required")
    }

    const changepassword=await user.isPasswordCorrect(oldpassword)
    
    if(!changepassword)
    {
        throw new ApiError(400,"please try again here invalid old password")
    }

    user.password=newpassword

    return res.status(200).json(
        new ApiResponse(200,{},"successfully password chnaged")
    )


})


export {RegisterUser,LoginUser,LogoutUser,RefreshAccessTokenGenerate,getCurrentUser,updateAccountDetails
    ,chnageCurrentPassword
}