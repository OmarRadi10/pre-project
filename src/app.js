// this code copyright @OmarRady -- 36

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); 
const dotenv = require('dotenv');

// Import routes
const authRoutes = require('./routes/auth');
const categoryRoutes = require('./routes/categories');
const noteRoutes = require('./routes/notes');
const homepageRoutes = require('./routes/homepage');

// Import middleware
const { authenticateToken } = require('./middleware/auth');

dotenv.config();


const app = express();


app.use(cors());
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));


// app.use(express.static('public'));


app.use('/', homepageRoutes);
app.use('/auth', authRoutes);
app.use('/categories', authenticateToken, categoryRoutes);
app.use('/notes', authenticateToken, noteRoutes);


// app.use((err, req, next) => {
//   console.error(err.stack);
//   res.status(500).json({ error: 'Something went wrong!' });
// });

module.exports = app;