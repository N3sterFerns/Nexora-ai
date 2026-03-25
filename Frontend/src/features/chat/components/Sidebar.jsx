import React, { useState } from "react";
import { IconAether,IconAttach, IconDownload, IconLightning, IconMenu, IconPlus, IconSend, IconSettings, IconShare } from "../utils/icons.jsx";
import { useSelector, useDispatch } from "react-redux";
import { setCurrentChatId } from "../chat.slice";
import "../styles/dashboard.scss"
import { useChat } from "../hooks/useChat.js";



const Sidebar = ({sidebarOpen, setSidebarOpen,collapsed, setCollapsed}) => {
    const dispatch = useDispatch();
    const chats = useSelector((state)=> state.chat.chats)
    const { handleOpenChat } = useChat();

    const openChat = (chatId)=>{
        handleOpenChat(chatId, chats)
    }

    const createNewChat = () => {
        dispatch(setCurrentChatId(null));
        setSidebarOpen(false);
    }
  return (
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
        <span className="sidebar__title">Nexora</span>
      </div>

      <div className="sidebar__new-chat">
        <button onClick={createNewChat}>
          <IconPlus /> New Chat
        </button>
      </div>

      <div className="sidebar__history">
        <div className="sidebar__section-label">Recent Chats History</div>
        {Object.values(chats)?.map((item) => (
          <button
            onClick={() => openChat(item._id)}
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
  );
};

export default Sidebar;
