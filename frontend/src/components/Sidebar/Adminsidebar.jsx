// File: AdminSidebar.jsx

import React from "react";
import { Nav } from "react-bootstrap";
import logo from "../../assets/img/reactlogo.png"; // Adjust path as needed

function AdminSidebar({ color = "black", image = "", routes = [], activeView, onItemClick }) {
  
  // Handle sidebar item clicks
  const handleItemClick = (routePath, e) => {
    e.preventDefault();
    const viewName = routePath.replace("/", ""); // Remove leading slash
    if (onItemClick) {
      onItemClick(viewName);
    }
  };

  return (
    <div 
      className="sidebar" 
      data-color={color} 
      style={{ 
        backgroundImage: image ? `url(${image})` : undefined, 
        backgroundSize: "cover", 
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center"
      }}
    >
      <div className="sidebar-wrapper">
        {/* Logo Section */}
        <div className="logo d-flex align-items-center justify-content-start mb-4 p-3">
          <a 
            href="#" 
            className="simple-text logo-mini me-2" 
            onClick={e => e.preventDefault()}
          >
            <div className="logo-img">
              <img src={logo} alt="Logo" style={{ height: 40, width: 40, objectFit: "contain" }} />
            </div>
          </a>
          <a 
            className="simple-text text-decoration-none" 
            href="#" 
            onClick={e => e.preventDefault()}
            style={{ color: image ? '#fff' : '#0f172a', fontWeight: 600, fontSize: '1.1rem' }}
          >
            Creative Tim
          </a>
        </div>
        
        {/* Navigation Links */}
        <Nav className="flex-column sidebar-nav px-3">
          {routes.map((prop, key) => {
            if (!prop.redirect) {
              const viewName = prop.path.replace("/", "");
              const isActive = activeView === viewName;
              
              return (
                <Nav.Item key={key} className="mb-1">
                  <Nav.Link
                    href="#"
                    className={`nav-link d-flex align-items-center ${isActive ? 'active' : ''} ${prop.upgrade ? 'upgrade-link' : ''}`}
                    onClick={(e) => handleItemClick(prop.path, e)}
                    style={{
                      padding: '12px 16px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                      color: isActive ? '#fff' : (image ? 'rgba(255,255,255,0.9)' : '#0f172a')
                    }}
                  >
                    <i className={`${prop.icon} me-3`} style={{ fontSize: '16px', width: '20px' }} />
                    <span style={{ fontSize: '14px', fontWeight: 500 }}>
                      {prop.name}
                    </span>
                  </Nav.Link>
                </Nav.Item>
              );
            }
            return null;
          })}
        </Nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer mt-auto p-3">
          <div className="text-center">
            <small style={{ 
              color: image ? 'rgba(255,255,255,0.7)' : 'rgba(15,23,42,0.6)',
              fontSize: '12px'
            }}>
              Admin Panel v1.0
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminSidebar;
