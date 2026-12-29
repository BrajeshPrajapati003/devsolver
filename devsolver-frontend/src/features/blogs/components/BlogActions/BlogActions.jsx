
import { useEffect, useState } from "react";

import "./BlogActions.css";

import { voteOnPost, getMyVote } from "../../../../api/postApi";
import {
  toggleBookmark,
  getMyBookmarks
} from "../../../../api/bookmarkApi";

const BlogActions = ({
  postId,
  initialUpvotes = 0,
  initialDownvotes = 0,
}) => {

  const [myVote, setMyVote] = useState(null);
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [downvotes, setDownvotes] = useState(initialDownvotes);

  const [bookmarked, setBookmarked] = useState(false);
  const [voting, setVoting] = useState(false);

  // useEffect(() => {
  //   setUpvotes(initialUpvotes);
  //   setDownvotes(initialDownvotes);
  // }, [initialUpvotes, initialDownvotes]);

  useEffect(() => {
    const fetchMyVote = async () => {
      try {
        const response = await getMyVote(postId);
        setMyVote(response.data);
      } catch (error) {
        console.error("Failed to fetch vote:", error);
      }
    };

    if (postId) {
      fetchMyVote();
    }
  }, [postId]);

  useEffect(() => {
  const fetchBookmarks = async () => {
    try {
      const response = await getMyBookmarks({
        page: 0,
        size: 100,
      });

      const bookmarks = response.data.content || [];

      const isBookmarked = bookmarks.some(
        (bookmark) => bookmark.id === Number(postId)
      );

      setBookmarked(isBookmarked);

    } catch (error) {
      console.error("Failed to fetch bookmarks:", error);
    }
  };

  if (postId) {
    fetchBookmarks();
  }
}, [postId]);

  const handleVote = async (type) => {

    if (voting) return;

    setVoting(true);

    try {
      await voteOnPost(postId, type);

      if (myVote === type) {
        // Remove existing vote
        setMyVote(null);

        if (type === "UPVOTE") {
          setUpvotes((prev) => prev - 1);
        } else {
          setDownvotes((prev) => prev - 1);
        }

      } else {
        // Remove previous vote count if changing vote
        if (myVote === "UPVOTE") {
          setUpvotes((prev) => prev - 1);
        } else if (myVote === "DOWNVOTE") {
          setDownvotes((prev) => prev - 1);
        }

        // Add new vote count
        if (type === "UPVOTE") {
          setUpvotes((prev) => prev + 1);
        } else {
          setDownvotes((prev) => prev + 1);
        }

        setMyVote(type);
      }

    } catch (error) {
      console.error("Voting failed:", error);
      alert(error.response?.data?.message || "Unable to vote. Please try again.");
    } finally {
      setVoting(false);
    }
  };

  const handleBookmark = async () => {
  try {
    const response = await toggleBookmark(postId);

    const message = response.data;

    if (message === "Bookmarked!") {
      setBookmarked(true);
    } else if (message === "Bookmark removed!") {
      setBookmarked(false);
    }

  } catch (error) {
    console.error("Bookmark action failed:", error);

    alert(
      error.response?.data?.message ||
      "Unable to update bookmark. Please try again."
    );
  }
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
        className={myVote === "UPVOTE" ? "active" : ""}
        onClick={() => handleVote("UPVOTE")}
        disabled={voting}
      >
        ⬆️ {upvotes}
      </button>

      <button
        className={myVote === "DOWNVOTE" ? "active" : ""}
        onClick={() => handleVote("DOWNVOTE")}
        disabled={voting}
      >
        ⬇️ {downvotes}
      </button>

      <button
        className={bookmarked ? "active" : ""}
        onClick={handleBookmark}
      >
        🔖 {bookmarked ? "Saved" : "Bookmark"}
      </button>

      <button onClick={handleShare}>
        📤 Share
      </button>

    </div>
  );
};

export default BlogActions;
