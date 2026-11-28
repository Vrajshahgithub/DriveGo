import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
const UserSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
         type:String,
        required:true
    },
    password:{
         type:String,
        required:true
    },
    refreshToken:{
        type:String
    }
},{timestamps:true})

UserSchema.pre("save",async function()
{
    if(!this.isModified("password"))return

    this.password=await bcrypt.hash(this.password,10)
})

UserSchema.methods.isPasswordCorrect=async function(password)
{
    return await bcrypt.compare(password,this.password)
}

//JWT IMPLEMENTION AFTER INSTALL

UserSchema.methods.generateAcessToken=async function()
{
    return jwt.sign(
        {
            _id:this._id,
            username:this.username,
            email:this.email
        },
        process.env.ACESSTOKEN_SECRET,
        {
            expiresIn:process.env.ACESSTOKEN_EXPIRY
        }
    )
}
UserSchema.methods.generateRefreshToken=async function()
{
    return jwt.sign(
        {
            _id:this._id,
        },
        process.env.REFRESHTOKEN_SECRET,
        {
            expiresIn:process.env.REFRESHTOKEN_EXPIRY
        }
    )
}







export const User=mongoose.model('User',UserSchema)