import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Zap, 
  Activity, 
  ArrowUpRight,
  ArrowDownRight,
  Gauge
} from 'lucide-react';

const BAROMETER_API_URL = 'http://localhost:8000/api/market-barometer';
const REFRESH_INTERVAL_MS = 30000;

const FALLBACK_BAROMETER_GROUPS = [
  {
    title: 'Döviz Kurları',
    items: [
      { symbol: 'USDTRY=X', ticker: 'USD/TRY', base: 34.85, value: 34.85, prefix: '₺', suffix: '', decimals: 2, changePct: 0.18 },
      { symbol: 'EURTRY=X', ticker: 'EUR/TRY', base: 36.92, value: 36.92, prefix: '₺', suffix: '', decimals: 2, changePct: -0.24 },
      { symbol: 'GBPTRY=X', ticker: 'GBP/TRY', base: 44.15, value: 44.15, prefix: '₺', suffix: '', decimals: 2, changePct: 0.12 },
      { symbol: 'USDEUR=X', ticker: 'USD/EUR', base: 0.943, value: 0.943, prefix: '€', suffix: '', decimals: 3, changePct: 0.09 }
    ]
  },
  {
    title: 'Emtia Fiyatları',
    items: [
      { symbol: 'GC=F', ticker: 'Altın (Ons)', base: 2912.4, value: 2912.4, prefix: '$', suffix: '', decimals: 2, changePct: 0.65 },
      { symbol: 'BZ=F', ticker: 'Brent Petrol', base: 74.3, value: 74.3, prefix: '$', suffix: '', decimals: 2, changePct: -0.92 },
      { symbol: 'HG=F', ticker: 'Bakır (lb)', base: 4.28, value: 4.28, prefix: '$', suffix: '', decimals: 2, changePct: 1.45 }
    ]
  },
  {
    title: 'Lojistik Endeksleri',
    items: [
      { symbol: '^BDI', ticker: 'Baltık Kuru Yük (BDI)', base: 1542, value: 1542, prefix: '', suffix: ' pts', decimals: 0, changePct: 2.8 },
      { symbol: 'FBX_DEMO', ticker: 'Konteyner Navlun', base: 3240, value: 3240, prefix: '$', suffix: ' / FEU', decimals: 0, changePct: 4.1 }
    ]
  }
];

const formatBarometerPrice = (item) => {
  const formatted = item.value.toLocaleString('en-US', {
    minimumFractionDigits: item.decimals,
    maximumFractionDigits: item.decimals
  });
  return `${item.prefix}${formatted}${item.suffix}`;
};

const MACRO_INDICATORS = [
  { name: 'AB CBAM Karbon Fiyatı', val: '€68.40 / t', status: '+2.1%', costUp: true },
  { name: 'TCMB Politika Faizi', val: '%45.00', status: 'Sabit', costUp: null },
  { name: 'ECB Mevduat Faizi', val: '%3.00', status: '-25 bps', costUp: false },
  { name: 'AB-TR Ortalama Transit', val: '11 Gün', status: '+1 gün', costUp: true },
  { name: 'Küresel Tedarik Baskısı', val: 'Orta (58)', status: 'Stabil', costUp: false }
];

