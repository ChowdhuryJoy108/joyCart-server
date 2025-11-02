import { User } from "../models/users.models.js";

export const checkAdmin = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ admin: false, message: "User not found" });
    }
    const isAdmin = user.role === "admin";

    res.json({ admin: isAdmin });
  } catch (error) {
    res.status(500).json({ message: "Server Error." });
  }
};

export const checkSeller = async (req, res) => {
  try {
    const user = await User.findById(req?.user._id);
    if (!user) {
      return res.status(404).json({
        admin: false,
        message: "User not found!",
      });
    }
    const isSeller = user.role === "seller"
    res.json({
      seller : isSeller
    })
  } catch (error) {
    res.status(500).json({
      message: "Server Error.",
    });
  }
};
