const express = require('express');
const router = express.Router();
const { VehicleStore } = require('./store');

module.exports = (store) => {
  // Handle vehicle location updates
  router.post('/events/location', (req, res) => {
    const { vehicleId, lat, lon } = req.body;
    
    if (!vehicleId || typeof lat !== 'number' || typeof lon !== 'number' || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
      const events = store.updateLocation(vehicleId, parseFloat(lat), parseFloat(lon));
      res.json({ ok: true, events });
    } catch (error) {
      console.error('Location processing error:', error);
res.status(500).json({ error: 'Processing failed', details: error.message });
    }
  });

  // Get vehicle current state
  router.get('/vehicle/:vehicleId', (req, res) => {
    const state = store.getVehicleState(req.params.vehicleId);
    if (!state) return res.json({ status: 'not_found' });
    res.json({ vehicleId: req.params.vehicleId, state });
  });

  // List all predefined zones
  router.get('/zones', (req, res) => {
    const zones = require('../zones.json').zones.map(z => ({
      id: z.id,
      name: z.name,
      type: z.type,
      coordinates: z.coordinates,
      radius: z.radius
    }));
    res.json({ zones });
  });

  // Get all vehicle states
  router.get('/vehicles', (req, res) => {
    res.json(store.getAllStates());
  });

  return router;
};
