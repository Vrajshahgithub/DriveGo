import { Car } from "../models/cars.models.js";
import mongoose from "mongoose";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import UploadOnCloudinary from "../utils/FileUpload.js";
import { Book } from "../models/booking.models.js";
import AsyncHandler from "../utils/AsyncHandler.js";

const postCar=async(req,res)=>{
   const {name,brand,category,price,area,seats,fuleType,transmission,details,isAvilable}=req.body

   console.log("name is :",name)
   console.log("brand is:",brand)
   console.log("pricr is:",price);
   console.log("area is:",area);
   console.log("seats is:",seats);
   console.log("fuleType is:",fuleType);
   console.log("transmission is:",transmission);
   console.log("details is:",details)
    console.log("isAavilable:",isAvilable)
   
    if(!name || !brand || !category || !price || !area || !seats || !fuleType || !transmission || !details || !isAvilable)
    {
        throw new ApiError(404,"fields are required")
    }

    const existedCar=await Car.findOne({
        $or:[{name,brand,area}]
    })

    if(existedCar)
    {
        throw new ApiError(404,"the car is existed already")
    }

    let uploadimageoncloduniary = null;

    if(req.file)
    {
     uploadimageoncloduniary=await UploadOnCloudinary(req.file.path)

    if(!uploadimageoncloduniary)
    {
        throw new ApiError(400,"Image upload failed")
    }
    }

    const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  
    const createCar=await Car.create({
        name,
        slug,
        brand,
        category,
        price,
        area,
        seats,
        transmission,
        details,
        image:uploadimageoncloduniary?.secure_url || "",
       fuleType: fuleType,
       isAvilable: isAvilable

    })


    return res.status(200).json(
        new ApiResponse(200,{},"car posted successfully")
    )
   
   
}

const getCar=async(req,res)=>{

    const cars=await Car.find();
    
    return res.status(200).json(
        new ApiResponse(200,cars,"successfully get cars details")
    )
}

const getCarBySlug=async(req,res)=>{

    const {slug}=req.params

    const car=await Car.findOne({slug})

    if(!car)
    {
        throw new ApiError(400,"car not found")
    }


    //already avilable che ke nai ee query mate
      const bookedDates = await Book.find({
        car: car._id,
        status: { $in: ["Pending", "Confirmed"] },
        returnDate: { $gte: new Date() }
    }).select("pickupDate returnDate -_id");


    return res.status(200).json(
        new ApiResponse(200,{car,bookedDates},"car details fetched ")
    )
}

const deletecar=AsyncHandler(async(req,res)=>{

    const {carId}=req.params

    const deletecar=await Car.findByIdAndDelete(carId)

    return res.status(200).json(
        new ApiResponse(200,deletecar,"successfully car removed")
    )

})

export  {postCar,getCar,getCarBySlug,deletecar}