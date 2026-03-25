import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import "../styles/markdown.scss";
import CodeBlock from "./CodeBlock";

const MarkDownRenderer = ({ content }) => {
  const safeContent = typeof content === "string" ? content : "";

  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre({ children }) {
            const codeElement = children;

            if (!codeElement || !codeElement.props) return null;

            const code = codeElement.props.children || "";
            const className = codeElement.props.className || "";
            const language = className.replace("language-", "");

            return <CodeBlock code={String(code).replace(/\n$/, "")} language={language || null} />;
          },

          code({ inline, children }) {
            if (inline) {
              return <code className="inline-code">{children}</code>;
            }

            return <code>{children}</code>; // children contains only this block's code
          },
        }}
      >
        {safeContent}
      </ReactMarkdown>
    </div>
  );
};

export default MarkDownRenderer;
