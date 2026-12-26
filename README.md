# Game Realtime Chat Box (Template tự học)

## Thứ tự gõ code gợi ý
1. `server/index.js` — Viết sự kiện `join_game`, `send_message`, `disconnect`.
2. `client/src/modules/GameChat/useGameChat.js` — Viết custom hook kết nối Socket.IO.
3. `client/src/modules/GameChat/GameChatBox.jsx` — Hoàn thiện UI, chuyển kênh, xử lý phím `Enter`/`Esc` và `stopPropagation()`.
4. `client/src/modules/GameChat/GameChatBox.css` — Trang trí lại giao diện overlay theo phong cách game của bạn.
5. `client/src/App.jsx` — Kiểm tra tích hợp với điều khiển game (`WASD`).

## Cách chạy
Mở 2 terminal:

**Terminal 1 (Server):**
```bash
cd server
npm run dev
```

**Terminal 2 (Client):**
```bash
cd client
npm run dev
```

Sau đó mở 2 tab trình duyệt cùng địa chỉ Vite in ra (mặc định `http://localhost:5173`) để test chat realtime!
