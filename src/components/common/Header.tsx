import React, { useState } from 'react';
import { useApp, NavTab } from '../../context/AppContext';
import { SUPPORTED_CITIES } from '../../data/cities';
import { 
  Wind, 
  Compass, 
  CalendarCheck, 
  Building2, 
  FileText, 
  Sparkles, 
  RefreshCw, 
  MapPin, 
  Menu, 
  X,
  CheckCircle2
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    selectedCity, 
    setSelectedCity, 
    isLoadingAirData, 
    refreshAirData, 
    airData,
    setIsAiModalOpen,
    geminiApiKey
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);

  const navItems: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: Compass },
    { id: 'plan', label: 'My Air Plan', icon: CalendarCheck },
    { id: 'simulation', label: 'City Impact Lab', icon: Building2 },
    { id: 'civic', label: 'Civic Reporter', icon: FileText },
  ];

  const handleTabClick = (tab: NavTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-white/95 backdrop-blur-md border-b border-mint-soft/80 shadow-subtle transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => handleTabClick('overview')}
              className="flex items-center gap-3 text-left group focus:outline-none focus:ring-2 focus:ring-mint-accent focus:ring-offset-2 rounded-xl p-1"
              aria-label="AirPure Home"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-forest-deep flex items-center justify-center text-mint-accent shadow-card group-hover:scale-105 transition-transform">
                <Wind className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.4} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xl sm:text-2xl tracking-tight text-forest-deep font-sans">
                    Air<span className="text-mint-accent">Pure</span>
                  </span>
                  <span className="hidden lg:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-mint-soft text-forest-deep border border-mint-border">
                    Urban Intelligence
                  </span>
                </div>
                <p className="text-[11px] text-text-dim tracking-wide font-medium hidden sm:block">
                  Breathe Smarter. Act Together.
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1.5 bg-surface-muted/60 p-1.5 rounded-2xl border border-mint-border/50" aria-label="Main Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-mint-accent ${
                    isActive
                      ? 'bg-forest-deep text-white shadow-card'
                      : 'text-text-muted hover:text-forest-deep hover:bg-white/80'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-mint-accent' : 'text-slate-muted'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls: City Selector, Status Indicator, AI Key */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* City Preset Selector Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-mint-border bg-white text-forest-deep text-xs font-semibold hover:border-mint-accent hover:shadow-subtle transition-all focus:outline-none focus:ring-2 focus:ring-mint-accent"
                aria-expanded={cityDropdownOpen}
                aria-haspopup="listbox"
                aria-label="Select City"
              >
                <MapPin className="w-3.5 h-3.5 text-mint-accent" />
                <span className="max-w-[110px] truncate">{selectedCity.name}</span>
                <span className="text-[10px] bg-mint-soft text-forest-deep font-mono px-1.5 py-0.5 rounded">
                  AQI {airData ? airData.aqi : '--'}
                </span>
              </button>

              {cityDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-mint-border/80 shadow-elevated p-2 z-50 animate-in fade-in slide-in-from-top-2"
                  role="listbox"
                >
                  <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-text-dim border-b border-mint-soft mb-1">
                    Select Urban Airshed
                  </div>
                  {SUPPORTED_CITIES.map((c) => (
                    <button
                      key={c.id}
                      role="option"
                      aria-selected={selectedCity.id === c.id}
                      onClick={() => {
                        setSelectedCity(c);
                        setCityDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left transition-colors ${
                        selectedCity.id === c.id
                          ? 'bg-mint-soft text-forest-deep font-semibold'
                          : 'text-text-dark hover:bg-surface-offwhite'
                      }`}
                    >
                      <div>
                        <div className="font-medium">{c.name}</div>
                        <div className="text-[10px] text-text-dim">{c.state} • {c.populationTier}</div>
                      </div>
                      {selectedCity.id === c.id && (
                        <CheckCircle2 className="w-4 h-4 text-mint-accent" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Refresh Live Data Button */}
            <button
              onClick={() => refreshAirData()}
              disabled={isLoadingAirData}
              title="Refresh atmospheric sensor stream"
              aria-label="Refresh sensor stream"
              className="p-2 rounded-xl border border-mint-border/80 text-forest-deep hover:bg-mint-soft hover:text-forest-deep transition-all focus:outline-none focus:ring-2 focus:ring-mint-accent disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingAirData ? 'animate-spin text-mint-accent' : ''}`} />
            </button>

            {/* AI Assistant Config Badge */}
            <button
              onClick={() => setIsAiModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-mint-border bg-gradient-to-r from-mint-light to-white text-forest-deep text-xs font-semibold hover:border-mint-accent transition-all focus:outline-none focus:ring-2 focus:ring-mint-accent"
              title="Configure Intelligence & Gemini API"
              aria-label="Configure AI Intelligence Engine"
            >
              <Sparkles className="w-3.5 h-3.5 text-mint-accent" />
              <span>{geminiApiKey ? 'Gemini AI Active' : 'Deterministic AI'}</span>
            </button>
          </div>

          {/* Mobile Menu & City Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => refreshAirData()}
              disabled={isLoadingAirData}
              aria-label="Refresh air quality data"
              className="p-2 rounded-lg text-text-muted hover:text-forest-deep"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingAirData ? 'animate-spin text-mint-accent' : ''}`} />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-forest-deep hover:bg-surface-muted focus:outline-none focus:ring-2 focus:ring-mint-accent"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-mint-border/60 bg-white px-4 pt-3 pb-6 shadow-elevated">
          {/* City Selection in Mobile Menu */}
          <div className="mb-4 pb-3 border-b border-mint-soft">
            <label className="block text-xs font-bold uppercase tracking-wider text-text-dim mb-2">
              Current Airshed
            </label>
            <div className="grid grid-cols-2 gap-2">
              {SUPPORTED_CITIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedCity(c);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-medium text-left transition-colors border ${
                    selectedCity.id === c.id
                      ? 'border-mint-accent bg-mint-soft text-forest-deep font-bold'
                      : 'border-slate-100 bg-surface-offwhite text-text-dark'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Navigation Links */}
          <div className="space-y-1.5 mb-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-left transition-all ${
                    isActive
                      ? 'bg-forest-deep text-white shadow-card'
                      : 'text-text-muted hover:bg-surface-offwhite hover:text-forest-deep'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-mint-accent' : 'text-slate-muted'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile AI Config Trigger */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setIsAiModalOpen(true);
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-mint-border bg-mint-light text-forest-deep text-xs font-semibold"
          >
            <Sparkles className="w-4 h-4 text-mint-accent" />
            <span>AI Intelligence Settings ({geminiApiKey ? 'Gemini Key Configured' : 'Deterministic Mode'})</span>
          </button>
        </div>
      )}
    </header>
  );
};
