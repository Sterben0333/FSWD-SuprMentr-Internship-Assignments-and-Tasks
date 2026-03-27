import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import FilterPanel from "../components/FilterPanel";

function Shop() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);

  useEffect(() => {
    fetch("http://localhost:4000/api/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => console.log("Error loading products"));
  }, []);

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchText.toLowerCase()) &&
    (category === "All" || p.category === category) &&
    p.price <= maxPrice
  );

  function addToCart(product) {
    setCart([...cart, product]);
  }

  return (
    <>
      <Navbar cartCount={cart.length} />

      <div className="shop-page">
        <div className="container">
          <h1 className="title">Product Store</h1>
          <p className="subtitle">Browse and filter products easily</p>

          <FilterPanel
            searchText={searchText}
            setSearchText={setSearchText}
            category={category}
            setCategory={setCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            categories={categories}
          />

          <p className="result">
            Showing {filtered.length} of {products.length}
          </p>

          <div className="grid-box">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                addToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Shop;