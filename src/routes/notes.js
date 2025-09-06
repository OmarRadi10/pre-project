const express = require('express');
const router = express.Router();

// Import controllers
const getNotesController = require('../controllers/notes/get');
const createNoteController = require('../controllers/notes/post');
const updateNoteController = require('../controllers/notes/patch');
const deleteNoteController = require('../controllers/notes/delete');

// Note routes
router.get('/', getNotesController);
router.get('/:id', getNotesController);
router.post('/', createNoteController);
router.patch('/:id', updateNoteController);
router.delete('/:id', deleteNoteController);

module.exports = router;