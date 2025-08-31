import React from 'react';
import { ExternalLink, BookOpen, Video, Globe, GraduationCap, Code } from 'lucide-react';

const SuggestedResources = ({ resources }) => {
  const getResourceIcon = (skill) => {
    const skillLower = skill.toLowerCase();
    
    if (['aws', 'docker', 'kubernetes', 'cloud'].includes(skillLower)) {
      return <Globe className="w-5 h-5" />;
    }
    
    if (['leadership', 'communication', 'teamwork'].includes(skillLower)) {
      return <GraduationCap className="w-5 h-5" />;
    }
    
    if (['javascript', 'python', 'react', 'node'].includes(skillLower)) {
      return <Code className="w-5 h-5" />;
    }
    
    return <BookOpen className="w-5 h-5" />;
  };

  const getResourceType = (link) => {
    if (link.includes('coursera.org')) return 'Course';
    if (link.includes('udemy.com')) return 'Course';
    if (link.includes('youtube.com')) return 'Video';
    if (link.includes('docs.') || link.includes('developer.')) return 'Documentation';
    if (link.includes('github.com')) return 'Code Examples';
    return 'Resource';
  };

  const getResourceColor = (type) => {
    switch (type) {
      case 'Course':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Video':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Documentation':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Code Examples':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (resources.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-400 mb-2">
          <BookOpen className="w-12 h-12 mx-auto" />
        </div>
        <p className="text-gray-500">No learning resources needed - you're all set!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-gray-600 text-sm mb-4">
        Here are some recommended learning resources to help you develop the missing skills:
      </p>
      
      <div className="grid gap-4">
        {resources.map((resource, index) => {
          const resourceType = getResourceType(resource.link);
          
          return (
            <div
              key={index}
              className={`p-4 rounded-lg border ${getResourceColor(resourceType)} hover:shadow-md transition-shadow animate-slide-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <div className="flex-shrink-0 mt-1">
                    {getResourceIcon(resource.skill)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {resource.skill}
                    </h4>
                    
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getResourceColor(resourceType)}`}>
                        {resourceType}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">
                      Develop your {resource.skill.toLowerCase()} skills with this comprehensive resource.
                    </p>
                    
                    <a
                      href={resource.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      <span>Start Learning</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Additional Tips */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">💡 Learning Tips</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Set aside dedicated time each week for skill development</li>
          <li>• Practice with real projects to reinforce learning</li>
          <li>• Join online communities and forums for support</li>
          <li>• Consider mentorship or coaching for complex skills</li>
        </ul>
      </div>
    </div>
  );
};

export default SuggestedResources;
