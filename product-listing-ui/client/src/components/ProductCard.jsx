function ProductCard({ product, addToCart }) {
  return (
    <div className = "product-card">
      <div className = "card-top">
        <span className = "chip"> {product.category} </span>
        <span className = "rating"> ⭐ {product.rating} </span>
      </div>

      <h3>{product.name}</h3>
      <p className = "desc"> {product.description} </p>

      <p className = "price"> ₹ {product.price} </p>

      <button onClick = {() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;