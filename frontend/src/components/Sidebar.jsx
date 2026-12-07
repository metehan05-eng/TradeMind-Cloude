import React, { useState } from 'react';
import {
  LayoutDashboard,
  Wallet,
  Calculator,
  Leaf,
  FileText,
  Globe2,
  Settings as SettingsIcon,
  Plus,
  Sparkles,
  Ship
} from 'lucide-react';

const Sidebar = ({ activeMenu, setActiveMenu }) => {
  const [activeNavId, setActiveNavId] = useState('trade_dashboard');

  const quickActions = [
    { id: 'trade_dashboard', label: 'Trade Dashboard', icon: <LayoutDashboard size={18} />, targetMenu: 'chat' },
    { id: 'cash_flow', label: 'Cash Flow Forecast', icon: <Wallet size={18} />, targetMenu: 'chat', prompt: 'Bu ayki nakit akışımı özetle' },
    { id: 'customs_duty', label: 'Customs Calculator', icon: <Calculator size={18} />, targetMenu: 'customs_duty' },
    { id: 'trade_cbam', label: 'Trade Compliance & CBAM', icon: <Leaf size={18} />, targetMenu: 'trade_cbam' },
    { id: 'doc_assistant', label: 'Document Assistant', icon: <FileText size={18} />, targetMenu: 'chat', prompt: 'Müşterime fiyat teklifi e-postası yaz' },
    { id: 'market_barometer', label: 'Market Barometer', icon: <Globe2 size={18} />, targetMenu: 'chat', prompt: 'Güncel döviz kurları, emtia ve lojistik endekslerini özetle' },
  ];

  const handleMenuClick = (item) => {
    setActiveMenu(item.targetMenu || 'chat');
    setActiveNavId(item.id);
    if (item.prompt) {
      window.dispatchEvent(new CustomEvent('send-chat-prompt', { detail: item.prompt }));
    }
  };

  return (
    <div className="sidebar">
      {/* Brand Header */}
      <div className="brand">
        <div className="brand-icon">
          <Ship size={22} />
        </div>
        <div>
          <div className="brand-text">TradeMind AI</div>
          <span className="brand-sub">Global Trade &amp; Export</span>
        </div>
      </div>

      {/* New Chat Primary Button */}
      <button 
        className="new-chat-btn" 
        onClick={() => {
          setActiveMenu('chat');
          setActiveNavId('trade_dashboard');
          window.location.reload(); // Quick reset
        }}
      >
        <Plus size={16} />
        <span>New Trade Session</span>
      </button>

      {/* Navigation Section */}
      <div className="nav-section-title">TRADE OPERATIONS</div>
      <ul className="nav-menu">
        {quickActions.map(item => (
          <li 
            key={item.id} 
            className={`nav-item ${
              (activeMenu === item.id) ||
              (activeMenu === 'chat' && item.targetMenu === 'chat' && activeNavId === item.id)
                ? 'active'
                : ''
            }`}
            onClick={() => handleMenuClick(item)}
          >
            {item.icon}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      {/* Model Router Status Box */}
      <div className="sidebar-status-box">
        <div className="status-header">
          <div className="flex-center gap-2">
            <span className="pulsing-green-dot" />
            <span className="status-title">AI Engine Connected</span>
          </div>
          <Sparkles size={14} className="text-accent-blue" />
        </div>
        <p className="status-desc">Trade, Customs &amp; CBAM Copilot active.</p>
      </div>

      {/* Bottom Settings Link */}
      <div className="sidebar-footer">
        <div 
          className={`nav-item settings-item ${activeMenu === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveMenu('settings')}
        >
          <SettingsIcon size={18} />
          <span>System Settings</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
