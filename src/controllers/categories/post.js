// this code copyright @OmarRady -- 36

const Category = require('../../models/Category');

async function createCategory(req, res) {
  try {
    const { name } = req.body;
    const { username } = req.user;

    // Validate name
    if (!name) {
      return res.status(400).json({ error: 'Name required' });
    }

    // Create new category
    const newCategory = new Category({
      name,
      ownerUsername: username
    });

    await newCategory.save();

    res.status(201).json(newCategory);
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = createCategory;
