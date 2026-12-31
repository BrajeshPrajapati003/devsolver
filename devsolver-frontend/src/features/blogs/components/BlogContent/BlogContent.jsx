import { useNavigate } from "react-router-dom";

import "./BlogContent.css";

import { Avatar, Chip } from "../../../../components/ui";
import useAuth from "../../../../context/useAuth";
import { deletePost } from "../../../../api/postApi";

import BlogActions from "../BlogActions/BlogActions";

const BlogContent = ({ blog }) => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const author = {
        name: blog.author,
        username: blog.author,
    };

    const isOwner = user?.username === blog.author;

    const handleDelete = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmed) return;

        try {
            await deletePost(blog.id);
            navigate("/blogs");
        } catch (err) {
            console.error("Failed to delete blog:", err);

            alert(
                err.response?.data?.message ||
                "Unable to delete blog. Please try again."
            );
        }
    };

    return (
        <article className="blog-content-page">

            <h1>{blog.title}</h1>

            {isOwner && (
                <div className="blog-owner-actions">
                    <button
                        onClick={() => navigate(`/edit-blog/${blog.id}`)}
                    >
                        Edit Blog
                    </button>

                    <button onClick={handleDelete}>
                        Delete Blog
                    </button>
                </div>
            )}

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
                    <Chip key={tag} label={tag} />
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