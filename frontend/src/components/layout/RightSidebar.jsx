import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Zap, 
  Activity, 
  ArrowUpRight,
  ArrowDownRight,
  Gauge
} from 'lucide-react';

const INITIAL_BAROMETER_GROUPS = [
  {
    title: 'Döviz Kurları',
    items: [
      { ticker: 'USD/TRY', base: 34.85, value: 34.85, prefix: '₺', suffix: '', decimals: 2, changePct: 0.18, up: true, isCost: false },
      { ticker: 'EUR/TRY', base: 36.92, value: 36.92, prefix: '₺', suffix: '', decimals: 2, changePct: -0.24, up: false, isCost: false },
      { ticker: 'GBP/TRY', base: 44.15, value: 44.15, prefix: '₺', suffix: '', decimals: 2, changePct: 0.12, up: true, isCost: false },
      { ticker: 'USD/EUR', base: 0.943, value: 0.943, prefix: '€', suffix: '', decimals: 3, changePct: 0.09, up: true, isCost: false }
    ]
  },
  {
    title: 'Emtia Fiyatları',
    items: [
      { ticker: 'Altın (Ons)', base: 2912.4, value: 2912.4, prefix: '$', suffix: '', decimals: 2, changePct: 0.65, up: true, isCost: false },
      { ticker: 'Brent Petrol', base: 74.3, value: 74.3, prefix: '$', suffix: '', decimals: 2, changePct: -0.92, up: false, isCost: true },
      { ticker: 'Bakır (Ton)', base: 9185.0, value: 9185.0, prefix: '$', suffix: '', decimals: 2, changePct: 1.45, up: true, isCost: true }
    ]
  },
  {
    title: 'Lojistik Endeksleri',
    items: [
      { ticker: 'Baltık Kuru Yük (BDI)', base: 1542, value: 1542, prefix: '', suffix: ' pts', decimals: 0, changePct: 2.8, up: true, isCost: true },
      { ticker: 'Konteyner Navlun', base: 3240, value: 3240, prefix: '$', suffix: ' / FEU', decimals: 0, changePct: 4.1, up: true, isCost: true }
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
  const [barometerGroups, setBarometerGroups] = useState(INITIAL_BAROMETER_GROUPS);

  useEffect(() => {
    const interval = setInterval(() => {
      setBarometerGroups((prevGroups) =>
        prevGroups.map((group) => ({
          ...group,
          items: group.items.map((item) => {
            // Small random fluctuation between -0.35% and +0.35% per tick
            const stepPct = (Math.random() - 0.49) * 0.007;
            const nextVal = Math.max(item.base * 0.94, Math.min(item.base * 1.06, item.value * (1 + stepPct)));
            const totalPct = ((nextVal - item.base) / item.base) * 100 + (item.changePct >= 0 ? 0.12 : -0.12);
            const roundedPct = Number(totalPct.toFixed(2));
            return {
              ...item,
              value: Number(nextVal.toFixed(item.decimals)),
              changePct: roundedPct,
              up: stepPct >= 0
            };
          })
        }))
      );
    }, 3500);

    return () => clearInterval(interval);
  }, []);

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
            <div className="live-indicator-dot">
              <span className="pulsing-circle" /> Live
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
              <div className="panel-subtext">İhracat maliyet etkisini görmek için bir veriye tıklayın:</div>
              {barometerGroups.map((group, gIdx) => (
                <div key={gIdx} className="barometer-group">
                  <div className="barometer-group-title">{group.title}</div>
                  {group.items.map((item, idx) => {
                    // For trade costs (freight, oil, copper), a price rise is cost pressure (amber/red), a drop is favorable (green)
                    const isFavorable = item.isCost ? !item.up : item.up;
                    const changeStr = `${item.changePct >= 0 ? '+' : ''}${item.changePct.toFixed(2)}%`;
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
                        <div className={`mini-card-right ${isFavorable ? 'trend-up' : 'trend-down'}`}>
                          {item.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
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
