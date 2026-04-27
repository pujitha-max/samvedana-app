/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Shell from './components/layout/Shell';
import LandingView from './components/views/LandingView';
import DonorPortal from './components/views/DonorPortal';
import AdminPortal from './components/views/AdminPortal';
import ChatbotPanel from './components/common/ChatbotPanel';

export default function App() {
  return (
    <Router>
      <Shell>
        <Routes>
          <Route path="/" element={<LandingView />} />
          <Route path="/donor" element={<DonorPortal />} />
          <Route path="/admin" element={<AdminPortal />} />
        </Routes>
        {/* We derive portal context from URL in the ChatbotPanel now or the Shell handles it */}
        <ChatWindowWrapper />
      </Shell>
    </Router>
  );
}

function ChatWindowWrapper() {
  const location = useLocation();
  const getPortal = () => {
    if (location.pathname === '/donor') return 'donor';
    if (location.pathname === '/admin') return 'admin';
    return 'public';
  };
  return <ChatbotPanel portal={getPortal()} />;
}


