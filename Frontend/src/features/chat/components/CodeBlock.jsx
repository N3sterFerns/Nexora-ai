import React from 'react'
import { useState } from 'react';

const CodeBlock = ({code}) => {
  const [copied, setCopied] = useState(false);
  
    const highlighted = code
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/(from|import)/g, '<span class="kw">$1</span>')
      .replace(/(print)/g, '<span class="fn">$1</span>')
      .replace(/(#[^\n]*)/g, '<span class="cm">$1</span>');
  
    const handleCopy = () => {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    };
  
    return (
      <div className="code-block">
        <button className="code-block__copy" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy_Hex"}
        </button>
        <pre dangerouslySetInnerHTML={{ __html: highlighted }} />
      </div>
    );
}

export default CodeBlock