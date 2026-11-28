import cloudinary from "cloudinary"
import { v2 } from "cloudinary"
import dotenv from "dotenv"
import fs from "fs"

dotenv.config()

cloudinary.config({
    cloud_name:process.env.CLOUDNIARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDNIARY_SECRET_KEY
})

const UploadOnCloudinary=async(localfilepath)=>{
    try {
        if(!localfilepath)return null

         const res=await cloudinary.uploader.upload(localfilepath,{
            resource_type:"auto"
        })
        fs.unlinkSync(localfilepath)
        return res;
    
    } catch (error) {
        
          fs.unlinkSync(localfilepath)
    
  return null;
    }
}

export default UploadOnCloudinary
