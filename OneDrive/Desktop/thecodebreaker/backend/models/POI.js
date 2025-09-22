// backend/models/POI.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const POISchema = new Schema({
  floorId: { type: Schema.Types.ObjectId, ref: 'Floor', required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['classroom', 'office', 'lab', 'restroom', 'stairs', 'elevator', 'entrance', 'hallway_node'], required: true },
  // Pixel coordinates on the floor plan image
  coordinates: {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
  },
  description: { type: String },
});

module.exports = mongoose.model('POI', POISchema);