// Stocks and ETFs offered on the research pages. For ETFs, `tracks` is the
// index or asset a fund follows and `fee` its yearly expense ratio in percent
// where it is well established (check the fund's factsheet for the latest).
//
// `symbol` is what users see and what Firestore stores (savedStocks,
// savedETFs, investmentAnalysis ids). `dataSymbol` is what the market-data
// provider needs: Indian listings use the .BSE suffix.

export const STOCKS = [
  { symbol: "AAPL", name: "Apple", exchange: "NASDAQ", currency: "USD", blurb: "iPhone, Mac and services" },
  { symbol: "MSFT", name: "Microsoft", exchange: "NASDAQ", currency: "USD", blurb: "Windows, Office and Azure cloud" },
  { symbol: "GOOGL", name: "Alphabet", exchange: "NASDAQ", currency: "USD", blurb: "Google Search, YouTube and Cloud" },
  { symbol: "AMZN", name: "Amazon", exchange: "NASDAQ", currency: "USD", blurb: "Online retail and AWS cloud" },
  { symbol: "NVDA", name: "NVIDIA", exchange: "NASDAQ", currency: "USD", blurb: "Chips that power AI" },
  { symbol: "META", name: "Meta Platforms", exchange: "NASDAQ", currency: "USD", blurb: "Facebook, Instagram and WhatsApp" },
  { symbol: "TSLA", name: "Tesla", exchange: "NASDAQ", currency: "USD", blurb: "Electric cars and batteries" },
  { symbol: "JPM", name: "JPMorgan Chase", exchange: "NYSE", currency: "USD", blurb: "America's largest bank" },
  { symbol: "V", name: "Visa", exchange: "NYSE", currency: "USD", blurb: "Card payments network" },
  { symbol: "UNH", name: "UnitedHealth Group", exchange: "NYSE", currency: "USD", blurb: "US health insurance" },
  { symbol: "RELIANCE", dataSymbol: "RELIANCE.BSE", name: "Reliance Industries", exchange: "BSE", currency: "INR", blurb: "Energy, Jio telecom and retail" },
  { symbol: "TCS", dataSymbol: "TCS.BSE", name: "Tata Consultancy Services", exchange: "BSE", currency: "INR", blurb: "IT services and consulting" },
  { symbol: "HDFCBANK", dataSymbol: "HDFCBANK.BSE", name: "HDFC Bank", exchange: "BSE", currency: "INR", blurb: "India's largest private bank" },
  { symbol: "INFY", dataSymbol: "INFY.BSE", name: "Infosys", exchange: "BSE", currency: "INR", blurb: "IT services and consulting" },
  { symbol: "ICICIBANK", dataSymbol: "ICICIBANK.BSE", name: "ICICI Bank", exchange: "BSE", currency: "INR", blurb: "Private-sector bank" },
  { symbol: "SBIN", dataSymbol: "SBIN.BSE", name: "State Bank of India", exchange: "BSE", currency: "INR", blurb: "India's largest public-sector bank" },
  { symbol: "BHARTIARTL", dataSymbol: "BHARTIARTL.BSE", name: "Bharti Airtel", exchange: "BSE", currency: "INR", blurb: "Mobile and broadband" },
  { symbol: "ITC", dataSymbol: "ITC.BSE", name: "ITC", exchange: "BSE", currency: "INR", blurb: "Packaged foods, hotels and cigarettes" },
  { symbol: "HINDUNILVR", dataSymbol: "HINDUNILVR.BSE", name: "Hindustan Unilever", exchange: "BSE", currency: "INR", blurb: "Soaps, shampoos and everyday goods" },
  { symbol: "LT", dataSymbol: "LT.BSE", name: "Larsen & Toubro", exchange: "BSE", currency: "INR", blurb: "Engineering and construction" },
  { symbol: "MARUTI", dataSymbol: "MARUTI.BSE", name: "Maruti Suzuki", exchange: "BSE", currency: "INR", blurb: "India's biggest carmaker" },
  { symbol: "TITAN", dataSymbol: "TITAN.BSE", name: "Titan Company", exchange: "BSE", currency: "INR", blurb: "Watches, jewellery and eyewear" },
  { symbol: "WIPRO", dataSymbol: "WIPRO.BSE", name: "Wipro", exchange: "BSE", currency: "INR", blurb: "IT services and consulting" },
];

