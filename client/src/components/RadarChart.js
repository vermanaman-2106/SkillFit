import React from 'react';
import { RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend } from 'recharts';

const RadarChart = ({ matchedSkills, missingSkills }) => {
  // Create data for the radar chart
  const createChartData = () => {
    const allSkills = [...new Set([...matchedSkills, ...missingSkills])];
    
    if (allSkills.length === 0) {
      return [];
    }

    // Limit to top 8 skills for better visualization
    const topSkills = allSkills.slice(0, 8);
    
    return topSkills.map(skill => {
      const isMatched = matchedSkills.includes(skill);
      const isMissing = missingSkills.includes(skill);
      
      return {
        skill,
        matched: isMatched ? 100 : 0,
        missing: isMissing ? 100 : 0,
        total: isMatched ? 100 : (isMissing ? 0 : 50)
      };
    });
  };

  const chartData = createChartData();

  if (chartData.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-2">
          <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        </div>
        <p className="text-gray-500">No skills data available for visualization</p>
      </div>
    );
  }

  return (
    <div className="w-full h-96">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis 
            dataKey="skill" 
            tick={{ fontSize: 12, fill: '#6b7280' }}
            tickLine={false}
          />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 100]} 
            tick={{ fontSize: 10, fill: '#9ca3af' }}
            tickLine={false}
          />
          
          <Radar
            name="Matched Skills"
            dataKey="matched"
            stroke="#22c55e"
            fill="#22c55e"
            fillOpacity={0.3}
            strokeWidth={2}
          />
          
          <Radar
            name="Missing Skills"
            dataKey="missing"
            stroke="#f59e0b"
            fill="#f59e0b"
            fillOpacity={0.3}
            strokeWidth={2}
          />
          
          <Legend 
            verticalAlign="bottom" 
            height={36}
            wrapperStyle={{
              paddingTop: '20px'
            }}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
      
      {/* Chart Explanation */}
      <div className="mt-6 text-center">
        <div className="inline-flex items-center space-x-6 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Matched Skills (100%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span>Missing Skills (0%)</span>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          The radar chart shows your skill coverage. Larger areas indicate stronger skill presence.
        </p>
      </div>
    </div>
  );
};

export default RadarChart;
