import React, { useState } from "react";
import "../styles/Gallery.css";

const galleryItems = [
  {
    id: 1,
    title: "Fashion Clothes",
    category: "Clothes",
    description: "Trendy outfits and stylish clothing for everyday fashion.",
    imageUrl: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Sporty Shoes",
    category: "Shoes",
    description: "Comfortable sneakers and sporty shoes for daily activity and movement.",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Elegant Footwear",
    category: "Footwear",
    description: "Dress shoes and sandals for every outing or formal event.",
    imageUrl: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Fresh Vegetables",
    category: "Groceries",
    description: "Fresh vegetables and farm produce for healthy meals and cooking.",
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Daily Essentials",
    category: "Groceries",
    description: "Daily groceries, snacks and household items for every routine.",
    imageUrl: "https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Accessories",
    category: "Accessories",
    description: "Stylish bags, watches, sunglasses and elegant accessories for every look.",
    imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
  },
];

function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [loadedImages, setLoadedImages] = useState([]);
  const [failedImages, setFailedImages] = useState([]);
  const fallbackImage = "https://via.placeholder.com/900?text=Image+Unavailable";

  const handleImageLoad = (id) => {
    setLoadedImages((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleImageError = (id) => {
    setFailedImages((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setLoadedImages((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const openModal = (item) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <p>Explore accessories, footwear, and groceries with responsive image cards.</p>
        <h1>Shop Gallery</h1>
      </div>

      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <div key={item.id} className="gallery-item">
            <div className="gallery-image-wrapper" onClick={() => openModal(item)}>
              {!loadedImages.includes(item.id) && (
                <div className="image-loader">
                  <div className="spinner" />
                </div>
              )}
              <img
                src={failedImages.includes(item.id) ? fallbackImage : item.imageUrl}
                alt={item.title}
                className={`gallery-image ${loadedImages.includes(item.id) ? "loaded" : ""}`}
                loading="lazy"
                decoding="async"
                onLoad={() => handleImageLoad(item.id)}
                onError={() => handleImageError(item.id)}
              />

              <div className="gallery-overlay">
                <button type="button" className="view-btn">
                  View
                </button>
              </div>
            </div>
            <div className="gallery-info">
              <h3>{item.title}</h3>
              <p className="category">{item.category}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="close-btn" onClick={closeModal}>
              ×
            </button>
            <div className="modal-image-container">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className="modal-image"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="modal-info">
              <h2>{selectedItem.title}</h2>
              <p className="category-badge">{selectedItem.category}</p>
              <p>{selectedItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
