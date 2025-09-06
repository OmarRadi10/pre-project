// this code copyright @OmarRady -- 36

const Note = require('../../models/Note');
const getUsername = require('../../utils/getUsername');

async function getNotes(req, res) {
  try {
    const username = getUsername(req);
    const { id } = req.params;

    if (id) {
      // Find note directly
      const note = await Note.findOne({ 
        _id: id,
        ownerUsername: username
      });

      if (!note) {
        return res.status(404).json({ error: 'Note not found' });
      }

      return res.status(200).json(note);
    }

    // Otherwise, get all notes for this user
    const notes = await Note.find({ ownerUsername: username });
    
    res.status(200).json(notes);
  } catch (error) {
    console.error('Get notes error:', error);

    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = getNotes;
