import "./MyBlogs.css";

import { useNavigate } from "react-router-dom";

import blogs from "../../../../data/blogs";

import BlogCard from "../../../blogs/components/BlogCard/BlogCard";

const MyBlogs = () => {

  const navigate = useNavigate();

  // Later this will come from GET /blogs/user/{username}
  const myBlogs = blogs.filter(
    (blog) => blog.author.username === "ankit"
  );

  return (

    <section className="my-blogs">

      <div className="my-blogs-header">

        <h2>My Blogs</h2>

        <p>
          Articles you've published on DevSolver.
        </p>

      </div>

      {myBlogs.length === 0 ? (

        <div className="my-blogs-empty">

          <h3>No blogs yet</h3>

          <p>
            Start sharing your knowledge with the community.
          </p>

        </div>

      ) : (

        <div className="my-blogs-list">

          {myBlogs.map((blog) => (

            <BlogCard
              key={blog.id}
              {...blog}
              onClick={() =>
                navigate(`/blogs/${blog.id}`)
              }
            />

          ))}

        </div>

      )}

    </section>

  );

};

export default MyBlogs;