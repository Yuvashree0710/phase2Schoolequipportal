import React, { useState, useEffect } from 'react';
import { equipmentService, requestService } from '../../services';
import Navigation from '../Navigation/Navigation';
import './Dashboard.css';

function Dashboard({ user, onLogout }) {
  const [equipment, setEquipment] = useState([]);
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      
      const [equipmentData, requestsData] = await Promise.all([
        equipmentService.getAllEquipment(),
        requestService.getAllRequests()
      ]);
      
      setEquipment(equipmentData);
      setRequests(requestsData);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setError('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  // Get unique categories
  const categories = ['All', ...new Set(equipment.map(item => item.category))];

  // Filter and sort equipment
  const filteredEquipment = equipment
    .filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'availability') return b.available - a.available;
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      return 0;
    });

  // Generate placeholder image based on category
  const getEquipmentImage = (category, name) => {
    const colors = {
      'Electronics': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'Sports': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'Laboratory': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'Musical Instruments': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'default': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    };
    
    const icons = {
      'Electronics': '💻',
      'Sports': '⚽',
      'Laboratory': '🔬',
      'Musical Instruments': '🎸',
      'default': '📦'
    };

    return {
      background: colors[category] || colors.default,
      icon: icons[category] || icons.default
    };
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <h2 className="loading-text">Loading Equipment Portal...</h2>
        </div>
      </div>
    );
  }

  // Calculate statistics
  const totalEquipment = equipment.length;
  const availableEquipment = equipment.filter(item => item.available > 0).length;
  const totalRequests = requests.length;
  const pendingRequests = requests.filter(req => req.status === 'Pending').length;
  const approvedRequests = requests.filter(req => req.status === 'Approved').length;

  return (
    <div className="dashboard-layout">
      <Navigation 
        currentPage={currentPage}
        userRole={user.role}
        userInfo={user}
        onNavigate={setCurrentPage}
        onLogout={onLogout}
      />

      <div className="dashboard-container">
        {error && (
          <div className="error-banner">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10" strokeWidth="2"/>
              <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" strokeLinecap="round"/>
              <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            {error}
          </div>
        )}

        {/* Hero Banner */}
        <div className="hero-banner">
          <div className="hero-content">
            <h1 className="hero-title">ABC School Equipment Portal</h1>
            <p className="hero-subtitle">Browse and borrow equipment for your academic needs</p>
            
            {/* Search Bar */}
            <div className="search-container">
              <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8" strokeWidth="2"/>
                <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                className="search-input"
                placeholder="Search equipment by name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="stats-overview">
          <div className="stat-box">
            <div className="stat-icon-box" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">{totalEquipment}</span>
              <span className="stat-label">Total Items</span>
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-icon-box" style={{background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">{availableEquipment}</span>
              <span className="stat-label">Available Now</span>
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-icon-box" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">{totalRequests}</span>
              <span className="stat-label">Total Requests</span>
            </div>
          </div>

          <div className="stat-box">
            <div className="stat-icon-box" style={{background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-value">{pendingRequests}</span>
              <span className="stat-label">Pending</span>
            </div>
          </div>
        </div>

        {/* Filters and Sorting */}
        <div className="filter-bar">
          <div className="filter-section">
            <span className="filter-label">Category:</span>
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="sort-section">
            <span className="filter-label">Sort by:</span>
            <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Name</option>
              <option value="availability">Availability</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>

        {/* Equipment Grid */}
        <div className="equipment-grid">
          {filteredEquipment.length === 0 ? (
            <div className="empty-state">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8" strokeWidth="2"/>
                <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <h3>No equipment found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredEquipment.map((item) => {
              const imageStyle = getEquipmentImage(item.category, item.name);
              const availabilityPercent = (item.available / item.quantity) * 100;
              
              return (
                <div key={item._id} className="product-card">
                  {/* Product Image */}
                  <div className="product-image" style={{background: imageStyle.background}}>
                    <span className="product-icon">{imageStyle.icon}</span>
                    {item.available === 0 && (
                      <div className="out-of-stock-badge">Out of Stock</div>
                    )}
                    {item.available > 0 && item.available <= 2 && (
                      <div className="low-stock-badge">Low Stock</div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="product-info">
                    <span className="product-category">{item.category}</span>
                    <h3 className="product-name">{item.name}</h3>
                    <p className="product-description">{item.description}</p>

                    {/* Availability Bar */}
                    <div className="availability-section">
                      <div className="availability-header">
                        <span className="availability-label">Availability</span>
                        <span className={`availability-count ${item.available > 0 ? 'in-stock' : 'out-of-stock'}`}>
                          {item.available}/{item.quantity} units
                        </span>
                      </div>
                      <div className="availability-bar">
                        <div 
                          className="availability-fill" 
                          style={{
                            width: `${availabilityPercent}%`,
                            background: availabilityPercent > 50 ? '#10b981' : availabilityPercent > 20 ? '#f59e0b' : '#ef4444'
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="product-details">
                      <div className="detail-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeWidth="2"/>
                        </svg>
                        <span>{item.condition || 'Good'} Condition</span>
                      </div>
                      <div className="detail-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" strokeWidth="2"/>
                          <line x1="7" y1="7" x2="7.01" y2="7" strokeWidth="2"/>
                        </svg>
                        <span>{item.serialNumber || 'N/A'}</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button 
                      className={`borrow-btn ${item.available === 0 ? 'disabled' : ''}`}
                      disabled={item.available === 0}
                    >
                      {item.available === 0 ? (
                        <>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                            <line x1="15" y1="9" x2="9" y2="15" strokeWidth="2"/>
                            <line x1="9" y1="9" x2="15" y2="15" strokeWidth="2"/>
                          </svg>
                          Unavailable
                        </>
                      ) : (
                        <>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M9 11l3 3L22 4" strokeWidth="2" strokeLinecap="round"/>
                            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeWidth="2"/>
                          </svg>
                          Request to Borrow
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Recent Requests Section */}
        {requests.length > 0 && (
          <div className="recent-requests-section">
            <h2 className="section-heading">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeWidth="2"/>
                <polyline points="14 2 14 8 20 8" strokeWidth="2"/>
              </svg>
              {user.role === 'student' ? 'My Recent Requests' : 'Recent Requests'}
            </h2>

            <div className="requests-grid">
              {requests.slice(0, 6).map((request) => (
                <div key={request._id} className="request-card">
                  <div className="request-header">
                    <h4 className="request-equipment-name">{request.equipment.name}</h4>
                    <span className={`status-badge status-${request.status.toLowerCase()}`}>
                      {request.status}
                    </span>
                  </div>
                  
                  <div className="request-body">
                    <div className="request-detail">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="2"/>
                        <circle cx="12" cy="7" r="4" strokeWidth="2"/>
                      </svg>
                      <span>{request.student.fullName || request.student.name}</span>
                    </div>
                    
                    <div className="request-detail">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2"/>
                        <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2"/>
                        <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2"/>
                        <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2"/>
                      </svg>
                      <span>{new Date(request.borrowDate).toLocaleDateString()}</span>
                    </div>

                    <p className="request-purpose">{request.purpose}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
  const availableEquipment = equipment.filter(item => item.available > 0).length;
  const totalRequests = requests.length;
  const pendingRequests = requests.filter(req => req.status === 'Pending').length;
  const approvedRequests = requests.filter(req => req.status === 'Approved').length;
  const rejectedRequests = requests.filter(req => req.status === 'Rejected').length;

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-info">
            <h1>Welcome back, {user.fullName}!</h1>
            <p>{user.role} Control Center</p>
          </div>
          <button className="logout-button" onClick={onLogout}>
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-main">
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {/* Statistics Cards - 6 Columns */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-icon">📦</span>
            <span className="stat-number">{totalEquipment}</span>
            <span className="stat-label">Total Equipment</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">✅</span>
            <span className="stat-number">{availableEquipment}</span>
            <span className="stat-label">Available Now</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">��</span>
            <span className="stat-number">{totalRequests}</span>
            <span className="stat-label">Total Requests</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⏳</span>
            <span className="stat-number">{pendingRequests}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🎯</span>
            <span className="stat-number">{approvedRequests}</span>
            <span className="stat-label">Approved</span>
          </div>
          <div className="stat-card">
            <span className="stat-icon">❌</span>
            <span className="stat-number">{rejectedRequests}</span>
            <span className="stat-label">Rejected</span>
          </div>
        </div>

        {/* Main Content Grid - 3 Columns */}
        <div className="content-grid">
          {/* Equipment Section - Takes 2/3 width */}
          <div className="equipment-section">
            <div className="section-header">
              <h2 className="section-title">
                🏢 Equipment Inventory Management
              </h2>
            </div>
            <div className="section-content">
              {equipment.length === 0 ? (
                <div className="empty-state">
                  📦 No equipment available in the system
                </div>
              ) : (
                equipment.map((item) => (
                  <div key={item._id} className="equipment-item">
                    <div className="equipment-name">{item.name}</div>
                    <div className="equipment-details">
                      <span className="equipment-category">{item.category}</span>
                      <span className={`equipment-availability ${item.available > 0 ? 'available' : 'unavailable'}`}>
                        {item.available}/{item.quantity} units available
                      </span>
                    </div>
                    <div className="equipment-description">{item.description}</div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Requests Section */}
          <div className="requests-section">
            <div className="section-header">
              <h2 className="section-title">
                📋 {user.role === 'student' ? 'My Requests' : 'All Requests'}
              </h2>
            </div>
            <div className="section-content">
              {requests.length === 0 ? (
                <div className="empty-state">
                  📝 No requests in the system
                </div>
              ) : (
                requests.map((request) => (
                  <div key={request._id} className="request-item">
                    <div className="request-equipment">{request.equipment.name}</div>
                    <div className="request-student">👤 {request.student.fullName}</div>
                    <div className="request-status-row">
                      <span className={`request-status status-${request.status.toLowerCase()}`}>
                        {request.status}
                      </span>
                    </div>
                    <div className="request-purpose">📝 {request.purpose}</div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="requests-section">
            <div className="section-header">
              <h2 className="section-title">
                🚀 System Tools
              </h2>
            </div>
            <div className="section-content">
              <div style={{padding: '20px'}}>
                <div style={{marginBottom: '20px'}}>
                  <h3 style={{color: '#1a202c', marginBottom: '15px', fontSize: '18px'}}>User Information</h3>
                  <div style={{background: '#f8fafc', padding: '15px', borderRadius: '10px', marginBottom: '15px'}}>
                    <p><strong>Name:</strong> {user.fullName}</p>
                    <p><strong>Role:</strong> {user.role}</p>
                    <p><strong>Username:</strong> {user.username}</p>
                  </div>
                </div>
                
                <div style={{marginBottom: '20px'}}>
                  <h3 style={{color: '#1a202c', marginBottom: '15px', fontSize: '18px'}}>Quick Stats</h3>
                  <div style={{background: '#f8fafc', padding: '15px', borderRadius: '10px'}}>
                    <p><strong>Active Equipment:</strong> {availableEquipment}</p>
                    <p><strong>Total Categories:</strong> {[...new Set(equipment.map(e => e.category))].length}</p>
                    <p><strong>Request Rate:</strong> {totalRequests > 0 ? Math.round((approvedRequests/totalRequests)*100) : 0}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Row - 6 Columns */}
        <div className="actions-row">
          <h2 className="section-title" style={{marginBottom: '0', textAlign: 'center'}}>
            🎯 Quick Actions & System Management
          </h2>
          <div className="actions-grid">
            <button className="action-button primary">
              <span className="action-icon">➕</span>
              Add Equipment
            </button>
            <button className="action-button success">
              <span className="action-icon">📝</span>
              New Request
            </button>
            <button className="action-button warning">
              <span className="action-icon">📊</span>
              View Reports
            </button>
            <button className="action-button info">
              <span className="action-icon">⚙️</span>
              Settings
            </button>
            <button className="action-button primary">
              <span className="action-icon">👥</span>
              Manage Users
            </button>
            <button className="action-button success">
              <span className="action-icon">📈</span>
              Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
