import React, { useState, useEffect, useMemo } from 'react';
import './Unilist.css';
import { demoUniversities } from './Unidata';

const UniversityList = () => {
  const [universities, setUniversities] = useState([]);
  const [filteredUniversities, setFilteredUniversities] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showExpired, setShowExpired] = useState(true);
  const [deadlineFilter, setDeadlineFilter] = useState('all');

  // Initialize universities on component mount
  useEffect(() => {
    setUniversities(demoUniversities);
    setFilteredUniversities(demoUniversities);
  }, []);

  // Enhanced filtering and sorting logic
  useEffect(() => {
    let results = [...universities];
    
    // Filter by search term (name, details, requirements)
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      results = results.filter(uni => 
        uni.name.toLowerCase().includes(searchLower) ||
        uni.details.toLowerCase().includes(searchLower) ||
        uni.requirements.toLowerCase().includes(searchLower) ||
        uni.country.toLowerCase().includes(searchLower)
      );
    }
    
    // Filter by country
    if (selectedCountry !== 'All') {
      results = results.filter(uni => uni.country === selectedCountry);
    }

    // Filter by deadline status
    if (!showExpired) {
      results = results.filter(uni => {
        const deadline = new Date(uni.deadline);
        return deadline > new Date();
      });
    }

    // Filter by deadline timeframe
    if (deadlineFilter !== 'all') {
      const now = new Date();
      results = results.filter(uni => {
        const deadline = new Date(uni.deadline);
        const daysLeft = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
        
        switch (deadlineFilter) {
          case 'week':
            return daysLeft <= 7 && daysLeft > 0;
          case 'month':
            return daysLeft <= 30 && daysLeft > 0;
          case 'expired':
            return daysLeft <= 0;
          default:
            return true;
        }
      });
    }
    
    // Sort results
    results.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'country':
          aValue = a.country.toLowerCase();
          bValue = b.country.toLowerCase();
          break;
        case 'deadline':
          aValue = new Date(a.deadline);
          bValue = new Date(b.deadline);
          break;
        default:
          return 0;
      }
      
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
    
    setFilteredUniversities(results);
  }, [searchTerm, selectedCountry, universities, sortBy, sortOrder, showExpired, deadlineFilter]);

  const toggleDetails = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const calculateTimeLeft = (deadline) => {
    const difference = new Date(deadline) - new Date();
    if (difference <= 0) return { expired: true };

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    return {
      expired: false,
      soon: days <= 7,
      days,
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCountry('All');
    setSortBy('name');
    setSortOrder('asc');
    setShowExpired(true);
    setDeadlineFilter('all');
  };

  // Get unique countries for filter
  const countries = useMemo(() => 
    ['All', ...new Set(universities.map(uni => uni.country))].sort(),
    [universities]
  );

  // Statistics
  const stats = useMemo(() => {
    const total = universities.length;
    const expired = universities.filter(uni => new Date(uni.deadline) <= new Date()).length;
    const soonExpiring = universities.filter(uni => {
      const daysLeft = Math.ceil((new Date(uni.deadline) - new Date()) / (1000 * 60 * 60 * 24));
      return daysLeft <= 7 && daysLeft > 0;
    }).length;
    
    return { total, expired, soonExpiring, active: total - expired };
  }, [universities]);

  return (
    <div className="uni-wrapper">
      <div className="header-section">
        <h1 className="uni-title">🎓 Find Your Dream University</h1>
        <p className="uni-subtitle">Discover top universities worldwide with real-time deadline tracking</p>
        
        <div className="stats-container">
          <div className="stat-card">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total Universities</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{stats.active}</span>
            <span className="stat-label">Open Applications</span>
          </div>
          <div className="stat-card warning">
            <span className="stat-number">{stats.soonExpiring}</span>
            <span className="stat-label">Expiring Soon</span>
          </div>
          <div className="stat-card danger">
            <span className="stat-number">{stats.expired}</span>
            <span className="stat-label">Expired</span>
          </div>
        </div>
      </div>

      <div className="controls-section">
        <div className="search-container">
          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Search universities, countries, requirements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>

        <div className="filters-container">
          <div className="filter-group">
            <label>Country:</label>
            <select 
              value={selectedCountry} 
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="country-filter"
            >
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-filter"
            >
              <option value="name">Name</option>
              <option value="country">Country</option>
              <option value="deadline">Deadline</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Order:</label>
            <select 
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value)}
              className="order-filter"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Deadlines:</label>
            <select 
              value={deadlineFilter} 
              onChange={(e) => setDeadlineFilter(e.target.value)}
              className="deadline-filter"
            >
              <option value="all">All Deadlines</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="expired">Expired</option>
            </select>
          </div>

          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showExpired}
                onChange={(e) => setShowExpired(e.target.checked)}
              />
              <span className="checkmark"></span>
              Show Expired
            </label>
          </div>

          <button 
            onClick={clearAllFilters}
            className="clear-filters-btn"
            title="Clear all filters"
          >
            ✕ Clear
          </button>
        </div>
      </div>

      <div className="results-summary">
        {filteredUniversities.length !== universities.length && (
          <p>Showing {filteredUniversities.length} of {universities.length} universities</p>
        )}
      </div>

      {filteredUniversities.length > 0 ? (
        <div className="universities-grid">
          {filteredUniversities.map((uni, index) => {
            const countdown = calculateTimeLeft(uni.deadline);
            const isExpired = countdown.expired;
            const isSoon = countdown.soon && !isExpired;
            
            return (
              <div key={uni.id} className={`uni-card ${isExpired ? 'expired-card' : ''} ${isSoon ? 'soon-card' : ''}`}>
                <div className="uni-header">
                  <div className="uni-info">
                    <h2>{uni.name}</h2>
                    <p className="uni-country">📍 {uni.country}</p>
                    {isSoon && <span className="urgent-badge">⚠️ Urgent</span>}
                    {isExpired && <span className="expired-badge">⛔ Expired</span>}
                  </div>
                  <button
                    className={`details-btn ${openIndex === index ? 'active' : ''}`}
                    onClick={() => toggleDetails(index)}
                  >
                    {openIndex === index ? '▲ Hide' : '▼ Details'}
                  </button>
                </div>

                {openIndex === index && (
                  <div className="uni-details">
                    <div className="detail-section">
                      <h4>🏛️ About</h4>
                      <p>{uni.details}</p>
                    </div>
                    
                    <div className="detail-section">
                      <h4>📋 Requirements</h4>
                      <p>{uni.requirements}</p>
                    </div>
                    
                    <div className="detail-section">
                      <h4>📅 Application Deadline</h4>
                      <p>{new Date(uni.deadline).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</p>
                    </div>
                    
                    <div className="actions-section">
                      <a 
                        href={uni.website} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="uni-link primary"
                      >
                        🌐 Official Website
                      </a>
                      
                    </div>
                  </div>
                )}

                <div className={`countdown-box ${isExpired ? 'expired' : isSoon ? 'soon' : ''}`}>
                  {isExpired ? (
                    <div className="countdown-content">
                      <span className="expired-text">⛔ Application Deadline Passed</span>
                      <small>Deadline was: {new Date(uni.deadline).toLocaleDateString()}</small>
                    </div>
                  ) : (
                    <div className="countdown-content">
                      <div className="time-remaining">
                        <span className="countdown-main">
                          {countdown.days > 0 && `${countdown.days}d `}
                          {countdown.hours}h {countdown.minutes}m {countdown.seconds}s
                        </span>
                        <small>until deadline</small>
                      </div>
                      {isSoon && (
                        <div className="urgent-warning">
                          <span className="soon-badge">🚨 Apply Soon!</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No universities found</h3>
          <p>Try adjusting your search criteria or clearing filters</p>
          <button onClick={clearAllFilters} className="clear-filters-btn">
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default UniversityList;