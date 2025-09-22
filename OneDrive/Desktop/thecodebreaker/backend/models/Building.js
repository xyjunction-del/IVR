// backend/models/Building.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BuildingSchema = new Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String },
  // For potential future outdoor map integration
  latitude: { type: Number },
  longitude: { type: Number },
});

module.exports = mongoose.model('Building', BuildingSchema);