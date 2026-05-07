module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    // Simulate real-time machine data every 3 seconds
    const interval = setInterval(() => {
      const machines = ['M001', 'M002', 'M003', 'M004'];
      const statuses = ['running', 'idle', 'warning', 'error'];
      const update = {
        machineId: machines[Math.floor(Math.random() * machines.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        temperature: (60 + Math.random() * 40).toFixed(1),
        vibration: (Math.random() * 5).toFixed(2),
        timestamp: new Date().toISOString(),
      };
      io.emit('machine_update', update);
    }, 3000);

    socket.on('disconnect', () => {
      clearInterval(interval);
      console.log('Client disconnected');
    });
  });
};