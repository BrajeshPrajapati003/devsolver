import "./BlogContent.css";

import { Avatar, Chip } from "../../../../components/ui";

import BlogActions from "../BlogActions/BlogActions";

const BlogContent = ({ blog }) => {

    return (

        <article className="blog-content-page">

            <h1>{blog.title}</h1>

            <div className="blog-author-row">

                <Avatar
                    name={blog.author.name}
                />

                <div>

                    <strong>
                        {blog.author.name}
                    </strong>

                    <p>
                        @{blog.author.username}
                    </p>

                </div>

            </div>

            <div className="blog-meta-row">

                <span>❤️ {blog.likes}</span>

                <span>💬 {blog.comments}</span>

                <span>🕒 {blog.createdAt}</span>

            </div>

            <div className="blog-tags-row">

                {blog.tags.map(tag => (

                    <Chip
                        key={tag}
                        label={tag}
                    />

                ))}

            </div>

            <div className="blog-body">

                <p>{blog.excerpt}</p>

                <p>

                    This is where the complete blog
                    content will appear after we
                    connect the backend.

                </p>

            </div>

            <BlogActions 
              initialLikes={blog.likes}
            />

        </article>

    );

};

export default BlogContent;