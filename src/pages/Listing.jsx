const Listing = ({ setPage }) => {
  return (
    <div>
      <h2>Properties</h2>
      <p>Oakridge Villa - 90000</p>
      <p>Hillside Heaven - 50000</p>
      <p>Silverwood Manor - 60000</p>

      <br />
      <button onClick={() => setPage("home")}>Back</button>
    </div>
  );
};

export default Listing;
