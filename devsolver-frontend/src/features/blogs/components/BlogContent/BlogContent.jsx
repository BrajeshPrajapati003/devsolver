
import "./BlogContent.css";

import { Avatar, Chip } from "../../../../components/ui";

import BlogActions from "../BlogActions/BlogActions";

const BlogContent = ({ blog }) => {

    const author = {
        name: blog.author,
        username: blog.author,
    };

    return (
        <article className="blog-content-page">

            <h1>{blog.title}</h1>

            <div className="blog-author-row">

                <Avatar name={author.name} />

                <div>
                    <strong>{author.name}</strong>
                    <p>@{author.username}</p>
                </div>

            </div>

            <div className="blog-meta-row">

                <span>⬆️ {blog.upvotes ?? 0}</span>

                <span>⬇️ {blog.downvotes ?? 0}</span>

            </div>

            <div className="blog-tags-row">

                {(blog.tags || []).map(tag => (
                    <Chip
                        key={tag}
                        label={tag}
                    />
                ))}

            </div>

            <div className="blog-body">

                <p>{blog.content}</p>

            </div>

            <BlogActions
                postId={blog.id}
                initialUpvotes={blog.upvotes ?? 0}
                initialDownvotes={blog.downvotes ?? 0}
            />

        </article>
    );
};

export default BlogContent;
