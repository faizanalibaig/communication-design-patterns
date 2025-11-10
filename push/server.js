import { WebSocketServer } from 'ws';

const server = new WebSocketServer({
  port: 8081,
});

let clients = [];
server.on('connection', (socket) => {
  clients.push(socket);

  socket.on('message', (message) => {
    socket.send(`Server: ${message}`);

    clients.forEach((client) => {
      if (client !== socket && client.readyState === WebSocketServer.OPEN) {
        client.send(`Broadcast: ${message}`);
      }
    });
  });

  socket.on('close', () => {
    if (clients.includes(socket)) {
      clients = clients.filter((client) => client !== socket);
    }
  });
});
