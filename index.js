require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const mongoString = 'mongodb://127.0.0.1:27018/tokopediaplay';
if (process.env.DATABASE_URL && process.env.DATABASE_URL !== mongoString) {
    throw new Error('This demo accepts only the local database in .env.example.');
}
const route = require('./routes/route.js');
const cors = require('cors');
const path = require('path');

// Connect to database
mongoose.connect(mongoString).catch(() => {
    console.error('Database connection failed. Check DATABASE_URL and MongoDB availability.');
    process.exit(1);
});
const database = mongoose.connection;
database.on('error', () => console.error('MongoDB connection error'));
database.once('connected', () => console.log('Connected to database'));

// Create server
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: ['http://127.0.0.1:3102', 'http://localhost:3102'] }));
app.use('/public/', express.static(path.join(__dirname, 'public')));
app.use('/', route);

app.listen(Number(process.env.PORT || 8000), '127.0.0.1', () => {
    console.log(`Server is running on port ${process.env.PORT}`)
});