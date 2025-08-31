import React from 'react';
import { CheckCircle, XCircle, Code, Users, Database, Cloud, Settings } from 'lucide-react';

const SkillsComparison = ({ skills, type, emptyMessage }) => {
  const getSkillIcon = (skill) => {
    const skillLower = skill.toLowerCase();
    
    if (['javascript', 'python', 'java', 'react', 'angular', 'vue', 'html', 'css'].includes(skillLower)) {
      return <Code className="w-4 h-4" />;
    }
    
    if (['leadership', 'communication', 'teamwork', 'collaboration'].includes(skillLower)) {
      return <Users className="w-4 h-4" />;
    }
    
    if (['mysql', 'postgresql', 'mongodb', 'redis', 'database'].includes(skillLower)) {
      return <Database className="w-4 h-4" />;
    }
    
    if (['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'cloud'].includes(skillLower)) {
      return <Cloud className="w-4 h-4" />;
    }
    
    return <Settings className="w-4 h-4" />;
  };

  const getSkillColor = (skill) => {
    const skillLower = skill.toLowerCase();
    
    if (['javascript', 'python', 'react', 'node'].includes(skillLower)) {
      return 'bg-blue-100 text-blue-800 border-blue-200';
    }
    
    if (['leadership', 'communication', 'teamwork'].includes(skillLower)) {
      return 'bg-green-100 text-green-800 border-green-200';
    }
    
    if (['aws', 'docker', 'kubernetes'].includes(skillLower)) {
      return 'bg-purple-100 text-purple-800 border-purple-200';
    }
    
    if (['mysql', 'mongodb', 'postgresql'].includes(skillLower)) {
      return 'bg-orange-100 text-orange-800 border-orange-200';
    }
    
    return 'bg-gray-100 text-gray-800 border-gray-200';
  };

  if (skills.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-400 mb-2">
          {type === 'matched' ? (
            <CheckCircle className="w-12 h-12 mx-auto" />
          ) : (
            <XCircle className="w-12 h-12 mx-auto" />
          )}
        </div>
        <p className="text-gray-500 text-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {skills.map((skill, index) => (
        <div
          key={index}
          className={`flex items-center space-x-3 p-3 rounded-lg border ${getSkillColor(skill)} animate-slide-up`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {type === 'matched' ? (
            <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0" />
          ) : (
            <XCircle className="w-5 h-5 text-warning-600 flex-shrink-0" />
          )}
          
          <div className="flex items-center space-x-2 flex-1">
            {getSkillIcon(skill)}
            <span className="font-medium">{skill}</span>
          </div>
          
          {type === 'missing' && (
            <span className="text-xs bg-white bg-opacity-50 px-2 py-1 rounded-full">
              Priority
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default SkillsComparison;
