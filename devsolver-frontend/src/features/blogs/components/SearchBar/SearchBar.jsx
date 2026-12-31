import "./SearchBar.css";

const SearchBar = ({
  value,
  onChange,
  placeholder = "Search blogs...",
}) => {
  return (
    <div className="search-bar">

      <span className="search-icon">🔍</span>

      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

    </div>
  );
};

export default SearchBar;