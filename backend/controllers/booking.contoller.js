import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import mongoose from "mongoose";
import { Book } from "../models/booking.models.js";
import { Car } from "../models/cars.models.js";
import {User} from "../models/user.models.js"
const postBooking=async(req,res)=>{

    const {carId,fullName,phoneNumber,pickupDate,returnDate,pickupLocation,totalAmount}=req.body

    console.log("full name:",fullName)
    console.log("phone number:",phoneNumber)
    console.log("pickupdate",pickupDate);
    console.log("return date",returnDate);
    console.log("totak amount",totalAmount)

    if(!carId || !fullName || !phoneNumber || !pickupDate || !returnDate || !pickupLocation || !totalAmount)
    {
       throw new ApiError(401,"all fields are required")
    }
    
    const carfind=await Car.findOne({
        _id:carId,
        isAvilable:true
    })

    if(!carfind)
    {
        throw new ApiError(400,"car not found sorry")
    }

    const alreadyBooked = await Book.findOne({
    car: carId,
    status: { $in: ["Pending", "Confirmed"] },
    pickupDate: { $lt: new Date(returnDate) },
    returnDate: { $gt: new Date(pickupDate) }
})

console.log("Already Booked:", alreadyBooked)

    if(alreadyBooked)
    {
         throw new ApiError(401,"Car already booked for selected dates")
    }

    const booking=await Book.create({
        user:req.user._id,
        car:carId,
        fullName,
        phoneNumber,
        pickupDate,
        returnDate,
        pickupLocation, 
        totalAmount,
        status:"Pending"
    })


       return res.status(200).json(
        new ApiResponse(200,{},"post booking details")
    )
}

const getBooking=async(req,res)=>{

    const getbook=await Book.find({})
      .populate("user")
        .populate("car")

    return res.status(200).json(
        new ApiResponse(200,getbook,"fetched booking details")
    )
}

const updatebooking=async(req,res)=>{

    const {status}=req.body
    const {bookingId}=req.params

    if(!status)
    {
        throw new ApiError(400,"status is required")
    }

         if (!["Confirmed", "Rejected"].includes(status)) {
            throw new ApiError(400, "Invalid booking status");
        }


    const updateBooking=await Book.findByIdAndUpdate(
        bookingId,
        {
            $set:{status}
        },{
            runValidators:true
        }
    )


    return res.status(200).json(
        new ApiResponse(200,{},"update booking successfully")
    )    
}

const userbooking=async(req,res)=>{


    const currentUserbookingdetails=await Book.find({user:req.user._id})
    .populate("car")


    return res.status(200).json(
        new ApiResponse(200,{currentUserbookingdetails},"userbooking details fetched")
    )
}

export {postBooking,getBooking,updatebooking,userbooking}