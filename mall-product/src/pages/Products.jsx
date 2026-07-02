import React, { useState, useEffect } from "react";

const STORAGE_KEY = "mall-products";

const initialProducts = [
  {
    id: 1,
    name: "Classic Sneakers",
    image:
    "https://images.unsplash.com/photo-1528701800489-476d5b57f8a8?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=8a7f2f9f7e1a4b1d9f2b6d5d8b6c4e2a",
    price: 79.99,
    stock: 12,
    description: "A comfortable everyday sneaker with a clean design.",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    image:
      "https://images.unsplash.com/photo-1518444023398-7f2c8f4d3ef3?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=6f6a9c1d2e4b3c5d6e7f8a9b0c1d2e3f",
    price: 129.99,
    stock: 7,
    description: "Noise-cancelling headphones with long battery life.",
  },
  {
    id: 3,
    name: "Portable Charger",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=3e9a1b2c4d5f6e7a8b9c0d1e2f3a4b5c",
    price: 34.99,
    stock: 20,
    description: "Compact power bank to keep devices charged on the go.",
  },
];

function Product() {
  const [products, setProducts] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (error) {
          console.warn("Failed to parse saved products", error);
        }
      }
    }
    return initialProducts;
  });

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;   
    setNewProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) {
      return;
    }
    setProducts((prev) => [
      {
        id: Date.now(),
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock, 10) || 0,
        description: newProduct.description || "No description added.",
        image:
          newProduct.image ||
          "https://images.unsplash.com/photo-1528701800489-476d5b57f8a8?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=8a7f2f9f7e1a4b1d9f2b6d5d8b6c4e2a",
      },
      ...prev,
    ]);
    setNewProduct({ name: "", price: "", stock: "", description: "", image: "" });
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    }
  }, [products]);

  return (
    <section className="products-page">
      <div className="products-header">
        <div>
          <h1>My Products</h1>
          <p>Responsive product cards with a quick add form.</p>
        </div>
        <form className="product-form" onSubmit={handleAddProduct}>
          <input
            name="name"
            value={newProduct.name}
            onChange={handleChange}
            type="text"
            placeholder="Product name"
          />
          <input
            name="price"
            value={newProduct.price}
            onChange={handleChange}
            type="number"
            step="0.01"
            placeholder="Price"
          />
          <input
            name="stock"
            value={newProduct.stock}
            onChange={handleChange}
            type="number"
            placeholder="Stock"
          />
          <input
            name="description"
            value={newProduct.description}
            onChange={handleChange}
            type="text"
            placeholder="Description"
          />
          <input
            name="image"
            value={newProduct.image}
            onChange={handleChange}
            type="text"
            placeholder="Image URL (optional)"
          />
          <button type="submit">Add Product</button>
        </form>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            {product.image && (
              <div className="product-image-wrapper">
                <img
                  className="product-image"
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            )}
            <div className="product-card-badge">
              {product.stock > 0 ? "In stock" : "Out of stock"}
            </div>
            <div className="product-card-body">
              <h2>{product.name}</h2>
              <p>{product.description}</p>
            </div>
            <div className="product-card-footer">
              <span className="product-price">${product.price.toFixed(2)}</span>
              <span className="product-stock">{product.stock} available</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Product;