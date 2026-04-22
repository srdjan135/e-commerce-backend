const Category = require("../db/category");

exports.createCategory = async (req, res) => {
  const categoryName = req.body;

  try {
    if (!category) {
      return res.status(404).json({ message: "Category not found!" });
    }

    const newCategory = await Category.create({
      name: categoryName,
    });

    res.status(201).json({ newCategory });
  } catch (err) {
    return res.status(500).json({ message: "Category is not created!" });
  }
};

exports.updateCategory = async (req, res) => {
  const model = req.body;
  const { categoryId } = req.params;
  try {
    const category = await Category.findOneAndUpdate({
      _id: categoryId,
      model,
    });
    res.status(200).json({ category });
  } catch (err) {
    return res.status(500).json({ message: "Category is not updated!" });
  }
};
