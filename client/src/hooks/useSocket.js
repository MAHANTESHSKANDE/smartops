import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

export const useSocket = () => {
  const [machineUpdate, setMachineUpdate] = useState(null);

  useEffect(() => {
    socket.on('machine_update', (data) => setMachineUpdate(data));
    return () => socket.off('machine_update');
  }, []);

  return { machineUpdate };
};