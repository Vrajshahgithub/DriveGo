import { Router } from "express";
import { RegisterUser,LoginUser, LogoutUser,RefreshAccessTokenGenerate, updateAccountDetails, getCurrentUser, chnageCurrentPassword} from "../controllers/user.controller.js";
import VerifyJWT from "../middleware/auth.middleware.js";


const router=Router()

router.route("/register").post(RegisterUser)
router.route("/Login").post(LoginUser)
router.route("/logout").post(VerifyJWT,LogoutUser)
router.route("/refresh-token").post(RefreshAccessTokenGenerate)
router.route("/update-account").patch(updateAccountDetails)
router.route("/getuser").get(getCurrentUser)
router.route("/change-password").post(VerifyJWT,chnageCurrentPassword)

export default router