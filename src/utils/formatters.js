/**
 * 格式化价格显示
 * @param {number} price - 价格数值
 * @param {string} currency - 货币符号，默认为USD
 * @returns {string} 格式化后的价格字符串
 */
export const formatPrice = (price, currency = 'USD') => {
  if (price === null || price === undefined) return 'N/A';
  
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: price < 1 ? 6 : 2,
  });
  
  return formatter.format(price);
};

/**
 * 格式化百分比变化
 * @param {number} percentage - 百分比数值
 * @returns {string} 格式化后的百分比字符串
 */
export const formatPercentage = (percentage) => {
  if (percentage === null || percentage === undefined) return 'N/A';
  
  const sign = percentage > 0 ? '+' : '';
  return `${sign}${percentage.toFixed(2)}%`;
};

/**
 * 格式化市值
 * @param {number} marketCap - 市值数值
 * @returns {string} 格式化后的市值字符串
 */
export const formatMarketCap = (marketCap) => {
  if (marketCap === null || marketCap === undefined) return 'N/A';
  
  if (marketCap >= 1e12) {
    return `$${(marketCap / 1e12).toFixed(2)}T`;
  } else if (marketCap >= 1e9) {
    return `$${(marketCap / 1e9).toFixed(2)}B`;
  } else if (marketCap >= 1e6) {
    return `$${(marketCap / 1e6).toFixed(2)}M`;
  } else if (marketCap >= 1e3) {
    return `$${(marketCap / 1e3).toFixed(2)}K`;
  } else {
    return `$${marketCap.toFixed(2)}`;
  }
};

/**
 * 格式化交易量
 * @param {number} volume - 交易量数值
 * @returns {string} 格式化后的交易量字符串
 */
export const formatVolume = (volume) => {
  return formatMarketCap(volume); // 使用相同的格式化逻辑
};

/**
 * 获取价格变化的颜色类名
 * @param {number} change - 价格变化值
 * @returns {string} CSS类名
 */
export const getPriceChangeColor = (change) => {
  if (change > 0) return 'positive';
  if (change < 0) return 'negative';
  return 'neutral';
};

/**
 * 格式化时间戳
 * @param {string|number} timestamp - 时间戳
 * @returns {string} 格式化后的时间字符串
 */
export const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};