export const ETFS = [
  { symbol: "SPY", name: "SPDR S&P 500 ETF Trust", exchange: "NYSE", currency: "USD", blurb: "500 large US companies", tracks: "S&P 500", fee: 0.0945 },
  { symbol: "VOO", name: "Vanguard S&P 500 ETF", exchange: "NYSE", currency: "USD", blurb: "500 large US companies, very low fee", tracks: "S&P 500", fee: 0.03 },
  { symbol: "IVV", name: "iShares Core S&P 500 ETF", exchange: "NYSE", currency: "USD", blurb: "500 large US companies", tracks: "S&P 500", fee: 0.03 },
  { symbol: "VTI", name: "Vanguard Total Stock Market ETF", exchange: "NYSE", currency: "USD", blurb: "Almost every US-listed company", tracks: "CRSP US Total Market", fee: 0.03 },
  { symbol: "QQQ", name: "Invesco QQQ Trust", exchange: "NASDAQ", currency: "USD", blurb: "Nasdaq-100, tech-heavy", tracks: "Nasdaq-100" },
  { symbol: "VUG", name: "Vanguard Growth ETF", exchange: "NYSE", currency: "USD", blurb: "Fast-growing US companies", tracks: "CRSP US Large Cap Growth", fee: 0.04 },
  { symbol: "VTV", name: "Vanguard Value ETF", exchange: "NYSE", currency: "USD", blurb: "Established, lower-priced US companies", tracks: "CRSP US Large Cap Value", fee: 0.04 },
  { symbol: "VIG", name: "Vanguard Dividend Appreciation ETF", exchange: "NYSE", currency: "USD", blurb: "Companies that keep raising dividends", tracks: "S&P U.S. Dividend Growers", fee: 0.05 },
  { symbol: "VXUS", name: "Vanguard Total International Stock ETF", exchange: "NASDAQ", currency: "USD", blurb: "Companies outside the US", tracks: "FTSE Global All Cap ex US" },
  { symbol: "VEA", name: "Vanguard FTSE Developed Markets ETF", exchange: "NYSE", currency: "USD", blurb: "Europe, Japan and other developed markets", tracks: "FTSE Developed All Cap ex US" },
  { symbol: "IEFA", name: "iShares Core MSCI EAFE ETF", exchange: "NYSE", currency: "USD", blurb: "Developed markets outside North America", tracks: "MSCI EAFE IMI" },
  { symbol: "VWO", name: "Vanguard FTSE Emerging Markets ETF", exchange: "NYSE", currency: "USD", blurb: "China, India, Brazil and more", tracks: "FTSE Emerging Markets All Cap China A" },
  { symbol: "IEMG", name: "iShares Core MSCI Emerging Markets ETF", exchange: "NYSE", currency: "USD", blurb: "Emerging-market companies", tracks: "MSCI Emerging Markets IMI" },
  { symbol: "BND", name: "Vanguard Total Bond Market ETF", exchange: "NASDAQ", currency: "USD", blurb: "US government and company bonds", tracks: "Bloomberg US Aggregate Float Adjusted", fee: 0.03 },
  { symbol: "AGG", name: "iShares Core U.S. Aggregate Bond ETF", exchange: "NYSE", currency: "USD", blurb: "Broad US bond market", tracks: "Bloomberg US Aggregate Bond", fee: 0.03 },
  { symbol: "GLD", name: "SPDR Gold Shares", exchange: "NYSE", currency: "USD", blurb: "Physical gold", tracks: "Price of gold bullion", fee: 0.4 },
  { symbol: "IWF", name: "iShares Russell 1000 Growth ETF", exchange: "NYSE", currency: "USD", blurb: "Large US growth companies", tracks: "Russell 1000 Growth" },
  { symbol: "IJH", name: "iShares Core S&P Mid-Cap ETF", exchange: "NYSE", currency: "USD", blurb: "400 mid-sized US companies", tracks: "S&P MidCap 400" },
  { symbol: "IJR", name: "iShares Core S&P Small-Cap ETF", exchange: "NYSE", currency: "USD", blurb: "600 small US companies", tracks: "S&P SmallCap 600" },
  { symbol: "VO", name: "Vanguard Mid-Cap ETF", exchange: "NYSE", currency: "USD", blurb: "Mid-sized US companies", tracks: "CRSP US Mid Cap" },
  { symbol: "VGT", name: "Vanguard Information Technology ETF", exchange: "NYSE", currency: "USD", blurb: "US technology sector", tracks: "MSCI US IMI Information Technology" },
  { symbol: "RSP", name: "Invesco S&P 500 Equal Weight ETF", exchange: "NYSE", currency: "USD", blurb: "S&P 500 with every company weighted equally", tracks: "S&P 500 Equal Weight", fee: 0.2 },
  { symbol: "NIFTYBEES", dataSymbol: "NIFTYBEES.BSE", name: "Nippon India ETF Nifty 50 BeES", exchange: "BSE", currency: "INR", blurb: "India's 50 largest companies", tracks: "Nifty 50" },
  { symbol: "GOLDBEES", dataSymbol: "GOLDBEES.BSE", name: "Nippon India ETF Gold BeES", exchange: "BSE", currency: "INR", blurb: "Gold, priced in rupees", tracks: "Domestic price of gold" },
];

const KNOWN = new Map([...STOCKS, ...ETFS].map((a) => [a.symbol, a]));

/** Look up an asset, or build a minimal entry for a ticker the user added. */
export function assetFor(symbol, name) {
  const known = KNOWN.get(symbol);
  if (known) return known;
  const indian = /\.BSE$/i.test(symbol);
  return {
    symbol,
    name: name || symbol.replace(/\.BSE$/i, ""),
    exchange: indian ? "BSE" : "",
    currency: indian ? "INR" : "USD",
    blurb: "Added by you",
    custom: true,
  };
}

/** The ticker the market-data provider needs. */
export const dataSymbolFor = (asset) => asset.dataSymbol || asset.symbol;

/** Link to a free, detailed public page for the asset. */
export function researchUrl(asset, kind) {
  const base = asset.symbol.replace(/\.BSE$/i, "");
  if (asset.exchange === "BSE") return `https://www.google.com/finance/quote/${base}:${kind === "etf" ? "BOM" : "NSE"}`;
  return `https://stockanalysis.com/${kind === "etf" ? "etf" : "stocks"}/${base.toLowerCase()}/`;
}

export const researchSite = (asset) => (asset.exchange === "BSE" ? "Google Finance" : "Stock Analysis");
