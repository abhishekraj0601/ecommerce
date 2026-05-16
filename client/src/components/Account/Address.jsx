import React, { useEffect } from 'react'
import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import axios from 'axios';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL


function Address() {
  const { currentUser } = useContext(AuthContext);
  const [addresses, setAddresses] = useState([])
  const [isAdding, setIsAdding] = useState(false);
  const [loding, setLoding] = useState(false);
  const [edit, setEdit] = useState(null);
  const [formData, setFormData] = useState({
    title: '', fullName: '', street: '', city: '', state: '', zipCode: '', contact: '', isDefault: false, country: ''
  });

  useEffect(() => {
    setAddresses(currentUser.address)
  }, [currentUser.address])

  useEffect(() => {
    if (edit) {
      setFormData(edit);
    } else {
      setFormData({
        title: '', fullName: '', street: '', city: '', state: '', zipCode: '', contact: '', isDefault: false, country: ''
      })
    }
  }, [edit]);


  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.street.trim()) return;
    setLoding(true);
    if (edit) {
      axios.put(`${API_URL}/users/edit-address/${edit._id}`,{address: formData}, { withCredentials: true })
        .then(res => {
          toast.success(res.data.message);
        })
        .catch(err => {
          toast.error(err.response.data.message);
        })
        .finally(() => {
          setLoding(false);
          setIsAdding(false);
          setEdit(null);
        })
    } else {
      axios.put(`${API_URL}/users/update-address`, { address: formData }, { withCredentials: true })
        .then(res => {
          toast.success(res.data.message);
        })
        .catch(err => {
          toast.error(err.response.data.message);
        })
        .finally(() => {
          setLoding(false);
          setIsAdding(false);
        })
      setFormData({ title: '', street: '', city: '', state: '', zipCode: '', contact: '', isDefault: false });
    }
};

const removeAddress = (addressId) => (e) => {
  e.preventDefault();
  setLoding(true);
  axios.delete(`${API_URL}/users/delete-address/${addressId}`, { withCredentials: true })
    .then(res => {
      toast.success(res.data.message);
      setAddresses(prev => prev.filter(item => item._id !== addressId));
    })
    .catch(err => {
      toast.error(err.response.data.message);
    })
    .finally(() => {
      setLoding(false);
    })
}

return (
  <div className="settings-card">
    <div className="card-header-custom">
      <h4 className="section-title"><i className="bi bi-geo-alt text-primary"></i> Address Book</h4>
    </div>
    <div className="addr-grid">
      {addresses.length > 0 && addresses.map((address, index) => (
        <div className={`addr-card ${edit?._id === address?._id ? 'border-primary' : ''}` } key={index}>
          {address.isDefault && <span className="addr-badge">Default</span>}
          <div className="addr-title">{address.title}</div>
          <div className="addr-text"> {address.fullName}, {address.street}, {address.city}, {address.state} {address.country}, {address.zipCode}<br />{address.contact}</div>
          <div className="d-flex gap-2">
            <button className={`btn ${edit?._id === address._id ? 'btn-secondary' : 'btn-outline-primary'} btn-sm rounded`} onClick={() => {edit ? edit._id === address._id ? setEdit(null) : setEdit(address) : setEdit(address)} }><i className={`bi ${edit?._id === address._id ? 'bi-x ' : 'bi-pencil'} me-1`}  ></i>{edit?._id === address._id ? 'Cancel' : 'Edit'}</button>
            <button className=" btn btn-outline-danger btn-sm rounded" onClick={removeAddress(address._id)}><i className="bi bi-trash me-1"></i>{loding ? 'Removing..' : 'Remove'}</button>
          </div>
        </div>
      ))}

      {isAdding || edit ? (
        <div className="addr-card p-3" style={{ gridColumn: '1 / -1', animation: 'fadeIn 0.2s ease' }}>
          <h6 className="fw-bold mb-3"><i className="bi bi-plus-circle me-2"></i>{edit ? 'Edit' : ' New'} Address</h6>
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Label <span className="text-danger">*</span></label>
              <input type="text" className="form-lc" name="title" value={formData.title} onChange={handleInputChange} placeholder="Home, Office, etc." required />
            </div>
            <div className="col-md-8">
              <label className="form-label">Full Name <span className="text-danger">*</span></label>
              <input type="text" className="form-lc" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="John Doe" required />
            </div>
            <div className="col-12">
              <label className="form-label">Street Address <span className="text-danger">*</span></label>
              <input type="text" className="form-lc" name="street" value={formData.street} onChange={handleInputChange} placeholder="123 Maplewood Dr, Apt 4B" required />
            </div>
            <div className="col-md-4">
              <label className="form-label">City <span className="text-danger">*</span></label>
              <input type="text" className="form-lc" name="city" value={formData.city} onChange={handleInputChange} placeholder="Brooklyn" required />
            </div>
            <div className="col-md-4">
              <label className="form-label">State</label>
              <input type="text" className="form-lc" name="state" value={formData.state} onChange={handleInputChange} placeholder="NY" />
            </div>
            <div className="col-md-4">
              <label className="form-label">ZIP Code</label>
              <input type="text" className="form-lc" name="zipCode" value={formData.zipCode} onChange={handleInputChange} placeholder="11201" />
            </div>
            <div className="col-md-4">
              <label className="form-label">Contact Phone</label>
              <input type="tel" className="form-lc" name="contact" value={formData.contact} onChange={handleInputChange} placeholder="+1 (555) 012-3456" />
            </div>
            <div className="col-4">
              <label className="form-label">Country</label>
              <select className="form-select form-lc" name="country" value={formData.country} onChange={handleInputChange}>
                <option value="ind">india</option>
                <option value="CAN">Canada</option>
                <option value="MEX">Mexico</option>
              </select>
            </div>
            <div className="col-md-4 d-flex align-items-center pt-4">
              <label className="d-flex align-items-center gap-2 cursor-pointer">
                <input type="checkbox" className="form-check-input" name="isDefault" checked={formData.isDefault} onChange={handleInputChange} />
                <span className="small fw-medium">Set as default</span>
              </label>
            </div>
            <div className="col-12 d-flex justify-content-end gap-2 mt-3 pt-3 border-top">
              <button type="button" className="btn-reset" disabled={loding} onClick={() => { setIsAdding(false), setEdit(null) }}>Cancel</button>
              <button type="submit" className="btn-save" disabled={loding} style={{ backgroundColor: 'var(--accent)', color: 'white', borderColor: 'var(--accent)' }}>{edit ? 'Update' : 'Save'} Address</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="addr-card btn-add-new" onClick={() => { setIsAdding(true), setEdit(null) }}>
          <i className="bi bi-plus-lg fs-3 mb-2"></i>
          <span className="fw-medium">Add New Address</span>
        </div>
      )}


    </div>
  </div>
)
}

export default Address