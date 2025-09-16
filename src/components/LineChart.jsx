import React from "react";

/**
 * LineChart component for displaying time series data with smooth curves
 * Props:
 *   - data: Array<{ x: string, y: number, label?: string }>
 *   - width: number (px, default 400)
 *   - height: number (px, default 200)
 *   - color: string (line color)
 *   - fillColor: string (area fill color)
 *   - showArea: boolean (default true)
 *   - showDots: boolean (default true)
 *   - className: string
 */
const LineChart = ({ 
  data, 
  width = 400, 
  height = 200, 
  color = "#3B82F6", 
  fillColor = "rgba(59, 130, 246, 0.1)",
  showArea = true,
  showDots = true,
  className = "" 
}) => {
  if (!data || data.length === 0) return null;

  const padding = 20;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;

  const maxY = Math.max(...data.map(d => d.y));
  const minY = Math.min(...data.map(d => d.y));
  const yRange = maxY - minY || 1;

  const getX = (index) => padding + (index / (data.length - 1)) * chartWidth;
  const getY = (value) => padding + chartHeight - ((value - minY) / yRange) * chartHeight;

  // Create smooth curve path
  const createSmoothPath = (points) => {
    if (points.length < 2) return '';
    
    let path = `M ${points[0].x} ${points[0].y}`;
    
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const next = points[i + 1];
      
      if (i === 1) {
        // First curve
        const cp1x = prev.x + (curr.x - prev.x) * 0.3;
        const cp1y = prev.y;
        const cp2x = curr.x - (curr.x - prev.x) * 0.3;
        const cp2y = curr.y;
        path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
      } else {
        // Smooth curves using control points
        const cp1x = prev.x + (curr.x - (points[i - 2]?.x || prev.x)) * 0.15;
        const cp1y = prev.y + (curr.y - (points[i - 2]?.y || prev.y)) * 0.15;
        const cp2x = curr.x - ((next?.x || curr.x) - prev.x) * 0.15;
        const cp2y = curr.y - ((next?.y || curr.y) - prev.y) * 0.15;
        path += ` S ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
      }
    }
    
    return path;
  };

  const points = data.map((d, i) => ({
    x: getX(i),
    y: getY(d.y),
    original: d
  }));

  const linePath = createSmoothPath(points);
  const areaPath = showArea ? `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z` : '';

  return (
    <div className={className}>
      <svg width={width} height={height} className="overflow-visible">
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f3f4f6" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width={chartWidth} height={chartHeight} x={padding} y={padding} fill="url(#grid)" opacity="0.5"/>
        
        {/* Area fill */}
        {showArea && (
          <path
            d={areaPath}
            fill={fillColor}
            stroke="none"
          />
        )}
        
        {/* Main line */}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Data points */}
        {showDots && points.map((point, i) => (
          <g key={i}>
            <circle
              cx={point.x}
              cy={point.y}
              r="4"
              fill="white"
              stroke={color}
              strokeWidth="3"
            />
            {/* Hover area */}
            <circle
              cx={point.x}
              cy={point.y}
              r="8"
              fill="transparent"
              className="hover:fill-gray-100 cursor-pointer"
            >
              <title>{point.original.label || `${point.original.x}: ${point.original.y}`}</title>
            </circle>
          </g>
        ))}
      </svg>
    </div>
  );
};

export default LineChart;