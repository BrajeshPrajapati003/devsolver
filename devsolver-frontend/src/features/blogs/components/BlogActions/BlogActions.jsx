import { useState } from "react";

import "./BlogActions.css";

const BlogActions = ({
  initialLikes = 0,
}) => {

  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);

  const handleLike = () => {

    if (liked) {
      setLikes((prev) => prev - 1);
    } else {
      setLikes((prev) => prev + 1);
    }

    setLiked(!liked);

  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
  };

  const handleShare = async () => {

    const url = window.location.href;

    if (navigator.share) {

      try {

        await navigator.share({
          title: "DevSolver Blog",
          url,
        });

      } catch (err) {
        console.log(err);
      }

    } else {

      await navigator.clipboard.writeText(url);

      alert("Blog link copied to clipboard!");

    }

  };

  return (

    <div className="blog-actions">

      <button
        className={liked ? "active" : ""}
        onClick={handleLike}
      >
        ❤️ {likes}
      </button>

      <button
        className={bookmarked ? "active" : ""}
        onClick={handleBookmark}
      >
        🔖 {bookmarked ? "Saved" : "Bookmark"}
      </button>

      <button
        onClick={handleShare}
      >
        📤 Share
      </button>

    </div>

  );

};

export default BlogActions;