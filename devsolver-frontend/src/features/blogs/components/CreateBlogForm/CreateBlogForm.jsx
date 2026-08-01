import { useState } from "react";

import "./CreateBlogForm.css";

import Input from "../../../../components/ui/Input/Input";
import Button from "../../../../components/ui/Button/Button";

import MarkdownEditor from "../MarkdownEditor/MarkdownEditor";
import TagInput from "../TagInput/TagInput";
import EditorToolbar from "../EditorToolbar/EditorToolbar";
import AITools from "../AITools/AITools";

const CreateBlogForm = () => {
  const [tags, setTags] = useState([]);

  const [content, setContent] = useState("");

  const handleToolbarAction = (action) => {

  switch(action){

    case "bold":
      setContent((prev) => prev + "**bold text**");
      break;

    case "italic":
      setContent((prev) => prev + "*italic text*");
      break;

    case "h1":
      setContent((prev) => prev + "\n# Heading 1\n");
      break;

    case "h2":
      setContent((prev) => prev + "\n## Heading 2\n");
      break;

    case "code":
      setContent((prev) =>
        prev + "\n```java\n// code here\n```\n"
      );
      break;

    case "quote":
      setContent((prev) => prev + "\n> Quote\n");
      break;

    case "ul":
      setContent((prev) => prev + "\n- List Item");
      break;

    case "ol":
      setContent((prev) => prev + "\n1. List Item");
      break;

    case "link":
      setContent((prev) => prev + "[Link](https://)");
      break;

    default:
      break;
  }

};

  return (
    <section className="create-blog">

      <div className="container">

        <h1>Create New Blog</h1>

        <Input
          label="Title"
          placeholder="Enter blog title..."
        />

        <TagInput
          tags={tags}
          onChange={setTags}
        />

        <EditorToolbar onAction={handleToolbarAction} />

        <MarkdownEditor
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <AITools />

        <div className="blog-actions">

          <Button
            text="Save Draft"
            variant="outline"
          />

          <Button
            text="Publish Blog"
          />

        </div>

      </div>

    </section>
  );
};

export default CreateBlogForm;