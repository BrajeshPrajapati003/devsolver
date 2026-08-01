import { useState } from "react";

import "./CommentForm.css";

import Button from "../../../../components/ui/Button/Button";

const CommentForm = () => {

  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    console.log(comment);

    setComment("");

  };

  return (

    <form
      className="comment-form"
      onSubmit={handleSubmit}
    >

      <textarea
        placeholder="Write a comment..."
        value={comment}
        onChange={(e)=>
          setComment(e.target.value)
        }
      />

      <Button
        text="Post Comment"
        type="submit"
      />

    </form>

  );

};

export default CommentForm;