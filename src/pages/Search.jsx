const Search = ({ setPage }) => {
  return (
    <div>
      <h2>Search Property</h2>
      <input placeholder="Enter property name" />
      <br /><br />
      <button>Search</button>
      <br /><br />
      <button onClick={() => setPage("home")}>Back</button>
    </div>
  );
};

export default Search;
