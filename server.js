const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const morgan = require('morgan');
const bodyParser = require('body-parser');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Middleware
app.use(morgan('dev'));
app.use(bodyParser.json());

// Basic health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Initialize vehicle store and routes
const { VehicleStore } = require('./src/store');
const store = new VehicleStore(io);
app.use('/api', require('./src/routes')(store));

// Serve static files from client
app.use(express.static('../client'));

// Initialize WebSocket connections
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`WebSocket available on ws://localhost:${PORT}`);
});