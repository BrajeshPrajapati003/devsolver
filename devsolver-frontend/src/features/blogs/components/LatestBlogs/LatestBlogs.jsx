
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./LatestBlogs.css";

import { getAllPosts } from "../../../../api/postApi";
import BlogCard from "../BlogCard/BlogCard";

const LatestBlogs = () => {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await getAllPosts({ page: 0, size: 6 });
        setBlogs(response.data.content || []);
      } catch (err) {
        console.error("Failed to fetch latest blogs:", err);
        setError("Unable to load latest blogs.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <section className="latest-blogs">
      <div className="container">
        <div className="latest-blogs-header">
          <div>
            <span className="section-tag">Community</span>
            <h2>Latest from the Community</h2>
            <p>Explore problems and solutions shared by developers.</p>
          </div>

          <button
            className="view-all-button"
            onClick={() => navigate("/problems")}
          >
            View All
          </button>
        </div>

        {loading && <p>Loading latest blogs...</p>}

        {error && <p className="latest-blogs-error">{error}</p>}

        {!loading && !error && blogs.length === 0 && (
          <p>No blogs have been published yet.</p>
        )}

        {!loading && !error && blogs.length > 0 && (
          <div className="latest-blogs-grid">
            {blogs.map((blog) => (
              <BlogCard
                key={blog.id}
                title={blog.title}
                excerpt={blog.aiSummary || blog.content}
                author={{
                  name: blog.author,
                  username: blog.author,
                }}
                tags={blog.tags || []}
                upvotes={blog.upvotes}
                onClick={() => navigate(`/blogs/${blog.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestBlogs;
