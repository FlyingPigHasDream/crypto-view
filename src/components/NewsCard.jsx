import React from 'react';
import './NewsCard.css';

const NewsCard = ({ news }) => {
  const { title, description, url, urlToImage, publishedAt, source } = news;
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  return (
    <div className="news-card">
      {urlToImage && (
        <div className="news-image">
          <img src={urlToImage} alt={title} onError={(e) => {
            e.target.style.display = 'none';
          }} />
        </div>
      )}
      
      <div className="news-content">
        <div className="news-header">
          <h3 className="news-title">
            <a href={url} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          </h3>
          <div className="news-meta">
            <span className="news-source">{source?.name}</span>
            <span className="news-date">{formatDate(publishedAt)}</span>
          </div>
        </div>
        
        {description && (
          <p className="news-description">{description}</p>
        )}
        
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="read-more-btn"
        >
          阅读全文 →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;