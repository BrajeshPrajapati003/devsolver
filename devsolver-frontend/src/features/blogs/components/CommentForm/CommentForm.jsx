
import { useContext, useState } from "react";

import "./CommentForm.css";

import Button from "../../../../components/ui/Button/Button";
import { AuthContext } from "../../../../context/AuthContext";
import { createComment } from "../../../../api/commentApi";

const CommentForm = ({ postId, onCommentAdded }) => {

  const { user } = useContext(AuthContext);

  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setError("Please log in to post a comment.");
      return;
    }

    if (!comment.trim()) {
      setError("Comment cannot be empty.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await createComment(postId, comment.trim());

      setComment("");
      onCommentAdded();

    } catch (err) {
      console.error("Failed to post comment:", err);
      setError(
        err.response?.data?.message || "Unable to post comment."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="comment-form"
      onSubmit={handleSubmit}
    >

      <textarea
        placeholder={
          user
            ? "Write a comment..."
            : "Log in to write a comment..."
        }
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        maxLength={1000}
        disabled={!user || loading}
      />

      {error && <p className="comment-error">{error}</p>}

      <Button
        text={loading ? "Posting..." : "Post Comment"}
        type="submit"
        disabled={!user || loading}
      />

    </form>
  );
};

export default CommentForm;
