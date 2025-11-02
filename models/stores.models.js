import mongoose, { Mongoose } from "mongoose";

const storeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    logo: {
      type: String,
    },
    coverImg: {
      type: String,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seller",
      required: true,
    },
    categories:[
      {
        type:mongoose.Schema.Types.ObjectId,
        ref: "Category"
      }
    ],
    rating: {
      type: Number,
      default: 0,
    },
     status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    address: {
      street: {
        type: String,
        trim: true,
      },
      city: {
        type: String,
        trim: true,
      },
      state:{
        type:String,
        trim:true
      },
      country: {
        type: String,
        default: "Bangladesh",
        trim: true,
      },
      postalCode : {
        type: String,
        trim:true
      }
    },
  },
  { timestamps: true }
);

export const Store = mongoose.model("Store", storeSchema);


