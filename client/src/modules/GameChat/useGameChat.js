import { useEffect, useRef, useState, useCallback } from "react";
import { io } from "socket.io-client";

const MAX_MESSAGES = 100; // Giới hạn số tin nhắn để không làm lag game

export function useGameChat({ serverUrl, roomId, player }) {
  const socketRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!player?.id) return;

    const socket = io(serverUrl, {
      transports: ["websocket"],
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("join_game", { roomId, player });
    });

    socket.on("disconnect", () => {
      setConnected(false);
    });

    socket.on("receive_message", (msg) => {
      setMessages((prev) => [...prev.slice(-(MAX_MESSAGES - 1)), msg]);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [serverUrl, roomId, player?.id, player?.name]);

  const sendMessage = useCallback((channel, text) => {
    if (!socketRef.current || !text.trim()) return;
    socketRef.current.emit("send_message", { channel, text });
  }, []);

  return { messages, connected, sendMessage };
}
