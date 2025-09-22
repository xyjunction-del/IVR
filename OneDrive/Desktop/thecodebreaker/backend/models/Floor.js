// backend/models/Floor.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const FloorSchema = new Schema({
  buildingId: { type: Schema.Types.ObjectId, ref: 'Building', required: true },
  floorNumber: { type: Number, required: true },
  floorPlanImage: { type: String, required: true }, // Path to image
});

module.exports = mongoose.model('Floor', FloorSchema);