import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts, removeProduct } from '../features/productsSlice';
import { useAuth } from '../context/AuthContext';
import './ProductList.css';

const BACKEND = 'http://localhost:3001';

function ProductCard({ product, onDelete, isLoggedIn }) {
  const imgSrc = product.image
    ? product.image.startsWith('/uploads')
      ? `${BACKEND}${product.image}`
      : product.image
    : null;

  return (
    <div className="product-card card">
      {imgSrc ? (
        <img src={imgSrc} alt={product.name} className="product-thumb" />
      ) : (
        <div className="product-thumb-placeholder">🛍️</div>
      )}
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${parseFloat(product.price).toFixed(2)}</p>
        {product.category && <p className="product-category">{product.category}</p>}
        <span className={`badge ${product.inStock ? 'badge-success' : 'badge-danger'}`}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>
      <div className="product-actions">
        <Link to={`/product/${product._id}`} className="btn btn-primary">View</Link>
        {isLoggedIn && (
          <button onClick={() => onDelete(product._id)} className="btn btn-danger">
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

function ProductList() {
  const dispatch   = useDispatch();
  const { user }   = useAuth();
  const { items, status, error, pagination } = useSelector((s) => s.products);

  const [page,        setPage]        = useState(1);
  const [inputValue,  setInputValue]  = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Task 4: re-fetch when page or search changes
  useEffect(() => {
    dispatch(fetchProducts({ page, limit: 10, query: searchQuery }));
  }, [dispatch, page, searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearchQuery(inputValue.trim());
  };

  const handleClear = () => {
    setInputValue('');
    setSearchQuery('');
    setPage(1);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(removeProduct(id));
    }
  };

  return (
    <div className="product-list-page">
      {/* Header + search */}
      <div className="list-header">
        <h1>Products</h1>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search products…"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">Search</button>
          {searchQuery && (
            <button type="button" className="btn btn-secondary" onClick={handleClear}>
              Clear
            </button>
          )}
        </form>
      </div>

      {searchQuery && (
        <p className="search-result-label">
          Results for "<strong>{searchQuery}</strong>" — {pagination.totalItems} item(s)
        </p>
      )}

      {/* States */}
      {status === 'loading' && <p className="loading">Loading products…</p>}
      {status === 'failed'  && <p className="error card">{error || 'Failed to load products.'}</p>}

      {status === 'succeeded' && (
        <>
          {items.length === 0 ? (
            <div className="card empty-state">
              <p>No products found.</p>
              {user && <Link to="/add" className="btn btn-success" style={{ marginTop: '1rem' }}>Add First Product</Link>}
            </div>
          ) : (
            <div className="products-grid">
              {items.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onDelete={handleDelete}
                  isLoggedIn={!!user}
                />
              ))}
            </div>
          )}

          {/* Task 4: Pagination controls */}
          {pagination.totalPages > 1 && (
            <div className="pagination">
              <button
                className="btn btn-secondary"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                ← Prev
              </button>
              <span className="page-info">
                Page <strong>{pagination.currentPage}</strong> of <strong>{pagination.totalPages}</strong>
                <span className="total-items"> ({pagination.totalItems} items)</span>
              </span>
              <button
                className="btn btn-secondary"
                disabled={page === pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ProductList;
