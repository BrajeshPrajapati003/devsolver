
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./FeaturedBlog.css";

import { Button, Chip } from "../../../../components/ui";
import { getAllPosts } from "../../../../api/postApi";

const FeaturedBlog = () => {
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedBlog = async () => {
      try {
        const response = await getAllPosts({
          page: 0,
          size: 1,
          sort: "createdAt,desc",
        });

        const posts = response.data.content || [];
        setBlog(posts[0] || null);
      } catch (error) {
        console.error("Failed to load featured blog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedBlog();
  }, []);

  if (loading) {
    return <p>Loading featured blog...</p>;
  }

  if (!blog) {
    return null;
  }

  return (
    <section className="featured-blog">
      <span className="featured-label">
        ⭐ Featured Blog
      </span>

      <h2>{blog.title}</h2>

      <p>{blog.aiSummary || blog.content}</p>

      <p>By {blog.author}</p>

      <div className="featured-tags">
        {(blog.tags || []).map((tag) => (
          <Chip key={tag} label={tag} />
        ))}
      </div>

      <Button
        text="Read Article"
        onClick={() => navigate(`/blogs/${blog.id}`)}
      />
    </section>
  );
};

export default FeaturedBlog;
