import { Category } from "../models/categories.models.js";

export const getAllCategories = async (req, res) => {
  try {
    const result = await Category.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories." });
  }
};
