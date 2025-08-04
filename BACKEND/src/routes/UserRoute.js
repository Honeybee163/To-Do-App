import express from "express";
import {createUser,loginUser} from "../controllers/UserController.js";
let router = express.Router();

//register user
router.post('/api/auth/register',createUser)

//login user
router.post('/api/auth/login',loginUser)

export default router;