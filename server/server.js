const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/machines', require('./routes/machineRoutes'));
app.use('/api/employees', require('./routes/employeeRoutes'));
app.use('/api/inventory', require('./routes/inventoryRoutes'));
app.use('/api/alerts', require('./routes/alertRoutes'));

// Socket.io
require('./socket/socketHandler')(io);

server.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});