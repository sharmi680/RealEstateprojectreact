const Contact = ({ setPage }) => {
  return (
    <div>
      <h2>Contact Us</h2>
      <p>Phone: 9876543210</p>
      <p>Email: realestate@gmail.com</p>

      <br />
      <button onClick={() => setPage("home")}>Back</button>
    </div>
  );
};

export default Contact;
