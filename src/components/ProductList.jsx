import  { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import './ProductListing.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('default');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetch('https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=20')
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setProducts(data.data.data);
        } else {
          setError('Failed to fetch products');
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const getSortedProducts = () => {
    const sorted = [...products];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'discount':
        return sorted.sort((a, b) => b.discountPercentage - a.discountPercentage);
      default:
        return sorted;
    }
  };

  if (loading) return <div className="amazon-container">Loading products...</div>;
  if (error) return <div className="amazon-container">Error: {error}</div>;

  const sortedProducts = getSortedProducts();

  return (
    <div className="amazon-container">
      <div className="controls-bar">
        <div>
          <strong>{products.length}</strong> results
        </div>
        <div>
          Sort by: 
          <select className="sort-select" value={sortBy} onChange={handleSortChange}>
            <option value="default">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Avg. Customer Review</option>
            <option value="discount">Best Deals</option>
          </select>
        </div>
      </div>
      <div className="product-grid">
        {sortedProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onClick={setSelectedProduct} 
          />
        ))}
      </div>

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
};

export default ProductList;
