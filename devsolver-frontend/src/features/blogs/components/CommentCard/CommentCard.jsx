import "./CommentCard.css";

import { Avatar } from "../../../../components/ui";

const CommentCard = ({ comment }) => {
  return (
    <div className="comment-card">

      <div className="comment-header">

        <div className="comment-user">

          <Avatar
            name={comment.author.name}
          />

          <div>

            <strong>{comment.author.name}</strong>

            <p>@{comment.author.username}</p>

          </div>

        </div>

        <span>{comment.createdAt}</span>

      </div>

      <p className="comment-content">
        {comment.content}
      </p>

      <div className="comment-footer">

        <button>
          👍 {comment.likes}
        </button>

      </div>

    </div>
  );
};

export default CommentCard;