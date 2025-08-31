const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'client/build')));

// Skill analysis endpoint
app.post('/api/analyze', (req, res) => {
  try {
    const { linkedinUrl, jobDescription } = req.body;
    
    if (!linkedinUrl || !jobDescription) {
      return res.status(400).json({ 
        error: 'Both LinkedIn profile URL and job description are required' 
      });
    }

    // Simple keyword extraction and matching logic
    const profileSkills = extractSkills(linkedinUrl);
    const jobSkills = extractSkills(jobDescription);
    
    // Calculate fit score
    const matchedSkills = profileSkills.filter(skill => 
      jobSkills.includes(skill)
    );
    
    const missingSkills = jobSkills.filter(skill => 
      !profileSkills.includes(skill)
    );
    
    const fitScore = Math.round((matchedSkills.length / jobSkills.length) * 100);
    
    // Generate suggested resources
    const suggestedResources = missingSkills.map(skill => ({
      skill,
      link: getResourceLink(skill)
    }));

    res.json({
      fitScore: Math.max(0, Math.min(100, fitScore)),
      matchedSkills,
      missingSkills,
      suggestedResources
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Skill extraction function
function extractSkills(text) {
  const commonSkills = [
    // Programming Languages
    'JavaScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'PHP', 'Go', 'Rust', 'Swift',
    // Web Technologies
    'HTML', 'CSS', 'React', 'Angular', 'Vue.js', 'Node.js', 'Express', 'Django', 'Flask',
    // Databases
    'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Oracle',
    // Cloud & DevOps
    'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'CI/CD',
    // Soft Skills
    'Leadership', 'Communication', 'Teamwork', 'Problem Solving', 'Time Management',
    'Adaptability', 'Creativity', 'Critical Thinking', 'Collaboration',
    // Other Technical Skills
    'Machine Learning', 'Data Analysis', 'API Design', 'Microservices', 'REST',
    'GraphQL', 'Testing', 'Agile', 'Scrum', 'Project Management'
  ];

  const extractedSkills = [];
  const lowerText = text.toLowerCase();
  
  commonSkills.forEach(skill => {
    if (lowerText.includes(skill.toLowerCase())) {
      extractedSkills.push(skill);
    }
  });

  return extractedSkills;
}

// Resource link generator
function getResourceLink(skill) {
  const resourceMap = {
    'JavaScript': 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    'Python': 'https://www.python.org/doc/',
    'React': 'https://react.dev/learn',
    'AWS': 'https://aws.amazon.com/training/',
    'Docker': 'https://www.docker.com/learn/',
    'Leadership': 'https://www.coursera.org/courses?query=leadership',
    'Communication': 'https://www.coursera.org/courses?query=communication',
    'Machine Learning': 'https://www.coursera.org/learn/machine-learning',
    'Data Analysis': 'https://www.coursera.org/courses?query=data%20analysis'
  };

  return resourceMap[skill] || 'https://www.google.com/search?q=' + encodeURIComponent(skill + ' learning resources');
}

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`SkillFit server running on port ${PORT}`);
});
