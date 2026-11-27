import React, { useState } from 'react';
import { HourlyDataPoint } from '../../types/airQuality';
import { getCategoryBadgeClasses } from '../../services/aqiEngine';
import { TrendingUp, Clock, Table as TableIcon, Eye } from 'lucide-react';

interface HourlyTrendChartProps {
  hourlyData: HourlyDataPoint[];
}

export const HourlyTrendChart: React.FC<HourlyTrendChartProps> = ({ hourlyData }) => {
  const [activePoint, setActivePoint] = useState<HourlyDataPoint | null>(null);
  const [showTable, setShowTable] = useState(false);

  if (!hourlyData || hourlyData.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-mint-border p-6 text-center text-text-dim text-xs">
        No hourly atmospheric forecast stream available.
      </div>
    );
  }

  // Chart dimensions & scaling
  const width = 800;
  const height = 240;
  const paddingX = 40;
  const paddingY = 30;

  const maxVal = Math.max(350, ...hourlyData.map(d => d.aqi));
  const minVal = 0;

  const getX = (index: number) => {
    return paddingX + (index / (hourlyData.length - 1)) * (width - 2 * paddingX);
  };

  const getY = (val: number) => {
    return height - paddingY - ((val - minVal) / (maxVal - minVal)) * (height - 2 * paddingY);
  };

  // Generate smooth SVG polyline path
  const pointsString = hourlyData
    .map((d, i) => `${getX(i)},${getY(d.aqi)}`)
    .join(' ');

  // Gradient area path
  const areaString = `${getX(0)},${height - paddingY} ` +
    pointsString +
    ` ${getX(hourlyData.length - 1)},${height - paddingY}`;

  return (
    <div className="rounded-3xl bg-white border border-mint-border/80 shadow-card p-6 transition-all">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-mint-accent" />
            <h3 className="text-base font-bold text-forest-deep tracking-tight">
              24-Hour Pollution Diurnal Forecast &amp; Trend
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-mint-soft text-forest-deep">
              Forecast Model
            </span>
          </div>
          <p className="text-xs text-text-dim mt-0.5">
            Diurnal planetary boundary layer dynamics: Morning ground inversion traps smoke; solar convective heating disperses air midday.
          </p>
        </div>

        {/* View mode toggle (Chart vs Screen Reader Accessible Table) */}
        <button
          onClick={() => setShowTable(!showTable)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-mint-border text-xs font-semibold text-forest-deep hover:bg-mint-soft transition-colors focus:outline-none focus:ring-2 focus:ring-mint-accent"
          aria-expanded={showTable}
        >
          {showTable ? (
            <>
              <Eye className="w-3.5 h-3.5 text-mint-accent" />
              <span>Show Visual Chart</span>
            </>
          ) : (
            <>
              <TableIcon className="w-3.5 h-3.5 text-mint-accent" />
              <span>Accessible Table View</span>
            </>
          )}
        </button>
      </div>

      {!showTable ? (
        <div className="relative">
          
          {/* Active Hover Point Tooltip Card */}
          {activePoint && (
            <div 
              className="absolute top-2 right-4 z-20 bg-forest-deep text-white px-3.5 py-2 rounded-2xl shadow-elevated border border-mint-accent/40 text-xs pointer-events-none animate-in fade-in duration-150"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-1 mb-1">
                <span className="font-bold text-mint-accent flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {activePoint.time}
                </span>
                <span className="font-mono font-bold">AQI {activePoint.aqi}</span>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-white/80">
                <span>PM2.5: <strong>{activePoint.pm2_5} µg/m³</strong></span>
                <span>NO2: <strong>{activePoint.no2} µg/m³</strong></span>
              </div>
            </div>
          )}

          {/* Responsive SVG Chart */}
          <div className="w-full overflow-x-auto">
            <svg 
              viewBox={`0 0 ${width} ${height}`} 
              className="w-full h-auto min-w-[580px] overflow-visible"
              aria-label="24-hour Air Quality Forecast Chart"
              role="img"
            >
              <defs>
                <linearGradient id="aqiAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#36C9A0" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#36C9A0" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="aqiLineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#163C3A" />
                  <stop offset="50%" stopColor="#36C9A0" />
                  <stop offset="100%" stopColor="#E56B65" />
                </linearGradient>
              </defs>

              {/* Threshold Grid Lines & Labels */}
              {[100, 200, 300].map((level) => {
                const y = getY(level);
                return (
                  <g key={level} className="opacity-30">
                    <line
                      x1={paddingX}
                      y1={y}
                      x2={width - paddingX}
                      y2={y}
                      stroke="#64748B"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    <text
                      x={paddingX - 8}
                      y={y + 3}
                      fill="#64748B"
                      fontSize="9"
                      textAnchor="end"
                      fontFamily="monospace"
                    >
                      {level}
                    </text>
                  </g>
                );
              })}

              {/* Filled Area */}
              <polygon points={areaString} fill="url(#aqiAreaGrad)" />

              {/* Forecast Stroke Line */}
              <polyline
                fill="none"
                stroke="url(#aqiLineGrad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pointsString}
              />

              {/* Data points and hover targets */}
              {hourlyData.map((d, i) => {
                const cx = getX(i);
                const cy = getY(d.aqi);
                const isHovered = activePoint?.timestamp === d.timestamp;
                const badge = getCategoryBadgeClasses(d.category);

                return (
                  <g key={i}>
                    {/* Circle marker */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isHovered ? 5.5 : 2.5}
                      fill={isHovered ? '#FFFFFF' : badge.indicator}
                      stroke={badge.indicator}
                      strokeWidth={isHovered ? 2.5 : 1}
                      className="transition-all duration-150"
                    />

                    {/* Transparent touch/click hit area */}
                    <rect
                      x={cx - 12}
                      y={0}
                      width={24}
                      height={height}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setActivePoint(d)}
                      onMouseLeave={() => setActivePoint(null)}
                      onTouchStart={() => setActivePoint(d)}
                    />

                    {/* Hour Labels every 3 hours */}
                    {i % 3 === 0 && (
                      <text
                        x={cx}
                        y={height - 8}
                        fill="#64748B"
                        fontSize="10"
                        textAnchor="middle"
                        fontFamily="monospace"
                        className="font-medium"
                      >
                        {d.time}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Diurnal Interpretation Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-3 pt-3 border-t border-slate-100 text-[11px] text-text-dim">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-mint-accent" />
              <span>Lowest pollution typically 12:00 PM – 4:00 PM (optimal ventilation window)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-coral-soft" />
              <span>Peak nocturnal smog spikes between 6:00 AM – 9:00 AM</span>
            </span>
          </div>

        </div>
      ) : (
        /* Accessible Screen-Reader Optimized Data Table */
        <div className="overflow-x-auto max-h-72">
          <table className="w-full text-left text-xs" aria-label="Hourly Air Quality Forecast Data">
            <thead className="bg-surface-offwhite text-text-dim uppercase text-[10px] font-bold sticky top-0 border-b border-mint-border">
              <tr>
                <th className="py-2.5 px-3">Hour</th>
                <th className="py-2.5 px-3">Forecast AQI</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">PM2.5 (µg/m³)</th>
                <th className="py-2.5 px-3">NO2 (µg/m³)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {hourlyData.map((row, idx) => (
                <tr key={idx} className="hover:bg-mint-soft/30 transition-colors">
                  <td className="py-2 px-3 font-mono font-medium text-forest-deep">{row.time}</td>
                  <td className="py-2 px-3 font-mono font-bold text-forest-deep">{row.aqi}</td>
                  <td className="py-2 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-surface-muted text-forest-deep">
                      {row.category}
                    </span>
                  </td>
                  <td className="py-2 px-3 font-mono">{row.pm2_5}</td>
                  <td className="py-2 px-3 font-mono">{row.no2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
