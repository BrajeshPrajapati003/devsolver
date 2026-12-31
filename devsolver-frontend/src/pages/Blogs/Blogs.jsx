
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Blogs.css";

import MainLayout from "../../components/layout/MainLayout/MainLayout";
import { EmptyState } from "../../components/ui";

import { getAllPosts, getAllTags } from "../../api/postApi";

import BlogCard from "../../features/blogs/components/BlogCard/BlogCard";
import SearchBar from "../../features/blogs/components/SearchBar/SearchBar";
import TagFilter from "../../features/blogs/components/TagFilter/TagFilter";
import SortDropdown from "../../features/blogs/components/SortDropDown/SortDropdown";
import FeaturedBlog from "../../features/blogs/components/FeaturedBlog/FeaturedBlog";
import StatsSection from "../../features/blogs/components/StatsSection/StatsSection";


const Blogs = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");
  const [sort, setSort] = useState("latest");
  const [tags, setTags] = useState(["All"]);

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    const timer = setTimeout(() => {
      const fetchBlogs = async () => {
        try {
          setLoading(true);
          setError("");

          const response = await getAllPosts({
            page,
            size: pageSize,
            search: search.trim() || undefined,
            tag: selectedTag === "All" ? undefined : selectedTag,
            sort: sort === "oldest"
              ? "createdAt,asc"
              : "createdAt,desc",
          });

          setBlogs(response.data.content || []);
          setTotalPages(response.data.totalPages || 0);
        } catch (err) {
          console.error("Failed to fetch blogs:", err);
          setError("Unable to load blogs. Please try again.");
        } finally {
          setLoading(false);
        }
      };

      fetchBlogs();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, selectedTag, sort, page]);

  useEffect(() => {
  const fetchTags = async () => {
    try {
      const response = await getAllTags();
      setTags(["All", ...(response.data || [])]);
    } catch (error) {
      console.error("Failed to fetch tags:", error);
    }
  };

    fetchTags();
  }, []);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(0);
  };

  const handleTagSelect = (tag) => {
    setSelectedTag(tag);
    setPage(0);
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(0);
  };

  return (
    <MainLayout>
      <section className="blogs-page">
        <div className="container">

          <div className="blogs-header">
            <h1>Community Blogs</h1>
            <p>Discover articles shared by developers.</p>

            <p className="blogs-count">
              {loading ? "Loading blogs..." : `${blogs.length} blogs on this page`}
            </p>
          </div>

          <StatsSection />
          <FeaturedBlog />

          <div className="blogs-toolbar">
            <SearchBar
              value={search}
              onChange={handleSearchChange}
            />

            <SortDropdown
              value={sort}
              onChange={handleSortChange}
            />
          </div>

          <TagFilter
            tags={tags}
            selectedTag={selectedTag}
            onSelect={handleTagSelect}
          />

          <h2 className="section-title">Community Blogs</h2>

          {loading && <p>Loading blogs...</p>}

          {!loading && error && (
            <p className="blogs-error">{error}</p>
          )}

          {!loading && !error && blogs.length === 0 && (
            <EmptyState
              title="No blogs found"
              subtitle="Try another search or tag."
            />
          )}

          {!loading && !error && blogs.length > 0 && (
            <div className="blogs-list">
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

          {!loading && totalPages > 1 && (
            <div className="pagination">
              <button
                disabled={page === 0}
                onClick={() => setPage((prev) => prev - 1)}
              >
                Previous
              </button>

              <span>
                Page {page + 1} of {totalPages}
              </span>

              <button
                disabled={page >= totalPages - 1}
                onClick={() => setPage((prev) => prev + 1)}
              >
                Next
              </button>
            </div>
          )}

        </div>
      </section>
    </MainLayout>
  );
};

export default Blogs;
