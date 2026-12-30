
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./CreateBlogForm.css";

import Input from "../../../../components/ui/Input/Input";
import Button from "../../../../components/ui/Button/Button";

import MarkdownEditor from "../MarkdownEditor/MarkdownEditor";
import TagInput from "../TagInput/TagInput";
import EditorToolbar from "../EditorToolbar/EditorToolbar";
import AITools from "../AITools/AITools";

import { createPost, getPostById, updatePost } from "../../../../api/postApi";

const CreateBlogForm = ({ postId }) => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [tags, setTags] = useState([]);
  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
  if (!postId) return;

  const fetchPost = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getPostById(postId);
      const post = response.data;

      setTitle(post.title || "");
      setContent(post.content || "");
      setTags(post.tags || []);
    } catch (err) {
      console.error("Failed to load post:", err);
      setError("Unable to load blog for editing.");
    } finally {
      setLoading(false);
    }
  };

  fetchPost();
}, [postId]);

  const handleToolbarAction = (action) => {
    switch (action) {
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
        setContent((prev) => prev + "\n```java\n// code here\n```\n");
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

  const handlePublish = async () => {
    setError("");

    if (!title.trim()) {
      setError("Please enter a blog title.");
      return;
    }

    if (!content.trim()) {
      setError("Please enter blog content.");
      return;
    }

    try {
      setLoading(true);

    let response;

    const postData = {
      title: title.trim(),
      content: content.trim(),
      tags,
    };

    if (postId) {
      response = await updatePost(postId, postData);
    } else {
      response = await createPost(postData);
    }

navigate(`/blogs/${response.data.id}`);
    } catch (err) {
      console.error("Failed to publish blog:", err);

      setError(
        err.response?.data?.message ||
        "Unable to publish your blog. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="create-blog">
      <div className="container">
        <h1>{postId ? "Edit Blog" : "Create New Blog"}</h1>

        <Input
          label="Title"
          placeholder="Enter blog title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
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

        {error && (
          <p className="create-blog-error">{error}</p>
        )}

        <div className="blog-actions">
          <Button
            text="Save Draft"
            variant="outline"
            onClick={() => setError("Draft saving is not implemented yet.")}
          />

          <Button
            text={
              loading
                ? (postId ? "Saving Changes..." : "Publishing...")
                : (postId ? "Update Blog" : "Publish Blog")
            }
            onClick={handlePublish}
            disabled={loading}
          />
        </div>
      </div>
    </section>
  );
};

export default CreateBlogForm;
