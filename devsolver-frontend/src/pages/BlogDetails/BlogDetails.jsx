
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import "./BlogDetails.css";

import MainLayout from "../../components/layout/MainLayout/MainLayout";

import { getPostById } from "../../api/postApi";

import BlogContent from "../../features/blogs/components/BlogContent/BlogContent";
import CommentSection from "../../features/blogs/components/CommentSection/CommentSection";

const BlogDetails = () => {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await getPostById(id);
                setBlog(response.data);
            } catch (err) {
                console.error("Failed to fetch blog:", err);
                setError("Blog not found or unable to load.");
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    return (
        <MainLayout>
            <section className="blog-details">
                <div className="container">

                    {loading && <p>Loading blog...</p>}

                    {error && <h2>{error}</h2>}

                    {!loading && !error && blog && (
                        <>
                            <BlogContent blog={blog} />
                            <CommentSection postId={blog.id} />
                        </>
                    )}

                </div>
            </section>
        </MainLayout>
    );
};

export default BlogDetails;
