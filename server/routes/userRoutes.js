import express from "express";
import { create, getALLUsers, getUserById, update,deleteUser } from "../model/controller/userController.js";

const route=express.Router();
route.post("/user",create);
route.get("/users",getALLUsers);
route.get("/user/:id",getUserById);
route.put("/update/user/:id",update);
route.delete("/delete/user/:id",deleteUser);
export default route;   


