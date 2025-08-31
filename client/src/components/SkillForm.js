import React, { useState } from 'react';
import { Briefcase, Send, Loader2, Link } from 'lucide-react';

const SkillForm = ({ onAnalyze, isLoading }) => {
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    const newErrors = {};
    if (!linkedinUrl.trim()) newErrors.linkedinUrl = 'LinkedIn profile link is required';
    if (!jobDescription.trim()) newErrors.jobDescription = 'Job description is required';
    
    // Basic LinkedIn URL validation
    if (linkedinUrl.trim() && !linkedinUrl.includes('linkedin.com')) {
      newErrors.linkedinUrl = 'Please enter a valid LinkedIn profile URL';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    onAnalyze(linkedinUrl.trim(), jobDescription.trim());
  };

  const handleReset = () => {
    setLinkedinUrl('');
    setJobDescription('');
    setErrors({});
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Analyze Your Skill Fit
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Paste your LinkedIn profile link alongside a target job description. 
          Our AI will analyze the match and identify skills you need to develop.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* LinkedIn Profile Input */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              <div className="flex items-center space-x-2 mb-2">
                <Link className="w-5 h-5 text-primary-600" />
                <span>Your LinkedIn Profile</span>
              </div>
            </label>
            <input
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://www.linkedin.com/in/your-profile"
              className={`w-full p-4 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${
                errors.linkedinUrl ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
              }`}
              disabled={isLoading}
            />
            {errors.linkedinUrl && (
              <p className="text-sm text-red-600">{errors.linkedinUrl}</p>
            )}
            <p className="text-xs text-gray-500">
              Copy and paste your LinkedIn profile URL from your browser
            </p>
          </div>

          {/* Job Description Input */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              <div className="flex items-center space-x-2 mb-2">
                <Briefcase className="w-5 h-5 text-primary-600" />
                <span>Target Job Description</span>
              </div>
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description, requirements, or role description here..."
              className={`w-full h-64 p-4 border rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors ${
                errors.jobDescription ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
              }`}
              disabled={isLoading}
            />
            {errors.jobDescription && (
              <p className="text-sm text-red-600">{errors.jobDescription}</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center justify-center space-x-2 px-8 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 focus:ring-4 focus:ring-primary-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Analyze Skills</span>
              </>
            )}
          </button>
          
          <button
            type="button"
            onClick={handleReset}
            disabled={isLoading}
            className="px-8 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 focus:ring-4 focus:ring-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Reset
          </button>
        </div>
      </form>

      {/* Tips Section */}
      <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">
          💡 Tips for Better Analysis
        </h3>
        <ul className="text-sm text-blue-800 space-y-2">
          <li>• Make sure your LinkedIn profile is public and up-to-date</li>
          <li>• Include specific technologies, tools, and methodologies in your profile</li>
          <li>• Mention soft skills like leadership, communication, and teamwork</li>
          <li>• Copy the complete job description including requirements and responsibilities</li>
          <li>• The more detailed your profile and the job description, the more accurate the analysis</li>
        </ul>
      </div>
    </div>
  );
};

export default SkillForm;
