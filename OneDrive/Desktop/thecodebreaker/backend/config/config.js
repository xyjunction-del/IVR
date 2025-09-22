// backend/config/config.js
require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 5001,
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/mmmutNavigator'
};