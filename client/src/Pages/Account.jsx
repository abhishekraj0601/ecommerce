import React from 'react'
import { useContext , useState} from 'react'
import { AuthContext } from '../context/AuthContext.jsx'
import Profile from '../components/Account/Profile.jsx';
import Address from '../components/Account/Address.jsx';
import Security from '../components/Account/Security.jsx';
import NOtification from '../components/Account/NOtification.jsx';

function Account() {
  const [activeTab, setActiveTab] = useState('profile');
  const { currentUser, updateUser} = useContext(AuthContext);
 

  return (
     <main className="container ">
     <div className="cart-header">
        <h1 className="fw-bold mb-0">Manage Account</h1>
      </div>

    {/* 🔹 Mobile Horizontal Tabs */}
    <div className="mobile-tabs d-lg-none mb-3">
      <button 
        className={`mobile-tab border-0 bg-transparent ${activeTab === 'profile' ? 'active' : ''}`} 
        onClick={() => setActiveTab('profile')}
      >
        <i className="bi bi-person me-1"></i>Profile
      </button>
      <button 
        className={`mobile-tab border-0 bg-transparent ${activeTab === 'addresses' ? 'active' : ''}`} 
        onClick={() => setActiveTab('addresses')}
      >
        <i className="bi bi-geo-alt me-1"></i>Addresses
      </button>
      <button 
        className={`mobile-tab border-0 bg-transparent ${activeTab === 'security' ? 'active' : ''}`} 
        onClick={() => setActiveTab('security')}
      >
        <i className="bi bi-shield-lock me-1"></i>Security
      </button>
      <button 
        className={`mobile-tab border-0 bg-transparent ${activeTab === 'notifications' ? 'active' : ''}`} 
        onClick={() => setActiveTab('notifications')}
      >
        <i className="bi bi-bell me-1"></i>Preferences
      </button>
    </div>

    <div className="row g-4">
      {/* 🔹 Desktop Sidebar */}
      <div className="col-lg-3 d-none d-lg-block">
        <nav className="nav-sidebar flex-column">
          <button className={`nav-btn border-0 text-start w-100 ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}><i className="bi bi-person-circle"></i> Edit Profile</button>
          <button className={`nav-btn border-0 text-start w-100 ${activeTab === 'addresses' ? 'active' : ''}`} onClick={() => setActiveTab('addresses')}><i className="bi bi-geo-alt"></i> Saved Addresses</button>
          <button className={`nav-btn border-0 text-start w-100 ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}><i className="bi bi-shield-lock"></i> Password & Security</button>
          <button className={`nav-btn border-0 text-start w-100 ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}><i className="bi bi-bell"></i> Notifications</button>
          <button className={`nav-btn border-0 text-start w-100 ${activeTab === 'suspention' ? 'active' : ''}`} onClick={() => setActiveTab('suspention')}><i className="bi bi-bell"></i> Suspention</button>
        </nav>
      </div>

      {/* 🔹 Content Panels */}
      <div className="col-lg-9">
        <div className="tab-content">
          
          {/* 1. Profile */}
          <div className={`tab-pane fade ${activeTab === 'profile' ? 'show active' : ''}`} role="tabpanel">
            <Profile />
          </div>

          {/* 2. Addresses */}
          <div className={`tab-pane fade ${activeTab === 'addresses' ? 'show active' : ''}`} role="tabpanel">
            <Address />
          </div>

          {/* 3. Security */}
          <div className={`tab-pane fade ${activeTab === 'security' ? 'show active' : ''}`} role="tabpanel">
            <Security />
          </div>

          {/* 4. Notifications */}
          <div className={`tab-pane fade ${activeTab === 'notifications' ? 'show active' : ''}`} role="tabpanel">
           <NOtification />
          </div>

        </div>
      </div>
    </div>
  </main>
  )
}

export default Account