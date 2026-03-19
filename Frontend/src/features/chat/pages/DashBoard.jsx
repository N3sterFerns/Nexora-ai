import React, { useEffect } from "react";
import { useChat } from "../hooks/useChat";
import { useState } from "react";
import { useRef } from "react";
import "../styles/dashboard.scss"
import { IconAether,IconAttach, IconDownload, IconLightning, IconMenu, IconPlus, IconSend, IconSettings, IconShare } from "../utils/icons.jsx";
import CodeBlock from "../components/CodeBlock.jsx";
import { useSelector } from "react-redux";

const HISTORY = [
  { id: 1, title: "Quantum Computing Logic", meta: "Active_Node_01", active: true },
  { id: 2, title: "React Architecture Review", meta: "Stored_60m_ago", active: false },
  { id: 3, title: "Brand Identity Palette",   meta: "Archive_Yest",  active: false },
];

const INITIAL_MESSAGES = [
  {
    id: 1, role: "ai",
    content: "Hello! I've processed your request regarding quantum computing architectures. To implement a basic Grover's search algorithm, we should focus on the oracle and the diffusion operator. How would you like to proceed?",
    meta: ["Latency: 42ms", "Status: 200_OK"],
  },
  {
    id: 2, role: "user",
    content: "That sounds great. Could you provide a Python snippet using Qiskit that demonstrates the oracle part specifically? Let's assume a search space of 4 qubits.",
  },
  {
    id: 3, role: "ai",
    content: "Certainly! Here is a clean implementation of a phase oracle for the state |1111⟩ using a Multi-Controlled Z gate:",
    code: `from qiskit import QuantumCircuit\n\n# 4-qubit Oracle for |1111>\noracle_qc = QuantumCircuit(4)\noracle_qc.h(3)\noracle_qc.mct([0, 1, 2], 3)  # Multi-controlled Toffoli\noracle_qc.h(3)\n\nprint(oracle_qc.draw())`,
    postContent: "This will flip the phase of the target state specifically. Do you want me to explain the H-gate sandwich?",
    meta: ["Tokens: 128", "Status: 200_OK"],
  },
];




const DashBoard = () => {
  const { initilizeSocketConnection, handleSendMessage, handleGetChats, handleOpenChat } = useChat();
  const chats = useSelector((state)=> state.chat.chats)
  const currentChatId = useSelector((state)=> state.chat.currentChatId)

  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [chatInput, setChatInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [activeMode, setActiveMode] = useState("deep");
  const textareaRef = useRef(null);
  const messagesRef = useRef(null);

  // auto-resize textarea
  const handleInput = (e) => {
    setChatInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  };

  // scroll to bottom on new message
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    setChatInput("");
    handleSendMessage({message: chatInput, chatId: currentChatId})
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };


  const openChat = (chatId)=>{
    handleOpenChat(chatId)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };



  useEffect(() => {
    initilizeSocketConnection();
    handleGetChats()
  }, []);

  return (
    <div className="aether-root">

      {/* Mobile overlay */}
      <div
        className={`mobile-overlay${sidebarOpen ? " mobile-overlay--active" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ── Sidebar ── */}
      <aside
        className={`sidebar${collapsed ? " sidebar--collapsed" : ""}${sidebarOpen ? " sidebar--mobile-open" : ""}`}
      >
        <div className="sidebar__header">
          <div className="sidebar__logo-wrap">
            <div className="logo-glow" />
            <div className="sidebar__logo-icon">
              <IconAether />
            </div>
          </div>
          <span className="sidebar__title">Aether</span>
        </div>

        <div className="sidebar__new-chat">
          <button>
            <IconPlus /> New Chat
          </button>
        </div>

        <div className="sidebar__history">
          <div className="sidebar__section-label">Recent Chats History</div>
          {Object.values(chats)?.map((item) => (
            <button
            onClick={()=>openChat(item._id)}
              key={item._id}
              className={`chat-item${item.active ? " chat-item--active" : ""}`}
            >
              <span className="chat-item__title">{item.title}</span>
            </button>
          ))}
        </div>

        <div className="sidebar__collapse-btn-wrap">
          <button
            className="icon-btn"
            onClick={() => {
              setCollapsed(true);
              setSidebarOpen(false);
            }}
            title="Collapse"
          >
            <span className="material-symbols-outlined">
              keyboard_double_arrow_left
            </span>
          </button>
        </div>

        <div className="sidebar__user">
          <div className="user-card">
            <div className="user-avatar">JD</div>
            <div className="user-info">
              <div className="user-name">Julian Draxler</div>
              <div className="user-level">Level_9_Operator</div>
            </div>
            <IconSettings />
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="chat-main">
        {/* Header */}
        <header className="chat-header">
          <div className="chat-header__left">
            <button
              className="mobile-menu-btn"
              onClick={() => {
                setCollapsed(false);
                setSidebarOpen(true);
              }}
            >
              <IconMenu />
            </button>
            {collapsed && (
              <button
                className="icon-btn"
                onClick={() => setCollapsed(false)}
                title="Expand sidebar"
                style={{ display: "flex" }}
              >
                <span className="material-symbols-outlined">
                  keyboard_double_arrow_right
                </span>
              </button>
            )}
            <div className="chat-header__meta">
              <h2>Quantum Computing Logic</h2>
              <div className="chat-header__status">
                <span className="dot" />
                <span>Current</span>
              </div>
            </div>
          </div>
          <div className="chat-header__actions">
            <button className="header-btn">
              <IconShare />
            </button>
            <button className="header-btn header-btn--pink">
              <IconDownload />
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="messages-area" ref={messagesRef}>
          {chats[currentChatId]?.messages?.map((msg) =>
            msg.role === "ai" ? (
              <div key={msg._id} className="message-row">
                <div className="ai-avatar">
                  <div className="ai-avatar__overlay" />
                  <IconLightning />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="ai-bubble">
                    <div className="ai-bubble__author">Aether_Assistant</div>
                    <p className="bubble-text">{msg.content}</p>
                    {/* {msg.code && <CodeBlock code={msg.code} />} */}
                  </div>
                </div>
              </div>
            ) : (
              <div key={msg._id} className="message-row message-row--user">
                <div className="user-avatar-msg">JD</div>
                <div className="user-msg-wrap">
                  <div className="user-bubble">
                    <p className="bubble-text">{msg.content}</p>
                  </div>
                </div>
              </div>
            ),
          )}
        </div>

        {/* Input */}
        <div className="input-section">
          <div className="input-outer">
            <div className="input-glow" />
            <div className="input-floating">
              <div className="input-modes">
                {[
                  { id: "deep", label: "Deep_Search", color: "purple" },
                ].map((m) => (
                  <button
                    key={m.id}
                    className={`mode-btn mode-btn--${m.color}${activeMode === m.id ? " mode-btn--active" : ""}`}
                    onClick={() => setActiveMode(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <div className="input-row">
                <button className="attach-btn" title="Attach file">
                  <IconAttach />
                </button>
                <textarea
                  ref={textareaRef}
                  className="chat-textarea"
                  placeholder="Execute command or ask Aether..."
                  value={chatInput}
                  onChange={handleInput}
                  onKeyDown={handleKeyDown}
                  rows={1}
                />
                <button className="send-btn" onClick={sendMessage} title="Send">
                  <div className="send-btn__glow" />
                  <div className="send-btn__inner">
                    <IconSend />
                  </div>
                </button>
              </div>
              <div className="input-divider" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashBoard;
