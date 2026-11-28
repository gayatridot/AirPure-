import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { ApiKeyModal } from './components/common/ApiKeyModal';
import { ToastContainer } from './components/common/Toast';
import { OverviewView } from './views/OverviewView';
import { PlanView } from './views/PlanView';
import { SimulationView } from './views/SimulationView';
import { CivicView } from './views/CivicView';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {activeTab === 'overview' && <OverviewView />}
      {activeTab === 'plan' && <PlanView />}
      {activeTab === 'simulation' && <SimulationView />}
      {activeTab === 'civic' && <CivicView />}
    </main>
  );
};

export function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <div className="min-h-screen flex flex-col bg-surface-offwhite text-text-dark font-sans selection:bg-mint-accent selection:text-forest-deep">
          {/* Skip to Main Content Link for WCAG Accessibility */}
          <a 
            href="#main-content" 
            className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-forest-deep focus:text-white focus:rounded-xl focus:shadow-elevated"
          >
            Skip to main content
          </a>

          <Header />
          
          <div id="main-content" tabIndex={-1} className="outline-none flex-1 flex flex-col">
            <MainContent />
          </div>

          <Footer />
          <ApiKeyModal />
          <ToastContainer />
        </div>
      </AppProvider>
    </ErrorBoundary>
  );
}

export default App;
