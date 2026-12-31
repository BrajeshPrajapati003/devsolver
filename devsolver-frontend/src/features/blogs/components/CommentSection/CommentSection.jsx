
import { useEffect, useState } from "react";

import "./CommentSection.css";

import { getComments, deleteComment } from "../../../../api/commentApi";

import CommentCard from "../CommentCard/CommentCard";
import CommentForm from "../CommentForm/CommentForm";

const CommentSection = ({ postId }) => {

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchComments = async () => {
    try {
      const response = await getComments(postId);
      setComments(response.data.content || []);
      setError("");
    } catch (err) {
      console.error("Failed to fetch comments:", err);
      setError("Unable to load comments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  if (!postId) return;

  let isMounted = true;

  getComments(postId)
    .then((response) => {
      if (isMounted) {
        setComments(response.data.content || []);
        setError("");
      }
    })
    .catch((err) => {
      console.error("Failed to fetch comments:", err);

      if (isMounted) {
        setError("Unable to load comments.");
      }
    })
    .finally(() => {
      if (isMounted) {
        setLoading(false);
      }
    });

  return () => {
    isMounted = false;
  };
}, [postId]);

  const handleCommentAdded = () => {
    fetchComments();
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await deleteComment(postId, commentId);
      setComments((prev) =>
        prev.filter((comment) => comment.id !== commentId)
      );
    } catch (err) {
      console.error("Failed to delete comment:", err);
      alert(err.response?.data?.message || "Unable to delete comment.");
    }
  };

  return (
    <section className="comment-section">

      <h2>Comments ({comments.length})</h2>

      <CommentForm
        postId={postId}
        onCommentAdded={handleCommentAdded}
      />

      {loading && <p>Loading comments...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="comments-list">

          {comments.length === 0 ? (
            <p>No comments yet. Be the first to comment!</p>
          ) : (
            comments.map((comment) => (
              <CommentCard
                key={comment.id}
                comment={comment}
                onDelete={handleDeleteComment}
              />
            ))
          )}

        </div>
      )}

    </section>
  );
};

export default CommentSection;
