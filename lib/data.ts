// Mock data for World Monitor Dashboard

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  region: string;
  category: 'conflict' | 'political' | 'economic' | 'military' | 'cyber' | 'disaster' | 'diplomatic';
  severity: 'critical' | 'high' | 'medium' | 'low';
  time: string;
  lat?: number;
  lng?: number;
}

export interface MarketItem {
  symbol: string;
  name: string;
  price: string;
  change: string;
  changePct: string;
  isPositive: boolean;
  type: 'equity' | 'commodity' | 'crypto' | 'forex' | 'bond';
}

export interface ConflictEvent {
  id: string;
  lat: number;
  lng: number;
  title: string;
  type: 'conflict' | 'airstrike' | 'military' | 'protest' | 'disaster';
  severity: 'critical' | 'high' | 'medium' | 'low';
  country: string;
  casualties?: string;
  time: string;
}

export interface MilitaryAsset {
  id: string;
  lat: number;
  lng: number;
  type: 'naval' | 'air' | 'ground' | 'base';
  callsign: string;
  country: string;
  speed?: string;
  altitude?: string;
}

export interface IntelBrief {
  id: string;
  region: string;
  title: string;
  summary: string;
  riskLevel: 'critical' | 'elevated' | 'moderate' | 'low';
  updated: string;
  sources: number;
}

export interface EconIndicator {
  name: string;
  value: string;
  change: string;
  isPositive: boolean;
  country: string;
  date: string;
}

export const NEWS_FEED: NewsItem[] = [
  {
    id: 'n1',
    title: 'NATO activates rapid reaction force amid Baltic tensions',
    source: 'Reuters',
    region: 'Europe',
    category: 'military',
    severity: 'critical',
    time: '3 min ago',
    lat: 57.0,
    lng: 24.0,
  },
  {
    id: 'n2',
    title: 'US Treasury imposes new sanctions on Iranian petrochemical sector',
    source: 'AP',
    region: 'Middle East',
    category: 'political',
    severity: 'high',
    time: '8 min ago',
    lat: 32.4,
    lng: 53.7,
  },
  {
    id: 'n3',
    title: 'Magnitude 6.8 earthquake strikes northern Japan coast',
    source: 'USGS',
    region: 'Asia Pacific',
    category: 'disaster',
    severity: 'high',
    time: '12 min ago',
    lat: 38.2,
    lng: 142.5,
  },
  {
    id: 'n4',
    title: 'South China Sea: PLA Navy conducts live-fire exercises near Spratly Islands',
    source: 'SCMP',
    region: 'Asia Pacific',
    category: 'military',
    severity: 'high',
    time: '17 min ago',
    lat: 11.3,
    lng: 114.5,
  },
  {
    id: 'n5',
    title: 'Central bank emergency meeting as inflation surges to 14-year high',
    source: 'Bloomberg',
    region: 'South America',
    category: 'economic',
    severity: 'medium',
    time: '22 min ago',
    lat: -15.8,
    lng: -47.9,
  },
  {
    id: 'n6',
    title: 'Massive DDoS attack targets EU government infrastructure',
    source: 'CyberScoop',
    region: 'Europe',
    category: 'cyber',
    severity: 'high',
    time: '28 min ago',
    lat: 50.8,
    lng: 4.4,
  },
  {
    id: 'n7',
    title: 'Sudan ceasefire negotiations collapse, fighting resumes in Khartoum',
    source: 'Al Jazeera',
    region: 'Africa',
    category: 'conflict',
    severity: 'critical',
    time: '35 min ago',
    lat: 15.5,
    lng: 32.5,
  },
  {
    id: 'n8',
    title: 'Pakistan army deploys additional battalions to border regions',
    source: 'Dawn',
    region: 'South Asia',
    category: 'military',
    severity: 'medium',
    time: '41 min ago',
    lat: 31.5,
    lng: 74.3,
  },
  {
    id: 'n9',
    title: 'IMF emergency loan talks with Egypt as forex reserves fall',
    source: 'FT',
    region: 'Middle East',
    category: 'economic',
    severity: 'medium',
    time: '47 min ago',
    lat: 30.0,
    lng: 31.2,
  },
  {
    id: 'n10',
    title: 'Venezuela opposition reports mass arrests ahead of scheduled vote',
    source: 'Reuters',
    region: 'South America',
    category: 'political',
    severity: 'high',
    time: '53 min ago',
    lat: 10.5,
    lng: -66.9,
  },
  {
    id: 'n11',
    title: 'Taiwan Strait: PLAAF reconnaissance aircraft crosses median line',
    source: 'MND Taiwan',
    region: 'Asia Pacific',
    category: 'military',
    severity: 'critical',
    time: '1h ago',
    lat: 24.0,
    lng: 122.0,
  },
  {
    id: 'n12',
    title: 'Pipeline sabotage cuts gas supply to three European nations',
    source: 'Politico',
    region: 'Europe',
    category: 'conflict',
    severity: 'critical',
    time: '1h 8m ago',
    lat: 48.0,
    lng: 16.4,
  },
  {
    id: 'n13',
    title: 'North Korea fires ballistic missile into exclusive economic zone',
    source: 'Yonhap',
    region: 'Asia Pacific',
    category: 'military',
    severity: 'critical',
    time: '1h 22m ago',
    lat: 40.5,
    lng: 128.7,
  },
  {
    id: 'n14',
    title: 'Wildfires destroy 200,000 acres in Southern California',
    source: 'LA Times',
    region: 'North America',
    category: 'disaster',
    severity: 'high',
    time: '1h 40m ago',
    lat: 34.1,
    lng: -118.2,
  },
  {
    id: 'n15',
    title: 'G7 Finance Ministers convene emergency session on debt crisis',
    source: 'Reuters',
    region: 'Global',
    category: 'diplomatic',
    severity: 'medium',
    time: '2h ago',
    lat: 48.8,
    lng: 2.3,
  },
];

