// backend/routes/buildings.js
const express = require('express');
const router = express.Router();
const { getAllBuildings, getFloorsByBuilding, getPOIsByFloor, searchPOIs } = require('../controllers/buildingController');

router.get('/', getAllBuildings);
router.get('/:id/floors', getFloorsByBuilding);
router.get('/floors/:id/pois', getPOIsByFloor);
router.get('/pois/search', searchPOIs);

module.exports = router;