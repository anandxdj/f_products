import React, { useState } from 'react';

const ProductModal = ({ product, onClose }) => {
  const { title, price, description, rating, brand, images, category } = product;
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>&times;</button>
        
        <div className="modal-body">
          <div className="modal-gallery">
            <div className="main-image-container">
              <img src={selectedImage} alt={title} className="main-image" />
            </div>
            <div className="thumbnail-strip">
              {images.map((img, index) => (
                <div 
                  key={index} 
                  className={`thumb-container ${selectedImage === img ? 'active' : ''}`}
                  onClick={() => setSelectedImage(img)}
                >
                  <img src={img} alt={`${title} ${index}`} className="thumb-image" />
                </div>
              ))}
            </div>
          </div>

          <div className="modal-info">
            <h2 className="modal-title">{title}</h2>
            <p className="modal-brand">Brand: {brand}</p>
            <div className="modal-rating">
              {"★".repeat(Math.round(rating))}
              {"☆".repeat(5 - Math.round(rating))}
              <span> ({rating})</span>
            </div>
            <hr className="modal-divider" />
            <div className="modal-price">
              <span className="price-label">Price:</span>
              <span className="price-value">${price}</span>
            </div>
            <div className="modal-description">
              <h3>About this item</h3>
              <p>{description}</p>
            </div>
            <div className="modal-category">
              <strong>Category:</strong> {category}
            </div>
            <button className="modal-add-button">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
