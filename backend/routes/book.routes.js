import { Router } from "express"
import { postBooking,getBooking, updatebooking, userbooking } from "../controllers/booking.contoller.js"
import VerifyJWT from "../middleware/auth.middleware.js"
const router=Router()

router.route("/submitbooking").post(VerifyJWT,postBooking)
router.route("/getbooking").get(getBooking)
router.route("/updatebookig/:bookingId").patch(updatebooking)
router.route("/userbooking").get(VerifyJWT,userbooking)
export default router 