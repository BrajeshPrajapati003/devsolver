
import "./MyBlogs.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getMyPosts } from "../../../../api/userApi";
import BlogCard from "../../../blogs/components/BlogCard/BlogCard";

const MyBlogs = () => {
  const navigate = useNavigate();

  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const response = await getMyPosts();
        setMyBlogs(response.data.content || []);
      } catch (err) {
        console.error("Failed to fetch my blogs:", err);
        setError("Unable to load your blogs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyBlogs();
  }, []);

  if (loading) {
    return <section className="my-blogs">Loading your blogs...</section>;
  }

  if (error) {
    return <section className="my-blogs">{error}</section>;
  }

  return (
    <section className="my-blogs">
      <div className="my-blogs-header">
        <h2>My Blogs</h2>
        <p>Articles you've published on DevSolver.</p>
      </div>

      {myBlogs.length === 0 ? (
        <div className="my-blogs-empty">
          <h3>No blogs yet</h3>
          <p>Start sharing your knowledge with the community.</p>
        </div>
      ) : (
        <div className="my-blogs-list">
          {myBlogs.map((blog) => (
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
    </section>
  );
};

export default MyBlogs;