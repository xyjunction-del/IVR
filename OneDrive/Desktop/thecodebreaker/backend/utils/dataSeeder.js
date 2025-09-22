// backend/utils/dataSeeder.js
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const { MONGO_URI } = require('../config/config');

const Building = require('../models/Building');
const Floor = require('../models/Floor');
const POI = require('../models/POI');
const Path = require('../models/Path');

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await Path.deleteMany({});
    await POI.deleteMany({});
    await Floor.deleteMany({});
    await Building.deleteMany({});
    console.log('Cleared existing data.');

    // Read data from JSON file
    const dataPath = path.join(__dirname, '../../database/seeds/mmmut_data.json');
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

    // Create a map to hold old string IDs -> new Mongo ObjectIDs
    const idMap = {};

    // Seed Buildings
    for (const buildingData of data.buildings) {
      const newBuilding = new Building({ name: buildingData.name, description: buildingData.description });
      const savedBuilding = await newBuilding.save();
      idMap[buildingData._id] = savedBuilding._id;
    }
    console.log('Seeded Buildings.');

    // Seed Floors
    for (const floorData of data.floors) {
      const newFloor = new Floor({
        buildingId: idMap[floorData.buildingId],
        floorNumber: floorData.floorNumber,
        floorPlanImage: floorData.floorPlanImage,
      });
      const savedFloor = await newFloor.save();
      idMap[floorData._id] = savedFloor._id;
    }
    console.log('Seeded Floors.');

    // Seed POIs
    for (const poiData of data.pois) {
      const newPOI = new POI({
        floorId: idMap[poiData.floorId],
        name: poiData.name,
        type: poiData.type,
        coordinates: poiData.coordinates,
        description: poiData.description,
      });
      const savedPOI = await newPOI.save();
      idMap[poiData._id] = savedPOI._id;
    }
    console.log('Seeded POIs.');

    // Seed Paths
    for (const pathData of data.paths) {
      const newPath = new Path({
        floorId: idMap[data.pois.find(p => p._id === pathData.from).floorId], // Get floorId from the POI
        fromPOIId: idMap[pathData.from],
        toPOIId: idMap[pathData.to],
        distance: pathData.distance,
      });
      await newPath.save();
    }
    console.log('Seeded Paths.');

    console.log('Database seeded successfully! 🌱');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    mongoose.connection.close();
  }
};

seedData();