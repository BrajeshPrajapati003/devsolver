import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Blogs.css";

import MainLayout from "../../components/layout/MainLayout/MainLayout";

import { EmptyState } from "../../components/ui";

import blogs from "../../data/blogs";

import BlogCard from "../../features/blogs/components/BlogCard/BlogCard";
import SearchBar from "../../features/blogs/components/SearchBar/SearchBar";
import TagFilter from "../../features/blogs/components/TagFilter/TagFilter";
import SortDropdown from "../../features/blogs/components/SortDropdown/SortDropdown";
import FeaturedBlog from "../../features/blogs/components/FeaturedBlog/FeaturedBlog";
import StatsSection from "../../features/blogs/components/StatsSection/StatsSection";

const tags = [
  "All",
  "React",
  "Spring Boot",
  "JWT",
  "Docker",
  "Java",
];


const Blogs = () => {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [selectedTag, setSelectedTag] = useState("All");

  const [sort, setSort] = useState("latest");

  const filteredBlogs = useMemo(() => {
  let result = [...blogs];

  // Search
  if (search.trim()) {
    result = result.filter(
      (blog) =>
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        blog.author.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Tag Filter
  if (selectedTag !== "All") {
    result = result.filter((blog) =>
      blog.tags.includes(selectedTag)
    );
  }

  // Sorting
  switch (sort) {
    case "likes":
      result.sort((a, b) => b.likes - a.likes);
      break;

    case "comments":
      result.sort((a, b) => b.comments - a.comments);
      break;

    case "oldest":
      result.reverse();
      break;

    default:
      break;
  }

  return result;
}, [search, selectedTag, sort]);

  return (
    <MainLayout>

      <section className="blogs-page">

        <div className="container">

          <div className="blogs-header">

            <h1>Community Blogs</h1>

            <p>
              Discover articles shared by developers.
            </p>

            <p className="blogs-count">
              {filteredBlogs.length} blog
              {filteredBlogs.length !== 1 ? "s" : ""} found
            </p>

          </div>

          <StatsSection />

          <FeaturedBlog />

          <div className="blogs-toolbar">

            <SearchBar
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <SortDropdown
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
            />

          </div>

          <TagFilter
            tags={tags}
            selectedTag={selectedTag}
            onSelect={setSelectedTag}
          />

          <h2 className="section-title">
            Latest Blogs
          </h2>

          <div className="blogs-list">

            {filteredBlogs.length > 0 ? (

                filteredBlogs.map((blog) => (
                  <BlogCard
                    key={blog.id}
                    {...blog}
                    onClick={() => navigate(`/blogs/${blog.id}`)}
                  />
                ))

              ) : (

                <EmptyState
                  title="No blogs found"
                  subtitle="Try another search or tag."
                />

              )}

          </div>

        </div>

      </section>

    </MainLayout>
  );
};

export default Blogs;