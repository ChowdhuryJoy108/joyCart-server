import { User } from "../models/users.models.js";
import { generateToken } from "../utils/generateToken.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000, //7d 
};

export const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    const profileImageURL = req.file?.path // cloudinary URL
    const existingUser = await User.findOne({ email: email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered.",
      });
    }

    const newUser = new User({
      firstName,
      lastName,
      email,
      password,
      profilePhoto: profileImageURL,
    });

    await newUser.save();

    const token = generateToken(newUser._id);
    res
      .cookie("token", token, cookieOptions)
      .status(201)
      .json({
        message: "User register successfully",
        user: {
          _id: newUser._id,
          email: newUser.email,
          role: newUser.role,
        },
      });
  } catch (error) {
    console.error("REGISTER ERROR : ", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: email });

    if (!user) return res.status(400).json({ message: "Invalid Credentials" });

    const isMatch = await user.comparePassword(password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid Credentials" });

    const token = generateToken(user._id);

    res
      .cookie("token", token, cookieOptions)
      .status(200)
      .json({
        message: "Login Successfull",
        user: {
          _id: user._id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
      });
  } catch (error) {
    console.error("LOGIN ERROR: ", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

export const logoutUser = async (req, res) => {
  res.cookie("token", "", { maxAge: 0, httpOnly: true }).status(200).json({
    message: "Logged out successfully",
  });
};
