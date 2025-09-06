// this code copyright @OmarRady -- 36

const Category = require('../../models/Category');
const getUsername = require('../../utils/getUsername');

async function getCategories(req, res) {
  try {
    // Get username from authenticated user using utility function
    const username = getUsername(req);
    
    // Find all categories for this user
    const categories = await Category.find({ ownerUsername: username });
    
    res.status(200).json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = getCategories;