const jwt = require('jsonwebtoken');
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 4000;
app.use(cors());
app.use(express.json());
const User = require('./User');
const Product = require('./Product');
//multer for file handling
const multer = require('multer');
const path = require('path');
require('dotenv').config();
//connect to MongoDB
const mongoose = require("mongoose");
const { deepStrictEqual } = require('assert');
const MONGO_URI = process.env.MONGO_URI;
const SECRET = process.env.SECRET;

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });



//Add User
app.post('/add-user', async (req, res) => {
  try {
    const { username, password, isAdmin } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, error: 'Username and password are required.' });
    }
    const user = new User({ username, password, isAdmin: !!isAdmin });
    await user.save(); // This saves the user in MongoDB using Mongoose
    res.json({ success: true, user });
    // db.collection('users').insertOne(user);
  } catch (err) {
    res.status(500).json({ success: false, error: err.toString() });
  }
});



//Delete User
app.post('/delete-user', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, error: 'Username and password are required.'});
    }
    const user = await User.findOne({ username });
    const isMatch = await user.matchPassword(password);
    if (!user || !isMatch) {
      return res.status(404).json({ success: false, error: 'User not found or password incorrect.' });
    }
    await User.deleteOne({ username });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.toString() });
  }
});

//Login User with refresh token
app.post('/login-user', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, error: 'Username and password are required.' });
    }
    const user = await User.findOne({ username });
    const isMatch = await user.matchPassword(password);
    if (!user || !isMatch) {
      return res.status(401).json({ success: false, error: "Invalid username or password." });
    }
    // Access token (short-lived)
    const accessToken = jwt.sign({ username: user.username, isAdmin: user.isAdmin }, SECRET, {
      expiresIn: "15m",
    });
    // Refresh token (longer-lived)
    const refreshToken = jwt.sign({ username: user.username, isAdmin: user.isAdmin }, SECRET, {
      expiresIn: "7d",
    });
    // In production, store refreshToken in DB or HTTP-only cookie
    return res.json({ accessToken, refreshToken, success: true, isAdmin: user.isAdmin });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.toString(), isAdmin: false });
  }
});

// Refresh token endpoint
app.post('/refresh-token', async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(401).json({ success: false, error: 'Refresh token required.' });
  }
  try {
    const payload = jwt.verify(refreshToken, SECRET);
    // Optionally check if refreshToken is revoked/blacklisted here
    const accessToken = jwt.sign({ username: payload.username, isAdmin: payload.isAdmin }, SECRET, {
      expiresIn: "15m",
    });
    return res.json({ accessToken, success: true });
  } catch (err) {
    return res.status(403).json({ success: false, error: 'Invalid or expired refresh token.' });
  }
});

//Add Product
app.post('/add-product', async (req, res) => {
  try {
    const { name, price, description, productUrl } = req.body;
    if (!name || !price || !description || !productUrl) {
      return res.status(400).json({ success: false, error: 'Name, price, description, and product URL are required.' });
    }
    const product = new Product({ name, price, description, productUrl });
    await product.save();
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, error: err.toString() });
  }
});

//Delete Product by name
app.post('/delete-product', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, error: 'Product name is incorrect.' })

    }
    const product = await Product.findOneAndDelete({ name });
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found.' });
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.toString() });
  }
});

//Show Products
app.get('/show-products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, error: err.toString() });
  }
});

//file name and storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname))
  }
})

//file filter for images only
function fileFilter(req, file, cb) {
  const filetypes = /jpeg|jpg|png|gif/;
  const mimetype = filetypes.test(file.mimetype);
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb('Error: Images only!');
}


// "2MB size limit"
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 } // 2MB
});

app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No file uploaded or invalid file type.' });
  }
  res.json({ success: true, productUrl: `/uploads/${req.file.filename}` });
});


app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
