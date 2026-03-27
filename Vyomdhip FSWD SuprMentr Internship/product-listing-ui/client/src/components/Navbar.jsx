function Navbar({ cartCount }) {
  return (
    <div className = "navbar">
      <h2 className = "logo">🛍️ MyStore </h2>

      <div className = "cart">
        🛒 Cart <span className = "badge"> {cartCount} </span>
      </div>
    </div>
  );
}

export default Navbar;