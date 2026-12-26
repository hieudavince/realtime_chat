const { Server } = require("socket.io");

const io = new Server(3001, {
  cors: {
    origin: "*", 
  },
});

io.on("connection", (socket) => {
  console.log("Player connected:", socket.id);

  socket.on("join_game", ({ roomId, player }) => {
    if (!player?.name) return;

    socket.join("world");
    if (roomId) {
      socket.join(roomId);
    }

    socket.data = { roomId, player };

    io.to(roomId || "world").emit("receive_message", {
      id: Date.now() + Math.random(),
      channel: "system",
      sender: "SYSTEM",
      text: `${player.name} joined the game.`,
      timestamp: Date.now(),
    });
  });

  socket.on("send_message", ({ channel, text }) => {
    const { roomId, player } = socket.data || {};
    if (!player || !text?.trim()) return;

    const targetRoom = channel === "world" ? "world" : roomId;
    if (!targetRoom) return;

    io.to(targetRoom).emit("receive_message", {
      id: Date.now() + Math.random(),
      channel,
      sender: player.name,
      senderId: player.id,
      text: text.trim().slice(0, 200),
      timestamp: Date.now(),
    });
  });

  socket.on("disconnect", () => {
    const { roomId, player } = socket.data || {};
    if (player && roomId) {
      io.to(roomId).emit("receive_message", {
        id: Date.now() + Math.random(),
        channel: "system",
        sender: "SYSTEM",
        text: `${player.name} left the game.`,
        timestamp: Date.now(),
      });
    }
  });
});

console.log("Game chat server is running on port 3001");
