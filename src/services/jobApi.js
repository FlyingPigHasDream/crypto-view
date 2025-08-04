// Mock数据 - 实际项目中这些数据会从后端API获取
const mockJobs = [
  {
    id: 1,
    title: "区块链开发工程师",
    company: "币安 Binance",
    location: "上海",
    type: "全职",
    salary: "30K-50K",
    description: "负责区块链底层技术开发，智能合约编写，DeFi协议开发。参与核心交易系统的设计与优化，确保系统的安全性和稳定性。",
    requirements: [
      "3年以上区块链开发经验",
      "精通Solidity、Go或Rust",
      "熟悉以太坊、BSC等主流公链",
      "有DeFi项目开发经验优先",
      "良好的英语读写能力"
    ],
    tags: ["Solidity", "DeFi", "智能合约", "以太坊", "Go"],
    postedDate: "2024-01-15",
    contactEmail: "jobs@binance.com",
    companyLogo: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=100&h=100&fit=crop&crop=center",
    isRemote: false,
    experience: "3-5年"
  },
  {
    id: 2,
    title: "Web3前端开发工程师",
    company: "Uniswap Labs",
    location: "北京",
    type: "全职",
    salary: "25K-40K",
    description: "开发下一代去中心化交易所前端界面，优化用户体验，集成Web3钱包，实现DApp功能。",
    requirements: [
      "2年以上前端开发经验",
      "精通React、TypeScript",
      "熟悉Web3.js、Ethers.js",
      "有DApp开发经验",
      "了解MetaMask等钱包集成"
    ],
    tags: ["React", "Web3", "DApp", "TypeScript", "MetaMask"],
    postedDate: "2024-01-14",
    contactEmail: "careers@uniswap.org",
    companyLogo: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=100&h=100&fit=crop&crop=center",
    isRemote: true,
    experience: "2-4年"
  },
  {
    id: 3,
    title: "NFT产品经理",
    company: "OpenSea",
    location: "深圳",
    type: "全职",
    salary: "35K-60K",
    description: "负责NFT市场产品规划和设计，分析用户需求，制定产品策略，推动NFT生态发展。",
    requirements: [
      "3年以上产品经理经验",
      "深度了解NFT和数字藏品",
      "有区块链产品经验优先",
      "优秀的数据分析能力",
      "良好的沟通协调能力"
    ],
    tags: ["NFT", "产品管理", "数字藏品", "区块链", "用户体验"],
    postedDate: "2024-01-13",
    contactEmail: "pm@opensea.io",
    companyLogo: "https://images.unsplash.com/photo-1618044733300-9472054094ee?w=100&h=100&fit=crop&crop=center",
    isRemote: false,
    experience: "3-6年"
  },
  {
    id: 4,
    title: "DeFi量化研究员",
    company: "Compound Labs",
    location: "杭州",
    type: "全职",
    salary: "40K-70K",
    description: "研究DeFi协议机制，开发量化交易策略，分析链上数据，为投资决策提供支持。",
    requirements: [
      "金融工程或数学相关专业",
      "熟悉DeFi协议原理",
      "精通Python数据分析",
      "有量化交易经验优先",
      "强大的数学建模能力"
    ],
    tags: ["DeFi", "量化交易", "Python", "数据分析", "金融工程"],
    postedDate: "2024-01-12",
    contactEmail: "research@compound.finance",
    companyLogo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop&crop=center",
    isRemote: true,
    experience: "2-5年"
  },
  {
    id: 5,
    title: "区块链安全工程师",
    company: "ConsenSys",
    location: "广州",
    type: "全职",
    salary: "35K-55K",
    description: "负责智能合约安全审计，漏洞挖掘与修复，安全工具开发，保障区块链系统安全。",
    requirements: [
      "3年以上安全相关经验",
      "熟悉智能合约安全审计",
      "了解常见攻击手法",
      "精通Solidity代码审计",
      "有渗透测试经验优先"
    ],
    tags: ["安全审计", "智能合约", "漏洞挖掘", "Solidity", "渗透测试"],
    postedDate: "2024-01-11",
    contactEmail: "security@consensys.net",
    companyLogo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop&crop=center",
    isRemote: false,
    experience: "3-7年"
  },
  {
    id: 6,
    title: "Web3运营专员",
    company: "Polygon",
    location: "成都",
    type: "全职",
    salary: "15K-25K",
    description: "负责Web3社区运营，用户增长策略制定，活动策划执行，KOL合作管理。",
    requirements: [
      "2年以上运营经验",
      "深度了解Web3生态",
      "有社区运营经验",
      "优秀的文案策划能力",
      "熟悉海外社交媒体"
    ],
    tags: ["社区运营", "用户增长", "活动策划", "KOL合作", "Web3"],
    postedDate: "2024-01-10",
    contactEmail: "community@polygon.technology",
    companyLogo: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=100&h=100&fit=crop&crop=center",
    isRemote: true,
    experience: "2-4年"
  },
  {
    id: 7,
    title: "区块链架构师",
    company: "Chainlink",
    location: "北京",
    type: "全职",
    salary: "50K-80K",
    description: "设计区块链系统架构，制定技术方案，指导团队开发，确保系统可扩展性和性能。",
    requirements: [
      "5年以上架构设计经验",
      "深度理解区块链技术",
      "精通分布式系统设计",
      "有大型项目架构经验",
      "优秀的技术领导能力"
    ],
    tags: ["系统架构", "分布式系统", "技术领导", "区块链", "性能优化"],
    postedDate: "2024-01-09",
    contactEmail: "architect@chainlink.com",
    companyLogo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center",
    isRemote: false,
    experience: "5-10年"
  },
  {
    id: 8,
    title: "加密货币交易员",
    company: "FTX",
    location: "上海",
    type: "全职",
    salary: "30K-100K",
    description: "执行加密货币交易策略，管理投资组合，分析市场趋势，控制交易风险。",
    requirements: [
      "2年以上交易经验",
      "熟悉加密货币市场",
      "优秀的风险控制能力",
      "快速的市场反应能力",
      "抗压能力强"
    ],
    tags: ["加密货币", "交易策略", "风险控制", "市场分析", "投资组合"],
    postedDate: "2024-01-08",
    contactEmail: "trading@ftx.com",
    companyLogo: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=100&h=100&fit=crop&crop=center",
    isRemote: false,
    experience: "2-6年"
  }
];

