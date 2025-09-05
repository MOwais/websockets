const ws = require("ws");
const server = new ws.Server({
  port: 3000,
});

server.on("connection", (socket) => {
  console.log("socket connected");
  socket.on("message", (message) => {
    const b = Buffer.from(message);
    console.log("message", b.toString());
    socket.send(`${message}`);
  });
});
