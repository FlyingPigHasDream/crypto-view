// 新闻API服务
// 使用NewsAPI.org获取加密货币相关新闻
const NEWS_API_KEY = 'demo'; // 在生产环境中需要替换为真实的API密钥
const NEWS_BASE_URL = 'https://newsapi.org/v2';

/**
 * 获取加密货币相关新闻
 * @param {number} pageSize - 每页新闻数量，默认20
 * @returns {Promise<Array>} 新闻数据数组
 */
export const fetchCryptoNews = async (pageSize = 20) => {
  try {
    // 由于NewsAPI在客户端有CORS限制，这里使用模拟数据
    // 在实际生产环境中，应该通过后端代理或使用其他新闻API
    
    // 模拟新闻数据
    const mockNews = [
      {
        title: "比特币价格突破新高，市场情绪乐观",
        description: "比特币价格在过去24小时内上涨超过5%，突破了之前的阻力位，分析师认为这是由于机构投资者的持续买入和市场对加密货币的信心增强。",
        url: "https://example.com/bitcoin-new-high",
        urlToImage: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400",
        publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        source: { name: "CryptoNews" }
      },
      {
        title: "以太坊2.0升级进展顺利，网络性能显著提升",
        description: "以太坊网络的最新升级已经成功实施，交易速度提升了40%，同时gas费用降低了30%，这对DeFi生态系统来说是一个重大利好。",
        url: "https://example.com/ethereum-upgrade",
        urlToImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400",
        publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        source: { name: "BlockchainDaily" }
      },
      {
        title: "央行数字货币(CBDC)试点项目在多国启动",
        description: "包括中国、欧盟和美国在内的多个国家和地区正在加速推进央行数字货币的研发和试点工作，这可能会重塑全球金融体系。",
        url: "https://example.com/cbdc-pilot",
        urlToImage: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400",
        publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        source: { name: "FinTech Today" }
      },
      {
        title: "NFT市场回暖，艺术品交易量大幅增长",
        description: "NFT市场在经历了一段时间的低迷后开始回暖，艺术品类NFT的交易量在过去一周内增长了150%，显示出市场对数字艺术品的重新关注。",
        url: "https://example.com/nft-market-recovery",
        urlToImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400",
        publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        source: { name: "NFT Weekly" }
      },
      {
        title: "DeFi协议遭受黑客攻击，损失超过1000万美元",
        description: "一个知名的DeFi协议在昨天遭受了智能合约漏洞攻击，黑客利用闪电贷漏洞窃取了价值超过1000万美元的加密货币，团队正在调查并制定补偿方案。",
        url: "https://example.com/defi-hack",
        urlToImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400",
        publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        source: { name: "DeFi Security" }
      },
      {
        title: "加密货币监管政策趋于明朗，行业发展迎来新机遇",
        description: "多个国家的监管机构发布了更加明确的加密货币监管框架，为行业的健康发展提供了法律保障，预计将吸引更多传统金融机构进入这一领域。",
        url: "https://example.com/crypto-regulation",
        urlToImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
        publishedAt: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString(),
        source: { name: "Regulatory Watch" }
      }
    ];
    
    // 模拟API延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return mockNews.slice(0, pageSize);
    
  } catch (error) {
    console.error('Error fetching crypto news:', error);
    throw error;
  }
};

/**
 * 真实的NewsAPI调用函数（需要后端代理）
 * 由于CORS限制，这个函数在客户端无法直接使用
 */
export const fetchCryptoNewsFromAPI = async (pageSize = 20) => {
  try {
    const keywords = 'cryptocurrency OR bitcoin OR ethereum OR blockchain OR crypto';
    const response = await fetch(
      `${NEWS_BASE_URL}/everything?q=${encodeURIComponent(keywords)}&sortBy=publishedAt&pageSize=${pageSize}&apiKey=${NEWS_API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.articles || [];
  } catch (error) {
    console.error('Error fetching news from API:', error);
    throw error;
  }
};

/**
 * 搜索特定关键词的新闻
 * @param {string} query - 搜索关键词
 * @param {number} pageSize - 每页新闻数量
 * @returns {Promise<Array>} 搜索结果数组
 */
export const searchNews = async (query, pageSize = 10) => {
  try {
    // 这里也使用模拟数据，实际应用中需要真实的API调用
    const allNews = await fetchCryptoNews(50);
    const filteredNews = allNews.filter(article => 
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.description.toLowerCase().includes(query.toLowerCase())
    );
    
    return filteredNews.slice(0, pageSize);
  } catch (error) {
    console.error('Error searching news:', error);
    throw error;
  }
};