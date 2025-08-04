import React from 'react';
import './JobCard.css';

const JobCard = ({ job }) => {
  const {
    title,
    company,
    location,
    type,
    salary,
    description,
    requirements,
    tags,
    postedDate,
    contactEmail,
    companyLogo,
    isRemote,
    experience
  } = job;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1天前';
    if (diffDays < 7) return `${diffDays}天前`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)}周前`;
    return `${Math.ceil(diffDays / 30)}个月前`;
  };

  const handleApply = () => {
    window.open(`mailto:${contactEmail}?subject=应聘${title}职位&body=您好，我对${title}职位很感兴趣，希望能够了解更多详情。`, '_blank');
  };

  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="company-info">
          <div className="company-logo">
            {companyLogo ? (
              <img src={companyLogo} alt={company} />
            ) : (
              <div className="company-logo-placeholder">
                {company.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="job-basic-info">
            <h3 className="job-title">{title}</h3>
            <div className="company-name">{company}</div>
            <div className="job-meta">
              <span className="location">
                📍 {isRemote ? '远程' : location}
              </span>
              <span className="job-type">{type}</span>
              <span className="experience">💼 {experience}</span>
            </div>
          </div>
        </div>
        <div className="job-salary">
          {salary && <span className="salary">{salary}</span>}
          <span className="posted-date">{formatDate(postedDate)}</span>
        </div>
      </div>

      <div className="job-description">
        <p>{description}</p>
      </div>

      <div className="job-requirements">
        <h4>职位要求：</h4>
        <ul>
          {requirements.map((req, index) => (
            <li key={index}>{req}</li>
          ))}
        </ul>
      </div>

      <div className="job-tags">
        {tags.map((tag, index) => (
          <span key={index} className="job-tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="job-actions">
        <button className="apply-btn" onClick={handleApply}>
          立即申请
        </button>
        <button className="save-btn">
          💾 收藏
        </button>
      </div>
    </div>
  );
};

export default JobCard;