import mongoose from "mongoose";
import bcript from 'bcryptjs'
const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minLength: 6,
    },
    profilePhoto: {
      type:String,
    },
    role: {
      type: String,
      enum: ["user", "seller", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);


userSchema.pre('save', async function (next){
  if(!this.isModified('password')) return next();
  try {
    const salt = await bcript.genSalt(10);
    this.password = await bcript.hash(this.password, salt);
    next();
  } catch (error) {
    next(error)
  }
})


userSchema.methods.comparePassword = async function (inputPassword){
  return await bcript.compare(inputPassword, this.password)
}


export const User = mongoose.model("User", userSchema);
