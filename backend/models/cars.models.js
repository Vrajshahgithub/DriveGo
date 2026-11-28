import mongoose from "mongoose"

const CarSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    slug:{
        type:String,
        required:true
    },
    brand:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    area:{
        type:String,
        required:true
    },
    seats:{
        type:Number,
        required:true
    },
    fuleType:{
        type:String,
        required:true
    },
    transmission:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    details:{
        type:String,
        required:true
    },
    isAvilable:{
        type:Boolean,
        required:true
    }
},{timestamps:true})

export const Car=mongoose.model("Car",CarSchema)