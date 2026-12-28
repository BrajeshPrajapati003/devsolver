
import "./BlogCard.css";

import { Card, Badge, Chip, Avatar } from "../../../../components/ui";

const BlogCard = ({
  title,
  excerpt,
  author,
  tags = [],
  likes,
  upvotes,
  comments,
  createdAt,
  trending,
  onClick,
}) => {
  return (
    <Card className="blog-card" onClick={onClick}>
      {trending && (
        <div className="blog-badge">
          <Badge text="🔥 Trending" />
        </div>
      )}

      <div className="blog-content">
        <h2 className="blog-title">{title}</h2>

        <p className="blog-excerpt">{excerpt}</p>

        <div className="blog-tags">
          {tags.map((tag) => (
            <Chip key={tag} label={tag} />
          ))}
        </div>
      </div>

      <div className="blog-divider"></div>

      <div className="blog-footer">
        <div className="blog-author">
          <Avatar name={author?.name || author?.username || "User"} />

          <div>
            <h4>{author?.name || "Unknown"}</h4>
            <span>@{author?.username || "unknown"}</span>
          </div>
        </div>

        <div className="blog-meta">
          {upvotes !== undefined ? (
            <span>⬆️ {upvotes}</span>
          ) : likes !== undefined ? (
            <span>❤️ {likes}</span>
          ) : null}

          {comments !== undefined && (
            <span>💬 {comments}</span>
          )}

          {createdAt && <span>🕒 {createdAt}</span>}
        </div>
      </div>
    </Card>
  );
};

export default BlogCard;