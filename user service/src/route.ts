import express from "express";
import {
  addToPlaylist,
  googleLogin, // ADDED
  loginUser,
  myProfile,
  registerUser,
} from "./controller.js";
import { isAuth } from "./middleware.js";

const router = express.Router();

router.post("/user/register", registerUser);
router.post("/user/login", loginUser);
router.post("/user/google", googleLogin); // ADDED
router.get("/user/me", isAuth, myProfile);
router.post("/song/:id", isAuth, addToPlaylist);

export default router;