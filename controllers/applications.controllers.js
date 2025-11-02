import { Applications } from "../models/applications.models.js";
import { Seller } from "../models/sellers.models.js";
import { User } from "../models/users.models.js";

export const submitApplication = async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    bankAccountNumber,
    branchName,
    presentAddress,
    permanentAddress,
    postalCode,
  } = req.body;

  if (
    !firstName ||
    !lastName ||
    !email ||
    !phoneNumber ||
    !bankAccountNumber ||
    !branchName ||
    !presentAddress ||
    !permanentAddress ||
    !postalCode
  ) {
    return res.status(400).json({
      success: false,
      message: "All fields are required!",
    });
  }

  const existingApplication = await Applications.findOne({ email });
  if (existingApplication) {
    return res.status(400).json({
      success: false,
      message: "You have already submitted an application.",
    });
  }

  //cloudinary profile url link
  const profilePhotoURL = req.file?.path;

  const newApplication = await Applications.create({
    firstName,
    lastName,
    email,
    phoneNumber,
    profilePhoto: profilePhotoURL,
    bankAccountNumber,
    branchName,
    presentAddress,
    permanentAddress,
    postalCode,
  });

  res.status(201).json({
    success: true,
    message: "Application submitted successfully!",
    application: {
      applicationID: newApplication._id,
    },
  });
};

export const getApplications = async (req, res) => {
  try {
    const applications = await Applications.find();
    res.status(201).json({
      success: true,
      message: "Successfully fetch all the applications",
      applications: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
    });
  }
};

export const approveApplications = async (req, res) => {
  try {
    const applicationId = req.params.id;

    const application = await Applications.findById(applicationId);

    if (!application) {
      return res.status(400).json({
        success: false,
        message: "Application not found!",
      });
    }

    const {
      _id,
      firstName,
      lastName,
      email,
      phoneNumber,
      profilePhoto,
      bankAccountNumber,
      branchName,
      presentAddress,
      permanentAddress,
      postalCode,
    } = application;

    const newSeller = await Seller.create({
      firstName,
      lastName,
      email,
      phoneNumber,
      profilePhoto,
      bankAccountNumber,
      branchName,
      presentAddress,
      permanentAddress,
      postalCode,
    });

    await User.findOneAndUpdate({ email:email }, { role: "seller" }, { new: true });

    await Applications.findOneAndDelete(_id);

    res.status(200).json({
      success: true,
      message: "Application approved successfully!",
      seller: newSeller,
    });
  } catch (error) {
    res.staus(500).json({
      message: "Server Error",
      error: `${error}`,
    });
  }
};
