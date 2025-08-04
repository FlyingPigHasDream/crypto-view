import React, { useState, useEffect } from 'react';
import JobCard from './JobCard';
import { fetchJobs, searchJobs } from '../services/jobApi';
import './JobList.css';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');

  useEffect(() => {
    loadJobs();
    // 每10分钟刷新一次数据
    const interval = setInterval(loadJobs, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchJobs();
      setJobs(data);
    } catch (err) {
      setError('获取招聘信息失败，请稍后重试');
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (term) => {
    if (!term.trim()) {
      loadJobs();
      return;
    }
    
    try {
      setLoading(true);
      const results = await searchJobs(term);
      setJobs(results);
    } catch (err) {
      setError('搜索失败，请稍后重试');
      console.error('Error searching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesType = filterType === 'all' || job.type === filterType;
    const matchesLocation = filterLocation === 'all' || 
                           job.location.includes(filterLocation) || 
                           (filterLocation === 'remote' && job.isRemote);
    return matchesType && matchesLocation;
  });

  const jobTypes = ['全职', '兼职', '合同工', '实习'];
  const locations = ['北京', '上海', '深圳', '杭州', '广州', '成都', 'remote'];

  if (loading && jobs.length === 0) {
    return (
      <div className="job-list-container">
        <div className="job-list-header">
          <h2>🚀 Web3 招聘机会</h2>
          <p>发现最新的区块链和加密货币行业职位</p>
        </div>
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>正在加载招聘信息...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="job-list-container">
        <div className="job-list-header">
          <h2>🚀 Web3 招聘机会</h2>
          <p>发现最新的区块链和加密货币行业职位</p>
        </div>
        <div className="error-state">
          <p>{error}</p>
          <button onClick={loadJobs} className="retry-btn">
            重新加载
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="job-list-container">
      <div className="job-list-header">
        <h2>🚀 Web3 招聘机会</h2>
        <p>发现最新的区块链和加密货币行业职位</p>
        
        <div className="job-stats">
          <div className="stat-item">
            <span className="stat-number">{jobs.length}</span>
            <span className="stat-label">职位总数</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{jobs.filter(job => job.isRemote).length}</span>
            <span className="stat-label">远程职位</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{new Set(jobs.map(job => job.company)).size}</span>
            <span className="stat-label">招聘公司</span>
          </div>
        </div>
      </div>

      <div className="job-filters">
        <div className="search-bar">
          <input
            type="text"
            placeholder="搜索职位、公司或技能..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              handleSearch(e.target.value);
            }}
            className="search-input"
          />
          <div className="search-icon">🔍</div>
        </div>
        
        <div className="filter-row">
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
          >
            <option value="all">所有类型</option>
            {jobTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          
          <select 
            value={filterLocation} 
            onChange={(e) => setFilterLocation(e.target.value)}
            className="filter-select"
          >
            <option value="all">所有地区</option>
            {locations.map(location => (
              <option key={location} value={location}>
                {location === 'remote' ? '远程工作' : location}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="job-list">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job, index) => (
            <JobCard key={`${job.company}-${job.title}-${index}`} job={job} />
          ))
        ) : (
          <div className="no-jobs">
            <div className="no-jobs-icon">💼</div>
            <h3>暂无匹配的职位</h3>
            <p>尝试调整搜索条件或筛选器</p>
          </div>
        )}
      </div>
      
      {loading && jobs.length > 0 && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <span>更新中...</span>
        </div>
      )}
    </div>
  );
};

export default JobList;