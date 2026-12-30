import { useParams } from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout/MainLayout";
import CreateBlogForm from "../../features/blogs/components/CreateBlogForm/CreateBlogForm";

const CreateBlog = () => {
  const { id } = useParams();

  return (
    <MainLayout>
      <CreateBlogForm postId={id} />
    </MainLayout>
  );
};

export default CreateBlog;