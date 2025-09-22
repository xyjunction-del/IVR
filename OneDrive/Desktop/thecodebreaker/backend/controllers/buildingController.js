// backend/controllers/buildingController.js
const Building = require('../models/Building');
const Floor = require('../models/Floor');
const POI = require('../models/POI');

// GET /api/buildings
exports.getAllBuildings = async (req, res) => {
  try {
    const buildings = await Building.find({});
    res.json(buildings);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

// GET /api/buildings/:id/floors
exports.getFloorsByBuilding = async (req, res) => {
  try {
    const floors = await Floor.find({ buildingId: req.params.id });
    res.json(floors);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

// GET /api/floors/:id/pois
exports.getPOIsByFloor = async (req, res) => {
    try {
        const pois = await POI.find({ floorId: req.params.id });
        res.json(pois);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

// GET /api/pois/search?q=...
exports.searchPOIs = async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) {
            return res.status(400).json({ msg: 'Search query is required' });
        }
        const pois = await POI.find({ name: { $regex: query, $options: 'i' } }).limit(10);
        res.json(pois);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};