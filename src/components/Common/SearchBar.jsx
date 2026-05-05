const SearchBar = ({ value, onChange, placeholder = "Поиск..." }) => (
  <input
    type="text"
    className="search-bar"
    placeholder={placeholder}
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);
export default SearchBar;