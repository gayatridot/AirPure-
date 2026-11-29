import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getAqiCategory, getCategoryBadgeClasses, calculateUsEpaAqi } from '../../services/aqiEngine';
import { 
  Wind, 
  Droplets, 
  Gauge, 
  Clock, 
  MapPin, 
  ArrowRight,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';

export const HeroAqiPanel: React.FC = () => {
  const { airData, setActiveTab, selectedCity } = useApp();
  const [methodology, setMethodology] = useState<'NAQI' | 'US_EPA'>('NAQI');

  if (!airData) {
    return (
      <div className="w-full h-80 rounded-3xl bg-forest-deep animate-pulse flex items-center justify-center text-white/50">
        Loading atmospheric sensor telemetry...
      </div>
    );
  }

  const displayedAqi = methodology === 'NAQI' 
    ? airData.aqi 
    : calculateUsEpaAqi(airData.pollutants.pm2_5?.value ?? 45);

  const displayedCategory = getAqiCategory(displayedAqi, methodology);
  const badgeStyle = getCategoryBadgeClasses(displayedCategory);

  const pm25 = airData.pollutants.pm2_5?.value ?? 0;
  const pm10 = airData.pollutants.pm10?.value ?? 0;
  const no2 = airData.pollutants.no2?.value ?? 0;
  const co = airData.pollutants.co?.value ?? 0;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest-deep via-forest to-teal-dark text-white shadow-hero border border-forest-surface/80 p-6 sm:p-8 lg:p-10 transition-all">
      
      {/* Subtle Ambient SVG Atmospheric Wave Flow (Low Overhead, High Aesthetic) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden" aria-hidden="true">
        <svg 
          className="w-[200%] h-full animate-atmospheric" 
          viewBox="0 0 1440 320" 
          fill="none" 
          preserveAspectRatio="none"
        >
          <path 
            fill="#36C9A0" 
            fillOpacity="0.3" 
            d="M0,160L48,176C96,192,192,224,288,218.7C384,213,480,171,576,165.3C672,160,768,192,864,202.7C960,213,1056,203,1152,181.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <path 
            fill="#173E46" 
            fillOpacity="0.5" 
            d="M0,96L60,112C120,128,240,160,360,154.7C480,149,600,107,720,106.7C840,107,960,149,1080,154.7C1200,160,1320,128,1380,112L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col gap-6">
        
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-mint-accent animate-ping" />
            <span className="text-xs font-semibold text-mint-accent tracking-wide uppercase">
              Today's Air. Your Next Move.
            </span>
            <span className="text-white/40">•</span>
            <div className="flex items-center gap-1.5 text-xs text-white/80">
              <MapPin className="w-3.5 h-3.5 text-mint-accent" />
              <span className="font-semibold text-white">{selectedCity.name}</span>
              <span className="text-white/50 text-[11px] hidden sm:inline">({selectedCity.cpcbStation})</span>
            </div>
            {airData.isSimulatedFallback && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/40">
                Offline Baseline
              </span>
            )}
          </div>

          {/* Methodology Toggle & Freshness */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-black/20 p-1 rounded-xl border border-white/10 text-xs">
              <button
                onClick={() => setMethodology('NAQI')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  methodology === 'NAQI'
                    ? 'bg-mint-accent text-forest-deep shadow'
                    : 'text-white/70 hover:text-white'
                }`}
                title="Indian National Air Quality Index (CPCB standard, 0-500 scale)"
              >
                CPCB NAQI
              </button>
              <button
                onClick={() => setMethodology('US_EPA')}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  methodology === 'US_EPA'
                    ? 'bg-mint-accent text-forest-deep shadow'
                    : 'text-white/70 hover:text-white'
                }`}
                title="US Environmental Protection Agency Air Quality Index"
              >
                US EPA
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-white/60">
              <Clock className="w-3.5 h-3.5" />
              <span>{airData.isSimulatedFallback ? 'Baseline Loaded' : 'Synced'} {airData.lastUpdated}</span>
            </div>
          </div>
        </div>

        {/* Fallback Notice Banner */}
        {airData.isSimulatedFallback && (
          <div className="px-3.5 py-2 rounded-xl bg-amber-950/40 border border-amber-400/30 text-amber-200 text-xs flex items-center justify-between gap-2">
            <span>Illustrative Baseline Scenario: External sensor feed unreachable; displaying calibrated historical profile.</span>
            <span className="font-mono text-[10px] uppercase text-amber-300/80 shrink-0">Simulated Profile</span>
          </div>
        )}

        {/* Central Display: Big AQI Number + Dominant Pollutant + Key Pollutants */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Large AQI Index Value & Classification */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex items-baseline gap-4">
              <div 
                className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter font-mono"
                style={{ color: badgeStyle.indicator }}
              >
                {displayedAqi}
              </div>
              <div>
                <span 
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider"
                  style={{ 
                    backgroundColor: `${badgeStyle.indicator}25`, 
                    color: badgeStyle.indicator,
                    border: `1px solid ${badgeStyle.indicator}50` 
                  }}
                >
                  {displayedAqi > 200 && <AlertTriangle className="w-4 h-4" />}
                  {displayedAqi <= 100 && <ShieldCheck className="w-4 h-4" />}
                  {displayedCategory}
                </span>
                <p className="text-xs text-white/60 mt-1 font-mono">
                  Scale: {methodology === 'NAQI' ? '0–500 Indian Standard' : '0–500 US Standard'}
                </p>
              </div>
            </div>

            <p className="text-xs text-white/70 mt-3 leading-relaxed">
              Dominant Driver: <strong className="text-white uppercase">{airData.dominantPollutant.replace('_', '.')}</strong>. Ground-level particulate loading driven by vehicular friction, regional thermal inversion, and industrial combustion plumes.
            </p>
          </div>

          {/* Right: Key Pollutants Grid + Atmospheric Conditions */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* 4 Core Pollutant Quick Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-[11px] text-white/60 font-semibold uppercase tracking-wider block">PM2.5</span>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white mt-0.5">
                  {pm25.toFixed(1)}
                </div>
                <span className="text-[10px] text-white/50">µg/m³ • {pm25 > 60 ? 'Unhealthy' : 'Safe'}</span>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-[11px] text-white/60 font-semibold uppercase tracking-wider block">PM10</span>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white mt-0.5">
                  {pm10.toFixed(1)}
                </div>
                <span className="text-[10px] text-white/50">µg/m³ • {pm10 > 100 ? 'Elevated' : 'Safe'}</span>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-[11px] text-white/60 font-semibold uppercase tracking-wider block">NO2</span>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white mt-0.5">
                  {no2.toFixed(1)}
                </div>
                <span className="text-[10px] text-white/50">µg/m³ • Traffic gas</span>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-[11px] text-white/60 font-semibold uppercase tracking-wider block">CO</span>
                <div className="text-xl sm:text-2xl font-bold font-mono text-white mt-0.5">
                  {co.toFixed(2)}
                </div>
                <span className="text-[10px] text-white/50">mg/m³ • Exhaust</span>
              </div>

            </div>

            {/* Weather & Ventilation Context Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-white/80">
              <div className="flex items-center gap-4 flex-wrap">
                <span className="flex items-center gap-1.5 font-medium">
                  <Wind className="w-4 h-4 text-mint-accent" />
                  <span>Wind: {airData.weather.windSpeed} km/h ({airData.weather.condition})</span>
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Droplets className="w-4 h-4 text-mint-accent" />
                  <span>Humidity: {airData.weather.humidity}%</span>
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <Gauge className="w-4 h-4 text-mint-accent" />
                  <span>Temp: {airData.weather.temperature}°C</span>
                </span>
              </div>

              <button
                onClick={() => setActiveTab('plan')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-mint-accent hover:text-white transition-colors group"
              >
                <span>View Daily Air Plan</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
