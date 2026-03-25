import React from "react";
import MarkDownRenderer from "./MarkDownRenderer";

const UserMessage = ({ msg }) => {
  return (
    <div key={msg._id} className="message-row message-row--user">
      <div className="user-avatar-msg">JD</div>
      <div className="user-msg-wrap">
        <div className="user-bubble">
          <div className="bubble-text"><MarkDownRenderer content={msg.content} /></div>
        </div>
      </div>
    </div>
  );
};

export default UserMessage;
