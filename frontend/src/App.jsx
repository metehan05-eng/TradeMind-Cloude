import React, { useState } from 'react';
import './index.css';
import Sidebar from './components/Sidebar';
import Topnav from './components/Topnav';
import ChatContainer from './components/chat/ChatContainer';
import RightSidebar from './components/layout/RightSidebar';
import Settings from './components/Settings';
import CustomsCalculator from './components/CustomsCalculator';
import CbamCompliance from './components/CbamCompliance';
import DocumentAssistant from './components/DocumentAssistant';

const DEMO_USER = { name: 'Demo Exporter', role: 'İhracatçı KOBİ' };

function App() {
  const [activeMenu, setActiveMenu] = useState('chat');
  const [currentUser] = useState(DEMO_USER);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true);

  const handleNavigateToChatWithPrompt = (prompt) => {
    setActiveMenu('chat');
    if (prompt) {
      window.dispatchEvent(new CustomEvent('send-chat-prompt', { detail: prompt }));
    }
  };

  return (
    <div className="app-container">
      {/* Left Sidebar Navigation */}
      <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

      {/* Main Center & Right Container */}
      <div className="main-content chat-first-layout">
        <Topnav 
          user={currentUser} 
          onToggleRightPanel={() => setIsRightSidebarOpen(!isRightSidebarOpen)} 
          isRightPanelOpen={isRightSidebarOpen}
        />

        <div className="workspace-body">
          {/* Central Conversational Timeline (kept mounted to preserve history & prompt events) */}
          <div style={{ display: activeMenu === 'chat' ? 'flex' : 'none', flex: 1, minWidth: 0, height: '100%' }}>
            <ChatContainer />
          </div>

          {/* Customs & Duty Calculator Module */}
          {activeMenu === 'customs_duty' && <CustomsCalculator />}

          {/* Trade Compliance & CBAM Module */}
          {activeMenu === 'trade_cbam' && (
            <CbamCompliance onRequestAiReport={handleNavigateToChatWithPrompt} />
          )}

          {/* Document Assistant Module */}
          {activeMenu === 'doc_assistant' && (
            <DocumentAssistant onSendToChat={handleNavigateToChatWithPrompt} />
          )}

          {/* Standalone Settings if navigated */}
          {activeMenu === 'settings' && (
            <div className="legacy-settings-wrapper">
              <Settings />
            </div>
          )}

          {/* Right Collapsible Live Market Watchlist & Economic Indicators */}
          <RightSidebar 
            isOpen={isRightSidebarOpen} 
            onToggle={() => setIsRightSidebarOpen(!isRightSidebarOpen)} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;
