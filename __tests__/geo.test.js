const { checkPointInZone } = require('../src/geo');

test('detects circle zone membership', () => {
  const centerLat = 40.730610;
  const centerLon = -73.935242;
  const zones = checkPointInZone(centerLat, centerLon);
  expect(zones).toContain('zone1');
});

test('detects polygon zone membership', () => {
  const lat = 40.7375;
  const lon = -73.9425;
  const zones = checkPointInZone(lat, lon);
  expect(zones).toContain('zone2');
});

test('returns empty when outside all zones', () => {
  const lat = 40.750;
  const lon = -73.960;
  const zones = checkPointInZone(lat, lon);
  expect(zones).toEqual([]);
});
