const Note = require('../../models/Note');
const Category = require('../../models/Category');

async function createNote(req, res) {
  try {
    const { title, content, categoryName } = req.body;
    const { username } = req.user;

    // Validate required fields
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    // Use default category if not provided
    const finalCategoryName = categoryName || 'Uncategorized';

    // If category doesn't exist, create it
    const categoryExists = await Category.findOne({ 
      name: finalCategoryName,
      ownerUsername: username
    });

    if (!categoryExists) {
      const newCategory = new Category({
        name: finalCategoryName,
        ownerUsername: username
      });
      await newCategory.save();
    }

    // Create new note
    const newNote = new Note({
      title,
      content,
      ownerUsername: username,
      categoryName: finalCategoryName
    });

    await newNote.save();

    res.status(201).json(newNote);
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = createNote;