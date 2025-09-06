// this code copyright @OmarRady -- 36

const Category = require('../../models/Category');
const Note = require('../../models/Note');
const mongoose = require('mongoose');

async function deleteCategory(req, res) {
  try {
    const { id } = req.params;
    const { username } = req.user;

    // Validate ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid category ID' });
    }

    // Find category
    const category = await Category.findOne({ 
      _id: id,
      ownerUsername: username
    });

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    // Check if category is used by notes
    const notesUsingCategory = await Note.findOne({ 
      categoryName: category.name,
      ownerUsername: username
    });

    if (notesUsingCategory) {
      return res.status(400).json({ error: 'Category in use by notes' });
    }

    // Delete category
    await Category.deleteOne({ _id: id });

    res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = deleteCategory;