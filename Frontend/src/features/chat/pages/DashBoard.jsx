import React, { useEffect } from "react";
import { useChat } from "../hooks/useChat";
import { useState } from "react";
import { useRef } from "react";
import "../styles/dashboard.scss";
import "../styles/loadingAnimations.scss";

import CodeBlock from "../components/CodeBlock.jsx";
import { useDispatch, useSelector } from "react-redux";
import MarkDownRenderer from "../components/MarkDownRenderer.jsx";
import Sidebar from "../components/Sidebar.jsx";
import DashBoardHeader from "../components/DashBoardHeader.jsx";
import AiMessage from "../components/AiMessage.jsx";
import UserMessage from "../components/UserMessage.jsx";
import SearchInput from "../components/SearchInput.jsx";
import { updateMessage } from "../chat.slice.js";

const DashBoard = () => {
  const { handleGetChats, initilizeSocketConnection} = useChat();
  let socket = useRef();
  const [socketCurrId, setsocketCurrId] = useState("");
  const chats = useSelector((state) => state.chat.chats);
  const currentChatId = useSelector((state) => state.chat.currentChatId);
  const loading = useSelector((state) => state.chat.loading);
  const userId = useSelector((state) => state.auth.user._id);


  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const messagesRef = useRef(null);
  const dispatch = useDispatch()

  useEffect(() => {
    socket.current = initilizeSocketConnection(userId);

    if (!socket.current) return;

    socket.current.on("connect", () => {
      console.log("Connected to socket.io server", socket.current.id);
      setsocketCurrId(socket.current.id);
    });

    socket.current.on("ai_chunk", ({chatId, content})=>{
      console.log("🟢 FRONTEND RECEIVED:", content);
      dispatch(updateMessage({chatId, append:true, content}))
    })
    socket.current.on("ai_done", ({chatId})=>{
      dispatch(updateMessage({chatId, done:true}))
      console.log("🟢 FRONTEND done:", chatId);
    })



    handleGetChats();

    return () => {
      socket.current.disconnect();
    };
  }, []);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [chats[currentChatId]?.messages]);

  return (
    <div className="aether-root">
      {/* Mobile overlay */}
      <div
        className={`mobile-overlay${sidebarOpen ? " mobile-overlay--active" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ── Sidebar ── */}
      {loading ? (
        <div className="sidebar-skeleton">
          <div>
            {[...Array(5)].map((_, i) => (
              <div key={i} className="skeleton-item" />
            ))}
          </div>
          <div className="skeleton-profile">
            <div className="profile-circle"></div>
            <div className="skeleton-item" />
          </div>
        </div>
      ) : (
        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />
      )}

      {loading ? (
        <div className="chat-skeleton">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`skeleton-message ${i % 2 === 0 ? "ai" : "user"}`}
            />
          ))}
          <div className="search-skeleton"></div>
        </div>
      ) : (
        <main className="chat-main">
          {/* Header */}
          <DashBoardHeader
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
          />

          {/* Messages */}
          <div className="messages-area" ref={messagesRef}>
            {chats[currentChatId]?.messages?.map((msg) =>
              msg.role === "ai" ? (
                <AiMessage key={msg._id} msg={msg} />
              ) : (
                <UserMessage key={msg._id} msg={msg} />
              ),
            )}
          </div>

          {/* Input */}
          <SearchInput socketId={socketCurrId} />
        </main>
      )}
    </div>
  );
};

export default DashBoard;
