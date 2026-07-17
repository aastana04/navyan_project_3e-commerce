const mongoose = require('mongoose');

// A user can be a normal "user" or an "admin"
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // no two users can have the same email
    },
    password: {
      type: String,
      required: true, // this will be stored as a hashed password, not plain text
    },
    role: {
      type: String,
      enum: ['user', 'admin'], // only these two values are allowed
     // default: 'user',
    },
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

module.exports = mongoose.model('User', userSchema);
