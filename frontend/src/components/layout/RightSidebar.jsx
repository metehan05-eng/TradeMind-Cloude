import React, { useState } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Zap, 
  Activity, 
  ArrowUpRight,
  ArrowDownRight,
  Gauge
} from 'lucide-react';

const TRADE_BAROMETER_GROUPS = [
  {
    title: 'Döviz Kurları',
    items: [
      { ticker: 'USD/TRY', price: '₺34.85', change: '+0.18%', up: true, isCost: false },
      { ticker: 'EUR/TRY', price: '₺36.92', change: '-0.24%', up: false, isCost: false },
      { ticker: 'GBP/TRY', price: '₺44.15', change: '+0.12%', up: true, isCost: false },
      { ticker: 'USD/EUR', price: '€0.943', change: '+0.09%', up: true, isCost: false }
    ]
  },
  {
    title: 'Emtia Fiyatları',
    items: [
      { ticker: 'Altın (Ons)', price: '$2,912.40', change: '+0.65%', up: true, isCost: false },
      { ticker: 'Brent Petrol', price: '$74.30', change: '-0.92%', up: false, isCost: true },
      { ticker: 'Bakır (Ton)', price: '$9,185.00', change: '+1.45%', up: true, isCost: true }
    ]
  },
  {
    title: 'Lojistik Endeksleri',
    items: [
      { ticker: 'Baltık Kuru Yük (BDI)', price: '1,542 pts', change: '+2.80%', up: true, isCost: true },
      { ticker: 'Konteyner Navlun', price: '$3,240 / FEU', change: '+4.10%', up: true, isCost: true }
    ]
  }
];

const MACRO_INDICATORS = [
  { name: 'AB CBAM Karbon Fiyatı', val: '€68.40 / t', status: '+2.1%', costUp: true },
  { name: 'TCMB Politika Faizi', val: '%45.00', status: 'Sabit', costUp: null },
  { name: 'ECB Mevduat Faizi', val: '%3.00', status: '-25 bps', costUp: false },
  { name: 'AB-TR Ortalama Transit', val: '11 Gün', status: '+1 gün', costUp: true },
  { name: 'Küresel Tedarik Baskısı', val: 'Orta (58)', status: 'Stabil', costUp: false }
];

const RightSidebar = ({ isOpen, onToggle }) => {
  const [activeTab, setActiveTab] = useState('markets');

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
              {TRADE_BAROMETER_GROUPS.map((group, gIdx) => (
                <div key={gIdx} className="barometer-group">
                  <div className="barometer-group-title">{group.title}</div>
                  {group.items.map((item, idx) => {
                    // For trade costs (freight, oil, copper), a price rise is cost pressure (amber/red), a drop is favorable (green)
                    const isFavorable = item.isCost ? !item.up : item.up;
                    return (
                      <div 
                        key={idx} 
                        className="mini-watchlist-card"
                        onClick={() => handleTickerClick(item.ticker)}
                      >
                        <div className="mini-card-left">
                          <span className="mini-ticker">{item.ticker}</span>
                          <span className="mini-price">{item.price}</span>
                        </div>
                        <div className={`mini-card-right ${isFavorable ? 'trend-up' : 'trend-down'}`}>
                          {item.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                          <span>{item.change}</span>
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
