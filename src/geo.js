const turf = require('@turf/turf');
const zones = require('../zones.json');

function checkPointInZone(lat, lon) {
  const point = turf.point([lon, lat]);
  
  return zones.zones.map(zone => {
    let isInside = false;
    
    if (zone.type === 'circle') {
      const center = turf.point(zone.coordinates);
      const distanceKm = turf.distance(center, point, { units: 'kilometers' });
      isInside = distanceKm <= (zone.radius || 0) / 1000;
    } 
    else if (zone.type === 'polygon') {
      const coords = zone.coordinates || [];
      const closedRing = coords.length ? [...coords, coords[0]] : coords;
      const polygon = turf.polygon([closedRing]);
      isInside = turf.booleanPointInPolygon(point, polygon);
    }
    
    return isInside ? zone.id : null;
  }).filter(Boolean);
}

module.exports = {
  checkPointInZone
};