const RightSidebar = ({ isOpen, onToggle }) => {
  const [activeTab, setActiveTab] = useState('markets');
  const [barometerGroups, setBarometerGroups] = useState(FALLBACK_BAROMETER_GROUPS);
  const [dataSource, setDataSource] = useState('loading');

  const fetchLiveMarketData = useCallback(async () => {
    try {
      const response = await fetch(BAROMETER_API_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const payload = await response.json();
      const quotes = Array.isArray(payload?.items) ? payload.items : [];
      if (quotes.length === 0) {
        throw new Error('Empty Yahoo Finance payload');
      }

      const quoteMap = new Map(quotes.map((q) => [q.symbol, q]));

      setBarometerGroups((prevGroups) =>
        prevGroups.map((group) => ({
          ...group,
          items: group.items.map((item) => {
            const live = quoteMap.get(item.symbol);
            if (!live) return item;
            return {
              ...item,
              value: Number(live.price),
              changePct: Number(live.change_percent)
            };
          })
        }))
      );
      setDataSource('yahoo');
    } catch {
      // Fallback to local simulated demo values if backend or internet is unavailable
      setBarometerGroups((prevGroups) =>
        prevGroups.map((group) => ({
          ...group,
          items: group.items.map((item) => {
            const stepPct = (Math.random() - 0.49) * 0.006;
            const nextVal = Math.max(item.base * 0.95, Math.min(item.base * 1.05, item.value * (1 + stepPct)));
            const nextPct = Number((item.changePct + stepPct * 100).toFixed(2));
            return {
              ...item,
              value: Number(nextVal.toFixed(item.decimals)),
              changePct: nextPct
            };
          })
        }))
      );
      setDataSource('fallback');
    }
  }, []);

  useEffect(() => {
    fetchLiveMarketData();
    const interval = setInterval(fetchLiveMarketData, REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [fetchLiveMarketData]);

  const handleTickerClick = (ticker) => {
    window.dispatchEvent(new CustomEvent('send-chat-prompt', {
      detail: `${ticker} verisinin ihracat maliyetlerime ve nakit akışıma etkisini analiz et`
    }));
  };

  return (
    <div className={`right-sidebar-panel ${isOpen ? 'open' : 'collapsed'}`}>
      <button 
        className="collapse-toggle-btn" 
        onClick={onToggle}
        title={isOpen ? "Collapse Market Panel" : "Expand Market Panel"}
      >
        {isOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      {isOpen && (
        <div className="right-panel-content">
          {/* Header */}
          <div className="right-panel-header">
            <div className="flex-center gap-2">
              <Activity size={18} className="text-accent-blue" />
              <span className="panel-header-title">Live Market Barometer</span>
            </div>
            <div className="live-indicator-dot" title={dataSource === 'yahoo' ? 'Yahoo Finance (30s)' : 'Demo Fallback'}>
              <span className="pulsing-circle" />
              {dataSource === 'yahoo' ? 'Yahoo' : dataSource === 'fallback' ? 'Demo' : 'Sync'}
            </div>
          </div>

          {/* Quick Tabs */}
          <div className="right-tabs">
            <button 
              className={`right-tab ${activeTab === 'markets' ? 'active' : ''}`}
              onClick={() => setActiveTab('markets')}
            >
              Döviz &amp; Emtia
            </button>
            <button 
              className={`right-tab ${activeTab === 'macro' ? 'active' : ''}`}
              onClick={() => setActiveTab('macro')}
            >
              Ticaret &amp; Makro
            </button>
          </div>

          {/* Tab 1: FX, Commodities & Logistics */}
          {activeTab === 'markets' && (
            <div className="mini-watchlist-list">
              <div className="panel-subtext">
                {dataSource === 'yahoo'
                  ? 'Kaynak: Yahoo Finance (30 sn otomatik yenileme)'
                  : 'Çevrimdışı Demo Modu (Fallback verisi)'}
              </div>
              {barometerGroups.map((group, gIdx) => (
                <div key={gIdx} className="barometer-group">
                  <div className="barometer-group-title">{group.title}</div>
                  {group.items.map((item, idx) => {
                    const isPositive = item.changePct >= 0;
                    const changeStr = `${isPositive ? '+' : ''}${item.changePct.toFixed(2)}%`;
                    return (
                      <div 
                        key={idx} 
                        className="mini-watchlist-card"
                        onClick={() => handleTickerClick(item.ticker)}
                      >
                        <div className="mini-card-left">
                          <span className="mini-ticker">{item.ticker}</span>
                          <span className="mini-price">{formatBarometerPrice(item)}</span>
                        </div>
                        <div className={`mini-card-right ${isPositive ? 'trend-up' : 'trend-down'}`}>
                          {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                          <span>{changeStr}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Trade & Macro Indicators */}
          {activeTab === 'macro' && (
            <div className="macro-barometer-list">
              <div className="fear-greed-meter">
                <div className="meter-label">
                  <Gauge size={15} /> İhracat Maliyet Endeksi
                </div>
                <div className="meter-val-row">
                  <span className="meter-score text-amber">58</span>
                  <span className="meter-mood">Orta Seviye Navlun Baskısı</span>
                </div>
                <div className="meter-bar-track">
                  <div className="meter-bar-fill" style={{ width: '58%' }} />
                </div>
              </div>

              <div className="panel-subtext" style={{ marginTop: 12 }}>Temel Dış Ticaret Göstergeleri:</div>
              {MACRO_INDICATORS.map((indicator, idx) => (
                <div key={idx} className="macro-stat-row">
                  <span className="macro-name">{indicator.name}</span>
                  <div className="macro-val-block">
                    <span className="macro-val">{indicator.val}</span>
                    <span className={`macro-badge ${indicator.costUp === true ? 'down' : 'up'}`}>
                      {indicator.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick AI Trigger Box */}
          <div className="right-quick-trigger">
            <span className="trigger-title">AI Trade Cost Scanner</span>
            <p className="trigger-desc">Döviz, emtia ve navlun değişimlerinin kâr marjınıza etkisini tarayın.</p>
            <button 
              className="trigger-btn"
              onClick={() => window.dispatchEvent(new CustomEvent('send-chat-prompt', { detail: 'Güncel döviz kurları, emtia ve navlun maliyetlerinin ihracat marjıma etkisini analiz et' }))}
            >
              <Zap size={14} /> Run Trade Cost Scan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RightSidebar;
