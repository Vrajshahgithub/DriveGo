import mongoose from "mongoose"

const BookSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    car:{
         type:mongoose.Schema.Types.ObjectId,
            ref:"Car",
         required:true
    },
    fullName:{
        type:String,
        required:true
    },
    phoneNumber:{
        type:String,
        required:true
    },
    pickupDate:{
        type:Date,
        required:true
    },
    returnDate:{
        type:Date,
        required:true
    },
    pickupLocation:{
        type:String,
        required:true
    },
    totalAmount:{
        type:Number,
        required:true
    },
    status:{
        type: String,
    enum: ["Pending", "Confirmed", "Rejected"],
    default: "Pending"
    }
},{timestamps:true})

export const Book=mongoose.model("Book",BookSchema)