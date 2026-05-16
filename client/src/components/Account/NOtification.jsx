import React from 'react'

function NOtification() {
  return (
     <div className="settings-card">
              <div className="card-header-custom">
                <h4 className="section-title"><i className="bi bi-bell text-primary"></i> Email & SMS</h4>
              </div>
              <div className="list-row">
                <div className="list-left"><h6>Order Updates</h6><p>Shipping, delivery, and tracking alerts</p></div>
                <label className="toggle"><input type="checkbox" defaultChecked /><span className="toggle-track"><span className="toggle-thumb"></span></span></label>
              </div>
              <div className="list-row">
                <div className="list-left"><h6>Promotions & Drops</h6><p>New arrivals, exclusive offers, early access</p></div>
                <label className="toggle"><input type="checkbox" defaultChecked /><span className="toggle-track"><span className="toggle-thumb"></span></span></label>
              </div>
              <div className="list-row">
                <div className="list-left"><h6>Cart Reminders</h6><p>Gentle nudge when items are waiting</p></div>
                <label className="toggle"><input type="checkbox" /><span className="toggle-track"><span className="toggle-thumb"></span></span></label>
              </div>
              <div className="list-row">
                <div className="list-left"><h6>SMS Alerts</h6><p>Text messages for time-sensitive updates</p></div>
                <label className="toggle"><input type="checkbox" /><span className="toggle-track"><span className="toggle-thumb"></span></span></label>
              </div>
              <div className="mt-4 pt-3 border-top d-flex justify-content-end">
                <button className="btn-save">Save Preferences</button>
              </div>
            </div>
  )
}

export default NOtification