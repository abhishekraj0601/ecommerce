import React from 'react'
import { Button, Modal } from 'react-bootstrap'
import { useState, useEffect } from 'react'


function ProductEdit({ show, handleClose, product }) {
  const [activeTab, setActiveTab] = useState('product');
  const [formData, setFormData] = useState(product || {});

  // Sync local state when the product prop changes
  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <Modal show={show} onHide={handleClose} backdrop="static" size='xl' scrollable keyboard={false} >
      <Modal.Header closeButton>
        <Modal.Title>
          <div>
            <h5 className="modal-title fw-bold" id="editProductLabel">Edit Product</h5>
            <small className="text-muted">ID: <span className="badge bg-primary-subtle text-primary px-2 py-1">#{formData._id?.slice(-6).toUpperCase() || 'N/A'}</span></small>
          </div>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>

        <ul className="nav lc-modal-tabs mb-4">
          <li className="nav-item" ><button className={`nav-link ${activeTab === 'product' ? 'active' : ''}`} onClick={() => setActiveTab('product')}>Basic Info</button></li>
          <li className="nav-item" ><button className={`nav-link ${activeTab === 'media' ? 'active' : ''}`} onClick={() => setActiveTab('media')} >Media</button></li>
          <li className="nav-item" ><button className={`nav-link ${activeTab === 'inventory' ? 'active' : ''}`} onClick={() => setActiveTab('inventory')} >Inventory</button></li>
          <li className="nav-item" ><button className={`nav-link ${activeTab === 'variants' ? 'active' : ''}`} onClick={() => setActiveTab('variants')} >Variants</button></li>
          <li className="nav-item" ><button className={`nav-link ${activeTab === 'seo' ? 'active' : ''}`} onClick={() => setActiveTab('seo')}  >SEO & Visibility</button></li>
        </ul>

        <div className="tab-content">
          {/* 1. Basic Info */}
          <div className={`tab-pane fade ${activeTab === 'product' ? 'show active' : ''}`} role="tabpanel">
            <form className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Product Name <span className="req">*</span></label>
                <input type="text" className="form-lc" name="name" value={formData.name || ''} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <label className="form-label">SKU <span className="req">*</span></label>
                <input type="text" className="form-lc" name="sku" value={formData.sku || ''} onChange={handleChange} required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Price ($) <span className="req">*</span></label>
                <input type="number" className="form-lc" name="price.newPrice" value={formData.price?.newPrice || ''} onChange={handleChange} step="0.01" required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Compare at Price ($)</label>
                <input type="number" className="form-lc" name="price.oldPrice" value={formData.price?.oldPrice || ''} onChange={handleChange} step="0.01" placeholder="Original retail price" />
              </div>
              <div className="col-md-4">
                <label className="form-label">Category <span className="req">*</span></label>
                <select className="form-lc" name="category" value={formData.category || ''} onChange={handleChange} required>
                  <option value="Backpacks">Backpacks</option>
                  <option value="Totes">Totes</option>
                  <option value="Crossbody">Crossbody</option>
                  <option value="Travel">Travel</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Short Description</label>
                <textarea className="form-lc" name="shortDescription" value={formData.shortDescription || ''} onChange={handleChange} rows="2" placeholder="Brief summary for listing cards"></textarea>
              </div>
              <div className="col-md-6">
                <label className="form-label">Full Description</label>
                <textarea className="form-lc" name="description" value={formData.description || ''} onChange={handleChange} rows="2" placeholder="Detailed features, materials, care instructions..."></textarea>
              </div>
              <div className="col-12">
                <label className="form-label">Status</label>
                <div className="d-flex gap-3">
                  <label className="form-check"><input className="form-check-input" type="radio" name="status" value="active" checked={formData.status === 'active'} onChange={handleChange} /><span className="form-check-label">Active</span></label>
                  <label className="form-check"><input className="form-check-input" type="radio" name="status" value="draft" checked={formData.status === 'draft'} onChange={handleChange} /><span className="form-check-label">Draft</span></label>
                  <label className="form-check"><input className="form-check-input" type="radio" name="status" value="archived" checked={formData.status === 'archived'} onChange={handleChange} /><span className="form-check-label">Archived</span></label>
                </div>
              </div>
            </form>
          </div>

          {/* 2. Media */}
          <div className={`tab-pane fade ${activeTab === 'media' ? 'show active' : ''}`} role="tabpanel">
            <div className="mb-4">
              <label className="form-label">Product Images</label>
              <div className="upload-zone">
                <i className="bi bi-cloud-upload fs-2 text-muted mb-2 d-block"></i>
                <div className="fw-medium">Drag & drop or click to browse</div>
                <small className="text-muted">JPG, PNG, WEBP • Max 5MB • Recommended: 1200×1200px</small>
                <input type="file" className="d-none" multiple accept="image/*" />
              </div>
              <div className="preview-grid">
                <div className="position-relative"><img src="https://placehold.co/150x150/e2e8f0/1e293b?text=1" className="preview-img" alt="" /><button className="img-remove"><i className="bi bi-x"></i></button></div>
                <div className="position-relative"><img src="https://placehold.co/150x150/cbd5e1/1e293b?text=2" className="preview-img" alt="" /><button className="img-remove"><i className="bi bi-x"></i></button></div>
                <div className="position-relative"><img src="https://placehold.co/150x150/94a3b8/1e293b?text=3" className="preview-img" alt="" /><button className="img-remove"><i className="bi bi-x"></i></button></div>
                <div className="position-relative"><img src="https://placehold.co/150x150/64748b/1e293b?text=4" className="preview-img" alt="" /><button className="img-remove"><i className="bi bi-x"></i></button></div>
              </div>
              <small className="form-text">First image becomes the primary thumbnail.</small>
            </div>
            <div>
              <label className="form-label">Video URL (Optional)</label>
              <input type="url" className="form-lc" placeholder="https://youtube.com/watch?v=..." />
              <small className="form-text">Embed a product demo from YouTube or Vimeo.</small>
            </div>
          </div>

          {/* 3. Inventory */}
          <div className={`tab-pane fade ${activeTab === 'inventory' ? 'show active' : ''}`} role="tabpanel">
            <form className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Total Stock <span className="req">*</span></label>
                <input type="number" className="form-lc" name="stock.quantity" value={formData.stock?.quantity || 0} onChange={handleChange} min="0" required />
              </div>
              <div className="col-md-6">
                <label className="form-label">Low Stock Alert</label>
                <input type="number" className="form-lc" placeholder="Notify when below" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Track Inventory</label>
                <select className="form-lc">
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Continue Selling When Out</label>
                <div className="d-flex align-items-center mt-2">
                  <input type="checkbox" className="form-check-input me-2" />
                  <span className="small text-muted">Allow backorders</span>
                </div>
              </div>
              <div className="col-12">
                <label className="form-label">Warehouse / Location</label>
                <input type="text" className="form-lc" defaultValue="Brooklyn Fulfillment - Zone B3" />
              </div>
              <div className="col-12">
                <label className="form-label">Restock Date</label>
                <input type="date" className="form-lc" />
              </div>
            </form>
          </div>

          {/* 4. Variants */}
          <div className={`tab-pane fade ${activeTab === 'variants' ? 'show active' : ''}`} role="tabpanel">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0">Product Variants</h6>
              <button className="btn-outline-lc btn-sm"><i className="bi bi-plus-lg me-1"></i>Add Variant</button>
            </div>

            <div className="variant-row variant-header">
              <div>Option</div><div>Price</div><div>Stock</div><div>SKU</div><div></div>
            </div>

            <div className="variant-row">
              <select className="form-lc"><option>Color: Midnight Black / 28L</option></select>
              <input type="number" className="form-lc" defaultValue="129.00" step="0.01" />
              <input type="number" className="form-lc" defaultValue="48" min="0" />
              <input type="text" className="form-lc" defaultValue="UPB-28L-BLK" />
              <button className="remove-variant" title="Remove"><i className="bi bi-trash"></i></button>
            </div>
            <small className="form-text mt-2 d-block">Each variant tracks its own price, inventory, and SKU independently.</small>
          </div>

          {/* 5. SEO */}
          <div className={`tab-pane fade ${activeTab === 'seo' ? 'show active' : ''}`} role="tabpanel">
            <form className="row g-3">
              <div className="col-12">
                <label className="form-label">Meta Title (Max 60)</label>
                <input type="text" className="form-lc" name="metaTitle" value={formData.metaTitle || ''} onChange={handleChange} maxLength="60" />
              </div>
              <div className="col-12">
                <label className="form-label">Meta Description (Max 160)</label>
                <textarea className="form-lc" name="metaDescription" value={formData.metaDescription || ''} onChange={handleChange} rows="2" maxLength="160"></textarea>
                <small className="form-text">Appears under your title in search engine results.</small>
              </div>
              <div className="col-12">
                <label className="form-label">URL Slug</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">/products/</span>
                  <input type="text" className="form-lc border-start-0" name="slug" value={formData.slug || ''} onChange={handleChange} />
                </div>
              </div>
            </form>
          </div>

        </div>

      </Modal.Body>
      <Modal.Footer>
        <button className="btn-danger-lc"><i className="bi bi-trash me-1"></i>Delete Product</button>
        <div className="d-flex gap-2">
          <button className="btn-outline-lc" onClick={handleClose}>Cancel</button>
          <button className="btn-primary-lc" onClick={handleClose}><i className="bi bi-check-lg me-1"></i>Save Changes</button>
        </div>
      </Modal.Footer>
    </Modal>
  )
}

export default ProductEdit