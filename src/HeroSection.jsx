import React, { useEffect, useState } from "react";
import img from "./assets/loader.webp";

const HeroSection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const getProducts = async () => {
    setLoading(true);
    try {
      const results = await fetch("https://dummyjson.com/products");
      const data = await results.json();

      setProducts(data.products);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  function starsHtml(rating) {
    const full = Math.round(rating);
    return "★".repeat(full) + "☆".repeat(5 - full);
  }

  return (
    <>
      <section style={{ padding: "1rem" }}>
        <h1 style={{ marginBottom: "1rem" }}>Our Products</h1>

        <div className="product-grid">
          {products.length == 0 && loading == true ? (
            <div className="loader">
              <img src={img} alt="" />
            </div>
          ) : (
            products.map((product, id) => (
              <div key={id} className="product-card">
                <div className="card-img-wrap">
                  <img src={product.thumbnail} alt="" />$
                  {product.discountPercentage > 0
                    ? `<span className="discount-badge">-${Math.round(product.discountPercentage)}%</span>`
                    : ""}
                </div>
                <div style={{ padding: "0 1rem" }}>
                  <h2 className="card-title">{product.title}</h2>
                  <div className="card-category">{product.category}</div>
                  <div className="card-rating">
                    <span className="stars">{starsHtml(product.rating)}</span>
                    <span className="rating-val">
                      {product.rating.toFixed(1)} ({product.stock} in stock)
                    </span>
                  </div>
                  <div className="card-price-row">
                    <span className="price-now">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
};
export default HeroSection;
