const Home = ({ setPage }) => {
  return (
    <div>
      <h1>Real Estate Website</h1>

      <button onClick={() => setPage("listing")}>Listing</button>
      <br /><br />
      <button onClick={() => setPage("search")}>Search</button>
      <br /><br />
      <button onClick={() => setPage("contact")}>Contact</button>
    </div>
  );
};

export default Home;
