import React from 'react'
import axios from 'axios';
import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL

function Setting() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fatchadmin = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(`${API_URL}/users`, { withCredentials: true });
      setFormData({
        name: res.data.user?.userName,
        email: res.data.user?.email,
        role: res.data.user?.role,
        phone: res.data.user?.phone,
        password: '',
        confirmPassword: ''
      });
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fatchadmin();
  }, []);

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <div className="admin-card">
          <div className="card-title">Profile Settings</div>
          <form className="row g-3">
            <div className="col-md-6"><label className="form-label">Full Name</label><input type="text" className="form-lc" defaultValue="Admin" required /></div>
            <div className="col-md-6"><label className="form-label">Email</label><input type="email" className="form-lc" defaultValue="admin@luxecarry.com" required /></div>
            <div className="col-md-6"><label className="form-label">Role</label><input type="text" className="form-lc" defaultValue="Super Administrator" readOnly /></div>
            <div className="col-md-6"><label className="form-label">Phone</label><input type="tel" className="form-lc" defaultValue="+1 (555) 000-1234" /></div>
            <div className="col-12 d-flex justify-content-end gap-2 mt-2">
              <button type="submit" className="btn-primary-lc">Save Changes</button>
            </div>
          </form>
        </div>

        <div className="admin-card">
          <div className="card-title">Security</div>
          <form className="row g-3 mb-3">
            <div className="col-md-4"><label className="form-label">Current Password</label><input type="password" className="form-lc" placeholder="••••••" /></div>
            <div className="col-md-4"><label className="form-label">New Password</label><input type="password" className="form-lc" placeholder="••••••" /></div>
            <div className="col-md-4"><label className="form-label">Confirm Password</label><input type="password" className="form-lc" placeholder="••••••" /></div>
            <div className="col-12 text-end"><button type="submit" className="btn-primary-lc">Update Password</button></div>
          </form>
        </div>
      </div>
      <div className="col-lg-4">
        <div className="admin-card">
          <div className="card-title">Notifications</div>
          <div className="d-flex flex-column gap-3">
            <div className="d-flex justify-content-between align-items-center">
              <div><div className="fw-medium">Order Alerts</div><small className="text-muted">Email on new purchases</small></div>
              <label className="toggle"><input type="checkbox" defaultChecked /><span className="toggle-track"><span className="toggle-thumb"></span></span></label>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <div><div className="fw-medium">Low Stock Warnings</div><small className="text-muted">Notify when qty &lt; 10</small></div>
              <label className="toggle"><input type="checkbox" defaultChecked /><span className="toggle-track"><span className="toggle-thumb"></span></span></label>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <div><div className="fw-medium">Daily Reports</div><small className="text-muted">End-of-day summary</small></div>
              <label className="toggle"><input type="checkbox" /><span className="toggle-track"><span className="toggle-thumb"></span></span></label>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <div><div className="fw-medium">2FA Authentication</div><small className="text-muted">Secure login with app</small></div>
              <label className="toggle"><input type="checkbox" defaultChecked /><span className="toggle-track"><span className="toggle-thumb"></span></span></label>
            </div>
          </div>
          <button className="btn-primary-lc w-100 mt-4">Save Preferences</button>
        </div>
      </div>
    </div>
  )
}

export default Setting