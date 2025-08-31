import React from 'react';

const FitScore = ({ score }) => {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success-600';
    if (score >= 60) return 'text-primary-600';
    if (score >= 40) return 'text-warning-600';
    return 'text-red-600';
  };

  const getStrokeColor = (score) => {
    if (score >= 80) return 'stroke-success-600';
    if (score >= 60) return 'stroke-primary-600';
    if (score >= 40) return 'stroke-warning-600';
    return 'stroke-red-600';
  };

  const getBgColor = (score) => {
    if (score >= 80) return 'bg-success-50';
    if (score >= 60) return 'bg-primary-50';
    if (score >= 40) return 'bg-warning-50';
    return 'bg-red-50';
  };

  return (
    <div className="flex justify-center">
      <div className="relative">
        {/* Background Circle */}
        <svg className="w-48 h-48 transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-200"
          />
        </svg>
        
        {/* Progress Circle */}
        <svg className="w-48 h-48 transform -rotate-90 absolute top-0 left-0">
          <circle
            cx="96"
            cy="96"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className={`transition-all duration-1000 ease-out ${getStrokeColor(score)}`}
            style={{
              strokeDasharray: strokeDasharray,
              strokeDashoffset: strokeDashoffset
            }}
          />
        </svg>
        
        {/* Score Text */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center ${getScoreColor(score)}`}>
          <span className="text-4xl font-bold">{score}%</span>
          <span className="text-sm font-medium">Fit Score</span>
        </div>
      </div>
    </div>
  );
};

export default FitScore;
