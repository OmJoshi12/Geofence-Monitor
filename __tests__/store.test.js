const { VehicleStore } = require('../src/store');

function makeIO() {
  const events = [];
  return {
    events,
    emit: (name, payload) => {
      events.push({ name, payload });
    }
  };
}

test('emits enter and exit events for circle zone', () => {
  const io = makeIO();
  const store = new VehicleStore(io);
  const vehicleId = 'v-test';

  store.updateLocation(vehicleId, 40.730610, -73.935242);
  expect(io.events.some(e => e.payload.type === 'enter' && e.payload.zoneId === 'zone1')).toBe(true);

  const enterCount = io.events.length;
  store.updateLocation(vehicleId, 40.730610, -73.935242);
  expect(io.events.length).toBe(enterCount);

  store.updateLocation(vehicleId, 40.750000, -73.960000);
  expect(io.events.some(e => e.payload.type === 'exit' && e.payload.zoneId === 'zone1')).toBe(true);
});
