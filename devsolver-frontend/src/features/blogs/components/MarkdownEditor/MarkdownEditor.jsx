import "./MarkdownEditor.css";

const MarkdownEditor = ({
  value,
  onChange,
}) => {
  return (
    <div className="markdown-editor">

      <label>Content</label>

      <textarea
        placeholder="Start writing your blog here..."
        value={value}
        onChange={onChange}
      />

      <div className="editor-footer">

        <span>
          Supports Markdown formatting.
        </span>

        <span>
          {value.length} characters
        </span>

      </div>

    </div>
  );
};

export default MarkdownEditor;