export const MARKETS: MarketItem[] = [
  { symbol: 'SPX', name: 'S&P 500', price: '5,234', change: '+12.4', changePct: '+0.24%', isPositive: true, type: 'equity' },
  { symbol: 'NDX', name: 'NASDAQ 100', price: '18,422', change: '-28.1', changePct: '-0.15%', isPositive: false, type: 'equity' },
  { symbol: 'DJIA', name: 'Dow Jones', price: '38,842', change: '+87.3', changePct: '+0.23%', isPositive: true, type: 'equity' },
  { symbol: 'VIX', name: 'Volatility', price: '18.42', change: '+2.14', changePct: '+13.1%', isPositive: false, type: 'equity' },
  { symbol: 'XAUUSD', name: 'Gold', price: '2,384', change: '+14.2', changePct: '+0.60%', isPositive: true, type: 'commodity' },
  { symbol: 'XAGUSD', name: 'Silver', price: '28.34', change: '-0.18', changePct: '-0.63%', isPositive: false, type: 'commodity' },
  { symbol: 'CL1', name: 'Crude Oil', price: '78.42', change: '+1.24', changePct: '+1.60%', isPositive: true, type: 'commodity' },
  { symbol: 'NG1', name: 'Nat Gas', price: '2.184', change: '-0.042', changePct: '-1.89%', isPositive: false, type: 'commodity' },
  { symbol: 'BTCUSD', name: 'Bitcoin', price: '67,422', change: '+842', changePct: '+1.26%', isPositive: true, type: 'crypto' },
  { symbol: 'ETHUSD', name: 'Ethereum', price: '3,284', change: '-48', changePct: '-1.44%', isPositive: false, type: 'crypto' },
  { symbol: 'EURUSD', name: 'EUR/USD', price: '1.0847', change: '-0.0024', changePct: '-0.22%', isPositive: false, type: 'forex' },
  { symbol: 'DXY', name: 'Dollar Index', price: '104.82', change: '+0.34', changePct: '+0.33%', isPositive: true, type: 'forex' },
  { symbol: 'US10Y', name: 'US 10Y Bond', price: '4.284%', change: '+0.048', changePct: '+1.13%', isPositive: false, type: 'bond' },
  { symbol: 'US2Y', name: 'US 2Y Bond', price: '4.742%', change: '+0.022', changePct: '+0.47%', isPositive: false, type: 'bond' },
];

