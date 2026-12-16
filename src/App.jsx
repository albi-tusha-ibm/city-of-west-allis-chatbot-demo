import React, { useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AlertBanner from './components/layout/AlertBanner';
import AdminPresentationBar from './components/layout/AdminPresentationBar';
import HomePage from './components/pages/HomePage';
import PaymentsPage from './components/pages/PaymentsPage';
import PermitsPage from './components/pages/PermitsPage';
import WasteRecyclingPage from './components/pages/WasteRecyclingPage';
import ParkingPage from './components/pages/ParkingPage';
import GovernmentPage from './components/pages/GovernmentPage';
import DepartmentsPage from './components/pages/DepartmentsPage';
import RecordsElectionsPage from './components/pages/RecordsElectionsPage';
import FixItStallisPage from './components/pages/FixItStallisPage';
import EventsPage from './components/pages/EventsPage';
import WxoChatbot from './components/chatbot/WxoChatbot';
import WxoConfigModal from './components/chatbot/WxoConfigModal';
import WxoComparisonModal from './components/chatbot/WxoComparisonModal';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [chatOpen, setChatOpen] = useState(false);
  const [externalChatQuery, setExternalChatQuery] = useState('');
  const [activeScenarioId, setActiveScenarioId] = useState(null);
  const [comparisonModalOpen, setComparisonModalOpen] = useState(false);
  const [techSpecsModalOpen, setTechSpecsModalOpen] = useState(false);

  const handleOpenChat = (query = '') => {
    setChatOpen(true);
    if (query) {
      setExternalChatQuery(query);
    }
  };

  const handleSelectScenario = (scenario) => {
    setActiveScenarioId(scenario.id);
    setActivePage(scenario.targetPage);
    handleOpenChat(scenario.userQuery);

    if (scenario.targetAnchor) {
      setTimeout(() => {
        const el = document.getElementById(scenario.targetAnchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          el.classList.add('highlight-target');
          setTimeout(() => el.classList.remove('highlight-target'), 4000);
        }
      }, 200);
    }
  };

  const handleNavigateFromBot = (pageId, anchor = null) => {
    setActivePage(pageId);
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          el.classList.add('highlight-target');
          setTimeout(() => el.classList.remove('highlight-target'), 4000);
        }
      }, 150);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-stallis-gold selection:text-stallis-navy relative">
      
      {/* Top City Administrator Briefing Demo Bar */}
      <AdminPresentationBar
        onSelectScenario={handleSelectScenario}
        onOpenComparison={() => setComparisonModalOpen(true)}
        onOpenTechSpecs={() => setTechSpecsModalOpen(true)}
        activeScenarioId={activeScenarioId}
      />

      {/* Official Alert Banner */}
      <AlertBanner onOpenChat={handleOpenChat} />

      {/* Main Header & Navigation */}
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenChat={handleOpenChat}
      />

      {/* Main Page Body */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage setActivePage={setActivePage} onOpenChat={handleOpenChat} />
        )}
        {activePage === 'payments' && (
          <PaymentsPage onOpenChat={handleOpenChat} />
        )}
        {activePage === 'permits' && (
          <PermitsPage onOpenChat={handleOpenChat} />
        )}
        {activePage === 'waste' && (
          <WasteRecyclingPage onOpenChat={handleOpenChat} />
        )}
        {activePage === 'parking' && (
          <ParkingPage onOpenChat={handleOpenChat} />
        )}
        {activePage === 'government' && (
          <GovernmentPage onOpenChat={handleOpenChat} />
        )}
        {activePage === 'departments' && (
          <DepartmentsPage onOpenChat={handleOpenChat} />
        )}
        {activePage === 'records' && (
          <RecordsElectionsPage onOpenChat={handleOpenChat} />
        )}
        {activePage === 'fixit' && (
          <FixItStallisPage onOpenChat={handleOpenChat} />
        )}
        {activePage === 'events' && (
          <EventsPage onOpenChat={handleOpenChat} />
        )}
      </main>

      {/* Footer */}
      <Footer setActivePage={setActivePage} onOpenChat={handleOpenChat} />

      {/* Floating IBM watsonx Orchestrate AI Assistant Widget */}
      <WxoChatbot
        isOpen={chatOpen}
        setIsOpen={setChatOpen}
        externalQuery={externalChatQuery}
        onNavigate={handleNavigateFromBot}
        onOpenTechSpecs={() => setTechSpecsModalOpen(true)}
      />

      {/* Executive Comparison Modal */}
      <WxoComparisonModal
        isOpen={comparisonModalOpen}
        onClose={() => setComparisonModalOpen(false)}
        onLaunchScenario={handleSelectScenario}
      />

      {/* Technical WXO Agent Specs Modal */}
      <WxoConfigModal
        isOpen={techSpecsModalOpen}
        onClose={() => setTechSpecsModalOpen(false)}
      />

    </div>
  );
}