// 模拟API延迟
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// 获取所有招聘信息
export const fetchJobs = async () => {
  await delay(800); // 模拟网络延迟
  return mockJobs;
};

// 搜索招聘信息
export const searchJobs = async (query) => {
  await delay(500);
  const lowercaseQuery = query.toLowerCase();
  
  return mockJobs.filter(job => 
    job.title.toLowerCase().includes(lowercaseQuery) ||
    job.company.toLowerCase().includes(lowercaseQuery) ||
    job.description.toLowerCase().includes(lowercaseQuery) ||
    job.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
    job.requirements.some(req => req.toLowerCase().includes(lowercaseQuery))
  );
};

// 根据ID获取特定职位详情
export const fetchJobById = async (id) => {
  await delay(300);
  return mockJobs.find(job => job.id === id);
};

// 根据公司获取职位
export const fetchJobsByCompany = async (company) => {
  await delay(400);
  return mockJobs.filter(job => job.company.toLowerCase().includes(company.toLowerCase()));
};

// 根据地区获取职位
export const fetchJobsByLocation = async (location) => {
  await delay(400);
  return mockJobs.filter(job => 
    job.location.toLowerCase().includes(location.toLowerCase()) ||
    (location.toLowerCase() === 'remote' && job.isRemote)
  );
};

// 获取热门标签
export const getPopularTags = async () => {
  await delay(200);
  const tagCounts = {};
  
  mockJobs.forEach(job => {
    job.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  
  return Object.entries(tagCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([tag, count]) => ({ tag, count }));
};

// 获取统计信息
export const getJobStats = async () => {
  await delay(300);
  
  return {
    totalJobs: mockJobs.length,
    remoteJobs: mockJobs.filter(job => job.isRemote).length,
    companies: new Set(mockJobs.map(job => job.company)).size,
    locations: new Set(mockJobs.map(job => job.location)).size,
    jobTypes: new Set(mockJobs.map(job => job.type)).size
  };
};