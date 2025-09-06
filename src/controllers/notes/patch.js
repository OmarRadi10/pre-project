// this code copyright @OmarRady -- 36

const Note = require('../../models/Note'); 
const Category = require('../../models/Category');

async function updateNote(req, res) {
  try {
    const { id } = req.params;
    const { title, content, categoryName } = req.body;
    const { username } = req.user;

    // Find note directly
    const note = await Note.findOne({ 
      _id: id,
      ownerUsername: username
    });

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Update fields if provided
    if (title) note.title = title;
    if (content) note.content = content;
    
    // Check if category exists
    if (categoryName && categoryName !== note.categoryName) {
      const categoryExists = await Category.findOne({ 
        name: categoryName,
        ownerUsername: username
      });

      // Create category if it doesn't exist 
      if (!categoryExists) {
        const newCategory = new Category({
          name: categoryName,
          ownerUsername: username
        });
        await newCategory.save();
      }

      note.categoryName = categoryName;
    }

    await note.save();

    res.status(200).json(note);
  } catch (error) {
    console.error('Update note error:', error);

    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = updateNote;

