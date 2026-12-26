import { useEffect, useState } from "react";
import GameChatBox from "./modules/GameChat/GameChatBox";

// Giả lập thông tin người chơi ngẫu nhiên cho mỗi tab trình duyệt
const currentPlayer = {
  id: "p_" + Math.floor(Math.random() * 10000),
  name: "Player_" + Math.floor(Math.random() * 100),
};

export default function App() {
  const [isTyping, setIsTyping] = useState(false);
  const [lastMove, setLastMove] = useState("No movement yet");

  useEffect(() => {
    const handleGameControls = (e) => {
      if (isTyping) return;
      const key = e.key.toLowerCase();
      if (["w", "a", "s", "d"].includes(key)) {
        setLastMove(`Key ${key.toUpperCase()} (${new Date().toLocaleTimeString()})`);
      }
    };
    window.addEventListener("keydown", handleGameControls);
    return () => window.removeEventListener("keydown", handleGameControls);
  }, [isTyping]);

  return (
    <div style={{ width: "100vw", height: "100vh", padding: 24, lineHeight: 1.8 }}>
      <h2>Game Screen (Room #room-1)</h2>
      <p>
        You are: <strong>{currentPlayer.name}</strong>
      </p>
      <p>
        Game controls:{" "}
        {isTyping ? "🔒 Locked (typing in chat)" : "🎮 Playing (press W/A/S/D to test)"}
      </p>
      <p>Last action: {lastMove}</p>
      <p style={{ color: "#94a3b8", fontSize: 13 }}>
        Tip: Press <strong>Enter</strong> to open chat quickly, press <strong>Esc</strong> to return to the game.
      </p>

      <GameChatBox
        serverUrl="http://localhost:3001"
        roomId="room-1"
        player={currentPlayer}
        onTypingChange={setIsTyping}
      />
    </div>
  );
}
