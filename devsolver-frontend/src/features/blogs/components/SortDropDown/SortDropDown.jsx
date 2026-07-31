import "./SortDropdown.css";

const SortDropdown = ({
  value,
  onChange,
}) => {
  return (
    <select
      className="sort-dropdown"
      value={value}
      onChange={onChange}
    >
      <option value="latest">Latest</option>
      <option value="oldest">Oldest</option>
      <option value="likes">Most Liked</option>
      <option value="comments">
        Most Commented
      </option>
    </select>
  );
};

export default SortDropdown;