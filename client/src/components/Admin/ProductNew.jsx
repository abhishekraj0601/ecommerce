import React from 'react'
import { useState, useRef, useEffect } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL

function ProductNew() {

    const [activeTab, setActiveTab] = useState('product');
    const imageRef = useRef(null);
    const [isLoading, setIsLoading] = useState(false);
    const [tagInput, setTagInput] = useState('');
    const [highlightInput, setHighlightInput] = useState('');
    const [colorInput, setColorInput] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        sku: '',
        shortDescription: '',
        price: {
            price: '',
            compareAtPrice: ''
        },
        category: 'Backpacks',
        description: '',
        material: '',
        return: '',
        warranty: '',
        imageUrl: [],
        meta: {
            title: '',
            description: ''
        },
        inventry: {
            available: true,
            quantity: 0,
            lowStockAlert: 0,
            trackInventory: false,
            backorder: false,
        },
        brand: '',
        highlights: [],
        tags: [],
        color: [],
        dimentions: {
            width: '',
            height: '',
            depth: '',
            weight: ''
        },
        status: 'active',

    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const val = type === 'checkbox' ? checked : value;

        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: { ...prev[parent], [child]: val }
            }));
        } else {
            setFormData(prev => {
                const newData = { ...prev, [name]: val };
                // Auto-generate slug from name
                if (name === 'name') {
                    newData.slug = value.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');
                }
                return newData;
            });
        }
    };

    const handleKeyDown = (e, fieldName, inputValue, setInput) => {
        if (e.key === 'Enter' && inputValue.trim() !== '') {
            e.preventDefault();

            const newItem = inputValue.trim()
            setFormData(prev => ({
                ...prev,
                [fieldName]: [...prev[fieldName], newItem]
            }));

            setInput('');
        }
    };
    const removeItem = (fieldName, index) => {
        setFormData(prev => ({
            ...prev,
            [fieldName]: prev[fieldName].filter((_, i) => i !== index)
        }));
    };
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setFormData(prev => ({ ...prev, imageUrl: files }));
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData();
        for (const key in formData) {
            // If the value is an object (like price, meta, inventory) and NOT an array or file
            if (typeof formData[key] === 'object' && !Array.isArray(formData[key]) && formData[key] !== null) {
                data.append(key, JSON.stringify(formData[key]));
            } else if (Array.isArray(formData[key])) {
                // Handle arrays (except images which you handle separately)
                if (key !== 'imageUrl') {
                    data.append(key, JSON.stringify(formData[key]));
                }
            } else {
                data.append(key, formData[key]);
            }
        }

        formData.imageUrl.forEach((image) => {
            data.append(`imageUrl`, image);
        });

        setIsLoading(true)
        axios.post(`${API_URL}/product/new-product`, data, { withCredentials: true, headers: {} })
            .then(res => {
                toast.success(res.data.message);
            })
            .catch(err => {
                toast.error(err.response.data.message || "Something went wrong")
            })
            .finally(() => {
                setIsLoading(false)
            })
    };

    return (

        <div className="p-3 mb-3 border rounded-3 bg-light">
            <h5 className="fw-bold mb-3">Create New Product</h5>
            <ul className="nav lc-modal-tabs mb-4">
                <li className="nav-item" ><button className={`nav-link ${activeTab === 'product' ? 'active' : ''}`} onClick={() => setActiveTab('product')}>Basic Info</button></li>
                <li className="nav-item" ><button className={`nav-link ${activeTab === 'media' ? 'active' : ''}`} onClick={() => setActiveTab('media')} >Media</button></li>
                <li className="nav-item" ><button className={`nav-link ${activeTab === 'inventory' ? 'active' : ''}`} onClick={() => setActiveTab('inventory')} >Inventory</button></li>
                {/* <li className="nav-item" ><button className={`nav-link ${activeTab === 'variants' ? 'active' : ''}`} onClick={() => setActiveTab('variants')} >Variants</button></li> */}
                <li className="nav-item" ><button className={`nav-link ${activeTab === 'seo' ? 'active' : ''}`} onClick={() => setActiveTab('seo')}  >SEO & Visibility</button></li>
            </ul>
            <div className='tab-content'>

                <form className="row g-3" onSubmit={handleSubmit}>
                    <div className={`tab-pane fade ${activeTab === 'product' ? 'show active' : 'd-none'}`}>
                        <div className="row g-3">


                            <div className="col-md-6">
                                <label className="form-label">Product Name <span className="req">*</span></label>
                                <input type="text" className="form-lc" name="name" value={formData.name || ''} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">SKU <span className="req">*</span></label>
                                <input type="text" className="form-lc" name="sku" value={formData.sku || ''} onChange={handleChange} />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Price ($) <span className="req">*</span></label>
                                <input type="number" className="form-lc" name="price.price" value={formData.price?.price || ''} onChange={handleChange} step="0.01" required />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Compare at Price ($)</label>
                                <input type="number" className="form-lc" name="price.compareAtPrice" value={formData.price?.compareAtPrice || ''} onChange={handleChange} step="0.01" placeholder="Original retail price" />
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

                            <div className="col-md-6"><label className="form-label">Brand</label><input type="text" name="brand" value={formData.brand} onChange={handleChange} className="form-lc" placeholder="e.g., Urban Pro" /></div>


                            <div className='col-md-3' ><label className="form-label">Width (cm)</label><input type="number" name="dimentions.width" value={formData.dimentions.width} onChange={handleChange} className="form-lc" placeholder="0" /></div>
                            <div className='col-md-3' ><label className="form-label">Height (cm)</label><input type="number" name="dimentions.height" value={formData.dimentions.height} onChange={handleChange} className="form-lc" placeholder="0" /></div>
                            <div className='col-md-3' ><label className="form-label">Depth (cm)</label><input type="number" name="dimentions.depth" value={formData.dimentions.depth} onChange={handleChange} className="form-lc" placeholder="0" /></div>
                            <div className='col-md-3' ><label className="form-label">Weight (kg)</label><input type="number" name="dimentions.weight" value={formData.dimentions.weight} onChange={handleChange} className="form-lc" placeholder="0" /> </div>

                            <div className="col-md-6"><label className="form-label"> Tags </label>
                                <div className="mb-2 d-flex flex-wrap gap-1">
                                    {formData.tags.map((tag, i) => (
                                        <span key={i} className="badge rounded-pill bg-primary d-flex align-items-center p-2">
                                            {tag}
                                            <button
                                                type="button"
                                                className="btn-close btn-close-white ms-2"
                                                style={{ fontSize: "0.5rem" }}
                                                onClick={() => removeItem('tags', i)}
                                            ></button>
                                        </span>
                                    ))}
                                </div>
                                <input
                                    rows="1"
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(e, 'tags', tagInput, setTagInput)}
                                    className="form-lc"
                                    placeholder="Press Enter to add tags..."
                                />
                            </div>
                            <div className="col-md-6"><label className="form-label"> Colors </label>
                                <div className="mb-2 d-flex flex-wrap gap-1">
                                    {formData.color.map((color, i) => (
                                        <span key={i} className="badge rounded-pill bg-primary d-flex align-items-center p-2">
                                            {color}
                                            <button
                                                type="button"
                                                className="btn-close btn-close-white ms-2"
                                                style={{ fontSize: "0.5rem" }}
                                                onClick={() => removeItem('color', i)}
                                            ></button>
                                        </span>
                                    ))}
                                </div>
                                <input
                                    rows="1"
                                    value={colorInput}
                                    onChange={(e) => setColorInput(e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(e, 'color', colorInput, setColorInput)}
                                    className="form-lc"
                                    placeholder="Press Enter to add colors..."
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Product Highlights</label>
                                <div className="mb-2 d-flex flex-wrap gap-1">
                                    {formData.highlights.map((h, i) => (
                                        <span key={i} className="badge rounded-pill bg-info text-dark d-flex align-items-center p-2">
                                            {h}
                                            <button type="button" className="btn-close ms-2" style={{ fontSize: "0.5rem" }} onClick={() => removeItem('highlights', i)}></button>
                                        </span>
                                    ))}
                                </div>
                                <input
                                    className="form-lc"
                                    rows="1"
                                    placeholder="Type highlight and press Enter"
                                    value={highlightInput}
                                    onChange={(e) => setHighlightInput(e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(e, 'highlights', highlightInput, setHighlightInput)}
                                ></input>
                            </div>
                            <div className='col-md-6' ><label className="form-label">Material</label><input type="text" name="material" value={formData.material} onChange={handleChange} className="form-lc" placeholder="e.g., Leather" /> </div>
                            <div className='col-md-3' ><label className="form-label">Return</label><input type="number " name="return" value={formData.return} onChange={handleChange} className="form-lc" placeholder="0" /> </div>
                            <div className='col-md-3' ><label className="form-label">Warranty</label> <input type="number " name="warranty" value={formData.warranty} onChange={handleChange} className="form-lc" placeholder="0" /> </div>
                            <div className="col-md-6">
                                <label className="form-label">Status</label>
                                <div className="d-flex gap-3">
                                    <label className="form-check"><input className="form-check-input" type="radio" name="status" value="active" checked={formData.status === 'active'} onChange={handleChange} /><span className="form-check-label">Active</span></label>
                                    <label className="form-check"><input className="form-check-input" type="radio" name="status" value="draft" checked={formData.status === 'draft'} onChange={handleChange} /><span className="form-check-label">Draft</span></label>
                                    <label className="form-check"><input className="form-check-input" type="radio" name="status" value="archived" checked={formData.status === 'archived'} onChange={handleChange} /><span className="form-check-label">Archived</span></label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`tab-pane fade ${activeTab === 'media' ? 'show active' : 'd-none'}`}>
                        <div className="mb-4">
                            <label className="form-label">Product Images</label>
                            <div className="upload-zone" onClick={() => imageRef.current.click()}>
                                <i className="bi bi-cloud-upload fs-2 text-muted mb-2 d-block"></i>
                                <div className="fw-medium">Drag & drop or click to browse</div>
                                <small className="text-muted">JPG, PNG, WEBP • Max 5MB • Recommended: 1200×1200px</small>
                                <input type="file" name='files' onChange={handleImageChange} ref={imageRef} className="d-none" multiple accept="image/*" />
                            </div>
                            <div className="preview-grid">

                                {formData.imageUrl.map((img, i) => (

                                    <div key={i} className="position-relative"><img src={URL.createObjectURL(img)} className="preview-img" alt="" /><button className="img-remove text-dark" onClick={() => removeItem('imageUrl', i)}><i className="bi bi-x"></i></button></div>
                                ))}
                            </div>
                            <small className="form-text">First image becomes the primary thumbnail.</small>
                        </div>
                        <div>
                            <label className="form-label">Video URL (Optional)</label>
                            <input type="url" className="form-lc" placeholder="https://youtube.com/watch?v=..." />
                            <small className="form-text">Embed a product demo from YouTube or Vimeo.</small>
                        </div>
                    </div>
                    <div className={`tab-pane fade ${activeTab === 'inventory' ? 'show active' : 'd-none'}`}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label">Total Stock <span className="req">*</span></label>
                                <input type="number" className="form-lc" name="inventry.quantity" value={formData.inventry?.quantity || 0} onChange={handleChange} min="0" />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Low Stock Alert</label>
                                <input type="number" min="0" name="inventry.lowStockAlert" value={formData.inventry?.lowStockAlert || 0} onChange={handleChange} className="form-lc" placeholder="Notify when below" />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Track Inventory</label>
                                <select className="form-lc" name="inventry.trackInventory" value={formData.inventry?.trackInventory || false} onChange={handleChange}>
                                    <option value={true}>Yes</option>
                                    <option value={false}>No</option>
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Continue Selling When Out</label>
                                <div className="d-flex align-items-center mt-2">
                                    <input type="checkbox" className="form-check-input me-2" name="inventry.backorder" value={formData.inventry?.backorder || false} onChange={handleChange} />
                                    <span className="small text-muted">Allow backorders</span>
                                </div>
                            </div>
                            {/* <div className="col-12">
                                <label className="form-label">Warehouse / Location</label>
                                <input type="text" className="form-lc" defaultValue="Brooklyn Fulfillment - Zone B3" />
                            </div>
                            <div className="col-12">
                                <label className="form-label">Restock Date</label>
                                <input type="date" className="form-lc" />
                            </div> */}
                        </div>
                    </div>
                    {/* <div className={`tab-pane fade ${activeTab === 'variants' ? 'show active' : 'd-none'}`}>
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
                    </div> */}
                    <div className={`tab-pane fade ${activeTab === 'seo' ? 'show active' : ' d-none'}`}>
                        <div className="row g-3">
                            <div className="col-12">
                                <label className="form-label">Meta Title (Max 60)</label>
                                <input type="text" className="form-lc" name="meta.title" value={formData.meta.title || ''} onChange={handleChange} maxLength="60" />
                            </div>
                            <div className="col-12">
                                <label className="form-label">Meta Description (Max 160)</label>
                                <textarea className="form-lc" name="meta.description" value={formData.meta.description || ''} onChange={handleChange} rows="2" maxLength="160"></textarea>
                                <small className="form-text">Appears under your title in search engine results.</small>
                            </div>
                            <div className="col-12">
                                <div className="col-md-6"><label className="form-label">URL Slug</label><input type="text" name="slug" value={formData.slug} onChange={handleChange} className="form-lc" placeholder="urban-pro-backpack" required /></div>
                            </div>
                        </div>
                    </div>



                    <div className="col-12 d-flex justify-content-end gap-2 mt-2">
                        <button type="button" className="btn-outline-lc" data-bs-toggle="collapse" data-bs-target="#addProductForm">Cancel</button>
                        <button type="submit" className="btn-primary-lc">Save Product</button>
                    </div>
                </form>
            </div>

        </div>
    )
}

export default ProductNew
