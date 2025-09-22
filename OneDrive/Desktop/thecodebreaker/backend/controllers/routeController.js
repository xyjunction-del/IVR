// backend/controllers/routeController.js
const { findShortestPath } = require('../services/routingService');

// POST /api/route
exports.getRoute = async (req, res) => {
  const { startPOIId, endPOIId } = req.body;

  if (!startPOIId || !endPOIId) {
    return res.status(400).json({ msg: 'Start and End POI IDs are required' });
  }

  try {
    const path = await findShortestPath(startPOIId, endPOIId);
    if (path.length > 0) {
        res.json(path);
    } else {
        res.status(404).json({ msg: 'No path found between the specified points.' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};