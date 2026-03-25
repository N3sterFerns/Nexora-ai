import React, { useEffect, useRef, useState } from "react";
import { IconAttach, IconSend } from "../utils/icons";
import { useChat } from "../hooks/useChat";
import { useSelector } from "react-redux";

const SearchInput = ({socketId}) => {
  const { handleSendMessage } = useChat();
  const currentChatId = useSelector((state) => state.chat.currentChatId);
  const [activeMode, setActiveMode] = useState("");
  const textareaRef = useRef(null);
  const [chatInput, setChatInput] = useState("");

  // auto-resize textarea
  const handleInput = (e) => {
    setChatInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  };

  
  const sendMessage = () => {
    if (!chatInput.trim()) return;
    setChatInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    
    handleSendMessage({ message: chatInput, chatId: currentChatId || null, mode: activeMode, socketId: socketId });
  };
  
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };
  

  return (
    <div className="input-section">
      <div className="input-outer">
        <div className="input-glow" />
        <div className="input-floating">
          <div className="input-modes">
            {[{ id: "web", label: "Web Search", color: "purple" }, { id: "deep", label: "Deep Search", color: "cyan" }].map(
              (m) => (
                <button
                  key={m.id}
                  className={`mode-btn mode-btn--${m.color}${activeMode === m.id ? " mode-btn--active" : ""}`}
                  onClick={() => setActiveMode(m.id)}
                >
                  {m.label}
                </button>
              ),
            )}
          </div>
          <div className="input-row">
            <button className="attach-btn" title="Attach file">
              <IconAttach />
            </button>
            <textarea
              ref={textareaRef}
              className="chat-textarea"
              placeholder="Ask Anything"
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
  );
};

export default SearchInput;
