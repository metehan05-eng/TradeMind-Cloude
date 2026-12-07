import React, { useState } from 'react';
import './index.css';
import Sidebar from './components/Sidebar';
import Topnav from './components/Topnav';
import ChatContainer from './components/chat/ChatContainer';
import RightSidebar from './components/layout/RightSidebar';
import Settings from './components/Settings';

const DEMO_USER = { name: 'Demo Trader', role: 'Demo Modu' };

function App() {
  const [activeMenu, setActiveMenu] = useState('chat');
  const [currentUser] = useState(DEMO_USER);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true);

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
          {/* Central Conversational Timeline (Primary Focus) */}
          {activeMenu === 'chat' && <ChatContainer />}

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
