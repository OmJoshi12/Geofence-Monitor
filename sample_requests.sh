#!/bin/bash

# Valid location update
curl -X POST http://localhost:3000/api/events/location \
  -H "Content-Type: application/json" \
  -d '{"vehicleId":"VH123","lat":40.730610,"lon":-73.935242}'

# Missing fields (should return 400)
curl -X POST http://localhost:3000/api/events/location \
  -H "Content-Type: application/json" \
  -d '{"lat":40.730610}'

# Get vehicle state
curl http://localhost:3000/api/vehicle/VH123

# Get all zones
curl http://localhost:3000/api/zones

# Transition between zones test
curl -X POST http://localhost:3000/api/events/location \
  -H "Content-Type: application/json" \
  -d '{"vehicleId":"VH456","lat":40.735,"lon":-73.945}'