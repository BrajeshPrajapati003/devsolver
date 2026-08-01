import "./CommentSection.css";

import comments from "../../../../data/comments";

import CommentCard from "../CommentCard/CommentCard";
import CommentForm from "../CommentForm/CommentForm";

const CommentSection = () => {

  return (

    <section className="comment-section">

      <h2>
        Comments ({comments.length})
      </h2>

      <div className="comments-list">

        {comments.map((comment)=>(
          <CommentCard
            key={comment.id}
            comment={comment}
          />
        ))}

      </div>

      <CommentForm />

    </section>

  );

};

export default CommentSection;