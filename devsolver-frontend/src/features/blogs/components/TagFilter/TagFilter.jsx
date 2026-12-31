import "./TagFilter.css";

const TagFilter = ({
  tags,
  selectedTag,
  onSelect,
}) => {
  return (
    <div className="tag-filter">

      {tags.map((tag) => (

        <button
          key={tag}
          className={
            selectedTag === tag
              ? "tag-btn active"
              : "tag-btn"
          }
          onClick={() => onSelect(tag)}
        >
          {tag}
        </button>

      ))}

    </div>
  );
};

export default TagFilter;