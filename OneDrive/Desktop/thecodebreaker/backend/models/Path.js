// backend/models/Path.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Represents an edge in our graph
const PathSchema = new Schema({
  floorId: { type: Schema.Types.ObjectId, ref: 'Floor', required: true },
  fromPOIId: { type: Schema.Types.ObjectId, ref: 'POI', required: true },
  toPOIId: { type: Schema.Types.ObjectId, ref: 'POI', required: true },
  // The 'weight' of the edge for pathfinding
  distance: { type: Number, required: true },
});

module.exports = mongoose.model('Path', PathSchema);