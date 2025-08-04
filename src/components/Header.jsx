import React from 'react';
import './Header.css';

const Header = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'jobs', label: '招聘' },
    { id: 'news', label: '新闻' }
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src="/cryptojobs-logo.svg" alt="CryptoJobs Logo" className="logo-icon" />
          <div className="logo-text">
            <h1>CryptoJobs</h1>
            <span className="logo-subtitle">Web3人才招聘平台</span>
          </div>
        </div>
        
        <nav className="nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;