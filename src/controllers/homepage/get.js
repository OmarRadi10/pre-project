// this code copyright @OmarRady -- 36

const Note = require('../../models/Note');
const Category = require('../../models/Category');
const getUsername = require('../../utils/getUsername');

async function getHomepage(req, res) {
  try {
    const username = getUsername(req);

    // Get all notes
    const allNotes = await Note.find({ ownerUsername: username });
    const notesCount = allNotes.length;

    // Get all categories
    const allCategories = await Category.find({ ownerUsername: username });
    const categoriesCount = allCategories.length;

    // Get notes by category
    const notesByCategory = [];
    for (const category of allCategories) {
      let count = 0;
      for (const note of allNotes) {
        if (note.categoryName === category.name) {
          count++;
        }
      }
      notesByCategory.push({
        categoryName: category.name,
        count
      });
    }

    // Uncategorized notes
    let uncategorizedCount = 0;
    for (const note of allNotes) {
      if (note.categoryName === 'Uncategorized') {
        uncategorizedCount++;
      }
    }

    if (uncategorizedCount > 0) {
      notesByCategory.push({
        categoryName: 'Uncategorized',
        count: uncategorizedCount
      });
    }

    // Return homepage data
    res.status(200).json({
      username,
      stats: {
        totalNotes: notesCount,
        totalCategories: categoriesCount,
        notesByCategory
      }
    });
  } catch (error) {
    console.error('Homepage error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = getHomepage;
