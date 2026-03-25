import React from 'react'
import {  IconDownload, IconMenu, IconShare } from "../utils/icons.jsx";
import { useSelector } from 'react-redux';


const DashBoardHeader = ({setSidebarOpen,collapsed, setCollapsed}) => {
    const currentChatId = useSelector((state)=> state.chat.currentChatId)
    const title = useSelector((state)=> state.chat.chats[currentChatId]?.title)

    const formattedTitle = title?.replaceAll('"', "")
  return (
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
              <h2>{formattedTitle || "Chat"}</h2>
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
  )
}

export default DashBoardHeader