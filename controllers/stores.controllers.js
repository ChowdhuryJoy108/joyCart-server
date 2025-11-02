import { Seller } from "../models/sellers.models.js";
import { Store } from "../models/stores.models.js";

export const createStore = async (req, res) => {
  try {
    const { name, description, email, categories, address } = req.body;
    // console.log(req.files, categories, address, seller);
    //     [Object: null prototype] {
    //   logo: [
    //     {
    //       fieldname: 'logo',
    //       originalname: 'cs.jpeg',
    //       encoding: '7bit',
    //       mimetype: 'image/jpeg',
    //       path: 'https://res.cloudinary.com/dlcvgbfxv/image/upload/v1758265670/user-profiles/a8bufel9twolkehdz0am.jpg',
    //       size: 12085,
    //       filename: 'user-profiles/a8bufel9twolkehdz0am'
    //     }
    //   ],
    //   coverImg: [
    //     {
    //       fieldname: 'coverImg',
    //       originalname: 'cs.jpeg',
    //       encoding: '7bit',
    //       mimetype: 'image/jpeg',
    //       path: 'https://res.cloudinary.com/dlcvgbfxv/image/upload/v1758265670/user-profiles/jwcp5zlhqdfrx3tnj2gm.jpg',
    //       size: 12085,
    //       filename: 'user-profiles/jwcp5zlhqdfrx3tnj2gm'
    //     }
    //   ]
    // }

    const categoriesData = Array.isArray(categories) ? categories : [];
    const parsedAddress = address ? JSON.parse(address) : {};
    const logoUrl = req.files?.logo?.[0]?.path || " ";
    const coverImgUrl = req.files?.coverImg?.[0]?.path || "";

    const seller = await Seller.findOne({ email: email });
    console.log("seller : ", seller._id);

    if (!seller) {
      return res.status(404).json({
        success: false,
        message: "Seller not found with this email",
      });
    }
    const newStore = await Store.create({
      name,
      description,
      logo: logoUrl,
      coverImg: coverImgUrl,
      seller: seller._id,
      categories: categoriesData,
      address: parsedAddress,
    });


    res.status(201).json({
      success: true,
      message: "Store created successfully!",
      store: newStore,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error to create store!",
      error: error.message,
    });
  }
};


export const checkHasStore = async (req, res)=>{
    const {email} = req.params;
}

// export const getAllStore =  async (req, res)=>{

// }
// export const getStore =  async (req, res)=>{

// }
// export const updateStore =  async (req, res)=>{

// }
// export const romoveStore =  async (req, res)=>{

// }
