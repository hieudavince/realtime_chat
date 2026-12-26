import { useEffect, useRef, useState } from "react";
import { useGameChat } from "./useGameChat";
import "./GameChatBox.css";

export default function GameChatBox({
  serverUrl = "http://localhost:3001",
  roomId,
  player,
  onTypingChange,
}) {
  const { messages, connected, sendMessage } = useGameChat({
    serverUrl,
    roomId,
    player,
  });

  const [channel, setChannel] = useState("room"); // "room" | "world"
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(true);

  const inputRef = useRef(null);
  const listEndRef = useRef(null);

  // Tự động cuộn xuống tin nhắn mới nhất
  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen, channel]);

  // Phím tắt Enter toàn cục để mở và focus nhanh vào khung chat
  useEffect(() => {
    const handleGlobalKey = (e) => {
      if (e.key === "Enter" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        setIsOpen(true);
        setTimeout(() => inputRef.current?.focus(), 0);
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) {
      inputRef.current?.blur();
      return;
    }
    sendMessage(channel, input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    // Chặn phím WASD/Space không bị truyền xuống game engine
    e.stopPropagation();

    if (e.key === "Escape") {
      inputRef.current?.blur();
    }
  };

  
  const visibleMessages = messages.filter(
    (m) => m.channel === "system" || m.channel === channel
  );

  if (!isOpen) {
    return (
      <button className="gchat-toggle-btn" onClick={() => setIsOpen(true)}>
        💬 Chat ({messages.length})
      </button>
    );
  }

  return (
    <div className="gchat-container">
      <div className="gchat-header">
        <div className="gchat-tabs">
          <button
            type="button"
            className={channel === "room" ? "active" : ""}
            onClick={() => setChannel("room")}
          >
            Room
          </button>
          <button
            type="button"
            className={channel === "world" ? "active" : ""}
            onClick={() => setChannel("world")}
          >
            World
          </button>
        </div>
        <div className="gchat-status">
          <span
            className={`dot ${connected ? "online" : "offline"}`}
            title={connected ? "Connected" : "Disconnected"}
          />
          <button
            type="button"
            className="gchat-min-btn"
            onClick={() => setIsOpen(false)}
            title="Minimize"
          >
            —
          </button>
        </div>
      </div>

      <div className="gchat-messages">
        {visibleMessages.map((msg) => (
          <div key={msg.id} className={`gchat-msg gchat-msg-${msg.channel}`}>
            {msg.channel === "system" ? (
              <em>[System] {msg.text}</em>
            ) : (
              <>
                <span className="gchat-sender">{msg.sender}: </span>
                <span className="gchat-text">{msg.text}</span>
              </>
            )}
          </div>
        ))}
        <div ref={listEndRef} />
      </div>

      <form className="gchat-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => onTypingChange?.(true)}
          onBlur={() => onTypingChange?.(false)}
          placeholder={`Message ${channel === "room" ? "Room" : "World"}... (Esc to cancel)`}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
