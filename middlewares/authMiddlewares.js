import jwt from "jsonwebtoken";
import { User } from "../models/users.models.js";

export const verifyToken = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.status(401).json({ message: "Unauthorized" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.userId).select("-password");
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const verifyAdmin = async (req, res, next) =>{
  if(!req.user) return res.status(401).json({message: "Unauthorized"})
  if(req?.user.role !== 'admin') {
    return res.status(403).json({message:"Access denied, admin only."})
  }
  next()
}

export const verifySeller = async (req, res, next)=>{
  if(!req?.user) return res.status(401).json({message:"Unauthorized"})
  if(req?.user?.role !== "admin" && req?.user?.role !== "seller"){
    return res.status(403).json({message:"Access denied, seller only."})
  }
  next()
}
