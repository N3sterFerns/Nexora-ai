import React from "react";
import { IconLightning } from "../utils/icons";
import MarkDownRenderer from "./MarkDownRenderer";

const AiMessage = ({ msg }) => {
  return (
    <div key={msg._id} className="message-row">
      <div className="ai-avatar">
        <div className="ai-avatar__overlay" />
        <IconLightning />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          className={`ai-bubble ${msg.isThinking ? "ai-bubble--thinking" : ""}`}
        >
          <div className="ai-bubble__author">Nexora</div>
          <div className="bubble-text">
            <MarkDownRenderer content={msg.content || ""} />
            {msg.isThinking &&
              <div className="analyze-con">
                <p className="analyze-ai-title">Analyzing...</p>
              </div>}
            
            
          </div>
          {/* {msg.code && <CodeBlock code={msg.code} />} */}
        </div>
      </div>
    </div>
  );
};

export default AiMessage;
