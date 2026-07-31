import "./FeaturedBlog.css";

import { Button, Chip } from "../../../../components/ui";

const FeaturedBlog = () => {
  return (
    <section className="featured-blog">

      <span className="featured-label">
        ⭐ Featured Blog
      </span>

      <h2>
        Building JWT Authentication with Spring Boot
      </h2>

      <p>
        Learn how to build secure authentication using
        Spring Security, JWT tokens and refresh tokens
        in a production-ready backend.
      </p>

      <div className="featured-tags">

        <Chip label="Spring Boot" />
        <Chip label="JWT" />
        <Chip label="Security" />

      </div>

      <Button text="Read Article" />

    </section>
  );
};

export default FeaturedBlog;