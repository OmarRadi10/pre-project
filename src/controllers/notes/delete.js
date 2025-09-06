// this code copyright @OmarRady -- 36

const Note = require('../../models/Note');

async function deleteNote(req, res) {
  try {
    const { id } = req.params;
    const { username } = req.user;

    // Find and delete note
    const result = await Note.deleteOne({ 
      _id: id,
      ownerUsername: username
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = deleteNote;

