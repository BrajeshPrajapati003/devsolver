import { useParams } from "react-router-dom";

import "./BlogDetails.css";

import MainLayout from "../../components/layout/MainLayout/MainLayout";

import blogs from "../../data/blogs";

import BlogContent from "../../features/blogs/components/BlogContent/BlogContent";
import CommentSection from "../../features/blogs/components/CommentSection/CommentSection";

const BlogDetails = () => {

    const { id } = useParams();

    const blog = blogs.find(
        blog => blog.id === Number(id)
    );

    if (!blog) {

        return (
            <MainLayout>
                <div className="container">
                    <h2>Blog not found.</h2>
                </div>
            </MainLayout>
        );

    }

    return (

        <MainLayout>

            <section className="blog-details">

                <div className="container">

                    <BlogContent blog={blog} />

                    <CommentSection />

                </div>

            </section>

        </MainLayout>

    );

};

export default BlogDetails;