import React, { useState, useEffect } from 'react';
import NewsCard from './NewsCard';
import { fetchCryptoNews } from '../services/newsApi';
import './NewsList.css';

const NewsList = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        const newsData = await fetchCryptoNews();
        setNews(newsData);
        setError(null);
      } catch (err) {
        setError('Failed to fetch cryptocurrency news');
        console.error('Error fetching news:', err);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
    
    // 每5分钟刷新一次新闻
    const interval = setInterval(loadNews, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="news-list-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <span>正在加载加密货币新闻...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="news-list-container">
        <div className="error">
          <span>📰</span>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            重新加载
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="news-list-container">
      <h2 className="news-list-title">加密货币最新资讯</h2>
      <div className="news-grid">
        {news.map((article, index) => (
          <NewsCard key={`${article.url}-${index}`} news={article} />
        ))}
      </div>
      
      {news.length === 0 && (
        <div className="no-news">
          <span>📰</span>
          <p>暂无新闻数据</p>
        </div>
      )}
    </div>
  );
};

export default NewsList;