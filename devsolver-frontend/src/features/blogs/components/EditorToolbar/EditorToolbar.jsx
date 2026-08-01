import "./EditorToolbar.css";

const EditorToolbar = ({ onAction }) => {
  const tools = [
    { label: "B", action: "bold", title: "Bold" },
    { label: "I", action: "italic", title: "Italic" },
    { label: "H1", action: "h1", title: "Heading 1" },
    { label: "H2", action: "h2", title: "Heading 2" },
    { label: "</>", action: "code", title: "Code Block" },
    { label: "\"", action: "quote", title: "Quote" },
    { label: "•", action: "ul", title: "Bullet List" },
    { label: "1.", action: "ol", title: "Numbered List" },
    { label: "🔗", action: "link", title: "Link" },
  ];

  return (
    <div className="editor-toolbar">
      {tools.map((tool) => (
        <button
          key={tool.action}
          type="button"
          title={tool.title}
          onClick={() => onAction(tool.action)}
        >
          {tool.label}
        </button>
      ))}
    </div>
  );
};

export default EditorToolbar;