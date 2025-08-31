import React from 'react';
import { ArrowLeft, CheckCircle, XCircle, ExternalLink, TrendingUp } from 'lucide-react';
import FitScore from './FitScore';
import SkillsComparison from './SkillsComparison';
import RadarChart from './RadarChart';
import SuggestedResources from './SuggestedResources';

const ResultsDashboard = ({ results, onReset }) => {
  const { fitScore, matchedSkills, missingSkills, suggestedResources } = results;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Your Skill Analysis Results
          </h2>
          <p className="text-lg text-gray-600">
            Here's how your skills match the target role
          </p>
        </div>
        
        <button
          onClick={onReset}
          className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>New Analysis</span>
        </button>
      </div>

      {/* Fit Score Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Overall Fit Score
          </h3>
          <FitScore score={fitScore} />
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              {fitScore >= 80 && "Excellent match! You're well-qualified for this role."}
              {fitScore >= 60 && fitScore < 80 && "Good match! You have most of the required skills."}
              {fitScore >= 40 && fitScore < 60 && "Moderate match. Focus on developing missing skills."}
              {fitScore < 40 && "Limited match. Consider building foundational skills first."}
            </p>
          </div>
        </div>
      </div>

      {/* Skills Comparison Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Matched Skills */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="w-6 h-6 text-success-600" />
            <h3 className="text-xl font-semibold text-gray-900">
              Matched Skills ({matchedSkills.length})
            </h3>
          </div>
          <SkillsComparison 
            skills={matchedSkills} 
            type="matched"
            emptyMessage="No skills matched. This might indicate the job requirements are very specific or your profile needs more detail."
          />
        </div>

        {/* Missing Skills */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <XCircle className="w-6 h-6 text-warning-600" />
            <h3 className="text-xl font-semibold text-gray-900">
              Missing Skills ({missingSkills.length})
            </h3>
          </div>
          <SkillsComparison 
            skills={missingSkills} 
            type="missing"
            emptyMessage="Great! You have all the required skills for this role."
          />
        </div>
      </div>

      {/* Radar Chart Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="w-6 h-6 text-primary-600" />
          <h3 className="text-xl font-semibold text-gray-900">
            Skills Visualization
          </h3>
        </div>
        <RadarChart 
          matchedSkills={matchedSkills}
          missingSkills={missingSkills}
        />
      </div>

      {/* Suggested Resources */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Learning Resources
        </h3>
        <SuggestedResources resources={suggestedResources} />
      </div>

      {/* Action Section */}
      <div className="text-center py-8">
        <button
          onClick={onReset}
          className="inline-flex items-center space-x-2 px-8 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:ring-4 focus:ring-primary-200 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Analyze Another Role</span>
        </button>
      </div>
    </div>
  );
};

export default ResultsDashboard;
