
import "./SavedBlogs.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getMyBookmarks } from "../../../../api/bookmarkApi";
import BlogCard from "../../../blogs/components/BlogCard/BlogCard";

const SavedBlogs = () => {
  const navigate = useNavigate();

  const [savedBlogs, setSavedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSavedBlogs = async () => {
      try {
        const response = await getMyBookmarks();
        setSavedBlogs(response.data.content || []);
      } catch (err) {
        console.error("Failed to fetch saved blogs:", err);
        setError("Unable to load your saved blogs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchSavedBlogs();
  }, []);

  if (loading) {
    return <section className="saved-blogs">Loading saved blogs...</section>;
  }

  if (error) {
    return <section className="saved-blogs">{error}</section>;
  }

  return (
    <section className="saved-blogs">
      <div className="saved-blogs-header">
        <h2>Saved Blogs</h2>
        <p>Articles you've bookmarked for later.</p>
      </div>

      {savedBlogs.length === 0 ? (
        <div className="saved-blogs-empty">
          <h3>No saved blogs yet</h3>
          <p>Bookmark interesting articles to find them here later.</p>
        </div>
      ) : (
        <div className="saved-blogs-list">
          {savedBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              title={blog.title}
              excerpt={blog.content}
              author={{
                name: blog.author,
                username: blog.author,
              }}
              onClick={() => navigate(`/blogs/${blog.id}`)}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default SavedBlogs;
