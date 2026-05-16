import React from 'react'
import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import axios from 'axios';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL

function Security() {
  const { currentUser } = useContext(AuthContext);
  const [loding, setLoding] = useState(false);
  const [formDate, setFormDate] = useState({
    password: '',
    newPassword: '',
    confirmPassword: ''
  })
  const handlleChange = (e) => {
    setFormDate({
      ...formDate,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formDate.password.trim() || !formDate.newPassword.trim() || !formDate.confirmPassword.trim()) return toast.error("All fields are required");
    setLoding(true);
    axios.put(`${API_URL}/users/update-password`, formDate, { withCredentials: true })
      .then(res => {
        toast.success(res.data.message);
      })
      .catch(err => {
        toast.error(err.response.data.message || "Something went wrong");
      })
      .finally(() => {
        setFormDate({
          password: '',
          newPassword: '',
          confirmPassword: ''
        })
        setLoding(false);
      })
  }

  return (
    <>
      <div className="settings-card">
        <div className="card-header-custom">
          <h4 className="section-title"><i className="bi bi-key text-primary"></i> Change Password</h4>
        </div>
        <form className="row g-3 mb-4" onSubmit={handleSubmit}>
          <div className="col-md-6"><label className="form-label">Current Password</label><input type="password" name='password' onChange={handlleChange} value={formDate.password} className="form-lc" placeholder="••••••••" required /></div>
          <div className="col-md-6"><label className="form-label">New Password</label><input type="password" name='newPassword' onChange={handlleChange} value={formDate.newPassword} className="form-lc" placeholder="Min 8 chars" required /></div>
          <div className="col-md-6"><label className="form-label">Confirm Password</label><input type="password" name='confirmPassword' onChange={handlleChange} value={formDate.confirmPassword} className="form-lc" placeholder="••••••••" required /></div>
          <div className="col-12 text-end mt-2"><button type="submit" disabled={loding} className="btn-save">Update Password</button></div>
        </form>
      </div>

      <div className="settings-card">
        <div className="card-header-custom">
          <h4 className="section-title"><i className="bi bi-shield-check text-primary"></i> Two-Factor Authentication</h4>
        </div>
        <div className="list-row">
          <div className="list-left">
            <h6>Authenticator App</h6>
            <p>Use Google Authenticator or Authy for login codes</p>
          </div>
          <label className="toggle"><input type="checkbox" defaultChecked /><span className="toggle-track"><span className="toggle-thumb"></span></span></label>
        </div>
        <div className="list-row">
          <div className="list-left">
            <h6>Recovery Codes</h6>
            <p>Backup codes for account access</p>
          </div>
          <button className="btn-sm-lc"><i className="bi bi-download me-1"></i>Download</button>
        </div>
      </div>
    </>
  )
}

export default Security