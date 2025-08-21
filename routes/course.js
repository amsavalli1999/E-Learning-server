import express from "express";
import { getAllCoures, getSingleCourse,fetchLectures,fetchLecture, getMyCourse, checkout, paymentVerification } from "../controller/course.js";
import {isAuth} from "../middlewares/isAuth.js"

const router = express .Router();
router.get("/course/all",getAllCoures);
router.get("/course/:id",getSingleCourse);
router.get("/lectures/:id",isAuth,fetchLectures);
router.get("/lecture/:id",isAuth,fetchLecture);
router.get("/mycourse",isAuth,getMyCourse);
router.post('/course/checkout/:id',isAuth,checkout);
router.post('/verification/:id',isAuth,paymentVerification);

export default router;  
