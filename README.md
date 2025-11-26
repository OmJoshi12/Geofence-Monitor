# Geofence Event Processing System

## Overview
Real-time geofencing system tracking vehicle movements through predefined zones using Node.js/Express backend and Leaflet frontend.

## Features
- Real-time zone entry/exit detection
- WebSocket event streaming
- Vehicle movement simulator
- Interactive map visualization

## Setup
```bash
cd server
npm install
npm start
```

## API Endpoints
```bash
# Submit location update
curl -X POST http://localhost:3000/api/events/location \
  -H "Content-Type: application/json" \
  -d '{"vehicleId":"VH123","lat":40.730610,"lon":-73.935242}'

# Get vehicle state
curl http://localhost:3000/api/vehicle/VH123
```

## Architecture
```
[Client] ↔ WebSocket ↔ [Express Server]
           │           │
           HTTP       In-Memory Store
                     /         \
               Turf.js     Zones Config
```

## Error Handling
- 400 for missing required fields
- 500 for server-side errors
- Input validation for coordinates

## Docker Deployment
```Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npm", "start"]
```

## Test Cases
```bash
./sample_requests.sh
```

## Future Improvements
- Redis persistence
- Authentication
- Historical data analysis
