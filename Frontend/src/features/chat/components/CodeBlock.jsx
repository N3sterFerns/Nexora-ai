import React, { useEffect } from 'react'
import { useState } from 'react';
import hljs from "highlight.js";
import "highlight.js/styles/github.css";


const CodeBlock = ({code, language="en"}) => {
   const [copied, setCopied] = useState(false);
  const [highlighted, setHighlighted] = useState("");

  useEffect(() => {
    try {
      if (language) {
        const result = hljs.highlight(code, { language });
        setHighlighted(result.value);
      } else {
        const result = hljs.highlightAuto(code);
        setHighlighted(result.value);
      }
    } catch {
      setHighlighted(code);
    }
  }, [code, language]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="code-block">
      <div className="code-header">
        <span className="code-lang">{language || "code"}</span>
        <button className="code-copy" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <pre>
        <code dangerouslySetInnerHTML={{ __html: highlighted }} />
      </pre>
    </div>
  );
}

export default CodeBlock