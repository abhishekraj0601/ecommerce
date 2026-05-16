import React from 'react'
import { useContext, useState , useEffect} from 'react'
import { AuthContext } from '../../context/AuthContext'
import axios from 'axios';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL


function Profile() {
  const { currentUser, updateUser } = useContext(AuthContext);
  const [loding, setLoding] = useState(false);
  const [formDate, setFormDate] = useState({
    userName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    accountType: ''
  })

  useEffect(() => {
    setFormDate({
      userName: currentUser.userName,
      email: currentUser.email,
      phone: currentUser.phone,
      dateOfBirth: currentUser.dateOfBirth,
      accountType: currentUser.accountType
    })
  }, [currentUser])

  const handlleChange = (e) => {
    setFormDate({
      ...formDate,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoding(true);
    axios.put(`${API_URL}/users/update-profile`, formDate, { withCredentials: true })
      .then(res => {
        toast.success(res.data.message);
        updateUser(res.data.user);
      })
      .catch(err => {
        toast.error(err.response.data.message);
      })
      .finally(() => {
        setFormDate({
          userName: currentUser.userName,
          email: currentUser.email,
          phone: currentUser.phone,
          dateOfBirth: currentUser.dateOfBirth,
          accountType: currentUser.accountType
        })
        setLoding(false);
      })
  }
  return (
    <div className="settings-card">
      <div className="d-flex flex-column flex-md-row align-items-md-center gap-4 mb-4">
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: '700', color: 'var(--accent)', border: '3px solid white', boxShadow: 'var(--shadow-sm)' }}>JD</div>
        <div>
          <h4 className="fw-bold mb-1">{currentUser.userName}</h4>
          <p className="text-muted mb-1">Premium Member • {currentUser.email}</p>
          <span className="badge bg-success-subtle text-success px-2 py-1">Email Verified</span>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="row g-3 mb-4">
          <div className="col-md-6"><label className="form-label">Full Name</label><input type="text" name='userName' className="form-lc" value={formDate.userName} onChange={handlleChange} /></div>
          <div className="col-md-6"><label className="form-label">Email</label><input type="email" name='email' readOnly className="form-lc" value={formDate.email} /></div>
          <div className="col-md-6"><label className="form-label">Phone</label><input type="tel" name='phone' className="form-lc" onChange={handlleChange} value={formDate.phone}  /></div>
          {/* <div className="col-md-6"><label className="form-label">Date of Birth</label><input type="date" className="form-lc" defaultValue="1992-06-15" /></div> */}
          <div className="col-md-6"><label className="form-label">Account Type</label><input type="text" className="form-lc" value={formDate.accountType} readOnly /></div>
        </div>
        <div className="d-flex justify-content-end gap-2">
          <button type="reset" className="btn-reset">Reset</button>
          <button type="submit" className="btn-save">Save Changes</button>
        </div>
      </form>
    </div>
  )
}

export default Profile