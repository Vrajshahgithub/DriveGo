import Router from "express"
import { deletecar, getCar, getCarBySlug, postCar } from "../controllers/car.controller.js"
import VerifyJWT from "../middleware/auth.middleware.js"
import { upload } from "../middleware/multer.middleware.js"

const router=Router()

router.route("/postcar").post(upload.single("image"),postCar)
router.route("/getcar").get(VerifyJWT,getCar)
router.route("/getcar/:slug").get(VerifyJWT,getCarBySlug)
router.route("/deletecar/:carId").delete(deletecar)

export default router