export const CONFLICT_EVENTS: ConflictEvent[] = [
  { id: 'c1', lat: 49.5, lng: 36.2, title: 'Artillery exchange reported', type: 'conflict', severity: 'critical', country: 'Ukraine', casualties: '12+', time: '2h ago' },
  { id: 'c2', lat: 15.5, lng: 32.5, title: 'Urban fighting in suburbs', type: 'conflict', severity: 'critical', country: 'Sudan', casualties: '35+', time: '1h ago' },
  { id: 'c3', lat: 33.3, lng: 44.4, title: 'Drone strike on infrastructure', type: 'airstrike', severity: 'high', country: 'Iraq', time: '3h ago' },
  { id: 'c4', lat: 31.5, lng: 34.5, title: 'Air defense activation', type: 'military', severity: 'high', country: 'Israel/Gaza', time: '45m ago' },
  { id: 'c5', lat: 15.2, lng: 44.2, title: 'Naval vessel engaged', type: 'military', severity: 'high', country: 'Yemen', time: '4h ago' },
  { id: 'c6', lat: 38.2, lng: 142.5, title: 'Earthquake M6.8', type: 'disaster', severity: 'high', country: 'Japan', time: '12m ago' },
  { id: 'c7', lat: 34.1, lng: -118.2, title: 'Wildfire emergency', type: 'disaster', severity: 'high', country: 'USA', time: '1.5h ago' },
  { id: 'c8', lat: 40.5, lng: 128.7, title: 'Ballistic missile test', type: 'military', severity: 'critical', country: 'North Korea', time: '1.3h ago' },
  { id: 'c9', lat: 11.3, lng: 114.5, title: 'Naval live-fire exercise', type: 'military', severity: 'high', country: 'China/SCS', time: '17m ago' },
  { id: 'c10', lat: 57.0, lng: 24.0, title: 'NATO rapid deployment', type: 'military', severity: 'high', country: 'Baltic', time: '3m ago' },
  { id: 'c11', lat: 37.5, lng: -0.5, title: 'Anti-austerity protests', type: 'protest', severity: 'medium', country: 'Spain', time: '2h ago' },
  { id: 'c12', lat: 10.5, lng: -66.9, title: 'Political detentions', type: 'conflict', severity: 'medium', country: 'Venezuela', time: '53m ago' },
];

export const MILITARY_ASSETS: MilitaryAsset[] = [
  { id: 'm1', lat: 36.5, lng: 24.0, type: 'naval', callsign: 'USS Gravely DDG-107', country: 'USA', speed: '18 kts' },
  { id: 'm2', lat: 12.3, lng: 43.5, type: 'naval', callsign: 'HMS Duncan D37', country: 'UK', speed: '12 kts' },
  { id: 'm3', lat: 45.0, lng: 140.0, type: 'naval', callsign: 'JS Kaga DDH-184', country: 'Japan', speed: '20 kts' },
  { id: 'm4', lat: 51.6, lng: 0.0, type: 'air', callsign: 'MAGMA87', country: 'USA', altitude: 'FL350', speed: '480kts' },
  { id: 'm5', lat: 52.8, lng: 13.4, type: 'air', callsign: 'GAF685', country: 'Germany', altitude: 'FL250', speed: '360kts' },
  { id: 'm6', lat: 35.0, lng: 137.5, type: 'air', callsign: 'JASDF42', country: 'Japan', altitude: 'FL200', speed: '520kts' },
];

export const INTEL_BRIEFS: IntelBrief[] = [
  {
    id: 'ib1',
    region: 'Eastern Europe',
    title: 'Escalation Risk: Ukraine-Russia Front',
    summary: 'Intelligence assessment indicates 73% probability of renewed offensive operations within 72h. Multiple SIGINT indicators suggest pre-positioning of armored units near Zaporizhzhia. NATO SACEUR has elevated readiness posture for forward units.',
    riskLevel: 'critical',
    updated: '14 min ago',
    sources: 12,
  },
  {
    id: 'ib2',
    region: 'Middle East',
    title: 'Iran Nuclear Enrichment Update',
    summary: 'Satellite imagery from Natanz facility shows increased centrifuge activity. IAEA reports enrichment at 83.7% U-235 purity levels. Diplomatic back-channel communications assessed as stalled. Covert action risk elevated.',
    riskLevel: 'critical',
    updated: '38 min ago',
    sources: 8,
  },
  {
    id: 'ib3',
    region: 'Asia Pacific',
    title: 'Taiwan Strait PLAAF Incursions',
    summary: 'PLA Air Force sorties have increased 340% this week. Pattern analysis suggests possible rehearsal for cross-strait operations. US Indo-Pacific Command has deployed additional ISR assets. Japanese JSDF on heightened alert.',
    riskLevel: 'elevated',
    updated: '1h 2m ago',
    sources: 15,
  },
  {
    id: 'ib4',
    region: 'Africa',
    title: 'Sahel Instability Assessment',
    summary: 'Wagner Group successor forces (Africa Corps) operating in Burkina Faso, Mali, and Niger in expanded capacity. French intelligence notes increased recruitment of local militias. Regional coup risk remains elevated for Chad.',
    riskLevel: 'elevated',
    updated: '2h 15m ago',
    sources: 6,
  },
  {
    id: 'ib5',
    region: 'Cyber',
    title: 'APT29 Campaign: Critical Infrastructure',
    summary: 'Sandworm-linked actors identified targeting European energy grid SCADA systems. Observed TTPs consistent with pre-positioning for disruptive operations. CISA and ENISA joint advisory issued. Recommended immediate patching of known vulnerabilities.',
    riskLevel: 'elevated',
    updated: '3h ago',
    sources: 9,
  },
];

