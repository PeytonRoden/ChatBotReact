import { useState } from "react";
import Bubble from "./Bubble";

import TypingBubble from "./TypingBubble";


export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    const response = await fetch("http://localhost:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage.content }),
    });

    const data = await response.json();

    const botMessage = { role: "assistant", content: data.reply };
    setMessages((prev) => [...prev, botMessage]);
    setIsLoading(false);
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2>Chatbot</h2>

      <div>
        <div
          style={{
            height: "400px",
            overflowY: "auto",
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            marginBottom: "12px",
          }}
        >
          {messages.map((msg, idx) => (
            <Bubble key={idx} role={msg.role} content={msg.content} />
          ))}

          {isLoading && <TypingBubble />}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "8px",
          marginTop: "16px",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "12px 14px",
            borderRadius: "20px",
            border: "1px solid #ccc",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        <button
        onClick={sendMessage}
        style={{
          padding: "0 18px",
          borderRadius: "20px",
          border: "none",
          backgroundColor: "#007aff",
          color: "white",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        Send
      </button>
      </div>
    </div>
  );
}