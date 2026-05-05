const express = require('express');
const mongoose = require ('mongoose');
const cors = require ('cors');

const path = require ('path');

const app = express ();
const PORT = 3000;

app.use(cors());                               
app.use(express.json());                      
app.use(express.static('public'));


mongoose.connect('mongodb://localhost:27017/bookdb') 
  .then(() => console.log('✅ Connected to MongoDB')) 
  .catch(err => console.error('❌ MongoDB Error:', err));


const bookRoutes = require('./routes/books'); 
app.use('/api/books', bookRoutes);   


app.listen(PORT, () => {              
  console.log(`🚀 Server running at http://localhost:${PORT}`); 
});