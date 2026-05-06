import React from 'react';

const ProductCard = ({ product, onClick }) => {
  const { title, price, rating, thumbnail, brand, discountPercentage } = product;

  return (
    <div className="product-card" onClick={() => onClick(product)} style={{ cursor: 'pointer' }}>
      <div className="image-container">
        <img src={thumbnail} alt={title} className="product-image" />
      </div>
      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <p className="product-brand">by {brand}</p>
        <div className="product-rating">
          {"★".repeat(Math.round(rating))}
          {"☆".repeat(5 - Math.round(rating))}
          <span style={{ color: '#007185', marginLeft: '5px' }}>{rating}</span>
        </div>
        <div className="product-price">
          <span className="price-symbol">$</span>
          {price}
        </div>
        <div className="product-discount">
          {discountPercentage}% off
        </div>
      </div>
      <button className="add-to-cart">Add to Cart</button>
    </div>
  );
};

export default ProductCard;