export const ECON_INDICATORS: EconIndicator[] = [
  { name: 'US CPI YoY', value: '3.4%', change: '+0.1%', isPositive: false, country: 'USA', date: 'Apr 2026' },
  { name: 'EU Inflation', value: '2.8%', change: '-0.2%', isPositive: true, country: 'EU', date: 'Mar 2026' },
  { name: 'China PMI', value: '49.1', change: '-1.2', isPositive: false, country: 'China', date: 'Apr 2026' },
  { name: 'US Unemployment', value: '3.9%', change: '+0.1%', isPositive: false, country: 'USA', date: 'Apr 2026' },
  { name: 'UK GDP Growth', value: '0.2%', change: '+0.1%', isPositive: true, country: 'UK', date: 'Q1 2026' },
  { name: 'Japan BoP', value: '¥2.1T', change: '+¥0.4T', isPositive: true, country: 'Japan', date: 'Feb 2026' },
];

export const TICKER_ITEMS = [
  '🔴 BREAKING: NATO SACEUR elevates readiness posture in Eastern flank',
  '⚠️ ALERT: North Korean ICBM test detected by NORAD',
  '📡 SIGINT: Unusual radio emissions detected near Taiwan Strait',
  '🌋 SEISMIC: M6.8 earthquake — Japan coastal tsunami advisory issued',
  '💹 MARKET: VIX spikes 13% amid geopolitical uncertainty',
  '🔐 CYBER: EU critical infrastructure under coordinated DDoS attack',
  '⚓ NAVAL: USS carrier strike group repositioned to South China Sea',
  '🛢️ OIL: Brent crude +2.1% on Red Sea shipping disruptions',
  '💣 CONFLICT: Renewed offensive operations reported in Zaporizhzhia oblast',
  '🌡️ CLIMATE: NOAA declares El Niño conditions through Q3 2026',
  '🏦 ECON: IMF revises global growth forecast down to 2.8%',
  '✈️ AVIATION: NOTAM issued — no-fly zone established over disputed territory',
];

export const LAYER_OPTIONS = [
  { id: 'conflicts', label: 'Active Conflicts', enabled: true, color: '#ff4444' },
  { id: 'military', label: 'Military Assets', enabled: true, color: '#44aaff' },
  { id: 'nuclear', label: 'Nuclear Sites', enabled: false, color: '#ffaa00' },
  { id: 'cables', label: 'Undersea Cables', enabled: false, color: '#00c060' },
  { id: 'earthquakes', label: 'Seismic Activity', enabled: true, color: '#ff7744' },
  { id: 'fires', label: 'Active Fires', enabled: true, color: '#ff6600' },
  { id: 'protests', label: 'Civil Unrest', enabled: false, color: '#cc44ff' },
  { id: 'cyber', label: 'Cyber Threats', enabled: false, color: '#00ffff' },
  { id: 'ships', label: 'AIS Shipping', enabled: false, color: '#88aaff' },
  { id: 'flights', label: 'ADS-B Flights', enabled: false, color: '#aaffaa' },
];

export const STATS = {
  activeConflicts: 47,
  monitoredAssets: 12483,
  newsSourcesLive: 435,
  countriesMonitored: 194,
  alertsToday: 1284,
  criticalEvents: 8,
};

export const COUNTRY_RISK = [
  { country: 'Ukraine', code: 'UA', cii: 94, trend: 'up' },
  { country: 'Sudan', code: 'SD', cii: 91, trend: 'stable' },
  { country: 'Gaza', code: 'PS', cii: 89, trend: 'up' },
  { country: 'Yemen', code: 'YE', cii: 87, trend: 'down' },
  { country: 'North Korea', code: 'KP', cii: 85, trend: 'up' },
  { country: 'Haiti', code: 'HT', cii: 82, trend: 'up' },
  { country: 'Myanmar', code: 'MM', cii: 80, trend: 'stable' },
  { country: 'Syria', code: 'SY', cii: 78, trend: 'down' },
  { country: 'Ethiopia', code: 'ET', cii: 76, trend: 'stable' },
  { country: 'Somalia', code: 'SO', cii: 74, trend: 'down' },
];
