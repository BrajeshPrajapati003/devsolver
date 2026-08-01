import { useState } from "react";
import "./TagInput.css";

const TagInput = ({
  tags = [],
  onChange,
  maxTags = 5,
}) => {
  const [input, setInput] = useState("");

  const addTag = () => {
    const value = input.trim();

    if (
      value &&
      !tags.includes(value) &&
      tags.length < maxTags
    ) {
      onChange([...tags, value]);
    }

    setInput("");
  };

  const removeTag = (tagToRemove) => {
    onChange(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <div className="tag-input">

      <label>Tags</label>

      <div className="tag-container">

        {tags.map((tag) => (
          <div className="tag-item" key={tag}>
            <span>{tag}</span>

            <button
              type="button"
              onClick={() => removeTag(tag)}
            >
              ×
            </button>

          </div>
        ))}

        {tags.length < maxTags && (
          <input
            type="text"
            placeholder="Type a tag..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        )}

      </div>

      <small>
        Press Enter or comma to add tags ({tags.length}/{maxTags})
      </small>

    </div>
  );
};

export default TagInput;