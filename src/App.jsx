import React, { useState } from 'react';
import Header from './components/Header';
import NewsList from './components/NewsList';
import JobList from './components/JobList';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('jobs');

  const renderContent = () => {
    switch (activeTab) {
      case 'jobs':
        return <JobList />;
      case 'news':
        return <NewsList />;
      default:
        return <JobList />;
    }
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
