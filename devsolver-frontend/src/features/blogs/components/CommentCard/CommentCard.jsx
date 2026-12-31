
import { useContext } from "react";

import "./CommentCard.css";

import { Avatar } from "../../../../components/ui";
import { AuthContext } from "../../../../context/AuthContext";

const CommentCard = ({ comment, onDelete }) => {

  const { user } = useContext(AuthContext);

  const isOwner = user?.username === comment.author;

  const formattedDate = comment.createdAt
    ? new Date(comment.createdAt).toLocaleString()
    : "";

  return (
    <div className="comment-card">

      <div className="comment-header">

        <div className="comment-user">

          <Avatar name={comment.author} />

          <div>
            <strong>{comment.author}</strong>
            <p>@{comment.author}</p>
          </div>

        </div>

        <span>{formattedDate}</span>

      </div>

      <p className="comment-content">
        {comment.content}
      </p>

      {isOwner && (
        <div className="comment-footer">
          <button
            className="delete-comment-btn"
            onClick={() => onDelete(comment.id)}
          >
            Delete
          </button>
        </div>
      )}

    </div>
  );
};

export default CommentCard;
