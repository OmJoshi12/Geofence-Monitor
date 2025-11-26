const { checkPointInZone } = require('./geo');

class VehicleStore {
  constructor(io) {
    this.vehicles = new Map();
    this.io = io;
  }

  updateLocation(vehicleId, lat, lon) {
    const currentZones = checkPointInZone(lat, lon);
    const previousZones = this.vehicles.get(vehicleId)?.zones || [];
    
    const enteredZones = currentZones.filter(z => !previousZones.includes(z));
    const exitedZones = previousZones.filter(z => !currentZones.includes(z));

    this.vehicles.set(vehicleId, { zones: currentZones, lat, lon });

    const timestamp = new Date().toISOString();
    const events = [];
    enteredZones.forEach(zoneId => {
      const zone = require('../zones.json').zones.find(z => z.id === zoneId);
      const payload = { vehicleId, type: 'enter', zoneId, zoneName: zone.name, lat, lon, timestamp };
      events.push(payload);
      this.io.emit('geofence_event', payload);
    });

    exitedZones.forEach(zoneId => {
      const zone = require('../zones.json').zones.find(z => z.id === zoneId);
      const payload = { vehicleId, type: 'exit', zoneId, zoneName: zone.name, lat, lon, timestamp };
      events.push(payload);
      this.io.emit('geofence_event', payload);
    });

    return events;
  }

  getVehicleState(vehicleId) {
    const state = this.vehicles.get(vehicleId);
    if (!state) return state;
    const zonesConfig = require('../zones.json').zones;
    const zoneNames = (state.zones || []).map(id => zonesConfig.find(z => z.id === id)?.name).filter(Boolean);
    return { ...state, zoneNames };
  }

  getAllStates() {
    return Object.fromEntries(this.vehicles);
  }
}

module.exports = { VehicleStore };
