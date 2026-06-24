import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchProductById } from '../services/api';
import { editProduct, removeProduct } from '../features/productsSlice';
import { useAuth } from '../context/AuthContext';
import './ProductDetail.css';

const BACKEND = 'http://localhost:3001';
const CATEGORIES = ['General', 'Electronics', 'Clothing', 'Food', 'Books', 'Furniture', 'Other'];

function ProductDetail() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const dispatch   = useDispatch();
  const { user }   = useAuth();

  const [product,      setProduct]      = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [isEditing,    setIsEditing]    = useState(false);
  const [formData,     setFormData]     = useState({});
  const [imageFile,    setImageFile]    = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [error,        setError]        = useState('');
  const [saving,       setSaving]       = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchProductById(id);
        setProduct(data);
        setFormData({
          name:        data.name,
          price:       data.price,
          description: data.description || '',
          category:    data.category    || 'General',
          inStock:     data.inStock,
        });
        if (data.image) {
          setImagePreview(
            data.image.startsWith('/uploads') ? `${BACKEND}${data.image}` : data.image
          );
        }
      } catch {
        setError('Product not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val));
    if (imageFile) data.append('image', imageFile);

    try {
      const updated = await dispatch(editProduct({ id, data })).unwrap();
      setProduct(updated);
      setIsEditing(false);
    } catch (err) {
      setError(err || 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this product permanently?')) return;
    await dispatch(removeProduct(id));
    navigate('/');
  };

  if (loading) return <p className="loading">Loading product…</p>;
  if (error && !product) return <div className="card error" style={{ maxWidth: 700, margin: '0 auto' }}>{error}</div>;

  return (
    <div className="product-detail-page">
      <div className="card">
        {!isEditing ? (
          /* ── View mode ──────────────────────────────────────────────── */
          <>
            {imagePreview && (
              <img src={imagePreview} alt={product.name} className="detail-image" />
            )}
            <div className="detail-body">
              <h2>{product.name}</h2>
              <p className="detail-price">${parseFloat(product.price).toFixed(2)}</p>
              {product.description && <p className="detail-desc">{product.description}</p>}
              <div className="detail-meta">
                <span className="meta-item"><strong>Category:</strong> {product.category || '—'}</span>
                <span className={`badge ${product.inStock ? 'badge-success' : 'badge-danger'}`}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
              <p className="detail-date">
                Added: {new Date(product.createdAt).toLocaleDateString()}
              </p>
              <div className="detail-actions">
                <Link to="/" className="btn btn-secondary">← Back</Link>
                {user && (
                  <>
                    <button className="btn btn-primary" onClick={() => setIsEditing(true)}>Edit</button>
                    <button className="btn btn-danger"  onClick={handleDelete}>Delete</button>
                  </>
                )}
              </div>
            </div>
          </>
        ) : (
          /* ── Edit mode ──────────────────────────────────────────────── */
          <form onSubmit={handleUpdate} className="edit-form">
            <h2>Edit Product</h2>
            {error && <p className="error">{error}</p>}

            <div className="form-group">
              <label>Name</label>
              <input className="form-control" name="name" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Price</label>
              <input className="form-control" name="price" type="number" step="0.01" min="0" value={formData.price} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea className="form-control" name="description" value={formData.description} onChange={handleChange} rows="3" />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select className="form-control" name="category" value={formData.category} onChange={handleChange}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" name="inStock" checked={formData.inStock} onChange={handleChange} id="edit-instock" />
              <label htmlFor="edit-instock" style={{ marginBottom: 0, cursor: 'pointer' }}>In Stock</label>
            </div>

            <div className="form-group">
              <label>Update Image</label>
              <input type="file" accept="image/*" className="form-control" onChange={handleImageChange} />
              {imagePreview && (
                <img src={imagePreview} alt="Preview" style={{ width: 120, height: 120, objectFit: 'cover', marginTop: '0.5rem', borderRadius: 8, border: '1px solid #ddd' }} />
              )}
            </div>

            <div className="detail-actions">
              <button type="submit" className="btn btn-success" disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</button>
              <button type="button" className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;
