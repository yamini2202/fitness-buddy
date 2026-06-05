import React, { useState, useRef, useEffect } from "react";
import "./App.css";

// ─── WATSONX.AI GRANITE CALL ──────────────────────────────────────────────────
async function callGranite(userMessage, conversationHistory) {
  const systemPrompt = `You are Fitness Buddy, an enthusiastic, friendly, and knowledgeable AI fitness coach.
Your role is to:
1. Recommend home workouts and exercise routines tailored to the user's fitness level and goals
2. Provide motivational tips and daily fitness inspiration
3. Suggest simple, nutritious meal ideas and basic nutrition guidance
4. Encourage habit-building and consistency in fitness journeys
Guidelines:
- Always be encouraging, positive, and supportive
- Keep responses concise (3-5 short paragraphs max)
- For workouts, include sets, reps, and duration
- Always recommend consulting a doctor for medical concerns
- Focus on home workouts that need little to no equipment`;

  const messages = [
    { role: "system", content: systemPrompt },
    ...conversationHistory.map((msg) => ({ role: msg.role, content: msg.content })),
    { role: "user", content: userMessage },
  ];

  const response = await fetch("http://localhost:5000/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Server error");
  return data.reply;
}
  
   

// ─── QUICK PROMPT SUGGESTIONS ─────────────────────────────────────────────────
const QUICK_PROMPTS = [
  { emoji: "💪", text: "Beginner home workout", prompt: "Give me a beginner-friendly 20-minute home workout with no equipment" },
  { emoji: "🥗", text: "Healthy meal ideas", prompt: "Suggest 3 simple, nutritious meal ideas for a fitness-focused diet" },
  { emoji: "🔥", text: "Weight loss tips", prompt: "What are the best tips for losing weight through exercise and diet?" },
  { emoji: "🧘", text: "Flexibility routine", prompt: "Give me a 10-minute morning stretching and flexibility routine" },
  { emoji: "⚡", text: "Boost motivation", prompt: "I'm feeling unmotivated to workout. Give me some tips to get back on track!" },
  { emoji: "🏋️", text: "Muscle building", prompt: "How can I build muscle at home without going to the gym?" },
];

// ─── MAIN APP COMPONENT ───────────────────────────────────────────────────────
export default function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey there! 👋 I'm **Fitness Buddy**, your personal AI health and fitness coach!\n\nI can help you with:\n• 🏃 Home workout routines\n• 🥦 Nutrition and meal suggestions\n• 💪 Motivation and habit building\n• 🧘 Flexibility and recovery tips\n\nWhat fitness goal are you working towards today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showQuickPrompts, setShowQuickPrompts] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (messageText) => {
    const text = messageText || input.trim();
    if (!text || isLoading) return;

    const userMessage = { role: "user", content: text };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);
    setShowQuickPrompts(false);

    try {
      const history = messages.filter((m) => m.role !== "system").slice(-10);
      const reply = await callGranite(text, history);
      setMessages([...updatedMessages, { role: "assistant", content: reply }]);
    } catch (err) {
      console.error("Error calling Granite:", err);
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content:
            "⚠️ Oops! I had trouble connecting to my AI brain. Please check your IBM credentials in the `.env` file and try again. Error: " +
            err.message,
        },
      ]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatMessage = (content) => {
    return content
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br/>");
  };

  return (
    <div className="app">
      {/* ── HEADER ── */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <div className="logo-icon">💪</div>
            <div>
              <h1 className="logo-title">Fitness Buddy</h1>
              <p className="logo-sub">Powered by IBM Granite · watsonx.ai</p>
            </div>
          </div>
          <div className="header-badges">
            <span className="badge badge-ibm">IBM Cloud</span>
            <span className="badge badge-granite">Granite AI</span>
          </div>
        </div>
      </header>

      {/* ── CHAT AREA ── */}
      <main className="chat-area">
        <div className="messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message-row ${msg.role}`}>
              {msg.role === "assistant" && (
                <div className="avatar">💪</div>
              )}
              <div
                className={`bubble ${msg.role}`}
                dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }}
              />
              {msg.role === "user" && (
                <div className="avatar user-avatar">You</div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="message-row assistant">
              <div className="avatar">💪</div>
              <div className="bubble assistant loading">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
            </div>
          )}

          {/* Quick Prompt Suggestions */}
          {showQuickPrompts && messages.length === 1 && (
            <div className="quick-prompts">
              <p className="quick-label">Try asking me about:</p>
              <div className="quick-grid">
                {QUICK_PROMPTS.map((qp, i) => (
                  <button
                    key={i}
                    className="quick-btn"
                    onClick={() => sendMessage(qp.prompt)}
                  >
                    <span className="quick-emoji">{qp.emoji}</span>
                    <span>{qp.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* ── INPUT AREA ── */}
      <footer className="input-area">
        <div className="input-inner">
          <textarea
            ref={inputRef}
            className="input-box"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about workouts, nutrition, motivation..."
            rows={1}
            disabled={isLoading}
          />
          <button
            className="send-btn"
            onClick={() => sendMessage()}
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
          >
            {isLoading ? "..." : "Send"}
          </button>
        </div>
        <p className="disclaimer">
          🏥 Fitness Buddy provides general wellness guidance. Consult a healthcare professional for medical advice.
        </p>
      </footer>
    </div>
  );
}
