
import React, { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hey there, I'm Fitmax — ask me about your growth plan, calories, or sleep schedule." },
  ]);
  const [input, setInput] = useState("");


  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = { from: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input.trim() }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { from: "bot", text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { from: "bot", text: "Sorry, I couldn't connect to the server." }]);
    }
  };

  return (
    <section className="page-panel chat-panel">
      <div className="section-header">
        <span className="eyebrow">Chat</span>
        <h2>Ask Fitmax for fitness guidance in seconds.</h2>
        <p className="page-copy">
          Use the chat experience to get practical recommendations for calories, workouts, rest, and weekly planning.
        </p>
      </div>

      <div className="chat-window">
        {messages.map((message, index) => (
          <div key={index} className={`chat-message ${message.from}`}>
            <span>{message.text}</span>
          </div>
        ))}
      </div>

      <div className="chat-actions">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Fitmax about your next workout or meal plan"
          className="field-input"
        />
        <button className="btn-primary" onClick={handleSend}>
          Send
        </button>
      </div>
    </section>
  );
}
